import * as THREE from 'three';

let cachedGlowTex: THREE.CanvasTexture | null = null;
let cachedAnamorphicTex: THREE.CanvasTexture | null = null;
let cachedDustCloudTex: THREE.CanvasTexture | null = null;

/** Soft organic multi-puff cloud billboard texture (replaces ugly hard grey 3D smoke balls!) */
export function getSoftDustCloudTexture(): THREE.CanvasTexture {
  if (cachedDustCloudTex) return cachedDustCloudTex;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  // Layer 7 soft off-center radial cloud lobes for an authentic painterly rally dust puff!
  const puffs: Array<[number, number, number, number]> = [
    [64, 64, 48, 0.46],
    [48, 56, 34, 0.34],
    [80, 58, 32, 0.32],
    [56, 78, 34, 0.3],
    [76, 74, 30, 0.28],
    [64, 46, 28, 0.28],
    [62, 62, 24, 0.32],
  ];
  for (const [px, py, rad, alpha] of puffs) {
    const g = ctx.createRadialGradient(px, py, rad * 0.05, px, py, rad);
    g.addColorStop(0.0, `rgba(255, 252, 246, ${alpha})`);
    g.addColorStop(0.45, `rgba(245, 238, 228, ${alpha * 0.55})`);
    g.addColorStop(1.0, 'rgba(240, 232, 220, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  cachedDustCloudTex = new THREE.CanvasTexture(c);
  cachedDustCloudTex.minFilter = THREE.LinearFilter;
  cachedDustCloudTex.magFilter = THREE.LinearFilter;
  return cachedDustCloudTex;
}

/** Soft radial additive glow texture for headlight flares, tail glows, rocket exhausts & sparks */
export function getRadialGlowTexture(): THREE.CanvasTexture {
  if (cachedGlowTex) return cachedGlowTex;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const cx = size * 0.5;
  const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.22, 'rgba(255, 255, 255, 0.82)');
  grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.22)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  cachedGlowTex = new THREE.CanvasTexture(c);
  cachedGlowTex.minFilter = THREE.LinearFilter;
  cachedGlowTex.magFilter = THREE.LinearFilter;
  return cachedGlowTex;
}

/** Need-for-Speed horizontal anamorphic headlight/taillight streak flare texture */
export function getAnamorphicFlareTexture(): THREE.CanvasTexture {
  if (cachedAnamorphicTex) return cachedAnamorphicTex;
  const w = 256;
  const h = 64;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const cx = w * 0.5;
  const cy = h * 0.5;

  // Crisp bright core star
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 24);
  core.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  core.addColorStop(0.4, 'rgba(255, 255, 255, 0.55)');
  core.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, w, h);

  // Horizontal cinematic anamorphic light streak
  const bar = ctx.createLinearGradient(0, cy, w, cy);
  bar.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
  bar.addColorStop(0.32, 'rgba(255, 255, 255, 0.22)');
  bar.addColorStop(0.5, 'rgba(255, 255, 255, 0.92)');
  bar.addColorStop(0.68, 'rgba(255, 255, 255, 0.22)');
  bar.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = bar;
  ctx.fillRect(0, cy - 3.5, w, 7);

  cachedAnamorphicTex = new THREE.CanvasTexture(c);
  cachedAnamorphicTex.minFilter = THREE.LinearFilter;
  cachedAnamorphicTex.magFilter = THREE.LinearFilter;
  return cachedAnamorphicTex;
}

/**
 * Custom GLSL Hexagonal Fresnel Plasma Energy Shield Shader!
 * Renders an electric glowing sci-fi rim with animated scrolling hexagonal cells.
 */
