import * as THREE from 'three';
import { POWERUP_DEFS } from '../config/powerups';
import { BiomeType, PowerUpKind, WORLD_HEIGHT, WORLD_WIDTH } from '../types';
import type { BiomeAtmosphere } from './sceneBuilders';

/** Deterministic fast 2D hash in [0, 1) */
function hash2(x: number, y: number, seed = 1337): number {
  let n = (Math.floor(x) * 374761393 + Math.floor(y) * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Smooth 2D value noise */
function valueNoise2D(x: number, y: number, seed = 101): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const aa = hash2(xi, yi, seed);
  const ba = hash2(xi + 1, yi, seed);
  const ab = hash2(xi, yi + 1, seed);
  const bb = hash2(xi + 1, yi + 1, seed);
  return (aa * (1 - u) + ba * u) * (1 - v) + (ab * (1 - u) + bb * u) * v;
}

/** Multi-octave ridged multifractal noise for realistic sculpted mountain ridges */
function ridgedFbm(x: number, y: number, octaves = 5, seed = 77): number {
  let sum = 0;
  let amp = 0.55;
  let freq = 1.0;
  let weight = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = valueNoise2D(x * freq, y * freq, seed + i * 31);
    let signal = 1.0 - Math.abs(n * 2.0 - 1.0);
    signal = signal * signal * weight;
    weight = Math.max(0.15, Math.min(1.0, signal * 1.8));
    sum += signal * amp;
    norm += amp;
    freq *= 2.08;
    amp *= 0.48;
  }
  return sum / Math.max(1e-4, norm);
}

/** Seamless periodic 2D value noise (tiles cleanly across [0, period)) */
function periodicNoise2D(x: number, y: number, period: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % period) + period) % period;
  const y0 = ((yi % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y1 = (y0 + 1) % period;
  const aa = hash2(x0, y0, seed);
  const ba = hash2(x1, y0, seed);
  const ab = hash2(x0, y1, seed);
  const bb = hash2(x1, y1, seed);
  return (aa * (1 - u) + ba * u) * (1 - v) + (ab * (1 - u) + bb * u) * v;
}

/**
 * Generates seamless 512x512 studio micro-detail textures (albedo grain + tangent normal map)
 * so close-up gravel, asphalt, dirt, and turf have crisp aggregate texture instead of blurry pixels!
 */
export function createGroundDetailTextures(): {
  detailAlbedoTex: THREE.CanvasTexture;
  detailNormalTex: THREE.CanvasTexture;
} {
  const size = 256;
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const n1 = periodicNoise2D(u * 8, v * 8, 8, 17);
      const n2 = periodicNoise2D(u * 16, v * 16, 16, 43);
      const n3 = periodicNoise2D(u * 32, v * 32, 32, 89);
      const n4 = periodicNoise2D(u * 64, v * 64, 64, 151);
      // Crisp micro-pebble & asphalt aggregate grain
      const pebble = hash2(x, y, 211) > 0.93 ? 0.28 : 0.0;
      heights[y * size + x] = n1 * 0.34 + n2 * 0.28 + n3 * 0.22 + n4 * 0.16 + pebble;
    }
  }

  // Albedo/micro-contrast map centered around neutral gray (128)
  const aCan = document.createElement('canvas');
  aCan.width = size;
  aCan.height = size;
  const aCtx = aCan.getContext('2d')!;
  const aImg = aCtx.createImageData(size, size);

  // Tangent-space Normal Map derived from central differences
  const nCan = document.createElement('canvas');
  nCan.width = size;
  nCan.height = size;
  const nCtx = nCan.getContext('2d')!;
  const nImg = nCtx.createImageData(size, size);

  const strength = 2.8;
  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const idx = y * size + x;
      const o = idx * 4;

      const h = heights[idx];
      const grainVal = Math.max(0, Math.min(255, Math.round(128 + (h - 0.52) * 115)));
      aImg.data[o] = grainVal;
      aImg.data[o + 1] = grainVal;
      aImg.data[o + 2] = grainVal;
      aImg.data[o + 3] = 255;

      const dx = (heights[y * size + xp] - heights[y * size + xm]) * strength;
      const dy = (heights[yp * size + x] - heights[ym * size + x]) * strength;
      const invLen = 1 / Math.hypot(-dx, -dy, 1.0);
      nImg.data[o] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      nImg.data[o + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      nImg.data[o + 2] = Math.round((invLen * 0.5 + 0.5) * 255);
      nImg.data[o + 3] = 255;
    }
  }
  aCtx.putImageData(aImg, 0, 0);
  nCtx.putImageData(nImg, 0, 0);

  const detailAlbedoTex = new THREE.CanvasTexture(aCan);
  detailAlbedoTex.wrapS = THREE.RepeatWrapping;
  detailAlbedoTex.wrapT = THREE.RepeatWrapping;
  detailAlbedoTex.minFilter = THREE.LinearMipmapLinearFilter;
  detailAlbedoTex.magFilter = THREE.LinearFilter;

  const detailNormalTex = new THREE.CanvasTexture(nCan);
  detailNormalTex.wrapS = THREE.RepeatWrapping;
  detailNormalTex.wrapT = THREE.RepeatWrapping;
  detailNormalTex.minFilter = THREE.LinearMipmapLinearFilter;
  detailNormalTex.magFilter = THREE.LinearFilter;

  return { detailAlbedoTex, detailNormalTex };
}

let cachedPhotoGrassTex: THREE.Texture | null = null;
let cachedWaterNormTex: THREE.Texture | null = null;

function getPhotoGrassTexture(): THREE.Texture {
  if (cachedPhotoGrassTex) return cachedPhotoGrassTex;
  const loader = new THREE.TextureLoader();
  const tex = loader.load('./textures/grass_diff.jpg');
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedPhotoGrassTex = tex;
  return tex;
}

function getPhotoWaterNormalTexture(): THREE.Texture {
  if (cachedWaterNormTex) return cachedWaterNormTex;
  const loader = new THREE.TextureLoader();
  const tex = loader.load('./textures/water_norm.jpg');
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  cachedWaterNormTex = tex;
  return tex;
}

/**
 * True Multi-Surface GPU PBR Splatting Shader:
 * Blends real photographic grass (`grass_diff.jpg`), crisp multi-scale gravel aggregate & asphalt grain,
 * animated Fresnel water crossings (`water_norm.jpg`), glossy rain-slicked wet tarmac,
 * iridescent mirror-black oil slicks, wet rutted mud bogs, and sparkling alpine snow/ice!
 */
