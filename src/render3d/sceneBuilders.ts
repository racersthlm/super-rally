import * as THREE from 'three';
import { LiverySpec } from '../art/spriteAtlas';
import { arenaSignedDist } from '../tracks/ctfArenaBaker';
import { sampleTerrainHeight, sampleTerrainSlope } from '../tracks/terrainHeight';
import {
  BakedTrack,
  BiomeType,
  SurfaceType,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../types';

export const BRIDGE_PEAK_HEIGHT = 15.5;
const BRIDGE_RAMP_NODES = 8;

/** Smooth 3D absolute world elevation & longitudinal slope pitch for arched bridge overpasses draped onto hilly terrain */
export function getBridgeElevation(
  track: BakedTrack,
  nodeIdx: number,
): { height: number; pitch: number; onBridge: boolean } {
  const n = track.nodes.length;
  const biome = track.def.biome;

  const evalAt = (idx: number, start: number, len: number, hStart: number, hEnd: number): number => {
    let rel = idx - start;
    if (rel < -n * 0.5) rel += n;
    if (rel > n * 0.5) rel -= n;
    const u = Math.max(0, Math.min(1, rel / Math.max(1, len)));
    const arch = Math.sin(u * Math.PI);
    const nd = track.nodes[(idx + n) % n];
    const groundUnder = sampleTerrainHeight(biome, nd.x, nd.y);
    const baseLine = hStart * (1 - u) + hEnd * u;
    // Seamlessly connects to hilly approaches at u=0,1 while guaranteeing full clearance over sunken underpasses!
    return Math.max(baseLine + arch * BRIDGE_PEAK_HEIGHT, groundUnder + arch * 14.5);
  };

  for (let i = 0; i < track.bridges.length; i++) {
    const br = track.bridges[i];
    const start = br.startIdx - BRIDGE_RAMP_NODES;
    const end = br.endIdx + BRIDGE_RAMP_NODES;
    const len = end - start;
    if (len <= 0) continue;
    let rel = nodeIdx - start;
    if (rel < -n * 0.5) rel += n;
    if (rel > n * 0.5) rel -= n;
    if (rel >= 0 && rel <= len) {
      const startNd = track.nodes[(start + n) % n];
      const endNd = track.nodes[(end + n) % n];
      const hStart = sampleTerrainHeight(biome, startNd.x, startNd.y);
      const hEnd = sampleTerrainHeight(biome, endNd.x, endNd.y);

      const height = evalAt(nodeIdx, start, len, hStart, hEnd);
      const hPrev = evalAt(nodeIdx - 1, start, len, hStart, hEnd);
      const hNext = evalAt(nodeIdx + 1, start, len, hStart, hEnd);
      const nPrev = track.nodes[(nodeIdx - 1 + n) % n];
      const nNext = track.nodes[(nodeIdx + 1 + n) % n];
      const ds = Math.max(1, Math.hypot(nNext.x - nPrev.x, nNext.y - nPrev.y));
      const pitch = Math.atan2(hNext - hPrev, ds);
      return { height, pitch, onBridge: true };
    }
  }
  return { height: 0, pitch: 0, onBridge: false };
}

export interface BiomeAtmosphere {
  skyHex: number;
  zenithHex: number;
  horizonHex: number;
  fogHex: number;
  fogNear: number;
  fogFar: number;
  sunHex: number;
  sunIntensity: number;
  sunDir: [number, number, number];
  hemiSkyHex: number;
  hemiGroundHex: number;
  skirtHex: number;
  mountainHex: number;
  mountainSnowCap: boolean;
  headlights: boolean;
  exposure: number;
}

export function getBiomeAtmosphere(biome: BiomeType): BiomeAtmosphere {
  switch (biome) {
    case 'alpine':
      // Dramatic low golden-afternoon sun from the side -> long crisp tree/car shadows & gleaming water!
      return {
        skyHex: 0x5aa6eb,
        zenithHex: 0x2468c4,
        horizonHex: 0xffdfad,
        fogHex: 0xaad4f5,
        fogNear: 300,
        fogFar: 1180,
        sunHex: 0xffe4a8,
        sunIntensity: 2.85,
        sunDir: [340, 76, -180],
        hemiSkyHex: 0x9cd4ff,
        hemiGroundHex: 0x295e30,
        skirtHex: 0x2c8236,
        mountainHex: 0x4b6b8c,
        mountainSnowCap: true,
        headlights: false,
        exposure: 1.08,
      };
    case 'forest':
      // Low golden side sun raking through the conifers & under the arched wooden bridge!
      return {
        skyHex: 0x6ca2cc,
        zenithHex: 0x356ba3,
        horizonHex: 0xffdfb2,
        fogHex: 0x97babd,
        fogNear: 260,
        fogFar: 1050,
        sunHex: 0xffd78c,
        sunIntensity: 2.75,
        sunDir: [320, 70, 175],
        hemiSkyHex: 0x9cd0e6,
        hemiGroundHex: 0x1d4a23,
        skirtHex: 0x215c29,
        mountainHex: 0x29593b,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.08,
      };
    case 'highland':
      return {
        skyHex: 0x354961,
        zenithHex: 0x1c2a3d,
        horizonHex: 0x6c829c,
        fogHex: 0x4b6078,
        fogNear: 160,
        fogFar: 620,
        sunHex: 0xd0e6ff,
        sunIntensity: 1.75,
        sunDir: [-280, 95, -160],
        hemiSkyHex: 0x7b96b8,
        hemiGroundHex: 0x28452e,
        skirtHex: 0x2c5234,
        mountainHex: 0x334759,
        mountainSnowCap: false,
        headlights: true,
        exposure: 1.16,
      };
    case 'canyon':
      // Fiery golden-hour side sun casting long dramatic desert boulder & jump ramp shadows!
      return {
        skyHex: 0xe68e47,
        zenithHex: 0x3f6da8,
        horizonHex: 0xffcb80,
        fogHex: 0xe6a565,
        fogNear: 290,
        fogFar: 1140,
        sunHex: 0xffc978,
        sunIntensity: 3.0,
        sunDir: [350, 62, -160],
        hemiSkyHex: 0xffcf94,
        hemiGroundHex: 0x8a431f,
        skirtHex: 0xa65b33,
        mountainHex: 0x994a29,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.04,
      };
    case 'monte':
      return {
        skyHex: 0x1e3559,
        zenithHex: 0x0e1c38,
        horizonHex: 0x6991bf,
        fogHex: 0x3a567a,
        fogNear: 180,
        fogFar: 680,
        sunHex: 0xd8ecff,
        sunIntensity: 1.95,
        sunDir: [-260, 88, 170],
        hemiSkyHex: 0x82add9,
        hemiGroundHex: 0x5c7591,
        skirtHex: 0x8da9c4,
        mountainHex: 0x4b6582,
        mountainSnowCap: true,
        headlights: true,
        exposure: 1.18,
      };
    case 'rallycross':
      // Crisp low late-afternoon side sun lighting up the stadium bridge & glossy water ford!
      return {
        skyHex: 0x4e9be6,
        zenithHex: 0x2364bf,
        horizonHex: 0xffe0b2,
        fogHex: 0x94c6f0,
        fogNear: 300,
        fogFar: 1180,
        sunHex: 0xffe3a3,
        sunIntensity: 2.85,
        sunDir: [-330, 76, -170],
        hemiSkyHex: 0x9cd4ff,
        hemiGroundHex: 0x2a6c33,
        skirtHex: 0x2e7d38,
        mountainHex: 0x476882,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.08,
      };
    case 'sakura':
      // Kyoto Spring Twilight — soft rose-violet sky, warm sunset rim light, drifting pink cherry petals!
      return {
        skyHex: 0xd48cb8,
        zenithHex: 0x3b3578,
        horizonHex: 0xffc6d9,
        fogHex: 0xd9a0c0,
        fogNear: 250,
        fogFar: 980,
        sunHex: 0xffc4b8,
        sunIntensity: 2.35,
        sunDir: [310, 60, -180],
        hemiSkyHex: 0xffcfe6,
        hemiGroundHex: 0x36593d,
        skirtHex: 0x356b44,
        mountainHex: 0x574d7a,
        mountainSnowCap: true,
        headlights: true,
        exposure: 1.12,
      };
    case 'midnight':
      // Tokyo Midnight Express — deep neon-lit night sky, wet reflections, bright car headlights!
      return {
        skyHex: 0x0b1226,
        zenithHex: 0x040712,
        horizonHex: 0x1d2b53,
        fogHex: 0x101a33,
        fogNear: 155,
        fogFar: 640,
        sunHex: 0x7cb8ff,
        sunIntensity: 1.25,
        sunDir: [-220, 110, -150],
        hemiSkyHex: 0x385898,
        hemiGroundHex: 0x151e30,
        skirtHex: 0x121929,
        mountainHex: 0x182542,
        mountainSnowCap: false,
        headlights: true,
        exposure: 1.24,
      };
    case 'aurora':
      // Lofoten Polar Night — emerald-cyan Northern Lights horizon glow over snowy Arctic fjords!
      return {
        skyHex: 0x0d2b3e,
        zenithHex: 0x071226,
        horizonHex: 0x3be8b0,
        fogHex: 0x1b4754,
        fogNear: 165,
        fogFar: 680,
        sunHex: 0x8efae0,
        sunIntensity: 1.5,
        sunDir: [240, 92, -190],
        hemiSkyHex: 0x4ae6c2,
        hemiGroundHex: 0x2c4a5e,
        skirtHex: 0x78a4b8,
        mountainHex: 0x24475c,
        mountainSnowCap: true,
        headlights: true,
        exposure: 1.22,
      };
    case 'sahara':
      // Sahara Golden Sunset — blazing amber desert sun, billowing warm sandstorm haze!
      return {
        skyHex: 0xf09c46,
        zenithHex: 0x7d4c3b,
        horizonHex: 0xffe09e,
        fogHex: 0xe6ad67,
        fogNear: 210,
        fogFar: 860,
        sunHex: 0xffd27a,
        sunIntensity: 3.15,
        sunDir: [360, 54, 150],
        hemiSkyHex: 0xffdba3,
        hemiGroundHex: 0xa66a2e,
        skirtHex: 0xc9924b,
        mountainHex: 0xb57636,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.05,
      };
    case 'autumn':
      // Vermont Peak Autumn — crisp blue sky with low golden afternoon sun lighting crimson/amber maples!
      return {
        skyHex: 0x629ad4,
        zenithHex: 0x285a9e,
        horizonHex: 0xffd49e,
        fogHex: 0xc2b29e,
        fogNear: 280,
        fogFar: 1120,
        sunHex: 0xffcc7a,
        sunIntensity: 2.8,
        sunDir: [330, 68, 175],
        hemiSkyHex: 0xbad6f5,
        hemiGroundHex: 0x6e471f,
        skirtHex: 0x7a5c28,
        mountainHex: 0x754a36,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.08,
      };
    case 'volcano':
      // Etna Active Caldera Dusk — moody charcoal sky lit from below by fiery molten lava horizon glow!
      return {
        skyHex: 0x3b1f22,
        zenithHex: 0x160f17,
        horizonHex: 0xff6b2c,
        fogHex: 0x4f2720,
        fogNear: 165,
        fogFar: 680,
        sunHex: 0xff8c4a,
        sunIntensity: 1.95,
        sunDir: [-260, 74, -180],
        hemiSkyHex: 0x8f4e42,
        hemiGroundHex: 0x3b1a12,
        skirtHex: 0x2b2426,
        mountainHex: 0x36282a,
        mountainSnowCap: false,
        headlights: true,
        exposure: 1.2,
      };
    case 'nordic':
      // Jyväskylä Midsummer White Night — bright golden low-angle northern sun & crystal-clear air!
      return {
        skyHex: 0x72b6eb,
        zenithHex: 0x2d6ec2,
        horizonHex: 0xfff0b8,
        fogHex: 0xb5daf2,
        fogNear: 330,
        fogFar: 1320,
        sunHex: 0xffe8a3,
        sunIntensity: 2.95,
        sunDir: [360, 58, -190],
        hemiSkyHex: 0xb5e0ff,
        hemiGroundHex: 0x2e6b36,
        skirtHex: 0x30783c,
        mountainHex: 0x3c6b58,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.08,
      };
    case 'jungle':
      // Borneo Tropical Monsoon — humid emerald mist, storm clouds, wet headlights cutting through rain!
      return {
        skyHex: 0x2a4f46,
        zenithHex: 0x152b27,
        horizonHex: 0x628f7e,
        fogHex: 0x3c6358,
        fogNear: 150,
        fogFar: 590,
        sunHex: 0xc2f0dd,
        sunIntensity: 1.8,
        sunDir: [270, 96, 150],
        hemiSkyHex: 0x6fa896,
        hemiGroundHex: 0x184220,
        skirtHex: 0x174d22,
        mountainHex: 0x1d4732,
        mountainSnowCap: false,
        headlights: true,
        exposure: 1.16,
      };
    case 'mediterranean':
      // Santorini Blazing Summer — electric Aegean cobalt sky, brilliant sun, turquoise coastal sea!
      return {
        skyHex: 0x3d9cf5,
        zenithHex: 0x0e56bd,
        horizonHex: 0xd9f2ff,
        fogHex: 0x9ad8fa,
        fogNear: 340,
        fogFar: 1360,
        sunHex: 0xfff4d6,
        sunIntensity: 3.2,
        sunDir: [-310, 108, 165],
        hemiSkyHex: 0xa8e0ff,
        hemiGroundHex: 0x9c8e68,
        skirtHex: 0x1278a8,
        mountainHex: 0xc8c0ae,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.05,
      };
    case 'glacier':
      // Patagonia Extreme Blizzard — icy sapphire sky, heavy snowstorm, bright rally headlights!
      return {
        skyHex: 0x456b8f,
        zenithHex: 0x1c3554,
        horizonHex: 0xcce8ff,
        fogHex: 0x8bb4d4,
        fogNear: 155,
        fogFar: 610,
        sunHex: 0xe6f4ff,
        sunIntensity: 2.15,
        sunDir: [-280, 82, -165],
        hemiSkyHex: 0xb5dcfa,
        hemiGroundHex: 0x6b92b5,
        skirtHex: 0x9ec7e3,
        mountainHex: 0x5c89ad,
        mountainSnowCap: true,
        headlights: true,
        exposure: 1.15,
      };
    case 'stadium':
      // Floodlit Rally Soccer Arena — crisp twilight sky, vivid emerald turf & stadium floodlights!
      return {
        skyHex: 0x2a5ea8,
        zenithHex: 0x11284f,
        horizonHex: 0xffd2a6,
        fogHex: 0x5888c4,
        fogNear: 420,
        fogFar: 1450,
        sunHex: 0xfff0cc,
        sunIntensity: 3.1,
        sunDir: [260, 140, -180],
        hemiSkyHex: 0xbfe0ff,
        hemiGroundHex: 0x1e6b34,
        skirtHex: 0x1c5c2e,
        mountainHex: 0x2d4869,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.12,
      };
  }
}

export interface WheelAssembly3D {
  pivot: THREE.Group;
  tire: THREE.Mesh;
  spring: THREE.Mesh;
  strut: THREE.Mesh;
  wishbone: THREE.Mesh;
  baseX: number;
  baseZ: number;
  isFront: boolean;
}

export interface RallyCarRig {
  root: THREE.Group;
  body: THREE.Group;
  frontNoseGroup: THREE.Group;
  rearTailGroup: THREE.Group;
  frontBumperGroup: THREE.Group;
  rearBumperGroup: THREE.Group;
  hoodPivot: THREE.Group;
  spoilerGroup: THREE.Group;
  leftDoorPivot: THREE.Group;
  rightDoorPivot: THREE.Group;
  wheelAssemblies: WheelAssembly3D[];
  wheels: THREE.Mesh[];
  frontWheelPivots: THREE.Group[];
  leftHeadlightMat: THREE.MeshStandardMaterial;
  rightHeadlightMat: THREE.MeshStandardMaterial;
  brakeLightMat: THREE.MeshStandardMaterial;
  exhaustMat: THREE.MeshStandardMaterial;
  engineGlowMat: THREE.MeshStandardMaterial;
  headlightBeam: THREE.Mesh;
}

/** Build an articulated Group-B / WRC 3D rally car with visible 4-corner coilover suspension,
 *  hinged hood & doors, exposed engine bay, detachable bumpers/spoiler, and individual shattering headlights! */
export function createRallyCarRig(liv: LiverySpec, isGhost = false): RallyCarRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const bodyCol = isGhost ? 0x62efff : new THREE.Color(liv.hex).getHex();
  const stripeCol = isGhost ? 0xdffcff : new THREE.Color(liv.accentHex).getHex();

  const ghostOpts = isGhost ? { transparent: true, opacity: 0.42, depthWrite: false } : {};

  // Glossy metallic rally paint (reflects sky & sun cleanly!)
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyCol,
    roughness: isGhost ? 0.2 : 0.24,
    metalness: isGhost ? 0.1 : 0.34,
    ...ghostOpts,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: stripeCol,
    roughness: 0.28,
    metalness: 0.2,
    ...ghostOpts,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x266d7a : 0x1b202b,
    roughness: 0.72,
    metalness: 0.28,
    ...ghostOpts,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x8beeff : 0xb8c4d4,
    roughness: 0.28,
    metalness: 0.82,
    ...ghostOpts,
  });
  const coilMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x99f6ff : 0xffcc22,
    emissive: isGhost ? 0x000000 : 0x553b00,
    emissiveIntensity: 0.45,
    roughness: 0.35,
    metalness: 0.35,
    ...ghostOpts,
  });
  // Reflective tinted cockpit glass!
  const glassMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x99f6ff : 0x1a3454,
    roughness: 0.08,
    metalness: 0.72,
    ...ghostOpts,
  });
  const wheelMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x1f4954 : 0x15181f,
    roughness: 0.92,
    metalness: 0.05,
    ...ghostOpts,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x99f6ff : 0xeef3fa,
    roughness: 0.22,
    metalness: 0.75,
    ...ghostOpts,
  });
  const leftHeadlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff7cc,
    emissive: 0xffe994,
    emissiveIntensity: 2.0,
    roughness: 0.1,
    ...ghostOpts,
  });
  const rightHeadlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff7cc,
    emissive: 0xffe994,
    emissiveIntensity: 2.0,
    roughness: 0.1,
    ...ghostOpts,
  });
  const brakeLightMat = new THREE.MeshStandardMaterial({
    color: 0xaa2018,
    emissive: 0xff2a1f,
    emissiveIntensity: 0.55,
    roughness: 0.2,
    ...ghostOpts,
  });
  const exhaustMat = new THREE.MeshStandardMaterial({
    color: 0x424a59,
    emissive: 0x000000,
    emissiveIntensity: 0,
    roughness: 0.35,
    metalness: 0.85,
    ...ghostOpts,
  });
  const engineGlowMat = new THREE.MeshStandardMaterial({
    color: 0xc23424,
    emissive: 0x000000,
    emissiveIntensity: 0,
    roughness: 0.4,
    metalness: 0.65,
    ...ghostOpts,
  });

  const addPart = (mesh: THREE.Mesh, parent: THREE.Object3D = body): void => {
    if (!isGhost) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    parent.add(mesh);
  };

  // --- 1. CORE CHASSIS FLOORPAN, WHEEL ARCHES & INTERIOR ROLL-CAGE ---
  // Narrow central floorpan so the 4-corner coilovers & wishbones are clearly visible beneath the fenders!
  const floorpan = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.9, 4.4), darkMat);
  floorpan.position.set(0, 1.65, 0);
  addPart(floorpan);

  // Mid-section core tub & roll-cage interior (visible when doors swing open or tear off!)
  const midCore = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.5, 5.6), darkMat);
  midCore.position.set(-0.5, 2.35, 0);
  addPart(midCore);

  // Side sills & flared rally fender arches
  for (const sz of [-3.15, 3.15]) {
    const sill = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.55, 0.85), bodyMat);
    sill.position.set(-0.3, 1.65, sz);
    addPart(sill);
    // Front & rear flared wheel arch brows
    const archF = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 0.95), bodyMat);
    archF.position.set(3.7, 3.05, sz);
    addPart(archF);
    const archR = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 0.95), bodyMat);
    archR.position.set(-3.7, 3.05, sz);
    addPart(archR);
  }

  // Cabin / greenhouse
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.85, 5.4), bodyMat);
  cabin.position.set(-0.65, 4.05, 0);
  addPart(cabin);

  // Roof center racing stripe & air scoop
  const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.2, 1.85), stripeMat);
  roofStripe.position.set(-0.65, 5.02, 0);
  addPart(roofStripe);

  const roofScoop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.55, 1.5), stripeMat);
  roofScoop.position.set(0.1, 5.2, 0);
  addPart(roofScoop);

  // Roll-cage bars visible inside cabin
  for (const rz of [-2.4, 2.4]) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.2, 6), stripeMat);
    pillar.position.set(-0.6, 3.7, rz);
    addPart(pillar);
  }

  // Slanted reflective windshield, rear glass & side windows
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.45, 4.9), glassMat);
  windshield.position.set(2.05, 3.85, 0);
  windshield.rotation.z = -0.52;
  addPart(windshield);

  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.35, 4.8), glassMat);
  rearGlass.position.set(-3.45, 3.85, 0);
  rearGlass.rotation.z = 0.45;
  addPart(rearGlass);

  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.15, 5.52), glassMat);
  sideWin.position.set(-0.65, 4.05, 0);
  addPart(sideWin);

  // --- 2. FRONT NOSE CRUMPLE GROUP + EXPOSED 3D ENGINE BAY ---
  const frontNoseGroup = new THREE.Group();
  frontNoseGroup.position.set(3.9, 2.3, 0);
  body.add(frontNoseGroup);

  // Front fender quarters flanking the engine bay
  for (const sz of [-2.65, 2.65]) {
    const fender = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.35, 1.2), bodyMat);
    fender.position.set(0.1, 0.1, sz);
    addPart(fender, frontNoseGroup);
  }
  const frontBulkhead = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.25, 4.4), darkMat);
  frontBulkhead.position.set(1.75, 0.0, 0);
  addPart(frontBulkhead, frontNoseGroup);

  // Detailed 3D Rally Engine Block + Twin Valve Covers + Chrome Turbo Snail (revealed when hood flaps/detaches!)
  const engineBlock = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.15, 2.5), steelMat);
  engineBlock.position.set(0.0, 0.05, 0);
  addPart(engineBlock, frontNoseGroup);
  for (const vz of [-0.72, 0.72]) {
    const valveCover = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.35, 0.65), engineGlowMat);
    valveCover.position.set(0.0, 0.72, vz);
    addPart(valveCover, frontNoseGroup);
  }
  const turboSnail = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.7, 8), steelMat);
  turboSnail.rotation.x = Math.PI * 0.5;
  turboSnail.position.set(1.1, 0.45, 0.65);
  addPart(turboSnail, frontNoseGroup);

  // Individual Left & Right Rally Headlight Pods (shatter independently!)
  const lightGeo = new THREE.BoxGeometry(0.48, 0.72, 1.25);
  const hlLeft = new THREE.Mesh(lightGeo, leftHeadlightMat);
  hlLeft.position.set(2.15, 0.12, -2.05);
  frontNoseGroup.add(hlLeft);
  const fogLeft = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.68), leftHeadlightMat);
  fogLeft.position.set(2.2, 0.05, -0.82);
  frontNoseGroup.add(fogLeft);

  const hlRight = new THREE.Mesh(lightGeo, rightHeadlightMat);
  hlRight.position.set(2.15, 0.12, 2.05);
  frontNoseGroup.add(hlRight);
  const fogRight = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.68), rightHeadlightMat);
  fogRight.position.set(2.2, 0.05, 0.82);
  frontNoseGroup.add(fogRight);

  // --- 3. HINGED FLAPPING & DETACHABLE HOOD (BONNET) ---
  // Hinged right at windshield base (x = 1.9, y = 3.12)!
  const hoodPivot = new THREE.Group();
  hoodPivot.position.set(1.9, 3.12, 0);
  body.add(hoodPivot);

  const hoodPanel = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.28, 4.9), bodyMat);
  hoodPanel.position.set(2.05, 0.05, 0);
  addPart(hoodPanel, hoodPivot);

  const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.32, 1.85), stripeMat);
  hoodStripe.position.set(2.05, 0.09, 0);
  addPart(hoodStripe, hoodPivot);

  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.25, 1.4), darkMat);
  hoodVent.position.set(2.1, 0.24, 0);
  addPart(hoodVent, hoodPivot);

  // --- 4. DETACHABLE FRONT BUMPER & BASH SKID PLATE ---
  const frontBumperGroup = new THREE.Group();
  frontBumperGroup.position.set(6.05, 1.55, 0);
  body.add(frontBumperGroup);

  const fBumperMain = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 6.75), darkMat);
  addPart(fBumperMain, frontBumperGroup);
  const fSkid = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 4.2), steelMat);
  fSkid.position.set(0.42, -0.35, 0);
  addPart(fSkid, frontBumperGroup);
  const fLip = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.28, 6.4), stripeMat);
  fLip.position.set(0.48, 0.32, 0);
  addPart(fLip, frontBumperGroup);

  // --- 5. REAR TAIL CRUMPLE GROUP + TAIL LIGHTS + TWIN EXHAUST ---
  const rearTailGroup = new THREE.Group();
  rearTailGroup.position.set(-4.35, 2.35, 0);
  body.add(rearTailGroup);

  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.45, 6.5), bodyMat);
  addPart(rearDeck, rearTailGroup);
  const rearStripe = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.24, 1.85), stripeMat);
  rearStripe.position.set(0, 0.78, 0);
  addPart(rearStripe, rearTailGroup);

  for (const lz of [-2.1, 2.1]) {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.65, 1.42), brakeLightMat);
    tl.position.set(-1.75, 0.15, lz);
    rearTailGroup.add(tl);
  }

  // Twin metallic rally exhaust tips
  const pipeGeo = new THREE.CylinderGeometry(0.32, 0.36, 1.2, 8);
  pipeGeo.rotateZ(Math.PI * 0.5);
  for (const ez of [-1.45, 1.45]) {
    const pipe = new THREE.Mesh(pipeGeo, exhaustMat);
    pipe.position.set(-1.85, -0.58, ez);
    rearTailGroup.add(pipe);
  }

  // --- 6. DETACHABLE REAR BUMPER & RALLY MUDFLAPS ---
  const rearBumperGroup = new THREE.Group();
  rearBumperGroup.position.set(-6.15, 1.45, 0);
  body.add(rearBumperGroup);

  const rBumperMain = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.05, 6.65), darkMat);
  addPart(rBumperMain, rearBumperGroup);
  const flapGeo = new THREE.BoxGeometry(0.22, 0.95, 1.35);
  for (const fz of [-2.75, 2.75]) {
    const flap = new THREE.Mesh(flapGeo, stripeMat);
    flap.position.set(-0.22, -0.45, fz);
    addPart(flap, rearBumperGroup);
  }

  // --- 7. DETACHABLE GROUP-B REAR SPOILER / WING ---
  const spoilerGroup = new THREE.Group();
  spoilerGroup.position.set(-5.65, 3.25, 0);
  body.add(spoilerGroup);

  const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.36, 6.8), stripeMat);
  wingBlade.position.set(-0.1, 0.95, 0);
  wingBlade.rotation.z = 0.15;
  addPart(wingBlade, spoilerGroup);

  const wingEndGeo = new THREE.BoxGeometry(1.7, 0.9, 0.22);
  for (const ez of [-3.35, 3.35]) {
    const endPlate = new THREE.Mesh(wingEndGeo, bodyMat);
    endPlate.position.set(-0.1, 0.95, ez);
    addPart(endPlate, spoilerGroup);
  }

  const strutGeo = new THREE.BoxGeometry(0.55, 1.15, 0.38);
  for (const sz of [-2.35, 2.35]) {
    const strut = new THREE.Mesh(strutGeo, darkMat);
    strut.position.set(0.05, 0.38, sz);
    addPart(strut, spoilerGroup);
  }

  // --- 8. HINGED SWINGING & DETACHABLE LEFT & RIGHT DOORS ---
  const buildDoor = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(1.85, 2.45, side * 3.32);
    body.add(pivot);

    const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(4.45, 1.45, 0.36), bodyMat);
    doorPanel.position.set(-2.22, 0, 0);
    addPart(doorPanel, pivot);

    const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.28, 0.42), stripeMat);
    doorTrim.position.set(-2.22, -0.1, 0);
    addPart(doorTrim, pivot);

    // Side wing mirror!
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.72), darkMat);
    mirror.position.set(-0.45, 0.85, side * 0.38);
    addPart(mirror, pivot);

    return pivot;
  };
  const leftDoorPivot = buildDoor(-1);
  const rightDoorPivot = buildDoor(1);

  // Soft volumetric headlight cone (visible on rainy/snowy stages)
  const beamGeo = new THREE.ConeGeometry(8.2, 30, 8, 1, true);
  beamGeo.rotateZ(Math.PI * 0.5);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfff4bd,
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const headlightBeam = new THREE.Mesh(beamGeo, beamMat);
  headlightBeam.position.set(21, 2.3, 0);
  headlightBeam.visible = false;
  body.add(headlightBeam);

  // --- 9. VISIBLE 4-CORNER INDEPENDENT COILOVER SUSPENSION + WISHBONES + WHEELS ---
  const wheelGeo = new THREE.CylinderGeometry(1.42, 1.42, 1.32, 12);
  wheelGeo.rotateX(Math.PI * 0.5);
  const rimGeo = new THREE.CylinderGeometry(0.74, 0.74, 1.38, 8);
  rimGeo.rotateX(Math.PI * 0.5);
  const springGeo = new THREE.CylinderGeometry(0.36, 0.36, 1.5, 8);
  const shockGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.85, 6);
  const wishboneGeo = new THREE.BoxGeometry(0.55, 0.24, 2.35);

  const wheelAssemblies: WheelAssembly3D[] = [];
  const wheels: THREE.Mesh[] = [];
  const frontWheelPivots: THREE.Group[] = [];
  // Order matches CarSuspensionState.wheelTravel: [FL, FR, RL, RR]
  const wheelPositions: Array<{ x: number; z: number; front: boolean }> = [
    { x: 3.7, z: -3.72, front: true },
    { x: 3.7, z: 3.72, front: true },
    { x: -3.7, z: -3.72, front: false },
    { x: -3.7, z: 3.72, front: false },
  ];

  for (const wp of wheelPositions) {
    const pivot = new THREE.Group();
    pivot.position.set(wp.x, 1.42, wp.z);
    const tire = new THREE.Mesh(wheelGeo, wheelMat);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    if (!isGhost) {
      tire.castShadow = true;
      tire.receiveShadow = true;
    }
    tire.add(rim);
    pivot.add(tire);
    root.add(pivot);

    // Visible bright rally yellow coilover spring + chrome shock tube linking chassis tower to wheel hub!
    const sideSign = Math.sign(wp.z);
    const spring = new THREE.Mesh(springGeo, coilMat);
    spring.position.set(wp.x, 2.25, wp.z - sideSign * 0.72);
    spring.rotation.x = sideSign * 0.22;
    root.add(spring);

    const strut = new THREE.Mesh(shockGeo, steelMat);
    strut.position.set(wp.x, 2.25, wp.z - sideSign * 0.72);
    strut.rotation.x = sideSign * 0.22;
    root.add(strut);

    // Dark lower control A-arm wishbone pivoting between chassis frame and wheel hub!
    const wishbone = new THREE.Mesh(wishboneGeo, darkMat);
    wishbone.position.set(wp.x, 1.48, sideSign * 2.35);
    root.add(wishbone);

    wheelAssemblies.push({
      pivot,
      tire,
      spring,
      strut,
      wishbone,
      baseX: wp.x,
      baseZ: wp.z,
      isFront: wp.front,
    });
    wheels.push(tire);
    if (wp.front) frontWheelPivots.push(pivot);
  }

  // Trimmer visual scale (0.80x) so the widened rally roads feel genuinely spacious!
  root.scale.setScalar(0.8);

  return {
    root,
    body,
    frontNoseGroup,
    rearTailGroup,
    frontBumperGroup,
    rearBumperGroup,
    hoodPivot,
    spoilerGroup,
    leftDoorPivot,
    rightDoorPivot,
    wheelAssemblies,
    wheels,
    frontWheelPivots,
    leftHeadlightMat,
    rightHeadlightMat,
    brakeLightMat,
    exhaustMat,
    engineGlowMat,
    headlightBeam,
  };
}

