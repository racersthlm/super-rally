import * as THREE from 'three';
import { LiverySpec } from '../art/spriteAtlas';
import { arenaSignedDist } from '../tracks/trackBaker';
import { sampleTerrainHeight, sampleTerrainSlope } from '../tracks/terrainHeight';
import {
  BakedTrack,
  BiomeType,
  SurfaceType,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../types';
import {
  EnvPropPlacement,
  populateRealEnvProps,
} from './envModelLoader';
import {
  createHexShieldMaterial,
  createOilSlickMaterial,
  createRocketExhaustPlumeMaterial,
  createStarAuraMaterial,
  createTornadoVortexMaterial,
  getAnamorphicFlareTexture,
  getRadialGlowTexture,
} from './nfsVfx';
import {
  createBiomePropFactory,
  createCarLiveryTexture,
  createContactShadowTexture,
  createGroundDetailTextures,
  createMountainPanorama,
  createStudioOceanSkirt,
  createStudioSkyDome,
  enhanceGroundMaterialWithDetail,
} from './studioAssets';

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
        sunIntensity: 2.72,
        sunDir: [360, 54, 150],
        hemiSkyHex: 0xffdba3,
        hemiGroundHex: 0xa66a2e,
        skirtHex: 0xc9924b,
        mountainHex: 0xb57636,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.0,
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
        sunIntensity: 2.78,
        sunDir: [-310, 108, 165],
        hemiSkyHex: 0xa8e0ff,
        hemiGroundHex: 0x9c8e68,
        skirtHex: 0x1278a8,
        mountainHex: 0xc8c0ae,
        mountainSnowCap: false,
        headlights: false,
        exposure: 1.01,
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
        sunIntensity: 1.95,
        sunDir: [-280, 82, -165],
        hemiSkyHex: 0xb5dcfa,
        hemiGroundHex: 0x6b92b5,
        skirtHex: 0x9ec7e3,
        mountainHex: 0x5c89ad,
        mountainSnowCap: true,
        headlights: true,
        exposure: 1.05,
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
  brakeDiscMat: THREE.MeshStandardMaterial;
  exhaustMat: THREE.MeshStandardMaterial;
  engineGlowMat: THREE.MeshStandardMaterial;
  headlightBeam: THREE.Mesh;
  exhaustFlameL: THREE.Group;
  exhaustFlameR: THREE.Group;
  headlightFlareL: THREE.Sprite;
  headlightFlareR: THREE.Sprite;
  tailGlowL: THREE.Sprite;
  tailGlowR: THREE.Sprite;
  underglowMesh: THREE.Mesh;
  /** True once a real high-detail 3D Rally Car .glb has loaded into this rig */
  hasRealModel?: boolean;
  realModelHolder?: THREE.Group;
  realModelScale?: number;
  realSpinWheels?: THREE.Object3D[];
  realFrontSteerPivots?: THREE.Group[];
  realHoodPivot?: THREE.Object3D;
  realDoorLPivot?: THREE.Object3D;
  realDoorRPivot?: THREE.Object3D;
}

/** Build a studio-grade sculpted WRC / Group-B 3D rally car with automotive clearcoat paint,
 *  beveled aerodynamic cabin, visible 4-corner coilover suspension, hinged hood & doors,
 *  multi-spoke alloy wheels + brake calipers, quad rally pod lights & soft ground contact shadow! */
