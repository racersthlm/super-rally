import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { CarColorKey } from '../audio/voices';
import type { RallyCarRig } from './sceneBuilders';

export interface RallyCarCatalogEntry {
  id: string;
  fileId: string;
  name: string;
  shortName: string;
  era: string;
  badgeColor: string;
  desc: string;
  scale: number;
  exhaustPos: [number, number, number];
  tailPos: [number, number, number];
  headPos: [number, number, number];
}

/** 5 Authentic CC0 3D Rally Car Classes (with 8x HD 2048px liveries, quad light pods, WRC wings & rigged doors/hoods!) */
export const RALLY_CAR_CATALOG: RallyCarCatalogEntry[] = [
  {
    id: 'wrc_hatch',
    fileId: 'rally_hatchback_rebojo',
    name: 'WRC Turbo Hatch #65',
    shortName: 'WRC Hatch',
    era: '2005 AWD · 309 HP',
    badgeColor: '#2563eb',
    desc: 'Factory Cobalt Blue modern WRC turbo hatchback with quad hood pods & huge wing',
    scale: 3.45,
    exhaustPos: [-6.62, 0.83, 1.66],
    tailPos: [-6.55, 2.55, 2.2],
    headPos: [6.7, 2.2, 2.1],
  },
  {
    id: 'groupb_coupe',
    fileId: 'rally_coupe_redemoinho',
    name: 'Group B Coupe #61',
    shortName: 'Group B',
    era: '1994 AWD · 330 HP',
    badgeColor: '#dc2626',
    desc: 'Factory Racing Red unrestricted Group-B coupe with wide aero wing & rally pods',
    scale: 3.45,
    exhaustPos: [-7.44, 0.81, 1.66],
    tailPos: [-7.35, 2.38, 2.2],
    headPos: [6.8, 2.1, 2.1],
  },
  {
    id: 'wrc_sedan',
    fileId: 'rally_sedan_minuano',
    name: '90s WRC Sedan #62',
    shortName: '90s Sedan',
    era: '1996 AWD · 316 HP',
    badgeColor: '#16a34a',
    desc: 'Factory Racing Green championship rally sedan with wide wing, roof scoop & mudflaps',
    scale: 3.42,
    exhaustPos: [-7.88, 0.81, 1.64],
    tailPos: [-7.75, 2.42, 2.2],
    headPos: [6.85, 2.15, 2.1],
  },
  {
    id: 'castrol_85',
    fileId: 'rally_hatchback_vendaval',
    name: "Classic '85 Hatch #01",
    shortName: "Classic '85",
    era: '1985 AWD · 306 HP',
    badgeColor: '#16a34a',
    desc: 'Factory Emerald Green 1985 Group-B hatchback with aero turbofan wheels',
    scale: 3.45,
    exhaustPos: [-6.78, 0.83, 1.66],
    tailPos: [-6.68, 2.45, 2.2],
    headPos: [6.7, 2.15, 2.1],
  },
  {
    id: 'dakar_raid',
    fileId: 'rally_pickup_grota',
    name: 'Dakar Raid 4x4 #74',
    shortName: 'Dakar 4x4',
    era: '2001 4x4 · 280 HP',
    badgeColor: '#eab308',
    desc: 'Factory Dakar Yellow cross-country rally pickup with steel bull bar & spare tire',
    scale: 3.35,
    exhaustPos: [-8.38, 1.44, 1.66],
    tailPos: [-8.0, 3.35, 2.42],
    headPos: [7.8, 3.0, 2.25],
  },
];

interface LoadedRallyAsset {
  template: THREE.Object3D;
  bodyImg: HTMLImageElement | null;
  bodyTex: THREE.Texture;
  wheelTex: THREE.Texture;
}

const TEAM_PAINT_RGB: Record<CarColorKey, [number, number, number]> = {
  red: [218, 30, 34],
  blue: [24, 88, 224],
  yellow: [242, 188, 16],
  green: [18, 156, 68],
};

// Crisp zero-confusion WRC livery stripe color per team (white pops on Red/Blue/Green; carbon-charcoal pops on Yellow)
const TEAM_STRIPE_RGB: Record<CarColorKey, [number, number, number]> = {
  red: [242, 244, 248],
  blue: [242, 244, 248],
  yellow: [38, 42, 50],
  green: [242, 244, 248],
};

