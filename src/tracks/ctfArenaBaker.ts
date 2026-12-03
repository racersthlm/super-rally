import {
  ArenaSurfaceZone,
  BakedTrack,
  BiomeType,
  CtfArenaDefinition,
  RampZone,
  RoadBump,
  SampledNode,
  SpectatorProp,
  SurfaceType,
  TrackDefinition,
  TrackPropSpawn,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../types';

function hash2(x: number, y: number, seed = 1337): number {
  let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

const BAYER4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
];
function bayer(x: number, y: number): number {
  return BAYER4[((y & 3) << 2) | (x & 3)] / 16;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}
function rgb(r: number, g: number, b: number): RGB {
  return { r, g, b };
}

function arenaOuterColors(biome: BiomeType): {
  grass1: RGB;
  grass2: RGB;
  wallA: RGB;
  wallB: RGB;
} {
  switch (biome) {
    case 'canyon':
      return { grass1: rgb(186, 108, 62), grass2: rgb(156, 84, 44), wallA: rgb(230, 212, 180), wallB: rgb(196, 86, 48) };
    case 'midnight':
      return { grass1: rgb(24, 34, 56), grass2: rgb(16, 24, 42), wallA: rgb(34, 211, 238), wallB: rgb(236, 72, 153) };
    case 'aurora':
      return { grass1: rgb(172, 216, 236), grass2: rgb(138, 188, 218), wallA: rgb(52, 211, 153), wallB: rgb(224, 244, 255) };
    case 'jungle':
      return { grass1: rgb(26, 104, 44), grass2: rgb(18, 80, 32), wallA: rgb(168, 148, 108), wallB: rgb(92, 74, 48) };
    case 'volcano':
      return { grass1: rgb(62, 46, 46), grass2: rgb(42, 32, 34), wallA: rgb(255, 106, 42), wallB: rgb(56, 48, 52) };
    case 'stadium':
      return { grass1: rgb(28, 108, 52), grass2: rgb(22, 88, 42), wallA: rgb(244, 248, 255), wallB: rgb(37, 99, 235) };
    case 'autumn':
    default:
      return { grass1: rgb(166, 108, 38), grass2: rgb(134, 82, 28), wallA: rgb(230, 62, 50), wallB: rgb(242, 245, 250) };
  }
}

function surfaceColor(surface: SurfaceType, x: number, y: number): RGB {
  const n = hash2(x, y, 71);
  const b = bayer(x, y);

  switch (surface) {
    case SurfaceType.Tarmac: {
      const base = n > 0.78 ? 60 : n < 0.2 ? 44 : 51;
      return rgb(base, base + 2, base + 10);
    }
    case SurfaceType.WetTarmac: {
      const sheen = (x + y * 2) % 19 < 2 && n > 0.45 ? 18 : 0;
      const base = n > 0.75 ? 46 : 36;
      return rgb(base + sheen * 0.7, base + 11 + sheen * 0.9, base + 25 + sheen * 1.1);
    }
    case SurfaceType.Gravel: {
      const pebble = n > 0.88 ? 20 : n < 0.14 ? -16 : b > 0.55 ? 6 : -4;
      return rgb(174 + pebble, 134 + pebble * 0.8, 86 + pebble * 0.6);
    }
    case SurfaceType.Mud: {
      const puddle = Math.sin(x * 0.12 + y * 0.09) + Math.cos(x * 0.08 - y * 0.14) > 1.1;
      if (puddle) return n > 0.8 ? rgb(104, 86, 72) : rgb(60, 40, 24);
      const grain = n > 0.82 ? 14 : n < 0.18 ? -14 : 0;
      return rgb(92 + grain, 58 + grain * 0.7, 32 + grain * 0.5);
    }
    case SurfaceType.Water: {
      const wave = ((x * 2 + y * 3) % 16 < 2 && n > 0.35) || n > 0.93;
      if (wave) return rgb(198, 240, 255);
      return rgb(38, 128, 186);
    }
    case SurfaceType.Snow: {
      const glaze = Math.sin(x * 0.04) * Math.cos(y * 0.04) > 0.55;
      if (glaze) return n > 0.7 ? rgb(174, 212, 240) : rgb(150, 192, 226);
      const sparkle = n > 0.9 ? 16 : n < 0.2 ? -12 : 0;
      return rgb(222 + sparkle, 234 + sparkle, 246 + sparkle);
    }
    case SurfaceType.Oil: {
      const swirl = (x + y) & 7;
      if (swirl === 0 && n > 0.5) return rgb(82, 52, 110);
      if (swirl === 3 && n > 0.5) return rgb(44, 90, 96);
      return rgb(24, 22, 32);
    }
    case SurfaceType.Ramp:
      return rgb(168, 118, 62);
    default:
      return rgb(70, 74, 82);
  }
}

/** Signed distance to rounded rectangle stadium boundary: < 0 inside playable arena, >= 0 wall */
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

  // Inward-pointing unit normal (points back toward arena center)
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

function pointInZone(x: number, y: number, z: ArenaSurfaceZone): boolean {
  let lx = x - z.x;
  let ly = y - z.y;
  if (z.angle) {
    const c = Math.cos(-z.angle);
    const s = Math.sin(-z.angle);
    const rx = lx * c - ly * s;
    const ry = lx * s + ly * c;
    lx = rx;
    ly = ry;
  }
  const nx = lx / Math.max(1, z.radiusX);
  const ny = ly / Math.max(1, z.radiusY);
  const shape = z.shape ?? 'ellipse';
  if (shape === 'rect') {
    return Math.abs(nx) <= 1 && Math.abs(ny) <= 1;
  }
  const r2 = nx * nx + ny * ny;
  if (shape === 'ring') {
    const inner = z.innerFrac ?? 0.72;
    return r2 <= 1 && r2 >= inner * inner;
  }
  return r2 <= 1;
}

/** Bake an Open 3D Capture the Flag Arena into the shared BakedTrack format! */
export function bakeCtfArena(arena: CtfArenaDefinition): BakedTrack {
  const bounds = { minX: 62, maxX: WORLD_WIDTH - 62, minY: 52, maxY: WORLD_HEIGHT - 52, cornerRadius: 96 };

  const groundCanvas = document.createElement('canvas');
  groundCanvas.width = WORLD_WIDTH;
  groundCanvas.height = WORLD_HEIGHT;
  const gCtx = groundCanvas.getContext('2d')!;
  const gImg = gCtx.createImageData(WORLD_WIDTH, WORLD_HEIGHT);
  const gData = gImg.data;

  const bridgeCanvas = document.createElement('canvas');
  bridgeCanvas.width = WORLD_WIDTH;
  bridgeCanvas.height = WORLD_HEIGHT;

  const totalPixels = WORLD_WIDTH * WORLD_HEIGHT;
  const groundSurface = new Uint8Array(totalPixels);
  const bridgeSurface = new Uint8Array(totalPixels);
  const groundNormalX = new Int8Array(totalPixels);
  const groundNormalY = new Int8Array(totalPixels);
  const bridgeNormalX = new Int8Array(totalPixels);
  const bridgeNormalY = new Int8Array(totalPixels);

  const outerPal = arenaOuterColors(arena.biome);

  // 1. Rasterize stadium floor, surface zones, and outer stadium walls
  for (let y = 0; y < WORLD_HEIGHT; y++) {
    for (let x = 0; x < WORLD_WIDTH; x++) {
      const idx = y * WORLD_WIDTH + x;
      const o = idx * 4;
      const { sd, nx, ny } = arenaSignedDist(
        x,
        y,
        bounds.minX,
        bounds.maxX,
        bounds.minY,
        bounds.maxY,
        bounds.cornerRadius,
      );

      if (sd >= 0) {
        groundSurface[idx] = SurfaceType.Wall;
        groundNormalX[idx] = Math.max(-127, Math.min(127, Math.round(nx * 127)));
        groundNormalY[idx] = Math.max(-127, Math.min(127, Math.round(ny * 127)));

        // Striped stadium perimeter rim vs outer terrain
        let col: RGB;
        if (sd < 7) {
          const stripe = (Math.floor((x + y) / 14) & 1) === 0;
          col = stripe ? outerPal.wallA : outerPal.wallB;
        } else {
          const n = hash2(x, y, 23);
          col = n > 0.5 ? outerPal.grass1 : outerPal.grass2;
        }
        gData[o] = col.r;
        gData[o + 1] = col.g;
        gData[o + 2] = col.b;
        gData[o + 3] = 255;
        continue;
      }

      // Inside playable arena — determine surface from layered zones
      let surf = arena.baseSurface;
      for (let zi = 0; zi < arena.zones.length; zi++) {
        if (pointInZone(x, y, arena.zones[zi])) {
          surf = arena.zones[zi].surface;
        }
      }
      groundSurface[idx] = surf;
      let col = surfaceColor(surf, x, y);
      if (arena.isDragStrip && surf === SurfaceType.Tarmac) {
        // Dark VHT-prepped glossy drag strip tarmac with dark rubber burnout grooves down all 4 lanes!
        const n = hash2(x, y, 79);
        const laneCenters = [265, 355, 445, 535];
        let inRubberGroove = false;
        for (const ly of laneCenters) {
          const dy = Math.abs(y - ly);
          if (dy > 5 && dy < 16) inRubberGroove = true;
        }
        const base = inRubberGroove ? 30 : n > 0.75 ? 48 : 40;
        col = rgb(base, base + 2, base + 7);
      } else if (arena.isSoccerPitch && surf === SurfaceType.Tarmac) {
        // Lush mowed stadium emerald grass stripes (with high-grip Tarmac physics!)
        const stripe = ((Math.floor(x / 68) & 1) === 0);
        const n = hash2(x, y, 91);
        const grain = n > 0.78 ? 10 : n < 0.22 ? -8 : 0;
        col = stripe
          ? rgb(36 + grain, 146 + grain, 62 + grain)
          : rgb(28 + grain, 128 + grain, 52 + grain);
      }

      // Crisp inner kerb stripe right inside the stadium perimeter wall
      if (sd > -6) {
        const stripe = (Math.floor((x + y) / 14) & 1) === 0;
        const rim = stripe ? outerPal.wallA : outerPal.wallB;
        gData[o] = Math.round(col.r * 0.45 + rim.r * 0.55);
        gData[o + 1] = Math.round(col.g * 0.45 + rim.g * 0.55);
        gData[o + 2] = Math.round(col.b * 0.45 + rim.b * 0.55);
      } else {
        gData[o] = col.r;
        gData[o + 1] = col.g;
        gData[o + 2] = col.b;
      }
      gData[o + 3] = 255;
    }
  }

  gCtx.putImageData(gImg, 0, 0);

  // 2. Paint decorative arena center court markings (Soccer Pitch / Drag Strip lanes / Arena circle!)
  gCtx.save();
  if (arena.isDragStrip) {
    const startX = arena.dragStartX ?? 118;
    const finishX = arena.dragFinishX ?? 1188;
    const midX = Math.round((startX + finishX) * 0.5);
    const laneTop = 218;
    const laneBot = 582;

    // Crisp outer strip sidelines
    gCtx.fillStyle = '#f8fafc';
    gCtx.fillRect(bounds.minX + 10, laneTop, bounds.maxX - bounds.minX - 20, 4);
    gCtx.fillRect(bounds.minX + 10, laneBot, bounds.maxX - bounds.minX - 20, 4);

    // Dashed lane dividers between the 4 drag lanes (y = 310, 400, 490)
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    gCtx.lineWidth = 3;
    gCtx.setLineDash([18, 14]);
    for (const divY of [310, 400, 490]) {
      gCtx.beginPath();
      gCtx.moveTo(bounds.minX + 14, divY);
      gCtx.lineTo(bounds.maxX - 14, divY);
      gCtx.stroke();
    }
    gCtx.setLineDash([]);

    // Yellow Pre-Stage & Stage beams at startX!
    gCtx.fillStyle = '#facc15';
    gCtx.fillRect(startX + 4, laneTop + 4, 4, laneBot - laneTop - 4);
    gCtx.fillStyle = 'rgba(250, 204, 21, 0.45)';
    gCtx.fillRect(startX - 14, laneTop + 4, 3, laneBot - laneTop - 4);

    // 1/8 Mile marker stripe at midpoint
    gCtx.fillStyle = 'rgba(56, 189, 248, 0.55)';
    gCtx.fillRect(midX - 2, laneTop + 4, 4, laneBot - laneTop - 4);

    // Checkered 1/4-Mile Finish Line at finishX!
    const sq = 12;
    for (let fy = laneTop + 4; fy < laneBot; fy += sq) {
      for (let colIdx = 0; colIdx < 2; colIdx++) {
        gCtx.fillStyle = ((Math.floor(fy / sq) + colIdx) & 1) === 0 ? '#ffffff' : '#111827';
        gCtx.fillRect(finishX + colIdx * sq, fy, sq, Math.min(sq, laneBot - fy));
      }
    }
  } else if (arena.isSoccerPitch) {
    const gw = arena.goalHalfWidth ?? 112;
    const cy = WORLD_HEIGHT * 0.5;
    // Red Team (West) & Blue Team (East) goal mouths
    gCtx.fillStyle = 'rgba(239, 68, 68, 0.34)';
    gCtx.fillRect(bounds.minX, cy - gw, 44, gw * 2);
    gCtx.fillStyle = 'rgba(59, 130, 246, 0.34)';
    gCtx.fillRect(bounds.maxX - 44, cy - gw, 44, gw * 2);

    // Crisp white chalk pitch lines
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    gCtx.lineWidth = 4;
    // Halfway line
    gCtx.beginPath();
    gCtx.moveTo(WORLD_WIDTH * 0.5, bounds.minY + 12);
    gCtx.lineTo(WORLD_WIDTH * 0.5, bounds.maxY - 12);
    gCtx.stroke();
    // Center kickoff circle + dot
    gCtx.beginPath();
    gCtx.arc(WORLD_WIDTH * 0.5, cy, 88, 0, Math.PI * 2);
    gCtx.stroke();
    gCtx.fillStyle = '#ffffff';
    gCtx.beginPath();
    gCtx.arc(WORLD_WIDTH * 0.5, cy, 8, 0, Math.PI * 2);
    gCtx.fill();
    // West & East penalty boxes
    gCtx.strokeRect(bounds.minX + 6, cy - gw - 36, 145, (gw + 36) * 2);
    gCtx.strokeRect(bounds.maxX - 151, cy - gw - 36, 145, (gw + 36) * 2);
  } else {
    gCtx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    gCtx.lineWidth = 3;
    gCtx.setLineDash([12, 10]);
    gCtx.beginPath();
    gCtx.arc(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, 42, 0, Math.PI * 2);
    gCtx.stroke();
    gCtx.setLineDash([]);
    gCtx.strokeStyle = 'rgba(250, 204, 21, 0.26)';
    gCtx.lineWidth = 2;
    gCtx.beginPath();
    gCtx.arc(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, 24, 0, Math.PI * 2);
    gCtx.stroke();
  }
  gCtx.restore();

  // 3. Stamp Jump Ramps into groundSurface & draw crisp ramp chevrons on groundCanvas
  const ramps: RampZone[] = arena.ramps.map((r) => ({
    x: r.x,
    y: r.y,
    tx: Math.cos(r.angle),
    ty: Math.sin(r.angle),
    halfLen: r.halfLen,
    halfWidth: r.halfWidth,
    launchVz: r.launchVz,
  }));

  for (const rp of ramps) {
    const rad = Math.ceil(Math.hypot(rp.halfLen, rp.halfWidth) + 2);
    const minX = Math.max(0, Math.floor(rp.x - rad));
    const maxX = Math.min(WORLD_WIDTH - 1, Math.ceil(rp.x + rad));
    const minY = Math.max(0, Math.floor(rp.y - rad));
    const maxY = Math.min(WORLD_HEIGHT - 1, Math.ceil(rp.y + rad));
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const dx = x - rp.x;
        const dy = y - rp.y;
        const along = dx * rp.tx + dy * rp.ty;
        const across = Math.abs(-dx * rp.ty + dy * rp.tx);
        if (Math.abs(along) <= rp.halfLen && across <= rp.halfWidth) {
          groundSurface[y * WORLD_WIDTH + x] = SurfaceType.Ramp;
        }
      }
    }

    // Paint ramp base + yellow boost chevrons on 2D canvas
    gCtx.save();
    gCtx.translate(rp.x, rp.y);
    gCtx.rotate(Math.atan2(rp.ty, rp.tx));
    gCtx.fillStyle = '#8f5e32';
    gCtx.fillRect(-rp.halfLen, -rp.halfWidth, rp.halfLen * 2, rp.halfWidth * 2);
    gCtx.fillStyle = '#c48341';
    gCtx.fillRect(-rp.halfLen + 2, -rp.halfWidth + 2, rp.halfLen * 2 - 4, rp.halfWidth * 2 - 4);
    gCtx.fillStyle = '#ffe159';
    for (let k = -1; k <= 1; k++) {
      const cx = k * 10;
      gCtx.beginPath();
      gCtx.moveTo(cx + 6, 0);
      gCtx.lineTo(cx - 4, -rp.halfWidth * 0.65);
      gCtx.lineTo(cx - 1, -rp.halfWidth * 0.65);
      gCtx.lineTo(cx + 9, 0);
      gCtx.lineTo(cx - 1, rp.halfWidth * 0.65);
      gCtx.lineTo(cx - 4, rp.halfWidth * 0.65);
      gCtx.closePath();
      gCtx.fill();
    }
    gCtx.restore();
  }

  // 4. Paint subtle ground shadows beneath obstacles (for 2D retro readability & 3D grounding)
  for (const obs of arena.obstacles) {
    gCtx.save();
    gCtx.translate(obs.x, obs.y);
    if (obs.kind === 'barrier') {
      const hw = obs.halfW ?? obs.radius;
      const hh = obs.halfH ?? 12;
      gCtx.rotate(obs.angle ?? 0);
      gCtx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      gCtx.fillRect(-hw + 3, -hh + 3, hw * 2, hh * 2);
      gCtx.fillStyle = obs.color ?? '#94a3b8';
      gCtx.fillRect(-hw, -hh, hw * 2, hh * 2);
      gCtx.strokeStyle = 'rgba(255,255,255,0.35)';
      gCtx.lineWidth = 2;
      gCtx.strokeRect(-hw + 2, -hh + 2, hw * 2 - 4, hh * 2 - 4);
    } else if (obs.kind === 'bumper') {
      gCtx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      gCtx.beginPath();
      gCtx.arc(2, 2, obs.radius + 1, 0, Math.PI * 2);
      gCtx.fill();
      gCtx.fillStyle = '#1e293b';
      gCtx.beginPath();
      gCtx.arc(0, 0, obs.radius, 0, Math.PI * 2);
      gCtx.fill();
      gCtx.strokeStyle = obs.color ?? '#facc15';
      gCtx.lineWidth = 4;
      gCtx.beginPath();
      gCtx.arc(0, 0, obs.radius - 3, 0, Math.PI * 2);
      gCtx.stroke();
    } else {
      gCtx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      gCtx.beginPath();
      gCtx.arc(3, 3, obs.radius, 0, Math.PI * 2);
      gCtx.fill();
      gCtx.fillStyle = obs.color ?? (obs.kind === 'pillar' ? '#64748b' : '#78716c');
      gCtx.beginPath();
      gCtx.arc(0, 0, obs.radius, 0, Math.PI * 2);
      gCtx.fill();
      gCtx.fillStyle = 'rgba(255,255,255,0.22)';
      gCtx.beginPath();
      gCtx.arc(-obs.radius * 0.25, -obs.radius * 0.25, obs.radius * 0.45, 0, Math.PI * 2);
      gCtx.fill();
    }
    gCtx.restore();
  }

  // 5. Generate closed perimeter patrol ring nodes (used by Drone Flyover, Tornado, and fallback systems)
  const nodes: SampledNode[] = [];
  const nodeCount = 240;
  const rx = 440;
  const ry = 235;
  const cx = WORLD_WIDTH * 0.5;
  const cy = WORLD_HEIGHT * 0.5;
  let totalLength = 0;

  for (let i = 0; i < nodeCount; i++) {
    const a = (i / nodeCount) * Math.PI * 2;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry;
    const txRaw = -Math.sin(a) * rx;
    const tyRaw = Math.cos(a) * ry;
    const tLen = Math.hypot(txRaw, tyRaw) || 1;
    const tx = txRaw / tLen;
    const ty = tyRaw / tLen;
    if (i > 0) {
      totalLength += Math.hypot(x - nodes[i - 1].x, y - nodes[i - 1].y);
    }
    nodes.push({
      x,
      y,
      tx,
      ty,
      nx: -ty,
      ny: tx,
      halfWidth: 44,
      surface: arena.baseSurface,
      bridge: false,
      curvature: 0.08,
      distFromStart: totalLength,
      t: i / nodeCount,
    });
  }
  totalLength += Math.hypot(nodes[0].x - nodes[nodeCount - 1].x, nodes[0].y - nodes[nodeCount - 1].y);

  // 6. Place cheering spectators around the stadium perimeter fence
  const spectators: SpectatorProp[] = [];
  const specCols = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff80ab', '#ffffff'];
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2;
    const sx = Math.max(16, Math.min(WORLD_WIDTH - 16, cx + Math.cos(a) * 598));
    const sy = Math.max(16, Math.min(WORLD_HEIGHT - 16, cy + Math.sin(a) * 368));
    const { sd } = arenaSignedDist(sx, sy, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY, bounds.cornerRadius);
    if (sd > 10) {
      spectators.push({
        x: sx,
        y: sy,
        color: specCols[i % specCols.length],
        phase: (i * 1.37) % (Math.PI * 2),
      });
    }
  }

  // 7. Destructible rally cones & hay bales framing jump ramps & corners
  const propSpawns: TrackPropSpawn[] = [];
  for (const rp of ramps) {
    const rxN = -rp.ty;
    const ryN = rp.tx;
    for (const side of [-1, 1]) {
      propSpawns.push({
        x: rp.x - rp.tx * (rp.halfLen + 5) + rxN * side * (rp.halfWidth + 5),
        y: rp.y - rp.ty * (rp.halfLen + 5) + ryN * side * (rp.halfWidth + 5),
        layer: 0,
        kind: 'cone',
      });
    }
  }
  const hayCorners = [
    [125, 115],
    [WORLD_WIDTH - 125, 115],
    [125, WORLD_HEIGHT - 115],
    [WORLD_WIDTH - 125, WORLD_HEIGHT - 115],
    [640, 82],
    [640, WORLD_HEIGHT - 82],
  ];
  for (const [hx, hy] of hayCorners) {
    propSpawns.push({ x: hx, y: hy, layer: 0, kind: 'haybale' });
  }

  const roadBumps: RoadBump[] = [];
  const wrenchSpots = arena.wrenchSpots.map((w) => ({ x: w.x, y: w.y, layer: 0 as const }));

  const syntheticDef: TrackDefinition = {
    id: arena.id,
    name: arena.name,
    subtitle: arena.subtitle,
    biome: arena.biome,
    weather: arena.weather,
    hasTornado: arena.hasTornado,
    defaultWidth: 44,
    points: [],
    patches: [],
    ramps: [],
    wrenchTs: [],
    featuredSurfaces: arena.featuredSurfaces,
    parLapSec: 30,
  };

  return {
    def: syntheticDef,
    nodes,
    totalLength,
    bridges: [],
    ramps,
    spectators,
    propSpawns,
    roadBumps,
    groundCanvas,
    bridgeCanvas,
    groundSurface,
    bridgeSurface,
    groundNormalX,
    groundNormalY,
    bridgeNormalX,
    bridgeNormalY,
    wrenchSpots,
    startNode: nodes[0],
    isArena: true,
    isSoccerPitch: Boolean(arena.isSoccerPitch),
    goalHalfWidth: arena.goalHalfWidth ?? 112,
    isDragStrip: Boolean(arena.isDragStrip),
    dragStartX: arena.dragStartX ?? 118,
    dragFinishX: arena.dragFinishX ?? 1188,
    arenaBounds: bounds,
    arenaObstacles: arena.obstacles,
    flagSpots: arena.flagSpots,
    arenaSpawns: arena.spawns,
  };
}