export function createRallyCarRig(liv: LiverySpec, isGhost = false, carNumber = '01'): RallyCarRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const bodyCol = isGhost ? 0x62efff : new THREE.Color(liv.hex).getHex();
  const stripeCol = isGhost ? 0xdffcff : new THREE.Color(liv.accentHex).getHex();

  const ghostOpts = isGhost ? { transparent: true, opacity: 0.42, depthWrite: false } : {};

  // Soft studio ground contact-shadow AO decal beneath the chassis!
  if (!isGhost) {
    const aoTex = createContactShadowTexture();
    const aoGeo = new THREE.PlaneGeometry(15.6, 9.6);
    aoGeo.rotateX(-Math.PI * 0.5);
    const aoMat = new THREE.MeshBasicMaterial({
      map: aoTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.8,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const aoMesh = new THREE.Mesh(aoGeo, aoMat);
    aoMesh.position.set(0, 0.12, 0);
    root.add(aoMesh);
  }

  // Need-for-Speed Underground neon underbody ground glow (pulses on Boost/Night/Star/RTX!)
  const underglowGeo = new THREE.PlaneGeometry(16.8, 10.6);
  underglowGeo.rotateX(-Math.PI * 0.5);
  const underglowMat = new THREE.MeshBasicMaterial({
    map: getRadialGlowTexture(),
    color: bodyCol,
    transparent: true,
    opacity: isGhost ? 0 : 0.22,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const underglowMesh = new THREE.Mesh(underglowGeo, underglowMat);
  underglowMesh.position.set(0, 0.18, 0);
  root.add(underglowMesh);

  // Automotive metallic clearcoat rally paint (catches sky, sun & reflections like a real WRC chassis!)
  const bodyMat = isGhost
    ? new THREE.MeshStandardMaterial({
      color: bodyCol,
      roughness: 0.2,
      metalness: 0.1,
      ...ghostOpts,
    })
    : new THREE.MeshPhysicalMaterial({
      color: bodyCol,
      roughness: 0.2,
      metalness: 0.42,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.45,
    });

  // Livery-printed automotive clearcoat material for hood & roof racing stripes + car number!
  const liveryTex = isGhost ? null : createCarLiveryTexture(liv.hex, liv.accentHex, carNumber);
  const liveryMat = isGhost
    ? bodyMat
    : new THREE.MeshPhysicalMaterial({
      map: liveryTex,
      roughness: 0.18,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.45,
    });

  const stripeMat = isGhost
    ? new THREE.MeshStandardMaterial({
      color: stripeCol,
      roughness: 0.28,
      metalness: 0.2,
      ...ghostOpts,
    })
    : new THREE.MeshPhysicalMaterial({
      color: stripeCol,
      roughness: 0.22,
      metalness: 0.24,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.35,
    });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x266d7a : 0x181c24,
    roughness: 0.42,
    metalness: 0.38,
    ...ghostOpts,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x266d7a : 0x161a22,
    roughness: 0.62,
    metalness: 0.32,
    ...ghostOpts,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x8beeff : 0xcbd5e1,
    roughness: 0.22,
    metalness: 0.88,
    ...ghostOpts,
  });
  const caliperMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    roughness: 0.32,
    metalness: 0.45,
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
  // Deep tinted mirror-like cockpit glass!
  const glassMat = isGhost
    ? new THREE.MeshStandardMaterial({
      color: 0x99f6ff,
      roughness: 0.08,
      metalness: 0.72,
      ...ghostOpts,
    })
    : new THREE.MeshPhysicalMaterial({
      color: 0x0f1f38,
      roughness: 0.05,
      metalness: 0.82,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.85,
    });
  const wheelMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x1f4954 : 0x171a20,
    roughness: 0.86,
    metalness: 0.06,
    ...ghostOpts,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x99f6ff : 0xf1f5f9,
    roughness: 0.18,
    metalness: 0.82,
    ...ghostOpts,
  });
  const leftHeadlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xffeb9c,
    emissiveIntensity: 2.3,
    roughness: 0.08,
    ...ghostOpts,
  });
  const rightHeadlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xffeb9c,
    emissiveIntensity: 2.3,
    roughness: 0.08,
    ...ghostOpts,
  });
  const brakeLightMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    emissive: 0xff241a,
    emissiveIntensity: 0.75,
    roughness: 0.15,
    ...ghostOpts,
  });
  const exhaustMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    emissive: 0x000000,
    emissiveIntensity: 0,
    roughness: 0.25,
    metalness: 0.92,
    ...ghostOpts,
  });
  const engineGlowMat = new THREE.MeshStandardMaterial({
    color: 0xc23424,
    emissive: 0x000000,
    emissiveIntensity: 0,
    roughness: 0.35,
    metalness: 0.65,
    ...ghostOpts,
  });
  const brakeDiscMat = new THREE.MeshStandardMaterial({
    color: isGhost ? 0x8beeff : 0xcbd5e1,
    emissive: 0xff3b0a,
    emissiveIntensity: 0.0,
    roughness: 0.24,
    metalness: 0.9,
    ...ghostOpts,
  });

  const addPart = (mesh: THREE.Mesh, parent: THREE.Object3D = body): void => {
    if (!isGhost) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    parent.add(mesh);
  };

  // --- 1. SCULPTED WIDE-BODY WRC CHASSIS & AERODYNAMIC FASTBACK CABIN ---
  const floorpan = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.82, 4.6), carbonMat);
  floorpan.position.set(0, 1.52, 0);
  addPart(floorpan);

  const midCore = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.55, 5.8), darkMat);
  midCore.position.set(-0.45, 2.3, 0);
  addPart(midCore);

  // Sculpted widebody aero side sills & flared curved WRC fender arches
  const archShape = new THREE.Shape();
  archShape.moveTo(-2.0, 0);
  archShape.quadraticCurveTo(-1.85, 1.25, 0, 1.38);
  archShape.quadraticCurveTo(1.85, 1.25, 2.0, 0);
  archShape.lineTo(1.55, 0);
  archShape.quadraticCurveTo(1.35, 0.85, 0, 0.96);
  archShape.quadraticCurveTo(-1.35, 0.85, -1.55, 0);
  archShape.closePath();
  const archGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 1.05,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 2,
  });
  archGeo.center();

  for (const sz of [-3.35, 3.35]) {
    const sill = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.52, 0.92), carbonMat);
    sill.position.set(-0.25, 1.48, sz * 0.94);
    addPart(sill);

    const archF = new THREE.Mesh(archGeo, bodyMat);
    archF.position.set(3.7, 2.42, sz);
    addPart(archF);

    const archR = new THREE.Mesh(archGeo, bodyMat);
    archR.position.set(-3.7, 2.42, sz);
    addPart(archR);
  }

  // Sculpted beveled aerodynamic rally greenhouse / roofline (replaces sharp box cabin!)
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-3.9, 0.0);
  cabinShape.lineTo(-2.6, 1.95);
  cabinShape.quadraticCurveTo(-0.5, 2.18, 1.35, 1.92);
  cabinShape.lineTo(2.95, 0.0);
  cabinShape.closePath();
  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 4.9,
    bevelEnabled: true,
    bevelThickness: 0.34,
    bevelSize: 0.26,
    bevelSegments: 3,
  });
  cabinGeo.translate(0, 0, -2.45);
  const cabin = new THREE.Mesh(cabinGeo, bodyMat);
  cabin.position.set(-0.4, 3.05, 0);
  addPart(cabin);

  // Crisp livery roof top panel + sculpted rally roof air scoop
  const roofLivery = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.12, 4.4), liveryMat);
  roofLivery.position.set(-0.95, 5.26, 0);
  addPart(roofLivery);

  const roofScoop = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.48, 1.35), stripeMat);
  roofScoop.position.set(0.0, 5.42, 0);
  addPart(roofScoop);
  const scoopIntake = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 1.05), darkMat);
  scoopIntake.position.set(0.88, 5.42, 0);
  addPart(scoopIntake);

  // Roll-cage bars visible inside greenhouse
  for (const rz of [-2.25, 2.25]) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.1, 6), stripeMat);
    pillar.position.set(-0.6, 3.85, rz);
    addPart(pillar);
  }

  // Sleek flush raked windshield, rear fastback glass & recessed side windows
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 4.65), glassMat);
  windshield.position.set(1.78, 4.18, 0);
  windshield.rotation.z = -0.82;
  addPart(windshield);

  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.22, 4.55), glassMat);
  rearGlass.position.set(-3.65, 4.18, 0);
  rearGlass.rotation.z = 0.88;
  addPart(rearGlass);

  const sideWinShape = new THREE.Shape();
  sideWinShape.moveTo(-2.7, 0);
  sideWinShape.lineTo(-1.85, 1.25);
  sideWinShape.lineTo(1.1, 1.25);
  sideWinShape.lineTo(2.15, 0);
  sideWinShape.closePath();
  const sideWinGeo = new THREE.ExtrudeGeometry(sideWinShape, { depth: 5.56, bevelEnabled: false });
  sideWinGeo.translate(0, 0, -2.78);
  const sideWin = new THREE.Mesh(sideWinGeo, glassMat);
  sideWin.position.set(-0.55, 3.45, 0);
  addPart(sideWin);

  // --- 2. FRONT NOSE CRUMPLE GROUP + EXPOSED 3D ENGINE BAY + QUAD RALLY PODS ---
  const frontNoseGroup = new THREE.Group();
  frontNoseGroup.position.set(3.9, 2.3, 0);
  body.add(frontNoseGroup);

  for (const sz of [-2.68, 2.68]) {
    const fender = new THREE.Mesh(new THREE.BoxGeometry(3.85, 1.38, 1.28), bodyMat);
    fender.position.set(0.1, 0.08, sz);
    addPart(fender, frontNoseGroup);
  }
  // Recessed dark honeycomb front radiator grille
  const frontBulkhead = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.22, 4.5), carbonMat);
  frontBulkhead.position.set(1.82, -0.02, 0);
  addPart(frontBulkhead, frontNoseGroup);

  // Detailed 3D Rally Engine Block + Twin Valve Covers + Chrome Turbo Snail
  const engineBlock = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.15, 2.5), steelMat);
  engineBlock.position.set(0.0, 0.05, 0);
  addPart(engineBlock, frontNoseGroup);
  for (const vz of [-0.72, 0.72]) {
    const valveCover = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.35, 0.65), engineGlowMat);
    valveCover.position.set(0.0, 0.72, vz);
    addPart(valveCover, frontNoseGroup);
  }
  const turboSnail = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.7, 10), steelMat);
  turboSnail.rotation.x = Math.PI * 0.5;
  turboSnail.position.set(1.1, 0.45, 0.65);
  addPart(turboSnail, frontNoseGroup);

  // Sleek LED headlights + authentic cylindrical Group-B Rally Light Pods!
  const lightGeo = new THREE.BoxGeometry(0.42, 0.62, 1.35);
  const podBezelGeo = new THREE.CylinderGeometry(0.48, 0.42, 0.55, 12);
  podBezelGeo.rotateZ(Math.PI * 0.5);
  const podLensGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.16, 12);
  podLensGeo.rotateZ(Math.PI * 0.5);

  const hlLeft = new THREE.Mesh(lightGeo, leftHeadlightMat);
  hlLeft.position.set(2.14, 0.16, -2.08);
  frontNoseGroup.add(hlLeft);
  for (const pz of [-1.05, -0.36]) {
    const bez = new THREE.Mesh(podBezelGeo, carbonMat);
    bez.position.set(2.26, 0.06, pz);
    frontNoseGroup.add(bez);
    const lens = new THREE.Mesh(podLensGeo, leftHeadlightMat);
    lens.position.set(2.5, 0.06, pz);
    frontNoseGroup.add(lens);
  }

  const hlRight = new THREE.Mesh(lightGeo, rightHeadlightMat);
  hlRight.position.set(2.14, 0.16, 2.08);
  frontNoseGroup.add(hlRight);
  for (const pz of [0.36, 1.05]) {
    const bez = new THREE.Mesh(podBezelGeo, carbonMat);
    bez.position.set(2.26, 0.06, pz);
    frontNoseGroup.add(bez);
    const lens = new THREE.Mesh(podLensGeo, rightHeadlightMat);
    lens.position.set(2.5, 0.06, pz);
    frontNoseGroup.add(lens);
  }

  // NFS horizontal anamorphic headlight lens-flare sprites!
  const anamorphicTex = getAnamorphicFlareTexture();
  const hlFlareMatL = new THREE.SpriteMaterial({
    map: anamorphicTex,
    color: 0xfff4cc,
    transparent: true,
    opacity: isGhost ? 0 : 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const headlightFlareL = new THREE.Sprite(hlFlareMatL);
  headlightFlareL.position.set(2.45, 0.16, -2.08);
  headlightFlareL.scale.set(6.5, 2.2, 1);
  frontNoseGroup.add(headlightFlareL);

  const hlFlareMatR = hlFlareMatL.clone();
  const headlightFlareR = new THREE.Sprite(hlFlareMatR);
  headlightFlareR.position.set(2.45, 0.16, 2.08);
  headlightFlareR.scale.set(6.5, 2.2, 1);
  frontNoseGroup.add(headlightFlareR);

  // Exposed gleaming aluminum turbo intercooler behind bumper grille!
  const intercooler = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.85, 3.6), steelMat);
  intercooler.position.set(2.15, -0.45, 0);
  frontNoseGroup.add(intercooler);

  // --- 3. HINGED SLOPED LIVERY HOOD (BONNET) ---
  const hoodPivot = new THREE.Group();
  hoodPivot.position.set(1.9, 3.16, 0);
  body.add(hoodPivot);

  const hoodPanel = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.28, 4.95), liveryMat);
  hoodPanel.position.set(2.08, -0.04, 0);
  hoodPanel.rotation.z = -0.055; // aggressive downward nose slope!
  addPart(hoodPanel, hoodPivot);

  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 1.65), carbonMat);
  hoodVent.position.set(2.0, 0.16, 0);
  hoodVent.rotation.z = -0.055;
  addPart(hoodVent, hoodPivot);

  // --- 4. DETACHABLE FRONT AERO BUMPER, SPLITTER & ALUMINUM SKID PLATE ---
  const frontBumperGroup = new THREE.Group();
  frontBumperGroup.position.set(6.1, 1.5, 0);
  body.add(frontBumperGroup);

  const fBumperMain = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.1, 6.85), bodyMat);
  addPart(fBumperMain, frontBumperGroup);
  const fSplitter = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 7.15), carbonMat);
  fSplitter.position.set(0.28, -0.52, 0);
  addPart(fSplitter, frontBumperGroup);
  const fSkid = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 4.1), steelMat);
  fSkid.position.set(0.45, -0.35, 0);
  addPart(fSkid, frontBumperGroup);
  const fLip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 6.55), stripeMat);
  fLip.position.set(0.52, 0.34, 0);
  addPart(fLip, frontBumperGroup);
  // Aggressive carbon aero dive-plane canards on both front corners!
  for (const cz of [-3.42, 3.42]) {
    const canard = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 0.65), carbonMat);
    canard.position.set(0.15, -0.18, cz);
    canard.rotation.z = 0.22;
    addPart(canard, frontBumperGroup);
  }

  // --- 5. REAR TAIL CRUMPLE GROUP + FULL-WIDTH LED TAIL LIGHTS + TWIN TITANIUM EXHAUST ---
  const rearTailGroup = new THREE.Group();
  rearTailGroup.position.set(-4.35, 2.35, 0);
  body.add(rearTailGroup);

  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(3.45, 1.48, 6.6), bodyMat);
  addPart(rearDeck, rearTailGroup);
  const rearStripe = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.22, 1.9), stripeMat);
  rearStripe.position.set(0, 0.8, 0);
  addPart(rearStripe, rearTailGroup);

  // Smoked rear garnish strip + glowing twin LED brake lamps
  const rearGarnish = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.72, 6.2), carbonMat);
  rearGarnish.position.set(-1.68, 0.16, 0);
  rearTailGroup.add(rearGarnish);
  for (const lz of [-2.15, 2.15]) {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 1.55), brakeLightMat);
    tl.position.set(-1.76, 0.18, lz);
    rearTailGroup.add(tl);
  }

  const pipeGeo = new THREE.CylinderGeometry(0.32, 0.38, 1.25, 10);
  pipeGeo.rotateZ(Math.PI * 0.5);
  for (const ez of [-1.45, 1.45]) {
    const pipe = new THREE.Mesh(pipeGeo, exhaustMat);
    pipe.position.set(-1.88, -0.58, ez);
    rearTailGroup.add(pipe);
  }

  // Blazing NFS crimson tail-light anamorphic glare sprites!
  const tailGlowMat = new THREE.SpriteMaterial({
    map: getAnamorphicFlareTexture(),
    color: 0xff2218,
    transparent: true,
    opacity: isGhost ? 0 : 0.62,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const tailGlowL = new THREE.Sprite(tailGlowMat);
  tailGlowL.position.set(-2.05, 0.18, -2.15);
  tailGlowL.scale.set(5.4, 2.0, 1);
  rearTailGroup.add(tailGlowL);
  const tailGlowR = new THREE.Sprite(tailGlowMat);
  tailGlowR.position.set(-2.05, 0.18, 2.15);
  tailGlowR.scale.set(5.4, 2.0, 1);
  rearTailGroup.add(tailGlowR);

  // Twin Crisp Miniature Rocket Flames shooting cleanly straight out of the two dark oval exhausts (ZERO round glow bubbles!)
  const buildExhaustFlame = (ez: number): THREE.Group => {
    const fg = new THREE.Group();
    fg.position.set(-2.45, -0.58, ez);

    // Sleek pointed outer rocket flame jet (blue-white throat -> gold -> sharp orange-red tip)
    const outerLen = 3.2;
    const outerGeo = new THREE.CylinderGeometry(0.01, 0.27, outerLen, 14, 6, true);
    outerGeo.rotateZ(Math.PI * 0.5);
    outerGeo.scale(1.0, 0.66, 1.15); // Oval mouth matching the twin oval exhaust tips!
    outerGeo.translate(-outerLen * 0.5, 0, 0);
    const outerMat = createRocketExhaustPlumeMaterial(false);
    const outerCone = new THREE.Mesh(outerGeo, outerMat);
    outerCone.name = 'outer';
    fg.add(outerCone);

    // Razor-sharp white-hot supersonic inner jet needle
    const innerLen = 2.05;
    const innerGeo = new THREE.CylinderGeometry(0.006, 0.14, innerLen, 10, 4, true);
    innerGeo.rotateZ(Math.PI * 0.5);
    innerGeo.scale(1.0, 0.66, 1.15);
    innerGeo.translate(-innerLen * 0.5, 0, 0);
    const innerMat = createRocketExhaustPlumeMaterial(true);
    const innerCone = new THREE.Mesh(innerGeo, innerMat);
    innerCone.name = 'inner';
    fg.add(innerCone);

    fg.visible = false;
    rearTailGroup.add(fg);
    return fg;
  };
  const exhaustFlameL = buildExhaustFlame(-1.45);
  const exhaustFlameR = buildExhaustFlame(1.45);

  // --- 6. DETACHABLE REAR DIFFUSER BUMPER & RALLY MUDFLAPS ---
  const rearBumperGroup = new THREE.Group();
  rearBumperGroup.position.set(-6.18, 1.45, 0);
  body.add(rearBumperGroup);

  const rBumperMain = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.05, 6.75), carbonMat);
  addPart(rBumperMain, rearBumperGroup);
  for (const dz of [-1.9, -0.65, 0.65, 1.9]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.58, 0.16), darkMat);
    fin.position.set(-0.28, -0.35, dz);
    addPart(fin, rearBumperGroup);
  }
  const flapGeo = new THREE.BoxGeometry(0.22, 1.0, 1.45);
  for (const fz of [-2.8, 2.8]) {
    const flap = new THREE.Mesh(flapGeo, stripeMat);
    flap.position.set(-0.22, -0.45, fz);
    addPart(flap, rearBumperGroup);
  }

  // --- 7. DETACHABLE DUAL-PLANE CARBON WRC REAR WING ---
  const spoilerGroup = new THREE.Group();
  spoilerGroup.position.set(-5.65, 3.28, 0);
  body.add(spoilerGroup);

  const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.26, 6.95), carbonMat);
  wingBlade.position.set(-0.1, 1.12, 0);
  wingBlade.rotation.z = 0.16;
  addPart(wingBlade, spoilerGroup);

  const wingLower = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.18, 6.6), stripeMat);
  wingLower.position.set(0.12, 0.58, 0);
  wingLower.rotation.z = 0.08;
  addPart(wingLower, spoilerGroup);

  const wingEndGeo = new THREE.BoxGeometry(1.85, 1.15, 0.2);
  for (const ez of [-3.42, 3.42]) {
    const endPlate = new THREE.Mesh(wingEndGeo, bodyMat);
    endPlate.position.set(-0.08, 0.92, ez);
    addPart(endPlate, spoilerGroup);
  }

  const strutGeo = new THREE.BoxGeometry(0.62, 1.25, 0.28);
  for (const sz of [-2.15, 2.15]) {
    const strut = new THREE.Mesh(strutGeo, carbonMat);
    strut.position.set(0.05, 0.42, sz);
    addPart(strut, spoilerGroup);
  }

  // --- 8. HINGED SWINGING & DETACHABLE DOORS WITH RACING STRIPE & AERO MIRRORS ---
  const buildDoor = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(1.85, 2.42, side * 3.34);
    body.add(pivot);

    const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(4.45, 1.48, 0.36), bodyMat);
    doorPanel.position.set(-2.22, 0, 0);
    addPart(doorPanel, pivot);

    const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.34, 0.42), stripeMat);
    doorTrim.position.set(-2.22, -0.14, 0);
    addPart(doorTrim, pivot);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 0.12), carbonMat);
    handle.position.set(-3.1, 0.34, side * 0.22);
    addPart(handle, pivot);

    const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.55), carbonMat);
    mirrorArm.position.set(-0.45, 0.82, side * 0.25);
    addPart(mirrorArm, pivot);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.72), bodyMat);
    mirror.position.set(-0.48, 0.92, side * 0.56);
    addPart(mirror, pivot);

    return pivot;
  };
  const leftDoorPivot = buildDoor(-1);
  const rightDoorPivot = buildDoor(1);

  // Soft volumetric headlight cone (visible on night/rain/snow stages)
  const beamGeo = new THREE.ConeGeometry(8.2, 30, 12, 1, true);
  beamGeo.rotateZ(Math.PI * 0.5);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfff4bd,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const headlightBeam = new THREE.Mesh(beamGeo, beamMat);
  headlightBeam.position.set(21, 2.3, 0);
  headlightBeam.visible = false;
  body.add(headlightBeam);

  // --- 9. VISIBLE 4-CORNER INDEPENDENT COILOVER SUSPENSION + MULTI-SPOKE ALLOYS + BRAKE CALIPERS ---
  const wheelGeo = new THREE.CylinderGeometry(1.46, 1.46, 1.38, 18);
  wheelGeo.rotateX(Math.PI * 0.5);
  const rimBarrelGeo = new THREE.CylinderGeometry(0.95, 0.95, 1.42, 14);
  rimBarrelGeo.rotateX(Math.PI * 0.5);
  const discGeo = new THREE.CylinderGeometry(0.76, 0.76, 1.18, 12);
  discGeo.rotateX(Math.PI * 0.5);
  const spokeGeo = new THREE.BoxGeometry(1.72, 0.2, 1.46);
  const caliperGeo = new THREE.BoxGeometry(0.55, 0.72, 0.42);
  const springGeo = new THREE.CylinderGeometry(0.36, 0.36, 1.5, 8);
  const shockGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.85, 6);
  const wishboneGeo = new THREE.BoxGeometry(0.55, 0.24, 2.35);

  const wheelAssemblies: WheelAssembly3D[] = [];
  const wheels: THREE.Mesh[] = [];
  const frontWheelPivots: THREE.Group[] = [];
  const wheelPositions: Array<{ x: number; z: number; front: boolean }> = [
    { x: 3.7, z: -3.72, front: true },
    { x: 3.7, z: 3.72, front: true },
    { x: -3.7, z: -3.72, front: false },
    { x: -3.7, z: 3.72, front: false },
  ];

  for (const wp of wheelPositions) {
    const pivot = new THREE.Group();
    pivot.position.set(wp.x, 1.46, wp.z);
    const tire = new THREE.Mesh(wheelGeo, wheelMat);
    const rimBarrel = new THREE.Mesh(rimBarrelGeo, darkMat);
    const brakeDisc = new THREE.Mesh(discGeo, brakeDiscMat);
    tire.add(rimBarrel, brakeDisc);

    // 5-spoke bright rally alloy wheel star!
    for (let sp = 0; sp < 3; sp++) {
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      spoke.rotation.z = (sp * Math.PI) / 3;
      tire.add(spoke);
    }

    // Bright red Brembo brake caliper mounted non-spinning inside the hub!
    const sideSign = Math.sign(wp.z);
    const caliper = new THREE.Mesh(caliperGeo, caliperMat);
    caliper.position.set(-0.42, 0.22, sideSign * 0.25);
    pivot.add(caliper);

    if (!isGhost) {
      tire.castShadow = true;
      tire.receiveShadow = true;
    }
    pivot.add(tire);
    root.add(pivot);

    const spring = new THREE.Mesh(springGeo, coilMat);
    spring.position.set(wp.x, 2.25, wp.z - sideSign * 0.72);
    spring.rotation.x = sideSign * 0.22;
    root.add(spring);

    const strut = new THREE.Mesh(shockGeo, steelMat);
    strut.position.set(wp.x, 2.25, wp.z - sideSign * 0.72);
    strut.rotation.x = sideSign * 0.22;
    root.add(strut);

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

  // Hero real-world scale (1.0x) so rally cars feel substantial and properly proportioned against trees & roads!
  root.scale.setScalar(1.0);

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
    brakeDiscMat,
    exhaustMat,
    engineGlowMat,
    headlightBeam,
    exhaustFlameL,
    exhaustFlameR,
    headlightFlareL,
    headlightFlareR,
    tailGlowL,
    tailGlowR,
    underglowMesh,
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
  spectatorMeshes: Array<{ mesh: THREE.Object3D; baseY: number; phase: number }>;
  skyUniforms?: Record<string, THREE.IUniform>;
  oceanUniforms?: Record<string, THREE.IUniform>;
  groundUniforms?: { uTime: THREE.IUniform };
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
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = 8;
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

  // Authentic WRC Galvanized Steel Armco Guardrails (timber on Forest, stone on Highland/Santorini),
  // with crisp red/white motorsport chevron warnings ONLY on sharp apex curves (no toy candy-cane walls everywhere!)
  const [baseHexA, baseHexB] =
    track.def.biome === 'forest' || track.def.biome === 'jungle'
      ? [0x7d5836, 0x6b4a2c]
      : track.def.biome === 'highland' || track.def.biome === 'mediterranean'
        ? [0xb5b0a4, 0xa19c90]
        : track.def.biome === 'canyon' || track.def.biome === 'sahara'
          ? [0x9e7a5a, 0x8c694b]
          : [0xb4beca, 0xa2adb9];
  const colBaseA = new THREE.Color(baseHexA);
  const colBaseB = new THREE.Color(baseHexB);
  const colApexRed = new THREE.Color(0xc82c24);
  const colApexWhite = new THREE.Color(0xe6ebf2);

  const positions: number[] = [];
  const colors: number[] = [];

  for (const side of [-1, 1]) {
    interface RailStation {
      valid: boolean;
      ix: number;
      iz: number;
      ox: number;
      oz: number;
      yBot: number;
      yTop: number;
      isApex: boolean;
    }

    const stations: RailStation[] = [];
    for (let s = 0; s < count; s++) {
      const idx = (s * step) % n;
      const nd = nodes[idx];
      const brInfo = getBridgeElevation(track, idx);
      const onBridge = brInfo.onBridge;
      const innerOff = nd.halfWidth + (onBridge ? 0.5 : 1.4);
      const outerOff = innerOff + 1.35;

      const ix = nd.x + nd.nx * side * innerOff;
      const iz = nd.y + nd.ny * side * innerOff;
      const ox = nd.x + nd.nx * side * outerOff;
      const oz = nd.y + nd.ny * side * outerOff;

      let valid = !onBridge;
      if (valid) {
        const mx = Math.max(0, Math.min(WORLD_WIDTH - 1, Math.round((ix + ox) * 0.5)));
        const my = Math.max(0, Math.min(WORLD_HEIGHT - 1, Math.round((iz + oz) * 0.5)));
        if (track.groundSurface[my * WORLD_WIDTH + mx] !== SurfaceType.Wall) {
          valid = false;
        }
      }

      const railH = onBridge ? 2.4 : 1.75;
      const baseH = onBridge
        ? brInfo.height
        : sampleTerrainHeight(track.def.biome, (ix + ox) * 0.5, (iz + oz) * 0.5);
      // Only show motorsport red/white warning barrier paint on outer high-curvature hairpin corners!
      const isApex = !onBridge && Math.abs(nd.curvature) > 0.25 && Math.sign(nd.curvature) !== side;
      stations.push({
        valid,
        ix,
        iz,
        ox,
        oz,
        yBot: onBridge ? baseH - 0.5 : baseH - 0.8,
        yTop: baseH + railH,
        isApex,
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
      if (stepDx * nd.tx + stepDz * nd.ty < 0.5) {
        next.ix = cur.ix;
        next.iz = cur.iz;
        next.ox = cur.ox;
        next.oz = cur.oz;
      }
    }

    for (let s = 0; s < count; s++) {
      const a = stations[s];
      const b = stations[(s + 1) % count];
      if (!a.valid || !b.valid) continue;
      if (Math.hypot(b.ix - a.ix, b.iz - a.iz) < 0.05) continue;

      const col = a.isApex
        ? (s & 1) === 0
          ? colApexRed
          : colApexWhite
        : (s & 1) === 0
          ? colBaseA
          : colBaseB;
      const aInBot: [number, number, number] = [a.ix, a.yBot, a.iz];
      const aInTop: [number, number, number] = [a.ix, a.yTop, a.iz];
      const aOutBot: [number, number, number] = [a.ox, a.yBot, a.oz];
      const aOutTop: [number, number, number] = [a.ox, a.yTop, a.oz];

      const bInBot: [number, number, number] = [b.ix, b.yBot, b.iz];
      const bInTop: [number, number, number] = [b.ix, b.yTop, b.iz];
      const bOutBot: [number, number, number] = [b.ox, b.yBot, b.oz];
      const bOutTop: [number, number, number] = [b.ox, b.yTop, b.oz];

      if (side === 1) {
        pushQuad(positions, colors, aInTop, aOutTop, bOutTop, bInTop, col, 1.0);
        pushQuad(positions, colors, aInBot, aInTop, bInTop, bInBot, col, 0.86);
        pushQuad(positions, colors, bOutBot, bOutTop, aOutTop, aOutBot, col, 0.72);
      } else {
        pushQuad(positions, colors, aOutTop, aInTop, bInTop, bOutTop, col, 1.0);
        pushQuad(positions, colors, bInBot, bInTop, aInTop, aInBot, col, 0.86);
        pushQuad(positions, colors, aOutBot, aOutTop, bOutTop, bOutBot, col, 0.72);
      }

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

  const isMetalRail =
    track.def.biome !== 'forest' &&
    track.def.biome !== 'jungle' &&
    track.def.biome !== 'highland' &&
    track.def.biome !== 'mediterranean';

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: isMetalRail ? 0.34 : 0.78,
    metalness: isMetalRail ? 0.68 : 0.08,
    envMapIntensity: isMetalRail ? 1.45 : 0.9,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return { mesh, geo, mat };
}

/**
 * Build studio-grade 3D arched rally bridges & viaducts:
 * - Seamless hillside-matched ramp approaches (ZERO terrain clipping or floating edges!)
 * - Wooden Timber Truss Bridges (timber posts, dual rails, cross-trusses & stone abutments)
 * - Steel Arch Viaduct Bridges (concrete parapets, steel overhead arch ribs, hanger struts & flared concrete piers)
 */
function buildSeamlessBridges(track: BakedTrack, group: THREE.Group, disposables: Array<{ dispose: () => void }>): void {
  if (track.bridges.length === 0) return;

  const nodes = track.nodes;
  const n = nodes.length;
  const biome = track.def.biome;
  const isSnowBridge = biome === 'glacier' || biome === 'monte' || biome === 'aurora';
  const isNightBridge = biome === 'midnight' || biome === 'aurora';

  // Generate high-res 256x256 weathered timber plank / motorsport tarmac / icy stone bridge deck texture
  const makeDeckTex = (wood: boolean): THREE.CanvasTexture => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    if (wood) {
      ctx.fillStyle = '#4a301b';
      ctx.fillRect(0, 0, 256, 256);
      for (let py = 0; py < 256; py += 16) {
        const tone = ((py >> 4) % 3) * 8 - 8;
        ctx.fillStyle = `rgb(${118 + tone},${80 + Math.round(tone * 0.7)},${48 + Math.round(tone * 0.5)})`;
        ctx.fillRect(0, py + 1, 256, 14);
        for (let g = 0; g < 6; g++) {
          const gy = py + 2 + ((g * 3 + py) % 12);
          ctx.fillStyle = g % 2 === 0 ? 'rgba(38,22,10,0.20)' : 'rgba(196,154,104,0.12)';
          ctx.fillRect(0, gy, 256, 1);
        }
        // Galvanized deck bolts near shoulders
        ctx.fillStyle = '#25201c';
        ctx.fillRect(10, py + 6, 4, 4);
        ctx.fillRect(242, py + 6, 4, 4);
      }
      // Subtle weathered tire tracks
      for (const [x0, x1] of [[52, 108], [148, 204]]) {
        const tg = ctx.createLinearGradient(x0, 0, x1, 0);
        tg.addColorStop(0, 'rgba(26,18,10,0)');
        tg.addColorStop(0.5, 'rgba(26,18,10,0.24)');
        tg.addColorStop(1, 'rgba(26,18,10,0)');
        ctx.fillStyle = tg;
        ctx.fillRect(x0, 0, x1 - x0, 256);
      }
    } else if (isSnowBridge) {
      ctx.fillStyle = '#bccde0';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 2400; i++) {
        const rx = Math.floor(hash2(i, 1, 83) * 256);
        const ry = Math.floor(hash2(i, 2, 83) * 256);
        ctx.fillStyle = hash2(i, 3, 83) > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(95,125,155,0.14)';
        ctx.fillRect(rx, ry, 2, 2);
      }
      // Exposed dark stone/ice tire ruts
      for (const [x0, x1] of [[56, 104], [152, 200]]) {
        const tg = ctx.createLinearGradient(x0, 0, x1, 0);
        tg.addColorStop(0, 'rgba(84,116,148,0)');
        tg.addColorStop(0.5, 'rgba(84,116,148,0.34)');
        tg.addColorStop(1, 'rgba(84,116,148,0)');
        ctx.fillStyle = tg;
        ctx.fillRect(x0, 0, x1 - x0, 256);
      }
      // Stone curb edge bands
      ctx.fillStyle = '#7c8ea4';
      ctx.fillRect(0, 0, 12, 256);
      ctx.fillRect(244, 0, 12, 256);
    } else {
      ctx.fillStyle = '#2d323c';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 3200; i++) {
        const rx = Math.floor(hash2(i, 1, 77) * 256);
        const ry = Math.floor(hash2(i, 2, 77) * 256);
        ctx.fillStyle = hash2(i, 3, 77) > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.10)';
        ctx.fillRect(rx, ry, 2, 2);
      }
      // Crisp motorsport white edge lines & dashed center stripe
      ctx.fillStyle = '#d4dce8';
      ctx.fillRect(8, 0, 6, 256);
      ctx.fillRect(242, 0, 6, 256);
      ctx.fillStyle = '#dfd598';
      for (let y = 0; y < 256; y += 64) {
        ctx.fillRect(125, y + 6, 6, 36);
      }
      // Concrete expansion joint seams
      ctx.fillStyle = 'rgba(15,20,28,0.45)';
      ctx.fillRect(0, 0, 256, 3);
      ctx.fillRect(0, 128, 256, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.anisotropy = 8;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  // Shared helper to push a 3D beam between any two points (handles vertical & sloped beams cleanly!)
  const upAxis = new THREE.Vector3(0, 1, 0);
  const tmpDir = new THREE.Vector3();
  const addBeamBetween = (
    p0: THREE.Vector3,
    p1: THREE.Vector3,
    width: number,
    depth: number,
    mat: THREE.Material,
    castShadow = true,
  ): void => {
    tmpDir.subVectors(p1, p0);
    const len = tmpDir.length();
    if (len < 0.08) return;
    tmpDir.divideScalar(len);
    const geo = new THREE.BoxGeometry(width, len, depth);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.addVectors(p0, p1).multiplyScalar(0.5);
    if (Math.abs(tmpDir.y) < 0.999) {
      mesh.quaternion.setFromUnitVectors(upAxis, tmpDir);
    }
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    group.add(mesh);
    disposables.push(geo);
  };

  const concretePierMat = new THREE.MeshStandardMaterial({
    color: isSnowBridge ? 0x7b8b9e : 0x565e6b,
    roughness: 0.82,
    metalness: 0.08,
  });
  const timberPostMat = new THREE.MeshStandardMaterial({
    color: 0x5c3a1e,
    roughness: 0.86,
    metalness: 0.04,
  });
  const timberRailMat = new THREE.MeshStandardMaterial({
    color: 0x784e2a,
    roughness: 0.82,
    metalness: 0.05,
  });
  const steelArchMat = new THREE.MeshStandardMaterial({
    color: biome === 'midnight' ? 0x3a4a63 : isSnowBridge ? 0x8ea4ba : 0x3b4454,
    roughness: 0.30,
    metalness: 0.78,
    envMapIntensity: 1.35,
  });
  const steelCableMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.25,
    metalness: 0.85,
  });
  const nightLampMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: biome === 'midnight' ? 0x38bdf8 : 0xf59e0b,
    emissiveIntensity: isNightBridge ? 2.2 : 0.15,
    roughness: 0.2,
  });
  disposables.push(concretePierMat, timberPostMat, timberRailMat, steelArchMat, steelCableMat, nightLampMat);

  for (const br of track.bridges) {
    const start = br.startIdx - BRIDGE_RAMP_NODES;
    const end = br.endIdx + BRIDGE_RAMP_NODES;
    const totalSegs = Math.max(1, end - start);
    const isWood = br.style === 'wood';
    const deckTex = makeDeckTex(isWood);
    const deckMat = new THREE.MeshStandardMaterial({
      map: deckTex,
      roughness: isWood ? 0.84 : isSnowBridge ? 0.45 : 0.56,
      metalness: isWood ? 0.04 : 0.14,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: isWood ? 0x4f321a : isSnowBridge ? 0x6f8296 : 0x424b59,
      roughness: isWood ? 0.86 : 0.64,
      metalness: isWood ? 0.05 : 0.28,
    });
    const parapetMat = new THREE.MeshStandardMaterial({
      color: isWood ? 0x6a4324 : isSnowBridge ? 0x9ab0c4 : 0x687487,
      roughness: isWood ? 0.84 : 0.52,
      metalness: isWood ? 0.05 : 0.36,
    });
    disposables.push(deckTex, deckMat, sideMat, parapetMat);

    // Precompute every bridge cross-section with hillside-matched ramp entrances (ZERO clipping!)
    interface BridgeStation {
      u: number;
      rampBlend: number;
      lx: number;
      ly: number;
      lz: number;
      rx: number;
      ry: number;
      rz: number;
      cx: number;
      cy: number;
      cz: number;
      tx: number;
      tz: number;
      nx: number;
      nz: number;
      halfW: number;
    }

    const stations: BridgeStation[] = [];
    for (let i = start; i <= end; i++) {
      const idx = (i + n) % n;
      const nd = nodes[idx];
      const u = (i - start) / totalSegs;
      const smooth0 = Math.min(1, Math.max(0, u / 0.22));
      const smooth1 = Math.min(1, Math.max(0, (1 - u) / 0.22));
      const rampBlend =
        smooth0 * smooth0 * (3 - 2 * smooth0) * smooth1 * smooth1 * (3 - 2 * smooth1);

      const hCenter = getBridgeElevation(track, idx).height + 0.14;
      const w = nd.halfWidth + 1.2;
      const lx = nd.x - nd.nx * w;
      const lz = nd.y - nd.ny * w;
      const rx = nd.x + nd.nx * w;
      const rz = nd.y + nd.ny * w;
      const terrL = sampleTerrainHeight(biome, lx, lz) + 0.12;
      const terrR = sampleTerrainHeight(biome, rx, rz) + 0.12;
      const ly = terrL * (1 - rampBlend) + hCenter * rampBlend;
      const ry = terrR * (1 - rampBlend) + hCenter * rampBlend;
      stations.push({
        u,
        rampBlend,
        lx,
        ly,
        lz,
        rx,
        ry,
        rz,
        cx: nd.x,
        cy: (ly + ry) * 0.5,
        cz: nd.y,
        tx: nd.tx,
        tz: nd.ty,
        nx: nd.nx,
        nz: nd.ny,
        halfW: w,
      });
    }

    const topPos: number[] = [];
    const topUV: number[] = [];
    const sidePos: number[] = [];
    const thickness = isWood ? 2.2 : 2.6;
    let vCoord = 0;

    for (let k = 0; k < stations.length - 1; k++) {
      const s0 = stations[k];
      const s1 = stations[k + 1];
      const segLen = Math.hypot(s1.cx - s0.cx, s1.cz - s0.cz);
      const vNext = vCoord + segLen / 24;

      // Top deck quad
      topPos.push(
        s0.lx, s0.ly, s0.lz,
        s1.lx, s1.ly, s1.lz,
        s1.rx, s1.ry, s1.rz,
        s0.lx, s0.ly, s0.lz,
        s1.rx, s1.ry, s1.rz,
        s0.rx, s0.ry, s0.rz,
      );
      topUV.push(0, vCoord, 0, vNext, 1, vNext, 0, vCoord, 1, vNext, 1, vCoord);
      vCoord = vNext;

      // Thick structural girder beams & underside (tapers smoothly at ramp approaches!)
      const th0 = 0.65 + (thickness - 0.65) * s0.rampBlend;
      const th1 = 0.65 + (thickness - 0.65) * s1.rampBlend;
      const l0b: [number, number, number] = [s0.lx, s0.ly - th0, s0.lz];
      const r0b: [number, number, number] = [s0.rx, s0.ry - th0, s0.rz];
      const l1b: [number, number, number] = [s1.lx, s1.ly - th1, s1.lz];
      const r1b: [number, number, number] = [s1.rx, s1.ry - th1, s1.rz];

      // Underside
      sidePos.push(
        l0b[0], l0b[1], l0b[2], r0b[0], r0b[1], r0b[2], r1b[0], r1b[1], r1b[2],
        l0b[0], l0b[1], l0b[2], r1b[0], r1b[1], r1b[2], l1b[0], l1b[1], l1b[2],
      );
      // Left girder face
      sidePos.push(
        l0b[0], l0b[1], l0b[2], l1b[0], l1b[1], l1b[2], s1.lx, s1.ly, s1.lz,
        l0b[0], l0b[1], l0b[2], s1.lx, s1.ly, s1.lz, s0.lx, s0.ly, s0.lz,
      );
      // Right girder face
      sidePos.push(
        r1b[0], r1b[1], r1b[2], r0b[0], r0b[1], r0b[2], s0.rx, s0.ry, s0.rz,
        r1b[0], r1b[1], r1b[2], s0.rx, s0.ry, s0.rz, s1.rx, s1.ry, s1.rz,
      );

      // Continuous bridge guardrails / parapets on BOTH sides (every 2 stations for clean segments)
      if (k % 2 === 0 && k + 2 < stations.length) {
        const sA = stations[k];
        const sB = stations[Math.min(stations.length - 1, k + 2)];
        for (const side of [-1, 1]) {
          const ax = side < 0 ? sA.lx : sA.rx;
          const ay = side < 0 ? sA.ly : sA.ry;
          const az = side < 0 ? sA.lz : sA.rz;
          const bx = side < 0 ? sB.lx : sB.rx;
          const by = side < 0 ? sB.ly : sB.ry;
          const bz = side < 0 ? sB.lz : sB.rz;

          if (isWood) {
            // Dual horizontal rustic timber rails
            addBeamBetween(
              new THREE.Vector3(ax, ay + 2.4, az),
              new THREE.Vector3(bx, by + 2.4, bz),
              0.7,
              0.65,
              timberRailMat,
            );
            addBeamBetween(
              new THREE.Vector3(ax, ay + 1.15, az),
              new THREE.Vector3(bx, by + 1.15, bz),
              0.6,
              0.55,
              timberRailMat,
            );
          } else {
            // Concrete barrier parapet curb + top brushed-steel safety rail
            addBeamBetween(
              new THREE.Vector3(ax, ay + 1.1, az),
              new THREE.Vector3(bx, by + 1.1, bz),
              1.15,
              2.1,
              parapetMat,
            );
            addBeamBetween(
              new THREE.Vector3(ax, ay + 2.65, az),
              new THREE.Vector3(bx, by + 2.65, bz),
              0.42,
              0.42,
              steelArchMat,
            );
          }
        }
      }
    }

    // Bridge vertical posts, stone/concrete abutments, piers & architectural trusses!
    const postStep = 4;
    for (let k = 0; k < stations.length; k += postStep) {
      const s = stations[k];
      const isEntrance = k === 0 || k >= stations.length - postStep;
      for (const side of [-1, 1]) {
        const px = side < 0 ? s.lx : s.rx;
        const py = side < 0 ? s.ly : s.ry;
        const pz = side < 0 ? s.lz : s.rz;

        if (isEntrance) {
          // Solid concrete/stone bridge entrance abutment bollard anchoring the deck into the ground!
          const abGeo = new THREE.BoxGeometry(2.4, 3.8, 2.4);
          const ab = new THREE.Mesh(abGeo, isWood ? timberPostMat : concretePierMat);
          ab.position.set(px, py + 1.2, pz);
          ab.rotation.y = -Math.atan2(s.tz, s.tx);
          ab.castShadow = true;
          ab.receiveShadow = true;
          group.add(ab);
          disposables.push(abGeo);
        } else {
          // Regular timber or steel railing post
          const postH = isWood ? 3.2 : 2.95;
          const postGeo = new THREE.BoxGeometry(isWood ? 0.95 : 0.65, postH, isWood ? 0.95 : 0.65);
          const post = new THREE.Mesh(postGeo, isWood ? timberPostMat : steelArchMat);
          post.position.set(px, py + postH * 0.48, pz);
          post.castShadow = true;
          group.add(post);
          disposables.push(postGeo);

          // Glowing bridge edge reflector lamp on night/Tokyo/Aurora viaducts
          if (isNightBridge && !isWood && k % (postStep * 2) === 0) {
            const lampGeo = new THREE.BoxGeometry(0.55, 0.55, 0.9);
            const lamp = new THREE.Mesh(lampGeo, nightLampMat);
            lamp.position.set(px, py + 2.95, pz);
            group.add(lamp);
            disposables.push(lampGeo);
          }
        }
      }

      // Support piers under the elevated span (ONLY placed where ground underneath is Wall, NEVER blocking underpass road!)
      if (s.u >= 0.16 && s.u <= 0.84 && k % (postStep * 2) === 0) {
        for (const side of [-1, 1]) {
          const px = s.cx + s.nx * side * (s.halfW - 2.6);
          const pz = s.cz + s.nz * side * (s.halfW - 2.6);
          const gx = Math.max(0, Math.min(WORLD_WIDTH - 1, Math.round(px)));
          const gz = Math.max(0, Math.min(WORLD_HEIGHT - 1, Math.round(pz)));
          if (track.groundSurface[gz * WORLD_WIDTH + gx] !== SurfaceType.Wall) continue;

          const groundY = sampleTerrainHeight(biome, px, pz) - 2.2;
          const deckBot = (side < 0 ? s.ly : s.ry) - thickness;
          const pillH = deckBot - groundY;
          if (pillH < 2.5) continue;

          if (isWood) {
            const pGeo = new THREE.CylinderGeometry(1.15, 1.45, pillH, 8);
            const pill = new THREE.Mesh(pGeo, timberPostMat);
            pill.position.set(px, groundY + pillH * 0.5, pz);
            pill.castShadow = true;
            pill.receiveShadow = true;
            group.add(pill);
            disposables.push(pGeo);
          } else {
            // Tapered reinforced concrete pier + flared pier cap!
            const pGeo = new THREE.CylinderGeometry(1.6, 2.2, pillH, 10);
            const pill = new THREE.Mesh(pGeo, concretePierMat);
            pill.position.set(px, groundY + pillH * 0.5, pz);
            pill.castShadow = true;
            pill.receiveShadow = true;
            group.add(pill);
            const capGeo = new THREE.BoxGeometry(4.4, 1.3, 4.4);
            const cap = new THREE.Mesh(capGeo, concretePierMat);
            cap.position.set(px, deckBot - 0.65, pz);
            cap.rotation.y = -Math.atan2(s.tz, s.tx);
            cap.castShadow = true;
            group.add(cap);
            disposables.push(pGeo, capGeo);
          }
        }
      }
    }

    // Iconic Twin Side Arch / Truss Superstructure spanning the elevated middle section (u = 0.14 .. 0.86)!
    const archStartK = Math.max(1, Math.floor(stations.length * 0.14));
    const archEndK = Math.min(stations.length - 2, Math.floor(stations.length * 0.86));
    const archSpan = Math.max(1, archEndK - archStartK);
    const archPeakH = isWood ? 8.5 : 15.5;
    const archStep = 2;

    for (const side of [-1, 1]) {
      let prevArchPt: THREE.Vector3 | null = null;
      for (let k = archStartK; k <= archEndK; k += archStep) {
        const kk = Math.min(archEndK, k);
        const s = stations[kk];
        const au = (kk - archStartK) / archSpan;
        const archH = Math.sin(au * Math.PI) * archPeakH;
        const bx = side < 0 ? s.lx : s.rx;
        const by = side < 0 ? s.ly : s.ry;
        const bz = side < 0 ? s.lz : s.rz;
        const curArchPt = new THREE.Vector3(bx, by + 2.2 + archH, bz);

        if (prevArchPt) {
          addBeamBetween(
            prevArchPt,
            curArchPt,
            isWood ? 0.95 : 1.15,
            isWood ? 0.95 : 1.35,
            isWood ? timberPostMat : steelArchMat,
          );
        }
        // Vertical hanger cable / timber truss strut down to bridge deck
        if (archH > 1.8) {
          addBeamBetween(
            new THREE.Vector3(bx, by + 2.0, bz),
            curArchPt,
            isWood ? 0.65 : 0.34,
            isWood ? 0.65 : 0.34,
            isWood ? timberRailMat : steelCableMat,
            false,
          );
        }
        prevArchPt = curArchPt;
      }
    }

    // Overhead lateral steel/timber portal cross-braces linking left & right arches at high clearance (> 12 units above deck!)
    for (const frac of [0.35, 0.5, 0.65]) {
      const kk = Math.min(archEndK, Math.max(archStartK, Math.round(archStartK + archSpan * frac)));
      const s = stations[kk];
      const au = (kk - archStartK) / archSpan;
      const archH = Math.sin(au * Math.PI) * archPeakH;
      if (archH > 10.5) {
        addBeamBetween(
          new THREE.Vector3(s.lx, s.ly + 2.2 + archH, s.lz),
          new THREE.Vector3(s.rx, s.ry + 2.2 + archH, s.rz),
          0.95,
          0.95,
          steelArchMat,
        );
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

  // 1. High-clarity studio ground color texture + smooth anisotropic PBR Roughness/Metalness/Bump + Dual-Scale Micro-Detail!
  const groundTexCanvas = document.createElement('canvas');
  groundTexCanvas.width = WORLD_WIDTH;
  groundTexCanvas.height = WORLD_HEIGHT;
  const groundTexCtx = groundTexCanvas.getContext('2d')!;
  groundTexCtx.imageSmoothingEnabled = true;
  groundTexCtx.drawImage(track.groundCanvas3D ?? track.groundCanvas, 0, 0);

  const groundTexture = new THREE.CanvasTexture(groundTexCanvas);
  groundTexture.magFilter = THREE.LinearFilter;
  groundTexture.minFilter = THREE.LinearMipmapLinearFilter;
  groundTexture.anisotropy = 8;
  groundTexture.colorSpace = THREE.SRGBColorSpace;
  disposables.push(groundTexture);

  const { roughTex, metalTex, bumpTex } = bakeGroundPBRMaps(track);
  const { detailAlbedoTex, detailNormalTex } = createGroundDetailTextures();
  disposables.push(roughTex, metalTex, bumpTex, detailAlbedoTex, detailNormalTex);

  // High-resolution 3D Terrain Mesh (224x140 on steep mountain stages for smooth crests & switchbacks!)
  const isSteepMountain =
    track.def.biome === 'volcano' ||
    track.def.biome === 'glacier' ||
    track.def.biome === 'sakura' ||
    track.def.biome === 'alpine' ||
    track.def.biome === 'aurora' ||
    track.def.biome === 'monte' ||
    track.def.biome === 'highland';
  const groundGeo = new THREE.PlaneGeometry(
    WORLD_WIDTH,
    WORLD_HEIGHT,
    isSteepMountain ? 224 : 168,
    isSteepMountain ? 140 : 106,
  );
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

  // Bake Soft 3x3-Filtered Dual GPU Surface Splat Masks!
  // surfaceMaskTex: R=grass/offtrack, G=gravel/mud/ramp, B=tarmac, A=wetTarmac
  // hazardMaskTex:  R=water, G=mud, B=oil, A=snow/ice
  const maskW = WORLD_WIDTH >> 1;
  const maskH = WORLD_HEIGHT >> 1;
  const maskData = new Uint8Array(maskW * maskH * 4);
  const hazardData = new Uint8Array(maskW * maskH * 4);

  // 2-pass smooth box filter over groundSurface gives silky-smooth natural transitions (ZERO pixel fringes!)
  for (let my = 0; my < maskH; my++) {
    const sy = my * 2;
    for (let mx = 0; mx < maskW; mx++) {
      const sx = mx * 2;
      let sR = 0, sG = 0, sB = 0, sA = 0;
      let hR = 0, hG = 0, hB = 0, hA = 0;
      let count = 0;
      for (let oy = -2; oy <= 2; oy += 2) {
        const y = Math.max(0, Math.min(WORLD_HEIGHT - 1, sy + oy));
        const row = y * WORLD_WIDTH;
        for (let ox = -2; ox <= 2; ox += 2) {
          const x = Math.max(0, Math.min(WORLD_WIDTH - 1, sx + ox));
          const surf = track.groundSurface[row + x] as SurfaceType;
          count++;
          if (surf === SurfaceType.Water) {
            hR += 1;
            sG += 0.5;
          } else if (surf === SurfaceType.Oil) {
            hB += 1;
            sB += 1;
          } else if (surf === SurfaceType.Mud) {
            hG += 1;
            sG += 1;
          } else if (surf === SurfaceType.Snow) {
            hA += 1;
          } else if (surf === SurfaceType.WetTarmac) {
            sB += 1;
            sA += 1;
          } else if (surf === SurfaceType.Tarmac) {
            sB += 1;
          } else if (surf === SurfaceType.Gravel || surf === SurfaceType.Ramp) {
            sG += 1;
          } else {
            sR += 1;
          }
        }
      }
      const inv = 255 / count;
      const o = (my * maskW + mx) * 4;
      maskData[o] = Math.round(sR * inv);
      maskData[o + 1] = Math.round(sG * inv);
      maskData[o + 2] = Math.round(sB * inv);
      maskData[o + 3] = Math.round(sA * inv);

      hazardData[o] = Math.round(hR * inv);
      hazardData[o + 1] = Math.round(hG * inv);
      hazardData[o + 2] = Math.round(hB * inv);
      hazardData[o + 3] = Math.round(hA * inv);
    }
  }
  const surfaceMaskTex = new THREE.DataTexture(maskData, maskW, maskH, THREE.RGBAFormat);
  surfaceMaskTex.flipY = true;
  surfaceMaskTex.minFilter = THREE.LinearFilter;
  surfaceMaskTex.magFilter = THREE.LinearFilter;
  surfaceMaskTex.needsUpdate = true;

  const hazardMaskTex = new THREE.DataTexture(hazardData, maskW, maskH, THREE.RGBAFormat);
  hazardMaskTex.flipY = true;
  hazardMaskTex.minFilter = THREE.LinearFilter;
  hazardMaskTex.magFilter = THREE.LinearFilter;
  hazardMaskTex.needsUpdate = true;
  disposables.push(surfaceMaskTex, hazardMaskTex);

  const groundUniforms = { uTime: { value: 0 } };

  const groundMat = new THREE.MeshStandardMaterial({
    map: groundTexture,
    roughnessMap: roughTex,
    roughness: 1.0,
    metalnessMap: metalTex,
    metalness: 1.0,
    bumpMap: bumpTex,
    bumpScale: 0.45,
    envMapIntensity: 1.35,
  });
  enhanceGroundMaterialWithDetail(groundMat, detailAlbedoTex, detailNormalTex, surfaceMaskTex, groundUniforms, hazardMaskTex);
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.position.set(halfW, 0, halfH);
  groundMesh.castShadow = true;
  groundMesh.receiveShadow = true;
  group.add(groundMesh);
  disposables.push(groundGeo, groundMat);

  // 1b. Smooth Natural Road Potholes, Gravel Swells & Washboard Ripples (NO flat-shaded low-poly discs!)
  if (track.roadBumps.length > 0) {
    const holeMat = new THREE.MeshStandardMaterial({
      color: track.def.biome === 'highland' || track.def.biome === 'jungle' ? 0x162432 : 0x201a15,
      roughness: track.def.biome === 'highland' || track.def.biome === 'jungle' ? 0.12 : 0.88,
      metalness: track.def.biome === 'highland' || track.def.biome === 'jungle' ? 0.42 : 0.04,
    });
    const bumpMat = new THREE.MeshStandardMaterial({
      color:
        track.def.biome === 'monte' || track.def.biome === 'aurora' || track.def.biome === 'glacier'
          ? 0xd6e6f4
          : track.def.biome === 'canyon' || track.def.biome === 'sahara'
            ? 0xba7a4c
            : track.def.biome === 'volcano'
              ? 0x423a3e
              : 0x9b7e58,
      roughness: 0.92,
      metalness: 0.02,
    });
    const washMat = new THREE.MeshStandardMaterial({
      color: track.def.biome === 'monte' || track.def.biome === 'aurora' ? 0xc8dcee : 0xa0825a,
      roughness: 0.92,
      metalness: 0.02,
    });
    const moundGeo = new THREE.SphereGeometry(1.0, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const holeGeo = new THREE.CircleGeometry(1.0, 18);
    holeGeo.rotateX(-Math.PI * 0.5);
    const ribGeo = new THREE.CapsuleGeometry(0.28, 1.0, 4, 8);
    ribGeo.rotateX(Math.PI * 0.5);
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
        crater.scale.set(rb.radius * 0.85, 1, rb.radius * 0.65);
        crater.position.y = 0.06;
        crater.receiveShadow = true;
        holder.add(crater);
      } else if (rb.kind === 'bump') {
        const mound = new THREE.Mesh(moundGeo, bumpMat);
        const h = 0.24 + rb.severity * 0.22;
        mound.scale.set(rb.radius * 0.72, h, rb.radius * 0.88);
        mound.position.y = -0.04;
        mound.receiveShadow = true;
        holder.add(mound);
      } else {
        // Subtle rounded gravel washboard ripples
        const width = rb.radius * 1.15;
        for (let k = -2; k <= 2; k++) {
          const rib = new THREE.Mesh(ribGeo, washMat);
          rib.scale.set(0.95, 0.35 + rb.severity * 0.16, width * 0.72);
          rib.position.set(k * 4.8, 0.03, 0);
          rib.receiveShadow = true;
          holder.add(rib);
        }
      }
      group.add(holder);
    }
  }

  // Physical Atmospheric Scattering Sky Dome + Volumetric Drifting Clouds + Stars/Aurora!
  const skyDome = createStudioSkyDome(track.def.biome, atmo);
  group.add(skyDome.mesh);
  disposables.push({ dispose: skyDome.dispose });
  const skyUniforms = skyDome.uniforms;

  // Coastal biomes get a shimmering animated GLSL Ocean Plane + coastal cliff dropoff;
  // Inland biomes get a lush micro-detailed terrain skirt stitched cleanly to all 4 map edges!
  let oceanUniforms: Record<string, THREE.IUniform> | undefined;
  const isCoastalOcean =
    track.def.biome === 'mediterranean' ||
    track.def.biome === 'aurora' ||
    track.def.biome === 'glacier';

  if (isCoastalOcean) {
    const ocean = createStudioOceanSkirt(track.def.biome, atmo);
    group.add(ocean.mesh);
    disposables.push({ dispose: ocean.dispose });
    oceanUniforms = ocean.uniforms;

    // Sculpted coastal cliff skirt dropping cleanly from the playable island edge down into the sea!
    const cliffMat = new THREE.MeshStandardMaterial({
      color: track.def.biome === 'mediterranean' ? 0xc8bfa8 : 0x5c758a,
      roughness: 0.9,
      metalness: 0.04,
    });
    enhanceGroundMaterialWithDetail(cliffMat, detailAlbedoTex, detailNormalTex);
    disposables.push(cliffMat);

    const addCliffDrop = (x0: number, x1: number, z0: number, z1: number, segX: number, segZ: number, edge: 'N' | 'S' | 'W' | 'E'): void => {
      const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, segX, segZ);
      geo.rotateX(-Math.PI * 0.5);
      const cx = (x0 + x1) * 0.5;
      const cz = (z0 + z1) * 0.5;
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const wx = pos.getX(i) + cx;
        const wz = pos.getZ(i) + cz;
        let outFrac = 0;
        if (edge === 'N') outFrac = Math.max(0, -wz / 42);
        else if (edge === 'S') outFrac = Math.max(0, (wz - WORLD_HEIGHT) / 42);
        else if (edge === 'W') outFrac = Math.max(0, -wx / 42);
        else outFrac = Math.max(0, (wx - WORLD_WIDTH) / 42);
        const edgeH = sampleTerrainHeight(
          track.def.biome,
          Math.max(0, Math.min(WORLD_WIDTH, wx)),
          Math.max(0, Math.min(WORLD_HEIGHT, wz)),
        );
        const drop = Math.min(1, outFrac);
        const y = edgeH * (1 - drop * drop) - drop * 11.5;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, cliffMat);
      mesh.position.set(cx, 0, cz);
      mesh.receiveShadow = true;
      group.add(mesh);
      disposables.push(geo);
    };
    addCliffDrop(0, WORLD_WIDTH, -42, 0, 160, 6, 'N');
    addCliffDrop(0, WORLD_WIDTH, WORLD_HEIGHT, WORLD_HEIGHT + 42, 160, 6, 'S');
    addCliffDrop(-42, 0, 0, WORLD_HEIGHT, 6, 100, 'W');
    addCliffDrop(WORLD_WIDTH, WORLD_WIDTH + 42, 0, WORLD_HEIGHT, 6, 100, 'E');
  } else {
    const skirtMat = new THREE.MeshStandardMaterial({
      color: atmo.skirtHex,
      roughness: 0.92,
      metalness: 0.02,
    });
    enhanceGroundMaterialWithDetail(skirtMat, detailAlbedoTex, detailNormalTex);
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
    addSkirtPatch(0, WORLD_WIDTH, -skirtPad, 0, 160, 10);
    addSkirtPatch(0, WORLD_WIDTH, WORLD_HEIGHT, WORLD_HEIGHT + skirtPad, 160, 10);
    addSkirtPatch(-skirtPad, 0, 0, WORLD_HEIGHT, 10, 100);
    addSkirtPatch(WORLD_WIDTH, WORLD_WIDTH + skirtPad, 0, WORLD_HEIGHT, 10, 100);
    addSkirtPatch(-skirtPad, 0, -skirtPad, 0, 10, 10);
    addSkirtPatch(WORLD_WIDTH, WORLD_WIDTH + skirtPad, -skirtPad, 0, 10, 10);
    addSkirtPatch(-skirtPad, 0, WORLD_HEIGHT, WORLD_HEIGHT + skirtPad, 10, 10);
    addSkirtPatch(WORLD_WIDTH, WORLD_WIDTH + skirtPad, WORLD_HEIGHT, WORLD_HEIGHT + skirtPad, 10, 10);
  }

  // Sculpted 360-degree Multi-Layer Panoramic Mountain Massif (replaces basic 5-sided cones!)
  const mountains = createMountainPanorama(track.def.biome, atmo, disposables);
  group.add(mountains);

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

  // 4. Pro Textured Motorsport Steel & Asphalt Rally Jump Ramps (painted chevron deck + safety side rails!)
  const rampDeckCanvas = document.createElement('canvas');
  rampDeckCanvas.width = 256;
  rampDeckCanvas.height = 256;
  const rCtx = rampDeckCanvas.getContext('2d')!;
  rCtx.fillStyle = '#2d333d';
  rCtx.fillRect(0, 0, 256, 256);
  // Diamond-plate steel/asphalt micro texture
  for (let i = 0; i < 1600; i++) {
    const rx = Math.floor(hash2(i, 4, 91) * 256);
    const ry = Math.floor(hash2(i, 9, 91) * 256);
    rCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
    rCtx.fillRect(rx, ry, 2, 2);
  }
  // Crisp outer safety stripes
  rCtx.fillStyle = '#e2e8f0';
  rCtx.fillRect(0, 8, 256, 12);
  rCtx.fillRect(0, 236, 256, 12);
  // Bold high-contrast amber launch chevrons pointing forward (+U)
  rCtx.fillStyle = '#f59e0b';
  for (const cx of [52, 132, 206]) {
    rCtx.beginPath();
    rCtx.moveTo(cx - 26, 48);
    rCtx.lineTo(cx, 48);
    rCtx.lineTo(cx + 34, 128);
    rCtx.lineTo(cx, 208);
    rCtx.lineTo(cx - 26, 208);
    rCtx.lineTo(cx + 8, 128);
    rCtx.closePath();
    rCtx.fill();
  }
  // Red/white checkered launch lip edge
  for (let sy = 0; sy < 256; sy += 32) {
    rCtx.fillStyle = ((sy >> 5) & 1) === 0 ? '#dc2626' : '#f8fafc';
    rCtx.fillRect(240, sy, 16, 32);
  }
  const rampDeckTex = new THREE.CanvasTexture(rampDeckCanvas);
  rampDeckTex.colorSpace = THREE.SRGBColorSpace;
  rampDeckTex.anisotropy = 8;

  const rampDeckMat = new THREE.MeshStandardMaterial({ map: rampDeckTex, roughness: 0.62, metalness: 0.25 });
  const rampSideMat = new THREE.MeshStandardMaterial({ color: 0x333b48, roughness: 0.52, metalness: 0.58 });
  const rampRailMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.34, metalness: 0.78 });
  disposables.push(rampDeckTex, rampDeckMat, rampSideMat, rampRailMat);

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
    const wedge = new THREE.Mesh(wedgeGeo, rampSideMat);
    wedge.castShadow = true;
    wedge.receiveShadow = true;
    rampGroup.add(wedge);
    disposables.push(wedgeGeo);

    // Textured sloped launch surface plane sitting flush on top of the wedge
    const slopeLen = Math.hypot(rp.halfLen * 2, 5.2);
    const slopeAngle = Math.atan2(5.2, rp.halfLen * 2);
    const deckGeo = new THREE.PlaneGeometry(slopeLen, rp.halfWidth * 2);
    deckGeo.rotateX(-Math.PI * 0.5);
    const deckMesh = new THREE.Mesh(deckGeo, rampDeckMat);
    deckMesh.position.set(0, 2.66, 0);
    deckMesh.rotation.z = slopeAngle;
    deckMesh.receiveShadow = true;
    rampGroup.add(deckMesh);
    disposables.push(deckGeo);

    // Sleek galvanized steel side guard curbs along both ramp edges
    const railGeo = new THREE.BoxGeometry(slopeLen, 0.55, 0.55);
    for (const rz of [-rp.halfWidth + 0.25, rp.halfWidth - 0.25]) {
      const rail = new THREE.Mesh(railGeo, rampRailMat);
      rail.position.set(0, 2.88, rz);
      rail.rotation.z = slopeAngle;
      rail.castShadow = true;
      rampGroup.add(rail);
    }
    disposables.push(railGeo);

    group.add(rampGroup);
  }

  // 5. Authentic FIA WRC Steel Space-Frame Start/Finish Timing Arch + Hooded Circular LED Start Pods!
  const gantryLights: THREE.MeshStandardMaterial[] = [];
  if (track.isDragStrip) {
    buildDragStrip3D(track, group, gantryLights, disposables);
  } else if (!track.isArena) {
    const sn = track.startNode;
    const snH = sampleTerrainHeight(track.def.biome, sn.x, sn.y);
    const gantry = new THREE.Group();
    gantry.position.set(sn.x, snH - 0.5, sn.y);
    gantry.rotation.y = -Math.atan2(sn.ty, sn.tx);

    const trussSteelMat = new THREE.MeshStandardMaterial({ color: 0x2a3342, roughness: 0.34, metalness: 0.78 });
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x646e7d, roughness: 0.85, metalness: 0.08 });
    const visorMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.48, metalness: 0.52 });

    const bannerCanvas = document.createElement('canvas');
    bannerCanvas.width = 1024;
    bannerCanvas.height = 192;
    const bCtx = bannerCanvas.getContext('2d')!;
    // Sleek dark carbon FIA championship header
    const bgGrad = bCtx.createLinearGradient(0, 0, 0, 192);
    bgGrad.addColorStop(0, '#0b1220');
    bgGrad.addColorStop(0.5, '#131d31');
    bgGrad.addColorStop(1, '#090e1a');
    bCtx.fillStyle = bgGrad;
    bCtx.fillRect(0, 0, 1024, 192);
    // Motorsport crimson & amber top/bottom accent stripes
    bCtx.fillStyle = '#e11d48';
    bCtx.fillRect(0, 0, 1024, 18);
    bCtx.fillStyle = '#f59e0b';
    bCtx.fillRect(0, 174, 1024, 18);
    // Crisp checkered FIA racing wings on both sides
    for (let cx = 0; cx < 128; cx += 24) {
      for (let cy = 24; cy < 168; cy += 24) {
        if (((cx / 24 + cy / 24) | 0) % 2 === 0) {
          bCtx.fillStyle = '#f8fafc';
          bCtx.fillRect(cx + 12, cy, 24, 24);
          bCtx.fillRect(1024 - 140 + cx, cy, 24, 24);
        }
      }
    }
    // Crisp title typography
    bCtx.fillStyle = '#ffffff';
    bCtx.font = '800 78px "Barlow Condensed", "Arial Black", sans-serif';
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    bCtx.fillText('SUPER RALLY', 512, 84);
    bCtx.fillStyle = '#facc15';
    bCtx.font = '700 28px "Inter", system-ui, sans-serif';
    bCtx.fillText('WORLD CHAMPIONSHIP · OFFICIAL TIMING', 512, 142);

    const bannerTex = new THREE.CanvasTexture(bannerCanvas);
    bannerTex.colorSpace = THREE.SRGBColorSpace;
    bannerTex.anisotropy = 8;

    const bannerFaceMat = new THREE.MeshStandardMaterial({
      map: bannerTex,
      roughness: 0.32,
      metalness: 0.16,
      emissive: atmo.headlights ? 0x1e293b : 0x000000,
      emissiveMap: atmo.headlights ? bannerTex : null,
      emissiveIntensity: atmo.headlights ? 0.45 : 0,
    });
    const bannerFrameMat = new THREE.MeshStandardMaterial({ color: 0x17202e, roughness: 0.38, metalness: 0.72 });
    disposables.push(trussSteelMat, plinthMat, visorMat, bannerTex, bannerFaceMat, bannerFrameMat);

    const gHalfW = sn.halfWidth + 4.8;
    const colGeo = new THREE.CylinderGeometry(0.45, 0.55, 19.2, 8);
    const plinthGeo = new THREE.BoxGeometry(3.2, 2.2, 3.2);
    const diagGeo = new THREE.BoxGeometry(0.28, 3.8, 0.28);
    const cornerBraceGeo = new THREE.BoxGeometry(0.48, 6.2, 0.48);

    for (const pz of [-gHalfW, gHalfW]) {
      // Concrete foundation anchor plinth
      const plinth = new THREE.Mesh(plinthGeo, plinthMat);
      plinth.position.set(0, 0.8, pz);
      plinth.castShadow = true;
      plinth.receiveShadow = true;
      gantry.add(plinth);
      // Twin lattice steel columns per side
      for (const ox of [-0.95, 0.95]) {
        const col = new THREE.Mesh(colGeo, trussSteelMat);
        col.position.set(ox, 9.2, pz);
        col.castShadow = true;
        gantry.add(col);
      }
      // Diagonal truss cross-braces up each tower
      for (let tier = 0; tier < 4; tier++) {
        const d1 = new THREE.Mesh(diagGeo, trussSteelMat);
        d1.position.set(0, 3.6 + tier * 3.4, pz);
        d1.rotation.z = tier % 2 === 0 ? 0.56 : -0.56;
        gantry.add(d1);
      }
      // Upper inward diagonal truss knee brace
      const brace = new THREE.Mesh(cornerBraceGeo, trussSteelMat);
      brace.position.set(0, 13.4, pz - Math.sign(pz) * 2.4);
      brace.rotation.x = Math.sign(pz) * 0.74;
      gantry.add(brace);
    }

    // Main overhead timing board: crisp graphic ONLY on +X and -X faces (NEVER squished on top/caps!)
    const crossGeo = new THREE.BoxGeometry(2.2, 4.4, gHalfW * 2 + 2.8);
    const cross = new THREE.Mesh(crossGeo, [
      bannerFaceMat, // +X
      bannerFaceMat, // -X
      bannerFrameMat, // +Y top
      bannerFrameMat, // -Y bottom
      bannerFrameMat, // +Z end cap
      bannerFrameMat, // -Z end cap
    ]);
    cross.position.set(0, 15.8, 0);
    cross.castShadow = true;
    gantry.add(cross);

    // Top aluminum truss rail capping the arch
    const railGeo = new THREE.CylinderGeometry(0.26, 0.26, gHalfW * 2 + 3.4, 8);
    railGeo.rotateX(Math.PI * 0.5);
    const topRail = new THREE.Mesh(railGeo, trussSteelMat);
    topRail.position.set(0, 18.25, 0);
    gantry.add(topRail);
    disposables.push(colGeo, plinthGeo, diagGeo, cornerBraceGeo, crossGeo, railGeo);

    // 3 Circular Hooded FIA Start-Light Pods hanging neatly beneath the center timing arch!
    const podBoxGeo = new THREE.BoxGeometry(1.1, 2.2, 11.4);
    const podBox = new THREE.Mesh(podBoxGeo, visorMat);
    podBox.position.set(-0.9, 12.65, 0);
    podBox.castShadow = true;
    gantry.add(podBox);

    const hoodGeo = new THREE.CylinderGeometry(0.88, 0.92, 0.95, 16, 1, true);
    hoodGeo.rotateZ(Math.PI * 0.5);
    const lensGeo = new THREE.CylinderGeometry(0.76, 0.76, 0.3, 16);
    lensGeo.rotateZ(Math.PI * 0.5);
    disposables.push(podBoxGeo, hoodGeo, lensGeo);

    for (let b = 0; b < 3; b++) {
      const lz = (b - 1) * 3.4;
      const hood = new THREE.Mesh(hoodGeo, visorMat);
      hood.position.set(-1.7, 12.65, lz);
      gantry.add(hood);

      const mat = new THREE.MeshStandardMaterial({
        color: 0x1e2530,
        emissive: 0x000000,
        emissiveIntensity: 2.5,
        roughness: 0.16,
      });
      gantryLights.push(mat);
      disposables.push(mat);
      const lens = new THREE.Mesh(lensGeo, mat);
      lens.position.set(-1.42, 12.65, lz);
      gantry.add(lens);
    }
    group.add(gantry);
  }

  // 6. Crisp Canvas-Textured 3D WRC Directional Hairpin Chevron Boards (rally stages only)
  const nodes = track.nodes;
  const n = nodes.length;
  if (!track.isArena) {
    const makeChevronTex = (leftTurn: boolean): THREE.CanvasTexture => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 96;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = leftTurn ? '#facc15' : '#dc2626';
      ctx.fillRect(0, 0, 256, 96);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, 250, 90);
      ctx.fillStyle = leftTurn ? '#111827' : '#ffffff';
      const dir = leftTurn ? -1 : 1;
      for (let k = 0; k < 3; k++) {
        const cx = 54 + k * 74;
        ctx.beginPath();
        ctx.moveTo(cx - 18 * dir, 16);
        ctx.lineTo(cx + 12 * dir, 16);
        ctx.lineTo(cx + 32 * dir, 48);
        ctx.lineTo(cx + 12 * dir, 80);
        ctx.lineTo(cx - 18 * dir, 80);
        ctx.lineTo(cx + 2 * dir, 48);
        ctx.closePath();
        ctx.fill();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return tex;
    };

    const chevLeftTex = makeChevronTex(true);
    const chevRightTex = makeChevronTex(false);
    const signPostMat = new THREE.MeshStandardMaterial({ color: 0x7c8798, roughness: 0.36, metalness: 0.78 });
    const signBackMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.55, metalness: 0.45 });
    const signLeftMat = new THREE.MeshStandardMaterial({
      map: chevLeftTex,
      roughness: 0.32,
      metalness: 0.12,
      emissive: 0x3b2d00,
      emissiveIntensity: atmo.headlights ? 0.55 : 0.08,
    });
    const signRightMat = new THREE.MeshStandardMaterial({
      map: chevRightTex,
      roughness: 0.32,
      metalness: 0.12,
      emissive: 0x3b0904,
      emissiveIntensity: atmo.headlights ? 0.55 : 0.08,
    });
    const postGeo = new THREE.CylinderGeometry(0.24, 0.28, 5.2, 8);
    const boardGeo = new THREE.BoxGeometry(7.6, 2.75, 0.38);
    disposables.push(chevLeftTex, chevRightTex, signPostMat, signBackMat, signLeftMat, signRightMat, postGeo, boardGeo);

    let lastSign = -24;
    for (let i = 0; i < n; i += 6) {
      const nd = nodes[i];
      if (nd.bridge) continue;
      if (Math.abs(nd.curvature) > 0.32 && i - lastSign >= 20) {
        const signSide = nd.curvature > 0 ? -1 : 1;
        const sx = nd.x + nd.nx * signSide * (nd.halfWidth + 8.5);
        const sz = nd.y + nd.ny * signSide * (nd.halfWidth + 8.5);
        const px = Math.round(sx);
        const py = Math.round(sz);
        if (px > 12 && px < WORLD_WIDTH - 12 && py > 12 && py < WORLD_HEIGHT - 12) {
          if (track.groundSurface[py * WORLD_WIDTH + px] === SurfaceType.Wall) {
            const sGroup = new THREE.Group();
            const signH = sampleTerrainHeight(track.def.biome, sx, sz);
            sGroup.position.set(sx, signH - 0.5, sz);
            // Angle chevron board ~32° inward toward oncoming cars so it's readable from 120m away!
            sGroup.rotation.y = -Math.atan2(nd.ty, nd.tx) + signSide * 0.55;
            for (const pxOff of [-2.4, 2.4]) {
              const pMesh = new THREE.Mesh(postGeo, signPostMat);
              pMesh.position.set(pxOff, 2.6, 0);
              pMesh.castShadow = true;
              sGroup.add(pMesh);
            }
            const faceMat = nd.curvature < 0 ? signLeftMat : signRightMat;
            const bMesh = new THREE.Mesh(boardGeo, [
              signBackMat,
              signBackMat,
              signBackMat,
              signBackMat,
              faceMat,
              faceMat,
            ]);
            bMesh.position.y = 4.6;
            bMesh.castShadow = true;
            sGroup.add(bMesh);
            group.add(sGroup);
            lastSign = i;
          }
        }
      }
    }
  }

  // 7. Dense Multi-Layered CC0 .glb Nature (Sculpted Forests, Weeping Willows, Berry Bushes, Ferns, Wildflowers, Logs & Landmarks!)
  const biome = track.def.biome;
  const contactShadowTex = createContactShadowTexture();
  disposables.push(contactShadowTex);
  const propFactory = createBiomePropFactory(biome, contactShadowTex, disposables);

  const envPropGroup = new THREE.Group();
  group.add(envPropGroup);
  const envPlacements: EnvPropPlacement[] = [];

  /** Exact distance from (x, z) to the nearest drivable road edge across EVERY spline node! */
  const computeMinRoadDist = (px: number, pz: number): number => {
    if (track.isArena && track.arenaBounds) {
      const ab = track.arenaBounds;
      const { sd } = arenaSignedDist(px, pz, ab.minX, ab.maxX, ab.minY, ab.maxY, ab.cornerRadius);
      return sd;
    }
    let minD = 999;
    for (let i = 0; i < n; i++) {
      const nd = nodes[i];
      const d = Math.hypot(px - nd.x, pz - nd.y) - nd.halfWidth;
      if (d < minD) minD = d;
    }
    return minD;
  };

  const gridStep = biome === 'midnight' ? 24 : 13;
  for (let gy = 14; gy < WORLD_HEIGHT - 12; gy += gridStep) {
    for (let gx = 14; gx < WORLD_WIDTH - 12; gx += gridStep) {
      const jitterSpan = biome === 'midnight' ? 18 : 11;
      const jx = gx + (hash2(gx, gy, 301) - 0.5) * jitterSpan;
      const jz = gy + (hash2(gx, gy, 307) - 0.5) * jitterSpan;
      if (jx < 10 || jx >= WORLD_WIDTH - 10 || jz < 10 || jz >= WORLD_HEIGHT - 10) continue;

      const minRoadDist = computeMinRoadDist(jx, jz);
      if (minRoadDist <= 8.0) continue;
      const th = sampleTerrainHeight(biome, jx, jz);
      const roll = hash2(gx, gy, 313);
      const variant = hash2(gx, gy, 331);
      const yaw = hash2(gx, gy, 353) * Math.PI * 2;

      if (biome === 'midnight') {
        if (minRoadDist > 16 && roll > 0.22) {
          // Dense downtown Tokyo skyscrapers hugging every infield & roadside block!
          const sc = 0.85 + hash2(gx, gy, 317) * 0.72;
          envPlacements.push({
            x: jx,
            y: th,
            z: jz,
            scale: sc,
            yaw: Math.round(yaw / (Math.PI * 0.5)) * (Math.PI * 0.5),
            variant,
            kind: 'main',
            roadClearance: minRoadDist,
          });
        }
        continue;
      }

      // Organic grove clustering: denser tree stands with natural sunlit wildflower/fern glades
      const groveWave = Math.sin(jx * 0.026 + Math.cos(jz * 0.022) * 1.4) * 0.14;
      const treeThresh = biome === 'jungle' || biome === 'forest' || biome === 'alpine' || biome === 'autumn' || biome === 'nordic'
        ? 0.42 - groveWave
        : 0.50 - groveWave;

      if (minRoadDist > 14.0 && roll > treeThresh) {
        // Dense Sculpted Canopy Trees, Weeping Willows, Castles, Windmills & Cacti!
        const sc = 0.76 + hash2(gx, gy, 317) * 0.58;
        envPlacements.push({
          x: jx,
          y: th,
          z: jz,
          scale: sc,
          yaw,
          variant,
          kind: 'main',
          roadClearance: minRoadDist,
        });

        // Add lush forest-floor understory right beneath trees — ALWAYS verifying road clearance!
        if (hash2(gx, gy, 409) > 0.35) {
          const ux = jx + (hash2(gx, gy, 419) - 0.5) * 9;
          const uz = jz + (hash2(gx, gy, 421) - 0.5) * 9;
          const uClear = computeMinRoadDist(ux, uz);
          if (uClear > 8.5) {
            const uh = sampleTerrainHeight(biome, ux, uz);
            const uRoll = hash2(gx, gy, 431);
            envPlacements.push({
              x: ux,
              y: uh,
              z: uz,
              scale: 0.82 + hash2(gx, gy, 433) * 0.55,
              yaw: hash2(gx, gy, 439) * Math.PI * 2,
              variant: hash2(gx, gy, 443),
              kind: uRoll > 0.45 ? 'bush' : 'grass',
              roadClearance: uClear,
            });
          }
        }
      } else if (minRoadDist > 10.0 && roll > 0.22) {
        // Dense Understory: Berry Bushes, Ferns, Mossy Logs, Stumps, Flowering Cacti & Boulders!
        const isRock = variant > 0.76;
        const sc = 0.78 + hash2(gx, gy, 319) * 0.58;
        envPlacements.push({
          x: jx,
          y: th,
          z: jz,
          scale: sc,
          yaw,
          variant,
          kind: isRock ? 'rock' : 'bush',
          roadClearance: minRoadDist,
        });
      } else if (roll > 0.08) {
        // Lush Ground Cover hugging right up to the road shoulder: Wildflowers, Ferns, Reeds & Grass!
        const sc = 0.88 + hash2(gx, gy, 323) * 0.72;
        envPlacements.push({
          x: jx,
          y: th,
          z: jz,
          scale: sc,
          yaw,
          variant,
          kind: 'grass',
          roadClearance: minRoadDist,
        });
      }
    }
  }

  // 7a. Full 360-degree Outer Perimeter Scenery Ring (Tokyo Skyscrapers OR Lush Dense Forests/Mesas/Spires!)
  if (biome === 'midnight') {
    const cityRings = [
      { padMin: 26, padMax: 95, step: 42, scaleMin: 1.05, scaleMax: 1.85 },
      { padMin: 105, padMax: 215, step: 56, scaleMin: 1.45, scaleMax: 2.55 },
      { padMin: 230, padMax: 360, step: 74, scaleMin: 1.9, scaleMax: 3.15 },
    ];
    for (let ri = 0; ri < cityRings.length; ri++) {
      const ring = cityRings[ri];
      for (let gz = -ring.padMax; gz <= WORLD_HEIGHT + ring.padMax; gz += ring.step) {
        for (let gx = -ring.padMax; gx <= WORLD_WIDTH + ring.padMax; gx += ring.step) {
          const outX = Math.max(-gx, gx - WORLD_WIDTH, 0);
          const outZ = Math.max(-gz, gz - WORLD_HEIGHT, 0);
          const outDist = Math.max(outX, outZ);
          if (outDist < ring.padMin || outDist > ring.padMax) continue;
          if (hash2(gx + ri * 17, gz + ri * 29, 809) < 0.24) continue;

          const jx = gx + (hash2(gx, gz, 811) - 0.5) * 16;
          const jz = gz + (hash2(gx, gz, 821) - 0.5) * 16;
          const clear = computeMinRoadDist(jx, jz);
          if (clear < 20) continue;
          const th = sampleTerrainHeight(biome, jx, jz);
          const variant = hash2(gx, gz, 823);
          const sc = ring.scaleMin + hash2(gx, gz, 827) * (ring.scaleMax - ring.scaleMin);
          const gridYaw = Math.floor(hash2(gx, gz, 829) * 4) * (Math.PI * 0.5);
          envPlacements.push({
            x: jx,
            y: th - 1.5,
            z: jz,
            scale: sc,
            yaw: gridYaw,
            variant,
            kind: 'main',
            roadClearance: clear,
          });
        }
      }
    }
  } else if (!isCoastalOcean) {
    // Lush dense 360-degree outer wilderness forests, mesas & alpine woods stretching to the mountains!
    const outerRings = [
      { padMin: 18, padMax: 88, step: 26, density: 0.72, scaleMin: 0.90, scaleMax: 1.48 },
      { padMin: 96, padMax: 198, step: 42, density: 0.62, scaleMin: 1.18, scaleMax: 1.85 },
      { padMin: 208, padMax: 320, step: 62, density: 0.48, scaleMin: 1.45, scaleMax: 2.35 },
    ];
    for (let ri = 0; ri < outerRings.length; ri++) {
      const ring = outerRings[ri];
      for (let gz = -ring.padMax; gz <= WORLD_HEIGHT + ring.padMax; gz += ring.step) {
        for (let gx = -ring.padMax; gx <= WORLD_WIDTH + ring.padMax; gx += ring.step) {
          const outX = Math.max(-gx, gx - WORLD_WIDTH, 0);
          const outZ = Math.max(-gz, gz - WORLD_HEIGHT, 0);
          const outDist = Math.max(outX, outZ);
          if (outDist < ring.padMin || outDist > ring.padMax) continue;
          if (hash2(gx + ri * 23, gz + ri * 31, 907) > ring.density) continue;

          const jx = gx + (hash2(gx, gz, 911) - 0.5) * (ring.step * 0.7);
          const jz = gz + (hash2(gx, gz, 919) - 0.5) * (ring.step * 0.7);
          const clear = computeMinRoadDist(jx, jz);
          if (clear < 16) continue;
          const th = sampleTerrainHeight(biome, jx, jz);
          const variant = hash2(gx, gz, 929);
          const sc = ring.scaleMin + hash2(gx, gz, 937) * (ring.scaleMax - ring.scaleMin);
          const yaw = hash2(gx, gz, 941) * Math.PI * 2;
          envPlacements.push({
            x: jx,
            y: th - 1.0,
            z: jz,
            scale: sc,
            yaw,
            variant,
            kind: 'main',
            roadClearance: clear,
          });
        }
      }
    }
  }

  // 7b. Authentic Wild Rally Stage Trackside Props (Service Tents near Start, Flags, Lanterns/Lamps & Tire Walls — NO ugly stadiums!)
  if (!track.isArena) {
    const placedDressing: Array<{ x: number; z: number }> = [];
    const canPlaceDress = (x: number, z: number, minPad: number, minSpacing = 44): boolean => {
      if (x < 18 || x > WORLD_WIDTH - 18 || z < 18 || z > WORLD_HEIGHT - 18) return false;
      for (const p of placedDressing) {
        if (Math.hypot(x - p.x, z - p.z) < minSpacing) return false;
      }
      for (let k = 0; k < n; k += 4) {
        if (Math.hypot(x - nodes[k].x, z - nodes[k].y) < nodes[k].halfWidth + minPad) return false;
      }
      return true;
    };

    // Rally Service Paddock Tent & Racing Flags / Night Floodlights flanking the Start/Finish straight
    const sn = track.startNode;
    for (const side of [-1, 1]) {
      const gx = sn.x + sn.nx * side * (sn.halfWidth + 19);
      const gz = sn.y + sn.ny * side * (sn.halfWidth + 19);
      if (canPlaceDress(gx, gz, 10, 26)) {
        const gy = sampleTerrainHeight(biome, gx, gz);
        const yaw = -Math.atan2(sn.ty, sn.tx) + (side > 0 ? Math.PI : 0);
        envPlacements.push({
          x: gx,
          y: gy,
          z: gz,
          scale: 1.0,
          yaw,
          variant: side > 0 ? 0.8 : 0.2,
          kind: 'tent',
        });
        placedDressing.push({ x: gx, z: gz });
      }
      const fx = sn.x + sn.tx * 24 + sn.nx * side * (sn.halfWidth + 11);
      const fz = sn.y + sn.ty * 24 + sn.ny * side * (sn.halfWidth + 11);
      if (canPlaceDress(fx, fz, 7, 16)) {
        const fy = sampleTerrainHeight(biome, fx, fz);
        const yaw = -Math.atan2(sn.ty, sn.tx) + (side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        envPlacements.push({
          x: fx,
          y: fy,
          z: fz,
          scale: 1.0,
          yaw,
          variant: side > 0 ? 0.8 : 0.2,
          kind: atmo.headlights ? 'floodlight' : 'flag',
        });
        placedDressing.push({ x: fx, z: fz });
      }
    }

    // Safety Tire Walls on sharp hairpins & atmospheric Streetlamps/Japanese/Arctic Lanterns on night/dusk passes!
    const wantsStreetLamps =
      biome === 'midnight' || biome === 'sakura' || biome === 'monte' || biome === 'aurora' || biome === 'glacier';

    for (let i = 16; i < n; i += 32) {
      const nd = nodes[i];
      if (nd.bridge) continue;
      const outSide = nd.curvature >= 0 ? -1 : 1;
      const isSharp = Math.abs(nd.curvature) > 0.26;
      const offset = isSharp ? nd.halfWidth + 11.5 : nd.halfWidth + 14.5;
      const dx = nd.x + nd.nx * outSide * offset;
      const dz = nd.y + nd.ny * outSide * offset;
      if (canPlaceDress(dx, dz, isSharp ? 6.5 : 9, 40)) {
        const dy = sampleTerrainHeight(biome, dx, dz);
        const yaw = -Math.atan2(nd.ty, nd.tx) + (outSide > 0 ? Math.PI : 0);
        if (isSharp) {
          propFactory.spawnTracksideDressing(dx, dy, dz, yaw, 'tires', group);
          placedDressing.push({ x: dx, z: dz });
        } else if (wantsStreetLamps) {
          envPlacements.push({
            x: dx,
            y: dy,
            z: dz,
            scale: 1.0,
            yaw: yaw + Math.PI * 0.5,
            variant: hash2(dx, dz, 613),
            kind: 'streetlamp',
          });
          placedDressing.push({ x: dx, z: dz });
        } else if (i % 96 === 16) {
          envPlacements.push({
            x: dx,
            y: dy,
            z: dz,
            scale: 0.95,
            yaw,
            variant: hash2(dx, dz, 619),
            kind: 'flag',
          });
          placedDressing.push({ x: dx, z: dz });
        }
      }
    }
  }

  if (envPlacements.length > 0) {
    populateRealEnvProps(envPropGroup, biome, envPlacements, disposables);
  }

  // 8. Cohesive Articulated WRC Trackside Marshals & Media Photographers (high-vis vests, flags & tripod camera rigs!)
  const spectatorMeshes: Array<{ mesh: THREE.Object3D; baseY: number; phase: number }> = [];
  const legGeo = new THREE.CylinderGeometry(0.18, 0.15, 1.55, 7);
  const torsoGeo = new THREE.BoxGeometry(0.95, 1.25, 0.52);
  const vestStripeGeo = new THREE.BoxGeometry(0.99, 0.18, 0.56);
  const armGeo = new THREE.CylinderGeometry(0.13, 0.11, 1.05, 6);
  const headGeo = new THREE.SphereGeometry(0.36, 10, 8);
  const helmetGeo = new THREE.SphereGeometry(0.39, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.58);
  const tripodLegGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.2, 5);
  const camBodyGeo = new THREE.BoxGeometry(0.45, 0.34, 0.42);
  const camLensGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.55, 8);
  camLensGeo.rotateX(Math.PI * 0.5);
  const flagStickGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.2, 5);
  const flagClothGeo = new THREE.PlaneGeometry(0.95, 0.65);

  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1a2230, roughness: 0.88 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xe6b892, roughness: 0.72 });
  const marshalVestMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.65 });
  const mediaVestMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.65 });
  const jacketDarkMat = new THREE.MeshStandardMaterial({ color: 0x243044, roughness: 0.78 });
  const reflectStripeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x475569,
    emissiveIntensity: atmo.headlights ? 0.95 : 0.1,
    roughness: 0.32,
    metalness: 0.4,
  });
  const tripodMat = new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.35, metalness: 0.72 });
  const flagYellowMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  disposables.push(
    legGeo,
    torsoGeo,
    vestStripeGeo,
    armGeo,
    headGeo,
    helmetGeo,
    tripodLegGeo,
    camBodyGeo,
    camLensGeo,
    flagStickGeo,
    flagClothGeo,
    pantsMat,
    headMat,
    marshalVestMat,
    mediaVestMat,
    jacketDarkMat,
    reflectStripeMat,
    tripodMat,
    flagYellowMat,
  );

  for (let si = 0; si < track.spectators.length; si++) {
    const sp = track.spectators[si];
    if (computeMinRoadDist(sp.x, sp.y) < 9.5) continue;

    const isPhotographer = si % 3 === 0;
    const isMarshal = si % 3 === 1;
    const torsoMat = isMarshal ? marshalVestMat : isPhotographer ? mediaVestMat : jacketDarkMat;

    const person = new THREE.Group();
    const baseY = sampleTerrainHeight(track.def.biome, sp.x, sp.y);
    person.position.set(sp.x, baseY, sp.y);
    person.rotation.y = sp.phase;

    for (const lx of [-0.22, 0.22]) {
      const leg = new THREE.Mesh(legGeo, pantsMat);
      leg.position.set(lx, 0.78, 0);
      leg.castShadow = true;
      person.add(leg);
    }

    const torso = new THREE.Mesh(torsoGeo, torsoMat);
    torso.position.y = 2.08;
    torso.castShadow = true;
    person.add(torso);

    if (isMarshal || isPhotographer) {
      for (const sy of [1.82, 2.22]) {
        const stripe = new THREE.Mesh(vestStripeGeo, reflectStripeMat);
        stripe.position.y = sy;
        person.add(stripe);
      }
    }

    const leftArm = new THREE.Mesh(armGeo, jacketDarkMat);
    leftArm.position.set(-0.60, 2.02, 0.08);
    leftArm.rotation.z = 0.14;
    person.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, jacketDarkMat);
    rightArm.position.set(0.60, isMarshal ? 2.48 : 2.05, isPhotographer ? 0.35 : 0.08);
    rightArm.rotation.z = isMarshal ? -0.68 : -0.14;
    rightArm.rotation.x = isPhotographer ? -0.75 : 0;
    person.add(rightArm);

    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 3.05;
    head.castShadow = true;
    person.add(head);

    const cap = new THREE.Mesh(helmetGeo, isMarshal ? marshalVestMat : tripodMat);
    cap.position.y = 3.10;
    person.add(cap);

    if (isMarshal) {
      const stick = new THREE.Mesh(flagStickGeo, tripodMat);
      stick.position.set(1.05, 3.35, 0.15);
      stick.rotation.z = -0.35;
      person.add(stick);
      const cloth = new THREE.Mesh(flagClothGeo, flagYellowMat);
      cloth.position.set(1.55, 3.85, 0.15);
      person.add(cloth);
    } else if (isPhotographer) {
      const tripod = new THREE.Group();
      tripod.position.set(0.35, 0, 1.05);
      for (let t = 0; t < 3; t++) {
        const a = (t * Math.PI * 2) / 3;
        const tl = new THREE.Mesh(tripodLegGeo, tripodMat);
        tl.position.set(Math.cos(a) * 0.35, 1.05, Math.sin(a) * 0.35);
        tl.rotation.z = Math.cos(a) * 0.28;
        tl.rotation.x = -Math.sin(a) * 0.28;
        tripod.add(tl);
      }
      const cam = new THREE.Mesh(camBodyGeo, tripodMat);
      cam.position.set(0, 2.2, 0);
      tripod.add(cam);
      const lens = new THREE.Mesh(camLensGeo, reflectStripeMat);
      lens.position.set(0, 2.2, 0.42);
      tripod.add(lens);
      person.add(tripod);
    }

    group.add(person);
    spectatorMeshes.push({ mesh: person, baseY, phase: sp.phase });
  }

  return {
    group,
    groundTexCanvas,
    groundTexCtx,
    groundTexture,
    gantryLights,
    spectatorMeshes,
    skyUniforms,
    oceanUniforms,
    groundUniforms,
    disposables,
  };
}

