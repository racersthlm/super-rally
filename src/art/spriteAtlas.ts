export interface LiverySpec {
  name: string;
  body: [number, number, number];
  shade: [number, number, number];
  highlight: [number, number, number];
  stripe: [number, number, number];
  wing: [number, number, number];
  hex: string;
  accentHex: string;
}

export const LIVERIES: LiverySpec[] = [
  {
    name: 'RED',
    body: [228, 46, 40],
    shade: [152, 24, 24],
    highlight: [255, 118, 98],
    stripe: [246, 248, 252],
    wing: [246, 248, 252],
    hex: '#e63229',
    accentHex: '#ffffff',
  },
  {
    name: 'BLUE',
    body: [26, 92, 226],
    shade: [18, 56, 152],
    highlight: [92, 162, 255],
    stripe: [246, 248, 252],
    wing: [246, 248, 252],
    hex: '#2563eb',
    accentHex: '#ffffff',
  },
  {
    name: 'YEL',
    body: [244, 186, 30],
    shade: [176, 118, 16],
    highlight: [255, 234, 118],
    stripe: [30, 36, 48],
    wing: [26, 30, 42],
    hex: '#f4ba1e',
    accentHex: '#1e2430',
  },
  {
    name: 'GRN',
    body: [38, 178, 86],
    shade: [20, 114, 54],
    highlight: [112, 236, 146],
    stripe: [244, 248, 252],
    wing: [244, 248, 252],
    hex: '#26b256',
    accentHex: '#f4f8fc',
  },
];

export const CAR_ANGLE_COUNT = 64;
const SPRITE_SIZE = 20;

/**
 * Sample a crisp pixel-art rally car blueprint in local coordinates:
 * +lx = forward (nose), +ly = right side.
 * Dimensions roughly 13px long (-6.5..+6.5) x 8.4px wide (-4.2..+4.2).
 */
function sampleRallyCarPixel(lx: number, ly: number, liv: LiverySpec): [number, number, number, number] | null {
  const ax = Math.abs(lx);
  const ay = Math.abs(ly);

  // Tires protruding slightly at front & rear wheel wells
  const inFrontWheel = lx >= 2.1 && lx <= 4.7 && ay >= 3.4 && ay <= 4.6;
  const inRearWheel = lx >= -4.7 && lx <= -2.1 && ay >= 3.4 && ay <= 4.6;
  if (inFrontWheel || inRearWheel) {
    return [24, 26, 32, 255];
  }

  // Tapered rally car nose & tail silhouette
  const halfW = lx > 4.6 ? 3.2 : lx < -5.2 ? 3.5 : 3.9;
  if (ax > 6.4 || ay > halfW) {
    return null;
  }

  // Twin bright rally pod headlights on the nose!
  if (lx > 5.2 && ay > 1.2 && ay < 2.8) {
    return [255, 248, 176, 255];
  }

  // Rear rally wing / spoiler
  if (lx < -4.9 && ay < 3.6) {
    return [liv.wing[0], liv.wing[1], liv.wing[2], 255];
  }

  // Tail brake lights
  if (lx < -5.8 && ay > 1.3 && ay < 2.9) {
    return [255, 64, 54, 255];
  }

  // Front windshield (angled dark blue-teal glass with specular highlight)
  if (lx >= 0.9 && lx <= 2.9 && ay <= 2.75) {
    if (ly < -0.6 && lx > 1.6) {
      return [142, 206, 242, 255];
    }
    return [26, 46, 74, 255];
  }

  // Rear window
  if (lx >= -3.8 && lx <= -2.5 && ay <= 2.4) {
    return [28, 42, 66, 255];
  }

  // Cabin roof & roof scoop
  if (lx >= -2.5 && lx <= 0.9 && ay <= 2.55) {
    if (lx >= -0.8 && lx <= 0.4 && ay <= 0.85) {
      return [liv.stripe[0], liv.stripe[1], liv.stripe[2], 255];
    }
    return [liv.highlight[0], liv.highlight[1], liv.highlight[2], 255];
  }

  // Center rally racing stripe across hood & trunk
  if (ay <= 1.05 && lx >= -4.8 && lx <= 5.4) {
    return [liv.stripe[0], liv.stripe[1], liv.stripe[2], 255];
  }

  // Side shading for 2.5D retro pop (top-left lit)
  if (ly > 2.3 || lx < -4.2) {
    return [liv.shade[0], liv.shade[1], liv.shade[2], 255];
  }
  if (ly < -2.3 && lx > -2) {
    return [liv.highlight[0], liv.highlight[1], liv.highlight[2], 255];
  }

  return [liv.body[0], liv.body[1], liv.body[2], 255];
}

function generateCarFrame(liv: LiverySpec, angle: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = SPRITE_SIZE;
  c.height = SPRITE_SIZE;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(SPRITE_SIZE, SPRITE_SIZE);
  const d = img.data;

  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const half = SPRITE_SIZE * 0.5;

  // First pass: crisp body rasterization
  const occupied = new Uint8Array(SPRITE_SIZE * SPRITE_SIZE);
  for (let py = 0; py < SPRITE_SIZE; py++) {
    for (let px = 0; px < SPRITE_SIZE; px++) {
      const dx = px + 0.5 - half;
      const dy = py + 0.5 - half;
      // Inverse rotate into car local frame
      const lx = dx * cosA + dy * sinA;
      const ly = -dx * sinA + dy * cosA;
      const col = sampleRallyCarPixel(lx, ly, liv);
      if (col) {
        const idx = py * SPRITE_SIZE + px;
        occupied[idx] = 1;
        const o = idx * 4;
        d[o] = col[0];
        d[o + 1] = col[1];
        d[o + 2] = col[2];
        d[o + 3] = col[3];
      }
    }
  }

  // Second pass: crisp 1px dark arcade outline so every car stands out on ANY surface!
  for (let py = 1; py < SPRITE_SIZE - 1; py++) {
    for (let px = 1; px < SPRITE_SIZE - 1; px++) {
      const idx = py * SPRITE_SIZE + px;
      if (occupied[idx]) continue;
      if (
        occupied[idx - 1] ||
        occupied[idx + 1] ||
        occupied[idx - SPRITE_SIZE] ||
        occupied[idx + SPRITE_SIZE]
      ) {
        const o = idx * 4;
        d[o] = 14;
        d[o + 1] = 16;
        d[o + 2] = 22;
        d[o + 3] = 255;
      }
    }
  }

  ctx.putImageData(img, 0, 0);
  return c;
}