/** Build a reusable 3D flying detached car part mesh (morphs cleanly for bumper/hood/door/spoiler!) */
export function createCarDebrisMesh3D(): {
  root: THREE.Group;
  mainMesh: THREE.Mesh;
  trimMesh: THREE.Mesh;
  mainMat: THREE.MeshStandardMaterial;
  trimMat: THREE.MeshStandardMaterial;
} {
  const root = new THREE.Group();
  const mainMat = new THREE.MeshStandardMaterial({ color: 0xe63c32, roughness: 0.35, metalness: 0.3 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xf5f7fa, roughness: 0.35, metalness: 0.25 });
  const mainMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mainMat);
  mainMesh.castShadow = true;
  mainMesh.receiveShadow = true;
  root.add(mainMesh);
  const trimMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), trimMat);
  trimMesh.castShadow = true;
  root.add(trimMesh);
  return { root, mainMesh, trimMesh, mainMat, trimMat };
}

export interface Track3DAssets {
  group: THREE.Group;
  groundTexCanvas: HTMLCanvasElement;
  groundTexCtx: CanvasRenderingContext2D;
  groundTexture: THREE.CanvasTexture;
  gantryLights: THREE.MeshStandardMaterial[];
  spectatorMeshes: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }>;
  disposables: Array<{ dispose: () => void }>;
}