/** Build sculpted metallic gold 3D Motorsport Open-End Wrench pickup with glowing halo! */
export function createWrenchMesh3D(): THREE.Group {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xffd54f,
    emissive: 0x7c4d00,
    emissiveIntensity: 0.48,
    roughness: 0.14,
    metalness: 0.92,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  // Sculpted real open-end wrench silhouette with beveled C-jaws!
  const shape = new THREE.Shape();
  shape.moveTo(-2.6, -0.75);
  shape.lineTo(2.6, -0.75);
  shape.lineTo(3.4, -1.75);
  shape.lineTo(4.9, -1.45);
  shape.lineTo(4.9, -0.65);
  shape.lineTo(3.8, -0.55);
  shape.lineTo(3.8, 0.55);
  shape.lineTo(4.9, 0.65);
  shape.lineTo(4.9, 1.45);
  shape.lineTo(3.4, 1.75);
  shape.lineTo(2.6, 0.75);
  shape.lineTo(-2.6, 0.75);
  shape.lineTo(-3.4, 1.75);
  shape.lineTo(-4.9, 1.45);
  shape.lineTo(-4.9, 0.65);
  shape.lineTo(-3.8, 0.55);
  shape.lineTo(-3.8, -0.55);
  shape.lineTo(-4.9, -0.65);
  shape.lineTo(-4.9, -1.45);
  shape.lineTo(-3.4, -1.75);
  shape.closePath();

  const wrenchGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.9,
    bevelEnabled: true,
    bevelThickness: 0.25,
    bevelSize: 0.18,
    bevelSegments: 2,
  });
  wrenchGeo.center();
  const wrenchMesh = new THREE.Mesh(wrenchGeo, goldMat);
  wrenchMesh.rotation.z = 0.45;
  wrenchMesh.castShadow = true;
  g.add(wrenchMesh);

  // Soft golden additive beacon glow around the wrench
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: getRadialGlowTexture(),
      color: 0xfacc15,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  glow.scale.set(11, 11, 1);
  g.add(glow);

  return g;
}

