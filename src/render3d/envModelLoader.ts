import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BiomeType } from '../types';

export type EnvModelKey =
  // High-Detail Quaternius Nature Pack CC0 (50+ organic sculpted models!)
  | 'pine_1'
  | 'pine_2'
  | 'pine_3'
  | 'pine_4'
  | 'pine_snow'
  | 'pine_snow_2'
  | 'pine_snow_3'
  | 'tree_1'
  | 'tree_2'
  | 'tree_3'
  | 'tree_autumn'
  | 'tree_autumn_2'
  | 'tree_autumn_3'
  | 'tree_dead_1'
  | 'tree_snow_1'
  | 'birch_1'
  | 'birch_2'
  | 'birch_4'
  | 'birch_autumn_1'
  | 'birch_snow_1'
  | 'willow_1'
  | 'willow_2'
  | 'willow_autumn_1'
  | 'willow_snow_1'
  | 'palm_1'
  | 'palm_2'
  | 'palm_3'
  | 'q_cactus_1'
  | 'q_cactus_2'
  | 'q_cactus_flower'
  | 'bush_1'
  | 'bush_2'
  | 'bush_berries'
  | 'flowers'
  | 'fern_1'
  | 'fern_2'
  | 'grass_1'
  | 'grass_2'
  | 'reeds'
  | 'log_moss'
  | 'stump_moss'
  | 'rock_1'
  | 'rock_4'
  | 'rock_moss'
  | 'rock_moss_2'
  | 'rock_snow_1'
  | 'house_1'
  | 'house_2'
  // Kenney City Commercial CC0 (Tokyo Midnight)
  | 'skyscraper_a'
  | 'skyscraper_b'
  | 'skyscraper_c'
  | 'skyscraper_d'
  | 'skyscraper_e'
  // Kenney Rally Service Props (NO ugly stadiums!)
  | 'race_tent'
  | 'race_tent_closed'
  | 'floodlight'
  | 'flag_checkers'
  | 'flag_red'
  // Kenney Biome Landmarks (Castles, Windmills, Lanterns, Cliffs, Villas, Streetlamps)
  | 'rock_tall_a'
  | 'rock_tall_e'
  | 'rock_large_a'
  | 'tree_plateau'
  | 'log_stack'
  | 'camp_tent'
  | 'campfire'
  | 'statue_column'
  | 'statue_ring'
  | 'bush_large'
  | 'windmill'
  | 'watermill'
  | 'lantern'
  | 'castle_arch'
  | 'castle_roof'
  | 'palm_bend'
  | 'watchtower'
  | 'tree_snow'
  | 'winter_lantern'
  | 'suburban_a'
  | 'suburban_b'
  | 'streetlamp_double';

const MODEL_PATHS: Record<EnvModelKey, string> = {
  // Quaternius Core & High-Detail Nature Pack
  pine_1: './models/env/pine_1.glb',
  pine_2: './models/env/pine_2.glb',
  pine_3: './models/env/q/pine_3.glb',
  pine_4: './models/env/q/pine_4.glb',
  pine_snow: './models/env/pine_snow.glb',
  pine_snow_2: './models/env/q/pine_snow_2.glb',
  pine_snow_3: './models/env/q/pine_snow_3.glb',
  tree_1: './models/env/tree_1.glb',
  tree_2: './models/env/q/tree_2.glb',
  tree_3: './models/env/q/tree_3.glb',
  tree_autumn: './models/env/tree_autumn.glb',
  tree_autumn_2: './models/env/q/tree_autumn_2.glb',
  tree_autumn_3: './models/env/q/tree_autumn_3.glb',
  tree_dead_1: './models/env/q/tree_dead_1.glb',
  tree_snow_1: './models/env/q/tree_snow_1.glb',
  birch_1: './models/env/birch_1.glb',
  birch_2: './models/env/q/birch_2.glb',
  birch_4: './models/env/q/birch_4.glb',
  birch_autumn_1: './models/env/q/birch_autumn_1.glb',
  birch_snow_1: './models/env/q/birch_snow_1.glb',
  willow_1: './models/env/q/willow_1.glb',
  willow_2: './models/env/q/willow_2.glb',
  willow_autumn_1: './models/env/q/willow_autumn_1.glb',
  willow_snow_1: './models/env/q/willow_snow_1.glb',
  palm_1: './models/env/palm_1.glb',
  palm_2: './models/env/q/palm_2.glb',
  palm_3: './models/env/q/palm_3.glb',
  q_cactus_1: './models/env/q/q_cactus_1.glb',
  q_cactus_2: './models/env/q/q_cactus_2.glb',
  q_cactus_flower: './models/env/q/q_cactus_flower.glb',
  bush_1: './models/env/bush_1.glb',
  bush_2: './models/env/q/bush_2.glb',
  bush_berries: './models/env/q/bush_berries.glb',
  flowers: './models/env/q/flowers.glb',
  fern_1: './models/env/q/fern_1.glb',
  fern_2: './models/env/q/fern_2.glb',
  grass_1: './models/env/grass_1.glb',
  grass_2: './models/env/q/grass_2.glb',
  reeds: './models/env/q/reeds.glb',
  log_moss: './models/env/q/log_moss.glb',
  stump_moss: './models/env/q/stump_moss.glb',
  rock_1: './models/env/rock_1.glb',
  rock_4: './models/env/q/rock_4.glb',
  rock_moss: './models/env/rock_moss.glb',
  rock_moss_2: './models/env/q/rock_moss_2.glb',
  rock_snow_1: './models/env/q/rock_snow_1.glb',
  house_1: './models/env/house_1.glb',
  house_2: './models/env/house_2.glb',
  // Tokyo Skyscrapers
  skyscraper_a: './models/env/skyscraper_a.glb',
  skyscraper_b: './models/env/skyscraper_b.glb',
  skyscraper_c: './models/env/skyscraper_c.glb',
  skyscraper_d: './models/env/skyscraper_d.glb',
  skyscraper_e: './models/env/skyscraper_e.glb',
  // Rally Service Props
  race_tent: './models/env/kenney/racing/tentRoof.glb',
  race_tent_closed: './models/env/kenney/racing/tentClosed.glb',
  floodlight: './models/env/kenney/racing/lightPostLarge.glb',
  flag_checkers: './models/env/kenney/racing/flagCheckers.glb',
  flag_red: './models/env/kenney/racing/flagRed.glb',
  // Biome Hero Landmarks
  rock_tall_a: './models/env/kenney/nature/rock_tallA.glb',
  rock_tall_e: './models/env/kenney/nature/rock_tallE.glb',
  rock_large_a: './models/env/kenney/nature/rock_largeA.glb',
  tree_plateau: './models/env/kenney/nature/tree_plateau.glb',
  log_stack: './models/env/kenney/nature/log_stackLarge.glb',
  camp_tent: './models/env/kenney/nature/tent_detailedOpen.glb',
  campfire: './models/env/kenney/nature/campfire_stones.glb',
  statue_column: './models/env/kenney/nature/statue_column.glb',
  statue_ring: './models/env/kenney/nature/statue_ring.glb',
  bush_large: './models/env/kenney/nature/plant_bushLarge.glb',
  windmill: './models/env/kenney/fantasy-town/windmill.glb',
  watermill: './models/env/kenney/fantasy-town/watermill.glb',
  lantern: './models/env/kenney/fantasy-town/lantern.glb',
  castle_arch: './models/env/kenney/castle/tower-square-arch.glb',
  castle_roof: './models/env/kenney/castle/tower-square-roof.glb',
  palm_bend: './models/env/kenney/pirate/palm-detailed-bend.glb',
  watchtower: './models/env/kenney/pirate/tower-watch.glb',
  tree_snow: './models/env/kenney/holiday/tree-snow-a.glb',
  winter_lantern: './models/env/kenney/holiday/lantern.glb',
  suburban_a: './models/env/kenney/city-suburban/building-type-a.glb',
  suburban_b: './models/env/kenney/city-suburban/building-type-b.glb',
  streetlamp_double: './models/env/kenney/retro-urban/detail-light-double.glb',
};