function hash2(x: number, y: number, seed = 1337): number {
  let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/**
 * Bake Minecraft-RTX style pixel-accurate Roughness, Metalness, and Bump maps directly from track.groundSurface!
 * Water/Ice/Wet Tarmac/Oil gleam with mirror-like sun & sky reflections while Gravel & Grass stay rich and matte.
 */
function bakeGroundPBRMaps(track: BakedTrack): {
  roughTex: THREE.CanvasTexture;
  metalTex: THREE.CanvasTexture;
  bumpTex: THREE.CanvasTexture;
} {
  const rCan = document.createElement('canvas');
  rCan.width = WORLD_WIDTH;
  rCan.height = WORLD_HEIGHT;
  const rCtx = rCan.getContext('2d')!;
  const rImg = rCtx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);

  const mCan = document.createElement('canvas');
  mCan.width = WORLD_WIDTH;
  mCan.height = WORLD_HEIGHT;
  const mCtx = mCan.getContext('2d')!;
  const mImg = mCtx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);

  const bCan = document.createElement('canvas');
  bCan.width = WORLD_WIDTH;
  bCan.height = WORLD_HEIGHT;
  const bCtx = bCan.getContext('2d')!;
  const bImg = bCtx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);

  const rD = rImg.data;
  const mD = mImg.data;
  const bD = bImg.data;

  for (let y = 0; y < WORLD_HEIGHT; y++) {
    for (let x = 0; x < WORLD_WIDTH; x++) {
      const surf = track.groundSurface[y * WORLD_WIDTH + x] as SurfaceType;
      const n = hash2(x, y, 83);
      const o = (y * WORLD_WIDTH + x) * 4;
      const sy = y;

      let rough = 232; // matte default (grass/wall)
      let metal = 0;
      let bump = 135 + Math.round((n - 0.5) * 32);

      switch (surf) {
        case SurfaceType.Water: {
          // Mirror-glossy animated-feel water crossing!
          const ripple = ((x * 2 + sy * 3) % 14 < 2) ? 14 : 0;
          rough = 18 + ripple;
          metal = 118;
          bump = 68 + ripple * 2;
          break;
        }
        case SurfaceType.WetTarmac: {
          // Rain-slicked specular asphalt with subtle dry/wet puddle patches!
          const puddle = Math.sin(x * 0.11 + sy * 0.08) + Math.cos(x * 0.07 - sy * 0.12) > 0.35;
          rough = puddle ? 34 : 78;
          metal = puddle ? 72 : 28;
          bump = 112 + Math.round((n - 0.5) * 18);
          break;
        }
        case SurfaceType.Snow: {
          // Glinting icy tracks + sparkly snow crust
          const icy = n > 0.62;
          rough = icy ? 42 : 165;
          metal = icy ? 58 : 8;
          bump = icy ? 110 : 148 + Math.round((n - 0.5) * 26);
          break;
        }
        case SurfaceType.Mud: {
          // Glossy wet mud puddles contrasting with rough chunky dirt
          const puddle = Math.sin(x * 0.14 + sy * 0.09) + Math.cos(x * 0.08 - sy * 0.16) > 0.95;
          rough = puddle ? 52 : 215;
          metal = puddle ? 56 : 0;
          bump = puddle ? 80 : 142 + Math.round((n - 0.5) * 48);
          break;
        }
        case SurfaceType.Oil: {
          rough = 14;
          metal = 145;
          bump = 96;
          break;
        }
        case SurfaceType.Tarmac: {
          rough = 158 + Math.round((n - 0.5) * 24);
          metal = 12;
          bump = 118 + Math.round((n - 0.5) * 16);
          break;
        }
        case SurfaceType.Gravel: {
          rough = 228 + Math.round((n - 0.5) * 20);
          metal = 0;
          bump = 132 + Math.round((n - 0.5) * 62);
          break;
        }
        default: {
          rough = 236;
          metal = 0;
          bump = 154 + Math.round((n - 0.5) * 34);
          break;
        }
      }

      rD[o] = rD[o + 1] = rD[o + 2] = Math.max(0, Math.min(255, rough));
      rD[o + 3] = 255;

      mD[o] = mD[o + 1] = mD[o + 2] = Math.max(0, Math.min(255, metal));
      mD[o + 3] = 255;

      bD[o] = bD[o + 1] = bD[o + 2] = Math.max(0, Math.min(255, bump));
      bD[o + 3] = 255;
    }
  }

  rCtx.putImageData(rImg, 0, 0);
  mCtx.putImageData(mImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const mkTex = (c: HTMLCanvasElement): THREE.CanvasTexture => {
    const t = new THREE.CanvasTexture(c);
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.LinearFilter;
    return t;
  };

  return {
    roughTex: mkTex(rCan),
    metalTex: mkTex(mCan),
    bumpTex: mkTex(bCan),
  };
}

/** Helper: push a flat-shaded quad (2 triangles) with shared exact vertices and crisp vertex color */
function pushQuad(
  positions: number[],
  colors: number[],
  p0: [number, number, number],
  p1: [number, number, number],
  p2: [number, number, number],
  p3: [number, number, number],
  col: THREE.Color,
  shade = 1.0,
): void {
  const r = col.r * shade;
  const g = col.g * shade;
  const b = col.b * shade;
  // tri 1: p0, p1, p2 | tri 2: p0, p2, p3
  positions.push(
    p0[0], p0[1], p0[2],
    p1[0], p1[1], p1[2],
    p2[0], p2[1], p2[2],
    p0[0], p0[1], p0[2],
    p2[0], p2[1], p2[2],
    p3[0], p3[1], p3[2],
  );
  for (let k = 0; k < 6; k++) {
    colors.push(r, g, b);
  }
}

/**
 * Build ONE seamless, mitered, zero-overlap 3D guardrail ribbon mesh for both left & right track sides!
 * Eliminates all overlapping boxes, jutting corners, and z-fighting flicker at spline joints.
 */