export function createHexShieldMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0x38f8ff) },
      uCoreColor: { value: new THREE.Color(0x0284c7) },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      // Crisp hexagonal grid distance field
      float hexGrid(vec2 p) {
        p *= 1.65;
        vec2 r = vec2(1.0, 1.73205);
        vec2 h = r * 0.5;
        vec2 a = mod(p, r) - h;
        vec2 b = mod(p - h, r) - h;
        vec2 gv = dot(a, a) < dot(b, b) ? a : b;
        float d = max(abs(gv.x), dot(abs(gv), normalize(r)));
        return smoothstep(0.41, 0.49, d);
      }

      void main() {
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndotv, 2.4);
        vec2 uv = vec2(atan(vLocalPos.z, vLocalPos.x) * 2.5, vLocalPos.y * 0.55 - uTime * 0.65);
        float hex = hexGrid(uv);
        float scan = 0.72 + 0.28 * sin(vLocalPos.y * 2.4 - uTime * 7.5);
        float alpha = clamp(fresnel * 0.92 + hex * 0.34 * scan + 0.08, 0.0, 0.95);
        vec3 col = mix(uCoreColor, uColor, fresnel * 0.8 + hex * 0.45);
        col += vec3(0.75, 0.97, 1.0) * fresnel * fresnel * 0.85;
        gl_FragColor = vec4(col, alpha * 0.72);
      }
    `,
  });
}

/**
 * Custom GLSL Iridescent Prismatic Super-Star Aura Shader!
 */
export function createStarAuraMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      void main() {
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndotv, 2.0);
        float phase = uTime * 4.5 + vLocalPos.x * 0.35 + vLocalPos.y * 0.55;
        vec3 rainbow = 0.55 + 0.45 * cos(phase + vec3(0.0, 2.094, 4.188));
        vec3 gold = vec3(1.0, 0.88, 0.32);
        vec3 col = mix(gold, rainbow * 1.35, 0.62);
        float spark = pow(max(0.0, sin(vLocalPos.x * 3.0 - uTime * 9.0) * cos(vLocalPos.z * 3.0 + uTime * 7.0)), 4.0);
        col += vec3(1.0) * spark * 0.7;
        gl_FragColor = vec4(col, clamp(fresnel * 0.88 + spark * 0.32, 0.0, 0.92));
      }
    `,
  });
}

/**
 * Custom GLSL Iridescent Oil-on-Asphalt Rainbow Puddle Shader!
 */
