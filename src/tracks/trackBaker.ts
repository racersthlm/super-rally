import {
  BakedTrack,
  BiomeType,
  BridgeSpan,
  RampZone,
  RoadBump,
  RoadBumpKind,
  SampledNode,
  SpectatorProp,
  SplinePoint,
  SurfaceType,
  TrackDefinition,
  TrackPropSpawn,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../types';

/** Signed distance to rounded rectangle boundary: < 0 inside, >= 0 wall */
export function arenaSignedDist(
  x: number,
  y: number,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  cornerR: number,
): { sd: number; nx: number; ny: number } {
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const hx = (maxX - minX) * 0.5 - cornerR;
  const hy = (maxY - minY) * 0.5 - cornerR;

  const dx = x - cx;
  const dy = y - cy;
  const qx = Math.abs(dx) - hx;
  const qy = Math.abs(dy) - hy;

  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const outLen = Math.hypot(ox, oy);
  const inDist = Math.min(Math.max(qx, qy), 0);
  const sd = outLen + inDist - cornerR;

  let gx = 0;
  let gy = 0;
  if (outLen > 1e-4) {
    gx = (ox / outLen) * (dx >= 0 ? -1 : 1);
    gy = (oy / outLen) * (dy >= 0 ? -1 : 1);
  } else if (qx > qy) {
    gx = dx >= 0 ? -1 : 1;
  } else {
    gy = dy >= 0 ? -1 : 1;
  }
  return { sd, nx: gx, ny: gy };
}

/** Deterministic integer hash for crisp retro dithering & noise */
function hash2(x: number, y: number, seed = 1337): number {
  let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

interface RawSample {
  x: number;
  y: number;
  halfWidth: number;
  surface: SurfaceType;
  bridge: boolean;
  kerb: 'red-white' | 'yellow-black' | 'stone' | 'wood';
  segIdx: number;
  segFrac: number;
}

function sampleClosedSpline(def: TrackDefinition): { nodes: SampledNode[]; kerbs: string[]; totalLength: number } {
  const pts: SplinePoint[] = def.points;
  const n = pts.length;
  const subSteps = 24;
  const raw: RawSample[] = [];

  const roadWidthMult = 1.58;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const w1 = Math.min(53, (p1.width ?? def.defaultWidth) * roadWidthMult);
    const w2 = Math.min(53, (p2.width ?? def.defaultWidth) * roadWidthMult);

    for (let s = 0; s < subSteps; s++) {
      const f = s / subSteps;
      const x = catmullRom(p0.x, p1.x, p2.x, p3.x, f);
      const y = catmullRom(p0.y, p1.y, p2.y, p3.y, f);
      const halfWidth = w1 + (w2 - w1) * f;
      const surface = f < 0.5 ? p1.surface : p2.surface === p1.surface ? p1.surface : p1.surface;
      const bridge = Boolean(p1.bridge && p2.bridge) || Boolean(p1.bridge && f < 0.72) || Boolean(p2.bridge && f > 0.28);
      raw.push({
        x,
        y,
        halfWidth,
        surface,
        bridge,
        kerb: p1.kerb ?? 'yellow-black',
        segIdx: i,
        segFrac: f,
      });
    }
  }

  // Compute cumulative arc length
  const cumLen = new Float64Array(raw.length + 1);
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i];
    const b = raw[(i + 1) % raw.length];
    cumLen[i + 1] = cumLen[i] + Math.hypot(b.x - a.x, b.y - a.y);
  }
  const totalLength = cumLen[raw.length];

  // Resample to uniform 640 nodes around the full 1280x800 rally stage
  const targetCount = 640;
  const nodes: SampledNode[] = [];
  const kerbs: string[] = [];
  let rIdx = 0;

  for (let i = 0; i < targetCount; i++) {
    const targetDist = (i / targetCount) * totalLength;
    while (rIdx < raw.length - 1 && cumLen[rIdx + 1] < targetDist) {
      rIdx++;
    }
    const segLen = Math.max(1e-6, cumLen[rIdx + 1] - cumLen[rIdx]);
    const alpha = (targetDist - cumLen[rIdx]) / segLen;
    const a = raw[rIdx];
    const b = raw[(rIdx + 1) % raw.length];

    nodes.push({
      x: a.x + (b.x - a.x) * alpha,
      y: a.y + (b.y - a.y) * alpha,
      tx: 1,
      ty: 0,
      nx: 0,
      ny: 1,
      halfWidth: a.halfWidth + (b.halfWidth - a.halfWidth) * alpha,
      surface: alpha < 0.5 ? a.surface : b.surface,
      bridge: a.bridge || b.bridge,
      curvature: 0,
      distFromStart: targetDist,
      t: i / targetCount,
    });
    kerbs.push(a.kerb);
  }

  // Compute smooth tangents, normals, and curvature
  for (let i = 0; i < targetCount; i++) {
    const prev = nodes[(i - 2 + targetCount) % targetCount];
    const next = nodes[(i + 2) % targetCount];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    nodes[i].tx = dx / len;
    nodes[i].ty = dy / len;
    nodes[i].nx = -nodes[i].ty;
    nodes[i].ny = nodes[i].tx;
  }

  for (let i = 0; i < targetCount; i++) {
    const prev = nodes[(i - 6 + targetCount) % targetCount];
    const next = nodes[(i + 6) % targetCount];
    // Signed cross product gives turning rate
    nodes[i].curvature = prev.tx * next.ty - prev.ty * next.tx;
  }

  return { nodes, kerbs, totalLength };
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

function rgb(r: number, g: number, b: number): RGB {
  return { r, g, b };
}