function buildSeamlessBarrierRibbon(track: BakedTrack): { mesh: THREE.Mesh; geo: THREE.BufferGeometry; mat: THREE.Material } {
  const nodes = track.nodes;
  const n = nodes.length;
  const step = 2; // 180 clean cross-sections around the loop
  const count = Math.floor(n / step);

  const [hexA, hexB] =
    track.def.biome === 'forest'
      ? [0xa66f3e, 0x7d502a]
      : track.def.biome === 'highland'
        ? [0x929ca6, 0x707a85]
        : [0xe63c32, 0xf2f5fa];
  const colA = new THREE.Color(hexA);
  const colB = new THREE.Color(hexB);

  const positions: number[] = [];
  const colors: number[] = [];

  for (const side of [-1, 1]) {
    // Precompute clean inner/outer rail cross-sections & validity at each station
    interface RailStation {
      valid: boolean;
      ix: number;
      iz: number;
      ox: number;
      oz: number;
      yBot: number;
      yTop: number;
    }

    const stations: RailStation[] = [];
    for (let s = 0; s < count; s++) {
      const idx = (s * step) % n;
      const nd = nodes[idx];
      const brInfo = getBridgeElevation(track, idx);
      const onBridge = brInfo.onBridge;
      const innerOff = nd.halfWidth + (onBridge ? 0.4 : 1.0);
      const outerOff = innerOff + 2.4;

      const ix = nd.x + nd.nx * side * innerOff;
      const iz = nd.y + nd.ny * side * innerOff;
      const ox = nd.x + nd.nx * side * outerOff;
      const oz = nd.y + nd.ny * side * outerOff;

      // On ground level, skip stations that fall inside another crossing road (underpass openings!)
      let valid = true;
      if (!onBridge) {
        const mx = Math.max(0, Math.min(WORLD_WIDTH - 1, Math.round((ix + ox) * 0.5)));
        const my = Math.max(0, Math.min(WORLD_HEIGHT - 1, Math.round((iz + oz) * 0.5)));
        if (track.groundSurface[my * WORLD_WIDTH + mx] !== SurfaceType.Wall) {
          valid = false;
        }
      }

      const railH = onBridge ? 3.2 : 2.6;
      const baseH = onBridge
        ? brInfo.height
        : sampleTerrainHeight(track.def.biome, (ix + ox) * 0.5, (iz + oz) * 0.5);
      stations.push({
        valid,
        ix,
        iz,
        ox,
        oz,
        yBot: onBridge ? baseH - 0.6 : baseH - 1.5,
        yTop: baseH + railH,
      });
    }

    // Clamp sharp inner-hairpin foldovers so consecutive stations never twist backward!
    for (let s = 0; s < count; s++) {
      const cur = stations[s];
      const next = stations[(s + 1) % count];
      if (!cur.valid || !next.valid) continue;
      const nd = nodes[(s * step) % n];
      const stepDx = next.ix - cur.ix;
      const stepDz = next.iz - cur.iz;
      // If inner rail point stepped backward along the road tangent (super tight inner hairpin), snap/skip overlap
      if (stepDx * nd.tx + stepDz * nd.ty < 0.5) {
        next.ix = cur.ix;
        next.iz = cur.iz;
        next.ox = cur.ox;
        next.oz = cur.oz;
      }
    }

    // Emit seamless shared-vertex quads for every valid run!
    for (let s = 0; s < count; s++) {
      const a = stations[s];
      const b = stations[(s + 1) % count];
      if (!a.valid || !b.valid) continue;
      if (Math.hypot(b.ix - a.ix, b.iz - a.iz) < 0.05) continue;

      const col = (s & 1) === 0 ? colA : colB;
      const aInBot: [number, number, number] = [a.ix, a.yBot, a.iz];
      const aInTop: [number, number, number] = [a.ix, a.yTop, a.iz];
      const aOutBot: [number, number, number] = [a.ox, a.yBot, a.oz];
      const aOutTop: [number, number, number] = [a.ox, a.yTop, a.oz];

      const bInBot: [number, number, number] = [b.ix, b.yBot, b.iz];
      const bInTop: [number, number, number] = [b.ix, b.yTop, b.iz];
      const bOutBot: [number, number, number] = [b.ox, b.yBot, b.oz];
      const bOutTop: [number, number, number] = [b.ox, b.yTop, b.oz];

      // Orient winding consistently for left (-1) vs right (+1) side so normals face outward!
      if (side === 1) {
        pushQuad(positions, colors, aInTop, aOutTop, bOutTop, bInTop, col, 1.0); // Top face
        pushQuad(positions, colors, aInBot, aInTop, bInTop, bInBot, col, 0.88); // Track-facing inner face
        pushQuad(positions, colors, bOutBot, bOutTop, aOutTop, aOutBot, col, 0.72); // Outer face
      } else {
        pushQuad(positions, colors, aOutTop, aInTop, bInTop, bOutTop, col, 1.0); // Top face
        pushQuad(positions, colors, bInBot, bInTop, aInTop, aInBot, col, 0.88); // Track-facing inner face
        pushQuad(positions, colors, aOutBot, aOutTop, bOutTop, bOutBot, col, 0.72); // Outer face
      }

      // Cap exposed ends cleanly where a barrier breaks at an underpass opening
      const prev = stations[(s - 1 + count) % count];
      const after = stations[(s + 2) % count];
      if (!prev.valid) {
        if (side === 1) pushQuad(positions, colors, aOutBot, aOutTop, aInTop, aInBot, col, 0.8);
        else pushQuad(positions, colors, aInBot, aInTop, aOutTop, aOutBot, col, 0.8);
      }
      if (!after.valid) {
        if (side === 1) pushQuad(positions, colors, bInBot, bInTop, bOutTop, bOutBot, col, 0.8);
        else pushQuad(positions, colors, bOutBot, bOutTop, bInTop, bInBot, col, 0.8);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.65,
    metalness: 0.08,
    flatShading: true,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return { mesh, geo, mat };
}

/**
 * Build seamless, zero-overlap arched 3D bridge deck ribbons with crisp pixel-art plank/tarmac texture!
 */
function buildSeamlessBridges(track: BakedTrack, group: THREE.Group, disposables: Array<{ dispose: () => void }>): void {
  if (track.bridges.length === 0) return;

  const nodes = track.nodes;
  const n = nodes.length;

  // Generate crisp 8-bit bridge deck texture (wooden planks or tarmac with center dashed line)
  const makeDeckTex = (wood: boolean): THREE.CanvasTexture => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    if (wood) {
      for (let y = 0; y < 64; y++) {
        const seam = y % 8 === 0;
        const plank = (y >> 3) & 1;
        for (let x = 0; x < 64; x++) {
          const grain = (hash2(x, y, 42) - 0.5) * 18;
          const r = seam ? 72 : (plank ? 156 : 138) + grain;
          const g = seam ? 46 : (plank ? 104 : 90) + grain * 0.7;
          const b = seam ? 24 : (plank ? 58 : 48) + grain * 0.5;
          ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    } else {
      for (let y = 0; y < 64; y++) {
        for (let x = 0; x < 64; x++) {
          const grain = (hash2(x, y, 77) - 0.5) * 14;
          const isStripe = Math.abs(x - 32) < 2 && (y % 16) < 9;
          const isEdge = x < 3 || x >= 61;
          ctx.fillStyle = isStripe
            ? '#dfd598'
            : isEdge
              ? '#d4dce8'
              : `rgb(${Math.round(52 + grain)},${Math.round(55 + grain)},${Math.round(64 + grain)})`;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x5c534a, roughness: 0.85, metalness: 0.05 });
  disposables.push(pillarMat);

  for (const br of track.bridges) {
    const start = br.startIdx - BRIDGE_RAMP_NODES;
    const end = br.endIdx + BRIDGE_RAMP_NODES;
    const isWood = br.style === 'wood';
    const deckTex = makeDeckTex(isWood);
    const deckMat = new THREE.MeshStandardMaterial({
      map: deckTex,
      roughness: isWood ? 0.82 : 0.55,
      metalness: isWood ? 0.04 : 0.12,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: isWood ? 0x6b4322 : 0x5d6575,
      roughness: 0.8,
      metalness: 0.08,
      flatShading: true,
    });
    disposables.push(deckTex, deckMat, sideMat);

    // Top surface ribbon with crisp UVs (zero overlapping slabs!)
    const topPos: number[] = [];
    const topUV: number[] = [];
    const sidePos: number[] = [];
    const thickness = 1.6;
    let vCoord = 0;

    for (let i = start; i < end; i++) {
      const i0 = (i + n) % n;
      const i1 = (i + 1 + n) % n;
      const n0 = nodes[i0];
      const n1 = nodes[i1];
      const h0 = getBridgeElevation(track, i0).height + 0.06;
      const h1 = getBridgeElevation(track, i1).height + 0.06;
      const w0 = n0.halfWidth + 1.0;
      const w1 = n1.halfWidth + 1.0;

      const l0: [number, number, number] = [n0.x - n0.nx * w0, h0, n0.y - n0.ny * w0];
      const r0: [number, number, number] = [n0.x + n0.nx * w0, h0, n0.y + n0.ny * w0];
      const l1: [number, number, number] = [n1.x - n1.nx * w1, h1, n1.y - n1.ny * w1];
      const r1: [number, number, number] = [n1.x + n1.nx * w1, h1, n1.y + n1.ny * w1];

      const segLen = Math.hypot(n1.x - n0.x, n1.y - n0.y);
      const vNext = vCoord + segLen / 24;

      // Top deck quad (upward normal +Y)
      topPos.push(
        l0[0], l0[1], l0[2],
        l1[0], l1[1], l1[2],
        r1[0], r1[1], r1[2],
        l0[0], l0[1], l0[2],
        r1[0], r1[1], r1[2],
        r0[0], r0[1], r0[2],
      );
      topUV.push(
        0, vCoord,
        0, vNext,
        1, vNext,
        0, vCoord,
        1, vNext,
        1, vCoord,
      );
      vCoord = vNext;

      // Underside + left/right deck beams
      const l0b: [number, number, number] = [l0[0], h0 - thickness, l0[2]];
      const r0b: [number, number, number] = [r0[0], h0 - thickness, r0[2]];
      const l1b: [number, number, number] = [l1[0], h1 - thickness, l1[2]];
      const r1b: [number, number, number] = [r1[0], h1 - thickness, r1[2]];

      // Underside
      sidePos.push(
        l0b[0], l0b[1], l0b[2], r0b[0], r0b[1], r0b[2], r1b[0], r1b[1], r1b[2],
        l0b[0], l0b[1], l0b[2], r1b[0], r1b[1], r1b[2], l1b[0], l1b[1], l1b[2],
      );
      // Left apron
      sidePos.push(
        l0b[0], l0b[1], l0b[2], l1b[0], l1b[1], l1b[2], l1[0], l1[1], l1[2],
        l0b[0], l0b[1], l0b[2], l1[0], l1[1], l1[2], l0[0], l0[1], l0[2],
      );
      // Right apron
      sidePos.push(
        r1b[0], r1b[1], r1b[2], r0b[0], r0b[1], r0b[2], r0[0], r0[1], r0[2],
        r1b[0], r1b[1], r1b[2], r0[0], r0[1], r0[2], r1[0], r1[1], r1[2],
      );

      // Support pillars near bridge shoulders anchored solidly into the hillside below!
      if ((i - start) === 7 || (end - i) === 8) {
        for (const side of [-1, 1]) {
          const px = n0.x + n0.nx * side * (n0.halfWidth - 1.5);
          const pz = n0.y + n0.ny * side * (n0.halfWidth - 1.5);
          const groundY = sampleTerrainHeight(track.def.biome, px, pz) - 2.0;
          const pillH = Math.max(3, h0 - thickness - groundY);
          const pGeo = new THREE.BoxGeometry(3.2, pillH, 3.2);
          const pill = new THREE.Mesh(pGeo, pillarMat);
          pill.position.set(px, groundY + pillH * 0.5, pz);
          pill.castShadow = true;
          pill.receiveShadow = true;
          group.add(pill);
          disposables.push(pGeo);
        }
      }
    }

    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPos, 3));
    topGeo.setAttribute('uv', new THREE.Float32BufferAttribute(topUV, 2));
    topGeo.computeVertexNormals();
    const topMesh = new THREE.Mesh(topGeo, deckMat);
    topMesh.castShadow = true;
    topMesh.receiveShadow = true;
    group.add(topMesh);
    disposables.push(topGeo);

    const sideGeo = new THREE.BufferGeometry();
    sideGeo.setAttribute('position', new THREE.Float32BufferAttribute(sidePos, 3));
    sideGeo.computeVertexNormals();
    const sideMesh = new THREE.Mesh(sideGeo, sideMat);
    sideMesh.castShadow = true;
    sideMesh.receiveShadow = true;
    group.add(sideMesh);
    disposables.push(sideGeo);
  }
}

/**
 * Build a seamless 3D rounded-stadium perimeter barrier wall for Open Capture the Flag Arenas!
 */
function buildArenaPerimeter3D(
  track: BakedTrack,
  group: THREE.Group,
  disposables: Array<{ dispose: () => void }>,
): void {
  const b = track.arenaBounds;
  if (!b) return;

  const { minX, maxX, minY, maxY, cornerRadius: r } = b;
  const pts: Array<{ x: number; z: number; nx: number; nz: number }> = [];
  const pushEdge = (x0: number, z0: number, x1: number, z1: number, steps: number, nx: number, nz: number) => {
    for (let i = 0; i < steps; i++) {
      const f = i / steps;
      pts.push({ x: x0 + (x1 - x0) * f, z: z0 + (z1 - z0) * f, nx, nz });
    }
  };
  const pushArc = (cx: number, cz: number, a0: number, a1: number, steps: number) => {
    for (let i = 0; i < steps; i++) {
      const a = a0 + ((a1 - a0) * i) / steps;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pts.push({ x: cx + ca * r, z: cz + sa * r, nx: ca, nz: sa });
    }
  };

  pushEdge(minX + r, minY, maxX - r, minY, 44, 0, -1);
  pushArc(maxX - r, minY + r, -Math.PI * 0.5, 0, 12);
  pushEdge(maxX, minY + r, maxX, maxY - r, 26, 1, 0);
  pushArc(maxX - r, maxY - r, 0, Math.PI * 0.5, 12);
  pushEdge(maxX - r, maxY, minX + r, maxY, 44, 0, 1);
  pushArc(minX + r, maxY - r, Math.PI * 0.5, Math.PI, 12);
  pushEdge(minX, maxY - r, minX, minY + r, 26, -1, 0);
  pushArc(minX + r, minY + r, Math.PI, Math.PI * 1.5, 12);

  const [hexA, hexB] =
    track.def.biome === 'midnight'
      ? [0x22d3ee, 0xec4899]
      : track.def.biome === 'aurora'
        ? [0x34d399, 0xe2f4ff]
        : track.def.biome === 'volcano'
          ? [0xff6a2a, 0x3b3336]
          : track.def.biome === 'jungle'
            ? [0xa8946c, 0x5c4a30]
            : [0xe63c32, 0xf2f5fa];
  const colA = new THREE.Color(hexA);
  const colB = new THREE.Color(hexB);

  const positions: number[] = [];
  const colors: number[] = [];
  const wallThickness = 4.2;
  const wallHeight = 5.4;

  const n = pts.length;
  const cyPitch = WORLD_HEIGHT * 0.5;
  const goalHalfW = track.goalHalfWidth ?? 112;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const c = pts[(i + 1) % n];
    // Leave clean goal-mouth cutouts on West & East ends for Rally Soccer!
    if (
      track.isSoccerPitch &&
      Math.abs(a.nx) > 0.8 &&
      Math.abs((a.z + c.z) * 0.5 - cyPitch) < goalHalfW
    ) {
      continue;
    }
    const hA = sampleTerrainHeight(track.def.biome, a.x, a.z);
    const hC = sampleTerrainHeight(track.def.biome, c.x, c.z);

    const aInBot: [number, number, number] = [a.x, hA - 2.0, a.z];
    const aInTop: [number, number, number] = [a.x, hA + wallHeight, a.z];
    const aOutBot: [number, number, number] = [a.x + a.nx * wallThickness, hA - 2.0, a.z + a.nz * wallThickness];
    const aOutTop: [number, number, number] = [a.x + a.nx * wallThickness, hA + wallHeight, a.z + a.nz * wallThickness];

    const cInBot: [number, number, number] = [c.x, hC - 2.0, c.z];
    const cInTop: [number, number, number] = [c.x, hC + wallHeight, c.z];
    const cOutBot: [number, number, number] = [c.x + c.nx * wallThickness, hC - 2.0, c.z + c.nz * wallThickness];
    const cOutTop: [number, number, number] = [c.x + c.nx * wallThickness, hC + wallHeight, c.z + c.nz * wallThickness];

    const col = ((i >> 1) & 1) === 0 ? colA : colB;
    pushQuad(positions, colors, aInTop, aOutTop, cOutTop, cInTop, col, 1.0);
    pushQuad(positions, colors, aInBot, aInTop, cInTop, cInBot, col, 0.84);
    pushQuad(positions, colors, cOutBot, cOutTop, aOutTop, aOutBot, col, 0.72);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.52,
    metalness: 0.14,
    flatShading: true,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  disposables.push(geo, mat);
}

/**
 * Build tactile 3D shadow-casting Arena Obstacles (boulders, columns, shipping containers/walls, glowing pinball bumpers)!
 */
function buildArenaObstacles3D(
  track: BakedTrack,
  group: THREE.Group,
  disposables: Array<{ dispose: () => void }>,
): void {
  const obstacles = track.arenaObstacles;
  if (!obstacles || obstacles.length === 0) return;
  const biome = track.def.biome;

  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x161c28, roughness: 0.82, metalness: 0.12 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, metalness: 0.25 });
  disposables.push(rubberMat, trimMat);

  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const groundY = sampleTerrainHeight(biome, obs.x, obs.y);
    const holder = new THREE.Group();
    holder.position.set(obs.x, groundY - 0.8, obs.y);

    const accentHex = obs.color ? new THREE.Color(obs.color).getHex() : 0x8b7355;

    if (obs.kind === 'boulder') {
      const rockMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        roughness: biome === 'aurora' ? 0.18 : 0.86,
        metalness: biome === 'aurora' ? 0.22 : 0.06,
        flatShading: true,
      });
      const geo = new THREE.DodecahedronGeometry(obs.radius * 0.96, 1);
      const mesh = new THREE.Mesh(geo, rockMat);
      mesh.scale.set(1.0, (obs.height * 0.82) / Math.max(8, obs.radius), 0.96);
      mesh.position.y = obs.height * 0.42;
      mesh.rotation.set(hash2(i, 3, 11) * 0.5, hash2(i, 7, 19) * Math.PI * 2, hash2(i, 13, 29) * 0.4);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      holder.add(mesh);

      const subGeo = new THREE.DodecahedronGeometry(obs.radius * 0.52, 0);
      const sub = new THREE.Mesh(subGeo, rockMat);
      const a = hash2(i, 17, 31) * Math.PI * 2;
      sub.position.set(Math.cos(a) * obs.radius * 0.48, obs.height * 0.22, Math.sin(a) * obs.radius * 0.48);
      sub.castShadow = true;
      sub.receiveShadow = true;
      holder.add(sub);
      disposables.push(rockMat, geo, subGeo);
    } else if (obs.kind === 'pillar') {
      const colMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        roughness: 0.68,
        metalness: 0.18,
        flatShading: true,
      });
      const baseGeo = new THREE.CylinderGeometry(obs.radius * 1.05, obs.radius * 1.12, 3.2, 10);
      const shaftGeo = new THREE.CylinderGeometry(obs.radius * 0.82, obs.radius * 0.88, obs.height, 10);
      const capGeo = new THREE.CylinderGeometry(obs.radius * 1.08, obs.radius * 0.92, 2.8, 10);
      const base = new THREE.Mesh(baseGeo, colMat);
      base.position.y = 1.6;
      base.castShadow = true;
      base.receiveShadow = true;
      const shaft = new THREE.Mesh(shaftGeo, colMat);
      shaft.position.y = obs.height * 0.5 + 1.2;
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      const cap = new THREE.Mesh(capGeo, trimMat);
      cap.position.y = obs.height + 1.4;
      cap.castShadow = true;
      holder.add(base, shaft, cap);
      disposables.push(colMat, baseGeo, shaftGeo, capGeo);
    } else if (obs.kind === 'barrier') {
      const hw = obs.halfW ?? obs.radius;
      const hh = obs.halfH ?? 12;
      const ang = obs.angle ?? 0;
      const sl = sampleTerrainSlope(biome, obs.x, obs.y, ang);
      holder.rotation.order = 'YXZ';
      holder.rotation.y = -ang;
      holder.rotation.z = Math.atan(sl.forwardSlope) * 0.65;
      holder.rotation.x = -Math.atan(sl.rightSlope) * 0.65;

      const bodyMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        roughness: 0.54,
        metalness: 0.24,
        flatShading: true,
      });
      const bodyGeo = new THREE.BoxGeometry(hw * 2, obs.height, hh * 2);
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = obs.height * 0.5;
      body.castShadow = true;
      body.receiveShadow = true;
      holder.add(body);

      const railGeo = new THREE.BoxGeometry(hw * 2 + 0.6, 1.3, hh * 2 + 0.6);
      const rail = new THREE.Mesh(railGeo, trimMat);
      rail.position.y = obs.height + 0.4;
      rail.castShadow = true;
      holder.add(rail);
      disposables.push(bodyMat, bodyGeo, railGeo);
    } else if (obs.kind === 'bumper') {
      const glowMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        emissive: accentHex,
        emissiveIntensity: 1.5,
        roughness: 0.22,
        metalness: 0.2,
      });
      const tireGeo = new THREE.CylinderGeometry(obs.radius * 0.96, obs.radius * 1.02, obs.height * 0.72, 16);
      const tire = new THREE.Mesh(tireGeo, rubberMat);
      tire.position.y = obs.height * 0.36;
      tire.castShadow = true;
      tire.receiveShadow = true;
      holder.add(tire);

      const ringGeo = new THREE.TorusGeometry(obs.radius * 0.92, 1.65, 8, 22);
      const ring = new THREE.Mesh(ringGeo, glowMat);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.y = obs.height * 0.58;
      holder.add(ring);

      const capGeo = new THREE.CylinderGeometry(obs.radius * 0.62, obs.radius * 0.75, 2.2, 14);
      const cap = new THREE.Mesh(capGeo, glowMat);
      cap.position.y = obs.height * 0.85;
      cap.castShadow = true;
      holder.add(cap);

      disposables.push(glowMat, tireGeo, ringGeo, capGeo);
    }

    group.add(holder);
  }
}