export class SpriteAtlas {
  /** carFrames[liveryIndex][angleIndex 0..31] */
  readonly carFrames: HTMLCanvasElement[][] = [];

  constructor() {
    for (let l = 0; l < LIVERIES.length; l++) {
      const frames: HTMLCanvasElement[] = [];
      for (let a = 0; a < CAR_ANGLE_COUNT; a++) {
        const rad = (a / CAR_ANGLE_COUNT) * Math.PI * 2;
        frames.push(generateCarFrame(LIVERIES[l], rad));
      }
      this.carFrames.push(frames);
    }
  }

  getCarFrame(liveryIndex: number, angle: number): HTMLCanvasElement {
    const norm = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const idx = Math.round((norm / (Math.PI * 2)) * CAR_ANGLE_COUNT) % CAR_ANGLE_COUNT;
    return this.carFrames[liveryIndex % this.carFrames.length][idx];
  }
}

export function drawGoldenWrench(ctx: CanvasRenderingContext2D, x: number, y: number, phase: number): void {
  const ix = Math.round(x);
  const iy = Math.round(y);
  const bob = Math.round(Math.sin(phase) * 1.5);
  const squeeze = Math.max(0.35, Math.abs(Math.cos(phase * 0.7)));

  ctx.save();
  ctx.translate(ix, iy + bob);
  // Drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(-4, 4 - bob, 8, 2);

  ctx.scale(squeeze, 1);
  // Crisp pixel-art golden wrench (Super Sprint signature pickup!)
  ctx.fillStyle = '#241808';
  ctx.fillRect(-5, -4, 10, 8);
  ctx.fillStyle = '#f5a623';
  ctx.fillRect(-4, -3, 3, 6);
  ctx.fillRect(1, -3, 3, 6);
  ctx.fillRect(-2, -1, 4, 2);
  // Wrench jaw notches
  ctx.fillStyle = '#241808';
  ctx.fillRect(-4, -1, 1, 2);
  ctx.fillRect(3, -1, 1, 2);
  // Bright gold gleam
  ctx.fillStyle = '#fff394';
  ctx.fillRect(-3, -3, 2, 1);
  ctx.fillRect(-1, -1, 2, 1);
  ctx.fillRect(1, -3, 2, 1);
  ctx.restore();
}

export function drawRescueHelicopter(ctx: CanvasRenderingContext2D, x: number, y: number, time: number): void {
  const ix = Math.round(x);
  const iy = Math.round(y);
  ctx.save();
  ctx.translate(ix, iy);

  // Drop shadow way below
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(-8, 16, 16, 7);

  // Tail boom
  ctx.fillStyle = '#d93829';
  ctx.fillRect(-14, -2, 8, 4);
  ctx.fillStyle = '#ffd54f';
  ctx.fillRect(-15, -4, 3, 7);

  // Main fuselage (yellow/red rescue chopper)
  ctx.fillStyle = '#141822';
  ctx.fillRect(-7, -6, 15, 12);
  ctx.fillStyle = '#f2c94c';
  ctx.fillRect(-6, -5, 13, 10);
  ctx.fillStyle = '#d93829';
  ctx.fillRect(-6, -2, 13, 4);
  // Cockpit canopy
  ctx.fillStyle = '#7cd4ff';
  ctx.fillRect(3, -4, 4, 8);

  // Spinning rotor blades
  const rot = time * 26;
  ctx.strokeStyle = 'rgba(240, 248, 255, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(Math.cos(rot) * -15, Math.sin(rot) * -15);
  ctx.lineTo(Math.cos(rot) * 15, Math.sin(rot) * 15);
  ctx.moveTo(Math.cos(rot + Math.PI * 0.5) * -15, Math.sin(rot + Math.PI * 0.5) * -15);
  ctx.lineTo(Math.cos(rot + Math.PI * 0.5) * 15, Math.sin(rot + Math.PI * 0.5) * 15);
  ctx.stroke();

  // Rotor hub
  ctx.fillStyle = '#202634';
  ctx.fillRect(-2, -2, 4, 4);
  ctx.restore();
}

export function drawTornado(ctx: CanvasRenderingContext2D, x: number, y: number, phase: number): void {
  const ix = Math.round(x);
  const iy = Math.round(y);
  ctx.save();
  ctx.translate(ix, iy);
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(-7, 4, 14, 4);
  // Stacked swirling dust rings (Super Sprint classic!)
  const rings = [
    { y: 3, r: 4, col: '#9e6b43' },
    { y: 0, r: 6, col: '#c48d5e' },
    { y: -3, r: 8, col: '#dfb285' },
    { y: -6, r: 10, col: '#f2d3af' },
  ];
  for (let i = 0; i < rings.length; i++) {
    const ring = rings[i];
    const ox = Math.round(Math.sin(phase + i * 1.5) * 2.5);
    ctx.fillStyle = ring.col;
    ctx.fillRect(ox - ring.r, ring.y - 1, ring.r * 2, 3);
  }
  ctx.restore();
}