export function enhanceGroundMaterialWithDetail(
  mat: THREE.MeshStandardMaterial,
  detailAlbedoTex: THREE.CanvasTexture,
  detailNormalTex: THREE.CanvasTexture,
  surfaceMaskTex?: THREE.DataTexture,
  sharedUniforms?: { uTime: THREE.IUniform },
  hazardMaskTex?: THREE.DataTexture,
): void {
  const photoGrassTex = getPhotoGrassTexture();
  const waterNormTex = getPhotoWaterNormalTexture();
  const timeUniform = sharedUniforms?.uTime ?? { value: 0 };

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uDetailTex = { value: detailAlbedoTex };
    shader.uniforms.uDetailNorm = { value: detailNormalTex };
    shader.uniforms.uPhotoGrass = { value: photoGrassTex };
    shader.uniforms.uWaterNorm = { value: waterNormTex };
    shader.uniforms.uTime = timeUniform;
    shader.uniforms.uHasMask = { value: surfaceMaskTex ? 1.0 : 0.0 };
    shader.uniforms.uSurfMask = { value: surfaceMaskTex ?? detailAlbedoTex };
    shader.uniforms.uHasHazard = { value: hazardMaskTex ? 1.0 : 0.0 };
    shader.uniforms.uHazardMask = { value: hazardMaskTex ?? detailAlbedoTex };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vStudioWorldPos;
        varying vec2 vStudioGroundUv;`,
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vStudioWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vStudioGroundUv = uv;`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uDetailTex;
        uniform sampler2D uDetailNorm;
        uniform sampler2D uPhotoGrass;
        uniform sampler2D uWaterNorm;
        uniform sampler2D uSurfMask;
        uniform sampler2D uHazardMask;
        uniform float uHasMask;
        uniform float uHasHazard;
        uniform float uTime;
        varying vec3 vStudioWorldPos;
        varying vec2 vStudioGroundUv;`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        vec4 sMask = uHasMask > 0.5 ? texture2D(uSurfMask, vStudioGroundUv) : vec4(1.0, 0.0, 0.0, 0.0);
        vec4 hMask = uHasHazard > 0.5 ? texture2D(uHazardMask, vStudioGroundUv) : vec4(0.0);
        // sMask: r = grass/offtrack, g = gravel/mud, b = tarmac, a = wetTarmac
        // hMask: r = water, g = mud, b = oil, a = snow/ice
        float camDist = length(vViewPosition);
        float detailFade = 1.0 - smoothstep(180.0, 680.0, camDist);
        vec3 studioViewDir = normalize(cameraPosition - vStudioWorldPos);

        // 1. High-resolution dual-scale photographic grass splatting on hillsides & infields (masked away from snow!)
        vec3 pGrass1 = texture2D(uPhotoGrass, vStudioWorldPos.xz * 0.028).rgb;
        vec3 pGrass2 = texture2D(uPhotoGrass, vStudioWorldPos.xz * 0.0085 + vec2(0.41, 0.27)).rgb;
        vec3 photoGrass = pGrass1 * 0.62 + pGrass2 * 0.38;
        float gLuma = dot(photoGrass, vec3(0.299, 0.587, 0.114));
        vec3 grassMod = mix(diffuseColor.rgb * (0.62 + gLuma * 0.95), photoGrass * 0.92, 0.28 * step(diffuseColor.r, diffuseColor.g * 0.95));
        float grassWeight = sMask.r * (1.0 - hMask.a);
        diffuseColor.rgb = mix(diffuseColor.rgb, grassMod, grassWeight * (0.35 + 0.65 * detailFade));

        // 2. Crisp multi-scale packed gravel pebbles & weathered asphalt micro-grain on roads!
        vec2 dUv1 = vStudioWorldPos.xz * 0.072;
        vec2 dUv2 = vStudioWorldPos.xz * 0.021 + vec2(0.37, 0.71);
        float g1 = texture2D(uDetailTex, dUv1).r;
        float g2 = texture2D(uDetailTex, dUv2).r;
        float micro = (g1 * 0.68 + g2 * 0.32) - 0.5;
        float dryRoadGrain = (sMask.g * 0.48 + sMask.b * 0.26 + grassWeight * 0.16) * (1.0 - max(hMask.r, hMask.b));
        diffuseColor.rgb *= (1.0 + micro * dryRoadGrain * detailFade);

        // 3. Rain-soaked Wet Tarmac puddles (organic darkened glossy reflection zones)
        float wetPuddle = 0.0;
        if (sMask.a > 0.04) {
          float pNoise = sin(vStudioWorldPos.x * 0.055 + cos(vStudioWorldPos.z * 0.045) * 1.6) * 0.5 + 0.5;
          wetPuddle = sMask.a * smoothstep(0.36, 0.72, pNoise);
          diffuseColor.rgb *= (1.0 - wetPuddle * 0.28);
        }

        // 4. Wet Mud Bogs (rich organic wet clay + standing dark glossy mud pools)
        float mudPool = 0.0;
        if (hMask.g > 0.03) {
          float mNoise = sin(vStudioWorldPos.x * 0.09 + vStudioWorldPos.z * 0.07) * 0.5 +
                         cos(vStudioWorldPos.x * 0.06 - vStudioWorldPos.z * 0.11) * 0.5;
          mudPool = hMask.g * smoothstep(0.10, 0.58, mNoise);
          vec3 wetClay = vec3(0.11, 0.068, 0.038);
          vec3 mudWater = vec3(0.055, 0.040, 0.026);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(wetClay, mudWater, mudPool), hMask.g * 0.72);
        }

        // 5. Realistic Animated Fresnel Water Crossings & Puddles (wet darkened shoreline + translucent depth!)
        if (hMask.r > 0.02) {
          // Darken surrounding gravel/tarmac bank right at water edge
          float wetBank = smoothstep(0.02, 0.32, hMask.r) * (1.0 - smoothstep(0.38, 0.72, hMask.r));
          diffuseColor.rgb *= (1.0 - wetBank * 0.42);

          float waterMask = smoothstep(0.20, 0.62, hMask.r);
          vec3 wn1 = texture2D(uWaterNorm, vStudioWorldPos.xz * 0.024 + vec2(uTime * 0.055, uTime * 0.035)).rgb;
          vec3 wn2 = texture2D(uWaterNorm, vStudioWorldPos.xz * 0.042 - vec2(uTime * 0.042, -uTime * 0.062)).rgb;
          float ripple = clamp((wn1.r + wn2.g) * 0.5, 0.0, 1.0);
          float fresnel = pow(1.0 - clamp(studioViewDir.y, 0.0, 1.0), 2.4);
          vec3 shallowCol = mix(diffuseColor.rgb * 0.52, vec3(0.05, 0.17, 0.23), 0.72);
          vec3 deepCol = vec3(0.03, 0.12, 0.20);
          vec3 skyTint = vec3(0.34, 0.56, 0.74);
          vec3 waterCol = mix(shallowCol, deepCol, smoothstep(0.35, 0.92, hMask.r));
          waterCol = mix(waterCol, skyTint, fresnel * 0.58);
          waterCol += vec3(0.45, 0.66, 0.80) * pow(ripple, 6.0) * 0.42;
          diffuseColor.rgb = mix(diffuseColor.rgb, waterCol, waterMask * 0.92);
        }

        // 6. Mirror-Gloss Pitch-Black Crude Oil Slick with True Thin-Film Rainbow Iridescence!
        if (hMask.b > 0.02) {
          float oilEdge = smoothstep(0.04, 0.36, hMask.b);
          float oilCore = smoothstep(0.24, 0.64, hMask.b);
          // Damp oily stain right outside the pool
          diffuseColor.rgb *= (1.0 - oilEdge * 0.45);
          float swirl = sin(vStudioWorldPos.x * 0.16 + cos(vStudioWorldPos.z * 0.14 + uTime * 0.22) * 2.4) * 1.4
                      + cos(vStudioWorldPos.z * 0.18 - vStudioWorldPos.x * 0.11) * 1.1;
          float viewShift = (1.0 - clamp(studioViewDir.y, 0.0, 1.0)) * 4.2;
          float phase = swirl + viewShift;
          vec3 irid = 0.5 + 0.5 * cos(phase + vec3(0.0, 2.094, 4.188));
          vec3 oilCol = mix(vec3(0.015, 0.016, 0.022), irid * vec3(0.28, 0.30, 0.36), 0.36 + 0.34 * (1.0 - clamp(studioViewDir.y, 0.0, 1.0)));
          diffuseColor.rgb = mix(diffuseColor.rgb, oilCol, oilCore * 0.96);
        }

        // 7. Crisp Sparkling Snow & Ice Glaze
        if (hMask.a > 0.04) {
          float sparkle = pow(max(0.0, g1 * g2), 4.0) * 0.28 * detailFade;
          diffuseColor.rgb += vec3(0.75, 0.88, 1.0) * sparkle * hMask.a;
        }

        // Subtle organic sunlit hillside macro-variation
        float macroVar = sin(vStudioWorldPos.x * 0.017) * cos(vStudioWorldPos.z * 0.021);
        diffuseColor.rgb *= (1.0 + macroVar * 0.04);`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        {
          vec4 rSurf = uHasMask > 0.5 ? texture2D(uSurfMask, vStudioGroundUv) : vec4(1.0, 0.0, 0.0, 0.0);
          vec4 rHaz = uHasHazard > 0.5 ? texture2D(uHazardMask, vStudioGroundUv) : vec4(0.0);
          // Mirror-smooth water (0.06), crude oil (0.05), wet mud pools (0.16), wet tarmac (0.18), glazed snow (0.24)
          if (rSurf.a > 0.04) {
            float pN = sin(vStudioWorldPos.x * 0.055 + cos(vStudioWorldPos.z * 0.045) * 1.6) * 0.5 + 0.5;
            roughnessFactor = mix(roughnessFactor, 0.16, rSurf.a * smoothstep(0.32, 0.72, pN));
          }
          if (rHaz.g > 0.04) {
            float mN = sin(vStudioWorldPos.x * 0.09 + vStudioWorldPos.z * 0.07) * 0.5 +
                       cos(vStudioWorldPos.x * 0.06 - vStudioWorldPos.z * 0.11) * 0.5;
            roughnessFactor = mix(roughnessFactor, mix(0.72, 0.14, smoothstep(0.10, 0.58, mN)), rHaz.g);
          }
          if (rHaz.a > 0.04) {
            roughnessFactor = mix(roughnessFactor, 0.24, rHaz.a * 0.75);
          }
          if (rHaz.r > 0.06) {
            roughnessFactor = mix(roughnessFactor, 0.06, smoothstep(0.18, 0.58, rHaz.r));
          }
          if (rHaz.b > 0.06) {
            roughnessFactor = mix(roughnessFactor, 0.045, smoothstep(0.20, 0.56, rHaz.b));
          }
        }`,
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
        {
          vec4 mSurf = uHasMask > 0.5 ? texture2D(uSurfMask, vStudioGroundUv) : vec4(1.0, 0.0, 0.0, 0.0);
          vec4 mHaz = uHasHazard > 0.5 ? texture2D(uHazardMask, vStudioGroundUv) : vec4(0.0);
          if (mSurf.a > 0.04) {
            metalnessFactor = max(metalnessFactor, mSurf.a * 0.24);
          }
          if (mHaz.r > 0.12) {
            metalnessFactor = mix(metalnessFactor, 0.28, smoothstep(0.18, 0.58, mHaz.r));
          }
          if (mHaz.b > 0.12) {
            metalnessFactor = mix(metalnessFactor, 0.62, smoothstep(0.20, 0.56, mHaz.b));
          }
        }`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        {
          vec4 nMask = uHasMask > 0.5 ? texture2D(uSurfMask, vStudioGroundUv) : vec4(1.0, 0.0, 0.0, 0.0);
          vec4 nHaz = uHasHazard > 0.5 ? texture2D(uHazardMask, vStudioGroundUv) : vec4(0.0);
          vec2 nUv1 = vStudioWorldPos.xz * 0.075;
          vec2 nUv2 = vStudioWorldPos.xz * 0.024 + vec2(0.19, 0.53);
          vec3 tn1 = texture2D(uDetailNorm, nUv1).xyz * 2.0 - 1.0;
          vec3 tn2 = texture2D(uDetailNorm, nUv2).xyz * 2.0 - 1.0;
          vec2 dXY = (tn1.xy * 0.68 + tn2.xy * 0.32) * (0.30 + nMask.g * 0.34);
          // Flatten gravel micro-grain inside glossy oil slicks & smooth water ripples
          if (nHaz.r > 0.10) {
            vec3 wn1 = texture2D(uWaterNorm, vStudioWorldPos.xz * 0.026 + vec2(uTime * 0.06, uTime * 0.04)).xyz * 2.0 - 1.0;
            vec3 wn2 = texture2D(uWaterNorm, vStudioWorldPos.xz * 0.044 - vec2(uTime * 0.04, -uTime * 0.06)).xyz * 2.0 - 1.0;
            dXY = mix(dXY, (wn1.xy + wn2.xy) * 0.28, smoothstep(0.16, 0.56, nHaz.r));
          }
          if (nHaz.b > 0.10) {
            vec3 on = texture2D(uWaterNorm, vStudioWorldPos.xz * 0.032 + vec2(uTime * 0.008, -uTime * 0.006)).xyz * 2.0 - 1.0;
            dXY = mix(dXY, on.xy * 0.08, smoothstep(0.18, 0.56, nHaz.b));
          }
          float nFade = 1.0 - smoothstep(140.0, 480.0, length(vViewPosition));
          vec3 viewPerturb = (viewMatrix * vec4(dXY.x, 0.0, dXY.y, 0.0)).xyz;
          normal = normalize(normal + viewPerturb * nFade);
        }`,
      );
  };
  mat.customProgramCacheKey = () =>
    hazardMaskTex ? 'studio-ground-splat-v5-haz' : surfaceMaskTex ? 'studio-ground-splat-v5' : 'studio-ground-skirt-v5';
}

/**
 * Soft radial ground contact-shadow texture (ambient occlusion blob under cars, trees, buildings & rocks).
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.08, size * 0.5, size * 0.5, size * 0.49);
  grad.addColorStop(0.0, 'rgba(6, 10, 18, 0.72)');
  grad.addColorStop(0.45, 'rgba(6, 10, 18, 0.42)');
  grad.addColorStop(0.78, 'rgba(6, 10, 18, 0.12)');
  grad.addColorStop(1.0, 'rgba(6, 10, 18, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Generates crisp automotive motorsport racing livery texture (racing stripes, WRC sponsor blocks, racing number).
 */
export function createCarLiveryTexture(
  primaryHex: string,
  accentHex: string,
  carNumber: string,
): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Rich metallic base coat
  ctx.fillStyle = primaryHex;
  ctx.fillRect(0, 0, w, h);

  // Subtle metallic paint flake sheen
  const sheen = ctx.createLinearGradient(0, 0, w, h);
  sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.14)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Bold dual WRC center racing stripes
  ctx.fillStyle = accentHex;
  ctx.fillRect(w * 0.39, 0, w * 0.09, h);
  ctx.fillRect(w * 0.52, 0, w * 0.09, h);

  // Thin crisp dark pinstripe border
  ctx.fillStyle = '#0e131f';
  ctx.fillRect(w * 0.375, 0, w * 0.014, h);
  ctx.fillRect(w * 0.611, 0, w * 0.014, h);

  // Dynamic diagonal side rally chevrons
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.lineTo(w * 0.32, h * 0.48);
  ctx.lineTo(w * 0.32, h * 0.64);
  ctx.lineTo(0, h * 0.78);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(w, h * 0.62);
  ctx.lineTo(w * 0.68, h * 0.48);
  ctx.lineTo(w * 0.68, h * 0.64);
  ctx.lineTo(w, h * 0.78);
  ctx.closePath();
  ctx.fill();

  // Official rally white number plate box on center hood/roof
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(w * 0.36, h * 0.36, w * 0.28, h * 0.22);
  ctx.fillStyle = '#111827';
  ctx.fillRect(w * 0.36, h * 0.36, w * 0.28, h * 0.045);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(w * 0.36, h * 0.405, w * 0.28, h * 0.016);

  ctx.fillStyle = '#0f172a';
  ctx.font = '900 76px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(carNumber, w * 0.5, h * 0.505);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Physical Atmospheric Scattering Sky Dome with real-time drifting volumetric FBM clouds,
 * sun corona, starfield at night, and animated Aurora Borealis curtains!
 */
export function createStudioSkyDome(
  biome: BiomeType,
  atmo: BiomeAtmosphere,
): {
  mesh: THREE.Mesh;
  uniforms: Record<string, THREE.IUniform>;
  dispose: () => void;
} {
  const sunDir = new THREE.Vector3(atmo.sunDir[0], atmo.sunDir[1], atmo.sunDir[2]).normalize();
  const isNight = biome === 'midnight' || biome === 'aurora' || biome === 'volcano' || biome === 'monte';
  const isAurora = biome === 'aurora';
  const isOvercast = biome === 'highland' || biome === 'jungle' || biome === 'glacier';

  const uniforms: Record<string, THREE.IUniform> = {
    uTime: { value: 0 },
    uZenith: { value: new THREE.Color(atmo.zenithHex) },
    uSky: { value: new THREE.Color(atmo.skyHex) },
    uHorizon: { value: new THREE.Color(atmo.horizonHex) },
    uFogColor: { value: new THREE.Color(atmo.fogHex) },
    uSunColor: { value: new THREE.Color(atmo.sunHex) },
    uSunDir: { value: sunDir },
    uCloudCover: { value: isOvercast ? 0.72 : isNight ? 0.25 : biome === 'sahara' ? 0.18 : 0.46 },
    uNightFactor: { value: isNight ? 1.0 : biome === 'sakura' ? 0.45 : 0.0 },
    uAuroraFactor: { value: isAurora ? 1.0 : 0.0 },
  };

  const geo = new THREE.SphereGeometry(2450, 48, 32);
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uSky;
      uniform vec3 uHorizon;
      uniform vec3 uFogColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uCloudCover;
      uniform float uNightFactor;
      uniform float uAuroraFactor;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.05 + vec2(1.7, 9.2);
          a *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float elev = clamp(dir.y, -0.2, 1.0);

        // Rich multi-band atmospheric scattering gradient
        float tMid = pow(max(elev, 0.0), 0.48);
        float tTop = pow(max(elev, 0.0), 1.35);
        vec3 col = mix(uHorizon, uSky, tMid);
        col = mix(col, uZenith, tTop);

        // Blend below-horizon seamlessly with fog color
        float belowH = smoothstep(0.03, -0.08, elev);
        col = mix(col, uFogColor, belowH);

        // Mie forward-scattering golden sun halo + crisp solar disc
        float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);
        float mieWide = pow(sunCos, 6.0) * 0.34;
        float mieTight = pow(sunCos, 48.0) * 0.55;
        float sunDisc = smoothstep(0.9985, 0.9996, sunCos) * 2.4;
        col += uSunColor * (mieWide + mieTight) * (1.0 - uNightFactor * 0.65);
        col += vec3(1.0, 0.97, 0.90) * sunDisc * (1.0 - uNightFactor * 0.5);

        // Twinkling crisp stars on night/twilight stages
        if (uNightFactor > 0.1 && elev > 0.04) {
          vec2 starUv = dir.xz / (elev + 0.32) * 140.0;
          vec2 cell = floor(starUv);
          float rnd = hash(cell);
          if (rnd > 0.992) {
            vec2 f = fract(starUv) - 0.5;
            float d = length(f);
            float twinkle = 0.65 + 0.35 * sin(uTime * 3.0 + rnd * 90.0);
            float star = smoothstep(0.28, 0.02, d) * twinkle * smoothstep(0.04, 0.25, elev);
            col += vec3(0.85, 0.93, 1.0) * star * uNightFactor * 1.4;
          }
        }

        // Animated flowing Aurora Borealis curtains for Lofoten Arctic Night
        if (uAuroraFactor > 0.1 && elev > 0.04) {
          vec2 aUv = dir.xz / (elev + 0.22);
          float wave = sin(aUv.x * 2.6 + uTime * 0.35 + fbm(aUv * 1.4 + uTime * 0.08) * 3.2);
          float ribbon = exp(-abs(wave) * 3.8) * smoothstep(0.05, 0.24, elev) * smoothstep(0.75, 0.22, elev);
          vec3 aurCol = mix(vec3(0.12, 0.98, 0.65), vec3(0.45, 0.32, 0.98), clamp(elev * 2.1, 0.0, 1.0));
          col += aurCol * ribbon * 0.72 * uAuroraFactor;
        }

        // Layered volumetric drifting cumulus clouds with sunlit warm rims!
        if (elev > 0.015) {
          vec2 cloudUv = dir.xz / (elev + 0.16) * 0.95;
          vec2 drift = vec2(uTime * 0.0085, uTime * 0.0035);
          float cBase = fbm(cloudUv * 1.65 + drift);
          float cDetail = fbm(cloudUv * 3.9 - drift * 1.4);
          float density = cBase * 0.72 + cDetail * 0.28;
          float thresh = 0.64 - uCloudCover * 0.32;
          float cloudMask = smoothstep(thresh, thresh + 0.24, density);
          // Fade clouds smoothly near horizon for clean aerial perspective
          cloudMask *= smoothstep(0.015, 0.16, elev);

          // Approximate sun self-shadowing across cloud puffs (bright top/sun side, cool soft underside)
          vec2 sunOff = normalize(uSunDir.xz + vec2(0.001)) * 0.085;
          float cTowardSun = fbm((cloudUv + sunOff) * 1.65 + drift);
          float lit = clamp((density - cTowardSun) * 2.8 + 0.58, 0.15, 1.0);
          vec3 cloudShadow = mix(uFogColor * 0.72, uZenith * 0.85, 0.35);
          vec3 cloudLit = mix(vec3(0.98, 0.98, 1.0), uSunColor * 1.12, 0.42);
          if (uNightFactor > 0.5) {
            cloudLit = mix(uHorizon * 0.9, uSunColor * 0.7, 0.4);
            cloudShadow = uZenith * 0.65;
          }
          // Bright silver-lining Mie rim when clouds pass near sun
          vec3 cloudCol = mix(cloudShadow, cloudLit, lit) + uSunColor * pow(sunCos, 8.0) * 0.35;
          col = mix(col, cloudCol, cloudMask * 0.88);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(WORLD_WIDTH * 0.5, 0, WORLD_HEIGHT * 0.5);
  return {
    mesh,
    uniforms,
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

/**
 * Animated GLSL Ocean / Coastal Sea Plane for Santorini, Lofoten Fjords, & Glacier Coastlines!
 * Features dual-layer animated wave normals, deep-to-turquoise depth gradient, shoreline white foam,
 * glistening Fresnel sky reflections, and a sparkling sun path!
 */
export function createStudioOceanSkirt(
  biome: BiomeType,
  atmo: BiomeAtmosphere,
): {
  mesh: THREE.Mesh;
  uniforms: Record<string, THREE.IUniform>;
  dispose: () => void;
} {
  const isAegean = biome === 'mediterranean';
  const deepCol = isAegean
    ? new THREE.Color(0x064278)
    : biome === 'aurora'
      ? new THREE.Color(0x092438)
      : new THREE.Color(0x133c59);
  const shallowCol = isAegean
    ? new THREE.Color(0x169cc4)
    : biome === 'aurora'
      ? new THREE.Color(0x1d6678)
      : new THREE.Color(0x418cb0);

  const uniforms: Record<string, THREE.IUniform> = {
    uTime: { value: 0 },
    uWaterNorm: { value: getPhotoWaterNormalTexture() },
    uDeepColor: { value: deepCol },
    uShallowColor: { value: shallowCol },
    uSkyColor: { value: new THREE.Color(atmo.skyHex) },
    uHorizonColor: { value: new THREE.Color(atmo.fogHex) },
    uSunColor: { value: new THREE.Color(atmo.sunHex) },
    uSunDir: { value: new THREE.Vector3(atmo.sunDir[0], atmo.sunDir[1], atmo.sunDir[2]).normalize() },
    uWorldSize: { value: new THREE.Vector2(WORLD_WIDTH, WORLD_HEIGHT) },
  };

  // Large ocean plane sitting just below coastal cliffs (y = -5.2 so island terrain sits proudly above the sea!)
  const geo = new THREE.PlaneGeometry(5200, 5200, 1, 1);
  geo.rotateX(-Math.PI * 0.5);

  const mat = new THREE.ShaderMaterial({
    uniforms,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uWaterNorm;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform vec2 uWorldSize;
      varying vec3 vWorldPos;

      void main() {
        vec2 wp = vWorldPos.xz;
        // Dual-layer scrolling real photographic ocean wave normal map!
        vec3 n1 = texture2D(uWaterNorm, wp * 0.0045 + vec2(uTime * 0.018, uTime * 0.011)).xyz * 2.0 - 1.0;
        vec3 n2 = texture2D(uWaterNorm, wp * 0.0095 + vec2(-uTime * 0.014, uTime * 0.022)).xyz * 2.0 - 1.0;
        vec3 nSum = n1 * 0.6 + n2 * 0.4;
        vec3 N = normalize(vec3(nSum.x * 0.42, 1.0, nSum.y * 0.42));

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(L + V);

        // Distance outside playable island rectangle [0..WORLD_WIDTH, 0..WORLD_HEIGHT]
        vec2 halfB = uWorldSize * 0.5;
        vec2 q = abs(wp - halfB) - halfB;
        float coastDist = length(max(q, 0.0));

        // Turquoise shallow coastal shoals transitioning into deep Aegean cobalt blue!
        float shallowMask = exp(-coastDist * 0.0065);
        vec3 waterCol = mix(uDeepColor, uShallowColor, shallowMask);

        // Fresnel sky reflection
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);
        fresnel = clamp(0.14 + fresnel * 0.78, 0.0, 0.92);
        vec3 reflCol = mix(uSkyColor, uHorizonColor, 0.45);
        vec3 col = mix(waterCol, reflCol, fresnel);

        // Sparkling photorealistic sun glitter path across wave crests
        float spec = pow(max(dot(N, H), 0.0), 180.0) * 2.2;
        float broadSpec = pow(max(dot(N, H), 0.0), 22.0) * 0.28;
        col += uSunColor * (spec + broadSpec);

        // Animated lacy coastal white foam rings near the cliff shoreline!
        float foamWave = sin(coastDist * 0.26 - uTime * 2.4 + nSum.x * 3.5);
        float foam = smoothstep(0.52, 0.9, foamWave) * exp(-coastDist * 0.032);
        float edgeFoam = exp(-coastDist * 0.14) * 0.88;
        col = mix(col, vec3(0.94, 0.98, 1.0), clamp(foam * 0.65 + edgeFoam, 0.0, 0.9));

        // Atmospheric horizon haze blend
        float dist = length(cameraPosition - vWorldPos);
        float fogF = smoothstep(420.0, 2150.0, dist);
        col = mix(col, uHorizonColor, fogF);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(WORLD_WIDTH * 0.5, -5.2, WORLD_HEIGHT * 0.5);
  return {
    mesh,
    uniforms,
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

/**
 * Replaces the basic 5-sided white pyramid cones with a sculpted 360-degree Multi-Layer Mountain Panorama!
 * Uses ridged multifractal fBM heightfields with elevation/slope PBR vertex colors & aerial perspective.
 */
export function createMountainPanorama(
  biome: BiomeType,
  atmo: BiomeAtmosphere,
  disposables: Array<{ dispose: () => void }>,
): THREE.Group {
  const group = new THREE.Group();
  const cx = WORLD_WIDTH * 0.5;
  const cz = WORLD_HEIGHT * 0.5;

  // Per-biome palette: lowland foothills, rocky cliff face, upper peak/snow/caldera cap
  const baseCol = new THREE.Color(atmo.skirtHex).lerp(new THREE.Color(atmo.mountainHex), 0.45);
  const rockCol = new THREE.Color(atmo.mountainHex);
  const peakCol = atmo.mountainSnowCap
    ? new THREE.Color(0xeef6ff)
    : biome === 'mediterranean'
      ? new THREE.Color(0xe8dfd0) // sun-bleached Cycladic limestone cliff ridge
      : biome === 'canyon' || biome === 'sahara'
        ? new THREE.Color(0xd98c54)
        : biome === 'volcano'
          ? new THREE.Color(0x4a2a24)
          : new THREE.Color(atmo.mountainHex).lerp(new THREE.Color(atmo.horizonHex), 0.35);
  const hazeCol = new THREE.Color(atmo.fogHex);

  const buildRidgeRing = (
    innerR: number,
    outerR: number,
    maxHeight: number,
    radialSegs: number,
    ringSegs: number,
    hazeAmount: number,
    seed: number,
    islandGaps: boolean,
  ): void => {
    const vertsPerRing = radialSegs + 1;
    const positions = new Float32Array((ringSegs + 1) * vertsPerRing * 3);
    const colors = new Float32Array((ringSegs + 1) * vertsPerRing * 3);
    const indices: number[] = [];

    const tmpCol = new THREE.Color();
    let vIdx = 0;

    for (let r = 0; r <= ringSegs; r++) {
      const vFrac = r / ringSegs; // 0 = inner foot, 0.52 = main ridge spine, 1 = outer dropoff
      const radius = innerR + (outerR - innerR) * vFrac;
      // Smooth bell-curve cross-section so mountains rise organically and drop cleanly back down
      const profile = Math.sin(vFrac * Math.PI);
      const ridgeEnv = Math.pow(profile, 0.85);

      for (let s = 0; s <= radialSegs; s++) {
        const uFrac = s / radialSegs;
        const ang = uFrac * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        // Wrap noise seamlessly on a circle (cosA, sinA) so there is zero seam at ang = 0/2π!
        const nx = cosA * 3.1 + 4.2;
        const nz = sinA * 3.1 + 4.2;
        const primary = ridgedFbm(nx + vFrac * 1.1, nz - vFrac * 0.8, 5, seed);
        const secondary = valueNoise2D(cosA * 7.5 + 11.3, sinA * 7.5 + 5.7, seed + 19);
        let hFrac = primary * 0.78 + secondary * 0.22;

        // For Santorini / Mediterranean, carve open Aegean sea vistas between dramatic volcanic caldera islands!
        if (islandGaps) {
          const archipelago = Math.sin(ang * 3.0 + 0.6) * 0.5 + 0.5;
          const gapMask = THREE.MathUtils.smoothstep(archipelago, 0.24, 0.62);
          hFrac *= gapMask;
        }

        // Slight terrace stepping for Santorini & Red Rock Canyon cliffs
        if (biome === 'canyon' || biome === 'mediterranean') {
          hFrac = hFrac * 0.72 + Math.floor(hFrac * 5.0) / 5.0 * 0.28;
        }

        const y = -16 + hFrac * ridgeEnv * maxHeight;
        const wx = cx + cosA * radius;
        const wz = cz + sinA * radius;

        positions[vIdx * 3] = wx;
        positions[vIdx * 3 + 1] = y;
        positions[vIdx * 3 + 2] = wz;

        // Elevation-stratified natural PBR vertex coloring + aerial perspective haze!
        const elevNorm = Math.max(0, Math.min(1, (y + 8) / Math.max(20, maxHeight * 0.78)));
        tmpCol.copy(baseCol);
        tmpCol.lerp(rockCol, THREE.MathUtils.smoothstep(elevNorm, 0.14, 0.52));

        if (atmo.mountainSnowCap) {
          // Jagged natural snowline modulated by noise so snow clings to upper ridges organically
          const snowLine = 0.56 + (secondary - 0.5) * 0.16;
          tmpCol.lerp(peakCol, THREE.MathUtils.smoothstep(elevNorm, snowLine, snowLine + 0.22));
        } else {
          tmpCol.lerp(peakCol, THREE.MathUtils.smoothstep(elevNorm, 0.58, 0.92) * 0.65);
        }

        // Subtle warm volcanic glow near caldera peaks on Etna
        if (biome === 'volcano' && elevNorm > 0.75) {
          tmpCol.lerp(new THREE.Color(0xff5a1f), (elevNorm - 0.75) * 1.4);
        }

        // Aerial perspective: distant outer mountain ranges pick up sky/horizon haze naturally!
        const baseHaze = hazeAmount * (1.0 - elevNorm * 0.35);
        tmpCol.lerp(hazeCol, Math.min(0.82, baseHaze));

        colors[vIdx * 3] = tmpCol.r;
        colors[vIdx * 3 + 1] = tmpCol.g;
        colors[vIdx * 3 + 2] = tmpCol.b;
        vIdx++;
      }
    }

    for (let r = 0; r < ringSegs; r++) {
      for (let s = 0; s < radialSegs; s++) {
        const a = r * vertsPerRing + s;
        const b = a + 1;
        const c = (r + 1) * vertsPerRing + s;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.92,
      metalness: 0.03,
      flatShading: false, // Smooth normal shading with ridged multifractal geometry = real mountain look!
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = false;
    group.add(mesh);
    disposables.push(geo, mat);
  };

  const isCoastal = biome === 'mediterranean' || biome === 'aurora' || biome === 'glacier';

  // Inner sculpted foothill / caldera island range
  buildRidgeRing(
    isCoastal ? 1050 : 940,
    isCoastal ? 1480 : 1360,
    isCoastal ? 185 : 210,
    144,
    8,
    0.22,
    41,
    isCoastal,
  );

  // Towering outer alpine / horizon mountain massif fading softly into atmospheric haze
  buildRidgeRing(
    1460,
    2180,
    biome === 'alpine' || biome === 'monte' || biome === 'glacier' ? 420 : isCoastal ? 270 : 340,
    160,
    9,
    0.48,
    97,
    biome === 'mediterranean',
  );

  return group;
}

/**
 * Generates a procedural illuminated glass skyscraper window-grid canvas texture for Tokyo Midnight!
 */
function createSkyscraperWindowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#0c1324';
  ctx.fillRect(0, 0, 128, 256);

  for (let row = 4; row < 248; row += 10) {
    for (let col = 6; col < 120; col += 12) {
      const r = hash2(col, row, 503);
      if (r > 0.38) {
        const warm = hash2(col, row, 509);
        ctx.fillStyle =
          warm < 0.55 ? '#ffe7a8' : warm < 0.8 ? '#7dd3fc' : warm < 0.92 ? '#f472b6' : '#ffffff';
        ctx.fillRect(col, row, 7, 5);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Creates organically displaced, studio-sculpted rocks/boulders (NO raw geometric icosahedrons!).
 */
function createSculptedBoulderGeometry(seed: number, radius = 5.5): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const len = Math.hypot(x, y, z) || 1;
    const nx = x / len;
    const ny = y / len;
    const nz = z / len;
    // Stratified natural crag displacement
    const n1 = valueNoise2D(nx * 2.4 + nz * 1.7 + seed, ny * 3.1 - nx * 1.3 + seed, 601);
    const n2 = valueNoise2D(nz * 4.8 + seed, nx * 4.8 + ny * 3.2, 607);
    const disp = 0.72 + n1 * 0.36 + n2 * 0.16;
    x *= disp * 1.18;
    z *= disp * 1.05;
    y *= disp * 0.72;
    // Flatten underside so boulder embeds naturally into the hillside!
    if (y < -radius * 0.25) y = -radius * 0.25 + (y + radius * 0.25) * 0.2;
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a star-fluted organic conifer bough tier geometry (replaces smooth plastic cones!).
 */
function createFlutedPineTierGeometry(radius: number, height: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.ConeGeometry(radius, height, 11, 3, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.15) {
      const ang = Math.atan2(z, x);
      // Irregular radiating branch fronds + natural gravity droop!
      const frond = 0.8 + 0.28 * Math.sin(ang * 5.0 + seed) + 0.14 * Math.cos(ang * 7.0 - seed * 2.0);
      const droop = -0.35 * (r / Math.max(1, radius));
      x *= frond;
      z *= frond;
      y += droop;
      pos.setXYZ(i, x, y, z);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates an organic displaced canopy cluster puff for broadleaf, olive, maple & sakura trees.
 */
function createOrganicFoliageClusterGeo(radius: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const n = valueNoise2D(x * 0.45 + seed, z * 0.45 + y * 0.35, 709);
    const k = 0.82 + n * 0.34;
    pos.setXYZ(i, x * k, y * k * 0.84, z * k);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export interface BiomePropFactory {
  spawnProp: (
    jx: number,
    th: number,
    jz: number,
    sc: number,
    variant: number,
    yaw: number,
    group: THREE.Group,
  ) => void;
  spawnTracksideDressing: (
    x: number,
    y: number,
    z: number,
    yaw: number,
    kind: 'tent' | 'grandstand' | 'banner' | 'tires',
    group: THREE.Group,
  ) => void;
}

/**
 * Studio-grade per-biome architecture, sculpted foliage, natural boulders, contact shadows,
 * and WRC championship trackside props!
 */
export function createBiomePropFactory(
  biome: BiomeType,
  contactShadowTex: THREE.CanvasTexture,
  disposables: Array<{ dispose: () => void }>,
): BiomePropFactory {
  const shadowGeo = new THREE.PlaneGeometry(1, 1);
  shadowGeo.rotateX(-Math.PI * 0.5);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  disposables.push(shadowGeo, shadowMat);

  const addGroundAO = (parent: THREE.Group, radius: number, yOff = 0.25): void => {
    const ao = new THREE.Mesh(shadowGeo, shadowMat);
    ao.scale.set(radius * 2.2, 1, radius * 2.2);
    ao.position.y = yOff;
    parent.add(ao);
  };

  // Shared sculpted geometries
  const trunkGeo = new THREE.CylinderGeometry(0.85, 1.45, 7.2, 7);
  const cypressGeo = createFlutedPineTierGeometry(2.8, 17.5, 1.3);
  const pineTier1 = createFlutedPineTierGeometry(6.6, 9.2, 0.7);
  const pineTier2 = createFlutedPineTierGeometry(5.2, 8.2, 2.4);
  const pineTier3 = createFlutedPineTierGeometry(3.6, 6.8, 4.1);
  const pineTier4 = createFlutedPineTierGeometry(2.1, 5.2, 5.8);
  const puffA = createOrganicFoliageClusterGeo(4.8, 1.2);
  const puffB = createOrganicFoliageClusterGeo(3.6, 3.7);
  const boulderA = createSculptedBoulderGeometry(1.1, 5.6);
  const boulderB = createSculptedBoulderGeometry(4.7, 4.8);
  const iceSpireGeo = createFlutedPineTierGeometry(5.4, 17.0, 3.3);
  disposables.push(
    trunkGeo,
    cypressGeo,
    pineTier1,
    pineTier2,
    pineTier3,
    pineTier4,
    puffA,
    puffB,
    boulderA,
    boulderB,
    iceSpireGeo,
  );

  // Rich non-plastic PBR materials per biome
  const trunkMat = new THREE.MeshStandardMaterial({
    color: biome === 'nordic' ? 0xd8d3c8 : biome === 'sakura' ? 0x3f2a22 : 0x523723,
    roughness: 0.92,
    metalness: 0.02,
  });

  const foliageMainMat = new THREE.MeshStandardMaterial({
    color:
      biome === 'mediterranean'
        ? 0x2e592d // rich Italian cypress emerald
        : biome === 'monte' || biome === 'aurora'
          ? 0x1e5248
          : biome === 'forest' || biome === 'jungle'
            ? 0x1c632b
            : biome === 'sakura'
              ? 0xf7a1c4
              : biome === 'autumn'
                ? 0xc93b1c
                : biome === 'glacier'
                  ? 0x24596e
                  : 0x266e32,
    roughness: 0.82,
    metalness: 0.02,
  });

  const foliageHighlightMat = new THREE.MeshStandardMaterial({
    color:
      biome === 'mediterranean'
        ? 0x627a46 // silvery Mediterranean olive foliage
        : biome === 'sakura'
          ? 0xffd2e6
          : biome === 'autumn'
            ? 0xe87b1e
            : biome === 'monte' || biome === 'aurora' || biome === 'glacier'
              ? 0xe3f1fc // snow-dusted evergreen tips
              : biome === 'jungle'
                ? 0x2f8739
                : 0x3b8c3f,
    roughness: biome === 'monte' || biome === 'glacier' ? 0.48 : 0.78,
    metalness: 0.03,
  });

  const foliageThirdMat = new THREE.MeshStandardMaterial({
    color: biome === 'autumn' ? 0xf0b429 : biome === 'sakura' ? 0xffb3d1 : 0x45853b,
    roughness: 0.8,
    metalness: 0.02,
  });

  const rockMat = new THREE.MeshStandardMaterial({
    color:
      biome === 'mediterranean'
        ? 0xc7bea9 // warm sunlit Aegean sandstone/limestone (NOT stark white!)
        : biome === 'sahara'
          ? 0xc98d4b
          : biome === 'canyon'
            ? 0xa85834
            : biome === 'volcano'
              ? 0x2b2528
              : biome === 'glacier'
                ? 0x8ad4f5
                : 0x7a7d82,
    roughness: biome === 'glacier' ? 0.18 : 0.88,
    metalness: biome === 'glacier' ? 0.22 : 0.05,
  });
  disposables.push(trunkMat, foliageMainMat, foliageHighlightMat, foliageThirdMat, rockMat);

  // Mediterranean / Santorini Cycladic Villa materials!
  const whiteStuccoMat = new THREE.MeshStandardMaterial({ color: 0xf7f5ef, roughness: 0.86, metalness: 0.02 });
  const cobaltDomeMat = new THREE.MeshPhysicalMaterial({
    color: 0x165bc7,
    roughness: 0.25,
    metalness: 0.08,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xc25b3a, roughness: 0.82, metalness: 0.03 });
  const darkWindowMat = new THREE.MeshStandardMaterial({ color: 0x1a304d, roughness: 0.2, metalness: 0.5 });
  const warmTimberMat = new THREE.MeshStandardMaterial({ color: 0x754a2a, roughness: 0.85, metalness: 0.02 });
  const warmGlowWinMat = new THREE.MeshStandardMaterial({
    color: 0xffdf91,
    emissive: 0xffb84d,
    emissiveIntensity: 1.4,
    roughness: 0.25,
  });
  const crimsonToriiMat = new THREE.MeshStandardMaterial({ color: 0xcc241d, roughness: 0.48, metalness: 0.08 });
  const lavaGlowMat = new THREE.MeshStandardMaterial({
    color: 0xff5a14,
    emissive: 0xff4500,
    emissiveIntensity: 2.0,
    roughness: 0.3,
  });
  const neonCyanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x22d3ee,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  const neonPinkMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xf43f5e,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  disposables.push(
    whiteStuccoMat,
    cobaltDomeMat,
    terracottaMat,
    darkWindowMat,
    warmTimberMat,
    warmGlowWinMat,
    crimsonToriiMat,
    lavaGlowMat,
    neonCyanMat,
    neonPinkMat,
  );

  // Tokyo Skyscraper lit window material (created lazily only if midnight)
  let towerMat: THREE.MeshStandardMaterial | null = null;
  if (biome === 'midnight') {
    const winTex = createSkyscraperWindowTexture();
    towerMat = new THREE.MeshStandardMaterial({
      color: 0x1a2640,
      map: winTex,
      emissive: 0xffffff,
      emissiveMap: winTex,
      emissiveIntensity: 1.15,
      roughness: 0.28,
      metalness: 0.65,
    });
    disposables.push(winTex, towerMat);
  }

  // Reusable architectural geometries
  const villaBaseGeo = new THREE.BoxGeometry(14, 8.5, 11);
  const villaUpperGeo = new THREE.BoxGeometry(9.5, 6.2, 8.5);
  const domeGeo = new THREE.SphereGeometry(4.2, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const winBoxGeo = new THREE.BoxGeometry(2.1, 2.8, 0.45);
  const roofPitchGeo = new THREE.ConeGeometry(9.5, 5.2, 4);
  const towerGeo = new THREE.BoxGeometry(11, 34, 11);
  const tentRoofGeo = new THREE.ConeGeometry(8.5, 4.2, 4);
  const tentPoleGeo = new THREE.CylinderGeometry(0.32, 0.32, 6.5, 6);
  const tireGeo = new THREE.CylinderGeometry(1.45, 1.45, 1.15, 12);
  disposables.push(
    villaBaseGeo,
    villaUpperGeo,
    domeGeo,
    winBoxGeo,
    roofPitchGeo,
    towerGeo,
    tentRoofGeo,
    tentPoleGeo,
    tireGeo,
  );

  const tentWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.65, metalness: 0.05 });
  const tentRedMat = new THREE.MeshStandardMaterial({ color: 0xd92d20, roughness: 0.55, metalness: 0.08 });
  const metalPostMat = new THREE.MeshStandardMaterial({ color: 0x3b4454, roughness: 0.4, metalness: 0.72 });
  const tireBlackMat = new THREE.MeshStandardMaterial({ color: 0x1a1e26, roughness: 0.88, metalness: 0.04 });
  const bannerBlueMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.48, metalness: 0.12 });
  disposables.push(tentWhiteMat, tentRedMat, metalPostMat, tireBlackMat, bannerBlueMat);

  const spawnSculptedConifer = (
    jx: number,
    th: number,
    jz: number,
    sc: number,
    yaw: number,
    snowTips: boolean,
    group: THREE.Group,
  ): void => {
    const tree = new THREE.Group();
    tree.position.set(jx, th - 0.6, jz);
    tree.rotation.y = yaw;
    tree.scale.set(sc, sc * (0.92 + (yaw % 0.28)), sc);
    addGroundAO(tree, 5.5, 0.85);

    const tr = new THREE.Mesh(trunkGeo, trunkMat);
    tr.position.y = 3.2;
    tr.castShadow = true;
    tree.add(tr);

    const tiers = [
      { geo: pineTier1, y: 8.6, mat: foliageMainMat },
      { geo: pineTier2, y: 13.4, mat: foliageMainMat },
      { geo: pineTier3, y: 17.6, mat: snowTips ? foliageHighlightMat : foliageMainMat },
      { geo: pineTier4, y: 21.2, mat: snowTips ? foliageHighlightMat : foliageHighlightMat },
    ];
    for (let i = 0; i < tiers.length; i++) {
      const m = new THREE.Mesh(tiers[i].geo, tiers[i].mat);
      m.position.y = tiers[i].y;
      m.rotation.y = i * 1.15;
      m.castShadow = true;
      m.receiveShadow = true;
      tree.add(m);
    }
    group.add(tree);
  };

  const spawnBroadleafTree = (
    jx: number,
    th: number,
    jz: number,
    sc: number,
    variant: number,
    yaw: number,
    group: THREE.Group,
  ): void => {
    const tree = new THREE.Group();
    tree.position.set(jx, th - 0.6, jz);
    tree.rotation.y = yaw;
    tree.scale.setScalar(sc);
    addGroundAO(tree, 6.4, 0.85);

    const tr = new THREE.Mesh(trunkGeo, trunkMat);
    tr.position.y = 3.5;
    tr.rotation.z = (variant - 0.5) * 0.14;
    tr.castShadow = true;
    tree.add(tr);

    const primaryMat =
      variant < 0.38 ? foliageMainMat : variant < 0.74 ? foliageHighlightMat : foliageThirdMat;
    const accentMat = variant < 0.5 ? foliageHighlightMat : foliageThirdMat;

    const offsets: Array<[number, number, number, number, THREE.Material]> = [
      [0, 10.6, 0, 1.12, primaryMat],
      [3.2, 9.2, 1.8, 0.82, accentMat],
      [-3.1, 9.4, -1.6, 0.86, primaryMat],
      [1.4, 12.6, -2.1, 0.75, accentMat],
      [-1.8, 12.0, 2.3, 0.72, primaryMat],
    ];
    for (let i = 0; i < offsets.length; i++) {
      const [ox, oy, oz, os, mat] = offsets[i];
      const puff = new THREE.Mesh(i % 2 === 0 ? puffA : puffB, mat);
      puff.position.set(ox, oy, oz);
      puff.scale.setScalar(os);
      puff.rotation.set(i * 0.7, i * 1.4, 0);
      puff.castShadow = true;
      puff.receiveShadow = true;
      tree.add(puff);
    }
    group.add(tree);
  };

  const spawnSantoriniVilla = (
    jx: number,
    th: number,
    jz: number,
    sc: number,
    variant: number,
    yaw: number,
    group: THREE.Group,
  ): void => {
    const villa = new THREE.Group();
    villa.position.set(jx, th - 1.2, jz);
    villa.rotation.y = yaw;
    villa.scale.setScalar(sc * 0.92);
    addGroundAO(villa, 9.5, 1.45);

    const base = new THREE.Mesh(villaBaseGeo, whiteStuccoMat);
    base.position.y = 4.25;
    base.castShadow = true;
    base.receiveShadow = true;
    villa.add(base);

    const upper = new THREE.Mesh(villaUpperGeo, whiteStuccoMat);
    upper.position.set(-1.4, 10.2, -0.6);
    upper.castShadow = true;
    upper.receiveShadow = true;
    villa.add(upper);

    // Signature Aegean cobalt blue dome OR terracotta Mediterranean pitched roof!
    if (variant > 0.35) {
      const dome = new THREE.Mesh(domeGeo, cobaltDomeMat);
      dome.position.set(-1.4, 13.1, -0.6);
      dome.castShadow = true;
      villa.add(dome);
    } else {
      const roof = new THREE.Mesh(roofPitchGeo, terracottaMat);
      roof.position.set(-1.4, 15.2, -0.6);
      roof.rotation.y = Math.PI * 0.25;
      roof.scale.set(0.82, 0.72, 0.82);
      roof.castShadow = true;
      villa.add(roof);
    }

    // Recessed Aegean blue shutters / windows
    for (const wx of [-3.5, 1.5, 4.6]) {
      const win = new THREE.Mesh(winBoxGeo, darkWindowMat);
      win.position.set(wx, 5.2, 5.5);
      villa.add(win);
    }
    group.add(villa);
  };

  const spawnAlpineChalet = (
    jx: number,
    th: number,
    jz: number,
    sc: number,
    yaw: number,
    group: THREE.Group,
  ): void => {
    const chalet = new THREE.Group();
    chalet.position.set(jx, th - 1.0, jz);
    chalet.rotation.y = yaw;
    chalet.scale.setScalar(sc * 0.88);
    addGroundAO(chalet, 8.8, 1.25);

    const base = new THREE.Mesh(villaBaseGeo, warmTimberMat);
    base.position.y = 4.0;
    base.castShadow = true;
    base.receiveShadow = true;
    chalet.add(base);

    const roof = new THREE.Mesh(
      roofPitchGeo,
      biome === 'monte' || biome === 'aurora' ? foliageHighlightMat : terracottaMat,
    );
    roof.position.y = 10.8;
    roof.rotation.y = Math.PI * 0.25;
    roof.scale.set(1.22, 1.05, 1.08);
    roof.castShadow = true;
    chalet.add(roof);

    for (const wx of [-3.2, 3.2]) {
      const win = new THREE.Mesh(winBoxGeo, warmGlowWinMat);
      win.position.set(wx, 4.6, 5.52);
      chalet.add(win);
    }
    group.add(chalet);
  };

  const spawnProp = (
    jx: number,
    th: number,
    jz: number,
    sc: number,
    variant: number,
    yaw: number,
    group: THREE.Group,
  ): void => {
    if (biome === 'midnight' && towerMat) {
      // Illuminated Tokyo glass high-rise tower with glowing rooftop neon strip!
      const tower = new THREE.Group();
      tower.position.set(jx, th - 1.5, jz);
      tower.rotation.y = yaw;
      const hScale = 0.7 + variant * 1.15;
      tower.scale.set(sc * 0.95, sc * hScale, sc * 0.95);
      const body = new THREE.Mesh(towerGeo, towerMat);
      body.position.y = 17;
      body.castShadow = true;
      body.receiveShadow = true;
      tower.add(body);
      const neonRim = new THREE.Mesh(
        new THREE.BoxGeometry(11.4, 1.1, 11.4),
        variant < 0.5 ? neonCyanMat : neonPinkMat,
      );
      neonRim.position.y = 33.8;
      tower.add(neonRim);
      disposables.push(neonRim.geometry);
      group.add(tower);
      return;
    }

    if (biome === 'mediterranean') {
      if (variant > 0.72) {
        // Iconic Santorini Whitewashed Cliff Villa with Cobalt Dome!
        spawnSantoriniVilla(jx, th, jz, sc, variant, yaw, group);
      } else if (variant > 0.42) {
        // Tall slender Italian Cypress tree (signature Mediterranean silhouette!)
        const cyp = new THREE.Group();
        cyp.position.set(jx, th - 0.6, jz);
        cyp.rotation.y = yaw;
        cyp.scale.set(sc * 0.9, sc * (1.05 + variant * 0.4), sc * 0.9);
        addGroundAO(cyp, 3.4, 0.85);
        const tr = new THREE.Mesh(trunkGeo, trunkMat);
        tr.position.y = 2.6;
        tr.scale.set(0.65, 0.75, 0.65);
        cyp.add(tr);
        const foliage = new THREE.Mesh(cypressGeo, foliageMainMat);
        foliage.position.y = 12.2;
        foliage.castShadow = true;
        foliage.receiveShadow = true;
        cyp.add(foliage);
        group.add(cyp);
      } else if (variant > 0.16) {
        // Gnarled silvery Mediterranean Olive Tree!
        spawnBroadleafTree(jx, th, jz, sc * 0.82, 0.6, yaw, group);
      } else {
        // Warm sculpted limestone coastal boulder
        const bWrap = new THREE.Group();
        bWrap.position.set(jx, th - 0.2, jz);
        addGroundAO(bWrap, 5.2 * sc, 0.45);
        const rock = new THREE.Mesh(variant > 0.08 ? boulderA : boulderB, rockMat);
        rock.scale.set(sc * 1.1, sc * 0.85, sc);
        rock.rotation.y = yaw;
        rock.position.y = 1.6 * sc;
        rock.castShadow = true;
        rock.receiveShadow = true;
        bWrap.add(rock);
        group.add(bWrap);
      }
      return;
    }

    if (biome === 'canyon' || biome === 'sahara' || biome === 'volcano') {
      const bWrap = new THREE.Group();
      bWrap.position.set(jx, th - 0.3, jz);
      addGroundAO(bWrap, 6.2 * sc, 0.55);
      const isLava = biome === 'volcano' && variant > 0.78;
      const rock = new THREE.Mesh(variant > 0.45 ? boulderA : boulderB, isLava ? lavaGlowMat : rockMat);
      rock.scale.set(sc * 1.25, sc * (biome === 'canyon' ? 1.55 : biome === 'volcano' ? 1.4 : 0.95), sc * 1.15);
      rock.rotation.set(0, yaw, 0);
      rock.position.y = 2.4 * sc;
      rock.castShadow = true;
      rock.receiveShadow = true;
      bWrap.add(rock);
      group.add(bWrap);
      return;
    }

    if (biome === 'glacier' && variant > 0.55) {
      const spireWrap = new THREE.Group();
      spireWrap.position.set(jx, th - 0.5, jz);
      addGroundAO(spireWrap, 5.2 * sc, 0.75);
      const spire = new THREE.Mesh(iceSpireGeo, rockMat);
      spire.scale.set(sc * 1.0, sc * 1.35, sc * 1.0);
      spire.rotation.y = yaw;
      spire.position.y = 7.5 * sc;
      spire.castShadow = true;
      spire.receiveShadow = true;
      spireWrap.add(spire);
      group.add(spireWrap);
      return;
    }

    if (biome === 'sakura') {
      if (variant > 0.86) {
        // Traditional Crimson Torii Gate Landmark!
        const torii = new THREE.Group();
        torii.position.set(jx, th - 0.5, jz);
        torii.rotation.y = yaw;
        torii.scale.setScalar(sc * 0.95);
        addGroundAO(torii, 6.5, 0.75);
        const colGeo = new THREE.CylinderGeometry(0.75, 0.9, 13.5, 8);
        const beamTopGeo = new THREE.BoxGeometry(15.5, 1.4, 1.5);
        const beamSubGeo = new THREE.BoxGeometry(12.2, 0.95, 1.1);
        disposables.push(colGeo, beamTopGeo, beamSubGeo);
        for (const px of [-4.2, 4.2]) {
          const col = new THREE.Mesh(colGeo, crimsonToriiMat);
          col.position.set(px, 6.7, 0);
          col.castShadow = true;
          torii.add(col);
        }
        const topB = new THREE.Mesh(beamTopGeo, crimsonToriiMat);
        topB.position.y = 13.4;
        topB.castShadow = true;
        torii.add(topB);
        const subB = new THREE.Mesh(beamSubGeo, crimsonToriiMat);
        subB.position.y = 10.6;
        torii.add(subB);
        group.add(torii);
      } else {
        spawnBroadleafTree(jx, th, jz, sc, variant, yaw, group);
      }
      return;
    }

    if (biome === 'autumn' || biome === 'jungle') {
      spawnBroadleafTree(jx, th, jz, sc, variant, yaw, group);
      return;
    }

    // Alpine, Forest, Highland, Monte, Aurora, Nordic, Rallycross, Stadium
    if ((biome === 'alpine' || biome === 'monte' || biome === 'nordic' || biome === 'aurora') && variant > 0.88) {
      spawnAlpineChalet(jx, th, jz, sc, yaw, group);
    } else if (variant < 0.16) {
      const bWrap = new THREE.Group();
      bWrap.position.set(jx, th - 0.2, jz);
      addGroundAO(bWrap, 4.8 * sc, 0.45);
      const rock = new THREE.Mesh(boulderB, rockMat);
      rock.scale.set(sc, sc * 0.8, sc);
      rock.rotation.y = yaw;
      rock.position.y = 1.6 * sc;
      rock.castShadow = true;
      rock.receiveShadow = true;
      bWrap.add(rock);
      group.add(bWrap);
    } else {
      const snowTips = biome === 'monte' || biome === 'aurora' || biome === 'glacier';
      spawnSculptedConifer(jx, th, jz, sc, yaw, snowTips, group);
    }
  };

  const spawnTracksideDressing = (
    x: number,
    y: number,
    z: number,
    yaw: number,
    kind: 'tent' | 'grandstand' | 'banner' | 'tires',
    group: THREE.Group,
  ): void => {
    const holder = new THREE.Group();
    holder.position.set(x, y - 0.4, z);
    holder.rotation.y = yaw;

    if (kind === 'tent') {
      // Motorsport Rally Team Service Canopy!
      addGroundAO(holder, 7.2, 0.65);
      for (const px of [-4.4, 4.4]) {
        for (const pz of [-4.4, 4.4]) {
          const p = new THREE.Mesh(tentPoleGeo, metalPostMat);
          p.position.set(px, 3.25, pz);
          p.castShadow = true;
          holder.add(p);
        }
      }
      const canopy = new THREE.Mesh(tentRoofGeo, Math.sin(x) > 0 ? tentRedMat : tentWhiteMat);
      canopy.position.y = 8.4;
      canopy.rotation.y = Math.PI * 0.25;
      canopy.castShadow = true;
      holder.add(canopy);
    } else if (kind === 'tires') {
      // Red & White Championship Safety Tire Wall Stack!
      for (let k = -2; k <= 2; k++) {
        for (let tier = 0; tier < 2; tier++) {
          const tire = new THREE.Mesh(
            tireGeo,
            (k + tier) % 2 === 0 ? tentRedMat : tier === 1 ? tentWhiteMat : tireBlackMat,
          );
          tire.position.set(k * 2.8, 0.8 + tier * 1.15, 0);
          tire.castShadow = true;
          tire.receiveShadow = true;
          holder.add(tire);
        }
      }
    } else if (kind === 'banner') {
      // Trackside WRC Sponsor Barrier Board
      const boardGeo = new THREE.BoxGeometry(12.5, 3.0, 0.65);
      const stripeGeo = new THREE.BoxGeometry(12.6, 0.75, 0.72);
      disposables.push(boardGeo, stripeGeo);
      const board = new THREE.Mesh(boardGeo, Math.cos(z) > 0 ? bannerBlueMat : tentRedMat);
      board.position.y = 2.0;
      board.castShadow = true;
      holder.add(board);
      const stripe = new THREE.Mesh(stripeGeo, tentWhiteMat);
      stripe.position.y = 2.0;
      holder.add(stripe);
    } else {
      // Stepped Rally Spectator Grandstand with Striped Canopy!
      addGroundAO(holder, 11.5, 0.65);
      const stepGeo = new THREE.BoxGeometry(20, 1.8, 3.2);
      const roofGeo = new THREE.BoxGeometry(21, 0.6, 11);
      disposables.push(stepGeo, roofGeo);
      for (let s = 0; s < 3; s++) {
        const tier = new THREE.Mesh(stepGeo, s % 2 === 0 ? metalPostMat : tentWhiteMat);
        tier.position.set(0, 1.0 + s * 1.8, -s * 2.6);
        tier.castShadow = true;
        tier.receiveShadow = true;
        holder.add(tier);
      }
      const roof = new THREE.Mesh(roofGeo, tentRedMat);
      roof.position.set(0, 11.4, -2.5);
      roof.rotation.x = 0.12;
      roof.castShadow = true;
      holder.add(roof);
      for (const px of [-9.4, 9.4]) {
        const p = new THREE.Mesh(tentPoleGeo, metalPostMat);
        p.scale.y = 1.75;
        p.position.set(px, 5.6, -6.5);
        p.castShadow = true;
        holder.add(p);
      }
    }
    group.add(holder);
  };

  return { spawnProp, spawnTracksideDressing };
}

const powerUpBadgeCache = new Map<PowerUpKind, THREE.CanvasTexture>();

function drawVectorPowerUpGlyph(
  ctx: CanvasRenderingContext2D,
  kind: PowerUpKind,
  cx: number,
  cy: number,
  color: string,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = color;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (kind) {
    case 'oil_drop': {
      // Sleek teardrop oil droplet + glossy highlight
      ctx.beginPath();
      ctx.moveTo(0, -44);
      ctx.bezierCurveTo(32, -8, 36, 24, 0, 40);
      ctx.bezierCurveTo(-36, 24, -32, -8, 0, -44);
      ctx.closePath();
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-10, 12, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      break;
    }
    case 'rocket': {
      // Angled motorsport homing missile silhouette
      ctx.rotate(-Math.PI * 0.25);
      ctx.beginPath();
      ctx.moveTo(0, -46);
      ctx.quadraticCurveTo(18, -20, 16, 22);
      ctx.lineTo(-16, 22);
      ctx.quadraticCurveTo(-18, -20, 0, -46);
      ctx.closePath();
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 5;
      ctx.stroke();
      // Fins
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-16, 8); ctx.lineTo(-32, 28); ctx.lineTo(-14, 24); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(16, 8); ctx.lineTo(32, 28); ctx.lineTo(14, 24); ctx.closePath(); ctx.fill();
      // Exhaust flame
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-9, 24); ctx.lineTo(0, 46); ctx.lineTo(9, 24); ctx.closePath(); ctx.fill();
      break;
    }
    case 'shield': {
      // Tactical hexagonal plasma crest
      ctx.beginPath();
      ctx.moveTo(0, -44);
      ctx.lineTo(36, -26);
      ctx.lineTo(30, 14);
      ctx.quadraticCurveTo(0, 46, 0, 46);
      ctx.quadraticCurveTo(0, 46, -30, 14);
      ctx.lineTo(-36, -26);
      ctx.closePath();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(0, 26);
      ctx.moveTo(-18, -4); ctx.lineTo(18, -4);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6;
      ctx.stroke();
      break;
    }
    case 'emp_shock': {
      // High-voltage lightning bolt
      ctx.beginPath();
      ctx.moveTo(8, -46);
      ctx.lineTo(-26, 4);
      ctx.lineTo(-2, 4);
      ctx.lineTo(-12, 46);
      ctx.lineTo(28, -8);
      ctx.lineTo(4, -8);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.stroke();
      break;
    }
    case 'ice_freeze': {
      // 6-point cryo ice crystal
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(0, -40);
        ctx.moveTo(-10, -26); ctx.lineTo(0, -18); ctx.lineTo(10, -26);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'mega_boost': {
      // Triple forward turbo chevrons
      ctx.strokeStyle = color;
      ctx.lineWidth = 9;
      for (const ox of [-24, 0, 24]) {
        ctx.beginPath();
        ctx.moveTo(ox - 10, -26);
        ctx.lineTo(ox + 12, 0);
        ctx.lineTo(ox - 10, 26);
        ctx.stroke();
      }
      break;
    }
    case 'nitro_star': {
      // 5-point motorsport invincibility star
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? 44 : 19;
        const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.stroke();
      break;
    }
    case 'mine': {
      // Spiked proximity mine
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 6;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
        ctx.lineTo(Math.cos(a) * 40, Math.sin(a) * 40);
        ctx.stroke();
      }
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'shockwave': {
      // Expanding sonic rings
      ctx.strokeStyle = color;
      for (const [r, lw] of [[14, 7], [28, 6], [42, 4]]) {
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'spring_jump': {
      // Coiled jump spring + upward arrow
      ctx.strokeStyle = color;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-22, 34); ctx.lineTo(22, 22); ctx.lineTo(-22, 10); ctx.lineTo(22, -2); ctx.lineTo(-16, -12);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(0, -44); ctx.lineTo(20, -20); ctx.lineTo(-20, -20); ctx.closePath();
      ctx.fill();
      break;
    }
    case 'swap_warp': {
      // Horseshoe magnet slingshot
      ctx.strokeStyle = color;
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(0, -4, 24, Math.PI, 0, false);
      ctx.lineTo(24, 30);
      ctx.moveTo(-24, -4);
      ctx.lineTo(-24, 30);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-31, 20, 14, 14);
      ctx.fillRect(17, 20, 14, 14);
      break;
    }
    case 'antigrav':
    default: {
      // Hovering aero-wing + levitation rings
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(0, 22, 34, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(0, -36); ctx.lineTo(26, -6); ctx.lineTo(10, -6); ctx.lineTo(10, 14); ctx.lineTo(-10, 14); ctx.lineTo(-10, -6); ctx.lineTo(-26, -6);
      ctx.closePath();
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

/**
 * Generates a razor-sharp, high-contrast 256x256 holographic floating power-up badge texture
 * (signature color glow ring + crisp custom vector motorsport glyph + bold readable name pill)
 * so players immediately recognize every power-up from 100 meters away at full rally speed!
 */
export function getPowerUpBadgeTexture(kind: PowerUpKind): THREE.CanvasTexture {
  const existing = powerUpBadgeCache.get(kind);
  if (existing) return existing;

  const def = POWERUP_DEFS[kind];
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  const cx = size * 0.5;
  const cy = size * 0.43;
  const r = 80;

  // Soft outer colored aura
  const glow = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.36);
  glow.addColorStop(0, def.color);
  glow.addColorStop(0.55, def.bgGlow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.36, 0, Math.PI * 2);
  ctx.fill();

  // Deep dark motorsport medallion core for maximum icon legibility against bright sky/sand/snow
  ctx.fillStyle = 'rgba(10, 15, 28, 0.94)';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Thick crisp signature-colored rim + inner metallic bezel ring
  ctx.strokeStyle = def.color;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.38)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 13, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp custom vector motorsport glyph (NO blurry system emojis!)
  drawVectorPowerUpGlyph(ctx, kind, cx, cy, def.color);

  // High-contrast bold name pill directly beneath the medallion (e.g. "ROCKET", "SHIELD", "HYPER JET")
  const pillW = 224;
  const pillH = 48;
  const px = (size - pillW) * 0.5;
  const py = size - pillH - 8;
  const rad = 12;

  ctx.fillStyle = 'rgba(8, 13, 24, 0.96)';
  ctx.beginPath();
  ctx.moveTo(px + rad, py);
  ctx.lineTo(px + pillW - rad, py);
  ctx.quadraticCurveTo(px + pillW, py, px + pillW, py + rad);
  ctx.lineTo(px + pillW, py + pillH - rad);
  ctx.quadraticCurveTo(px + pillW, py + pillH, px + pillW - rad, py + pillH);
  ctx.lineTo(px + rad, py + pillH);
  ctx.quadraticCurveTo(px, py + pillH, px, py + pillH - rad);
  ctx.lineTo(px, py + rad);
  ctx.quadraticCurveTo(px, py, px + rad, py);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = def.color;
  ctx.lineWidth = 4.5;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 26px "Barlow Condensed", "Arial Black", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(def.shortName, cx, py + pillH * 0.53);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  powerUpBadgeCache.set(kind, tex);
  return tex;
}