export function createOilSlickMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float ang = atan(p.y, p.x);
        // Organic non-circular oil puddle silhouette
        float rad = length(p) + 0.14 * sin(ang * 3.0 + 0.5) + 0.08 * cos(ang * 5.0 - 1.2);
        float mask = 1.0 - smoothstep(0.76, 0.98, rad);
        if (mask < 0.02) discard;

        vec3 V = normalize(cameraPosition - vWorldPos);
        float viewAng = 1.0 - max(V.y, 0.0);
        float swirl = sin(p.x * 4.8 + cos(p.y * 4.0 + uTime * 0.35) * 1.8) * 0.5 + 0.5;
        vec3 irid = 0.5 + 0.5 * cos(6.283 * (swirl * 0.65 + viewAng * 1.25) + vec3(0.0, 2.094, 4.188));
        vec3 base = vec3(0.016, 0.017, 0.022);
        vec3 col = mix(base, irid * vec3(0.32, 0.34, 0.38), (0.26 + viewAng * 0.42) * smoothstep(0.95, 0.28, rad));
        // Subtle crisp glossy highlight across liquid oil surface
        col += vec3(0.75, 0.82, 0.90) * pow(swirl, 7.0) * (0.14 + viewAng * 0.22);
        gl_FragColor = vec4(col, mask * 0.94);
      }
    `,
  });
}

/**
 * Custom GLSL Volumetric Swirling Dust-Devil Tornado Funnel Shader!
 */
export function createTornadoVortexMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Organic whipping S-curve sway along height
        float sway = uv.y * uv.y;
        pos.x += sin(uTime * 3.4 + uv.y * 4.8) * 3.2 * sway;
        pos.z += cos(uTime * 2.9 + uv.y * 4.2) * 3.2 * sway;
        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        float spiral1 = sin(vUv.x * 18.85 + vUv.y * 14.0 - uTime * 9.5) * 0.5 + 0.5;
        float spiral2 = sin(vUv.x * 31.4 - vUv.y * 20.0 - uTime * 13.0) * 0.5 + 0.5;
        float bands = spiral1 * 0.65 + spiral2 * 0.35;
        float edgeFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float softEdge = smoothstep(0.05, 0.55, ndotv);

        vec3 dustDark = vec3(0.48, 0.34, 0.22);
        vec3 dustLight = vec3(0.88, 0.76, 0.60);
        vec3 col = mix(dustDark, dustLight, bands * 0.72 + vUv.y * 0.28);
        float alpha = (0.36 + bands * 0.44) * edgeFade * softEdge;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

interface TrailSample {
  x: number;
  y: number;
  z: number;
  rx: number;
  rz: number;
  r: number;
  g: number;
  b: number;
  intensity: number;
}

/**
 * Need-for-Speed Real-Time 3D Glowing Tail-Light & Nitrous Light-Ribbon System!
 * Streams twin glowing neon ribbons behind every car's left & right taillights as they carve corners,
 * shifting from crimson brake glow -> electric cyan nitrous plasma -> golden star trails!
 */
export class CarLightTrailSystem {
  private readonly maxSegs = 7;
  private readonly carCount: number;
  private readonly histories: TrailSample[][][] = []; // [car][0=L, 1=R][seg]
  private readonly meshes: THREE.Mesh[][] = [];
  private readonly geos: THREE.BufferGeometry[][] = [];

  constructor(scene: THREE.Scene, carCount = 4) {
    this.carCount = carCount;
    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });

    for (let c = 0; c < carCount; c++) {
      const carHist: TrailSample[][] = [[], []];
      const carMeshes: THREE.Mesh[] = [];
      const carGeos: THREE.BufferGeometry[] = [];
      for (let side = 0; side < 2; side++) {
        const vCount = this.maxSegs * 2;
        const pos = new Float32Array(vCount * 3);
        const col = new Float32Array(vCount * 3);
        const indices: number[] = [];
        for (let s = 0; s < this.maxSegs - 1; s++) {
          const i0 = s * 2;
          indices.push(i0, i0 + 1, i0 + 2);
          indices.push(i0 + 1, i0 + 3, i0 + 2);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        geo.setIndex(indices);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.frustumCulled = false;
        mesh.visible = false;
        scene.add(mesh);
        carGeos.push(geo);
        carMeshes.push(mesh);
      }
      this.histories.push(carHist);
      this.meshes.push(carMeshes);
      this.geos.push(carGeos);
    }
  }

  clearAll(): void {
    for (let c = 0; c < this.carCount; c++) {
      this.histories[c][0].length = 0;
      this.histories[c][1].length = 0;
      this.meshes[c][0].visible = false;
      this.meshes[c][1].visible = false;
    }
  }

  updateCarTrail(
    carIdx: number,
    active: boolean,
    worldX: number,
    worldY: number,
    worldZ: number,
    angle: number,
    speed: number,
    boosting: boolean,
    starActive: boolean,
    brakingOrDrifting: boolean,
    time: number,
    isNight = false,
  ): void {
    if (carIdx < 0 || carIdx >= this.carCount) return;

    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const rx = -sinA;
    const rz = cosA;

    // Subtle photographic night-camera taillight persistence (short & restrained, never long Tron ribbons!)
    let r = 1.0;
    let g = 0.08;
    let b = 0.06;
    let intensity = 0.0;

    if (starActive) {
      r = 0.72 + 0.28 * Math.sin(time * 9 + carIdx);
      g = 0.72 + 0.28 * Math.sin(time * 9 + 2.1 + carIdx);
      b = 0.72 + 0.28 * Math.sin(time * 9 + 4.2 + carIdx);
      intensity = 0.48;
    } else if (isNight && brakingOrDrifting && speed > 70) {
      r = 1.0;
      g = 0.1;
      b = 0.07;
      intensity = 0.28;
    } else if (isNight && speed > 135) {
      r = 1.0;
      g = 0.08;
      b = 0.06;
      intensity = Math.min(0.18, ((speed - 135) / 140) * 0.18);
    }
    void boosting;

    for (let side = 0; side < 2; side++) {
      const hist = this.histories[carIdx][side];
      const mesh = this.meshes[carIdx][side];
      const geo = this.geos[carIdx][side];

      if (!active || speed < 28 || intensity <= 0.01) {
        if (hist.length > 0) hist.pop();
        if (hist.length < 2) {
          mesh.visible = false;
          continue;
        }
      } else {
        const latOff = (side === 0 ? -2.18 : 2.18);
        const backOff = -6.65;
        const tx = worldX + cosA * backOff + rx * latOff;
        const tz = worldZ + sinA * backOff + rz * latOff;
        const ty = worldY + 2.42;

        // Clear trail if teleported / respawned
        if (hist.length > 0 && Math.hypot(tx - hist[0].x, tz - hist[0].z) > 28) {
          hist.length = 0;
        }

        hist.unshift({ x: tx, y: ty, z: tz, rx, rz, r, g, b, intensity });
        if (hist.length > this.maxSegs) hist.length = this.maxSegs;
      }

      if (hist.length < 2) {
        mesh.visible = false;
        continue;
      }
      mesh.visible = true;

      const posAttr = geo.attributes.position as THREE.BufferAttribute;
      const colAttr = geo.attributes.color as THREE.BufferAttribute;
      const pos = posAttr.array as Float32Array;
      const col = colAttr.array as Float32Array;

      const count = hist.length;
      for (let s = 0; s < this.maxSegs; s++) {
        const pt = hist[Math.min(s, count - 1)];
        const ageFrac = s / Math.max(1, count - 1);
        const inv = 1 - ageFrac;
        const fade = s < count ? inv * inv * inv * pt.intensity : 0;
        const halfW = (starActive ? 0.3 : 0.16) * (1 - ageFrac * 0.8);

        const vi = s * 2;
        pos[vi * 3] = pt.x - pt.rx * halfW;
        pos[vi * 3 + 1] = pt.y;
        pos[vi * 3 + 2] = pt.z - pt.rz * halfW;

        pos[(vi + 1) * 3] = pt.x + pt.rx * halfW;
        pos[(vi + 1) * 3 + 1] = pt.y;
        pos[(vi + 1) * 3 + 2] = pt.z + pt.rz * halfW;

        const cr = pt.r * fade;
        const cg = pt.g * fade;
        const cb = pt.b * fade;
        col[vi * 3] = cr;
        col[vi * 3 + 1] = cg;
        col[vi * 3 + 2] = cb;
        col[(vi + 1) * 3] = cr;
        col[(vi + 1) * 3 + 1] = cg;
        col[(vi + 1) * 3 + 2] = cb;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      geo.setDrawRange(0, (count - 1) * 6);
    }
  }
}

/**
 * Subtle Boost-Ignition Peripheral Speed Pulse!
 * NEVER renders during normal fast driving — only triggers a brief, faint ~0.55s peripheral rush
 * right when Turbo / Hyper-Jet engages so it feels punchy without ever obstructing visibility.
 */
export class SpeedLinesVfx {
  private readonly inst: THREE.InstancedMesh;
  private readonly count = 18;
  private readonly dummy = new THREE.Object3D();
  private readonly seeds: Array<{ angle: number; radius: number; phase: number; speed: number }> = [];
  private readonly forward = new THREE.Vector3();
  private readonly right = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly pos = new THREE.Vector3();
  private readonly mat: THREE.MeshBasicMaterial;
  private wasBoosting = false;
  private pulseTimer = 0;
  private lastTime = 0;

  constructor(scene: THREE.Scene) {
    const geo = new THREE.CylinderGeometry(0.02, 0.055, 1.0, 5);
    geo.rotateX(Math.PI * 0.5);
    this.mat = new THREE.MeshBasicMaterial({
      color: 0xffc878,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.inst = new THREE.InstancedMesh(geo, this.mat, this.count);
    this.inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.inst.frustumCulled = false;
    this.inst.visible = false;
    scene.add(this.inst);

    for (let i = 0; i < this.count; i++) {
      this.seeds.push({
        angle: (i / this.count) * Math.PI * 2 + (i % 3) * 0.21,
        // Pushed far out to the screen periphery so the road ahead is 100% clear!
        radius: 17.5 + (i % 4) * 2.8,
        phase: (i * 0.37) % 1,
        speed: 2.4 + (i % 3) * 0.45,
      });
    }
  }

  update(cam: THREE.PerspectiveCamera, _speedFrac: number, boosting: boolean, time: number): void {
    const dt = Math.max(0, Math.min(0.05, time - this.lastTime));
    this.lastTime = time;

    // Trigger ONLY a brief 0.55s ignition pulse when boost starts (never stays on continuously!)
    if (boosting && !this.wasBoosting) {
      this.pulseTimer = 0.55;
    }
    this.wasBoosting = boosting;

    if (!boosting) {
      this.pulseTimer = Math.max(0, this.pulseTimer - dt * 2.2);
    } else if (this.pulseTimer > 0) {
      this.pulseTimer = Math.max(0, this.pulseTimer - dt);
    }

    if (this.pulseTimer <= 0.01) {
      this.inst.visible = false;
      return;
    }

    const fade = Math.sin(Math.min(1, this.pulseTimer / 0.55) * Math.PI * 0.5);
    this.inst.visible = true;
    this.mat.opacity = Math.min(0.2, fade * 0.2);

    cam.updateMatrixWorld();
    this.forward.set(0, 0, -1).applyQuaternion(cam.quaternion);
    this.right.set(1, 0, 0).applyQuaternion(cam.quaternion);
    this.up.set(0, 1, 0).applyQuaternion(cam.quaternion);

    const streakLen = 4.2 + fade * 5.2;
    for (let i = 0; i < this.count; i++) {
      const sd = this.seeds[i];
      const zTravel = 1.0 - ((sd.phase + time * sd.speed * 1.45) % 1.0);
      const distAhead = 10.0 + zTravel * 32.0;
      const rad = sd.radius * (0.88 + zTravel * 0.45);

      this.pos
        .copy(cam.position)
        .addScaledVector(this.forward, distAhead)
        .addScaledVector(this.right, Math.cos(sd.angle) * rad * 1.45)
        .addScaledVector(this.up, Math.sin(sd.angle) * rad * 0.92);

      this.dummy.position.copy(this.pos);
      this.dummy.quaternion.copy(cam.quaternion);
      this.dummy.scale.set(1, 1, streakLen);
      this.dummy.updateMatrix();
      this.inst.setMatrixAt(i, this.dummy.matrix);
    }
    this.inst.instanceMatrix.needsUpdate = true;
  }
}

/**
 * Custom GLSL Volumetric Supersonic Rocket-Fire Exhaust Plume Shader!
 * Renders roaring animated rocket flames shooting out of the exhaust pipes:
 * white-hot combustion throat -> pulsing supersonic Mach shock diamonds ->
 * incandescent yellow-gold flame body -> ragged molten orange-red fiery tips!
 */
export function createRocketExhaustPlumeMaterial(isInnerCore = false): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
      uMode: { value: 0.0 }, // 0 = Rocket Fire, 1 = Star Gold/Plasma, 2 = Antilag Backfire Pop
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vUv = uv;
        // Tapered rocket cone has uv.y = 0 at exhaust pipe nozzle (x=0) and uv.y = 1 at sharp flame tip (x=-len)!
        float tailT = clamp(uv.y, 0.0, 1.0);
        vec3 pos = position;

        // Tight supersonic rocket shimmer (NO fat balloon bulge!)
        float shimmer = sin(tailT * 18.0 - uTime * 72.0 + uv.x * 6.283) * 0.055;
        pos.yz *= (1.0 + shimmer * tailT);

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uMode;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        // t = 0 right at the exhaust pipe mouth, t = 1 at the sharp pointed tip
        float t = clamp(vUv.y, 0.0, 1.0);
        float ang = vUv.x * 6.2831853;

        // High-speed directional flame streaks running straight backward along the jet
        float streak = 0.5 + 0.5 * sin(ang * 5.0 + sin(t * 9.0 - uTime * 48.0) * 1.4);
        float flutter = 0.5 + 0.5 * sin(t * 24.0 - uTime * 84.0 + ang * 2.0);

        // Crisp pulsing Mach shock diamonds along the jet axis
        float mach = pow(max(0.0, sin(t * 22.0 - uTime * 46.0) * 0.5 + 0.5), 5.0) * smoothstep(0.92, 0.08, t);

        // Solid sharp jet body for 75% of length, tapering cleanly to a needle point at t -> 1.0
        float tipMask = smoothstep(0.0, 0.03, t) * smoothstep(1.0, 0.58 + streak * 0.18, t);
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float volSoft = pow(clamp(ndotv, 0.0, 1.0), ${isInnerCore ? '0.45' : '0.72'});

        // Authentic rocket thruster palette: blue-white supersonic throat -> hot gold -> sharp orange-red tip
        vec3 blueThroat = vec3(0.45, 0.86, 1.0);
        vec3 whiteCore  = vec3(1.0, 0.99, 0.94);
        vec3 hotGold    = vec3(1.0, 0.72, 0.14);
        vec3 rocketOrg  = vec3(1.0, 0.30, 0.03);
        vec3 deepTip    = vec3(0.88, 0.08, 0.0);

        vec3 col;
        if (uMode > 1.5) {
          // Brief antilag exhaust backfire pop (orange/yellow)
          col = mix(hotGold, rocketOrg, smoothstep(0.15, 0.8, t));
        } else {
          col = mix(whiteCore, hotGold, smoothstep(0.14, 0.45, t));
          col = mix(col, rocketOrg, smoothstep(0.42, 0.78, t));
          col = mix(col, deepTip, smoothstep(0.75, 1.0, t));
          // Signature electric-blue rocket combustion collar right out of the dark pipe!
          float collar = smoothstep(0.32, 0.0, t);
          col = mix(col, blueThroat, collar * ${isInnerCore ? '0.35' : '0.72'});
          // Bright Mach shock diamond rings
          col += vec3(0.95, 0.96, 1.0) * mach * ${isInnerCore ? '0.9' : '0.45'};
        }

        float alpha = tipMask * volSoft * (0.76 + flutter * 0.24) * uIntensity;
        ${isInnerCore ? 'alpha *= 1.25;' : 'alpha *= 0.92;'}
        alpha = clamp(alpha, 0.0, 1.0);
        if (alpha < 0.02) discard;

        gl_FragColor = vec4(col * (1.2 + mach * 0.45), alpha);
      }
    `,
  });
}