/** Target normalized base heights in world units (calibrated against ~5.6-unit tall hero rally cars!) */
const BASE_HEIGHTS: Record<EnvModelKey, number> = {
  pine_1: 28,
  pine_2: 32,
  pine_3: 34,
  pine_4: 26,
  pine_snow: 29,
  pine_snow_2: 33,
  pine_snow_3: 27,
  tree_1: 24,
  tree_2: 27,
  tree_3: 22,
  tree_autumn: 25,
  tree_autumn_2: 28,
  tree_autumn_3: 23,
  tree_dead_1: 21,
  tree_snow_1: 25,
  birch_1: 26,
  birch_2: 29,
  birch_4: 24,
  birch_autumn_1: 27,
  birch_snow_1: 26,
  willow_1: 25,
  willow_2: 28,
  willow_autumn_1: 25,
  willow_snow_1: 25,
  palm_1: 26,
  palm_2: 29,
  palm_3: 24,
  q_cactus_1: 12.5,
  q_cactus_2: 9.5,
  q_cactus_flower: 11.5,
  bush_1: 5.4,
  bush_2: 6.2,
  bush_berries: 5.8,
  flowers: 3.2,
  fern_1: 4.8,
  fern_2: 5.6,
  grass_1: 3.0,
  grass_2: 3.6,
  reeds: 5.4,
  log_moss: 3.8,
  stump_moss: 3.6,
  rock_1: 5.4,
  rock_4: 6.4,
  rock_moss: 5.8,
  rock_moss_2: 6.8,
  rock_snow_1: 6.2,
  house_1: 21,
  house_2: 23,
  skyscraper_a: 44,
  skyscraper_b: 52,
  skyscraper_c: 38,
  skyscraper_d: 48,
  skyscraper_e: 42,
  race_tent: 10.2,
  race_tent_closed: 10.2,
  floodlight: 21.0,
  flag_checkers: 12.0,
  flag_red: 11.5,
  rock_tall_a: 18.0,
  rock_tall_e: 18.0,
  rock_large_a: 5.8,
  tree_plateau: 16.0,
  log_stack: 5.2,
  camp_tent: 9.2,
  campfire: 3.0,
  statue_column: 16.5,
  statue_ring: 14.5,
  bush_large: 6.6,
  windmill: 30.0,
  watermill: 22.0,
  lantern: 10.5,
  castle_arch: 29.0,
  castle_roof: 34.0,
  palm_bend: 25.0,
  watchtower: 24.0,
  tree_snow: 27.0,
  winter_lantern: 11.0,
  suburban_a: 19.5,
  suburban_b: 20.5,
  streetlamp_double: 17.0,
};

interface FlattenedPart {
  geo: THREE.BufferGeometry;
  mat: THREE.Material;
  localMatrix: THREE.Matrix4;
  castShadow: boolean;
  receiveShadow: boolean;
}

interface NormalizedTemplate {
  parts: FlattenedPart[];
  /** Exact normalized XZ bounding radius (at scale = 1.0) so props NEVER overlap roads! */
  baseRadiusXZ: number;
}