/** Build sculpted Bell/Airbus-style 3D Medevac Rescue Helicopter with blurred rotor disc, tail rotor, skids & searchlight! */
export function createHelicopterMesh3D(): { root: THREE.Group; rotor: THREE.Group; tailRotor: THREE.Group } {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xfbbf24,
    roughness: 0.22,
    metalness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const redMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    roughness: 0.24,
    metalness: 0.3,
    clearcoat: 0.9,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f294a,
    roughness: 0.05,
    metalness: 0.85,
    clearcoat: 1.0,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e2532, roughness: 0.45, metalness: 0.65 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.88 });

  // Sculpted rounded fuselage pod
  const fuseGeo = new THREE.SphereGeometry(4.2, 18, 14);
  fuseGeo.scale(1.85, 0.88, 0.82);
  const fuse = new THREE.Mesh(fuseGeo, bodyMat);
  fuse.castShadow = true;
  root.add(fuse);

  // Red rescue livery band + white cross emblem
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(10.2, 1.1, 6.85), redMat);
  stripe.position.set(-0.5, -0.35, 0);
  root.add(stripe);

  // Curved panoramic cockpit windshield
  const canopyGeo = new THREE.SphereGeometry(3.55, 16, 12, -Math.PI * 0.45, Math.PI * 0.9, 0.2, Math.PI * 0.55);
  canopyGeo.scale(1.42, 0.85, 0.92);
  const canopy = new THREE.Mesh(canopyGeo, glassMat);
  canopy.position.set(2.9, 0.45, 0);
  root.add(canopy);

  // Top twin-turbine engine cowling & exhaust ducts
  const cowling = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.85, 6.4, 10), redMat);
  cowling.rotation.z = Math.PI * 0.5;
  cowling.position.set(-0.8, 3.2, 0);
  cowling.castShadow = true;
  root.add(cowling);

  // Tapered tail boom & vertical stabilizer fin
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.45, 12.2, 10), redMat);
  tail.rotation.z = Math.PI * 0.5;
  tail.position.set(-10.5, 1.2, 0);
  tail.castShadow = true;
  root.add(tail);

  const fin = new THREE.Mesh(new THREE.BoxGeometry(2.6, 5.2, 0.55), bodyMat);
  fin.position.set(-16.0, 2.8, 0);
  fin.rotation.z = 0.22;
  root.add(fin);

  const horizStab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.32, 5.8), bodyMat);
  horizStab.position.set(-13.2, 1.4, 0);
  root.add(horizStab);

  // Spinning Fenestron / tail rotor
  const tailRotor = new THREE.Group();
  tailRotor.position.set(-16.1, 3.4, 0.65);
  const tb1 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.38, 0.16), darkMat);
  const tb2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 3.6, 0.16), darkMat);
  tailRotor.add(tb1, tb2);
  root.add(tailRotor);

  // Tubular aluminum landing skids + cross struts
  const skidGeo = new THREE.CylinderGeometry(0.28, 0.28, 12.5, 8);
  skidGeo.rotateZ(Math.PI * 0.5);
  const strutGeo = new THREE.CylinderGeometry(0.2, 0.2, 2.8, 6);
  for (const sz of [-3.2, 3.2]) {
    const skid = new THREE.Mesh(skidGeo, steelMat);
    skid.position.set(0.5, -4.4, sz);
    root.add(skid);
    for (const sx of [-2.8, 3.2]) {
      const st = new THREE.Mesh(strutGeo, steelMat);
      st.position.set(sx, -3.1, sz * 0.78);
      st.rotation.x = Math.sign(sz) * 0.42;
      root.add(st);
    }
  }

  // 4-blade main rotor + realistic translucent motion-blur rotor disc!
  const rotor = new THREE.Group();
  rotor.position.y = 4.55;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 1.2, 10), steelMat);
  rotor.add(hub);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.22, 0.85), darkMat);
    blade.position.x = 6.2;
    const arm = new THREE.Group();
    arm.rotation.y = (b * Math.PI) / 2;
    arm.add(blade);
    rotor.add(arm);
  }
  const blurDisc = new THREE.Mesh(
    new THREE.RingGeometry(2.0, 12.6, 28),
    new THREE.MeshBasicMaterial({
      color: 0x1f2937,
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  blurDisc.rotation.x = -Math.PI * 0.5;
  rotor.add(blurDisc);
  root.add(rotor);

  // Blinking navigation wingtip strobes & glowing belly rescue searchlight cone!
  const glowTex = getRadialGlowTexture();
  const strobeR = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, color: 0xff2222, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  strobeR.position.set(-16.2, 5.4, 0);
  strobeR.scale.set(4.2, 4.2, 1);
  root.add(strobeR);

  const searchBeam = new THREE.Mesh(
    new THREE.ConeGeometry(8.5, 22, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xfff4c2,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
  );
  searchBeam.position.set(3.5, -13.5, 0);
  root.add(searchBeam);

  // Steel rescue winch cable + hook
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 12.5, 6), steelMat);
  cable.position.y = -7.2;
  root.add(cable);

  return { root, rotor, tailRotor };
}

/** Build Volumetric GLSL Swirling Dust Devil Tornado with orbiting debris chunks! */
export function createTornadoMesh3D(): {
  root: THREE.Group;
  rings: THREE.Mesh[];
  vortexMat: THREE.ShaderMaterial;
} {
  const root = new THREE.Group();
  const rings: THREE.Mesh[] = [];
  const vortexMat = createTornadoVortexMaterial();

  // Outer tapering volumetric vortex funnel (open-ended cylinder with 24 height slices for smooth S-curve whipping!)
  const funnelGeo = new THREE.CylinderGeometry(14.5, 3.2, 34, 24, 20, true);
  funnelGeo.translate(0, 17, 0);
  const funnel = new THREE.Mesh(funnelGeo, vortexMat);
  root.add(funnel);

  // Inner dense dust core funnel
  const innerGeo = new THREE.CylinderGeometry(8.2, 1.8, 30, 18, 16, true);
  innerGeo.translate(0, 15, 0);
  const innerFunnel = new THREE.Mesh(innerGeo, vortexMat);
  innerFunnel.rotation.y = 1.6;
  root.add(innerFunnel);

  // Orbiting debris rocks & swirling dust bands around base!
  const chunkGeo = new THREE.DodecahedronGeometry(1.1, 0);
  const chunkMat = new THREE.MeshStandardMaterial({ color: 0x7c5838, roughness: 0.92 });
  for (let i = 0; i < 8; i++) {
    const ch = new THREE.Mesh(chunkGeo, chunkMat);
    ch.position.set(Math.cos(i) * (5 + i * 1.1), 2.5 + i * 3.1, Math.sin(i) * (5 + i * 1.1));
    root.add(ch);
    rings.push(ch);
  }

  return { root, rings, vortexMat };
}

/** Build realistic knee-high motorsport traffic cone (properly scaled relative to hero rally cars!) */
export function createConeMesh3D(): THREE.Group {
  const g = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.82 });
  const orangeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf95b1c,
    roughness: 0.34,
    clearcoat: 0.55,
    emissive: 0x260900,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.18,
    metalness: 0.45,
    emissive: 0x334155,
  });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.28, 1.9), baseMat);
  base.position.y = 0.14;
  base.castShadow = true;
  g.add(base);

  const body = new THREE.Mesh(new THREE.ConeGeometry(0.76, 2.15, 14), orangeMat);
  body.position.y = 1.22;
  body.castShadow = true;
  g.add(body);

  const band1 = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 0.42, 14), stripeMat);
  band1.position.y = 1.42;
  g.add(band1);
  const band2 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.66, 0.26, 14), stripeMat);
  band2.position.y = 0.82;
  g.add(band2);

  return g;
}