/** Build towering 3D Red (West) & Blue (East) Stadium Soccer Goals with glowing posts & nets! */
function buildSoccerGoals3D(
  track: BakedTrack,
  group: THREE.Group,
  disposables: Array<{ dispose: () => void }>,
): void {
  if (!track.isSoccerPitch || !track.arenaBounds) return;
  const ab = track.arenaBounds;
  const gw = track.goalHalfWidth ?? 112;
  const cy = WORLD_HEIGHT * 0.5;
  const baseY = sampleTerrainHeight(track.def.biome, ab.minX, cy);
  const goalH = 42;
  const goalDepth = 38;

  const postMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.45 });
  disposables.push(postMat);

  const buildOneGoal = (xLine: number, dirOut: number, teamHex: number) => {
    const netMat = new THREE.MeshStandardMaterial({
      color: teamHex,
      emissive: teamHex,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      roughness: 0.4,
    });
    const glowBarMat = new THREE.MeshStandardMaterial({
      color: teamHex,
      emissive: teamHex,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    disposables.push(netMat, glowBarMat);

    // Goalposts & crossbar
    const postGeo = new THREE.CylinderGeometry(2.4, 2.4, goalH, 10);
    const barGeo = new THREE.CylinderGeometry(2.4, 2.4, gw * 2 + 4, 10);
    const backWallGeo = new THREE.PlaneGeometry(gw * 2, goalH);
    const sideNetGeo = new THREE.PlaneGeometry(goalDepth, goalH);
    const roofNetGeo = new THREE.PlaneGeometry(goalDepth, gw * 2);
    disposables.push(postGeo, barGeo, backWallGeo, sideNetGeo, roofNetGeo);

    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(xLine, baseY + goalH * 0.5, cy + side * gw);
      post.castShadow = true;
      group.add(post);

      const sNet = new THREE.Mesh(sideNetGeo, netMat);
      sNet.position.set(xLine + dirOut * goalDepth * 0.5, baseY + goalH * 0.5, cy + side * gw);
      group.add(sNet);
    }

    const crossbar = new THREE.Mesh(barGeo, glowBarMat);
    crossbar.rotation.x = Math.PI * 0.5;
    crossbar.position.set(xLine, baseY + goalH, cy);
    crossbar.castShadow = true;
    group.add(crossbar);

    const backNet = new THREE.Mesh(backWallGeo, netMat);
    backNet.rotation.y = Math.PI * 0.5;
    backNet.position.set(xLine + dirOut * goalDepth, baseY + goalH * 0.5, cy);
    group.add(backNet);

    const roofNet = new THREE.Mesh(roofNetGeo, netMat);
    roofNet.rotation.x = Math.PI * 0.5;
    roofNet.position.set(xLine + dirOut * goalDepth * 0.5, baseY + goalH, cy);
    group.add(roofNet);
  };

  buildOneGoal(ab.minX, -1, 0xff453a); // West = Red Team Goal
  buildOneGoal(ab.maxX, 1, 0x3b82f6); // East = Blue Team Goal
}

/** Build 3D Quarter-Mile Drag Strip Landmarks: NHRA Christmas Tree, Finish Timing Arch & Floodlights! */
function buildDragStrip3D(
  track: BakedTrack,
  group: THREE.Group,
  gantryLights: THREE.MeshStandardMaterial[],
  disposables: Array<{ dispose: () => void }>,
): void {
  if (!track.isDragStrip) return;
  const startX = track.dragStartX ?? 118;
  const finishX = track.dragFinishX ?? 1188;
  const cy = WORLD_HEIGHT * 0.5;
  const baseY = sampleTerrainHeight(track.def.biome, startX, cy);

  const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.65 });
  const bannerMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.4, metalness: 0.2 });
  const finishBannerMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.25 });
  const floodMat = new THREE.MeshBasicMaterial({ color: 0xfff7d6 });
  disposables.push(steelMat, bannerMat, finishBannerMat, floodMat);

  // 1. NHRA Christmas Tree Tower dead-center ahead of the staging line (wired to gantryLights!)
  const treeX = startX + 54;
  const poleGeo = new THREE.BoxGeometry(2.4, 24, 2.4);
  const pole = new THREE.Mesh(poleGeo, steelMat);
  pole.position.set(treeX, baseY + 12, cy);
  pole.castShadow = true;
  group.add(pole);

  const boxGeo = new THREE.BoxGeometry(3.2, 16, 4.8);
  const treeBox = new THREE.Mesh(boxGeo, steelMat);
  treeBox.position.set(treeX, baseY + 14.5, cy);
  treeBox.castShadow = true;
  group.add(treeBox);

  const bulbGeo = new THREE.SphereGeometry(1.45, 10, 8);
  disposables.push(poleGeo, boxGeo, bulbGeo);

  // 3 stacked countdown lamps facing West toward the staging drivers!
  for (let b = 0; b < 3; b++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x262f40,
      emissive: 0x000000,
      emissiveIntensity: 2.8,
      roughness: 0.18,
    });
    gantryLights.push(mat);
    disposables.push(mat);
    const bulb = new THREE.Mesh(bulbGeo, mat);
    bulb.position.set(treeX - 1.9, baseY + 19.2 - b * 4.4, cy);
    group.add(bulb);
  }

  // 2. Checkered 1/4-Mile Finish Timing Arch spanning all 4 lanes!
  const postGeo = new THREE.BoxGeometry(4.5, 34, 4.5);
  const spanGeo = new THREE.BoxGeometry(5.5, 6.2, 392);
  disposables.push(postGeo, spanGeo);
  for (const [ax, mat] of [
    [startX + 4, bannerMat],
    [finishX, finishBannerMat],
  ] as const) {
    for (const pz of [206, 594]) {
      const p = new THREE.Mesh(postGeo, steelMat);
      p.position.set(ax, baseY + 17, pz);
      p.castShadow = true;
      group.add(p);
    }
    const bar = new THREE.Mesh(spanGeo, mat);
    bar.position.set(ax, baseY + 31, cy);
    bar.castShadow = true;
    group.add(bar);
  }

  // 3. Stadium Dragway Floodlight Towers lining North & South shoulders!
  const lightPoleGeo = new THREE.CylinderGeometry(1.1, 1.8, 42, 8);
  const headGeo = new THREE.BoxGeometry(8, 3.2, 3.5);
  disposables.push(lightPoleGeo, headGeo);
  for (let lx = 220; lx <= 1100; lx += 220) {
    for (const lz of [175, 625]) {
      const lp = new THREE.Mesh(lightPoleGeo, steelMat);
      lp.position.set(lx, baseY + 21, lz);
      lp.castShadow = true;
      group.add(lp);
      const hd = new THREE.Mesh(headGeo, floodMat);
      hd.position.set(lx, baseY + 42, lz + (lz < cy ? 2.5 : -2.5));
      group.add(hd);
    }
  }
}

