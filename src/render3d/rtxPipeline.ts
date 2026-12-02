import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

/**
 * Custom GPU Screen-Space Volumetric Sun Shafts (God-Rays) + Anamorphic Headlight/Neon Lens Flares
 * + Subtle Speed Chromatic Dispersion & Filmic Contrast pass for Insane RTX mode!
 */
const RtxVolumetricShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uSunScreen: { value: new THREE.Vector2(0.5, 0.72) },
    uSunVisible: { value: 0.0 },
    uSunColor: { value: new THREE.Color(0xffe0a8) },
    uGodRayStrength: { value: 0.28 },
    uFlareStrength: { value: 0.22 },
    uSpeedFrac: { value: 0.0 },
    uNightMode: { value: 0.0 },
    uResolution: { value: new THREE.Vector2(1280, 720) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreen;
    uniform float uSunVisible;
    uniform vec3 uSunColor;
    uniform float uGodRayStrength;
    uniform float uFlareStrength;
    uniform float uSpeedFrac;
    uniform float uNightMode;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float luma(vec3 c) {
      return dot(c, vec3(0.2126, 0.7152, 0.0722));
    }

    void main() {
      // Subtle radial edge chromatic dispersion at blistering turbo speeds
      vec2 toCenter = vUv - vec2(0.5);
      float edgeDist = dot(toCenter, toCenter);
      float ca = uSpeedFrac * 0.0028 * edgeDist;

      vec3 baseCol;
      if (ca > 0.00005) {
        vec2 dir = normalize(toCenter + vec2(1e-5)) * ca;
        baseCol.r = texture2D(tDiffuse, vUv + dir).r;
        baseCol.g = texture2D(tDiffuse, vUv).g;
        baseCol.b = texture2D(tDiffuse, vUv - dir).b;
      } else {
        baseCol = texture2D(tDiffuse, vUv).rgb;
      }

      // 1. 24-tap Screen-Space Volumetric Sun / Aurora / Lava God-Rays
      vec3 rays = vec3(0.0);
      if (uSunVisible > 0.01 && uGodRayStrength > 0.001) {
        vec2 delta = (vUv - uSunScreen) * (0.86 / 24.0);
        vec2 sampleUv = vUv;
        float illumDecay = 1.0;
        for (int i = 0; i < 24; i++) {
          sampleUv -= delta;
          vec3 s = texture2D(tDiffuse, clamp(sampleUv, 0.001, 0.999)).rgb;
          float bright = max(0.0, luma(s) - 0.62);
          rays += s * bright * illumDecay;
          illumDecay *= 0.935;
        }
        rays /= 24.0;
        float distFalloff = smoothstep(1.35, 0.0, length(vUv - uSunScreen));
        baseCol += rays * uSunColor * (uGodRayStrength * uSunVisible * (0.45 + 0.55 * distFalloff));
      }

      // 2. Horizontal Anamorphic Lens Streak on HDR highlights (headlights, Tokyo neon, turbo, explosions!)
      vec3 streak = vec3(0.0);
      float px = 1.0 / max(320.0, uResolution.x);
      for (int k = -5; k <= 5; k++) {
        float fk = float(k);
        float w = exp(-abs(fk) * 0.34);
        vec2 suv = vec2(clamp(vUv.x + fk * px * 5.2, 0.001, 0.999), vUv.y);
        vec3 s = texture2D(tDiffuse, suv).rgb;
        float hi = max(0.0, luma(s) - 0.96);
        streak += s * hi * w;
      }
      streak *= (0.042 * uFlareStrength * (1.0 + uNightMode * 0.65));
      baseCol += streak * vec3(0.82, 0.94, 1.18);

      // 3. Filmic cinema micro-vignette & rich color depth
      float vig = 1.0 - edgeDist * (0.28 + uNightMode * 0.14);
      baseCol *= clamp(vig, 0.72, 1.0);

      // Gentle HDR saturation pop so reflections & foliage look vivid
      float lum = luma(baseCol);
      baseCol = mix(vec3(lum), baseCol, 1.10);

      gl_FragColor = vec4(max(baseCol, vec3(0.0)), 1.0);
    }
  `,
};

/**
 * Full-GPU Insane RTX Graphics Pipeline:
 * - Multisampled HalfFloat HDR EffectComposer
 * - Ground-Truth Ambient Occlusion (GTAOPass) for ray-marched contact & crevice shadows
 * - Multi-mip HDR UnrealBloomPass for headlights, neon, magma, turbo & power-up auras
 * - Custom GLSL Volumetric God-Rays + Anamorphic Headlight Flares + Speed Chromatic Dispersion
 * - Real-time Hardware CubeCamera (256px HDR) for live dynamic reflections on cars & wet roads
 */
export class RtxPipeline {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;

  private composer: EffectComposer | null = null;
  private renderPass: RenderPass | null = null;
  private gtaoPass: GTAOPass | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private volumetricPass: ShaderPass | null = null;
  private outputPass: OutputPass | null = null;

  private cubeRT: THREE.WebGLCubeRenderTarget | null = null;
  private cubeCam: THREE.CubeCamera | null = null;
  private cubeTick = 0;

  private lastW = 0;
  private lastH = 0;
  private initialized = false;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
  }

  ensureInitialized(width: number, height: number): void {
    if (!this.initialized) {
      this.initialized = true;

      const rt = new THREE.WebGLRenderTarget(width, height, {
        type: THREE.HalfFloatType,
        samples: 4,
      });
      const composer = new EffectComposer(this.renderer, rt);
      composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      composer.setSize(width, height);

      const renderPass = new RenderPass(this.scene, this.camera);
      composer.addPass(renderPass);

      const gtaoPass = new GTAOPass(this.scene, this.camera, width, height);
      gtaoPass.output = GTAOPass.OUTPUT.Default;
      gtaoPass.blendIntensity = 0.72;
      gtaoPass.updateGtaoMaterial({
        radius: 12.5,
        distanceExponent: 1.4,
        thickness: 6.5,
        scale: 1.15,
        samples: 16,
        distanceFallOff: 0.85,
      });
      gtaoPass.updatePdMaterial({
        lumaPhi: 10,
        depthPhi: 2,
        normalPhi: 3,
        radius: 4,
        radiusExponent: 2,
        rings: 2,
        samples: 12,
      });
      composer.addPass(gtaoPass);

      const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.48, 0.62, 0.86);
      composer.addPass(bloomPass);

      const volumetricPass = new ShaderPass(RtxVolumetricShader);
      composer.addPass(volumetricPass);

      const outputPass = new OutputPass();
      composer.addPass(outputPass);

      this.composer = composer;
      this.renderPass = renderPass;
      this.gtaoPass = gtaoPass;
      this.bloomPass = bloomPass;
      this.volumetricPass = volumetricPass;
      this.outputPass = outputPass;

      // Live real-time dynamic reflection probe CubeCamera (256px HDR with mipmaps!)
      this.cubeRT = new THREE.WebGLCubeRenderTarget(256, {
        type: THREE.HalfFloatType,
        generateMipmaps: true,
        minFilter: THREE.LinearMipmapLinearFilter,
      });
      this.cubeCam = new THREE.CubeCamera(4, 1600, this.cubeRT);

      this.lastW = width;
      this.lastH = height;
      return;
    }

    if (this.composer && (width !== this.lastW || height !== this.lastH)) {
      this.lastW = width;
      this.lastH = height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(width, height);
      this.gtaoPass?.setSize(width, height);
      this.bloomPass?.setSize(width, height);
    }
  }

  /** Capture a real-time 360-degree HDR environment reflection cube around the focal car / camera! */
  updateLiveReflections(
    probePos: THREE.Vector3,
    hideObject?: THREE.Object3D | null,
    force = false,
  ): THREE.CubeTexture | null {
    if (!this.cubeCam || !this.cubeRT) return null;
    this.cubeTick++;
    if (!force && this.cubeTick % 2 !== 0) {
      return this.cubeRT.texture;
    }
    const prevVis = hideObject ? hideObject.visible : false;
    if (hideObject) hideObject.visible = false;
    const prevFog = this.scene.fog;
    this.cubeCam.position.copy(probePos);
    this.cubeCam.update(this.renderer, this.scene);
    this.scene.fog = prevFog;
    if (hideObject) hideObject.visible = prevVis;
    return this.cubeRT.texture;
  }

  getReflectionTexture(): THREE.CubeTexture | null {
    return this.cubeRT?.texture ?? null;
  }

  render(opts: {
    width: number;
    height: number;
    sunWorldPos: THREE.Vector3;
    sunColorHex: number;
    nightMode: boolean;
    speedFrac: number;
    bloomStrength?: number;
  }): void {
    this.ensureInitialized(opts.width, opts.height);
    if (!this.composer || !this.volumetricPass || !this.bloomPass) return;

    // Project 3D sun / sky light direction into screen UV space for real volumetric god-rays!
    const proj = opts.sunWorldPos.clone().project(this.camera);
    const inFront = proj.z < 1.0 && proj.z > -1.0;
    const sx = proj.x * 0.5 + 0.5;
    const sy = proj.y * 0.5 + 0.5;
    const marginFade =
      inFront
        ? Math.max(0, 1 - Math.max(0, Math.hypot(sx - 0.5, sy - 0.5) - 0.35) * 1.15)
        : 0;

    const u = this.volumetricPass.uniforms;
    u.uSunScreen.value.set(sx, sy);
    u.uSunVisible.value = marginFade;
    u.uSunColor.value.setHex(opts.sunColorHex);
    u.uGodRayStrength.value = opts.nightMode ? 0.34 : 0.28;
    u.uFlareStrength.value = opts.nightMode ? 0.34 : 0.22;
    u.uSpeedFrac.value = Math.max(0, Math.min(1, opts.speedFrac));
    u.uNightMode.value = opts.nightMode ? 1.0 : 0.0;
    u.uResolution.value.set(opts.width, opts.height);

    this.bloomPass.strength = opts.bloomStrength ?? (opts.nightMode ? 0.62 : 0.42);
    this.bloomPass.threshold = opts.nightMode ? 0.78 : 0.88;

    this.composer.render();
  }

  dispose(): void {
    this.composer?.dispose();
    this.gtaoPass?.dispose();
    this.bloomPass?.dispose();
    this.renderPass?.dispose();
    this.outputPass?.dispose();
    this.cubeRT?.dispose();
    this.composer = null;
    this.renderPass = null;
    this.gtaoPass = null;
    this.bloomPass = null;
    this.volumetricPass = null;
    this.outputPass = null;
    this.cubeRT = null;
    this.cubeCam = null;
    this.initialized = false;
  }
}