/** Build rounded 3D Golden Straw Hay Bale with recessed twine straps */
export function createHayBaleMesh3D(): THREE.Group {
  const g = new THREE.Group();
  const hayMat = new THREE.MeshStandardMaterial({ color: 0xdeb245, roughness: 0.94 });
  const twineMat = new THREE.MeshStandardMaterial({ color: 0x5c3a1a, roughness: 0.88 });

  const baleShape = new THREE.Shape();
  baleShape.moveTo(-3.1, -1.6);
  baleShape.quadraticCurveTo(-3.5, 0, -3.1, 1.6);
  baleShape.quadraticCurveTo(0, 2.0, 3.1, 1.6);
  baleShape.quadraticCurveTo(3.5, 0, 3.1, -1.6);
  baleShape.quadraticCurveTo(0, -1.9, -3.1, -1.6);
  const baleGeo = new THREE.ExtrudeGeometry(baleShape, {
    depth: 4.2,
    bevelEnabled: true,
    bevelThickness: 0.35,
    bevelSize: 0.28,
    bevelSegments: 2,
  });
  baleGeo.center();
  const bale = new THREE.Mesh(baleGeo, hayMat);
  bale.position.y = 1.9;
  bale.castShadow = true;
  bale.receiveShadow = true;
  g.add(bale);

  for (const sx of [-1.7, 1.7]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.98, 4.92), twineMat);
    strap.position.set(sx, 1.9, 0);
    g.add(strap);
  }
  return g;
}