const loader = new GLTFLoader();
const templatePartsCache = new Map<EnvModelKey, NormalizedTemplate>();
const inflightLoads = new Map<EnvModelKey, Promise<void>>();

/**
 * Normalize an artist-made .glb so its base rests flush at y = 0, centered on X/Z,
 * with exact real-world height, and flatten its meshes into GPU-instancable parts!
 */
function normalizeAndFlattenModel(raw: THREE.Object3D, key: EnvModelKey): NormalizedTemplate {
  raw.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(raw);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const targetH = BASE_HEIGHTS[key];
  let scale = size.y > 1e-5 ? targetH / size.y : 1.0;
  // Prevent wide flat rocks or leaning palms from exploding into giant road-blocking footprints!
  const maxXZ = key.startsWith('skyscraper_') ? 42 : key.startsWith('rock_tall') ? 20 : 18;
  const maxDimXZ = Math.max(size.x, size.z) * scale;
  if (maxDimXZ > maxXZ) {
    scale *= maxXZ / maxDimXZ;
  }
  const baseRadiusXZ = 0.5 * Math.hypot(size.x * scale, size.z * scale);

  const holder = new THREE.Group();
  const inner = new THREE.Group();
  inner.add(raw);
  inner.scale.setScalar(scale);
  inner.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  holder.add(inner);

  const isSkyscraper = key.startsWith('skyscraper_');
  const isLantern = key === 'lantern' || key === 'winter_lantern';
  const isLamp = key === 'streetlamp_double' || key === 'floodlight';
  const isRacingProp = key.startsWith('race_tent') || key.startsWith('flag_');
  const noShadow =
    key === 'grass_1' || key === 'grass_2' || key === 'flowers' || key === 'reeds' || key === 'fern_1';

  const parts: FlattenedPart[] = [];
  holder.updateMatrixWorld(true);

  const tuneMat = (m: THREE.Material): THREE.Material => {
    if (!(m instanceof THREE.MeshStandardMaterial)) return m;
    const cloned = m.clone();

    if (isSkyscraper) {
      // Dark, moody midnight concrete/steel facade — ZERO emissive on walls/mullions!
      cloned.color.setHex(0x283142);
      cloned.roughness = 0.68;
      cloned.metalness = 0.24;
      cloned.envMapIntensity = 0.42;
      cloned.emissive.setHex(0x000000);
      cloned.emissiveMap = null;
      cloned.emissiveIntensity = 0;

      // Custom Tokyo Midnight Window Shader (supports BOTH regular & InstancedMesh!)
      cloned.customProgramCacheKey = () => 'tokyo-midnight-skyscraper-v2';
      cloned.onBeforeCompile = (shader) => {
        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec3 vSkyLocalPos;
            varying vec2 vSkyUv;
            varying vec2 vSkyTowerSeed;`,
          )
          .replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
            vSkyLocalPos = transformed;
            vSkyUv = uv;
            #ifdef USE_INSTANCING
              vec4 skyOrigin = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #else
              vec4 skyOrigin = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #endif
            vSkyTowerSeed = skyOrigin.xz;`,
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec3 vSkyLocalPos;
            varying vec2 vSkyUv;
            varying vec2 vSkyTowerSeed;

            float skyHash21(vec2 p) {
              p = fract(p * vec2(234.34, 435.345));
              p += dot(p, p + 34.23);
              return fract(p.x * p.y);
            }`,
          )
          .replace(
            '#include <map_fragment>',
            `#include <map_fragment>
            bool isSkyGlass = (vSkyUv.x > 0.62 && vSkyUv.x < 0.76 && vSkyUv.y > 0.24 && vSkyUv.y < 0.50);
            if (isSkyGlass) {
              diffuseColor.rgb = vec3(0.014, 0.020, 0.036);
            }`,
          )
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
            if (vSkyUv.x > 0.62 && vSkyUv.x < 0.76 && vSkyUv.y > 0.24 && vSkyUv.y < 0.50) {
              roughnessFactor = 0.14;
            }`,
          )
          .replace(
            '#include <metalnessmap_fragment>',
            `#include <metalnessmap_fragment>
            if (vSkyUv.x > 0.62 && vSkyUv.x < 0.76 && vSkyUv.y > 0.24 && vSkyUv.y < 0.50) {
              metalnessFactor = 0.55;
            }`,
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            if (vSkyUv.x > 0.62 && vSkyUv.x < 0.76 && vSkyUv.y > 0.24 && vSkyUv.y < 0.50) {
              float floorCoord = vSkyLocalPos.y / 0.40;
              float floorIdx = floor(floorCoord);
              float floorFrac = fract(floorCoord);
              float bayCoord = (vSkyLocalPos.x + vSkyLocalPos.z) / 0.21;
              float bayIdx = floor(bayCoord);
              float bayFrac = fract(bayCoord);

              float paneMask =
                smoothstep(0.10, 0.17, floorFrac) * (1.0 - smoothstep(0.82, 0.89, floorFrac)) *
                smoothstep(0.08, 0.16, bayFrac) * (1.0 - smoothstep(0.84, 0.92, bayFrac));

              vec2 roomKey = vec2(bayIdx + floorIdx * 17.3, floorIdx * 11.7) + floor(vSkyTowerSeed * 0.25) * 3.17;
              float occ = skyHash21(roomKey);
              float hueRoll = skyHash21(roomKey + vec2(41.2, 19.8));
              float brightRoll = skyHash21(roomKey + vec2(73.1, 5.4));

              float litThreshold = floorIdx < 1.0 ? 0.32 : 0.52;
              float isLit = step(litThreshold, occ);

              vec3 winCol = vec3(1.0, 0.77, 0.42);
              if (hueRoll > 0.88) {
                winCol = vec3(0.45, 0.90, 1.0);
              } else if (hueRoll > 0.56) {
                winCol = vec3(0.80, 0.91, 1.0);
              } else if (hueRoll < 0.16) {
                winCol = vec3(1.0, 0.60, 0.30);
              }

              float roomGrad = mix(0.62, 1.15, floorFrac);
              float intensity = mix(0.55, 1.35, brightRoll) * roomGrad;
              totalEmissiveRadiance += winCol * isLit * paneMask * intensity * 1.35;
            }`,
          );
      };
      return cloned;
    }

    if (isRacingProp) {
      cloned.roughness = Math.max(0.40, cloned.roughness);
      cloned.metalness = Math.min(0.45, Math.max(0.10, cloned.metalness));
      cloned.envMapIntensity = 1.0;
      return cloned;
    }

    if (isLamp) {
      cloned.roughness = 0.32;
      cloned.metalness = 0.72;
      cloned.envMapIntensity = 1.15;
      return cloned;
    }

    if (isLantern) {
      cloned.roughness = 0.55;
      cloned.metalness = 0.22;
      cloned.envMapIntensity = 0.9;
      return cloned;
    }

    cloned.roughness = Math.max(0.68, cloned.roughness);
    cloned.metalness = Math.min(0.12, cloned.metalness);
    cloned.envMapIntensity = 0.85;
    // Gently earth-tone overly bright green foliage so it blends naturally with our photographic HDRI!
    const mn = (cloned.name || '').toLowerCase();
    if (mn.includes('green') || mn.includes('leaf') || mn.includes('foliage')) {
      const hsl = { h: 0, s: 0, l: 0 };
      cloned.color.getHSL(hsl);
      cloned.color.setHSL(hsl.h, Math.min(0.54, hsl.s * 0.84), Math.max(0.16, hsl.l * 0.88));
    }
    return cloned;
  };

  // Add subtle glowing warm lamp orb inside roadside lanterns & glowing heads on highway streetlamps/floodlights
  if (isLantern) {
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffd27a }),
    );
    bulb.position.set(0, targetH * 0.76, 0);
    holder.add(bulb);
  } else if (key === 'streetlamp_double') {
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe4a8 });
    for (const sx of [-2.4, 2.4]) {
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.35, 0.75), bulbMat);
      bulb.position.set(sx, targetH * 0.94, 0);
      holder.add(bulb);
    }
  } else if (key === 'floodlight') {
    const bulb = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 1.0, 0.6),
      new THREE.MeshBasicMaterial({ color: 0xf0f7ff }),
    );
    bulb.position.set(0, targetH * 0.93, 0.6);
    holder.add(bulb);
  }

  holder.updateMatrixWorld(true);
  holder.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || !obj.geometry) return;
    // Note: some GLBs have multi-material groups; extract each material group cleanly
    const geo = obj.geometry as THREE.BufferGeometry;
    if (Array.isArray(obj.material)) {
      // Multi-material mesh: pick tuned array as-is if only 1 material, else split or use first
      const tunedArr = obj.material.map(tuneMat);
      if (geo.groups && geo.groups.length > 0 && tunedArr.length > 1) {
        for (const grp of geo.groups) {
          const mat = tunedArr[grp.materialIndex ?? 0];
          if (!mat) continue;
          const subGeo = geo.clone();
          subGeo.clearGroups();
          subGeo.setDrawRange(grp.start, grp.count);
          parts.push({
            geo: subGeo,
            mat,
            localMatrix: obj.matrixWorld.clone(),
            castShadow: !noShadow,
            receiveShadow: true,
          });
        }
      } else if (tunedArr[0]) {
        parts.push({
          geo,
          mat: tunedArr[0],
          localMatrix: obj.matrixWorld.clone(),
          castShadow: !noShadow,
          receiveShadow: true,
        });
      }
    } else if (obj.material) {
      parts.push({
        geo,
        mat: tuneMat(obj.material),
        localMatrix: obj.matrixWorld.clone(),
        castShadow: !noShadow,
        receiveShadow: true,
      });
    }
  });

  return { parts, baseRadiusXZ };
}

function loadEnvModelKeys(keys: EnvModelKey[]): Promise<void> {
  const unique = Array.from(new Set(keys));
  return Promise.all(
    unique.map((key) => {
      if (templatePartsCache.has(key)) return Promise.resolve();
      const existing = inflightLoads.get(key);
      if (existing) return existing;
      const p = new Promise<void>((resolve) => {
        loader.load(
          MODEL_PATHS[key],
          (gltf) => {
            templatePartsCache.set(key, normalizeAndFlattenModel(gltf.scene, key));
            resolve();
          },
          undefined,
          (err) => {
            console.warn(`[envModelLoader] Failed to load ${MODEL_PATHS[key]}:`, err);
            resolve();
          },
        );
      });
      inflightLoads.set(key, p);
      return p;
    }),
  ).then(() => undefined);
}

/** Preloads core starter Alpine + Rally service models at startup */
export function preloadEnvModels(): Promise<void> {
  return loadEnvModelKeys([
    'race_tent',
    'flag_checkers',
    'flag_red',
    'pine_1',
    'pine_2',
    'pine_3',
    'tree_1',
    'tree_2',
    'bush_1',
    'bush_berries',
    'fern_1',
    'flowers',
    'grass_1',
    'grass_2',
    'rock_moss',
    'house_1',
  ]);
}

export interface EnvPropPlacement {
  x: number;
  y: number;
  z: number;
  scale: number;
  yaw: number;
  variant: number;
  kind: 'main' | 'bush' | 'grass' | 'rock' | 'tent' | 'floodlight' | 'flag' | 'streetlamp';
  /** Distance from this placement center to the nearest drivable road edge (for exact footprint clearance!) */
  roadClearance?: number;
}

/** Choose the biome-appropriate high-quality CC0 .glb model + optional tint for a given placement */
function pickEnvModel(
  biome: BiomeType,
  p: EnvPropPlacement,
): { key: EnvModelKey; tint?: number; scaleMult?: number; emissiveHex?: number } | null {
  if (p.kind === 'tent') {
    if (biome === 'sahara' || biome === 'canyon') return { key: 'camp_tent', scaleMult: 1.1 };
    return { key: p.variant > 0.5 ? 'race_tent' : 'race_tent_closed', scaleMult: 0.96 };
  }
  if (p.kind === 'floodlight') {
    return { key: 'floodlight', scaleMult: 0.95 };
  }
  if (p.kind === 'flag') {
    return { key: p.variant > 0.45 ? 'flag_checkers' : 'flag_red', scaleMult: 0.95 };
  }
  if (p.kind === 'streetlamp') {
    if (biome === 'midnight') return { key: 'streetlamp_double', scaleMult: 1.0 };
    if (biome === 'sakura') return { key: 'lantern', scaleMult: 1.05 };
    if (biome === 'monte' || biome === 'aurora' || biome === 'glacier') return { key: 'winter_lantern', scaleMult: 1.05 };
    return { key: 'floodlight', scaleMult: 0.92 };
  }

  // Ground Cover Layer: wildflowers, ferns, tall reeds & multi-variety 3D grass clumps!
  if (p.kind === 'grass') {
    if (biome === 'midnight' || biome === 'volcano' || biome === 'glacier') return null;
    if (biome === 'monte' || biome === 'aurora') {
      return p.variant > 0.65 ? { key: 'rock_snow_1', scaleMult: 0.55 } : null;
    }
    if (biome === 'sahara' || biome === 'canyon') {
      return p.variant > 0.55
        ? { key: 'reeds', tint: 0xc9a35b, scaleMult: 0.85 }
        : { key: 'rock_4', tint: biome === 'canyon' ? 0xb56038 : 0xd4a162, scaleMult: 0.52 };
    }
    if (biome === 'autumn') {
      if (p.variant > 0.62) return { key: 'reeds', tint: 0xd4963c, scaleMult: 0.95 };
      if (p.variant > 0.35) return { key: 'fern_1', tint: 0xc97b2c, scaleMult: 0.9 };
      return { key: 'grass_2', tint: 0xb88f3a, scaleMult: 0.95 };
    }
    if (biome === 'sakura') {
      if (p.variant > 0.55) return { key: 'flowers', scaleMult: 1.15 };
      if (p.variant > 0.25) return { key: 'fern_1', scaleMult: 0.95 };
      return { key: 'grass_2', scaleMult: 0.95 };
    }
    if (biome === 'jungle') {
      return { key: p.variant > 0.52 ? 'fern_2' : p.variant > 0.22 ? 'fern_1' : 'grass_2', scaleMult: 1.15 };
    }
    if (biome === 'mediterranean') {
      if (p.variant > 0.66) return { key: 'flowers', scaleMult: 1.05 };
      if (p.variant > 0.32) return { key: 'reeds', tint: 0xc2b278, scaleMult: 0.9 };
      return { key: 'grass_1', tint: 0x7c8f56, scaleMult: 0.9 };
    }
    // Alpine, Forest, Highland, Nordic, Rallycross
    if (p.variant > 0.72) return { key: 'flowers', scaleMult: 1.1 };
    if (p.variant > 0.44) return { key: 'fern_1', scaleMult: 0.95 };
    if (p.variant > 0.24) return { key: 'grass_2', scaleMult: 1.0 };
    return { key: 'grass_1', scaleMult: 1.0 };
  }

  // Understory Layer: lush berry bushes, ferns, mossy logs, tree stumps & flowering cacti!
  if (p.kind === 'bush') {
    if (biome === 'midnight') return null;
    if (biome === 'canyon' || biome === 'sahara') {
      if (p.variant > 0.66) return { key: 'q_cactus_flower', scaleMult: 0.92 };
      if (p.variant > 0.32) return { key: 'q_cactus_2', scaleMult: 0.95 };
      return { key: 'rock_4', tint: biome === 'canyon' ? 0xb8663d : 0xd4a162, scaleMult: 0.82 };
    }
    if (biome === 'volcano') {
      return { key: 'rock_4', tint: 0x352c30, emissiveHex: p.variant > 0.74 ? 0x6a1d06 : undefined, scaleMult: 0.9 };
    }
    if (biome === 'glacier' || biome === 'monte' || biome === 'aurora') {
      return { key: 'rock_snow_1', tint: biome === 'glacier' ? 0xa3ddf8 : undefined, scaleMult: 0.85 };
    }
    if (biome === 'forest' || biome === 'nordic' || biome === 'alpine') {
      if (p.variant > 0.84) return { key: 'log_moss', scaleMult: 1.1 };
      if (p.variant > 0.72) return { key: 'stump_moss', scaleMult: 1.0 };
      if (p.variant > 0.48) return { key: 'bush_berries', scaleMult: 1.0 };
      if (p.variant > 0.24) return { key: 'fern_2', scaleMult: 1.0 };
      return { key: 'bush_2', scaleMult: 1.0 };
    }
    if (biome === 'jungle') {
      return {
        key: p.variant > 0.6 ? 'fern_2' : p.variant > 0.3 ? 'bush_large' : 'bush_berries',
        scaleMult: 1.15,
      };
    }
    return {
      key: p.variant > 0.55 ? 'bush_2' : p.variant > 0.28 ? 'bush_berries' : 'bush_1',
      tint:
        biome === 'sakura'
          ? 0xf7b2cf
          : biome === 'autumn'
            ? 0xd97724
            : biome === 'mediterranean'
              ? 0x6c824e
              : undefined,
      scaleMult: 0.98,
    };
  }

  // Rock & Boulder Layer
  if (p.kind === 'rock') {
    if (biome === 'midnight') return null;
    if (biome === 'canyon') return { key: p.variant > 0.45 ? 'rock_large_a' : 'rock_4', tint: 0xb56038, scaleMult: 0.98 };
    if (biome === 'sahara') return { key: p.variant > 0.45 ? 'rock_large_a' : 'rock_4', tint: 0xd6a060, scaleMult: 0.92 };
    if (biome === 'volcano') return { key: p.variant > 0.45 ? 'rock_large_a' : 'rock_4', tint: 0x2f282c, emissiveHex: 0x5c1905, scaleMult: 1.05 };
    if (biome === 'glacier' || biome === 'monte' || biome === 'aurora') {
      return { key: 'rock_snow_1', tint: biome === 'glacier' ? 0x99d6f2 : undefined, scaleMult: 1.05 };
    }
    const isMossy =
      biome === 'alpine' ||
      biome === 'forest' ||
      biome === 'highland' ||
      biome === 'nordic' ||
      biome === 'jungle';
    return {
      key: isMossy ? (p.variant > 0.5 ? 'rock_moss_2' : 'rock_moss') : p.variant > 0.5 ? 'rock_4' : 'rock_1',
      tint: biome === 'mediterranean' ? 0xd9d2c3 : undefined,
      scaleMult: 1.0,
    };
  }

  // Main Canopy Trees, Dense Groves & Authentic Regional Landmarks across ALL 16 tracks!
  switch (biome) {
    case 'alpine':
      if (p.variant > 0.97) return { key: 'windmill', scaleMult: 0.92 };
      if (p.variant > 0.91) return { key: p.variant > 0.94 ? 'house_1' : 'house_2', scaleMult: 0.92 };
      if (p.variant > 0.82) return { key: 'willow_1', scaleMult: 0.94 };
      if (p.variant > 0.68) return { key: p.variant > 0.75 ? 'tree_2' : 'tree_3' };
      if (p.variant > 0.46) return { key: p.variant > 0.57 ? 'pine_3' : 'pine_4' };
      if (p.variant > 0.14) return { key: p.variant > 0.30 ? 'pine_2' : 'pine_1' };
      return { key: 'rock_tall_a', scaleMult: 0.80 };

    case 'highland':
      if (p.variant > 0.94) return { key: p.variant > 0.97 ? 'castle_roof' : 'castle_arch', scaleMult: 0.95 };
      if (p.variant > 0.89) return { key: 'house_2', scaleMult: 0.9 };
      if (p.variant > 0.80) return { key: 'tree_dead_1', scaleMult: 0.95 };
      if (p.variant > 0.64) return { key: 'rock_tall_a', tint: 0x6a727a, scaleMult: 0.88 };
      return { key: p.variant > 0.42 ? 'pine_3' : p.variant > 0.22 ? 'pine_2' : 'pine_1' };

    case 'rallycross':
    case 'stadium':
      if (p.variant > 0.92) return { key: p.variant > 0.96 ? 'suburban_a' : 'suburban_b', scaleMult: 0.94 };
      if (p.variant > 0.86) return { key: 'house_1', scaleMult: 0.9 };
      if (p.variant > 0.68) return { key: p.variant > 0.77 ? 'tree_2' : 'birch_2' };
      return { key: p.variant > 0.42 ? 'pine_3' : p.variant > 0.20 ? 'pine_2' : 'pine_1' };

    case 'forest':
      if (p.variant > 0.965) return { key: 'watermill', scaleMult: 0.92 };
      if (p.variant > 0.92) return { key: 'house_1', scaleMult: 0.88 };
      if (p.variant > 0.86) return { key: 'log_stack', scaleMult: 1.2 };
      if (p.variant > 0.74) return { key: p.variant > 0.80 ? 'willow_2' : 'willow_1' };
      if (p.variant > 0.54) return { key: p.variant > 0.64 ? 'tree_2' : 'tree_3' };
      if (p.variant > 0.34) return { key: p.variant > 0.44 ? 'birch_2' : 'birch_4' };
      return { key: p.variant > 0.16 ? 'pine_3' : 'pine_2' };

    case 'monte':
    case 'aurora':
      if (p.variant > 0.94) return { key: 'house_2', scaleMult: 0.9 };
      if (p.variant > 0.88) return { key: 'winter_lantern', scaleMult: 1.0 };
      if (p.variant > 0.78) return { key: p.variant > 0.83 ? 'willow_snow_1' : 'birch_snow_1' };
      if (p.variant > 0.66) return { key: 'tree_snow_1' };
      if (p.variant < 0.14) return { key: 'rock_tall_e', tint: 0xd4e6f5, scaleMult: 0.88 };
      return { key: p.variant > 0.44 ? 'pine_snow_2' : p.variant > 0.28 ? 'pine_snow_3' : 'pine_snow' };

    case 'glacier':
      if (p.variant < 0.46) return { key: p.variant < 0.24 ? 'rock_tall_e' : 'rock_tall_a', tint: 0x9eddf8, scaleMult: 1.05 };
      if (p.variant > 0.92) return { key: 'winter_lantern', scaleMult: 1.0 };
      if (p.variant > 0.78) return { key: 'birch_snow_1', scaleMult: 0.9 };
      return { key: p.variant > 0.62 ? 'pine_snow_2' : 'pine_snow_3', scaleMult: 0.9 };

    case 'nordic':
      if (p.variant > 0.94) return { key: p.variant > 0.97 ? 'suburban_a' : 'house_1', scaleMult: 0.9 };
      if (p.variant > 0.88) return { key: 'log_stack', scaleMult: 1.2 };
      if (p.variant > 0.56) return { key: p.variant > 0.72 ? 'birch_2' : 'birch_4' };
      if (p.variant > 0.36) return { key: 'birch_1' };
      return { key: p.variant > 0.18 ? 'pine_3' : 'pine_1' };

    case 'autumn':
      if (p.variant > 0.96) return { key: 'windmill', scaleMult: 0.9 };
      if (p.variant > 0.91) return { key: 'house_1', scaleMult: 0.9 };
      if (p.variant > 0.78) return { key: 'willow_autumn_1' };
      if (p.variant > 0.62) return { key: 'birch_autumn_1' };
      if (p.variant > 0.36) return { key: p.variant > 0.49 ? 'tree_autumn_2' : 'tree_autumn_3' };
      return {
        key: 'tree_autumn',
        tint: p.variant < 0.18 ? 0xd9381e : undefined,
      };

    case 'sakura':
      if (p.variant > 0.94) return { key: 'house_2', scaleMult: 0.88 };
      if (p.variant > 0.86) return { key: 'lantern', scaleMult: 1.05 };
      if (p.variant < 0.08) return { key: 'statue_column', scaleMult: 0.85 };
      if (p.variant > 0.64) return { key: 'willow_2', tint: 0xffb8d6, scaleMult: 0.95 };
      return {
        key: p.variant > 0.34 ? 'tree_2' : 'tree_3',
        tint: p.variant < 0.5 ? 0xffb3d1 : 0xffd1e6,
      };

    case 'jungle':
      if (p.variant > 0.95) return { key: 'watchtower', scaleMult: 0.92 };
      if (p.variant > 0.89) return { key: 'statue_ring', scaleMult: 0.95 };
      if (p.variant > 0.72) return { key: p.variant > 0.80 ? 'willow_2' : 'tree_2', scaleMult: 1.05 };
      if (p.variant > 0.48) return { key: p.variant > 0.60 ? 'palm_2' : 'palm_3', scaleMult: 1.05 };
      return { key: p.variant > 0.24 ? 'palm_bend' : 'palm_1', scaleMult: 1.05 };

    case 'mediterranean':
      if (p.variant > 0.93) return { key: 'windmill', tint: 0xf7f5ef, scaleMult: 0.92 };
      if (p.variant > 0.78) return { key: p.variant > 0.85 ? 'suburban_a' : 'suburban_b', tint: 0xfaf8f2, scaleMult: 0.94 };
      if (p.variant > 0.68) return { key: 'statue_column', tint: 0xf3eee2, scaleMult: 0.88 };
      if (p.variant > 0.42) return { key: p.variant > 0.55 ? 'pine_4' : 'pine_1', tint: 0x3b6136, scaleMult: 0.85 };
      if (p.variant > 0.16) return { key: p.variant > 0.28 ? 'tree_3' : 'tree_1', tint: 0x6b8250, scaleMult: 0.74 };
      return { key: 'rock_large_a', tint: 0xd8d0c0, scaleMult: 0.9 };

    case 'canyon':
      if (p.variant > 0.94) return { key: 'camp_tent', scaleMult: 1.08 };
      if (p.variant > 0.84) return { key: 'tree_dead_1', scaleMult: 0.9 };
      if (p.variant > 0.56) {
        return {
          key: p.variant > 0.74 ? 'q_cactus_flower' : p.variant > 0.64 ? 'q_cactus_1' : 'q_cactus_2',
          scaleMult: 1.08,
        };
      }
      if (p.variant > 0.42) return { key: 'tree_plateau', scaleMult: 0.95 };
      return {
        key: p.variant < 0.24 ? 'rock_tall_a' : 'rock_large_a',
        tint: p.variant < 0.24 ? 0xa8522d : 0xc0683c,
        scaleMult: p.variant < 0.24 ? 1.15 : 1.05,
      };

    case 'sahara':
      if (p.variant > 0.93) return { key: p.variant > 0.965 ? 'campfire' : 'camp_tent', scaleMult: 1.12 };
      if (p.variant > 0.70) return { key: p.variant > 0.82 ? 'palm_2' : 'palm_3', scaleMult: 0.96 };
      if (p.variant > 0.46) {
        return { key: p.variant > 0.58 ? 'q_cactus_1' : 'tree_plateau', scaleMult: 0.96 };
      }
      return { key: p.variant < 0.24 ? 'rock_tall_a' : 'rock_large_a', tint: 0xd69f5c, scaleMult: 1.0 };

    case 'volcano':
      if (p.variant > 0.93) return { key: 'campfire', scaleMult: 1.4 };
      if (p.variant > 0.80) return { key: 'tree_dead_1', tint: 0x3b3033, scaleMult: 0.92 };
      return {
        key: p.variant < 0.42 ? 'rock_tall_e' : p.variant < 0.74 ? 'rock_tall_a' : 'rock_large_a',
        tint: 0x2d2529,
        emissiveHex: p.variant < 0.35 ? 0x6b1e06 : undefined,
        scaleMult: 1.15,
      };

    case 'midnight': {
      const towers: EnvModelKey[] = [
        'skyscraper_a',
        'skyscraper_b',
        'skyscraper_c',
        'skyscraper_d',
        'skyscraper_e',
      ];
      const pick = towers[Math.floor(p.variant * towers.length) % towers.length];
      return { key: pick, scaleMult: 0.88 + p.variant * 0.32 };
    }
  }
}

/**
 * Populates a target Three.js group with high-density artist-sculpted CC0 .glb trees, weeping willows,
 * ferns, wildflowers, berry bushes, mossy logs, castles, windmills, cacti & skyscrapers
 * using GPU InstancedMesh batching so 1,500+ props render in ~35 draw calls at 60 FPS!
 */
export function populateRealEnvProps(
  targetGroup: THREE.Group,
  biome: BiomeType,
  placements: EnvPropPlacement[],
  disposables: Array<{ dispose: () => void }>,
): void {
  const buckets = new Map<
    string,
    {
      key: EnvModelKey;
      tint?: number;
      emissiveHex?: number;
      items: Array<{ p: EnvPropPlacement; scaleMult: number }>;
    }
  >();
  const neededKeys: EnvModelKey[] = [];

  for (const p of placements) {
    const choice = pickEnvModel(biome, p);
    if (!choice) continue;
    const bKey = `${choice.key}|${choice.tint ?? 'n'}|${choice.emissiveHex ?? 'n'}`;
    let bucket = buckets.get(bKey);
    if (!bucket) {
      bucket = { key: choice.key, tint: choice.tint, emissiveHex: choice.emissiveHex, items: [] };
      buckets.set(bKey, bucket);
      neededKeys.push(choice.key);
    }
    bucket.items.push({ p, scaleMult: choice.scaleMult ?? 1.0 });
  }

  if (neededKeys.length === 0) return;

  loadEnvModelKeys(neededKeys).then(() => {
    if (!targetGroup.parent) return;

    const dummyPos = new THREE.Vector3();
    const dummyQuat = new THREE.Quaternion();
    const dummyEuler = new THREE.Euler(0, 0, 0, 'YXZ');
    const dummyScale = new THREE.Vector3();
    const placeMat = new THREE.Matrix4();
    const finalMat = new THREE.Matrix4();

    for (const bucket of buckets.values()) {
      const tpl = templatePartsCache.get(bucket.key);
      if (!tpl || tpl.parts.length === 0) continue;

      // Exact per-model footprint clearance check: filter out any item whose actual XZ radius
      // would reach onto the drivable road or guardrail shoulder!
      const isGroundCover =
        bucket.key === 'grass_1' ||
        bucket.key === 'grass_2' ||
        bucket.key === 'flowers' ||
        bucket.key === 'reeds' ||
        bucket.key === 'fern_1';
      const padBuffer = isGroundCover ? 1.8 : 4.2;
      const validItems = bucket.items.filter(({ p, scaleMult }) => {
        if (p.roadClearance === undefined) return true;
        const s = p.scale * scaleMult;
        return tpl.baseRadiusXZ * s + padBuffer <= p.roadClearance;
      });
      if (validItems.length === 0) continue;

      const count = validItems.length;
      const isOrganicTree =
        bucket.key.startsWith('pine') ||
        bucket.key.startsWith('tree') ||
        bucket.key.startsWith('birch') ||
        bucket.key.startsWith('willow') ||
        bucket.key.startsWith('palm') ||
        bucket.key.startsWith('q_cactus');

      for (const part of tpl.parts) {
        let mat: THREE.Material = part.mat;
        if ((bucket.tint !== undefined || bucket.emissiveHex !== undefined) && mat instanceof THREE.MeshStandardMaterial) {
          const mName = (mat.name || '').toLowerCase();
          const shouldTint =
            bucket.key.startsWith('rock') ||
            bucket.key.startsWith('suburban') ||
            bucket.key === 'windmill' ||
            bucket.key === 'statue_column' ||
            bucket.key === 'reeds' ||
            bucket.key === 'fern_1' ||
            bucket.key === 'grass_1' ||
            bucket.key === 'grass_2' ||
            bucket.key === 'tree_dead_1' ||
            mName.includes('green') ||
            mName.includes('orange') ||
            mName.includes('plaster') ||
            mName.includes('beige') ||
            mName.includes('stone') ||
            mName.includes('leaf');
          if (shouldTint) {
            const cm = mat.clone();
            if (bucket.tint !== undefined) cm.color.setHex(bucket.tint);
            if (bucket.emissiveHex !== undefined) {
              cm.emissive.setHex(bucket.emissiveHex);
              cm.emissiveIntensity = 0.55;
            }
            disposables.push(cm);
            mat = cm;
          }
        }

        const inst = new THREE.InstancedMesh(part.geo, mat, count);
        inst.castShadow = part.castShadow;
        inst.receiveShadow = part.receiveShadow;

        for (let i = 0; i < count; i++) {
          const { p, scaleMult } = validItems[i];
          const s = p.scale * scaleMult;
          dummyPos.set(p.x, p.y - 0.55, p.z);
          if (isOrganicTree) {
            dummyEuler.set(0, p.yaw, (p.variant - 0.5) * 0.055);
            dummyScale.set(s, s * (0.88 + (p.yaw % 0.26)), s);
          } else {
            dummyEuler.set(0, p.yaw, 0);
            dummyScale.set(s, s, s);
          }
          dummyQuat.setFromEuler(dummyEuler);
          placeMat.compose(dummyPos, dummyQuat, dummyScale);
          finalMat.multiplyMatrices(placeMat, part.localMatrix);
          inst.setMatrixAt(i, finalMat);
        }

        inst.instanceMatrix.needsUpdate = true;
        inst.computeBoundingSphere();
        targetGroup.add(inst);
      }
    }
  });
}