function biomePalette(biome: BiomeType): {
  grass1: RGB;
  grass2: RGB;
  grass3: RGB;
  hillDark: RGB;
  wallTop: RGB;
  wallSide: RGB;
  treeLight: RGB;
  treeMid: RGB;
  treeDark: RGB;
} {
  switch (biome) {
    case 'alpine':
      return {
        grass1: rgb(74, 114, 58),
        grass2: rgb(60, 96, 48),
        grass3: rgb(92, 130, 68),
        hillDark: rgb(44, 74, 38),
        wallTop: rgb(146, 136, 118),
        wallSide: rgb(92, 98, 72),
        treeLight: rgb(62, 116, 56),
        treeMid: rgb(38, 86, 42),
        treeDark: rgb(22, 58, 28),
      };
    case 'forest':
      return {
        grass1: rgb(56, 92, 46),
        grass2: rgb(44, 76, 38),
        grass3: rgb(72, 108, 54),
        hillDark: rgb(32, 58, 30),
        wallTop: rgb(138, 112, 82),
        wallSide: rgb(82, 68, 48),
        treeLight: rgb(54, 102, 48),
        treeMid: rgb(32, 74, 34),
        treeDark: rgb(18, 48, 22),
      };
    case 'highland':
      return {
        grass1: rgb(52, 98, 56),
        grass2: rgb(42, 82, 48),
        grass3: rgb(68, 114, 62),
        hillDark: rgb(31, 62, 38),
        wallTop: rgb(160, 168, 174),
        wallSide: rgb(94, 102, 110),
        treeLight: rgb(54, 102, 54),
        treeMid: rgb(36, 76, 40),
        treeDark: rgb(20, 48, 26),
      };
    case 'canyon':
      return {
        grass1: rgb(186, 108, 62),
        grass2: rgb(162, 88, 48),
        grass3: rgb(206, 128, 76),
        hillDark: rgb(128, 64, 36),
        wallTop: rgb(232, 206, 162),
        wallSide: rgb(148, 108, 72),
        treeLight: rgb(92, 138, 64),
        treeMid: rgb(62, 104, 44),
        treeDark: rgb(38, 68, 28),
      };
    case 'monte':
      return {
        grass1: rgb(172, 198, 218),
        grass2: rgb(146, 176, 202),
        grass3: rgb(202, 222, 238),
        hillDark: rgb(110, 138, 168),
        wallTop: rgb(226, 234, 242),
        wallSide: rgb(118, 136, 158),
        treeLight: rgb(180, 212, 226),
        treeMid: rgb(44, 94, 78),
        treeDark: rgb(22, 56, 52),
      };
    case 'rallycross':
      return {
        grass1: rgb(72, 112, 58),
        grass2: rgb(58, 94, 46),
        grass3: rgb(88, 128, 68),
        hillDark: rgb(42, 74, 36),
        wallTop: rgb(142, 136, 124),
        wallSide: rgb(88, 92, 74),
        treeLight: rgb(62, 118, 56),
        treeMid: rgb(38, 88, 42),
        treeDark: rgb(22, 58, 28),
      };
    case 'sakura':
      return {
        grass1: rgb(54, 128, 68),
        grass2: rgb(42, 108, 56),
        grass3: rgb(74, 148, 86),
        hillDark: rgb(32, 78, 48),
        wallTop: rgb(248, 224, 234),
        wallSide: rgb(146, 110, 126),
        treeLight: rgb(255, 192, 220),
        treeMid: rgb(242, 132, 176),
        treeDark: rgb(168, 72, 114),
      };
    case 'midnight':
      return {
        grass1: rgb(24, 32, 48),
        grass2: rgb(18, 24, 38),
        grass3: rgb(32, 42, 62),
        hillDark: rgb(12, 18, 30),
        wallTop: rgb(56, 214, 245),
        wallSide: rgb(30, 44, 68),
        treeLight: rgb(56, 220, 248),
        treeMid: rgb(38, 92, 146),
        treeDark: rgb(18, 34, 62),
      };
    case 'aurora':
      return {
        grass1: rgb(146, 186, 206),
        grass2: rgb(122, 164, 188),
        grass3: rgb(176, 214, 228),
        hillDark: rgb(74, 112, 138),
        wallTop: rgb(168, 248, 228),
        wallSide: rgb(62, 98, 122),
        treeLight: rgb(138, 238, 218),
        treeMid: rgb(34, 96, 86),
        treeDark: rgb(18, 54, 58),
      };
    case 'sahara':
      return {
        grass1: rgb(216, 166, 94),
        grass2: rgb(196, 144, 76),
        grass3: rgb(234, 188, 116),
        hillDark: rgb(154, 102, 48),
        wallTop: rgb(245, 224, 178),
        wallSide: rgb(168, 126, 72),
        treeLight: rgb(196, 148, 86),
        treeMid: rgb(148, 102, 54),
        treeDark: rgb(98, 64, 34),
      };
    case 'autumn':
      return {
        grass1: rgb(136, 112, 44),
        grass2: rgb(116, 92, 34),
        grass3: rgb(164, 128, 48),
        hillDark: rgb(88, 64, 26),
        wallTop: rgb(214, 152, 92),
        wallSide: rgb(118, 72, 38),
        treeLight: rgb(246, 168, 38),
        treeMid: rgb(218, 88, 30),
        treeDark: rgb(146, 38, 24),
      };
    case 'volcano':
      return {
        grass1: rgb(56, 48, 52),
        grass2: rgb(42, 36, 40),
        grass3: rgb(78, 56, 52),
        hillDark: rgb(28, 24, 28),
        wallTop: rgb(252, 124, 48),
        wallSide: rgb(74, 42, 38),
        treeLight: rgb(255, 110, 42),
        treeMid: rgb(72, 56, 58),
        treeDark: rgb(32, 26, 30),
      };
    case 'nordic':
      return {
        grass1: rgb(68, 116, 56),
        grass2: rgb(54, 98, 46),
        grass3: rgb(86, 132, 68),
        hillDark: rgb(38, 76, 36),
        wallTop: rgb(142, 134, 118),
        wallSide: rgb(88, 94, 72),
        treeLight: rgb(74, 126, 64),
        treeMid: rgb(42, 92, 44),
        treeDark: rgb(22, 58, 28),
      };
    case 'jungle':
      return {
        grass1: rgb(24, 108, 44),
        grass2: rgb(18, 86, 34),
        grass3: rgb(38, 134, 54),
        hillDark: rgb(12, 58, 24),
        wallTop: rgb(154, 134, 96),
        wallSide: rgb(84, 68, 44),
        treeLight: rgb(44, 154, 62),
        treeMid: rgb(20, 104, 40),
        treeDark: rgb(10, 58, 24),
      };
    case 'mediterranean':
      return {
        grass1: rgb(174, 164, 126),
        grass2: rgb(150, 140, 104),
        grass3: rgb(208, 200, 174),
        hillDark: rgb(118, 112, 82),
        wallTop: rgb(246, 248, 252),
        wallSide: rgb(166, 178, 192),
        treeLight: rgb(92, 126, 66),
        treeMid: rgb(62, 94, 46),
        treeDark: rgb(38, 62, 30),
      };
    case 'glacier':
      return {
        grass1: rgb(182, 216, 238),
        grass2: rgb(152, 192, 222),
        grass3: rgb(216, 238, 250),
        hillDark: rgb(94, 138, 176),
        wallTop: rgb(228, 246, 255),
        wallSide: rgb(104, 156, 198),
        treeLight: rgb(164, 228, 252),
        treeMid: rgb(72, 146, 184),
        treeDark: rgb(36, 86, 124),
      };
    case 'stadium':
      return {
        grass1: rgb(36, 142, 62),
        grass2: rgb(28, 122, 52),
        grass3: rgb(52, 168, 78),
        hillDark: rgb(22, 92, 42),
        wallTop: rgb(242, 246, 252),
        wallSide: rgb(56, 72, 98),
        treeLight: rgb(62, 168, 82),
        treeMid: rgb(34, 118, 54),
        treeDark: rgb(18, 72, 34),
      };
  }
}