/** Build unmistakable, color-coded 3D Power-Up Pickup Pad with glowing holographic Icon + Name Badge! */
export function createPowerUpBoxMesh3D(): {
  root: THREE.Group;
  outer: THREE.Mesh;
  core: THREE.Mesh;
  ring: THREE.Mesh;
  beacon: THREE.Mesh;
  badge: THREE.Sprite;
  lastKind: string;
} {
  const root = new THREE.Group();

  // Translucent color-tinted diamond holo-frame spinning gently beneath the badge
  const outerMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.55,
    roughness: 0.15,
    metalness: 0.35,
    transparent: true,
    opacity: 0.34,
    wireframe: true,
  });
  const outer = new THREE.Mesh(new THREE.OctahedronGeometry(4.2, 0), outerMat);
  outer.position.y = 0.2;
  root.add(outer);

  // Subtle glowing inner crystal prism
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28 });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(2.1, 0), coreMat);
  core.position.y = 0.2;
  root.add(core);

  // Bright grounded glowing energy halo ring on the road surface
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.45, 8, 28), ringMat);
  ring.rotation.x = Math.PI * 0.5;
  ring.position.y = -3.6;
  root.add(ring);

  // Vertical soft holographic light column linking road pad to floating emblem
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 5.4, 9.5, 18, 1, true), beaconMat);
  beacon.position.y = 0.9;
  root.add(beacon);

  // Crisp always-camera-facing floating Icon + Name Badge Sprite (instantly readable at 250 km/h!)
  const badgeMat = new THREE.SpriteMaterial({
    transparent: true,
    depthWrite: false,
  });
  const badge = new THREE.Sprite(badgeMat);
  badge.scale.set(11.5, 11.5, 1);
  badge.position.y = 2.8;
  root.add(badge);

  return { root, outer, core, ring, beacon, badge, lastKind: '' };
}