/** Build the complete 3D track environment with Minecraft-RTX PBR pixel textures, shadows & seamless geometry */
export function buildTrack3D(track: BakedTrack): Track3DAssets {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const atmo = getBiomeAtmosphere(track.def.biome);

  // 1. Live composited 8-bit ground color texture + Pixel-Exact PBR Roughness/Metalness/Bump Maps!
  const groundTexCanvas = document.createElement('canvas');
  groundTexCanvas.width = WORLD_WIDTH;
  groundTexCanvas.height = WORLD_HEIGHT;
  const groundTexCtx = groundTexCanvas.getContext('2d')!;
  groundTexCtx.imageSmoothingEnabled = false;
  groundTexCtx.drawImage(track.groundCanvas, 0, 0);

  const groundTexture = new THREE.CanvasTexture(groundTexCanvas);
  groundTexture.magFilter = THREE.NearestFilter;
  groundTexture.minFilter = THREE.LinearFilter;
  groundTexture.colorSpace = THREE.SRGBColorSpace;
  disposables.push(groundTexture);

  const { roughTex, metalTex, bumpTex } = bakeGroundPBRMaps(track);
  disposables.push(roughTex, metalTex, bumpTex);

  // Subdivided 3D Terrain Mesh displaced by per-biome hills, climbs, valleys, and blind crests!
  const groundGeo = new THREE.PlaneGeometry(WORLD_WIDTH, WORLD_HEIGHT, 160, 100);
  groundGeo.rotateX(-Math.PI * 0.5);
  const gPos = groundGeo.attributes.position as THREE.BufferAttribute;
  const halfW = WORLD_WIDTH * 0.5;
  const halfH = WORLD_HEIGHT * 0.5;
  for (let i = 0; i < gPos.count; i++) {
    const wx = gPos.getX(i) + halfW;
    const wz = gPos.getZ(i) + halfH;
    let wy = sampleTerrainHeight(track.def.biome, wx, wz);
    // Subtle terrain vertex relief directly beneath road potholes & raised bumps!
    for (let bi = 0; bi < track.roadBumps.length; bi++) {
      const rb = track.roadBumps[bi];
      const dx = wx - rb.x;
      const dz = wz - rb.y;
      const dSq = dx * dx + dz * dz;
      const r = rb.radius * 1.15;
      if (dSq < r * r) {
        const w = 1 - Math.sqrt(dSq) / r;
        const smooth = w * w * (3 - 2 * w);
        if (rb.kind === 'pothole') wy -= smooth * 1.15 * rb.severity;
        else if (rb.kind === 'bump') wy += smooth * 1.35 * rb.severity;
      }
    }
    gPos.setY(i, wy);
  }
  gPos.needsUpdate = true;
  groundGeo.computeVertexNormals();

  const groundMat = new THREE.MeshStandardMaterial({
    map: groundTexture,
    roughnessMap: roughTex,
    roughness: 1.0,
    metalnessMap: metalTex,
    metalness: 1.0,
    bumpMap: bumpTex,
    bumpScale: 0.95,
    envMapIntensity: 1.65,
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.position.set(halfW, 0, halfH);
  groundMesh.castShadow = true;
  groundMesh.receiveShadow = true;
  group.add(groundMesh);
  disposables.push(groundGeo, groundMat);

  // 1b. Crisp 3D Visual Pothole Craters, Raised Dirt/Frost Bumps & Washboard Ridges along the road!
  if (track.roadBumps.length > 0) {
    const holeMat = new THREE.MeshStandardMaterial({
      color: track.def.biome === 'highland' ? 0x1a2c40 : 0x1c1713,
      roughness: track.def.biome === 'highland' ? 0.18 : 0.92,
      metalness: track.def.biome === 'highland' ? 0.45 : 0.02,
      flatShading: true,
    });
    const bumpMat = new THREE.MeshStandardMaterial({
      color:
        track.def.biome === 'monte'
          ? 0xddebf7
          : track.def.biome === 'canyon'
            ? 0xb87446
            : track.def.biome === 'alpine'
              ? 0x7b7166
              : 0x9c7b52,
      roughness: 0.88,
      metalness: 0.04,
      flatShading: true,
    });
    const washMat = new THREE.MeshStandardMaterial({
      color: track.def.biome === 'monte' ? 0xcce0f0 : 0xa68356,
      roughness: 0.9,
      metalness: 0.02,
      flatShading: true,
    });
    const moundGeo = new THREE.CylinderGeometry(0.65, 1.0, 1.0, 7);
    const holeGeo = new THREE.CylinderGeometry(0.92, 0.72, 0.32, 7);
    const ribGeo = new THREE.BoxGeometry(1.8, 0.55, 1.0);
    disposables.push(holeMat, bumpMat, washMat, moundGeo, holeGeo, ribGeo);

    for (const rb of track.roadBumps) {
      const ang = Math.atan2(rb.ty, rb.tx);
      const sl = sampleTerrainSlope(track.def.biome, rb.x, rb.y, ang);
      const holder = new THREE.Group();
      holder.position.set(rb.x, sl.height, rb.y);
      holder.rotation.order = 'YXZ';
      holder.rotation.y = -ang;
      holder.rotation.z = Math.atan(sl.forwardSlope);
      holder.rotation.x = -Math.atan(sl.rightSlope);

      if (rb.kind === 'pothole') {
        const crater = new THREE.Mesh(holeGeo, holeMat);
        crater.scale.set(rb.radius * 0.9, 0.75, rb.radius * 0.72);
        crater.position.y = -0.06;
        crater.receiveShadow = true;
        holder.add(crater);
      } else if (rb.kind === 'bump') {
        const mound = new THREE.Mesh(moundGeo, bumpMat);
        const h = 0.36 + rb.severity * 0.34;
        mound.scale.set(rb.radius * 0.68, h, rb.radius * 0.88);
        mound.position.y = h * 0.22;
        mound.castShadow = true;
        mound.receiveShadow = true;
        holder.add(mound);
      } else {
        // 5 subtle low-profile washboard ripples across rough gravel/dirt!
        const width = rb.radius * 1.45;
        for (let k = -2; k <= 2; k++) {
          const rib = new THREE.Mesh(ribGeo, washMat);
          rib.scale.set(0.85, 0.45 + rb.severity * 0.22, width);
          rib.position.set(k * 5.2, 0.08, 0);
          rib.castShadow = true;
          rib.receiveShadow = true;
          holder.add(rib);
        }
      }
      group.add(holder);
    }
  }

  // Extended biome terrain skirt built strictly OUTSIDE [0..WORLD_WIDTH]x[0..WORLD_HEIGHT]
  // with exact vertex stitching along all 4 edges so it can NEVER poke through valleys on the track!
  const skirtMat = new THREE.MeshStandardMaterial({ color: atmo.skirtHex, roughness: 0.94, metalness: 0.0 });
  disposables.push(skirtMat);
  const skirtPad = 1600;
  const addSkirtPatch = (x0: number, x1: number, z0: number, z1: number, segX: number, segZ: number): void => {
    const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, segX, segZ);
    geo.rotateX(-Math.PI * 0.5);
    const cx = (x0 + x1) * 0.5;
    const cz = (z0 + z1) * 0.5;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i) + cx;
      const wz = pos.getZ(i) + cz;
      pos.setY(i, sampleTerrainHeight(track.def.biome, wx, wz));
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, skirtMat);
    mesh.position.set(cx, 0, cz);
    mesh.receiveShadow = true;
    group.add(mesh);
    disposables.push(geo);
  };
  // 4 exact edge-matched side strips + 4 outer corner quads (zero geometry under the playable world!)
  addSkirtPatch(0, WORLD_WIDTH, -skirtPad, 0, 160, 10);
  addSkirtPatch(0, WORLD_WIDTH, WORLD_HEIGHT, WORLD_HEIGHT + skirtPad, 160, 10);
  addSkirtPatch(-skirtPad, 0, 0, WORLD_HEIGHT, 10, 100);
  addSkirtPatch(WORLD_WIDTH, WORLD_WIDTH + skirtPad, 0, WORLD_HEIGHT, 10, 100);
  addSkirtPatch(-skirtPad, 0, -skirtPad, 0, 10, 10);
  addSkirtPatch(WORLD_WIDTH, WORLD_WIDTH + skirtPad, -skirtPad, 0, 10, 10);
  addSkirtPatch(-skirtPad, 0, WORLD_HEIGHT, WORLD_HEIGHT + skirtPad, 10, 10);
  addSkirtPatch(WORLD_WIDTH, WORLD_WIDTH + skirtPad, WORLD_HEIGHT, WORLD_HEIGHT + skirtPad, 10, 10);

  // Glowing Low Side Sun Orb + Warm Atmospheric Halo!
  const sunOrbGeo = new THREE.SphereGeometry(38, 14, 14);
  const sunOrbMat = new THREE.MeshBasicMaterial({ color: 0xfff8dc, fog: false });
  const sunOrb = new THREE.Mesh(sunOrbGeo, sunOrbMat);
  sunOrb.position.set(
    WORLD_WIDTH * 0.5 + atmo.sunDir[0] * 2.9,
    atmo.sunDir[1] * 2.4,
    WORLD_HEIGHT * 0.5 + atmo.sunDir[2] * 2.9,
  );
  group.add(sunOrb);
  const haloGeo = new THREE.SphereGeometry(72, 12, 12);
  const haloMat = new THREE.MeshBasicMaterial({
    color: atmo.sunHex,
    transparent: true,
    opacity: 0.25,
    fog: false,
    depthWrite: false,
  });
  const sunHalo = new THREE.Mesh(haloGeo, haloMat);
  sunHalo.position.copy(sunOrb.position);
  group.add(sunHalo);
  disposables.push(sunOrbGeo, sunOrbMat, haloGeo, haloMat);

  // Stylized low-poly mountain ring around the wider horizon
  const mtnMat = new THREE.MeshStandardMaterial({
    color: atmo.mountainHex,
    roughness: 0.88,
    metalness: 0.04,
    flatShading: true,
  });
  const snowCapMat = new THREE.MeshStandardMaterial({
    color: 0xf0f8ff,
    roughness: 0.35,
    metalness: 0.1,
    flatShading: true,
  });
  disposables.push(mtnMat, snowCapMat);
  const peakCount = 38;
  for (let i = 0; i < peakCount; i++) {
    const a = (i / peakCount) * Math.PI * 2;
    const dist = 940 + hash2(i, 7, 19) * 240;
    const rad = 110 + hash2(i, 13, 23) * 85;
    const h = 140 + hash2(i, 29, 31) * 165;
    const coneGeo = new THREE.ConeGeometry(rad, h, 5);
    const peak = new THREE.Mesh(coneGeo, mtnMat);
    peak.position.set(WORLD_WIDTH * 0.5 + Math.cos(a) * dist, h * 0.45 - 2, WORLD_HEIGHT * 0.5 + Math.sin(a) * dist);
    peak.rotation.y = hash2(i, 41, 43) * Math.PI;
    group.add(peak);
    disposables.push(coneGeo);

    if (atmo.mountainSnowCap) {
      const capGeo = new THREE.ConeGeometry(rad * 0.36, h * 0.36, 5);
      const cap = new THREE.Mesh(capGeo, snowCapMat);
      cap.position.y = h * 0.33;
      peak.add(cap);
      disposables.push(capGeo);
    }
  }

  // 2. Seamless Zero-Overlap 3D Extruded Guardrail Ribbon (or Enclosed Stadium Perimeter + Obstacles for CTF Arenas!)
  if (track.isArena) {
    buildArenaPerimeter3D(track, group, disposables);
    buildArenaObstacles3D(track, group, disposables);
    buildSoccerGoals3D(track, group, disposables);
  } else {
    const barrier = buildSeamlessBarrierRibbon(track);
    group.add(barrier.mesh);
    disposables.push(barrier.geo, barrier.mat);
  }

  // 3. Seamless Zero-Overlap Arched 3D Bridge Decks!
  buildSeamlessBridges(track, group, disposables);

  // 4. Real 3D Wedge Jump Ramps!
  const rampMat = new THREE.MeshStandardMaterial({ color: 0xb5753b, roughness: 0.78, metalness: 0.05 });
  const rampStripeMat = new THREE.MeshStandardMaterial({
    color: 0xffe252,
    emissive: 0x664d00,
    emissiveIntensity: 0.4,
    roughness: 0.4,
  });
  disposables.push(rampMat, rampStripeMat);

  for (const rp of track.ramps) {
    const rampAngle = Math.atan2(rp.ty, rp.tx);
    const rSlope = sampleTerrainSlope(track.def.biome, rp.x, rp.y, rampAngle);
    const rampGroup = new THREE.Group();
    rampGroup.position.set(rp.x, rSlope.height - 0.45, rp.y);
    rampGroup.rotation.order = 'YXZ';
    rampGroup.rotation.y = -rampAngle;
    rampGroup.rotation.z = Math.atan(rSlope.forwardSlope);
    rampGroup.rotation.x = -Math.atan(rSlope.rightSlope);

    const shape = new THREE.Shape();
    shape.moveTo(-rp.halfLen, 0);
    shape.lineTo(rp.halfLen, 0);
    shape.lineTo(rp.halfLen, 5.2);
    shape.closePath();

    const wedgeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: rp.halfWidth * 2,
      bevelEnabled: false,
    });
    wedgeGeo.translate(0, 0, -rp.halfWidth);
    const wedge = new THREE.Mesh(wedgeGeo, rampMat);
    wedge.castShadow = true;
    wedge.receiveShadow = true;
    rampGroup.add(wedge);
    disposables.push(wedgeGeo);

    const slopeAngle = Math.atan2(5.2, rp.halfLen * 2);
    for (const cx of [-rp.halfLen * 0.4, 0, rp.halfLen * 0.45]) {
      const stripGeo = new THREE.BoxGeometry(2.6, 0.25, rp.halfWidth * 1.45);
      const strip = new THREE.Mesh(stripGeo, rampStripeMat);
      const frac = (cx + rp.halfLen) / (rp.halfLen * 2);
      strip.position.set(cx, frac * 5.2 + 0.14, 0);
      strip.rotation.z = slopeAngle;
      rampGroup.add(strip);
      disposables.push(stripGeo);
    }
    const lipGeo = new THREE.BoxGeometry(1.4, 0.35, rp.halfWidth * 2.02);
    const lip = new THREE.Mesh(lipGeo, rampStripeMat);
    lip.position.set(rp.halfLen - 0.5, 5.25, 0);
    rampGroup.add(lip);
    disposables.push(lipGeo);

    group.add(rampGroup);
  }

  // 5. 3D Start/Finish Overhead Rally Gantry (skipped on open arenas; Drag Strip uses NHRA Christmas Tree!)
  const gantryLights: THREE.MeshStandardMaterial[] = [];
  if (track.isDragStrip) {
    buildDragStrip3D(track, group, gantryLights, disposables);
  } else if (!track.isArena) {
    const sn = track.startNode;
    const snH = sampleTerrainHeight(track.def.biome, sn.x, sn.y);
    const gantry = new THREE.Group();
    gantry.position.set(sn.x, snH - 0.5, sn.y);
    gantry.rotation.y = -Math.atan2(sn.ty, sn.tx);

    const postMat = new THREE.MeshStandardMaterial({ color: 0x222c40, roughness: 0.45, metalness: 0.45 });
    const bannerMat = new THREE.MeshStandardMaterial({ color: 0xd93829, roughness: 0.42, metalness: 0.15 });
    const bannerTrimMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.3, metalness: 0.35 });
    disposables.push(postMat, bannerMat, bannerTrimMat);

    const gHalfW = sn.halfWidth + 4.5;
    const postGeo = new THREE.BoxGeometry(3.0, 20, 3.0);
    for (const pz of [-gHalfW, gHalfW]) {
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(0, 6.2, pz);
      post.castShadow = true;
      post.receiveShadow = true;
      gantry.add(post);
    }
    const crossGeo = new THREE.BoxGeometry(3.4, 4.2, gHalfW * 2 + 3.5);
    const cross = new THREE.Mesh(crossGeo, bannerMat);
    cross.position.set(0, 14.2, 0);
    cross.castShadow = true;
    gantry.add(cross);
    const trimGeo = new THREE.BoxGeometry(3.6, 0.7, gHalfW * 2 + 3.6);
    const trimTop = new THREE.Mesh(trimGeo, bannerTrimMat);
    trimTop.position.set(0, 16.2, 0);
    gantry.add(trimTop);
    disposables.push(postGeo, crossGeo, trimGeo);

    const lampGeo = new THREE.BoxGeometry(0.8, 2.0, 2.0);
    disposables.push(lampGeo);
    for (let b = 0; b < 3; b++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x2c3445,
        emissive: 0x000000,
        emissiveIntensity: 2.2,
        roughness: 0.2,
      });
      gantryLights.push(mat);
      disposables.push(mat);
      const lamp = new THREE.Mesh(lampGeo, mat);
      lamp.position.set(-1.9, 14.2, (b - 1) * 4.5);
      gantry.add(lamp);
    }
    group.add(gantry);
  }

  // 6. 3D Hairpin Chevron Signs (rally stages only)
  const nodes = track.nodes;
  const n = nodes.length;
  if (!track.isArena) {
    const signPostMat = new THREE.MeshStandardMaterial({ color: 0x262e3d, roughness: 0.5, metalness: 0.4 });
    const signYellowMat = new THREE.MeshStandardMaterial({
      color: 0xffd54f,
      emissive: 0x5c4400,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    });
    const signRedMat = new THREE.MeshStandardMaterial({
      color: 0xff4c3b,
      emissive: 0x5c1108,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    });
    disposables.push(signPostMat, signYellowMat, signRedMat);

    let lastSign = -24;
    for (let i = 0; i < n; i += 6) {
      const nd = nodes[i];
      if (nd.bridge) continue;
      if (Math.abs(nd.curvature) > 0.32 && i - lastSign >= 20) {
        const signSide = nd.curvature > 0 ? -1 : 1;
        const sx = nd.x + nd.nx * signSide * (nd.halfWidth + 9.5);
        const sz = nd.y + nd.ny * signSide * (nd.halfWidth + 9.5);
        const px = Math.round(sx);
        const py = Math.round(sz);
        if (px > 12 && px < WORLD_WIDTH - 12 && py > 12 && py < WORLD_HEIGHT - 12) {
          if (track.groundSurface[py * WORLD_WIDTH + px] === SurfaceType.Wall) {
            const sGroup = new THREE.Group();
            const signH = sampleTerrainHeight(track.def.biome, sx, sz);
            sGroup.position.set(sx, signH - 0.6, sz);
            sGroup.rotation.y = -Math.atan2(nd.ty, nd.tx);
            const pGeo = new THREE.BoxGeometry(0.9, 6.2, 0.9);
            const pMesh = new THREE.Mesh(pGeo, signPostMat);
            pMesh.position.y = 3.1;
            pMesh.castShadow = true;
            sGroup.add(pMesh);
            const bGeo = new THREE.BoxGeometry(8.2, 3.2, 1.0);
            const bMesh = new THREE.Mesh(bGeo, nd.curvature < 0 ? signYellowMat : signRedMat);
            bMesh.position.y = 6.2;
            bMesh.castShadow = true;
            sGroup.add(bMesh);
            group.add(sGroup);
            disposables.push(pGeo, bGeo);
            lastSign = i;
          }
        }
      }
    }
  }

  // 7. 3D Shadow-Casting Biome Scenery (Trees, Sakura Blossoms, Autumn Maples, Neon Pylons, Lava Rocks & Ice Spires!)
  const biome = track.def.biome;
  const trunkMat = new THREE.MeshStandardMaterial({
    color: biome === 'nordic' ? 0xd9d6ce : biome === 'midnight' ? 0x1e293b : 0x5c3c22,
    roughness: biome === 'midnight' ? 0.35 : 0.92,
    metalness: biome === 'midnight' ? 0.65 : 0,
  });
  const pineMat = new THREE.MeshStandardMaterial({
    color:
      biome === 'monte' || biome === 'aurora'
        ? 0x245e52
        : biome === 'forest' || biome === 'jungle'
          ? 0x166927
          : biome === 'sakura'
            ? 0xff9ec4
            : biome === 'mediterranean'
              ? 0x4b6e35
              : biome === 'glacier'
                ? 0x2b6e8a
                : 0x298537,
    roughness: 0.84,
    metalness: 0,
    flatShading: true,
  });
  const altFoliageMat1 = new THREE.MeshStandardMaterial({
    color:
      biome === 'sakura'
        ? 0xffc6de
        : biome === 'autumn'
          ? 0xd9381e
          : biome === 'aurora'
            ? 0x7efce0
            : biome === 'glacier'
              ? 0xa8e4ff
              : 0xe6f4ff,
    roughness: biome === 'glacier' || biome === 'aurora' ? 0.32 : 0.78,
    metalness: biome === 'glacier' ? 0.12 : 0.02,
    emissive: biome === 'aurora' ? 0x145244 : 0x000000,
    emissiveIntensity: biome === 'aurora' ? 0.45 : 0,
    flatShading: true,
  });
  const altFoliageMat2 = new THREE.MeshStandardMaterial({
    color: biome === 'autumn' ? 0xf97316 : biome === 'jungle' ? 0x229944 : 0xfacc15,
    roughness: 0.82,
    metalness: 0,
    flatShading: true,
  });
  const altFoliageMat3 = new THREE.MeshStandardMaterial({
    color: biome === 'autumn' ? 0xfacc15 : 0xffb347,
    roughness: 0.8,
    metalness: 0,
    flatShading: true,
  });
  const boulderMat = new THREE.MeshStandardMaterial({
    color:
      biome === 'sahara'
        ? 0xd49c54
        : biome === 'volcano'
          ? 0x2b252a
          : biome === 'mediterranean'
            ? 0xe8e4dc
            : biome === 'glacier'
              ? 0x9adfff
              : 0xb5693d,
    roughness: biome === 'glacier' ? 0.22 : 0.88,
    metalness: biome === 'glacier' ? 0.18 : 0.04,
    flatShading: true,
  });
  const glowAccentMat1 = new THREE.MeshStandardMaterial({
    color: biome === 'volcano' ? 0xff5511 : 0x22d3ee,
    emissive: biome === 'volcano' ? 0xff4500 : 0x22d3ee,
    emissiveIntensity: biome === 'volcano' ? 1.45 : 2.1,
    roughness: 0.2,
  });
  const glowAccentMat2 = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xf43f5e,
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });
  disposables.push(
    trunkMat,
    pineMat,
    altFoliageMat1,
    altFoliageMat2,
    altFoliageMat3,
    boulderMat,
    glowAccentMat1,
    glowAccentMat2,
  );

  const trunkGeo = new THREE.CylinderGeometry(1.3, 1.8, 5.5, 6);
  const cone1Geo = new THREE.ConeGeometry(6.5, 13, 6);
  const cone2Geo = new THREE.ConeGeometry(4.8, 9.5, 6);
  const rockGeo = new THREE.DodecahedronGeometry(6.2, 0);
  const pylonPoleGeo = new THREE.BoxGeometry(1.5, 16, 1.5);
  const pylonBarGeo = new THREE.BoxGeometry(4.5, 1.2, 1.4);
  disposables.push(trunkGeo, cone1Geo, cone2Geo, rockGeo, pylonPoleGeo, pylonBarGeo);

  for (let gy = 20; gy < WORLD_HEIGHT - 16; gy += 28) {
    for (let gx = 20; gx < WORLD_WIDTH - 16; gx += 28) {
      const jx = gx + (hash2(gx, gy, 301) - 0.5) * 14;
      const jz = gy + (hash2(gx, gy, 307) - 0.5) * 14;
      if (jx < 12 || jx >= WORLD_WIDTH - 12 || jz < 12 || jz >= WORLD_HEIGHT - 12) continue;

      let minRoadDist = 999;
      if (track.isArena && track.arenaBounds) {
        const ab = track.arenaBounds;
        const { sd } = arenaSignedDist(jx, jz, ab.minX, ab.maxX, ab.minY, ab.maxY, ab.cornerRadius);
        minRoadDist = sd > 14 ? 999 : 0;
      } else {
        for (let i = 0; i < n; i += 4) {
          const d = Math.hypot(jx - nodes[i].x, jz - nodes[i].y) - nodes[i].halfWidth;
          if (d < minRoadDist) minRoadDist = d;
        }
      }

      if (minRoadDist > 18 && hash2(gx, gy, 313) > 0.38) {
        const sc = 0.85 + hash2(gx, gy, 317) * 0.65;
        const th = sampleTerrainHeight(biome, jx, jz);
        const variant = hash2(gx, gy, 331);

        if (biome === 'midnight') {
          // Sleek glowing cyberpunk / Tokyo Wangan neon streetlamps & light towers!
          const pylon = new THREE.Group();
          pylon.position.set(jx, th - 0.5, jz);
          pylon.scale.setScalar(sc);
          const pole = new THREE.Mesh(pylonPoleGeo, trunkMat);
          pole.position.y = 8;
          pole.castShadow = true;
          pylon.add(pole);
          const bar = new THREE.Mesh(pylonBarGeo, variant < 0.5 ? glowAccentMat1 : glowAccentMat2);
          bar.position.y = 15.5;
          pylon.add(bar);
          group.add(pylon);
        } else if (biome === 'canyon' || biome === 'sahara' || biome === 'volcano') {
          const isMagmaRock = biome === 'volcano' && variant > 0.72;
          const rock = new THREE.Mesh(rockGeo, isMagmaRock ? glowAccentMat1 : boulderMat);
          rock.position.set(jx, th + 2.2 * sc, jz);
          rock.scale.set(sc * 1.15, sc * (biome === 'volcano' ? 1.25 : 0.85), sc);
          rock.rotation.set(hash2(gx, gy, 11), hash2(gx, gy, 17), 0);
          rock.castShadow = true;
          rock.receiveShadow = true;
          group.add(rock);
        } else if ((biome === 'glacier' || biome === 'mediterranean') && variant > 0.58) {
          // Dramatic glacial ice spires or sun-bleached Mediterranean limestone crags!
          const crag = new THREE.Mesh(biome === 'glacier' ? cone1Geo : rockGeo, boulderMat);
          crag.position.set(jx, th + (biome === 'glacier' ? 6.0 : 2.2) * sc, jz);
          crag.scale.set(sc * 1.0, sc * (biome === 'glacier' ? 1.45 : 0.9), sc);
          crag.castShadow = true;
          crag.receiveShadow = true;
          group.add(crag);
        } else {
          const tree = new THREE.Group();
          tree.position.set(jx, th - 0.9, jz);
          tree.scale.setScalar(sc);
          const tr = new THREE.Mesh(trunkGeo, trunkMat);
          tr.position.y = 2.7;
          tr.castShadow = true;
          tree.add(tr);

          let lowerMat = pineMat;
          let upperMat = pineMat;
          if (biome === 'monte' || biome === 'aurora' || biome === 'glacier') {
            upperMat = altFoliageMat1;
          } else if (biome === 'sakura') {
            lowerMat = pineMat;
            upperMat = altFoliageMat1;
          } else if (biome === 'autumn') {
            const pick = variant < 0.34 ? altFoliageMat1 : variant < 0.68 ? altFoliageMat2 : altFoliageMat3;
            lowerMat = pick;
            upperMat = variant < 0.5 ? altFoliageMat2 : altFoliageMat3;
          } else if (biome === 'jungle') {
            upperMat = altFoliageMat2;
          }

          const c1 = new THREE.Mesh(cone1Geo, lowerMat);
          c1.position.y = 10.2;
          c1.castShadow = true;
          c1.receiveShadow = true;
          tree.add(c1);
          const c2 = new THREE.Mesh(cone2Geo, upperMat);
          c2.position.y = 16.5;
          c2.castShadow = true;
          tree.add(c2);
          group.add(tree);
        }
      }
    }
  }

  // 8. 3D Shadow-Casting Spectators
  const spectatorMeshes: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
  const specBodyGeo = new THREE.BoxGeometry(2.0, 3.2, 2.0);
  const specHeadGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffd5b0, roughness: 0.7 });
  disposables.push(specBodyGeo, specHeadGeo, headMat);

  for (const sp of track.spectators) {
    const sMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(sp.color).getHex(), roughness: 0.7 });
    disposables.push(sMat);
    const body = new THREE.Mesh(specBodyGeo, sMat);
    const baseY = sampleTerrainHeight(track.def.biome, sp.x, sp.y) + 1.5;
    body.position.set(sp.x, baseY, sp.y);
    body.castShadow = true;
    const head = new THREE.Mesh(specHeadGeo, headMat);
    head.position.y = 2.3;
    head.castShadow = true;
    body.add(head);
    group.add(body);
    spectatorMeshes.push({ mesh: body, baseY, phase: sp.phase });
  }

  return {
    group,
    groundTexCanvas,
    groundTexCtx,
    groundTexture,
    gantryLights,
    spectatorMeshes,
    disposables,
  };
}

