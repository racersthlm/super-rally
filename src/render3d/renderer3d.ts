import * as THREE from 'three';
import { LIVERIES } from '../art/spriteAtlas';
import { RenderContextState } from '../render/renderer';
import { sampleTerrainHeight, sampleTerrainSlope } from '../tracks/terrainHeight';
import { CameraMode, CarState, HUD_HEIGHT, PlayerCount, SCREEN_HEIGHT, SCREEN_WIDTH, WORLD_HEIGHT, WORLD_WIDTH } from '../types';
import { RtxPipeline } from './rtxPipeline';
import {
  BiomeAtmosphere,
  BRIDGE_PEAK_HEIGHT,
  buildTrack3D,
  createBombMesh3D,
  createCarDebrisMesh3D,
  createCarPowerUpAura3D,
  createConeMesh3D,
  createDroneReticleMesh3D,
  createFlagArrowMesh3D,
  createFlagBeaconMesh3D,
  createHayBaleMesh3D,
  createHelicopterMesh3D,
  createKothDomeMesh3D,
  createPowerUpBoxMesh3D,
  createPowerUpHazardMesh3D,
  createRallyCarRig,
  createSoccerBallMesh3D,
  createStormRingMesh3D,
  createTornadoMesh3D,
  createWrenchMesh3D,
  getBiomeAtmosphere,
  getBridgeElevation,
  RallyCarRig,
  Track3DAssets,
} from './sceneBuilders';

function lerpAngle(cur: number, target: number, alpha: number): number {
  let diff = target - cur;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return cur + diff * alpha;
}

interface ChaseRigState {
  angle: number;
  backDist: number;
  camHeight: number;
  carY: number;
  prevSpeed: number;
  surge: number;
  initialized: boolean;
}

function interpCarPose(
  car: RenderContextState['cars'][number],
  alpha: number,
): { x: number; y: number; z: number; angle: number } {
  return {
    x: car.prevX + (car.x - car.prevX) * alpha,
    y: car.prevY + (car.y - car.prevY) * alpha,
    z: car.prevZ + (car.z - car.prevZ) * alpha,
    angle: lerpAngle(car.prevAngle, car.angle, alpha),
  };
}

export interface ProjectedHonk {
  screenX: number; // in 0..SCREEN_WIDTH HUD coords
  screenY: number; // in 0..SCREEN_HEIGHT HUD coords
  text: string;
}

export interface ProjectedNameplate {
  carId: number;
  name: string;
  color: string;
  isRemote: boolean;
  screenX: number; // CSS viewport px
  screenY: number; // CSS viewport px
  statusBadge?: string;
  statusColor?: string;
}

export interface SpectatorDroneInput {
  forward: number; // -1..+1
  strafe: number; // -1..+1
  ascend: number; // -1..+1
  yawDelta: number; // radians
  pitchDelta: number; // radians
  boost: boolean;
  autoPilot: boolean;
  /** When true (e.g. wiped out!), auto-pilot stays locked onto the hottest live action across all modes! */
  actionFollow?: boolean;
  trackCarId: number; // -1 = free look / auto action, 0..3 = gimbal tracks that car
}

export interface SpectatorDroneTelemetry {
  x: number;
  altitudeM: number;
  z: number;
  speedKmh: number;
  yawDeg: number;
  atPerimeter: boolean;
  autoPilot: boolean;
  trackCarId: number;
  nearestCarDist: number;
  nearestCarSpeed: number;
}

const MAX_3D_PARTICLES = 420;
const WEATHER_COUNT = 160;

export class Renderer3D {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly pmrem: THREE.PMREMGenerator;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;

  private readonly scene: THREE.Scene;
  private readonly cam1: THREE.PerspectiveCamera;
  private readonly cam2: THREE.PerspectiveCamera;
  private readonly sunLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly headlight1: THREE.PointLight;
  private readonly headlight2: THREE.PointLight;
  private readonly sparkLight: THREE.PointLight;
  private readonly rtxUnderglowLight: THREE.PointLight;
  private readonly rtxTailLight: THREE.PointLight;
  private readonly rtx: RtxPipeline;
  private rtxEnabled = false;
  private readonly rtxProbePos = new THREE.Vector3();
  private readonly rtxSunWorldPos = new THREE.Vector3();

  private currentTrackId = '';
  private trackAssets: Track3DAssets | null = null;

  private readonly carRigs: RallyCarRig[] = [];
  private readonly carAuras: Array<ReturnType<typeof createCarPowerUpAura3D>> = [];
  private readonly ghostRig: RallyCarRig;
  private readonly wrenchMeshes: THREE.Group[] = [];
  private readonly powerUpBoxMeshes: Array<ReturnType<typeof createPowerUpBoxMesh3D>> = [];
  private readonly powerUpHazardMeshes: Array<ReturnType<typeof createPowerUpHazardMesh3D>> = [];
  private readonly coneMeshes: THREE.Group[] = [];
  private readonly hayMeshes: THREE.Group[] = [];
  private readonly debrisMeshes: Array<ReturnType<typeof createCarDebrisMesh3D>> = [];
  private readonly heliMeshes: Array<{ root: THREE.Group; rotor: THREE.Group }> = [];
  private readonly tornadoMesh: { root: THREE.Group; rings: THREE.Mesh[] };
  private readonly flagBeacon: ReturnType<typeof createFlagBeaconMesh3D>;
  private readonly flagLight: THREE.PointLight;
  private readonly flagArrows: [THREE.Group, THREE.Group];
  private readonly bombMesh: ReturnType<typeof createBombMesh3D>;
  private readonly stormRingMesh: ReturnType<typeof createStormRingMesh3D>;
  private readonly kothDomeMesh: ReturnType<typeof createKothDomeMesh3D>;
  private readonly soccerBallMesh: THREE.Mesh;
  private readonly droneReticleMesh: ReturnType<typeof createDroneReticleMesh3D>;

  private readonly particleInst: THREE.InstancedMesh;
  private readonly smokeInst: THREE.InstancedMesh;
  private readonly dummy = new THREE.Object3D();
  private readonly tempCol = new THREE.Color();
  private readonly projVec = new THREE.Vector3();
  private projectedNameplates: ProjectedNameplate[] = [];

  private readonly weatherInst: THREE.InstancedMesh;
  private readonly weatherSeeds: Array<{ ox: number; oy: number; oz: number; spd: number }> = [];

  private readonly chaseState: [ChaseRigState, ChaseRigState] = [
    { angle: 0, backDist: 28, camHeight: 16.0, carY: 0, prevSpeed: 0, surge: 0, initialized: false },
    { angle: 0, backDist: 28, camHeight: 16.0, carY: 0, prevSpeed: 0, surge: 0, initialized: false },
  ];
  private overviewBlend = 0; // 0 = 3D Chase Cam, 1 = 3D Overview (smoothly interpolated!)
  private zoomTarget = 0;
  private droneTime = 0;
  private droneInitialized = false;
  private readonly dronePos = new THREE.Vector3();
  private readonly droneLook = new THREE.Vector3();

  // Interactive Flyable Spectator Drone physics state
  private freeDroneInitialized = false;
  private readonly freeDronePos = new THREE.Vector3(WORLD_WIDTH * 0.5, 110, WORLD_HEIGHT * 0.65);
  private readonly freeDroneVel = new THREE.Vector3();
  private freeDroneYaw = -Math.PI * 0.5;
  private freeDronePitch = -0.38;
  private freeDroneBank = 0;
  private lastSpectatorTelemetry: SpectatorDroneTelemetry = {
    x: WORLD_WIDTH * 0.5,
    altitudeM: 28,
    z: WORLD_HEIGHT * 0.65,
    speedKmh: 0,
    yawDeg: 0,
    atPerimeter: false,
    autoPilot: false,
    trackCarId: -1,
    nearestCarDist: 999,
    nearestCarSpeed: 0,
  };

  private decalTick = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Minecraft-RTX style real-time soft shadows & lush filmic tone mapping!
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();

    this.scene = new THREE.Scene();

    this.cam1 = new THREE.PerspectiveCamera(54, SCREEN_WIDTH / (SCREEN_HEIGHT - HUD_HEIGHT), 1, 3800);
    this.cam2 = new THREE.PerspectiveCamera(54, (SCREEN_WIDTH * 0.5) / (SCREEN_HEIGHT - HUD_HEIGHT), 1, 3800);

    this.hemiLight = new THREE.HemisphereLight(0xaad8ff, 0x2c6b34, 0.72);
    this.scene.add(this.hemiLight);

    // Shadow-casting low side sun with car-following 2048x2048 shadow frustum!
    this.sunLight = new THREE.DirectionalLight(0xffe8b0, 2.8);
    this.sunLight.position.set(WORLD_WIDTH * 0.5 + 340, 76, WORLD_HEIGHT * 0.5 - 180);
    this.sunLight.target.position.set(WORLD_WIDTH * 0.5, 0, WORLD_HEIGHT * 0.5);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 20;
    this.sunLight.shadow.camera.far = 1100;
    this.sunLight.shadow.camera.left = -240;
    this.sunLight.shadow.camera.right = 240;
    this.sunLight.shadow.camera.top = 240;
    this.sunLight.shadow.camera.bottom = -240;
    this.sunLight.shadow.bias = -0.00045;
    this.sunLight.shadow.normalBias = 0.28;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Real dynamic 3D PointLights for rally headlights & collision spark flashes!
    this.headlight1 = new THREE.PointLight(0xfff1c2, 0, 88, 1.45);
    this.scene.add(this.headlight1);
    this.headlight2 = new THREE.PointLight(0xfff1c2, 0, 88, 1.45);
    this.scene.add(this.headlight2);
    this.sparkLight = new THREE.PointLight(0xff9d3b, 0, 62, 1.5);
    this.scene.add(this.sparkLight);
    this.rtxUnderglowLight = new THREE.PointLight(0x22d3ee, 0, 56, 1.6);
    this.scene.add(this.rtxUnderglowLight);
    this.rtxTailLight = new THREE.PointLight(0xff2a2a, 0, 46, 1.6);
    this.scene.add(this.rtxTailLight);
    this.rtx = new RtxPipeline(this.renderer, this.scene, this.cam1);

    // 4 rally car rigs + 1 translucent Time Trial ghost rig
    for (let i = 0; i < LIVERIES.length; i++) {
      const rig = createRallyCarRig(LIVERIES[i], false);
      rig.root.visible = false;
      this.scene.add(rig.root);
      this.carRigs.push(rig);
    }
    this.ghostRig = createRallyCarRig(LIVERIES[1], true);
    this.ghostRig.root.visible = false;
    this.scene.add(this.ghostRig.root);

    // Golden Wrench meshes
    for (let i = 0; i < 6; i++) {
      const w = createWrenchMesh3D();
      w.visible = false;
      this.scene.add(w);
      this.wrenchMeshes.push(w);
    }

    // Pooled 3D Destructible Rally Cones & Hay Bales
    for (let i = 0; i < 60; i++) {
      const c = createConeMesh3D();
      c.visible = false;
      this.scene.add(c);
      this.coneMeshes.push(c);
    }
    for (let i = 0; i < 24; i++) {
      const h = createHayBaleMesh3D();
      h.visible = false;
      this.scene.add(h);
      this.hayMeshes.push(h);
    }

    // Pooled 3D Flying Detached Car Parts (bumpers, hoods, doors, spoilers!)
    for (let i = 0; i < 28; i++) {
      const dm = createCarDebrisMesh3D();
      dm.root.visible = false;
      this.scene.add(dm.root);
      this.debrisMeshes.push(dm);
    }

    // Rescue Helicopter meshes & Per-Car Power-Up Auras (Anti-Grav Hover Disc, Shield Dome, Star Shell, Ice Block)
    for (let i = 0; i < 4; i++) {
      const h = createHelicopterMesh3D();
      h.root.visible = false;
      this.scene.add(h.root);
      this.heliMeshes.push(h);

      const aura = createCarPowerUpAura3D();
      aura.root.visible = false;
      this.scene.add(aura.root);
      this.carAuras.push(aura);
    }

    // Pooled 3D Spinning Mystery Power-Up Item Boxes
    for (let i = 0; i < 12; i++) {
      const box = createPowerUpBoxMesh3D();
      box.root.visible = false;
      this.scene.add(box.root);
      this.powerUpBoxMeshes.push(box);
    }

    // Pooled 3D World Power-Up Hazards & Projectiles (Oil, Mines, Rockets, Ice Waves, Shockwaves)
    for (let i = 0; i < 24; i++) {
      const hz = createPowerUpHazardMesh3D();
      hz.root.visible = false;
      this.scene.add(hz.root);
      this.powerUpHazardMeshes.push(hz);
    }

    // Dust Tornado mesh
    this.tornadoMesh = createTornadoMesh3D();

    // Capture the Flag 3D Beacon + Warm Beacon Light + P1/P2 Overhead Waypoint Arrows
    this.flagBeacon = createFlagBeaconMesh3D();
    this.flagBeacon.root.visible = false;
    this.scene.add(this.flagBeacon.root);
    this.flagLight = new THREE.PointLight(0xfacc15, 0, 140, 1.4);
    this.scene.add(this.flagLight);
    const arrow1 = createFlagArrowMesh3D(0xfacc15);
    const arrow2 = createFlagArrowMesh3D(0x38bdf8);
    arrow1.visible = false;
    arrow2.visible = false;
    this.scene.add(arrow1);
    this.scene.add(arrow2);
    this.flagArrows = [arrow1, arrow2];

    // Party & Arcade Mode 3D Props (Time Bomb, Derby Storm Wall, KOTH Capture Dome, Soccer Ball, Drone Reticle)
    this.bombMesh = createBombMesh3D();
    this.bombMesh.root.visible = false;
    this.scene.add(this.bombMesh.root);

    this.stormRingMesh = createStormRingMesh3D();
    this.stormRingMesh.root.visible = false;
    this.scene.add(this.stormRingMesh.root);

    this.kothDomeMesh = createKothDomeMesh3D();
    this.kothDomeMesh.root.visible = false;
    this.scene.add(this.kothDomeMesh.root);

    this.soccerBallMesh = createSoccerBallMesh3D();
    this.soccerBallMesh.visible = false;
    this.scene.add(this.soccerBallMesh);