/** AAA Sci-Fi/Arcade Per-Car Active Power-Up Auras (Hex Fresnel Shield, Iridescent Star, Anti-Grav Plasma, Crystal Ice!) */
export function createCarPowerUpAura3D(): {
  root: THREE.Group;
  hoverRing: THREE.Mesh;
  hoverBeam: THREE.Mesh;
  shieldDome: THREE.Mesh;
  shieldMat: THREE.ShaderMaterial;
  starShell: THREE.Mesh;
  starMat: THREE.ShaderMaterial;
  iceShell: THREE.Group;
} {
  const root = new THREE.Group();

  // Dual glowing cyan anti-gravity plasma repulsor rings + soft thruster beam underneath
  const hoverRingMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const hoverRing = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.42, 10, 32), hoverRingMat);
  hoverRing.rotation.x = Math.PI * 0.5;
  hoverRing.position.y = -1.2;
  hoverRing.visible = false;
  const innerHover = new THREE.Mesh(
    new THREE.TorusGeometry(3.6, 0.25, 8, 24),
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  hoverRing.add(innerHover);
  root.add(hoverRing);

  const hoverBeamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const hoverBeam = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 6.4, 10.5, 18, 1, true), hoverBeamMat);
  hoverBeam.position.y = -6.2;
  hoverBeam.visible = false;
  root.add(hoverBeam);

  // Custom GLSL Hexagonal Fresnel Plasma Energy Shield!
  const shieldMat = createHexShieldMaterial();
  const shieldDome = new THREE.Mesh(new THREE.SphereGeometry(7.2, 28, 20), shieldMat);
  shieldDome.scale.set(1.22, 0.72, 0.85);
  shieldDome.position.y = 2.0;
  shieldDome.visible = false;
  root.add(shieldDome);

  // Custom GLSL Iridescent Prismatic Super-Star Aura + glowing orbital energy ring!
  const starMat = createStarAuraMaterial();
  const starShell = new THREE.Mesh(new THREE.SphereGeometry(7.4, 24, 18), starMat);
  starShell.scale.set(1.24, 0.78, 0.86);
  starShell.position.y = 2.1;
  starShell.visible = false;
  root.add(starShell);

  // Sculpted jagged multi-shard translucent Cryo Freeze crystal prison!
  const iceShell = new THREE.Group();
  const iceMat = new THREE.MeshPhysicalMaterial({
    color: 0xbbe8ff,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.45,
    roughness: 0.06,
    metalness: 0.12,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.56,
    flatShading: true,
  });
  const shardGeo = new THREE.ConeGeometry(2.2, 6.8, 5);
  const shardPlacements: Array<[number, number, number, number, number]> = [
    [0, 3.2, 0, 0, 0],
    [3.4, 2.2, 1.8, 0.35, -0.45],
    [-3.4, 2.2, -1.8, -0.35, 0.45],
    [2.6, 2.0, -2.2, -0.4, -0.35],
    [-2.6, 2.0, 2.2, 0.4, 0.35],
  ];
  for (const [sx, sy, sz, rx, rz] of shardPlacements) {
    const sh = new THREE.Mesh(shardGeo, iceMat);
    sh.position.set(sx, sy, sz);
    sh.rotation.set(rx, sx + sz, rz);
    iceShell.add(sh);
  }
  iceShell.visible = false;
  root.add(iceShell);

  return { root, hoverRing, hoverBeam, shieldDome, shieldMat, starShell, starMat, iceShell };
}