/** Build spinning metallic gold 3D Wrench pickup */
export function createWrenchMesh3D(): THREE.Group {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd13b,
    emissive: 0x6e4700,
    emissiveIntensity: 0.55,
    roughness: 0.16,
    metalness: 0.88,
  });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.4, 1.8), goldMat);
  bar.castShadow = true;
  g.add(bar);
  for (const sx of [-3.6, 3.6]) {
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 3.6), goldMat);
    jaw.position.x = sx;
    jaw.castShadow = true;
    g.add(jaw);
  }
  return g;
}

/** Build 3D Rescue Helicopter with spinning rotor & shadows */
export function createHelicopterMesh3D(): { root: THREE.Group; rotor: THREE.Group } {
  const root = new THREE.Group();
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xf2c94c, roughness: 0.3, metalness: 0.25 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xd93829, roughness: 0.3, metalness: 0.25 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x7cd4ff, roughness: 0.1, metalness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x222836, roughness: 0.5, metalness: 0.4 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(11, 5.5, 6), yellowMat);
  body.castShadow = true;
  root.add(body);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(11.2, 1.8, 6.2), redMat);
  root.add(stripe);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.2, 5.2), glassMat);
  canopy.position.set(4.5, 0.5, 0);
  root.add(canopy);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.8, 1.8), redMat);
  tail.position.set(-9.5, 0.8, 0);
  tail.castShadow = true;
  root.add(tail);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.5, 0.9), yellowMat);
  fin.position.set(-13.8, 2.2, 0);
  root.add(fin);

  const rotor = new THREE.Group();
  rotor.position.y = 3.8;
  const blade1 = new THREE.Mesh(new THREE.BoxGeometry(22, 0.35, 1.2), darkMat);
  const blade2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 22), darkMat);
  blade1.castShadow = true;
  blade2.castShadow = true;
  rotor.add(blade1, blade2);
  root.add(rotor);

  // Visible rescue tow winch cable hanging from belly down to the car!
  const cableMat = new THREE.MeshStandardMaterial({ color: 0xd0d8e4, roughness: 0.4, metalness: 0.7 });
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 12.5, 6), cableMat);
  cable.position.y = -7.2;
  root.add(cable);

  return { root, rotor };
}

/** Build 3D Swirling Dust Devil Tornado */
export function createTornadoMesh3D(): { root: THREE.Group; rings: THREE.Mesh[] } {
  const root = new THREE.Group();
  const rings: THREE.Mesh[] = [];
  const specs = [
    { y: 2, r: 3.5, col: 0x9e6b43 },
    { y: 6, r: 5.2, col: 0xba8456 },
    { y: 10.5, r: 7.2, col: 0xd6a476 },
    { y: 15.5, r: 9.5, col: 0xecc79e },
  ];
  for (const s of specs) {
    const mat = new THREE.MeshStandardMaterial({ color: s.col, roughness: 0.92, transparent: true, opacity: 0.86 });
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(s.r * 1.15, s.r * 0.8, 4.2, 8), mat);
    mesh.position.y = s.y;
    mesh.castShadow = true;
    root.add(mesh);
    rings.push(mesh);
  }
  return { root, rings };
}

/** Build crisp 3D Orange Rally Traffic Cone with reflective white band */
export function createConeMesh3D(): THREE.Group {
  const g = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e222b, roughness: 0.85 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.45, emissive: 0x3b0f00 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.25, emissive: 0x22262e });

  const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.55, 3.4), baseMat);
  base.position.y = 0.28;
  base.castShadow = true;
  g.add(base);

  const body = new THREE.Mesh(new THREE.ConeGeometry(1.35, 3.8, 6), orangeMat);
  body.position.y = 2.2;
  body.castShadow = true;
  g.add(body);

  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.96, 0.95, 6), stripeMat);
  band.position.y = 2.2;
  g.add(band);

  return g;
}

/** Build 3D Golden Straw Hay Bale with twine straps */
export function createHayBaleMesh3D(): THREE.Group {
  const g = new THREE.Group();
  const hayMat = new THREE.MeshStandardMaterial({ color: 0xe3b842, roughness: 0.94, flatShading: true });
  const twineMat = new THREE.MeshStandardMaterial({ color: 0x6b4420, roughness: 0.9 });

  const bale = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.8, 4.6), hayMat);
  bale.position.y = 1.9;
  bale.castShadow = true;
  bale.receiveShadow = true;
  g.add(bale);

  for (const sx of [-1.8, 1.8]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.92, 4.72), twineMat);
    strap.position.set(sx, 1.9, 0);
    g.add(strap);
  }
  return g;
}