    this.droneReticleMesh = createDroneReticleMesh3D();
    this.droneReticleMesh.root.visible = false;
    this.scene.add(this.droneReticleMesh.root);
    this.tornadoMesh.root.visible = false;
    this.scene.add(this.tornadoMesh.root);

    // Crisp bright 3D sparks / flames / debris cubes
    const pGeo = new THREE.BoxGeometry(1, 1, 1);
    const pMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 });
    this.particleInst = new THREE.InstancedMesh(pGeo, pMat, MAX_3D_PARTICLES);
    this.particleInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleInst.frustumCulled = false;
    this.scene.add(this.particleInst);

    // Soft, airy semi-transparent 3D smoke / dust / spray cubes (never blocks your view!)
    const sGeo = new THREE.BoxGeometry(1, 1, 1);
    const sMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });
    this.smokeInst = new THREE.InstancedMesh(sGeo, sMat, MAX_3D_PARTICLES);
    this.smokeInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.smokeInst.frustumCulled = false;
    this.scene.add(this.smokeInst);

    // 3D Weather instanced streaks/flakes
    const wGeo = new THREE.BoxGeometry(0.45, 1, 0.45);
    const wMat = new THREE.MeshBasicMaterial({ color: 0xd8f0ff, transparent: true, opacity: 0.72 });
    this.weatherInst = new THREE.InstancedMesh(wGeo, wMat, WEATHER_COUNT);
    this.weatherInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.weatherInst.frustumCulled = false;
    this.weatherInst.visible = false;
    this.scene.add(this.weatherInst);

    for (let i = 0; i < WEATHER_COUNT; i++) {
      this.weatherSeeds.push({
        ox: (Math.random() - 0.5) * 180,
        oy: Math.random() * 68,
        oz: (Math.random() - 0.5) * 180,
        spd: 0.8 + Math.random() * 0.5,
      });
    }
  }

  /**
   * Generate a procedural biome Sky + Glowing Sun PMREM reflection environment map!
   * Gives water crossings, wet tarmac puddles, icy snow ruts, and glossy rally paint
   * crisp raytraced-style sky & sun reflections while keeping 8-bit pixel textures sharp.
   */
  private rebuildEnvironmentMap(atmo: BiomeAtmosphere): void {
    const envScene = new THREE.Scene();
    const skyGeo = new THREE.SphereGeometry(50, 16, 12);
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 32;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 32);
    const zHex = '#' + atmo.zenithHex.toString(16).padStart(6, '0');
    const hHex = '#' + atmo.horizonHex.toString(16).padStart(6, '0');
    const gHex = '#' + atmo.hemiGroundHex.toString(16).padStart(6, '0');
    grad.addColorStop(0.0, zHex);
    grad.addColorStop(0.46, hHex);
    grad.addColorStop(0.54, gHex);
    grad.addColorStop(1.0, '#10151c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 32);

    const skyTex = new THREE.CanvasTexture(c);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide });
    envScene.add(new THREE.Mesh(skyGeo, skyMat));

    // Bright specular sun disk for gleaming water/wet-road glints!
    const sunGeo = new THREE.SphereGeometry(6.5, 10, 10);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const sunDisk = new THREE.Mesh(sunGeo, sunMat);
    const dir = new THREE.Vector3(atmo.sunDir[0], atmo.sunDir[1], atmo.sunDir[2]).normalize();
    sunDisk.position.copy(dir.multiplyScalar(38));
    envScene.add(sunDisk);

    // Secondary warm sky bounce halo
    const haloGeo = new THREE.SphereGeometry(12, 10, 10);
    const haloMat = new THREE.MeshBasicMaterial({ color: atmo.sunHex, transparent: true, opacity: 0.45 });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.copy(sunDisk.position);
    envScene.add(halo);

    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
    }
    this.envRenderTarget = this.pmrem.fromScene(envScene, 0.02);
    this.scene.environment = this.envRenderTarget.texture;

    skyGeo.dispose();
    skyMat.dispose();
    skyTex.dispose();
    sunGeo.dispose();
    sunMat.dispose();
    haloGeo.dispose();
    haloMat.dispose();
  }

  resetCameraSnap(snapZoom?: number): void {
    this.chaseState[0].initialized = false;
    this.chaseState[1].initialized = false;
    this.droneInitialized = false;
    if (snapZoom !== undefined) {
      const clamped = Math.max(0, Math.min(1, snapZoom));
      this.zoomTarget = clamped;
      this.overviewBlend = clamped;
    }
  }

  startDroneFlyover(preservePose = false): void {
    if (!preservePose) {
      this.droneTime = 0;
      this.droneInitialized = false;
    }
  }

  /** Initialize flyable spectator drone either seamlessly from the current auto-drone pose or above the start grid */
  initSpectatorDrone(track: RenderContextState['track'], inheritCurrentDrone = false): void {
    if (inheritCurrentDrone && this.droneInitialized) {
      this.freeDronePos.copy(this.dronePos);
      const dx = this.droneLook.x - this.dronePos.x;
      const dy = this.droneLook.y - this.dronePos.y;
      const dz = this.droneLook.z - this.dronePos.z;
      const horiz = Math.hypot(dx, dz) || 1;
      this.freeDroneYaw = Math.atan2(dz, dx);
      this.freeDronePitch = Math.max(-1.25, Math.min(0.45, Math.atan2(dy, horiz)));
    } else {
      const sn = track.startNode;
      const backX = sn.x - sn.tx * 75 + sn.nx * 35;
      const backZ = sn.y - sn.ty * 75 + sn.ny * 35;
      const gH = sampleTerrainHeight(track.def.biome, backX, backZ);
      this.freeDronePos.set(backX, gH + 56, backZ);
      const dx = sn.x - backX;
      const dy = (sampleTerrainHeight(track.def.biome, sn.x, sn.y) + 6) - (gH + 56);
      const dz = sn.y - backZ;
      const horiz = Math.hypot(dx, dz) || 1;
      this.freeDroneYaw = Math.atan2(dz, dx);
      this.freeDronePitch = Math.max(-1.25, Math.min(0.45, Math.atan2(dy, horiz)));
    }
    this.freeDroneVel.set(0, 0, 0);
    this.freeDroneBank = 0;
    this.freeDroneInitialized = true;
  }

  /** Launch the Action Drone seamlessly right from the current live camera position (e.g. right off a wipeout!) */
  initSpectatorDroneFromCurrentCam(): void {
    this.dronePos.copy(this.cam1.position);
    this.freeDronePos.copy(this.cam1.position);
    const dir = new THREE.Vector3();
    this.cam1.getWorldDirection(dir);
    this.droneLook.copy(this.cam1.position).addScaledVector(dir, 90);
    this.freeDroneYaw = Math.atan2(dir.z, dir.x);
    this.freeDronePitch = Math.max(-1.25, Math.min(0.45, Math.asin(Math.max(-0.99, Math.min(0.99, dir.y)))));
    this.freeDroneVel.set(0, 0, 0);
    this.freeDroneBank = 0;
    this.droneInitialized = true;
    this.freeDroneInitialized = true;
  }

  /** Pick the hottest live point of action across ANY game mode (CTF, Bomb Tag, Derby, Soccer, KOTH, Infection, Racing)! */
  private pickActionFocus(
    state: RenderContextState,
    excludeCarId = -1,
  ): { x: number; y: number; z: number; angle: number; distRad: number } {
    const biome = state.track.def.biome;
    const ps = state.partyState;
    const activeCars = state.cars.filter(
      (c) => c && c.id !== excludeCarId && !c.eliminated && c.crashTimer <= 0,
    );
    const fallbackCars = state.cars.filter((c) => c && !c.eliminated);
    const pool = activeCars.length > 0 ? activeCars : fallbackCars.length > 0 ? fallbackCars : state.cars;

    // 1. Rally Soccer: follow the giant Soccer Ball!
    if (ps?.kind === 'soccer' && ps.soccerBall) {
      const b = ps.soccerBall;
      return {
        x: b.x,
        y: sampleTerrainHeight(biome, b.x, b.y) + b.radius + b.z * 0.9,
        z: b.y,
        angle: Math.atan2(b.vy, b.vx || 1),
        distRad: 112,
      };
    }

    // 2. Bomb Tag: track the ticking Bomb Carrier!
    if (ps?.kind === 'bomb_tag' && ps.bombCarrierId >= 0) {
      const bc = state.cars[ps.bombCarrierId];
      if (bc && !bc.eliminated) {
        const p = interpCarPose(bc, state.interpAlpha);
        return {
          x: p.x,
          y: sampleTerrainHeight(biome, p.x, p.y) + p.z + 5,
          z: p.y,
          angle: p.angle,
          distRad: 86,
        };
      }
    }

    // 3. King of the Hill: frame the Capture Dome & battling contenders!
    if (ps?.kind === 'koth') {
      const kh = sampleTerrainHeight(biome, ps.kothX, ps.kothY);
      return {
        x: ps.kothX,
        y: kh + 6,
        z: ps.kothY,
        angle: state.time * 0.35,
        distRad: 122,
      };
    }

    // 4. Capture the Flag: track the closest active racer sprinting toward the Flag!
    if (state.ctfFlag && state.ctfFlag.active && pool.length > 0) {
      let closest = pool[0];
      let bestD = Infinity;
      for (const c of pool) {
        const d = Math.hypot(c.x - state.ctfFlag.x, c.y - state.ctfFlag.y);
        if (d < bestD) {
          bestD = d;
          closest = c;
        }
      }
      const p = interpCarPose(closest, state.interpAlpha);
      // Frame slightly between the lead chaser and the flag beacon when close!
      const blend = bestD < 180 ? 0.35 : 0.12;
      const fx = p.x + (state.ctfFlag.x - p.x) * blend;
      const fz = p.y + (state.ctfFlag.y - p.y) * blend;
      return {
        x: fx,
        y: sampleTerrainHeight(biome, fx, fz) + p.z + 5,
        z: fz,
        angle: p.angle,
        distRad: 92,
      };
    }

    // 5. Infection: follow the closest Survivor being chased by an Infected Hunter!
    if (ps?.kind === 'infection' && pool.length > 0) {
      const survs = pool.filter((c) => !c.infected);
      const target = survs.length > 0 ? survs[0] : pool[0];
      const p = interpCarPose(target, state.interpAlpha);
      return {
        x: p.x,
        y: sampleTerrainHeight(biome, p.x, p.y) + p.z + 5,
        z: p.y,
        angle: p.angle,
        distRad: 88,
      };
    }

    // 6. All Racing / Knockout / Derby / Drift King modes: track the leading / hottest active car!
    let best = pool[0];
    if (pool.length > 1) {
      for (const c of pool) {
        if (!best || c.totalProgress > best.totalProgress) {
          best = c;
        }
      }
    }
    if (best) {
      const p = interpCarPose(best, state.interpAlpha);
      const br = best.layer === 1 ? getBridgeElevation(state.track, best.lastNodeIdx) : { height: 0, onBridge: false };
      const gH = br.onBridge ? br.height : sampleTerrainHeight(biome, p.x, p.y);
      return {
        x: p.x,
        y: gH + p.z + 5,
        z: p.y,
        angle: p.angle,
        distRad: 82,
      };
    }

    return {
      x: WORLD_WIDTH * 0.5,
      y: sampleTerrainHeight(biome, WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5) + 12,
      z: WORLD_HEIGHT * 0.5,
      angle: 0,
      distRad: 120,
    };
  }

  /** Smoothly reposition the spectator drone to a great vantage point near a chosen car */
  swoopSpectatorToCar(car: CarState, track: RenderContextState['track']): void {
    const behindX = car.x - Math.cos(car.angle) * 58 + Math.sin(car.angle) * 24;
    const behindZ = car.y - Math.sin(car.angle) * 58 - Math.cos(car.angle) * 24;
    const minX = -140;
    const maxX = WORLD_WIDTH + 140;
    const minZ = -140;
    const maxZ = WORLD_HEIGHT + 140;
    const cx = Math.max(minX, Math.min(maxX, behindX));
    const cz = Math.max(minZ, Math.min(maxZ, behindZ));
    const gH = sampleTerrainHeight(track.def.biome, cx, cz);
    const carH = sampleTerrainHeight(track.def.biome, car.x, car.y) + car.z;
    this.freeDronePos.set(cx, Math.max(gH + 20, carH + 34), cz);
    this.freeDroneVel.set(car.vx * 0.45, 0, car.vy * 0.45);
    const dx = car.x - cx;
    const dy = carH + 4 - this.freeDronePos.y;
    const dz = car.y - cz;
    const horiz = Math.hypot(dx, dz) || 1;
    this.freeDroneYaw = Math.atan2(dz, dx);
    this.freeDronePitch = Math.max(-1.25, Math.min(0.45, Math.atan2(dy, horiz)));
    this.freeDroneInitialized = true;
  }

  getSpectatorTelemetry(): SpectatorDroneTelemetry {
    return this.lastSpectatorTelemetry;
  }

  setZoomTarget(target: number, snap = false): void {
    this.zoomTarget = Math.max(0, Math.min(1, target));
    if (snap) {
      this.overviewBlend = this.zoomTarget;
    }
  }

  adjustZoom(delta: number): number {
    this.zoomTarget = Math.max(0, Math.min(1, this.zoomTarget + delta));
    return this.zoomTarget;
  }

  getZoomTarget(): number {
    return this.zoomTarget;
  }

  getProjectedNameplates(): ProjectedNameplate[] {
    return this.projectedNameplates;
  }

  /** Enable or disable Insane GPU Ray-Tracing Graphics Mode live (4K shadows, GTAO, UnrealBloom, God-Rays, Live CubeCamera reflections!) */
  setRtxMode(enabled: boolean): void {
    if (this.rtxEnabled === enabled) return;
    this.rtxEnabled = enabled;

    // Dynamically upgrade/downgrade hardware directional shadow map between 2048x2048 and 4096x4096!
    const targetShadowSize = enabled ? 4096 : 2048;
    if (this.sunLight.shadow.mapSize.width !== targetShadowSize) {
      this.sunLight.shadow.mapSize.set(targetShadowSize, targetShadowSize);
      this.sunLight.shadow.bias = enabled ? -0.00028 : -0.00045;
      this.sunLight.shadow.normalBias = enabled ? 0.18 : 0.28;
      if (this.sunLight.shadow.map) {
        this.sunLight.shadow.map.dispose();
        this.sunLight.shadow.map = null;
      }
      this.sunLight.shadow.needsUpdate = true;
    }

    if (!enabled) {
      this.rtxUnderglowLight.intensity = 0;
      this.rtxTailLight.intensity = 0;
    }

    this.applyRtxMaterialEnhancements(enabled, null);
  }

  isRtxEnabled(): boolean {
    return this.rtxEnabled;
  }

  private applyRtxMaterialEnhancements(enabled: boolean, liveCubeEnv: THREE.CubeTexture | null): void {
    const carEnv = enabled && liveCubeEnv ? liveCubeEnv : null;
    for (const rig of this.carRigs) {
      rig.root.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const mat = obj.material;
        if (mat instanceof THREE.MeshStandardMaterial) {
          if (mat.userData.baseEnvInt === undefined) {
            mat.userData.baseEnvInt = mat.envMapIntensity;
            mat.userData.baseRough = mat.roughness;
            mat.userData.baseMetal = mat.metalness;
          }
          mat.envMap = carEnv;
          mat.envMapIntensity = enabled ? Math.max(2.1, (mat.userData.baseEnvInt as number) * 1.65) : (mat.userData.baseEnvInt as number);
          // Give painted body panels a gleaming wet-clearcoat automotive sheen in RTX mode!
          if ((mat.userData.baseRough as number) < 0.55) {
            mat.roughness = enabled ? Math.max(0.05, (mat.userData.baseRough as number) * 0.52) : (mat.userData.baseRough as number);
            mat.metalness = enabled ? Math.min(0.92, (mat.userData.baseMetal as number) + 0.16) : (mat.userData.baseMetal as number);
          }
          mat.needsUpdate = true;
        }
      });
    }

    if (this.trackAssets) {
      this.trackAssets.group.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const mat = obj.material;
        if (mat instanceof THREE.MeshStandardMaterial) {
          if (mat.userData.baseEnvInt === undefined) {
            mat.userData.baseEnvInt = mat.envMapIntensity;
          }
          mat.envMapIntensity = enabled ? Math.min(2.6, (mat.userData.baseEnvInt as number) * 1.45) : (mat.userData.baseEnvInt as number);
        }
      });
    }
  }

  private updateRtxDynamicCarLights(
    focusCar: CarState | undefined,
    pos: { x: number; y: number; z: number } | undefined,
    time: number,
  ): void {
    if (!this.rtxEnabled || !focusCar || !pos || focusCar.crashTimer > 0) {
      this.rtxUnderglowLight.intensity = 0;
      this.rtxTailLight.intensity = 0;
      return;
    }

    const pu = focusCar.powerUps;
    if (pu.antigravTimer > 0) {
      this.rtxUnderglowLight.color.setHex(0x22d3ee);
      this.rtxUnderglowLight.intensity = 135;
      this.rtxUnderglowLight.position.set(pos.x, pos.y - 2.0, pos.z);
    } else if (pu.starTimer > 0) {
      this.rtxUnderglowLight.color.setHSL((time * 2.2) % 1, 1.0, 0.55);
      this.rtxUnderglowLight.intensity = 155;
      this.rtxUnderglowLight.position.set(pos.x, pos.y + 1.5, pos.z);
    } else if (pu.shieldTimer > 0) {
      this.rtxUnderglowLight.color.setHex(0x67e8f9);
      this.rtxUnderglowLight.intensity = 95;
      this.rtxUnderglowLight.position.set(pos.x, pos.y + 1.5, pos.z);
    } else if (focusCar.boosting || pu.megaBoostTimer > 0) {
      this.rtxUnderglowLight.color.setHex(0xff7a1a);
      this.rtxUnderglowLight.intensity = 125;
      this.rtxUnderglowLight.position.set(
        pos.x - Math.cos(focusCar.angle) * 9,
        pos.y + 1.4,
        pos.z - Math.sin(focusCar.angle) * 9,
      );
    } else {
      this.rtxUnderglowLight.intensity = 0;
    }

    // Crisp crimson tail-light / brake-light pool illuminating wet asphalt behind the car!
    const brakeBoost = focusCar.handbraking ? 1.85 : 1.0;
    this.rtxTailLight.intensity = 42 * brakeBoost;
    this.rtxTailLight.position.set(
      pos.x - Math.cos(focusCar.angle) * 8.5,
      pos.y + 2.2,
      pos.z - Math.sin(focusCar.angle) * 8.5,
    );
  }

  private ensureSize(): { width: number; height: number } {
    const canvas = this.renderer.domElement;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(200, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(w, h, false);
    }
    return { width: w, height: h };
  }

  private syncTrack(state: RenderContextState): void {
    const track = state.track;
    if (this.currentTrackId === track.def.id && this.trackAssets) return;

    if (this.trackAssets) {
      this.scene.remove(this.trackAssets.group);
      for (const d of this.trackAssets.disposables) d.dispose();
    }

    this.trackAssets = buildTrack3D(track);
    this.scene.add(this.trackAssets.group);
    this.currentTrackId = track.def.id;

    const atmo = getBiomeAtmosphere(track.def.biome);
    this.scene.background = new THREE.Color(atmo.skyHex);
    this.scene.fog = new THREE.Fog(atmo.fogHex, atmo.fogNear, atmo.fogFar);
    this.renderer.toneMappingExposure = atmo.exposure;

    this.sunLight.color.setHex(atmo.sunHex);
    this.sunLight.intensity = atmo.sunIntensity;
    this.sunLight.position.set(
      WORLD_WIDTH * 0.5 + atmo.sunDir[0],
      atmo.sunDir[1],
      WORLD_HEIGHT * 0.5 + atmo.sunDir[2],
    );
    this.sunLight.target.position.set(WORLD_WIDTH * 0.5, 0, WORLD_HEIGHT * 0.5);

    this.hemiLight.color.setHex(atmo.hemiSkyHex);
    this.hemiLight.groundColor.setHex(atmo.hemiGroundHex);

    this.rebuildEnvironmentMap(atmo);
    if (this.rtxEnabled) {
      this.applyRtxMaterialEnhancements(true, this.rtx.getReflectionTexture());
    }

    for (const rig of this.carRigs) {
      rig.headlightBeam.visible = atmo.headlights;
    }

    this.resetCameraSnap();
  }

  private computeChasePose(
    rig: ChaseRigState,
    carIdx: number,
    state: RenderContextState,
    dt: number,
  ): {
    camX: number;
    camY: number;
    camZ: number;
    lookX: number;
    lookY: number;
    lookZ: number;
    fov: number;
  } {
    const car = state.cars[carIdx] ?? state.cars[0];
    const pose = interpCarPose(car, state.interpAlpha);
    const speed = Math.hypot(car.vx, car.vy);
    const biome = state.track.def.biome;

    // Temporary Wipeout Action Drone Shot (applies to ALL games during crash / explosion / helicopter recovery!)
    // Swoops smoothly up into a live action-following drone orbit until the Rescue Helicopter sets your car down!
    const isWipedOutTemp =
      car.eliminated || car.crashTimer > 0 || (car.respawnTimer > 0.34);
    if (isWipedOutTemp) {
      const act = this.pickActionFocus(state, car.id);
      const orbitAng = state.time * 0.62 + carIdx * 1.1;
      const rad = Math.min(98, act.distRad);
      const dX = Math.max(-60, Math.min(WORLD_WIDTH + 60, act.x + Math.cos(orbitAng) * rad));
      const dZ = Math.max(-60, Math.min(WORLD_HEIGHT + 60, act.z + Math.sin(orbitAng) * rad));
      const gH = sampleTerrainHeight(biome, dX, dZ);
      const dY = Math.max(gH + 22, act.y + 44 + Math.sin(state.time * 0.9) * 8);
      if (!rig.initialized) {
        rig.angle = orbitAng;
        rig.backDist = rad;
        rig.camHeight = dY;
        rig.carY = act.y;
        rig.initialized = true;
      } else {
        const blend = 1 - Math.exp(-3.6 * dt);
        rig.angle = lerpAngle(rig.angle, orbitAng, blend);
        rig.backDist += (rad - rig.backDist) * blend;
        rig.camHeight += (dY - rig.camHeight) * blend;
        rig.carY += (act.y - rig.carY) * blend;
      }
      return {
        camX: dX,
        camY: Math.max(gH + 18, rig.camHeight),
        camZ: dZ,
        lookX: act.x + Math.cos(act.angle) * 10,
        lookY: act.y + 3,
        lookZ: act.z + Math.sin(act.angle) * 10,
        fov: 54,
      };
    }
    const bridge =
      car.layer === 1
        ? getBridgeElevation(state.track, car.lastNodeIdx)
        : { height: 0, pitch: 0, onBridge: false };
    const terrain = sampleTerrainSlope(biome, pose.x, pose.y, pose.angle);
    const baseGroundY = bridge.onBridge ? bridge.height : terrain.height;
    const targetCarY = baseGroundY + pose.z * 0.9;

    // Sega Rally / Art of Rally Chase Camera: follow travel velocity vector (0.82 blend!)
    // so when the car kicks sideways into a 35-45 deg rally drift, you SEE the entire flank sliding across the road!
    let targetAngle = pose.angle;
    if (speed > 26) {
      const velAngle = Math.atan2(car.vy, car.vx);
      const fwdDot = Math.cos(pose.angle) * Math.cos(velAngle) + Math.sin(pose.angle) * Math.sin(velAngle);
      if (fwdDot > 0.05) {
        targetAngle = lerpAngle(pose.angle, velAngle, 0.82);
      }
    }

    // Sega Rally / Forza Low-Slung Optical-Flow Chase Camera:
    // Pulls back slightly on explosive accel/Turbo, dives closer under hard braking, and warps FOV up to 82 deg!
    const accelRate = rig.initialized ? (speed - rig.prevSpeed) / Math.max(0.008, dt) : 0;
    rig.prevSpeed = speed;
    const targetSurge = Math.max(-3.6, Math.min(4.8, accelRate * 0.016 + (car.boosting ? 2.8 : 0)));
    rig.surge += (targetSurge - rig.surge) * (1 - Math.exp(-8.5 * dt));

    const targetBackDist = 27.5 + Math.min(5.5, speed * 0.025) + rig.surge;
    const targetCamHeight = 15.8 + Math.min(1.8, speed * 0.008) + pose.z * 0.24;

    if (!rig.initialized) {
      rig.angle = targetAngle;
      rig.backDist = targetBackDist;
      rig.camHeight = targetCamHeight;
      rig.carY = targetCarY;
      rig.surge = 0;
      rig.initialized = true;
    } else {
      const angAlpha = 1 - Math.exp(-7.2 * dt);
      const smoothAlpha = 1 - Math.exp(-10.5 * dt);
      rig.angle = lerpAngle(rig.angle, targetAngle, angAlpha);
      rig.backDist += (targetBackDist - rig.backDist) * smoothAlpha;
      rig.camHeight += (targetCamHeight - rig.camHeight) * smoothAlpha;
      rig.carY += (targetCarY - rig.carY) * smoothAlpha;
    }

    // Subtle high-speed loose-surface micro-rumble for raw Group-B speed sensation (never shakes on smooth idle!)
    const roughSurf = car.currentSurface !== 2 && car.currentSurface !== 3; // Gravel/Mud/Water/Snow
    const rumbleAmp =
      car.z <= 0.5 && speed > 135
        ? Math.min(0.42, ((speed - 135) / 140) * (roughSurf ? 0.36 : 0.14))
        : 0;
    const rumbleX = rumbleAmp > 0 ? Math.sin(state.time * 58 + carIdx) * rumbleAmp : 0;
    const rumbleY = rumbleAmp > 0 ? Math.cos(state.time * 73 + carIdx) * rumbleAmp * 0.8 : 0;

    // Anchor chase camera directly to sub-frame interpolated car pose -> ZERO 60Hz/120Hz vibration or blur!
    const camX = pose.x - Math.cos(rig.angle) * rig.backDist + rumbleX;
    const camZ = pose.y - Math.sin(rig.angle) * rig.backDist;
    const camGroundY = sampleTerrainHeight(biome, camX, camZ);
    // Prevent steep hills behind the car from ever clipping through the camera!
    const camY = Math.max(camGroundY + 9.5, rig.carY + rig.camHeight) + rumbleY;

    const lookX = pose.x + Math.cos(rig.angle) * 42;
    const lookZ = pose.y + Math.sin(rig.angle) * 42;
    const lookSlopeLift = bridge.onBridge
      ? bridge.pitch * 18
      : Math.max(-14, Math.min(18, terrain.forwardSlope * 34));

    // Dramatic arcade speed-warping FOV: 56 deg idle -> 72 deg flat-out -> 82 deg Turbo Boost!
    const speedFrac = Math.min(1, speed / 225);
    const fov = 56 + speedFrac * 16 + (car.boosting ? 10 : 0);
    return {
      camX,
      camY,
      camZ,
      lookX,
      lookY: rig.carY + 2.8 + lookSlopeLift,
      lookZ,
      fov,
    };
  }

  private applyChaseCamera(
    cam: THREE.PerspectiveCamera,
    rig: ChaseRigState,
    carIdx: number,
    state: RenderContextState,
    dt: number,
  ): void {
    const ch = this.computeChasePose(rig, carIdx, state, dt);
    const shake = state.shakeAmount > 0.2 ? state.shakeAmount * 0.45 : 0;
    cam.position.set(
      ch.camX + (Math.random() - 0.5) * shake,
      ch.camY + (Math.random() - 0.5) * shake,
      ch.camZ + (Math.random() - 0.5) * shake,
    );
    cam.lookAt(ch.lookX, ch.lookY, ch.lookZ);
    if (Math.abs(cam.fov - ch.fov) > 0.1) {
      cam.fov += (ch.fov - cam.fov) * Math.min(1, 8 * dt);
      cam.updateProjectionMatrix();
    }
  }

  render(
    state: RenderContextState,
    cameraMode: CameraMode,
    playerCount: PlayerCount,
    dt: number,
    droneMode = false,
    fullViewport = false,
    spectatorInput?: SpectatorDroneInput,
  ): ProjectedHonk[] {
    this.syncTrack(state);
    const { width, height } = this.ensureSize();

    // Sync live tire-rut decals onto 3D ground texture every 3 frames
    this.decalTick++;
    if (this.trackAssets && this.decalTick % 3 === 0) {
      this.trackAssets.groundTexCtx.drawImage(state.track.groundCanvas, 0, 0);
      this.trackAssets.groundTexCtx.drawImage(state.particles.decalGroundCanvas, 0, 0);
      this.trackAssets.groundTexture.needsUpdate = true;
    }

    // Update 3D gantry glowing emissive countdown lights
    if (this.trackAssets) {
      for (let b = 0; b < this.trackAssets.gantryLights.length; b++) {
        const mat = this.trackAssets.gantryLights[b];
        if (state.countdownValue === null) {
          mat.color.setHex(0x2c3445);
          mat.emissive.setHex(0x000000);
        } else if (state.countdownValue === 0) {
          mat.color.setHex(0x4df58b);
          mat.emissive.setHex(0x36f07a);
        } else {
          const litRed = 3 - state.countdownValue >= b;
          mat.color.setHex(litRed ? 0xff3b30 : 0x2c3445);
          mat.emissive.setHex(litRed ? 0xff2218 : 0x000000);
        }
      }

      const finalLap = state.cars.some((c) => c.lap >= 4);
      const spSpeed = finalLap ? 14 : 5;
      for (const sp of this.trackAssets.spectatorMeshes) {
        const hop = Math.max(0, Math.sin(state.time * spSpeed + sp.phase)) * (finalLap ? 1.8 : 0.7);
        sp.mesh.position.y = sp.baseY + hop;
      }
    }

    const biome = state.track.def.biome;
    const atmo = getBiomeAtmosphere(biome);

    const focusIdx = Math.max(0, Math.min(Math.max(0, state.cars.length - 1), state.focusCarIdx ?? 0));
    const focusCar = state.cars[focusIdx] ?? state.cars[0];

    // Hide all car rigs first, then bind each car to its chosen livery rig (with collision fallback)
    for (let i = 0; i < this.carRigs.length; i++) {
      this.carRigs[i].root.visible = false;
      this.heliMeshes[i].root.visible = false;
      this.carAuras[i].root.visible = false;
    }
    const usedRig = [false, false, false, false];
    const carRigPositions: Array<{ x: number; y: number; z: number } | null> = [];

    // Update 3D Rally Cars + Headlight PointLights + Rescue Helicopters
    for (let i = 0; i < state.cars.length && i < this.carRigs.length; i++) {
      const car = state.cars[i];
      let rigIdx = ((car.liveryIndex % 4) + 4) % 4;
      if (usedRig[rigIdx]) {
        const free = usedRig.findIndex((u) => !u);
        if (free >= 0) rigIdx = free;
      }
      usedRig[rigIdx] = true;
      const rig = this.carRigs[rigIdx];
      const heli = this.heliMeshes[i];

      const blinkHide = car.invulnTimer > 0 && Math.floor(state.time * 16) % 2 === 0;
      rig.root.visible = !car.eliminated && car.crashTimer <= 0 && !blinkHide;

      const pose = interpCarPose(car, state.interpAlpha);
      const bridge =
        car.layer === 1
          ? getBridgeElevation(state.track, car.lastNodeIdx)
          : { height: 0, pitch: 0, onBridge: false };
      const terrain = sampleTerrainSlope(biome, pose.x, pose.y, pose.angle);
      const groundH = bridge.onBridge ? bridge.height : terrain.height;
      const yPos = groundH + pose.z * 0.9;
      carRigPositions[i] = { x: pose.x, y: yPos, z: pose.y };

      rig.root.position.set(pose.x, yPos, pose.y);
      rig.root.rotation.y = -pose.angle;

      // Expressive spring-damper rally suspension, weight transfer, moving panels & barrel-rollover tumbling!
      const speed = Math.hypot(car.vx, car.vy);
      const lat = -Math.sin(pose.angle) * car.vx + Math.cos(pose.angle) * car.vy;
      const susp = car.suspension;
      const dmg = car.damage;

      if (car.rollTimer > 0 || Math.abs(car.rollAngle) > 0.05) {
        // Flip the entire car rig (wheels + body!) during barrel-rolls & helicopter uprighting!
        rig.body.position.y = 0;
        rig.body.rotation.x = 0;
        rig.body.rotation.z = 0;
        rig.root.rotation.order = 'YXZ';
        rig.root.rotation.x = car.rollAngle;
        rig.root.rotation.z = car.pitchAngle;
        // Keep roof above ground when upside-down!
        const invertedLift = (1 - Math.cos(car.rollAngle)) * 2.4;
        rig.root.position.y = yPos + invertedLift;
      } else {
        // Pitch entire car (body + rear wheels!) around front axle when standing on front wheels ("stoppie"!)
        rig.root.rotation.order = 'YXZ';
        rig.root.rotation.x = 0;
        rig.root.rotation.z = susp.noseStandAngle;
        // Keep front wheels planted flush on the road while the rear axle & tires soar up into the air!
        const frontPivotLift = susp.noseStandAngle < 0 ? 3.7 * Math.sin(-susp.noseStandAngle) : 0;
        rig.root.position.y = yPos + frontPivotLift;

        const terrainPitch = bridge.onBridge ? bridge.pitch : Math.atan(terrain.forwardSlope);
        const terrainBank = bridge.onBridge ? 0 : -Math.atan(terrain.rightSlope) * 0.85;
        const rollTarget = Math.max(-0.52, Math.min(0.52, terrainBank + susp.roll));
        const pitchTarget =
          pose.z > 0.5
            ? Math.max(-0.28, Math.min(0.32, car.vz * 0.0042))
            : terrainPitch + susp.pitch;

        rig.body.position.y = susp.heave * 0.78;
        rig.body.rotation.x += (rollTarget - rig.body.rotation.x) * Math.min(1, 18 * dt);
        rig.body.rotation.z += (pitchTarget - rig.body.rotation.z) * Math.min(1, 18 * dt);
      }

      // Animate all 4 independent wheel assemblies: wheel travel, coilover spring compression, wishbones & 2WD rear wheelspin!
      const wheelSpin = speed * dt * 0.35;
      const rearWheelSpin =
        susp.throttleActive && (!susp.rearGrounded || car.boosting || car.driftIntensity > 0.28)
          ? Math.max(wheelSpin * 2.4, 18 * dt)
          : wheelSpin;
      const frontSteer = Math.max(-0.58, Math.min(0.58, -car.angularVel * 0.11 + lat * 0.0062));
      for (let wi = 0; wi < rig.wheelAssemblies.length; wi++) {
        const wa = rig.wheelAssemblies[wi];
        const travel = susp.wheelTravel[wi] ?? 0; // -0.98 droop .. +0.95 compressed
        const wheelY = 1.42 + travel * 0.68;
        wa.pivot.position.y = wheelY;
        wa.tire.rotation.z -= wa.isFront ? wheelSpin : rearWheelSpin;
        if (wa.isFront) {
          wa.pivot.rotation.y = frontSteer;
        }
        // Stretch/compress bright yellow coilover spring & chrome strut between chassis tower and wheel hub!
        const towerY = 3.05 + rig.body.position.y;
        const span = Math.max(0.55, towerY - wheelY);
        wa.spring.position.y = wheelY + span * 0.5;
        wa.spring.scale.y = span / 1.5;
        wa.strut.position.y = wheelY + span * 0.5;
        wa.strut.scale.y = span / 1.85;
        // Pivot lower A-arm wishbone dynamically between chassis floorpan and moving wheel hub!
        const sideSign = Math.sign(wa.baseZ);
        const hubDeltaY = wheelY - (1.6 + rig.body.position.y);
        wa.wishbone.position.y = 1.6 + rig.body.position.y + hubDeltaY * 0.5;
        wa.wishbone.rotation.x = -sideSign * Math.atan2(hubDeltaY, 2.2);
      }

      // Animate GTA-style articulated body damage: crumple zones, sagging bumpers, flapping hood/doors, crooked wing!
      rig.frontNoseGroup.scale.x = 1 - dmg.front * 0.14;
      rig.frontNoseGroup.position.x = 3.9 - dmg.front * 0.35;
      rig.frontNoseGroup.rotation.z = -dmg.front * 0.08;

      rig.rearTailGroup.scale.x = 1 - dmg.rear * 0.13;
      rig.rearTailGroup.position.x = -4.35 + dmg.rear * 0.3;
      rig.rearTailGroup.rotation.z = dmg.rear * 0.07;

      // Front bumper: intact -> dangling crooked -> detached!
      rig.frontBumperGroup.visible = dmg.frontBumper !== 'detached';
      if (rig.frontBumperGroup.visible) {
        const loose = dmg.frontBumper === 'loose';
        const rattle = loose ? Math.sin(state.time * 28 + car.id) * 0.06 * Math.min(1, speed / 70) : 0;
        rig.frontBumperGroup.position.set(
          6.05 - dmg.front * 0.45,
          1.55 - susp.frontBumperSag * 0.42,
          loose ? 0.22 : 0,
        );
        rig.frontBumperGroup.rotation.set(
          susp.frontBumperSag * 0.18 + rattle,
          loose ? 0.14 : 0,
          -susp.frontBumperSag * 0.12,
        );
      }

      // Rear bumper + mudflaps
      rig.rearBumperGroup.visible = dmg.rearBumper !== 'detached';
      if (rig.rearBumperGroup.visible) {
        const loose = dmg.rearBumper === 'loose';
        const rattle = loose ? Math.sin(state.time * 24 + car.id * 3) * 0.06 * Math.min(1, speed / 70) : 0;
        rig.rearBumperGroup.position.set(
          -6.15 + dmg.rear * 0.38,
          1.45 - susp.rearBumperSag * 0.42,
          loose ? -0.22 : 0,
        );
        rig.rearBumperGroup.rotation.set(
          -susp.rearBumperSag * 0.2 + rattle,
          loose ? -0.14 : 0,
          susp.rearBumperSag * 0.12,
        );
      }

      // Hinged flapping hood (pops open in the wind & exposes the 3D engine bay when loose/detached!)
      rig.hoodPivot.visible = dmg.hood !== 'detached';
      if (rig.hoodPivot.visible) {
        rig.hoodPivot.rotation.z = susp.hoodAngle;
        rig.hoodPivot.rotation.x = dmg.hood === 'loose' ? Math.sin(state.time * 18 + car.id) * 0.04 : 0;
      }

      // Hinged left & right doors (swing open in turns when unlatched -> rip off on T-bones!)
      rig.leftDoorPivot.visible = dmg.leftDoor !== 'detached';
      if (rig.leftDoorPivot.visible) {
        rig.leftDoorPivot.rotation.y = -susp.leftDoorAngle;
      }
      rig.rightDoorPivot.visible = dmg.rightDoor !== 'detached';
      if (rig.rightDoorPivot.visible) {
        rig.rightDoorPivot.rotation.y = susp.rightDoorAngle;
      }

      // Rear WRC rally spoiler (tilts crooked on rear/rollover hits -> detaches!)
      rig.spoilerGroup.visible = dmg.spoiler !== 'detached';
      if (rig.spoilerGroup.visible) {
        const loose = dmg.spoiler === 'loose';
        rig.spoilerGroup.rotation.set(
          susp.spoilerTilt * 0.55 + (loose ? Math.sin(state.time * 22 + car.id) * 0.05 : 0),
          loose ? susp.spoilerTilt * 0.25 : 0,
          0,
        );
      }

      // Individual shattering headlights (flicker/die cleanly on damaged corner!)
      const flickerL = dmg.leftHeadlightBroken && Math.sin(state.time * 47 + car.id) > 0.85 ? 0.35 : 0;
      const flickerR = dmg.rightHeadlightBroken && Math.sin(state.time * 53 + car.id) > 0.85 ? 0.35 : 0;
      rig.leftHeadlightMat.emissiveIntensity = dmg.leftHeadlightBroken ? flickerL : 2.0;
      rig.leftHeadlightMat.color.setHex(dmg.leftHeadlightBroken ? 0x2a2f3a : 0xfff7cc);
      rig.rightHeadlightMat.emissiveIntensity = dmg.rightHeadlightBroken ? flickerR : 2.0;
      rig.rightHeadlightMat.color.setHex(dmg.rightHeadlightBroken ? 0x2a2f3a : 0xfff7cc);

      // Hot glowing exhaust tips on Turbo Boost + molten engine block glow when critical!
      if (car.boosting) {
        rig.exhaustMat.emissive.setHex(0x38bdf8);
        rig.exhaustMat.emissiveIntensity = 2.6 + Math.sin(state.time * 45) * 0.6;
      } else {
        rig.exhaustMat.emissive.setHex(0xff5500);
        rig.exhaustMat.emissiveIntensity = Math.max(0, (speed - 120) * 0.01);
      }
      if (dmg.fireTimer > 0 || dmg.health < 28) {
        rig.engineGlowMat.emissive.setHex(0xff3b00);
        rig.engineGlowMat.emissiveIntensity = dmg.fireTimer > 0 ? 3.5 : 1.4;
      } else {
        rig.engineGlowMat.emissiveIntensity = 0;
      }

      // Emissive brake/handbrake tail lights flare bright crimson!
      rig.brakeLightMat.emissiveIntensity = car.handbraking ? 3.4 : 0.65;

      // Dynamic 3D headlight illumination pool on the road ahead of P1 & P2 (dims if headlights shattered!)
      const intactLights = (dmg.leftHeadlightBroken ? 0 : 1) + (dmg.rightHeadlightBroken ? 0 : 1);
      rig.headlightBeam.visible = atmo.headlights && intactLights > 0;
      if (i === focusIdx || (i === 1 && playerCount === 2 && focusIdx === 0)) {
        const hl = i === focusIdx ? this.headlight1 : this.headlight2;
        if (car.crashTimer <= 0 && intactLights > 0) {
          hl.position.set(pose.x + Math.cos(pose.angle) * 16, yPos + 5.5, pose.y + Math.sin(pose.angle) * 16);
          hl.intensity = (atmo.headlights ? 160 : 52) * (intactLights * 0.5);
        } else {
          hl.intensity = 0;
        }
      }

      if (car.respawnTimer > 0) {
        heli.root.visible = true;
        heli.root.position.set(pose.x, yPos + 14, pose.y);
        heli.root.rotation.y = -pose.angle;
        heli.rotor.rotation.y += dt * 28;
      } else {
        heli.root.visible = false;
      }

      // Per-Car 3D Active Power-Up Visuals (Anti-Gravity 3m Hover Disc/Beam, Shield Dome, Rainbow Star, Cryo Ice!)
      const aura = this.carAuras[i];
      const pu = car.powerUps;
      if (pu.shieldTimer > 0) {
        (aura.shieldDome.material as THREE.MeshStandardMaterial).color.setHex(0x67e8f9);
        (aura.shieldDome.material as THREE.MeshStandardMaterial).emissive.setHex(0x06b6d4);
      }
      const anyAura =
        !car.eliminated &&
        car.crashTimer <= 0 &&
        (pu.antigravTimer > 0 || pu.shieldTimer > 0 || pu.starTimer > 0 || pu.frozenTimer > 0);
      aura.root.visible = anyAura;
      if (anyAura) {
        aura.root.position.set(pose.x, yPos, pose.y);
        aura.root.rotation.y = -pose.angle;

        const hovering = pu.antigravTimer > 0;
        aura.hoverRing.visible = hovering;
        aura.hoverBeam.visible = hovering;
        if (hovering) {
          const pulse = 1 + Math.sin(state.time * 16) * 0.08;
          aura.hoverRing.scale.set(pulse, pulse, 1);
          aura.hoverBeam.scale.set(1, Math.max(0.2, (pose.z * 0.9) / 10.5), 1);
          aura.hoverBeam.position.y = -(pose.z * 0.45);
        }

        aura.shieldDome.visible = pu.shieldTimer > 0;
        if (pu.shieldTimer > 0) {
          const sp = 1 + Math.sin(state.time * 9) * 0.04;
          aura.shieldDome.scale.set(1.22 * sp, 0.72 * sp, 0.85 * sp);
        }

        aura.starShell.visible = pu.starTimer > 0;
        if (pu.starTimer > 0) {
          const hue = (state.time * 1.9 + i * 0.25) % 1;
          (aura.starShell.material as THREE.MeshBasicMaterial).color.setHSL(hue, 1.0, 0.6);
          aura.starShell.rotation.y = state.time * 5.5;
          aura.starShell.rotation.x = state.time * 3.2;
        }

        aura.iceShell.visible = pu.frozenTimer > 0;
      }
    }
    if (playerCount < 2 || state.cars.length < 2 || focusIdx !== 0) {
      this.headlight2.intensity = 0;
    }

    // Dynamic impact/spark flash light OR turbo exhaust flame glow near focused player car!
    if (state.shakeAmount > 0.8 && focusCar) {
      const p1 = focusCar;
      const bridge =
        p1.layer === 1
          ? getBridgeElevation(state.track, p1.lastNodeIdx)
          : { height: 0, pitch: 0, onBridge: false };
      const baseH = bridge.onBridge ? bridge.height : sampleTerrainHeight(biome, p1.x, p1.y);
      this.sparkLight.color.setHex(0xff9d3b);
      this.sparkLight.position.set(p1.x, baseH + p1.z + 5, p1.y);
      this.sparkLight.intensity = Math.min(260, state.shakeAmount * 55);
    } else if (focusCar?.boosting) {
      const p1 = focusCar;
      const p1Pose = interpCarPose(p1, state.interpAlpha);
      const bridge =
        p1.layer === 1
          ? getBridgeElevation(state.track, p1.lastNodeIdx)
          : { height: 0, pitch: 0, onBridge: false };
      const baseH = bridge.onBridge ? bridge.height : sampleTerrainHeight(biome, p1Pose.x, p1Pose.y);
      this.sparkLight.color.setHex(0x66e0ff);
      this.sparkLight.position.set(
        p1Pose.x - Math.cos(p1Pose.angle) * 9,
        baseH + p1Pose.z + 3,
        p1Pose.y - Math.sin(p1Pose.angle) * 9,
      );
      this.sparkLight.intensity = 120 + Math.sin(state.time * 45) * 35;
    } else {
      this.sparkLight.intensity *= Math.max(0, 1 - 14 * dt);
    }

    // Update Time Trial Ghost Car
    if (state.ghostPose) {
      const gp = state.ghostPose;
      let gElev = sampleTerrainHeight(biome, gp.x, gp.y);
      if (gp.layer === 1) {
        let bestD = Infinity;
        let bestIdx = 0;
        for (let i = 0; i < state.track.nodes.length; i += 2) {
          const nd = state.track.nodes[i];
          const d = (nd.x - gp.x) * (nd.x - gp.x) + (nd.y - gp.y) * (nd.y - gp.y);
          if (d < bestD) {
            bestD = d;
            bestIdx = i;
          }
        }
        const gBr = getBridgeElevation(state.track, bestIdx);
        if (gBr.onBridge) gElev = gBr.height;
      }
      this.ghostRig.root.visible = true;
      this.ghostRig.root.position.set(gp.x, gElev + gp.z * 0.9, gp.y);
      this.ghostRig.root.rotation.y = -gp.angle;
    } else {
      this.ghostRig.root.visible = false;
    }

    // Update 3D Destructible Cones (tumbling in 3D when knocked flying!) & Hay Bales
    let coneIdx = 0;
    let hayIdx = 0;
    for (let i = 0; i < state.props.length; i++) {
      const p = state.props[i];
      if (p.kind === 'cone') {
        if (coneIdx >= this.coneMeshes.length) continue;
        const m = this.coneMeshes[coneIdx++];
        if (!p.intact && !p.flying) {
          m.visible = false;
        } else {
          m.visible = true;
          const ph = sampleTerrainHeight(biome, p.x, p.y);
          m.position.set(p.x, ph + p.z * 0.9, p.y);
          m.rotation.set(p.flying ? p.rot : 0, p.rot * 0.7, p.flying ? p.rot * 0.8 : 0);
        }
      } else {
        if (hayIdx >= this.hayMeshes.length) continue;
        const m = this.hayMeshes[hayIdx++];
        m.visible = p.intact;
        if (p.intact) {
          const ph = sampleTerrainHeight(biome, p.x, p.y);
          m.position.set(p.x, ph - 0.3, p.y);
          m.rotation.y = (i * 1.1) % Math.PI;
        }
      }
    }
    for (let i = coneIdx; i < this.coneMeshes.length; i++) this.coneMeshes[i].visible = false;
    for (let i = hayIdx; i < this.hayMeshes.length; i++) this.hayMeshes[i].visible = false;

    // Update 3D Capture the Flag Beacon + Overhead Player Waypoint Arrows!
    const ctf = state.ctfFlag;
    if (ctf && ctf.active) {
      const fh = sampleTerrainHeight(biome, ctf.x, ctf.y);
      this.flagBeacon.root.visible = true;
      this.flagBeacon.root.position.set(ctf.x, fh, ctf.y);

      // Fluttering pennant + spinning target rings + pulsing sky beam!
      this.flagBeacon.flagPivot.rotation.y = state.time * 1.4 + Math.sin(state.time * 7.5) * 0.25;
      const pulseScale = 1 + Math.sin(state.time * 6.5) * 0.08 + Math.max(0, ctf.spawnPulse) * 0.45;
      this.flagBeacon.outerRing.scale.set(pulseScale, pulseScale, 1);
      this.flagBeacon.outerRing.rotation.z = state.time * 1.6;
      const innerScale = 1 + Math.cos(state.time * 8.5) * 0.1;
      this.flagBeacon.innerRing.scale.set(innerScale, innerScale, 1);
      this.flagBeacon.orb.rotation.y = state.time * 3.5;
      this.flagBeacon.orb.position.y = 35.5 + Math.sin(state.time * 4.5) * 1.2;
      const beamMat = this.flagBeacon.beam.material as THREE.MeshBasicMaterial;
      beamMat.opacity = Math.min(0.55, 0.18 + Math.sin(state.time * 5.2) * 0.05 + Math.max(0, ctf.spawnPulse) * 0.35);

      this.flagLight.color.setHex(0xfacc15);
      this.flagLight.position.set(ctf.x, fh + 16, ctf.y);
      this.flagLight.intensity = 150 + Math.sin(state.time * 7) * 35 + Math.max(0, ctf.spawnPulse) * 160;

      // Overhead directional arrow above focused human car (and P2 in 2P Split-Screen!)
      const hideArrows = droneMode || Boolean(spectatorInput);
      for (let slot = 0; slot < 2; slot++) {
        const arrow = this.flagArrows[slot];
        const targetCarIdx = slot === 0 ? focusIdx : 1;
        const showSlot =
          !hideArrows &&
          (slot === 0 || (playerCount === 2 && focusIdx === 0 && state.cars.length >= 2));
        const car = showSlot ? state.cars[targetCarIdx] : null;
        const pos = showSlot ? carRigPositions[targetCarIdx] : null;
        if (car && pos && car.crashTimer <= 0 && car.respawnTimer <= 0 && car.isHuman) {
          const distToFlag = Math.hypot(ctf.x - pos.x, ctf.y - pos.z);
          arrow.visible = distToFlag > 22;
          if (arrow.visible) {
            const dirAng = Math.atan2(ctf.y - pos.z, ctf.x - pos.x);
            arrow.position.set(pos.x, pos.y + 10.5 + Math.sin(state.time * 7 + slot) * 0.65, pos.z);
            arrow.rotation.y = -dirAng;
          }
        } else {
          arrow.visible = false;
        }
      }
    } else {
      this.flagBeacon.root.visible = false;
      this.flagLight.intensity = 0;
      this.flagArrows[0].visible = false;
      this.flagArrows[1].visible = false;
    }

    // Update 3D Party & Arcade Mode Visuals (Bomb Tag, Derby Storm Ring, KOTH Dome, Soccer Ball, Infected Aura, Drone Reticle!)
    const ps = state.partyState;
    this.bombMesh.root.visible = false;
    this.stormRingMesh.root.visible = false;
    this.kothDomeMesh.root.visible = false;
    this.soccerBallMesh.visible = false;
    this.droneReticleMesh.root.visible = false;

    if (ps) {
      if (ps.kind === 'bomb_tag' && ps.bombCarrierId >= 0) {
        const bPos = carRigPositions[ps.bombCarrierId];
        const bCar = state.cars[ps.bombCarrierId];
        if (bPos && bCar && !bCar.eliminated) {
          this.bombMesh.root.visible = true;
          this.bombMesh.root.position.set(bPos.x, bPos.y + 8.5, bPos.z);
          const flashFreq = ps.bombTimer < 4 ? 26 : 11;
          const pulse = 0.5 + 0.5 * Math.sin(state.time * flashFreq);
          (this.bombMesh.sphere.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.6 + pulse * 2.4;
          this.bombMesh.spark.scale.setScalar(0.8 + pulse * 0.7);
          this.bombMesh.spark.rotation.y = state.time * 9;
          this.bombMesh.ring.rotation.z = state.time * 4;
          this.flagLight.position.set(bPos.x, bPos.y + 12, bPos.z);
          this.flagLight.color.setHex(0xff3b30);
          this.flagLight.intensity = 140 + pulse * 140;
        }
      } else if (ps.kind === 'derby') {
        const cH = sampleTerrainHeight(biome, WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5);
        this.stormRingMesh.root.visible = true;
        this.stormRingMesh.root.position.set(WORLD_WIDTH * 0.5, cH - 12, WORLD_HEIGHT * 0.5);
        this.stormRingMesh.wall.scale.set(ps.derbyRingRadius, 1, ps.derbyRingRadius);
        this.stormRingMesh.groundRing.scale.set(ps.derbyRingRadius, ps.derbyRingRadius, 1);
      } else if (ps.kind === 'koth') {
        const kh = sampleTerrainHeight(biome, ps.kothX, ps.kothY);
        this.kothDomeMesh.root.visible = true;
        this.kothDomeMesh.root.position.set(ps.kothX, kh, ps.kothY);
        this.kothDomeMesh.dome.scale.set(ps.kothRadius, 1, ps.kothRadius);
        this.kothDomeMesh.ring.scale.set(ps.kothRadius, ps.kothRadius, 1);
        this.kothDomeMesh.ring.rotation.z = state.time * 1.4;
        const ownerCar = ps.kothOwnerId >= 0 ? state.cars[ps.kothOwnerId] : null;
        const kHex = ps.kothContested
          ? 0xfacc15
          : ownerCar
            ? new THREE.Color(ownerCar.primaryColor).getHex()
            : 0x38bdf8;
        (this.kothDomeMesh.dome.material as THREE.MeshBasicMaterial).color.setHex(kHex);
        (this.kothDomeMesh.ring.material as THREE.MeshBasicMaterial).color.setHex(kHex);
        (this.kothDomeMesh.beam.material as THREE.MeshBasicMaterial).color.setHex(kHex);
        this.flagLight.position.set(ps.kothX, kh + 18, ps.kothY);
        this.flagLight.color.setHex(kHex);
        this.flagLight.intensity = 180;
      } else if (ps.kind === 'soccer' && ps.soccerBall) {
        const b = ps.soccerBall;
        const bh = sampleTerrainHeight(biome, b.x, b.y);
        this.soccerBallMesh.visible = true;
        this.soccerBallMesh.position.set(b.x, bh + b.radius + b.z * 0.9, b.y);
        this.soccerBallMesh.rotation.set(b.rotX, 0, b.rotZ);
      } else if (ps.kind === 'infection') {
        // Neon toxic green glow around infected cars!
        for (let i = 0; i < state.cars.length && i < this.carAuras.length; i++) {
          const c = state.cars[i];
          const pos = carRigPositions[i];
          if (c.infected && !c.eliminated && pos && c.powerUps.shieldTimer <= 0) {
            const aura = this.carAuras[i];
            aura.root.visible = true;
            aura.root.position.set(pos.x, pos.y, pos.z);
            aura.shieldDome.visible = true;
            (aura.shieldDome.material as THREE.MeshStandardMaterial).color.setHex(0x4ade80);
            (aura.shieldDome.material as THREE.MeshStandardMaterial).emissive.setHex(0x16a34a);
          }
        }
      } else if (ps.kind === 'drone_hunt') {
        const dx = Math.max(24, Math.min(WORLD_WIDTH - 24, this.freeDronePos.x));
        const dz = Math.max(24, Math.min(WORLD_HEIGHT - 24, this.freeDronePos.z));
        const dh = sampleTerrainHeight(biome, dx, dz);
        this.droneReticleMesh.root.visible = true;
        this.droneReticleMesh.root.position.set(dx, dh, dz);
        this.droneReticleMesh.outer.rotation.z = state.time * 2.2;
        this.droneReticleMesh.inner.rotation.z = -state.time * 3.5;
      }

      // Reuse overhead golden waypoint arrows for KOTH Hill, Rally Soccer Ball, or Bomb Tag target!
      if (!ctf && (ps.kind === 'koth' || ps.kind === 'soccer')) {
        const tx = ps.kind === 'koth' ? ps.kothX : (ps.soccerBall?.x ?? WORLD_WIDTH * 0.5);
        const ty = ps.kind === 'koth' ? ps.kothY : (ps.soccerBall?.y ?? WORLD_HEIGHT * 0.5);
        const hideArrows = droneMode || Boolean(spectatorInput);
        for (let slot = 0; slot < 2; slot++) {
          const arrow = this.flagArrows[slot];
          const targetCarIdx = slot === 0 ? focusIdx : 1;
          const showSlot = !hideArrows && (slot === 0 || (playerCount === 2 && focusIdx === 0 && state.cars.length >= 2));
          const car = showSlot ? state.cars[targetCarIdx] : null;
          const pos = showSlot ? carRigPositions[targetCarIdx] : null;
          if (car && pos && !car.eliminated && car.crashTimer <= 0 && car.respawnTimer <= 0 && car.isHuman) {
            const d = Math.hypot(tx - pos.x, ty - pos.z);
            arrow.visible = d > 36;
            if (arrow.visible) {
              arrow.position.set(pos.x, pos.y + 10.5 + Math.sin(state.time * 7 + slot) * 0.65, pos.z);
              arrow.rotation.y = -Math.atan2(ty - pos.z, tx - pos.x);
            }
          } else {
            arrow.visible = false;
          }
        }
      }
    }

    // Update 3D Spinning Mystery Power-Up Item Boxes!
    for (let i = 0; i < this.powerUpBoxMeshes.length; i++) {
      const m = this.powerUpBoxMeshes[i];
      const box = state.powerUpBoxes[i];
      if (!box || !box.active) {
        m.root.visible = false;
        continue;
      }
      m.root.visible = true;
      const bh =
        sampleTerrainHeight(biome, box.x, box.y) + (box.layer === 1 ? BRIDGE_PEAK_HEIGHT * 0.72 : 0);
      const bob = Math.sin(box.spinPhase * 1.3) * 1.1;
      m.root.position.set(box.x, bh + 4.4 + bob, box.y);
      m.outer.rotation.set(box.spinPhase * 0.7, box.spinPhase, box.spinPhase * 0.45);
      m.core.rotation.set(-box.spinPhase * 1.4, -box.spinPhase * 1.1, 0);
      m.ring.rotation.z = box.spinPhase * 1.6;
      const hue = (state.time * 0.55 + i * 0.14) % 1;
      (m.outer.material as THREE.MeshStandardMaterial).color.setHSL(hue, 0.9, 0.58);
      (m.outer.material as THREE.MeshStandardMaterial).emissive.setHSL(hue, 0.9, 0.28);
    }

    // Update 3D Power-Up Hazards & Projectiles (Oil Slicks, Blast Mines, Homing Rockets, Ice Waves, Shockwaves)
    for (let i = 0; i < this.powerUpHazardMeshes.length; i++) {
      const m = this.powerUpHazardMeshes[i];
      const hz = state.powerUpHazards[i];
      if (!hz) {
        m.root.visible = false;
        continue;
      }
      m.root.visible = true;
      const hh =
        sampleTerrainHeight(biome, hz.x, hz.y) + (hz.layer === 1 ? BRIDGE_PEAK_HEIGHT * 0.72 : 0);
      m.root.position.set(hz.x, hh + hz.z * 0.9, hz.y);
      m.root.rotation.y = -hz.angle;

      m.oilMesh.visible = hz.kind === 'oil';
      m.mineGroup.visible = hz.kind === 'mine';
      m.rocketGroup.visible = hz.kind === 'rocket';
      m.iceWaveMesh.visible = hz.kind === 'ice_wave';
      m.shockRing.visible = hz.kind === 'shockwave';

      if (hz.kind === 'mine') {
        const blink = Math.sin(state.time * 18) > 0;
        (m.mineLight.material as THREE.MeshBasicMaterial).color.setHex(blink ? 0xff3b30 : 0x6b0f0a);
      } else if (hz.kind === 'ice_wave') {
        m.iceWaveMesh.rotation.y = state.time * 6;
      } else if (hz.kind === 'shockwave') {
        m.shockRing.scale.set(hz.radius, hz.radius, 1);
        const alpha = Math.max(0.05, hz.life / Math.max(0.01, hz.maxLife));
        (m.shockRing.material as THREE.MeshBasicMaterial).opacity = alpha * 0.88;
      }
    }

    // Update 3D Flying Detached Car Debris (bumpers, hoods, doors, spoilers tumbling across the hills!)
    let debIdx = 0;
    for (let i = 0; i < state.debris.length && debIdx < this.debrisMeshes.length; i++) {
      const dp = state.debris[i];
      if (!dp.active) continue;
      const dm = this.debrisMeshes[debIdx++];
      dm.root.visible = true;
      const baseH =
        sampleTerrainHeight(biome, dp.x, dp.y) + (dp.layer === 1 ? BRIDGE_PEAK_HEIGHT * 0.72 : 0);
      dm.root.position.set(dp.x, baseH + dp.z * 0.9, dp.y);
      dm.root.rotation.set(dp.rx, dp.ry, dp.rz);
      const fadeScale = dp.life < 1.2 ? Math.max(0.05, dp.life / 1.2) : 1;
      dm.root.scale.setScalar(fadeScale);

      if (dp.kind === 'frontBumper' || dp.kind === 'rearBumper') {
        dm.mainMat.color.setHex(0x1f2532);
        dm.trimMat.color.set(dp.accentHex);
        dm.mainMesh.scale.set(1.1, 1.05, 6.5);
        dm.trimMesh.scale.set(0.35, 0.32, 6.2);
        dm.trimMesh.position.set(0.45, 0.25, 0);
      } else if (dp.kind === 'hood') {
        dm.mainMat.color.set(dp.colorHex);
        dm.trimMat.color.set(dp.accentHex);
        dm.mainMesh.scale.set(4.1, 0.3, 4.9);
        dm.trimMesh.scale.set(4.15, 0.34, 1.85);
        dm.trimMesh.position.set(0, 0.04, 0);
      } else if (dp.kind === 'spoiler') {
        dm.mainMat.color.set(dp.accentHex);
        dm.trimMat.color.setHex(0x1f2532);
        dm.mainMesh.scale.set(1.5, 0.35, 6.7);
        dm.trimMesh.scale.set(0.55, 1.0, 4.6);
        dm.trimMesh.position.set(0, -0.5, 0);
      } else {
        // Left / Right door panel
        dm.mainMat.color.set(dp.colorHex);
        dm.trimMat.color.set(dp.accentHex);
        dm.mainMesh.scale.set(4.4, 1.4, 0.38);
        dm.trimMesh.scale.set(4.2, 0.28, 0.44);
        dm.trimMesh.position.set(0, -0.1, 0);
      }
    }
    for (let i = debIdx; i < this.debrisMeshes.length; i++) this.debrisMeshes[i].root.visible = false;

    // Update 3D Metallic Golden Wrenches
    for (let i = 0; i < this.wrenchMeshes.length; i++) {
      const wm = this.wrenchMeshes[i];
      const w = state.wrenches[i];
      if (!w || !w.active) {
        wm.visible = false;
        continue;
      }
      wm.visible = true;
      const baseH =
        sampleTerrainHeight(biome, w.x, w.y) + (w.layer === 1 ? BRIDGE_PEAK_HEIGHT * 0.85 : 0);
      wm.position.set(w.x, baseH + 3.2 + Math.sin(w.spinPhase) * 1.2, w.y);
      wm.rotation.y = w.spinPhase;
    }

    // Update 3D Dust Devil Tornado
    if (state.tornado.active) {
      this.tornadoMesh.root.visible = true;
      const th = sampleTerrainHeight(biome, state.tornado.x, state.tornado.y);
      this.tornadoMesh.root.position.set(state.tornado.x, th, state.tornado.y);
      for (let i = 0; i < this.tornadoMesh.rings.length; i++) {
        const ring = this.tornadoMesh.rings[i];
        ring.position.x = Math.sin(state.tornado.phase + i * 1.4) * 2.2;
        ring.position.z = Math.cos(state.tornado.phase + i * 1.4) * 2.2;
        ring.rotation.y = state.tornado.phase * (i % 2 === 0 ? 1 : -1);
      }
    } else {
      this.tornadoMesh.root.visible = false;
    }

    // Update Instanced 3D Particles (split crisp sparks/flames vs soft semi-transparent smoke/dust!)
    let pCount = 0;
    let sCount = 0;
    const parts = state.particles.particles;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (!p.active) continue;
      const frac = 1 - p.life / p.maxLife;
      const baseY =
        sampleTerrainHeight(biome, p.x, p.y) + (p.layer === 1 ? BRIDGE_PEAK_HEIGHT * 0.72 : 0);
      const py = baseY + (p.soft ? 1.1 + frac * 4.2 : 1.4 + frac * 6.5);
      const s = p.size * (p.soft ? 0.55 + (1 - frac) * 0.45 : 0.6 + (1 - frac) * 0.5);
      this.dummy.position.set(p.x, py, p.y);
      this.dummy.scale.set(s, s, s);
      this.dummy.rotation.set(frac * 2, frac * 3, 0);
      this.dummy.updateMatrix();
      this.tempCol.set(p.color);

      if (p.soft) {
        if (sCount < MAX_3D_PARTICLES) {
          this.smokeInst.setMatrixAt(sCount, this.dummy.matrix);
          this.smokeInst.setColorAt(sCount, this.tempCol);
          sCount++;
        }
      } else if (pCount < MAX_3D_PARTICLES) {
        this.particleInst.setMatrixAt(pCount, this.dummy.matrix);
        this.particleInst.setColorAt(pCount, this.tempCol);
        pCount++;
      }
    }
    this.particleInst.count = pCount;
    this.particleInst.instanceMatrix.needsUpdate = true;
    if (this.particleInst.instanceColor) {
      this.particleInst.instanceColor.needsUpdate = true;
    }
    this.smokeInst.count = sCount;
    this.smokeInst.instanceMatrix.needsUpdate = true;
    if (this.smokeInst.instanceColor) {
      this.smokeInst.instanceColor.needsUpdate = true;
    }

    // Interactive Flyable Drone Spectator Mode OR Cinematic Auto-Flying Drone Mode!
    const isSpectator = Boolean(spectatorInput);
    const useManualDrone = Boolean(spectatorInput && !spectatorInput.autoPilot);
    if (droneMode || isSpectator) {
      let tgtFov = 58;
      let atPerimeter = false;
      let rollBank = 0;

      if (useManualDrone && spectatorInput) {
        if (!this.freeDroneInitialized) {
          this.initSpectatorDrone(state.track, this.droneInitialized);
        }

        // Apply look inputs (mouse drag / pointer lock / gamepad right stick)
        this.freeDroneYaw += spectatorInput.yawDelta;
        this.freeDronePitch = Math.max(-1.26, Math.min(0.48, this.freeDronePitch + spectatorInput.pitchDelta));

        const fwdX = Math.cos(this.freeDroneYaw);
        const fwdZ = Math.sin(this.freeDroneYaw);
        const rightX = -Math.sin(this.freeDroneYaw);
        const rightZ = Math.cos(this.freeDroneYaw);

        const maxHorizSpd = spectatorInput.boost ? 345 : 165;
        const maxVertSpd = spectatorInput.boost ? 185 : 95;
        const wantVx = (fwdX * spectatorInput.forward + rightX * spectatorInput.strafe) * maxHorizSpd;
        const wantVz = (fwdZ * spectatorInput.forward + rightZ * spectatorInput.strafe) * maxHorizSpd;
        const wantVy = spectatorInput.ascend * maxVertSpd;

        // Smooth cinema quadcopter acceleration & air damping
        const resp = 1 - Math.exp(-6.8 * dt);
        this.freeDroneVel.x += (wantVx - this.freeDroneVel.x) * resp;
        this.freeDroneVel.y += (wantVy - this.freeDroneVel.y) * resp;
        this.freeDroneVel.z += (wantVz - this.freeDroneVel.z) * resp;

        this.freeDronePos.x += this.freeDroneVel.x * dt;
        this.freeDronePos.y += this.freeDroneVel.y * dt;
        this.freeDronePos.z += this.freeDroneVel.z * dt;

        // Soft-clamped race area perimeter boundaries
        const minX = -155;
        const maxX = WORLD_WIDTH + 155;
        const minZ = -155;
        const maxZ = WORLD_HEIGHT + 155;
        const maxY = 395;
        if (this.freeDronePos.x <= minX) {
          this.freeDronePos.x = minX;
          this.freeDroneVel.x = Math.max(0, this.freeDroneVel.x);
          atPerimeter = true;
        } else if (this.freeDronePos.x >= maxX) {
          this.freeDronePos.x = maxX;
          this.freeDroneVel.x = Math.min(0, this.freeDroneVel.x);
          atPerimeter = true;
        }
        if (this.freeDronePos.z <= minZ) {
          this.freeDronePos.z = minZ;
          this.freeDroneVel.z = Math.max(0, this.freeDroneVel.z);
          atPerimeter = true;
        } else if (this.freeDronePos.z >= maxZ) {
          this.freeDronePos.z = maxZ;
          this.freeDroneVel.z = Math.min(0, this.freeDroneVel.z);
          atPerimeter = true;
        }

        const groundFloor = sampleTerrainHeight(biome, this.freeDronePos.x, this.freeDronePos.z) + 12;
        if (this.freeDronePos.y < groundFloor) {
          this.freeDronePos.y = groundFloor;
          this.freeDroneVel.y = Math.max(0, this.freeDroneVel.y);
        } else if (this.freeDronePos.y >= maxY) {
          this.freeDronePos.y = maxY;
          this.freeDroneVel.y = Math.min(0, this.freeDroneVel.y);
          atPerimeter = true;
        }

        // Optional Gimbal Car-Track Lock: keeps camera centered on chosen car while you fly freely around it!
        const trackedCar =
          spectatorInput.trackCarId >= 0 ? state.cars[spectatorInput.trackCarId] : undefined;
        if (trackedCar && trackedCar.crashTimer <= 0) {
          const tp = interpCarPose(trackedCar, state.interpAlpha);
          const carY = sampleTerrainHeight(biome, tp.x, tp.y) + tp.z + 5;
          const dx = tp.x - this.freeDronePos.x;
          const dy = carY - this.freeDronePos.y;
          const dz = tp.y - this.freeDronePos.z;
          const horiz = Math.hypot(dx, dz) || 1;
          const desiredYaw = Math.atan2(dz, dx);
          const desiredPitch = Math.max(-1.26, Math.min(0.45, Math.atan2(dy, horiz)));
          let yawDiff = desiredYaw - this.freeDroneYaw;
          while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
          while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
          const gimBlend = 1 - Math.exp(-7.5 * dt);
          this.freeDroneYaw += yawDiff * gimBlend;
          this.freeDronePitch += (desiredPitch - this.freeDronePitch) * gimBlend;
        }

        const lookDirX = Math.cos(this.freeDroneYaw) * Math.cos(this.freeDronePitch);
        const lookDirY = Math.sin(this.freeDronePitch);
        const lookDirZ = Math.sin(this.freeDroneYaw) * Math.cos(this.freeDronePitch);

        this.dronePos.copy(this.freeDronePos);
        this.droneLook.set(
          this.freeDronePos.x + lookDirX * 120,
          this.freeDronePos.y + lookDirY * 120,
          this.freeDronePos.z + lookDirZ * 120,
        );
        this.droneInitialized = true;

        // Subtle FPV quadcopter bank when strafing sideways
        const latSpeed = this.freeDroneVel.x * rightX + this.freeDroneVel.z * rightZ;
        const targetBank = Math.max(-0.11, Math.min(0.11, -latSpeed * 0.00055));
        this.freeDroneBank += (targetBank - this.freeDroneBank) * Math.min(1, 7 * dt);
        rollBank = this.freeDroneBank;
        tgtFov = spectatorInput.boost ? 66 : 58;
      } else {
        this.droneTime += dt;
        const t = this.droneTime;
        const nodes = state.track.nodes;
        const n = nodes.length;

        // Cycle smoothly every 9.5s between: (0) Low FPV Track Swoop, (1) Action Pack Heli-Orbit, (2) High Mountain Panorama
        const phaseIdx = Math.floor(t / 9.5) % 3;
        let tgtX = WORLD_WIDTH * 0.5;
        let tgtY = 140;
        let tgtZ = WORLD_HEIGHT * 0.5;
        let lookX = WORLD_WIDTH * 0.5;
        let lookY = 25;
        let lookZ = WORLD_HEIGHT * 0.5;
        tgtFov = 56;

        // Pick lead car (or tracked car in Spectator Auto-Pilot!) for action tracking
        const forceActionFollow = Boolean(spectatorInput?.actionFollow);
        let leadCar =
          spectatorInput && spectatorInput.trackCarId >= 0
            ? state.cars[spectatorInput.trackCarId]
            : undefined;
        if (leadCar && leadCar.eliminated) leadCar = undefined;
        if (!leadCar) {
          for (const c of state.cars) {
            if (c && !c.eliminated && (!leadCar || c.totalProgress > leadCar.totalProgress)) {
              leadCar = c;
            }
          }
        }

        if (forceActionFollow && (!spectatorInput || spectatorInput.trackCarId < 0)) {
          // Wipeout Action Drone: stays 100% locked onto the hottest live action across ANY mode!
          const act = this.pickActionFocus(state);
          const orbitAng = t * 0.48;
          const rad = act.distRad + Math.sin(t * 0.6) * 16;
          tgtX = Math.max(-75, Math.min(WORLD_WIDTH + 75, act.x + Math.cos(orbitAng) * rad));
          tgtZ = Math.max(-75, Math.min(WORLD_HEIGHT + 75, act.z + Math.sin(orbitAng) * rad));
          const gH = sampleTerrainHeight(biome, tgtX, tgtZ);
          tgtY = Math.max(gH + 22, act.y + 44 + Math.cos(t * 0.55) * 12);
          lookX = act.x + Math.cos(act.angle) * 14;
          lookZ = act.z + Math.sin(act.angle) * 14;
          lookY = act.y + 3;
          tgtFov = 54;
        } else if (phaseIdx === 0 && n > 0 && (!spectatorInput || spectatorInput.trackCarId < 0)) {
          // Shot 1: Low-altitude weaving FPV drone flying smoothly along the 3D winding road & hills!
          const nodeIdx = Math.floor(((t * 0.058) % 1) * n) % n;
          const aheadIdx = (nodeIdx + 24) % n;
          const nd = nodes[nodeIdx];
          const ndAhead = nodes[aheadIdx];
          const weave = Math.sin(t * 0.85) * 46;
          tgtX = nd.x + nd.nx * weave;
          tgtZ = nd.y + nd.ny * weave;
          const gH = sampleTerrainHeight(biome, tgtX, tgtZ);
          tgtY = gH + 34 + Math.sin(t * 0.72) * 14;
          lookX = ndAhead.x;
          lookZ = ndAhead.y;
          lookY = sampleTerrainHeight(biome, lookX, lookZ) + 8;
          tgtFov = 58;
        } else if ((phaseIdx === 1 || (spectatorInput && spectatorInput.trackCarId >= 0)) && leadCar) {
          // Shot 2: Dynamic heli-drone orbiting the live racing pack through corners & jumps!
          const lp = interpCarPose(leadCar, state.interpAlpha);
          const orbitAng = t * 0.52;
          const rad = 82 + Math.sin(t * 0.65) * 26;
          tgtX = lp.x + Math.cos(orbitAng) * rad;
          tgtZ = lp.y + Math.sin(orbitAng) * rad;
          const gH = sampleTerrainHeight(biome, tgtX, tgtZ);
          const carH = sampleTerrainHeight(biome, lp.x, lp.y) + lp.z;
          tgtY = Math.max(gH + 18, carH + 42 + Math.cos(t * 0.58) * 18);
          lookX = lp.x + Math.cos(lp.angle) * 16;
          lookZ = lp.y + Math.sin(lp.angle) * 16;
          lookY = carH + 5;
          tgtFov = 52;
        } else {
          // Shot 3: Sweeping high mountain ridge panorama showcasing the full sculpted stage!
          const sweepAng = t * 0.24 - 0.6;
          tgtX = WORLD_WIDTH * 0.5 + Math.cos(sweepAng) * 510;
          tgtZ = WORLD_HEIGHT * 0.5 + Math.sin(sweepAng) * 340;
          const gH = sampleTerrainHeight(biome, tgtX, tgtZ);
          tgtY = Math.max(gH + 60, 215 + Math.sin(t * 0.45) * 55);
          lookX = WORLD_WIDTH * 0.5 + Math.cos(sweepAng + 1.4) * 110;
          lookZ = WORLD_HEIGHT * 0.5 + Math.sin(sweepAng + 1.4) * 75;
          lookY = sampleTerrainHeight(biome, lookX, lookZ) + 12;
          tgtFov = 48;
        }

        if (!this.droneInitialized) {
          this.dronePos.set(tgtX, tgtY, tgtZ);
          this.droneLook.set(lookX, lookY, lookZ);
          this.droneInitialized = true;
        } else {
          // Smooth stabilized gimbal glide across hills and between shots!
          const glide = 1 - Math.exp(-2.4 * dt);
          this.dronePos.x += (tgtX - this.dronePos.x) * glide;
          this.dronePos.y += (tgtY - this.dronePos.y) * glide;
          this.dronePos.z += (tgtZ - this.dronePos.z) * glide;
          this.droneLook.x += (lookX - this.droneLook.x) * glide;
          this.droneLook.y += (lookY - this.droneLook.y) * glide;
          this.droneLook.z += (lookZ - this.droneLook.z) * glide;
        }

        // Terrain clearance safety floor so the drone never clips a steep hill or ridge
        const floorY = sampleTerrainHeight(biome, this.dronePos.x, this.dronePos.z) + 15;
        if (this.dronePos.y < floorY) this.dronePos.y = floorY;

        // Keep manual drone pose synced so toggling P (Auto -> Manual) is seamless!
        this.freeDronePos.copy(this.dronePos);
        this.freeDroneVel.set(0, 0, 0);
        const dx = this.droneLook.x - this.dronePos.x;
        const dy = this.droneLook.y - this.dronePos.y;
        const dz = this.droneLook.z - this.dronePos.z;
        this.freeDroneYaw = Math.atan2(dz, dx);
        this.freeDronePitch = Math.max(-1.26, Math.min(0.45, Math.atan2(dy, Math.hypot(dx, dz) || 1)));
        this.freeDroneInitialized = true;
      }

      // Compute nearest car proximity & FPV telemetry for Spectator HUD & proximity engine audio!
      if (isSpectator) {
        let nearestDist = 9999;
        let nearestSpd = 0;
        for (const c of state.cars) {
          if (!c || c.crashTimer > 0) continue;
          const carY = sampleTerrainHeight(biome, c.x, c.y) + c.z;
          const d = Math.hypot(c.x - this.dronePos.x, carY - this.dronePos.y, c.y - this.dronePos.z);
          if (d < nearestDist) {
            nearestDist = d;
            nearestSpd = Math.hypot(c.vx, c.vy);
          }
        }
        const gBelow = sampleTerrainHeight(biome, this.dronePos.x, this.dronePos.z);
        const yawDeg = (((this.freeDroneYaw * 180) / Math.PI) % 360 + 360) % 360;
        this.lastSpectatorTelemetry = {
          x: this.dronePos.x,
          altitudeM: Math.max(1, Math.round((this.dronePos.y - gBelow) / 3.2)),
          z: this.dronePos.z,
          speedKmh: Math.round(this.freeDroneVel.length() * 0.72),
          yawDeg: Math.round(yawDeg),
          atPerimeter,
          autoPilot: Boolean(spectatorInput?.autoPilot),
          trackCarId: spectatorInput?.trackCarId ?? -1,
          nearestCarDist: nearestDist,
          nearestCarSpeed: nearestSpd,
        };
      }

      // Clear haze dynamically with drone altitude so mountain vistas stay vivid & sharp!
      const altFrac = Math.max(0, Math.min(1, (this.dronePos.y - 35) / 210));
      const fog = this.scene.fog as THREE.Fog | null;
      if (fog) {
        fog.near = atmo.fogNear + 260 + (1750 - atmo.fogNear) * altFrac;
        fog.far = atmo.fogFar + 700 + (3400 - atmo.fogFar) * altFrac;
      }

      // Keep weather centered around the drone's view
      const weather = state.track.def.weather;
      if (weather !== 'clear') {
        this.weatherInst.visible = true;
        const wMat = this.weatherInst.material as THREE.MeshBasicMaterial;
        wMat.color.setHex(
          weather === 'rain'
            ? 0xb8e0ff
            : weather === 'snow'
              ? 0xffffff
              : weather === 'petals'
                ? 0xffb3d6
                : weather === 'ash'
                  ? 0xff7b29
                  : 0xe3b886,
        );
        const sy = weather === 'rain' ? 4.2 : weather === 'petals' ? 0.9 : 1.1;
        const sx = weather === 'rain' ? 0.35 : weather === 'petals' ? 1.45 : 1.1;
        const fallSpd =
          weather === 'rain' ? 115 : weather === 'snow' ? 22 : weather === 'petals' ? 13 : weather === 'ash' ? -15 : 10;
        const weatherAnchor = useManualDrone ? this.dronePos : this.droneLook;
        for (let i = 0; i < WEATHER_COUNT; i++) {
          const ws = this.weatherSeeds[i];
          const y = weatherAnchor.y + (((ws.oy - state.time * fallSpd * ws.spd) % 68 + 68) % 68) - 24;
          const driftX =
            weather === 'dust'
              ? ((state.time * 45 * ws.spd) % 180) - 90
              : weather === 'petals'
                ? Math.sin(state.time * 1.9 + i) * 16 + ((state.time * 18 * ws.spd) % 140) - 70
                : weather === 'ash'
                  ? Math.sin(state.time * 2.4 + i) * 10
                  : 0;
          this.dummy.position.set(weatherAnchor.x + ws.ox + driftX, y, weatherAnchor.z + ws.oz);
          this.dummy.scale.set(sx, sy, sx);
          this.dummy.rotation.set(
            weather === 'petals' ? state.time * 2 + i : 0,
            weather === 'petals' ? state.time * 1.6 + i : 0,
            weather === 'rain' ? 0.16 : 0,
          );
          this.dummy.updateMatrix();
          this.weatherInst.setMatrixAt(i, this.dummy.matrix);
        }
        this.weatherInst.instanceMatrix.needsUpdate = true;
      } else {
        this.weatherInst.visible = false;
      }

      // Aim shadow frustum at drone focus point with altitude-scaled coverage
      const dFrust = 340 + 360 * altFrac;
      if (Math.abs(this.sunLight.shadow.camera.right - dFrust) > 2) {
        this.sunLight.shadow.camera.left = -dFrust;
        this.sunLight.shadow.camera.right = dFrust;
        this.sunLight.shadow.camera.top = dFrust * 0.8;
        this.sunLight.shadow.camera.bottom = -dFrust * 0.8;
        this.sunLight.shadow.camera.updateProjectionMatrix();
      }
      const shadowAnchor = useManualDrone
        ? new THREE.Vector3(
            this.dronePos.x + Math.cos(this.freeDroneYaw) * 90,
            sampleTerrainHeight(biome, this.dronePos.x, this.dronePos.z),
            this.dronePos.z + Math.sin(this.freeDroneYaw) * 90,
          )
        : this.droneLook;
      this.sunLight.target.position.copy(shadowAnchor);
      this.sunLight.position.set(
        shadowAnchor.x + atmo.sunDir[0],
        shadowAnchor.y + atmo.sunDir[1] + 45,
        shadowAnchor.z + atmo.sunDir[2],
      );
      this.sunLight.target.updateMatrixWorld();

      // Render FULL-SCREEN cinema viewport!
      this.cam1.aspect = width / Math.max(100, height);
      if (Math.abs(rollBank) > 0.0005) {
        const rightX = -Math.sin(this.freeDroneYaw);
        const rightZ = Math.cos(this.freeDroneYaw);
        this.cam1.up.set(rightX * Math.sin(rollBank), Math.cos(rollBank), rightZ * Math.sin(rollBank));
      } else {
        this.cam1.up.set(0, 1, 0);
      }
      this.cam1.position.copy(this.dronePos);
      this.cam1.lookAt(this.droneLook);
      this.cam1.fov += (tgtFov - this.cam1.fov) * Math.min(1, 5 * dt);
      this.cam1.updateProjectionMatrix();

      this.renderer.setScissorTest(false);
      this.renderer.setViewport(0, 0, width, height);
      if (this.rtxEnabled) {
        // Update live 360-degree HDR CubeCamera reflection probe around lead car & run full GPU RTX stack!
        const leadRigIdx = focusIdx < carRigPositions.length ? focusIdx : 0;
        const probePos = carRigPositions[leadRigIdx];
        if (probePos) {
          this.rtxProbePos.set(probePos.x, probePos.y + 4.5, probePos.z);
          const cubeTex = this.rtx.updateLiveReflections(this.rtxProbePos, this.carRigs[leadRigIdx]?.root ?? null);
          if (cubeTex) {
            for (const rig of this.carRigs) {
              rig.root.traverse((o) => {
                if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial) {
                  o.material.envMap = cubeTex;
                }
              });
            }
          }
          this.updateRtxDynamicCarLights(state.cars[leadRigIdx], probePos, state.time);
        }
        this.rtxSunWorldPos.set(
          this.dronePos.x + atmo.sunDir[0] * 3.5,
          this.dronePos.y + atmo.sunDir[1] * 3.5 + 140,
          this.dronePos.z + atmo.sunDir[2] * 3.5,
        );
        this.rtx.render({
          width,
          height,
          sunWorldPos: this.rtxSunWorldPos,
          sunColorHex: atmo.sunHex,
          nightMode: atmo.headlights,
          speedFrac: 0,
        });
      } else {
        this.renderer.render(this.scene, this.cam1);
      }

      // Project floating 3D driver nameplates + live combat badges for ALL 4 racing cars in Spectator Mode!
      this.projectedNameplates = [];
      if (isSpectator) {
        this.cam1.updateMatrixWorld();
        for (let i = 0; i < state.cars.length; i++) {
          const car = state.cars[i];
          const pos = carRigPositions[i];
          if (!car || !pos || car.crashTimer > 0) continue;
          const hasStatus = car.powerUps.statusTimer > 0 && car.powerUps.statusBadge.length > 0;
          this.projVec.set(pos.x, pos.y + 8.8, pos.z).project(this.cam1);
          if (this.projVec.z > 1 || this.projVec.z < -1) continue;
          const sx = (this.projVec.x * 0.5 + 0.5) * width;
          const sy = (-this.projVec.y * 0.5 + 0.5) * height;
          if (sx < -60 || sx > width + 60 || sy < 24 || sy > height - 24) continue;
          this.projectedNameplates.push({
            carId: car.id,
            name: car.name,
            color: car.primaryColor,
            isRemote: Boolean(spectatorInput && spectatorInput.trackCarId === car.id),
            screenX: sx,
            screenY: sy,
            statusBadge: hasStatus ? car.powerUps.statusBadge : undefined,
            statusColor: hasStatus ? car.powerUps.statusColor : undefined,
          });
        }
      }
      return [];
    }

    // Ensure standard upright camera orientation when leaving banked spectator drone mode
    this.cam1.up.set(0, 1, 0);

    // Smoothly animate 3D Chase <-> 3D Overview zoom swoop!
    const zoomAlpha = 1 - Math.exp(-5.8 * dt);
    this.overviewBlend += (this.zoomTarget - this.overviewBlend) * zoomAlpha;
    if (Math.abs(this.zoomTarget - this.overviewBlend) < 0.002) {
      this.overviewBlend = this.zoomTarget;
    }
    const zEase = this.overviewBlend * this.overviewBlend * (3 - 2 * this.overviewBlend);

    // Dynamically clear atmospheric haze as camera pulls up into 3D Overview so the whole track stays crystal-clear!
    const fog = this.scene.fog as THREE.Fog | null;
    if (fog) {
      fog.near = atmo.fogNear + (2000 - atmo.fogNear) * zEase;
      fog.far = atmo.fogFar + (3800 - atmo.fogFar) * zEase;
    }

    // Update 3D Weather
    const weather = state.track.def.weather;
    if (weather !== 'clear' && focusCar) {
      this.weatherInst.visible = true;
      const anchorX = focusCar.x + (WORLD_WIDTH * 0.5 - focusCar.x) * zEase;
      const anchorZ = focusCar.y + (WORLD_HEIGHT * 0.5 - focusCar.y) * zEase;
      const anchorY = sampleTerrainHeight(biome, anchorX, anchorZ);
      const wMat = this.weatherInst.material as THREE.MeshBasicMaterial;
      wMat.color.setHex(
        weather === 'rain'
          ? 0xb8e0ff
          : weather === 'snow'
            ? 0xffffff
            : weather === 'petals'
              ? 0xffb3d6
              : weather === 'ash'
                ? 0xff7b29
                : 0xe3b886,
      );
      const sy = weather === 'rain' ? 4.2 : weather === 'petals' ? 0.9 : 1.1;
      const sx = weather === 'rain' ? 0.35 : weather === 'petals' ? 1.45 : 1.1;
      const fallSpd =
        weather === 'rain' ? 115 : weather === 'snow' ? 22 : weather === 'petals' ? 13 : weather === 'ash' ? -15 : 10;

      for (let i = 0; i < WEATHER_COUNT; i++) {
        const ws = this.weatherSeeds[i];
        const y = anchorY + (((ws.oy - state.time * fallSpd * ws.spd) % 68 + 68) % 68);
        const driftX =
          weather === 'dust'
            ? ((state.time * 45 * ws.spd) % 180) - 90
            : weather === 'petals'
              ? Math.sin(state.time * 1.9 + i) * 16 + ((state.time * 18 * ws.spd) % 140) - 70
              : weather === 'ash'
                ? Math.sin(state.time * 2.4 + i) * 10
                : 0;
        this.dummy.position.set(anchorX + ws.ox + driftX, y, anchorZ + ws.oz);
        this.dummy.scale.set(sx, sy, sx);
        this.dummy.rotation.set(
          weather === 'petals' ? state.time * 2 + i : 0,
          weather === 'petals' ? state.time * 1.6 + i : 0,
          weather === 'rain' ? 0.16 : 0,
        );
        this.dummy.updateMatrix();
        this.weatherInst.setMatrixAt(i, this.dummy.matrix);
      }
      this.weatherInst.instanceMatrix.needsUpdate = true;
    } else {
      this.weatherInst.visible = false;
    }

    // Smoothly widen 2048x2048 directional shadow frustum from car-following to full-stage as camera zooms out!
    const anchor = focusCar;
    const carSx = anchor ? Math.round(anchor.x / 2) * 2 : WORLD_WIDTH * 0.5;
    const carSz = anchor ? Math.round(anchor.y / 2) * 2 : WORLD_HEIGHT * 0.5;
    const carSy = Math.round(sampleTerrainHeight(biome, carSx, carSz) / 2) * 2;
    const frustW = 240 + (720 - 240) * zEase;
    const frustH = 240 + (540 - 240) * zEase;
    if (Math.abs(this.sunLight.shadow.camera.right - frustW) > 1.5) {
      this.sunLight.shadow.camera.left = -frustW;
      this.sunLight.shadow.camera.right = frustW;
      this.sunLight.shadow.camera.top = frustH;
      this.sunLight.shadow.camera.bottom = -frustH;
      this.sunLight.shadow.camera.updateProjectionMatrix();
    }
    const sunTgtX = carSx + (WORLD_WIDTH * 0.5 - carSx) * zEase;
    const sunTgtY = carSy + (25 - carSy) * zEase;
    const sunTgtZ = carSz + (WORLD_HEIGHT * 0.5 - carSz) * zEase;
    const sunYBoost = 24 + (55 - 24) * zEase;
    this.sunLight.target.position.set(sunTgtX, sunTgtY, sunTgtZ);
    this.sunLight.position.set(sunTgtX + atmo.sunDir[0], sunTgtY + atmo.sunDir[1] + sunYBoost, sunTgtZ + atmo.sunDir[2]);
    this.sunLight.target.updateMatrixWorld();

    // Render viewports cleanly beneath top HUD strip (or full-height on Title / Drone screens!)
    const hudPx = fullViewport ? 0 : Math.round((HUD_HEIGHT / SCREEN_HEIGHT) * height);
    const playPxH = Math.max(100, height - hudPx);
    const split2P =
      cameraMode === 'chase3d' &&
      zEase < 0.04 &&
      playerCount === 2 &&
      state.mode !== 'timetrial' &&
      state.cars.length >= 2;

    this.renderer.setScissorTest(true);
    const projectedHonks: ProjectedHonk[] = [];
    this.projectedNameplates = [];

    if (split2P) {
      const halfW = Math.floor(width * 0.5);
      this.cam1.aspect = halfW / playPxH;
      this.cam2.aspect = (width - halfW) / playPxH;
      this.applyChaseCamera(this.cam1, this.chaseState[0], 0, state, dt);
      this.applyChaseCamera(this.cam2, this.chaseState[1], 1, state, dt);
      this.cam1.updateProjectionMatrix();
      this.cam2.updateProjectionMatrix();

      this.renderer.setViewport(0, 0, halfW, playPxH);
      this.renderer.setScissor(0, 0, halfW, playPxH);
      this.renderer.render(this.scene, this.cam1);

      this.renderer.setViewport(halfW, 0, width - halfW, playPxH);
      this.renderer.setScissor(halfW, 0, width - halfW, playPxH);
      this.renderer.render(this.scene, this.cam2);
    } else {
      this.cam1.aspect = width / playPxH;
      const ch = this.computeChasePose(this.chaseState[0], focusIdx, state, dt);
      const overX = WORLD_WIDTH * 0.5;
      const overY = 760;
      const overZ = WORLD_HEIGHT + 245;
      const overLookX = WORLD_WIDTH * 0.5;
      const overLookY = 24;
      const overLookZ = WORLD_HEIGHT * 0.5;
      const overFov = 44;

      // Graceful crane-arc interpolation from Chase Cam -> Mid-Air Heli Cam -> Full 3D Overview!
      const camX = ch.camX + (overX - ch.camX) * zEase;
      const camZ = ch.camZ + (overZ - ch.camZ) * zEase;
      const arcLift = Math.sin(zEase * Math.PI) * 58;
      const minGroundClear = sampleTerrainHeight(biome, camX, camZ) + 12;
      const camY = Math.max(minGroundClear, ch.camY + (overY - ch.camY) * zEase + arcLift);

      const lookX = ch.lookX + (overLookX - ch.lookX) * zEase;
      const lookY = ch.lookY + (overLookY - ch.lookY) * zEase;
      const lookZ = ch.lookZ + (overLookZ - ch.lookZ) * zEase;
      const targetFov = ch.fov + (overFov - ch.fov) * zEase;

      const shake = state.shakeAmount > 0.2 ? state.shakeAmount * 0.45 * (1 - zEase * 0.75) : 0;
      this.cam1.position.set(
        camX + (Math.random() - 0.5) * shake,
        camY + (Math.random() - 0.5) * shake,
        camZ + (Math.random() - 0.5) * shake,
      );
      this.cam1.lookAt(lookX, lookY, lookZ);
      this.cam1.fov += (targetFov - this.cam1.fov) * Math.min(1, 10 * dt);
      this.cam1.updateProjectionMatrix();

      this.renderer.setViewport(0, 0, width, playPxH);
      this.renderer.setScissor(0, 0, width, playPxH);
      if (this.rtxEnabled && fullViewport) {
        const focusPos = carRigPositions[focusIdx];
        if (focusPos) {
          this.rtxProbePos.set(focusPos.x, focusPos.y + 4.5, focusPos.z);
          const cubeTex = this.rtx.updateLiveReflections(this.rtxProbePos, this.carRigs[focusIdx]?.root ?? null);
          if (cubeTex) {
            for (const rig of this.carRigs) {
              rig.root.traverse((o) => {
                if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial) {
                  o.material.envMap = cubeTex;
                }
              });
            }
          }
          this.updateRtxDynamicCarLights(focusCar, focusPos, state.time);
        }
        const spdFrac = focusCar
          ? Math.max(0, Math.min(1, (Math.hypot(focusCar.vx, focusCar.vy) - 165) / 135))
          : 0;
        this.rtxSunWorldPos.set(
          camX + atmo.sunDir[0] * 3.5,
          camY + atmo.sunDir[1] * 3.5 + 140,
          camZ + atmo.sunDir[2] * 3.5,
        );
        this.renderer.setScissorTest(false);
        this.rtx.render({
          width,
          height: playPxH,
          sunWorldPos: this.rtxSunWorldPos,
          sunColorHex: atmo.sunHex,
          nightMode: atmo.headlights,
          speedFrac: focusCar?.boosting ? Math.max(0.55, spdFrac) : spdFrac,
        });
      } else {
        this.renderer.render(this.scene, this.cam1);
      }

      // Project floating 3D driver nameplates (always in Online mode; on combat hit/status in Offline modes!)
      const isOnlineMode = state.mode === 'online';
      this.cam1.updateMatrixWorld();
      for (let i = 0; i < state.cars.length; i++) {
        if (i === focusIdx) continue;
        const car = state.cars[i];
        const pos = carRigPositions[i];
        if (!car || !pos || car.crashTimer > 0) continue;
        const hasStatus = car.powerUps.statusTimer > 0 && car.powerUps.statusBadge.length > 0;
        if (!isOnlineMode && !hasStatus) continue;
        this.projVec.set(pos.x, pos.y + 8.8, pos.z).project(this.cam1);
        if (this.projVec.z > 1 || this.projVec.z < -1) continue;
        const sx = (this.projVec.x * 0.5 + 0.5) * width;
        const sy = (-this.projVec.y * 0.5 + 0.5) * playPxH + hudPx;
        if (sx < -60 || sx > width + 60 || sy < 24 || sy > height - 24) continue;
        this.projectedNameplates.push({
          carId: car.id,
          name: car.name,
          color: car.primaryColor,
          isRemote: Boolean(car.isRemoteHuman),
          screenX: sx,
          screenY: sy,
          statusBadge: hasStatus ? car.powerUps.statusBadge : undefined,
          statusColor: hasStatus ? car.powerUps.statusColor : undefined,
        });
      }
    }

    this.renderer.setScissorTest(false);
    return projectedHonks;
  }
}