/** Pooled AAA 3D World Power-Up Hazards & Tactical Missiles (Iridescent Oil, Sci-Fi Mine, Sidewinder Rocket, Ice Shards, Plasma Wave!) */
export function createPowerUpHazardMesh3D(): {
  root: THREE.Group;
  oilMesh: THREE.Mesh;
  oilMat: THREE.ShaderMaterial;
  mineGroup: THREE.Group;
  mineLight: THREE.Mesh;
  mineRing: THREE.Mesh;
  rocketGroup: THREE.Group;
  rocketFlame: THREE.Mesh;
  iceWaveMesh: THREE.Group;
  shockRing: THREE.Mesh;
} {
  const root = new THREE.Group();

  // 1. Custom GLSL Iridescent Rainbow Petrol-Sheen Oil Slick!
  const oilMat = createOilSlickMaterial();
  const oilGeo = new THREE.PlaneGeometry(26, 22);
  oilGeo.rotateX(-Math.PI * 0.5);
  const oilMesh = new THREE.Mesh(oilGeo, oilMat);
  oilMesh.position.y = 0.22;
  oilMesh.visible = false;
  root.add(oilMesh);

  // 2. Detailed Armored Hexagonal Proximity Plasma Landmine
  const mineGroup = new THREE.Group();
  const armorMat = new THREE.MeshPhysicalMaterial({ color: 0x1e2433, roughness: 0.32, metalness: 0.78, clearcoat: 0.6 });
  const warnMat = new THREE.MeshBasicMaterial({ color: 0xff6b2c });
  const mineBody = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.8, 1.7, 6), armorMat);
  mineBody.position.y = 0.85;
  mineBody.castShadow = true;
  mineGroup.add(mineBody);
  for (let p = 0; p < 6; p++) {
    const ang = (p / 6) * Math.PI * 2;
    const prong = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 0.65), warnMat);
    prong.position.set(Math.cos(ang) * 3.8, 1.35, Math.sin(ang) * 3.8);
    prong.rotation.y = -ang;
    mineGroup.add(prong);
  }
  const mineLight = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xff2a20 }),
  );
  mineLight.position.y = 2.0;
  mineGroup.add(mineLight);
  const mineRing = new THREE.Mesh(
    new THREE.TorusGeometry(6.8, 0.25, 8, 28),
    new THREE.MeshBasicMaterial({
      color: 0xff451a,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  mineRing.rotation.x = Math.PI * 0.5;
  mineRing.position.y = 0.28;
  mineGroup.add(mineRing);
  mineGroup.visible = false;
  root.add(mineGroup);

  // 3. Tactical Sidewinder-Style Homing Missile with Swept Fins & Blazing Dual-Layer Plume!
  const rocketGroup = new THREE.Group();
  const rBodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.2,
    metalness: 0.55,
    clearcoat: 1.0,
  });
  const rRedMat = new THREE.MeshPhysicalMaterial({
    color: 0xe11d48,
    emissive: 0x6b081c,
    roughness: 0.22,
    metalness: 0.35,
    clearcoat: 0.9,
  });
  const rFinMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 });

  const rBody = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 8.2, 14), rBodyMat);
  rBody.rotation.z = -Math.PI * 0.5;
  rBody.castShadow = true;
  rocketGroup.add(rBody);
  const rStripe = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 2.2, 14), rRedMat);
  rStripe.rotation.z = -Math.PI * 0.5;
  rStripe.position.x = 1.6;
  rocketGroup.add(rStripe);
  const rNose = new THREE.Mesh(new THREE.ConeGeometry(1.16, 3.6, 14), rRedMat);
  rNose.rotation.z = -Math.PI * 0.5;
  rNose.position.x = 5.9;
  rocketGroup.add(rNose);

  // 4 Swept Carbon Stabilizer Tail Fins
  for (let f = 0; f < 4; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 0.22), rFinMat);
    fin.position.set(-2.9, 0, 0);
    const fWrap = new THREE.Group();
    fWrap.rotation.x = (f * Math.PI) / 2 + Math.PI / 4;
    fWrap.add(fin);
    rocketGroup.add(fWrap);
  }

  // Blazing Additive Rocket Exhaust Plume + Flare
  const rocketFlame = new THREE.Mesh(
    new THREE.ConeGeometry(1.35, 6.2, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xffa024,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
  );
  rocketFlame.rotation.z = Math.PI * 0.5;
  rocketFlame.position.x = -7.0;
  rocketGroup.add(rocketFlame);

  const rCoreFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.75, 4.0, 10, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
  );
  rCoreFlame.rotation.z = Math.PI * 0.5;
  rCoreFlame.position.x = -5.8;
  rocketGroup.add(rCoreFlame);

  const rGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: getRadialGlowTexture(),
      color: 0xff8c1a,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  rGlow.position.set(-4.4, 0, 0);
  rGlow.scale.set(7.5, 7.5, 1);
  rocketGroup.add(rGlow);

  rocketGroup.visible = false;
  root.add(rocketGroup);

  // 4. Surging 5-Shard Cryo Freeze Crystal Wave!
  const iceWaveMesh = new THREE.Group();
  const iceWaveMat = new THREE.MeshPhysicalMaterial({
    color: 0x7dd3fc,
    emissive: 0x0284c7,
    emissiveIntensity: 0.95,
    roughness: 0.08,
    metalness: 0.15,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.88,
    flatShading: true,
  });
  const spikeGeo = new THREE.ConeGeometry(1.8, 6.5, 5);
  for (let k = -2; k <= 2; k++) {
    const spike = new THREE.Mesh(spikeGeo, iceWaveMat);
    spike.position.set(Math.abs(k) * -1.2, 2.2 - Math.abs(k) * 0.35, k * 3.4);
    spike.rotation.z = -0.55;
    spike.scale.setScalar(1.0 - Math.abs(k) * 0.14);
    iceWaveMesh.add(spike);
  }
  iceWaveMesh.visible = false;
  root.add(iceWaveMesh);

  // 5. Dual-Ring Expanding Additive Sonic Plasma Shockwave
  const shockMat = new THREE.MeshBasicMaterial({
    color: 0xf472b6,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const shockRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.14, 10, 36), shockMat);
  shockRing.rotation.x = Math.PI * 0.5;
  const innerShock = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.08, 8, 32),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  shockRing.add(innerShock);
  shockRing.visible = false;
  root.add(shockRing);

  return { root, oilMesh, oilMat, mineGroup, mineLight, mineRing, rocketGroup, rocketFlame, iceWaveMesh, shockRing };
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