/** Build Mario-Kart style floating translucent Mystery Power-Up Item Box with glowing core! */
export function createPowerUpBoxMesh3D(): {
  root: THREE.Group;
  outer: THREE.Mesh;
  core: THREE.Mesh;
  ring: THREE.Mesh;
} {
  const root = new THREE.Group();

  const outerMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.65,
    roughness: 0.15,
    metalness: 0.25,
    transparent: true,
    opacity: 0.78,
  });
  const outer = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.6, 5.6), outerMat);
  outer.castShadow = true;
  root.add(outer);

  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff59d });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(2.3, 0), coreMat);
  root.add(core);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.72 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.32, 8, 20), ringMat);
  ring.rotation.x = Math.PI * 0.5;
  root.add(ring);

  return { root, outer, core, ring };
}

/** Pooled per-car 3D active power-up visuals: Anti-Grav hover disc, Plasma Shield dome, Star aura, Cryo frost */
export function createCarPowerUpAura3D(): {
  root: THREE.Group;
  hoverRing: THREE.Mesh;
  hoverBeam: THREE.Mesh;
  shieldDome: THREE.Mesh;
  starShell: THREE.Mesh;
  iceShell: THREE.Mesh;
} {
  const root = new THREE.Group();

  // Glowing cyan anti-gravity repulsor ring + soft beam underneath the floating car
  const hoverRingMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.88,
  });
  const hoverRing = new THREE.Mesh(new THREE.TorusGeometry(5.8, 0.55, 8, 24), hoverRingMat);
  hoverRing.rotation.x = Math.PI * 0.5;
  hoverRing.position.y = -1.2;
  hoverRing.visible = false;
  root.add(hoverRing);

  const hoverBeamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
  });
  const hoverBeam = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 6.2, 10.5, 14, 1, true), hoverBeamMat);
  hoverBeam.position.y = -6.2;
  hoverBeam.visible = false;
  root.add(hoverBeam);

  // Translucent cyan plasma shield dome
  const shieldMat = new THREE.MeshStandardMaterial({
    color: 0x67e8f9,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.75,
    roughness: 0.1,
    metalness: 0.1,
    transparent: true,
    opacity: 0.34,
  });
  const shieldDome = new THREE.Mesh(new THREE.SphereGeometry(7.6, 16, 12), shieldMat);
  shieldDome.scale.set(1.22, 0.72, 0.85);
  shieldDome.position.y = 2.0;
  shieldDome.visible = false;
  root.add(shieldDome);

  // Rainbow Super Star shimmering shell
  const starMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.42,
    wireframe: true,
  });
  const starShell = new THREE.Mesh(new THREE.IcosahedronGeometry(7.5, 1), starMat);
  starShell.scale.set(1.25, 0.78, 0.86);
  starShell.position.y = 2.2;
  starShell.visible = false;
  root.add(starShell);

  // Cryo Freeze ice crystal block around frozen car
  const iceMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.5,
    roughness: 0.08,
    transparent: true,
    opacity: 0.48,
    flatShading: true,
  });
  const iceShell = new THREE.Mesh(new THREE.DodecahedronGeometry(6.8, 0), iceMat);
  iceShell.scale.set(1.3, 0.7, 0.88);
  iceShell.position.y = 2.0;
  iceShell.visible = false;
  root.add(iceShell);

  return { root, hoverRing, hoverBeam, shieldDome, starShell, iceShell };
}

/** Pooled 3D world power-up hazard/projectile bundle (switches child visibility by kind!) */
export function createPowerUpHazardMesh3D(): {
  root: THREE.Group;
  oilMesh: THREE.Mesh;
  mineGroup: THREE.Group;
  mineLight: THREE.Mesh;
  rocketGroup: THREE.Group;
  iceWaveMesh: THREE.Mesh;
  shockRing: THREE.Mesh;
} {
  const root = new THREE.Group();

  // 1. Glossy iridescent black Oil Slick
  const oilMat = new THREE.MeshStandardMaterial({
    color: 0x110e1c,
    emissive: 0x2e1065,
    emissiveIntensity: 0.45,
    roughness: 0.08,
    metalness: 0.75,
  });
  const oilMesh = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12.2, 0.35, 16), oilMat);
  oilMesh.position.y = 0.2;
  oilMesh.scale.set(1.15, 1, 0.88);
  oilMesh.visible = false;
  root.add(oilMesh);

  // 2. Armed Proximity Blast Mine with blinking red beacon
  const mineGroup = new THREE.Group();
  const mineBody = new THREE.Mesh(
    new THREE.CylinderGeometry(3.8, 4.6, 1.8, 10),
    new THREE.MeshStandardMaterial({ color: 0x1f2430, roughness: 0.5, metalness: 0.7 }),
  );
  mineBody.position.y = 0.9;
  mineBody.castShadow = true;
  mineGroup.add(mineBody);
  const mineLight = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xff3b30 }),
  );
  mineLight.position.y = 2.1;
  mineGroup.add(mineLight);
  const mineRing = new THREE.Mesh(
    new THREE.TorusGeometry(6.5, 0.22, 6, 20),
    new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.65 }),
  );
  mineRing.rotation.x = Math.PI * 0.5;
  mineRing.position.y = 0.25;
  mineGroup.add(mineRing);
  mineGroup.visible = false;
  root.add(mineGroup);

  // 3. Blazing Red Homing Rocket
  const rocketGroup = new THREE.Group();
  const rBody = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.5, 7.6, 10),
    new THREE.MeshStandardMaterial({ color: 0xff2d20, emissive: 0x800c00, roughness: 0.25, metalness: 0.4 }),
  );
  rBody.rotation.z = -Math.PI * 0.5;
  rBody.castShadow = true;
  rocketGroup.add(rBody);
  const rNose = new THREE.Mesh(
    new THREE.ConeGeometry(1.42, 3.2, 10),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 }),
  );
  rNose.rotation.z = -Math.PI * 0.5;
  rNose.position.x = 5.4;
  rocketGroup.add(rNose);
  const rFlame = new THREE.Mesh(
    new THREE.ConeGeometry(1.25, 3.8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
  );
  rFlame.rotation.z = Math.PI * 0.5;
  rFlame.position.x = -5.4;
  rocketGroup.add(rFlame);
  rocketGroup.visible = false;
  root.add(rocketGroup);

  // 4. Cryo Freeze Wave crystal chevron
  const iceWaveMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0284c7,
    emissiveIntensity: 0.85,
    roughness: 0.12,
    transparent: true,
    opacity: 0.84,
  });
  const iceWaveMesh = new THREE.Mesh(new THREE.OctahedronGeometry(4.8, 0), iceWaveMat);
  iceWaveMesh.scale.set(1.2, 0.55, 2.1);
  iceWaveMesh.visible = false;
  root.add(iceWaveMesh);

  // 5. Expanding Sonic Shockwave Ring
  const shockMat = new THREE.MeshBasicMaterial({
    color: 0xf472b6,
    transparent: true,
    opacity: 0.85,
  });
  const shockRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.12, 8, 32), shockMat);
  shockRing.rotation.x = Math.PI * 0.5;
  shockRing.visible = false;
  root.add(shockRing);

  return { root, oilMesh, mineGroup, mineLight, rocketGroup, iceWaveMesh, shockRing };
}

/**
 * Towering 3D Capture-the-Flag Beacon: glowing golden sky-beam, animated waving pennant,
 * and spinning ground capture rings so players spot the next flag instantly from anywhere!
 */
export function createFlagBeaconMesh3D(): {
  root: THREE.Group;
  flagPivot: THREE.Group;
  outerRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  beam: THREE.Mesh;
  orb: THREE.Mesh;
} {
  const root = new THREE.Group();

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 6.4, 210, 14, 1, true), beamMat);
  beam.position.y = 105;
  root.add(beam);

  const outerRingMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.85,
  });
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(17.2, 0.85, 8, 36), outerRingMat);
  outerRing.rotation.x = Math.PI * 0.5;
  outerRing.position.y = 0.8;
  root.add(outerRing);

  const innerRingMat = new THREE.MeshBasicMaterial({
    color: 0xff5252,
    transparent: true,
    opacity: 0.72,
  });
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(11.0, 0.55, 8, 28), innerRingMat);
  innerRing.rotation.x = Math.PI * 0.5;
  innerRing.position.y = 1.2;
  root.add(innerRing);

  const poleMat = new THREE.MeshStandardMaterial({
    color: 0xffe066,
    emissive: 0x7c5800,
    emissiveIntensity: 0.5,
    roughness: 0.25,
    metalness: 0.85,
  });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.8, 1.8, 12), poleMat);
  base.position.y = 0.9;
  root.add(base);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 34, 10), poleMat);
  pole.position.y = 17;
  pole.castShadow = true;
  root.add(pole);

  const orb = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.4, 0),
    new THREE.MeshBasicMaterial({ color: 0xfff3a3 }),
  );
  orb.position.y = 35.5;
  root.add(orb);

  const fCan = document.createElement('canvas');
  fCan.width = 64;
  fCan.height = 40;
  const fCtx = fCan.getContext('2d')!;
  fCtx.fillStyle = '#ff3b30';
  fCtx.fillRect(0, 0, 64, 40);
  fCtx.fillStyle = '#facc15';
  for (let y = 0; y < 40; y += 10) {
    for (let x = 0; x < 64; x += 10) {
      if (((x / 10 + y / 10) & 1) === 0) {
        fCtx.fillRect(x, y, 10, 10);
      }
    }
  }
  fCtx.fillStyle = '#ffffff';
  fCtx.fillRect(0, 0, 4, 40);
  const fTex = new THREE.CanvasTexture(fCan);
  fTex.magFilter = THREE.NearestFilter;
  fTex.colorSpace = THREE.SRGBColorSpace;

  const flagPivot = new THREE.Group();
  flagPivot.position.set(0, 27.5, 0);

  const clothMat = new THREE.MeshStandardMaterial({
    map: fTex,
    emissive: 0xff6b00,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    side: THREE.DoubleSide,
  });
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(15.5, 9.2, 0.6), clothMat);
  cloth.position.set(8.0, 0, 0);
  cloth.castShadow = true;
  flagPivot.add(cloth);
  root.add(flagPivot);

  return { root, flagPivot, outerRing, innerRing, beam, orb };
}

/**
 * Floating 3D golden directional chevron arrow hovering over a player's car pointing to the live Flag!
 */
export function createFlagArrowMesh3D(accentHex = 0xfacc15): THREE.Group {
  const root = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.1,
    roughness: 0.25,
    metalness: 0.35,
  });
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.9, 1.5), mat);
  shaft.position.x = -1.6;
  root.add(shaft);

  const head = new THREE.Mesh(new THREE.ConeGeometry(2.5, 4.4, 4), mat);
  head.rotation.z = -Math.PI * 0.5;
  head.rotation.x = Math.PI * 0.25;
  head.position.x = 2.4;
  root.add(head);

  return root;
}

/** Ticking 3D Roof Time Bomb for Bomb Tag mode! */
export function createBombMesh3D(): {
  root: THREE.Group;
  sphere: THREE.Mesh;
  spark: THREE.Mesh;
  ring: THREE.Mesh;
} {
  const root = new THREE.Group();
  const sphereMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    emissive: 0xff2d20,
    emissiveIntensity: 0.85,
    roughness: 0.35,
    metalness: 0.65,
  });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(4.4, 14, 12), sphereMat);
  sphere.castShadow = true;
  root.add(sphere);

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.8, 1.8, 8),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.3 }),
  );
  cap.position.y = 4.5;
  root.add(cap);

  const spark = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.1, 0),
    new THREE.MeshBasicMaterial({ color: 0xfef08a }),
  );
  spark.position.y = 6.8;
  root.add(spark);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(13.5, 0.7, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.8 }),
  );
  ring.rotation.x = Math.PI * 0.5;
  ring.position.y = -7.2;
  root.add(ring);

  return { root, sphere, spark, ring };
}

/** Towering glowing Crimson Plasma Storm Wall for Demolition Derby! */
export function createStormRingMesh3D(): {
  root: THREE.Group;
  wall: THREE.Mesh;
  groundRing: THREE.Mesh;
} {
  const root = new THREE.Group();
  const wallMat = new THREE.MeshBasicMaterial({
    color: 0xff4500,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 95, 48, 1, true), wallMat);
  wall.position.y = 46;
  root.add(wall);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xff6b2c,
    transparent: true,
    opacity: 0.88,
  });
  const groundRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 56), ringMat);
  groundRing.rotation.x = Math.PI * 0.5;
  groundRing.position.y = 1.6;
  root.add(groundRing);

  return { root, wall, groundRing };
}

/** Holographic Capture Dome for King of the Hill! */
export function createKothDomeMesh3D(): {
  root: THREE.Group;
  dome: THREE.Mesh;
  ring: THREE.Mesh;
  beam: THREE.Mesh;
} {
  const root = new THREE.Group();
  const domeMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 34, 36, 1, true), domeMat);
  dome.position.y = 17;
  root.add(dome);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.9,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 8, 44), ringMat);
  ring.rotation.x = Math.PI * 0.5;
  ring.position.y = 1.2;
  root.add(ring);

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 6.5, 190, 12, 1, true), beamMat);
  beam.position.y = 95;
  root.add(beam);

  return { root, dome, ring, beam };
}

/** Giant 3D Classic Pentagon Soccer Ball for Rally Soccer! */
export function createSoccerBallMesh3D(): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = '#111827';
  for (let y = 0; y < 64; y += 16) {
    for (let x = 0; x < 128; x += 24) {
      const ox = (y / 16) % 2 === 0 ? 0 : 12;
      ctx.beginPath();
      ctx.arc((x + ox) % 128, y + 8, 6.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.2;
  for (let x = 0; x < 128; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 64);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(15.5, 22, 16),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.08 }),
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Glowing 3D Ground Tactical Target Crosshair beneath the Armed Drone in Drone vs. Drivers! */
export function createDroneReticleMesh3D(): {
  root: THREE.Group;
  outer: THREE.Mesh;
  inner: THREE.Mesh;
} {
  const root = new THREE.Group();
  const outer = new THREE.Mesh(
    new THREE.TorusGeometry(24, 1.0, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85 }),
  );
  outer.rotation.x = Math.PI * 0.5;
  outer.position.y = 1.4;
  root.add(outer);

  const inner = new THREE.Mesh(
    new THREE.TorusGeometry(9, 0.8, 8, 20),
    new THREE.MeshBasicMaterial({ color: 0xff453a, transparent: true, opacity: 0.9 }),
  );
  inner.rotation.x = Math.PI * 0.5;
  inner.position.y = 1.6;
  root.add(inner);

  const laser = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 1.4, 90, 8, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22, depthWrite: false }),
  );
  laser.position.y = 45;
  root.add(laser);

  return { root, outer, inner };
}