const modelCache = new Map<string, Promise<LoadedRallyAsset | null>>();
const paintedTexCache = new Map<string, THREE.CanvasTexture>();
const sharedLoader = new GLTFLoader();
const sharedTexLoader = new THREE.TextureLoader();

function loadHtmlImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

/**
 * Repaints the car's neutral white/silver/dominant body coat into a bold, unmistakable full-body
 * WRC team paint (Red, Blue, Yellow, or Green) while preserving crisp black panel lines, vents,
 * headlights, taillights, racing numbers, and contrasting livery stripes!
 */
function getTeamPaintedBodyTexture(
  fileId: string,
  img: HTMLImageElement | null,
  fallbackTex: THREE.Texture,
  teamColor: CarColorKey,
): THREE.Texture {
  if (!img) return fallbackTex;
  const cacheKey = `${fileId}|${teamColor}`;
  const cached = paintedTexCache.get(cacheKey);
  if (cached) return cached;

  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(img, 0, 0, size, size);

  const imgData = ctx.getImageData(0, 0, size, size);
  const data = imgData.data;

  const topBandY = Math.floor(size * 0.245);

  // Pass 1: histogram non-dark body paint (outside fascia) to find neutral white/silver coat & dominant colored coat
  let totalBodyPx = 0;
  let neutralLightPx = 0;
  let neutralLumaSum = 0;
  const colorBuckets = new Map<number, [number, number, number, number]>();

  for (let y = topBandY; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const i = (y * size + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const mx = Math.max(r, g, b);
      const mn = Math.min(r, g, b);
      const sat = mx - mn;
      // Exclude black/charcoal trim, seams, vents & numbers (low brightness AND low saturation)
      if (mx < 105 && sat < 44) continue;
      totalBodyPx++;
      if (sat < 46 && mx >= 105) {
        neutralLightPx++;
        neutralLumaSum += 0.299 * r + 0.587 * g + 0.114 * b;
      } else {
        const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
        let bk = colorBuckets.get(key);
        if (!bk) {
          bk = [0, 0, 0, 0];
          colorBuckets.set(key, bk);
        }
        bk[0]++;
        bk[1] += r;
        bk[2] += g;
        bk[3] += b;
      }
    }
  }

  const paintNeutralBody = neutralLightPx / Math.max(1, totalBodyPx) > 0.12;
  const neutralMeanLuma = Math.max(80, neutralLumaSum / Math.max(1, neutralLightPx));

  let domCol: [number, number, number] | null = null;
  let domLuma = 128;
  let bestCount = 0;
  for (const bk of colorBuckets.values()) {
    if (bk[0] > bestCount) {
      bestCount = bk[0];
      if (bk[0] / Math.max(1, totalBodyPx) > 0.22) {
        domCol = [bk[1] / bk[0], bk[2] / bk[0], bk[3] / bk[0]];
        domLuma = Math.max(40, 0.299 * domCol[0] + 0.587 * domCol[1] + 0.114 * domCol[2]);
      }
    }
  }

  const [tr, tg, tb] = TEAM_PAINT_RGB[teamColor];
  const [sr, sg, sb] = TEAM_STRIPE_RGB[teamColor];

  // Pass 2: repaint 86-97% of the car body in bold metallic team paint + clean non-clashing WRC stripes
  for (let y = 0; y < size; y++) {
    const inFascia = y < topBandY;
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const mx = Math.max(r, g, b);
      const mn = Math.min(r, g, b);
      const sat = mx - mn;

      // Always preserve black/charcoal bumpers, panel seams, hood vents, window borders, truck bed & racing digits!
      if (mx < 105 && sat < 44) continue;

      // Preserve headlights, amber blinkers & crimson taillights in the top fascia UV band!
      if (inFascia) {
        const isTail = r > 135 && g < 78 && b < 78;
        const isAmber = r > 175 && g > 105 && b < 55;
        const isHeadlightLens = x < size * 0.5 && y > size * 0.135 && y < size * 0.21 && r > 205 && g > 195 && b < 195;
        if (isTail || isAmber || isHeadlightLens) continue;
      }

      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const isDomColored = domCol !== null && Math.hypot(r - domCol[0], g - domCol[1], b - domCol[2]) < 92;
      const isNeutralLight = sat < 46 && mx >= 105;

      if (isDomColored) {
        // Dominant colored body paint (e.g. WRC Hatch cobalt, 90s Sedan teal) -> bold full-body team paint!
        const shade = Math.max(0.76, Math.min(1.16, luma / domLuma));
        data[i] = Math.min(255, Math.round(tr * shade));
        data[i + 1] = Math.min(255, Math.round(tg * shade));
        data[i + 2] = Math.min(255, Math.round(tb * shade));
      } else if (paintNeutralBody && isNeutralLight) {
        // White/silver main body panels (or two-tone secondary panels) -> bold full-body team paint!
        const tone = domCol !== null ? 0.84 : 1.0;
        const shade = Math.max(0.76, Math.min(1.16, luma / neutralMeanLuma));
        data[i] = Math.min(255, Math.round(tr * tone * shade));
        data[i + 1] = Math.min(255, Math.round(tg * tone * shade));
        data[i + 2] = Math.min(255, Math.round(tb * tone * shade));
      } else if (isNeutralLight) {
        // Small crisp white door number plates (e.g. 90s Sedan #62) -> keep crisp white!
        continue;
      } else {
        // Secondary livery accent stripe (orange/green/blue/red stripes) -> clean non-clashing WRC stripe!
        const stripeShade = Math.max(0.78, Math.min(1.12, luma / 145));
        data[i] = Math.min(255, Math.round(sr * stripeShade));
        data[i + 1] = Math.min(255, Math.round(sg * stripeShade));
        data[i + 2] = Math.min(255, Math.round(sb * stripeShade));
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  paintedTexCache.set(cacheKey, tex);
  return tex;
}

function loadRallyCarByFileId(fileId: string): Promise<LoadedRallyAsset | null> {
  const existing = modelCache.get(fileId);
  if (existing) return existing;

  const p = new Promise<LoadedRallyAsset | null>((resolve) => {
    const bodyUrl = `./models/rally/${fileId}_body.webp`;
    const bodyTex = sharedTexLoader.load(bodyUrl);
    bodyTex.flipY = false;
    bodyTex.colorSpace = THREE.SRGBColorSpace;
    bodyTex.anisotropy = 8;

    const wheelTex = sharedTexLoader.load(`./models/rally/${fileId}_wheel.webp`);
    wheelTex.flipY = false;
    wheelTex.colorSpace = THREE.SRGBColorSpace;
    wheelTex.anisotropy = 8;

    Promise.all([
      loadHtmlImage(bodyUrl),
      new Promise<THREE.Object3D | null>((res) => {
        sharedLoader.load(
          `./models/rally/${fileId}.glb`,
          (gltf) => res(gltf.scene),
          undefined,
          (err) => {
            console.warn(`[carModelLoader] Failed to load ./models/rally/${fileId}.glb:`, err);
            res(null);
          },
        );
      }),
    ]).then(([bodyImg, template]) => {
      if (!template) {
        resolve(null);
        return;
      }
      resolve({ template, bodyImg, bodyTex, wheelTex });
    });
  });

  modelCache.set(fileId, p);
  return p;
}

/** Preload all 5 authentic rally cars in parallel */
export function preloadAllRallyCars(): Promise<Array<LoadedRallyAsset | null>> {
  return Promise.all(RALLY_CAR_CATALOG.map((entry) => loadRallyCarByFileId(entry.fileId)));
}

/**
 * Mounts (or live-swaps!) one of the 5 real 3D Rally Car .glb models with bold full-body
 * WRC team paint (Red, Blue, Yellow, or Green), automotive clearcoat, spinning/steering wheels & hinged damage!
 */
export async function applyRallyCarModelToRig(
  rig: RallyCarRig,
  catalogIdx: number,
  isGhost: boolean,
  teamColor?: CarColorKey,
): Promise<void> {
  const safeIdx = ((catalogIdx % RALLY_CAR_CATALOG.length) + RALLY_CAR_CATALOG.length) % RALLY_CAR_CATALOG.length;
  const entry = RALLY_CAR_CATALOG[safeIdx];
  const asset = await loadRallyCarByFileId(entry.fileId);
  if (!asset) return;

  // Remove previous mounted real model if hot-swapping cars on the title screen!
  if (rig.realModelHolder && rig.realModelHolder.parent) {
    rig.realModelHolder.parent.remove(rig.realModelHolder);
    rig.realModelHolder = undefined;
  }

  const carModel = asset.template.clone(true);
  const ghostOpts = isGhost
    ? { transparent: true, opacity: 0.42, depthWrite: false }
    : {};

  const finalBodyTex =
    !isGhost && teamColor
      ? getTeamPaintedBodyTexture(entry.fileId, asset.bodyImg, asset.bodyTex, teamColor)
      : asset.bodyTex;

  // Studio automotive clearcoat body material using the full-body painted WRC rally livery!
  const bodyMat = isGhost
    ? new THREE.MeshStandardMaterial({
        color: 0x62efff,
        roughness: 0.2,
        metalness: 0.15,
        ...ghostOpts,
      })
    : new THREE.MeshPhysicalMaterial({
        map: finalBodyTex,
        roughness: 0.22,
        metalness: 0.26,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.55,
      });

  const wheelMat = isGhost
    ? new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, ...ghostOpts })
    : new THREE.MeshStandardMaterial({
        map: asset.wheelTex,
        roughness: 0.58,
        metalness: 0.32,
        envMapIntensity: 1.25,
      });

  const glassMat = isGhost
    ? new THREE.MeshStandardMaterial({ color: 0x99f6ff, roughness: 0.08, ...ghostOpts })
    : new THREE.MeshPhysicalMaterial({
        color: 0x0c192e,
        roughness: 0.04,
        metalness: 0.85,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.0,
      });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xdbe5f2,
    roughness: 0.16,
    metalness: 0.92,
    envMapIntensity: 1.7,
    ...ghostOpts,
  });

  const blackTrimMat = new THREE.MeshStandardMaterial({
    color: 0x181c24,
    roughness: 0.55,
    metalness: 0.3,
    ...ghostOpts,
  });

  const upgradeMat = (m: THREE.Material): THREE.Material => {
    const name = (m.name || '').toLowerCase();
    if (name === 'shadow') {
      const sm = m.clone() as THREE.MeshStandardMaterial;
      sm.transparent = true;
      sm.depthWrite = false;
      sm.opacity = isGhost ? 0 : 0.72;
      return sm;
    }
    if (isGhost) return bodyMat;
    if (name === 'body' || name === 'paint' || name === 'secondary') return bodyMat;
    if (name === 'wheel') return wheelMat;
    if (name === 'glass') return glassMat;
    if (name === 'chrome') return chromeMat;
    if (name === 'black' || name === 'housing' || name === 'interior' || name === 'seat' || name === 'headliner') {
      return blackTrimMat;
    }
    if (name === 'headlights' || name === 'lamp') return rig.leftHeadlightMat;
    if (name === 'taillights') return rig.brakeLightMat;
    return bodyMat;
  };

  carModel.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const isShadow = obj.name.toLowerCase() === 'shadow';
    obj.castShadow = !isGhost && !isShadow;
    obj.receiveShadow = !isGhost && !isShadow;
    if (isShadow) {
      obj.renderOrder = 1;
      obj.visible = !isGhost;
    }

    // Hide the stock GLB's tiny sticking-out single straw exhaust pipe (replaced below by flush twin oval WRC tips!)
    const singleMat = Array.isArray(obj.material) ? null : obj.material;
    if (singleMat && (singleMat.name || '').toLowerCase() === 'chrome') {
      obj.geometry.computeBoundingBox();
      const bb = obj.geometry.boundingBox;
      if (bb && bb.max.z < -1.4 && bb.max.y < 0.55) {
        obj.visible = false;
        return;
      }
    }

    if (Array.isArray(obj.material)) {
      obj.material = obj.material.map(upgradeMat);
    } else if (obj.material) {
      obj.material = upgradeMat(obj.material);
    }
  });

  // Hide placeholder procedural bricks while preserving lights/flames/beams
  for (const child of rig.body.children) {
    if (
      child === rig.headlightBeam ||
      child === rig.exhaustFlameL ||
      child === rig.exhaustFlameR ||
      child === rig.headlightFlareL ||
      child === rig.headlightFlareR ||
      child === rig.tailGlowL ||
      child === rig.tailGlowR
    ) {
      continue;
    }
    child.visible = false;
  }
  for (const wa of rig.wheelAssemblies) {
    wa.pivot.visible = false;
    wa.spring.visible = false;
    wa.strut.visible = false;
    wa.wishbone.visible = false;
  }

  // Rally Fleet GLBs face +Z with +X = left -> rotate +90 deg around Y to face +X with -Z = left!
  const modelHolder = new THREE.Group();
  modelHolder.rotation.y = Math.PI * 0.5;
  modelHolder.scale.setScalar(entry.scale);
  modelHolder.add(carModel);

  // Mount two sleek flush-integrated OVAL dark exhaust tips neatly under the rear diffuser!
  if (!isGhost) {
    const [exR, eyR, ezR] = entry.exhaustPos;
    const mouthZ = exR / entry.scale;
    const tipY = eyR / entry.scale;
    const tipX = ezR / entry.scale;

    const darkExhaustRimMat = new THREE.MeshStandardMaterial({
      color: 0x3c434f,
      roughness: 0.34,
      metalness: 0.86,
      envMapIntensity: 1.3,
    });
    const darkExhaustBoreMat = new THREE.MeshStandardMaterial({
      color: 0x090a0d,
      roughness: 0.95,
      metalness: 0.08,
    });

    const ovalOuterGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.15, 20, 1, true);
    ovalOuterGeo.rotateX(Math.PI * 0.5);
    const ovalLipGeo = new THREE.TorusGeometry(0.102, 0.013, 10, 22);
    const ovalBoreGeo = new THREE.CircleGeometry(0.095, 20);
    ovalBoreGeo.rotateY(Math.PI);

    for (const side of [-1, 1]) {
      const tipGroup = new THREE.Group();
      tipGroup.position.set(side * tipX, tipY, mouthZ);
      // Wide horizontal oval profile (sports/WRC twin oval exhaust tips, flush with the rear bumper!)
      tipGroup.scale.set(1.26, 0.66, 1.0);

      const sleeve = new THREE.Mesh(ovalOuterGeo, darkExhaustRimMat);
      sleeve.position.z = 0.072; // Tucked cleanly inside the rear bumper apron!
      tipGroup.add(sleeve);

      const lip = new THREE.Mesh(ovalLipGeo, darkExhaustRimMat);
      lip.position.z = -0.004;
      tipGroup.add(lip);

      const bore = new THREE.Mesh(ovalBoreGeo, darkExhaustBoreMat);
      bore.position.z = 0.03;
      tipGroup.add(bore);

      modelHolder.add(tipGroup);
    }
  }

  rig.body.add(modelHolder);
  rig.realModelHolder = modelHolder;
  rig.realModelScale = entry.scale;

  // Wire up real 3D rally wheels (Wheel_FL, Wheel_FR, Wheel_RL, Wheel_RR) for spinning & front steering!
  const realSpinWheels: THREE.Object3D[] = [];
  const realFrontSteerPivots: THREE.Group[] = [];
  const wheelNames = ['Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR'] as const;

  for (const wName of wheelNames) {
    const wObj = carModel.getObjectByName(wName);
    if (!wObj || !wObj.parent) continue;
    if (wName === 'Wheel_FL' || wName === 'Wheel_FR') {
      const steerPivot = new THREE.Group();
      steerPivot.position.copy(wObj.position);
      wObj.parent.add(steerPivot);
      wObj.position.set(0, 0, 0);
      steerPivot.add(wObj);
      realFrontSteerPivots.push(steerPivot);
    }
    realSpinWheels.push(wObj);
  }
  rig.realSpinWheels = realSpinWheels;
  rig.realFrontSteerPivots = realFrontSteerPivots;

  // Hook hinged real rally car Hood & Doors for authentic crash/damage flapping!
  rig.realHoodPivot = carModel.getObjectByName('Hood') ?? undefined;
  rig.realDoorLPivot = carModel.getObjectByName('Door_L') ?? undefined;
  rig.realDoorRPivot = carModel.getObjectByName('Door_R') ?? undefined;

  // Align NFS exhaust flames, anamorphic headlight/taillight flares & headlight cone cleanly to this rally model!
  rig.body.add(
    rig.exhaustFlameL,
    rig.exhaustFlameR,
    rig.headlightFlareL,
    rig.headlightFlareR,
    rig.tailGlowL,
    rig.tailGlowR,
  );
  const [ex, ey, ez] = entry.exhaustPos;
  rig.exhaustFlameL.position.set(ex, ey, -ez);
  rig.exhaustFlameR.position.set(ex, ey, ez);

  const [tx, ty, tz] = entry.tailPos;
  rig.tailGlowL.position.set(tx, ty, -tz);
  rig.tailGlowR.position.set(tx, ty, tz);

  const [hx, hy, hz] = entry.headPos;
  rig.headlightFlareL.position.set(hx, hy, -hz);
  rig.headlightFlareR.position.set(hx, hy, hz);
  rig.headlightBeam.position.set(20.5, hy, 0);

  rig.hasRealModel = true;
}