function surfacePixelColor(surface: SurfaceType, x: number, y: number, distRatio: number): RGB {
  const n = hash2(x, y, 71);

  switch (surface) {
    case SurfaceType.Tarmac: {
      // Classic Super Sprint dark slate-charcoal asphalt with subtle aggregate grain
      const base = n > 0.78 ? 58 : n < 0.2 ? 42 : 49;
      const edgeDark = distRatio > 0.88 ? -6 : 0;
      return rgb(base + edgeDark, base + 2 + edgeDark, base + 10 + edgeDark);
    }
    case SurfaceType.WetTarmac: {
      // Rain-darkened slate asphalt (GPU shader adds realistic glossy wet reflection puddles!)
      const micro = (n - 0.5) * 9;
      const edgeDark = distRatio > 0.88 ? -5 : 0;
      return rgb(38 + micro + edgeDark, 42 + micro + edgeDark, 50 + micro + edgeDark);
    }
    case SurfaceType.Gravel: {
      // Rich packed rally gravel with subtle tire grooves & organic fine variation (no blocky Bayer grid!)
      const groove = Math.abs(distRatio - 0.42) < 0.16 ? -11 : 0;
      const micro = (n - 0.5) * 14 + Math.sin(x * 0.08 + y * 0.06) * 4;
      return rgb(174 + micro + groove, 136 + micro * 0.85 + groove * 0.9, 90 + micro * 0.7 + groove * 0.75);
    }
    case SurfaceType.Mud: {
      // Smooth organic wet dark-chocolate clay (GPU shader adds glossy standing-water ruts & PBR relief!)
      const rut = Math.abs(distRatio - 0.42) < 0.18 ? -10 : 0;
      const wave = Math.sin(x * 0.09 + y * 0.06) * 6 + Math.cos(x * 0.05 - y * 0.1) * 5;
      const micro = (n - 0.5) * 10;
      return rgb(76 + wave + micro + rut, 50 + wave * 0.7 + micro * 0.7 + rut * 0.7, 30 + wave * 0.5 + micro * 0.5 + rut * 0.5);
    }
    case SurfaceType.Water: {
      // Natural dark wet submerged riverbed stone/gravel (GPU shader renders crystal animated Fresnel water!)
      const deep = distRatio < 0.55 ? -8 : 6;
      const micro = (n - 0.5) * 10;
      return rgb(32 + deep + micro, 62 + deep + micro, 76 + deep + micro);
    }
    case SurfaceType.Snow: {
      // Crisp packed alpine snow with smooth icy tire tracks
      const iceGlaze = Math.max(0, 1 - Math.abs(distRatio - 0.42) / 0.22);
      const micro = (n - 0.5) * 10;
      const r = 216 - iceGlaze * 34 + micro;
      const g = 229 - iceGlaze * 20 + micro;
      const b = 242 - iceGlaze * 6 + micro;
      return rgb(r, g, b);
    }
    case SurfaceType.Oil: {
      // Deep glossy black oil base (GPU shader renders smooth mirror-gloss rainbow iridescence!)
      const micro = (n - 0.5) * 5;
      return rgb(18 + micro, 19 + micro, 24 + micro);
    }
    case SurfaceType.Ramp: {
      return rgb(164, 114, 60);
    }
    default:
      return rgb(60, 60, 60);
  }
}

interface ClosestResult {
  dist: number;
  signedDist: number;
  nodeIdx: number;
  node: SampledNode;
  nearX: number;
  nearY: number;
}

function findClosestOnLayer(
  x: number,
  y: number,
  nodes: SampledNode[],
  candidateIndices: number[],
): ClosestResult | null {
  let bestDistSq = Infinity;
  let bestIdx = -1;
  let bestNx = 0;
  let bestNy = 0;

  for (let c = 0; c < candidateIndices.length; c++) {
    const idx = candidateIndices[c];
    const a = nodes[idx];
    const b = nodes[(idx + 1) % nodes.length];
    const abx = b.x - a.x;
    const aby = b.y - a.y;
    const abLenSq = abx * abx + aby * aby;
    let t = abLenSq > 1e-6 ? ((x - a.x) * abx + (y - a.y) * aby) / abLenSq : 0;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const px = a.x + abx * t;
    const py = a.y + aby * t;
    const dx = x - px;
    const dy = y - py;
    const dSq = dx * dx + dy * dy;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestIdx = idx;
      bestNx = px;
      bestNy = py;
    }
  }

  if (bestIdx < 0) return null;
  const node = nodes[bestIdx];
  const dx = x - bestNx;
  const dy = y - bestNy;
  const dist = Math.sqrt(bestDistSq);
  const signedDist = dx * node.nx + dy * node.ny;
  return { dist, signedDist, nodeIdx: bestIdx, node, nearX: bestNx, nearY: bestNy };
}

/** Build a coarse spatial bucket grid of segment indices for fast pixel baking */
function buildSegmentGrid(
  nodes: SampledNode[],
  filterBridge: boolean,
  cellSize: number,
  pad: number,
): { cols: number; rows: number; cells: number[][] } {
  const cols = Math.ceil(WORLD_WIDTH / cellSize);
  const rows = Math.ceil(WORLD_HEIGHT / cellSize);
  const cells: number[][] = Array.from({ length: cols * rows }, () => []);

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    const b = nodes[(i + 1) % nodes.length];
    if (filterBridge) {
      if (!a.bridge && !b.bridge) continue;
    } else {
      if (a.bridge && b.bridge) continue;
    }
    const r = Math.max(a.halfWidth, b.halfWidth) + pad;
    const minX = Math.max(0, Math.floor((Math.min(a.x, b.x) - r) / cellSize));
    const maxX = Math.min(cols - 1, Math.floor((Math.max(a.x, b.x) + r) / cellSize));
    const minY = Math.max(0, Math.floor((Math.min(a.y, b.y) - r) / cellSize));
    const maxY = Math.min(rows - 1, Math.floor((Math.max(a.y, b.y) + r) / cellSize));

    for (let cy = minY; cy <= maxY; cy++) {
      for (let cx = minX; cx <= maxX; cx++) {
        cells[cy * cols + cx].push(i);
      }
    }
  }
  return { cols, rows, cells };
}

function drawPixelTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pal: ReturnType<typeof biomePalette>,
  biome: BiomeType,
): void {
  const ix = Math.round(x);
  const iy = Math.round(y);
  // Cast shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(ix - radius + 2, iy - radius + 4, radius * 2, radius * 2 - 2);

  if (biome === 'canyon' || biome === 'sahara' || biome === 'volcano') {
    // Desert boulder / cactus cluster
    ctx.fillStyle = '#8a4c2d';
    ctx.fillRect(ix - radius, iy - radius + 1, radius * 2, radius * 2 - 2);
    ctx.fillStyle = '#c47a49';
    ctx.fillRect(ix - radius + 1, iy - radius, radius * 2 - 3, radius * 2 - 4);
    ctx.fillStyle = '#e6a56e';
    ctx.fillRect(ix - radius + 2, iy - radius + 1, Math.max(2, radius - 2), Math.max(2, radius - 2));
    return;
  }

  // Layered retro pine/conifer silhouette
  ctx.fillStyle = `rgb(${pal.treeDark.r},${pal.treeDark.g},${pal.treeDark.b})`;
  ctx.fillRect(ix - radius, iy - radius + 2, radius * 2, radius * 2 - 3);
  ctx.fillRect(ix - radius + 2, iy - radius, radius * 2 - 4, radius * 2);

  ctx.fillStyle = `rgb(${pal.treeMid.r},${pal.treeMid.g},${pal.treeMid.b})`;
  ctx.fillRect(ix - radius + 1, iy - radius + 1, radius * 2 - 3, radius * 2 - 4);

  ctx.fillStyle = `rgb(${pal.treeLight.r},${pal.treeLight.g},${pal.treeLight.b})`;
  ctx.fillRect(ix - radius + 2, iy - radius + 1, Math.max(3, radius), Math.max(3, radius));
  // Tiny sunlit crown pixel
  ctx.fillStyle = biome === 'monte' ? '#f0f8ff' : '#96df7c';
  ctx.fillRect(ix - 1, iy - radius + 2, 2, 2);
}

function drawChevronSign(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  isLeftTurn: boolean,
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(angle);
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(-5, -2, 12, 6);
  // Board (classic rally red/white or yellow/black hairpin warning sign)
  ctx.fillStyle = '#181c24';
  ctx.fillRect(-6, -3, 12, 5);
  ctx.fillStyle = isLeftTurn ? '#ffd54f' : '#ff4c3b';
  ctx.fillRect(-5, -2, 10, 3);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-2, -2, 2, 3);
  ctx.fillRect(2, -2, 2, 3);
  ctx.restore();
}

export function bakeTrack(def: TrackDefinition): BakedTrack {
  const { nodes, totalLength } = sampleClosedSpline(def);
  const pal = biomePalette(def.biome);

  // Detect bridge spans
  const bridges: BridgeSpan[] = [];
  let inBridge = false;
  let spanStart = 0;
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].bridge && !inBridge) {
      inBridge = true;
      spanStart = i;
    } else if (!nodes[i].bridge && inBridge) {
      inBridge = false;
      const entry = nodes[spanStart];
      const exit = nodes[i - 1];
      bridges.push({
        startIdx: spanStart,
        endIdx: i - 1,
        entryX: entry.x,
        entryY: entry.y,
        exitX: exit.x,
        exitY: exit.y,
        style: def.biome === 'forest' || def.biome === 'sakura' || def.biome === 'autumn' || def.biome === 'jungle' ? 'wood' : 'stone',
      });
    }
  }

  const totalPixels = WORLD_WIDTH * WORLD_HEIGHT;
  const groundSurface = new Uint8Array(totalPixels);
  const bridgeSurface = new Uint8Array(totalPixels);
  const groundNormalX = new Int8Array(totalPixels);
  const groundNormalY = new Int8Array(totalPixels);
  const bridgeNormalX = new Int8Array(totalPixels);
  const bridgeNormalY = new Int8Array(totalPixels);

  const groundCanvas = document.createElement('canvas');
  groundCanvas.width = WORLD_WIDTH;
  groundCanvas.height = WORLD_HEIGHT;
  const gCtx = groundCanvas.getContext('2d')!;
  const gImg = gCtx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);
  const gData = gImg.data;

  const bridgeCanvas = document.createElement('canvas');
  bridgeCanvas.width = WORLD_WIDTH;
  bridgeCanvas.height = WORLD_HEIGHT;
  const bCtx = bridgeCanvas.getContext('2d')!;
  const bImg = bCtx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);
  const bData = bImg.data;

  const cellSize = 32;
  const groundGrid = buildSegmentGrid(nodes, false, cellSize, 22);
  const bridgeGrid = buildSegmentGrid(nodes, true, cellSize, 20);

  // Precompute patch world coords
  const patchList = def.patches.map((p) => {
    const idx = Math.floor(((p.t % 1) + 1) % 1 * nodes.length) % nodes.length;
    const node = nodes[idx];
    return {
      cx: node.x + node.nx * p.lateralFrac * node.halfWidth,
      cy: node.y + node.ny * p.lateralFrac * node.halfWidth,
      rx: p.radiusX,
      ry: p.radiusY,
      surface: p.surface,
      bridge: node.bridge,
    };
  });

  // Precompute ramp zones
  const ramps: RampZone[] = def.ramps.map((r) => {
    const idx = Math.floor(((r.t % 1) + 1) % 1 * nodes.length) % nodes.length;
    const node = nodes[idx];
    return {
      x: node.x,
      y: node.y,
      tx: node.tx,
      ty: node.ty,
      halfLen: r.length * 0.5,
      halfWidth: node.halfWidth * r.widthFrac,
      launchVz: r.launchVz,
    };
  });

  // 1) Bake pixel-art ground layer + masks + normals across WORLD_WIDTH x WORLD_HEIGHT
  for (let y = 0; y < WORLD_HEIGHT; y++) {
    const cy = Math.floor(y / cellSize);
    for (let x = 0; x < WORLD_WIDTH; x++) {
      const pIdx = y * WORLD_WIDTH + x;
      const o = pIdx * 4;

      const cx = Math.floor(x / cellSize);
      const candidates = groundGrid.cells[cy * groundGrid.cols + cx];
      const closest = candidates.length > 0 ? findClosestOnLayer(x, y, nodes, candidates) : null;

      // Default biome background terrain with dithered contour hills
      const hill =
        Math.sin(x * 0.025 + y * 0.018) * 0.5 +
        Math.cos(x * 0.015 - y * 0.032) * 0.5;
      const noise = hash2(x, y, 29);
      // Smooth continuous organic hillside color blend (eliminates blocky 4x4 Bayer checkerboard on 3D hills!)
      const blendT = Math.max(0, Math.min(1, hill * 0.5 + 0.5));
      const baseBg = blendT > 0.5
        ? rgb(
            pal.grass1.r + (pal.grass3.r - pal.grass1.r) * (blendT - 0.5) * 2,
            pal.grass1.g + (pal.grass3.g - pal.grass1.g) * (blendT - 0.5) * 2,
            pal.grass1.b + (pal.grass3.b - pal.grass1.b) * (blendT - 0.5) * 2,
          )
        : rgb(
            pal.hillDark.r + (pal.grass2.r - pal.hillDark.r) * blendT * 2,
            pal.hillDark.g + (pal.grass2.g - pal.hillDark.g) * blendT * 2,
            pal.hillDark.b + (pal.grass2.b - pal.hillDark.b) * blendT * 2,
          );
      const jitter = (noise - 0.5) * 8;
      const bg = rgb(baseBg.r + jitter, baseBg.g + jitter, baseBg.b + jitter);

      let outR = bg.r;
      let outG = bg.g;
      let outB = bg.b;

      if (closest) {
        const { dist, nodeIdx, node, nearX, nearY } = closest;
        const hw = node.halfWidth;
        const dx = nearX - x;
        const dy = nearY - y;
        const inv = dist > 1e-4 ? 1 / dist : 0;
        groundNormalX[pIdx] = Math.round(dx * inv * 127);
        groundNormalY[pIdx] = Math.round(dy * inv * 127);

        if (dist <= hw) {
          // Drivable road pixel with smooth organic surface transitions (NO blocky QR-code pixel dither!)
          let surf = node.surface;
          let blendSurf: SurfaceType | null = null;
          let blendAlpha = 0;

          // Check nearby spline nodes for a smooth continuous tarmac <-> gravel transition seam
          const lookAhead = 5;
          for (let off = 1; off <= lookAhead; off++) {
            const nFwd = nodes[(nodeIdx + off) % nodes.length];
            const nBwd = nodes[(nodeIdx - off + nodes.length) % nodes.length];
            if (nFwd.surface !== surf) {
              const wobble = Math.sin(dist * 0.22 + x * 0.09) * 0.14;
              blendSurf = nFwd.surface;
              blendAlpha = Math.max(0, Math.min(1, (1 - off / (lookAhead + 1)) * 0.6 + wobble));
              break;
            }
            if (nBwd.surface !== surf) {
              const wobble = Math.sin(dist * 0.22 - y * 0.09) * 0.14;
              blendSurf = nBwd.surface;
              blendAlpha = Math.max(0, Math.min(1, (1 - off / (lookAhead + 1)) * 0.6 + wobble));
              break;
            }
          }

          // Check hazard patches on ground layer with smooth organic contour + damp shoreline margin!
          let patchEdgeBlend = 0;
          let patchSurf: SurfaceType | null = null;
          let dampRimFactor = 0;
          for (let pi = 0; pi < patchList.length; pi++) {
            const pt = patchList[pi];
            if (pt.bridge) continue;
            const px = (x - pt.cx) / pt.rx;
            const py = (y - pt.cy) / pt.ry;
            const ang = Math.atan2(py, px);
            const organicR =
              0.88 +
              Math.sin(ang * 3 + pt.cx * 0.1) * 0.08 +
              Math.cos(ang * 5 - pt.cy * 0.1) * 0.05 +
              Math.sin(ang * 7 + pt.cx * 0.04) * 0.025;
            const eDist = Math.sqrt(px * px + py * py);
            if (eDist < organicR) {
              surf = pt.surface;
              blendSurf = null;
              const tEdge = eDist > organicR - 0.30 ? (eDist - (organicR - 0.30)) / 0.30 : 0;
              patchEdgeBlend = tEdge * tEdge * (3 - 2 * tEdge);
              patchSurf = node.surface;
            } else if (eDist < organicR + 0.18) {
              // Natural damp darkened rim around puddles, mud bogs & oil slicks!
              const rimT = 1 - (eDist - organicR) / 0.18;
              dampRimFactor = Math.max(dampRimFactor, rimT * rimT * 0.24);
            }
          }

          // Check ramps
          for (let ri = 0; ri < ramps.length; ri++) {
            const rp = ramps[ri];
            const rx = x - rp.x;
            const ry = y - rp.y;
            const along = rx * rp.tx + ry * rp.ty;
            const across = Math.abs(-rx * rp.ty + ry * rp.tx);
            if (Math.abs(along) <= rp.halfLen && across <= rp.halfWidth) {
              surf = SurfaceType.Ramp;
              blendSurf = null;
            }
          }

          groundSurface[pIdx] = surf;
          const col = surfacePixelColor(surf, x, y, dist / hw);
          outR = col.r;
          outG = col.g;
          outB = col.b;

          if (blendSurf !== null && blendAlpha > 0.01) {
            const bCol = surfacePixelColor(blendSurf, x, y, dist / hw);
            outR = outR + (bCol.r - outR) * blendAlpha;
            outG = outG + (bCol.g - outG) * blendAlpha;
            outB = outB + (bCol.b - outB) * blendAlpha;
          } else if (patchSurf !== null && patchEdgeBlend > 0.01) {
            const bCol = surfacePixelColor(patchSurf, x, y, dist / hw);
            // Smooth damp transition at patch edge
            const damp = 1 - (1 - patchEdgeBlend) * 0.22;
            const f = patchEdgeBlend * 0.72;
            outR = outR + (bCol.r * damp - outR) * f;
            outG = outG + (bCol.g * damp - outG) * f;
            outB = outB + (bCol.b * damp - outB) * f;
          } else if (dampRimFactor > 0.005) {
            const dMul = 1 - dampRimFactor;
            outR *= dMul;
            outG *= dMul;
            outB *= dMul;
          }

          // Center dashed rally stripe on tarmac / wet tarmac
          if (
            (surf === SurfaceType.Tarmac || surf === SurfaceType.WetTarmac) &&
            dist < 1.3 &&
            ((Math.floor(node.distFromStart / 10) & 1) === 0)
          ) {
            outR = 212;
            outG = 204;
            outB = 152;
          }

          // Crisp white edge line on tarmac/wet
          if ((surf === SurfaceType.Tarmac || surf === SurfaceType.WetTarmac) && dist > hw - 1.6) {
            outR = 208;
            outG = 214;
            outB = 224;
          }
        } else if (dist <= hw + 5.2) {
          // Natural rally shoulder verge + flush apex kerbs ONLY on tight corners (eliminates blurry white halo!)
          groundSurface[pIdx] = SurfaceType.Wall;
          const wallPos = dist - hw; // 0..5.2
          const stripe = Math.floor(node.distFromStart / 7) & 1;
          const isTightCorner = Math.abs(node.curvature) > 0.24;

          if (wallPos < 1.8 && isTightCorner) {
            // Crisp flush motorsport apex rumble kerb on corners
            if (stripe === 0) {
              outR = 204; outG = 46; outB = 40;
            } else {
              outR = 228; outG = 230; outB = 234;
            }
          } else {
            // Natural earthy dirt/gravel verge blending seamlessly from road shoulder into hillside grass!
            const vergeT = Math.min(1, wallPos / 5.2);
            const dirtR = 128 + (noise - 0.5) * 16;
            const dirtG = 108 + (noise - 0.5) * 14;
            const dirtB = 80 + (noise - 0.5) * 12;
            outR = dirtR + (bg.r - dirtR) * vergeT;
            outG = dirtG + (bg.g - dirtG) * vergeT;
            outB = dirtB + (bg.b - dirtB) * vergeT;
          }
        } else if (dist <= hw + 8.5) {
          // Subtle natural verge grass shadow under guardrail
          const f = (dist - (hw + 5.2)) / 3.3;
          const shade = 0.86 + f * 0.14;
          outR = bg.r * shade;
          outG = bg.g * shade;
          outB = bg.b * shade;
          groundSurface[pIdx] = SurfaceType.Wall;
          outR = Math.round(outR * 0.56);
          outG = Math.round(outG * 0.56);
          outB = Math.round(outB * 0.56);
        } else {
          groundSurface[pIdx] = SurfaceType.Wall;
        }
      } else {
        groundSurface[pIdx] = SurfaceType.Wall;
      }

      gData[o] = outR;
      gData[o + 1] = outG;
      gData[o + 2] = outB;
      gData[o + 3] = 255;
    }
  }

  // 2) Bake bridge upper deck layer (if track has bridges)
  if (bridges.length > 0) {
    for (let y = 0; y < WORLD_HEIGHT; y++) {
      const cy = Math.floor(y / cellSize);
      for (let x = 0; x < WORLD_WIDTH; x++) {
        const cx = Math.floor(x / cellSize);
        const candidates = bridgeGrid.cells[cy * bridgeGrid.cols + cx];
        if (candidates.length === 0) continue;

        const closest = findClosestOnLayer(x, y, nodes, candidates);
        if (!closest) continue;

        const pIdx = y * WORLD_WIDTH + x;
        const o = pIdx * 4;
        const { dist, node, nearX, nearY } = closest;

        // Clip bridge deck cleanly perpendicular to road at each bridge start/end
        // so no semicircular overhang hides cars entering/exiting the bridge!
        let insideAnyBridge = false;
        for (let bi = 0; bi < bridges.length; bi++) {
          const br = bridges[bi];
          const sNode = nodes[br.startIdx];
          const eNode = nodes[br.endIdx];
          const pastStart = (x - sNode.x) * sNode.tx + (y - sNode.y) * sNode.ty >= -2;
          const beforeEnd = (x - eNode.x) * eNode.tx + (y - eNode.y) * eNode.ty <= 2;
          if (pastStart && beforeEnd) {
            insideAnyBridge = true;
            break;
          }
        }
        if (!insideAnyBridge) continue;

        const hw = node.halfWidth;
        const dx = nearX - x;
        const dy = nearY - y;
        const inv = dist > 1e-4 ? 1 / dist : 0;
        bridgeNormalX[pIdx] = Math.round(dx * inv * 127);
        bridgeNormalY[pIdx] = Math.round(dy * inv * 127);

        if (dist <= hw) {
          bridgeSurface[pIdx] = node.surface;
          let col: RGB;
          if (def.biome === 'forest') {
            // Wooden timber plank bridge deck!
            const plank = Math.floor(node.distFromStart / 4) & 1;
            const seam = Math.floor(node.distFromStart) % 4 === 0;
            const n = hash2(x, y, 55);
            if (seam) {
              col = rgb(78, 50, 28);
            } else {
              const base = plank ? 148 : 132;
              const v = n > 0.7 ? 10 : n < 0.25 ? -10 : 0;
              col = rgb(base + v, base * 0.68 + v, base * 0.4 + v);
            }
          } else {
            col = surfacePixelColor(node.surface, x, y, dist / hw);
            if (dist < 1.3 && (Math.floor(node.distFromStart / 10) & 1) === 0) {
              col = rgb(224, 212, 152);
            }
          }
          bData[o] = col.r;
          bData[o + 1] = col.g;
          bData[o + 2] = col.b;
          bData[o + 3] = 255;

          // Cast dark bridge shadow onto the ground road below (offset +5, +6)
          const sx = x + 5;
          const sy = y + 6;
          if (sx < WORLD_WIDTH && sy < WORLD_HEIGHT) {
            const sIdx = (sy * WORLD_WIDTH + sx) * 4;
            gData[sIdx] = Math.round(gData[sIdx] * 0.52);
            gData[sIdx + 1] = Math.round(gData[sIdx + 1] * 0.52);
            gData[sIdx + 2] = Math.round(gData[sIdx + 2] * 0.52);
          }
        } else if (dist <= hw + 4.5) {
          // Bridge parapet guardrails
          bridgeSurface[pIdx] = SurfaceType.Wall;
          const post = Math.floor(node.distFromStart / 9) & 1;
          if (def.biome === 'forest') {
            bData[o] = post ? 192 : 132;
            bData[o + 1] = post ? 136 : 86;
            bData[o + 2] = post ? 78 : 46;
          } else {
            bData[o] = post ? 236 : 210;
            bData[o + 1] = post ? 240 : 54;
            bData[o + 2] = post ? 246 : 46;
          }
          bData[o + 3] = 255;
        }
      }
    }
  }

  gCtx.putImageData(gImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  // 3) Draw crisp pixel-art ramps with bold yellow chevrons
  for (const rp of ramps) {
    gCtx.save();
    gCtx.translate(Math.round(rp.x), Math.round(rp.y));
    gCtx.rotate(Math.atan2(rp.ty, rp.tx));
    gCtx.fillStyle = '#3b2616';
    gCtx.fillRect(-rp.halfLen - 1, -rp.halfWidth - 1, rp.halfLen * 2 + 2, rp.halfWidth * 2 + 2);
    gCtx.fillStyle = '#a36b38';
    gCtx.fillRect(-rp.halfLen, -rp.halfWidth, rp.halfLen * 2, rp.halfWidth * 2);
    // Plank stripes
    gCtx.fillStyle = '#7d4d24';
    for (let px = -rp.halfLen + 3; px < rp.halfLen; px += 5) {
      gCtx.fillRect(px, -rp.halfWidth, 1, rp.halfWidth * 2);
    }
    // Bold yellow launch chevron arrows
    gCtx.fillStyle = '#ffe052';
    for (let cx = -rp.halfLen + 4; cx < rp.halfLen - 4; cx += 7) {
      gCtx.fillRect(cx, -5, 3, 2);
      gCtx.fillRect(cx + 2, -3, 3, 2);
      gCtx.fillRect(cx + 4, -1, 3, 2);
      gCtx.fillRect(cx + 2, 1, 3, 2);
      gCtx.fillRect(cx, 3, 3, 2);
    }
    // Bright launch lip
    gCtx.fillStyle = '#fff5b8';
    gCtx.fillRect(rp.halfLen - 2, -rp.halfWidth, 2, rp.halfWidth * 2);
    gCtx.restore();
  }

  // 4) Draw Start/Finish checkered strip, rally grid boxes, and overhead start gantry
  const startNode = nodes[0];
  gCtx.save();
  gCtx.translate(Math.round(startNode.x), Math.round(startNode.y));
  gCtx.rotate(Math.atan2(startNode.ty, startNode.tx));
  const hw = Math.round(startNode.halfWidth);
  // Checkered line (2 columns of 4px squares)
  for (let row = -hw + 2; row < hw - 2; row += 4) {
    const idx = Math.floor((row + hw) / 4);
    gCtx.fillStyle = (idx & 1) === 0 ? '#f4f7fc' : '#151820';
    gCtx.fillRect(-3, row, 3, 4);
    gCtx.fillStyle = (idx & 1) === 0 ? '#151820' : '#f4f7fc';
    gCtx.fillRect(0, row, 3, 4);
  }
  // 4 yellow starting grid marks behind the line (Super Sprint homage!)
  gCtx.fillStyle = '#ffd64d';
  const gridOffsets = [
    { x: -16, y: -9 },
    { x: -16, y: 5 },
    { x: -30, y: -9 },
    { x: -30, y: 5 },
  ];
  for (const g of gridOffsets) {
    gCtx.fillRect(g.x, g.y - 3, 7, 1);
    gCtx.fillRect(g.x + 6, g.y - 3, 1, 7);
    gCtx.fillRect(g.x, g.y + 3, 7, 1);
  }
  // Overhead Start/Finish Gantry posts on edges (bridge banner drawn on bridgeCanvas so cars pass under!)
  gCtx.fillStyle = '#1b202c';
  gCtx.fillRect(-3, -hw - 6, 6, 5);
  gCtx.fillRect(-3, hw + 1, 6, 5);
  gCtx.fillStyle = '#f2c94c';
  gCtx.fillRect(-2, -hw - 5, 4, 3);
  gCtx.fillRect(-2, hw + 2, 4, 3);
  gCtx.restore();

  // Draw overhead start gantry banner onto bridgeCanvas so cars cleanly drive beneath it!
  bCtx.save();
  bCtx.translate(Math.round(startNode.x), Math.round(startNode.y));
  bCtx.rotate(Math.atan2(startNode.ty, startNode.tx));
  bCtx.fillStyle = 'rgba(0,0,0,0.35)';
  bCtx.fillRect(-1, -hw - 2, 7, hw * 2 + 4);
  bCtx.fillStyle = '#20293d';
  bCtx.fillRect(-4, -hw - 4, 8, hw * 2 + 8);
  bCtx.fillStyle = '#d93829';
  bCtx.fillRect(-3, -hw - 2, 6, hw * 2 + 4);
  bCtx.fillStyle = '#ffe169';
  bCtx.fillRect(-2, -hw + 3, 4, hw * 2 - 6);
  bCtx.fillStyle = '#141926';
  bCtx.fillRect(-1, -hw + 5, 2, hw * 2 - 10);
  bCtx.restore();

  // Snapshot clean ground texture BEFORE baking 2D-only flat tree squares & 2D chevron signs (used by 3D renderer!)
  const groundCanvas3D = document.createElement('canvas');
  groundCanvas3D.width = WORLD_WIDTH;
  groundCanvas3D.height = WORLD_HEIGHT;
  groundCanvas3D.getContext('2d')!.drawImage(groundCanvas, 0, 0);

  // 5) Place Hairpin Chevron Signs on sharp curves
  let lastSignIdx = -24;
  for (let i = 0; i < nodes.length; i += 6) {
    const node = nodes[i];
    if (node.bridge) continue;
    if (Math.abs(node.curvature) > 0.34 && i - lastSignIdx >= 22) {
      const signSide = node.curvature > 0 ? -1 : 1; // outside of the corner!
      const sx = node.x + node.nx * signSide * (node.halfWidth + 10);
      const sy = node.y + node.ny * signSide * (node.halfWidth + 10);
      if (sx > 14 && sx < WORLD_WIDTH - 14 && sy > 14 && sy < WORLD_HEIGHT - 14) {
        const px = Math.round(sx);
        const py = Math.round(sy);
        if (groundSurface[py * WORLD_WIDTH + px] === SurfaceType.Wall) {
          drawChevronSign(gCtx, sx, sy, Math.atan2(node.ty, node.tx), node.curvature < 0);
          lastSignIdx = i;
        }
      }
    }
  }

  // 6) Place biome trees/boulders & animated rally spectators cleanly off-track
  const spectators: SpectatorProp[] = [];
  const spectatorColors = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff80ab', '#ffffff'];

  for (let gy = 18; gy < WORLD_HEIGHT - 14; gy += 24) {
    for (let gx = 18; gx < WORLD_WIDTH - 14; gx += 24) {
      const jx = gx + Math.round((hash2(gx, gy, 301) - 0.5) * 12);
      const jy = gy + Math.round((hash2(gx, gy, 307) - 0.5) * 12);
      if (jx < 12 || jx >= WORLD_WIDTH - 12 || jy < 12 || jy >= WORLD_HEIGHT - 12) continue;

      // Ensure clear of all road & barrier pixels
      let minRoadDist = 999;
      for (let i = 0; i < nodes.length; i += 4) {
        const d = Math.hypot(jx - nodes[i].x, jy - nodes[i].y) - nodes[i].halfWidth;
        if (d < minRoadDist) minRoadDist = d;
      }

      if (minRoadDist > 14 && minRoadDist < 28 && hash2(gx, gy, 409) > 0.72 && spectators.length < 56) {
        for (let k = 0; k < 2; k++) {
          spectators.push({
            x: jx + k * 5 - 2,
            y: jy + (k & 1) * 2,
            color: spectatorColors[Math.floor(hash2(gx + k, gy, 503) * spectatorColors.length)],
            phase: hash2(gx, gy + k, 509) * Math.PI * 2,
          });
        }
      } else if (minRoadDist > 18 && hash2(gx, gy, 313) > 0.36) {
        const radius = 6 + Math.floor(hash2(gx, gy, 317) * 5);
        drawPixelTree(gCtx, jx, jy, radius, pal, def.biome);
      }
    }
  }

  // 7) Compute Wrench pickup spots on track
  const wrenchSpots = def.wrenchTs.map((t, i) => {
    const idx = Math.floor(((t % 1) + 1) % 1 * nodes.length) % nodes.length;
    const node = nodes[idx];
    const side = i % 2 === 0 ? 0.35 : -0.35;
    return {
      x: node.x + node.nx * side * node.halfWidth,
      y: node.y + node.ny * side * node.halfWidth,
      layer: (node.bridge ? 1 : 0) as 0 | 1,
    };
  });

  // 8) Auto-place destructible Apex Rally Cones & Corner Hay Bales along every stage!
  const propSpawns: TrackPropSpawn[] = [];
  let lastPropIdx = 16;
  for (let i = 20; i < nodes.length - 16; i += 4) {
    const node = nodes[i];
    if (node.bridge) continue;
    if (Math.abs(node.curvature) > 0.24 && i - lastPropIdx >= 18) {
      const insideSide = node.curvature > 0 ? 1 : -1;
      const outsideSide = -insideSide;
      // Pair of orange rally cones hugging the inside apex!
      for (const delta of [-2, 0, 2]) {
        const cn = nodes[(i + delta + nodes.length) % nodes.length];
        if (cn.bridge) continue;
        propSpawns.push({
          x: cn.x + cn.nx * insideSide * (cn.halfWidth - 4.5),
          y: cn.y + cn.ny * insideSide * (cn.halfWidth - 4.5),
          layer: 0,
          kind: 'cone',
        });
      }
      // Destructible hay bale sitting on the outer exit shoulder!
      if (Math.abs(node.curvature) > 0.34) {
        propSpawns.push({
          x: node.x + node.nx * outsideSide * (node.halfWidth - 5.5),
          y: node.y + node.ny * outsideSide * (node.halfWidth - 5.5),
          layer: 0,
          kind: 'haybale',
        });
      }
      lastPropIdx = i;
    }
  }

  // 9) Scatter a sparse, genuinely random handful (6-8 per stage) of potholes, bumps & rough patches!
  const roadBumps: RoadBump[] = [];
  const targetCount = 6 + Math.floor(Math.random() * 3); // 6..8 total across the whole 4,000u lap!
  let attempts = 0;
  while (roadBumps.length < targetCount && attempts < 140) {
    attempts++;
    const idx = 24 + Math.floor(Math.random() * (nodes.length - 44));
    const nd = nodes[idx];
    if (nd.bridge || nd.surface === SurfaceType.Ramp || nd.surface === SurfaceType.Water) continue;

    // Keep clear of jump ramps and keep generous random distance from other bumps
    let tooClose = false;
    for (const rp of ramps) {
      if (Math.hypot(nd.x - rp.x, nd.y - rp.y) < rp.halfLen + 45) {
        tooClose = true;
        break;
      }
    }
    if (!tooClose) {
      for (const ex of roadBumps) {
        if (Math.hypot(nd.x - ex.x, nd.y - ex.y) < 165) {
          tooClose = true;
          break;
        }
      }
    }
    if (tooClose) continue;

    const isRough =
      nd.surface === SurfaceType.Gravel ||
      nd.surface === SurfaceType.Mud ||
      nd.surface === SurfaceType.Snow;
    // Prefer placing imperfections on rough surfaces rather than pristine tarmac
    if (!isRough && Math.random() < 0.6) continue;

    const rKind = Math.random();
    const kind: RoadBumpKind =
      isRough && rKind > 0.8 ? 'washboard' : rKind > 0.38 ? 'pothole' : 'bump';

    const latFrac = kind === 'washboard' ? (Math.random() - 0.5) * 0.25 : (Math.random() - 0.5) * 1.25;
    const bx = nd.x + nd.nx * latFrac * (nd.halfWidth - 7);
    const by = nd.y + nd.ny * latFrac * (nd.halfWidth - 7);
    const radius =
      kind === 'washboard'
        ? nd.halfWidth * 0.52
        : kind === 'pothole'
          ? 4.0 + Math.random() * 2.8
          : 4.5 + Math.random() * 2.8;
    const severity = 0.7 + Math.random() * 0.45;

    roadBumps.push({
      x: bx,
      y: by,
      tx: nd.tx,
      ty: nd.ty,
      radius,
      kind,
      severity,
      layer: 0,
    });

    // Paint crisp 8-bit visual potholes, mounds & washboard stripes directly onto groundCanvas!
    gCtx.save();
    gCtx.translate(bx, by);
    gCtx.rotate(Math.atan2(nd.ty, nd.tx));
    if (kind === 'pothole') {
      const rw = Math.round(radius * 1.15);
      const rh = Math.round(radius * 0.85);
      // Rough light-edged cracked rim
      gCtx.fillStyle = nd.surface === SurfaceType.Tarmac || nd.surface === SurfaceType.WetTarmac ? '#6d7787' : '#bfa074';
      gCtx.fillRect(-rw, -rh, rw * 2, rh * 2);
      // Deep dark crater interior
      gCtx.fillStyle = def.biome === 'highland' || nd.surface === SurfaceType.WetTarmac ? '#192a3d' : '#1b1612';
      gCtx.fillRect(-rw + 2, -rh + 2, rw * 2 - 4, rh * 2 - 4);
      // Specular puddle glint inside wet potholes
      if (def.biome === 'highland' || nd.surface === SurfaceType.WetTarmac || nd.surface === SurfaceType.Mud) {
        gCtx.fillStyle = '#4e8cc2';
        gCtx.fillRect(-rw + 4, -rh + 3, Math.max(3, rw - 3), Math.max(2, rh - 4));
      }
    } else if (kind === 'bump') {
      const rw = Math.round(radius * 0.75);
      const rh = Math.round(radius * 1.1);
      // Dark underside shadow + bright sunlit ridge crest
      gCtx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      gCtx.fillRect(-rw + 2, -rh + 2, rw * 2, rh * 2);
      gCtx.fillStyle =
        nd.surface === SurfaceType.Snow
          ? '#eef7ff'
          : nd.surface === SurfaceType.Tarmac || nd.surface === SurfaceType.WetTarmac
            ? '#525b6b'
            : '#c79f6b';
      gCtx.fillRect(-rw, -rh, rw * 2 - 1, rh * 2 - 1);
      gCtx.fillStyle =
        nd.surface === SurfaceType.Snow ? '#ffffff' : 'rgba(255, 244, 214, 0.45)';
      gCtx.fillRect(-rw + 1, -rh + 1, Math.max(2, rw), rh * 2 - 3);
    } else {
      // Washboard corrugation: 5 transverse alternating gravel ridges & troughs
      const halfSpan = Math.round(radius * 0.85);
      for (let k = -2; k <= 2; k++) {
        const ox = k * 5;
        gCtx.fillStyle = 'rgba(20, 14, 8, 0.36)';
        gCtx.fillRect(ox, -halfSpan, 2, halfSpan * 2);
        gCtx.fillStyle = nd.surface === SurfaceType.Snow ? 'rgba(255,255,255,0.55)' : 'rgba(235, 206, 158, 0.45)';
        gCtx.fillRect(ox - 2, -halfSpan, 2, halfSpan * 2);
      }
    }
    gCtx.restore();
  }

  return {
    def,
    nodes,
    totalLength,
    bridges,
    ramps,
    spectators,
    propSpawns,
    roadBumps,
    groundCanvas,
    groundCanvas3D,
    bridgeCanvas,
    groundSurface,
    bridgeSurface,
    groundNormalX,
    groundNormalY,
    bridgeNormalX,
    bridgeNormalY,
    wrenchSpots,
    startNode,
  };
}
