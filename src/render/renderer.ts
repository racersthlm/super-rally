import { drawGoldenWrench, drawRescueHelicopter, drawTornado, SpriteAtlas } from '../art/spriteAtlas';
import { POWERUP_DEFS } from '../config/powerups';
import { SURFACES } from '../config/surfaces';
import { ParticleSystem } from '../engine/particles';
import { ProjectedHonk } from '../render3d/renderer3d';
import {
  BakedTrack,
  BroadcastFeedItem,
  CameraMode,
  CarDebrisPiece,
  CarState,
  CtfFlagState,
  GameMode,
  GhostSample,
  HUD_HEIGHT,
  PartyModeState,
  PlayerCount,
  PowerUpBox,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  SportsCalloutBanner,
  TornadoHazard,
  TOTAL_LAPS,
  TrackPropState,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  WorldPowerUpHazard,
  WrenchPickup,
} from '../types';

export interface RenderContextState {
  track: BakedTrack;
  cars: CarState[];
  wrenches: WrenchPickup[];
  powerUpBoxes: PowerUpBox[];
  powerUpHazards: WorldPowerUpHazard[];
  props: TrackPropState[];
  debris: CarDebrisPiece[];
  tornado: TornadoHazard;
  particles: ParticleSystem;
  time: number;
  raceTime: number;
  shakeAmount: number;
  countdownValue: number | null; // 3, 2, 1, 0 (GO)
  stageIndex: number;
  totalStages: number;
  mode: GameMode;
  ghostPose: GhostSample | null;
  savedBestLap: number | null;
  lastLapDelta: number | null;
  lapToast: { text: string; good: boolean; timer: number } | null;
  sportsBanner?: SportsCalloutBanner | null;
  broadcastFeed?: BroadcastFeedItem[];
  /** Sub-frame interpolation alpha in [0, 1] between previous and current fixed physics tick */
  interpAlpha: number;
  /** Index into cars[] for camera/HUD focus (0 in offline, local seat index in online multiplayer) */
  focusCarIdx?: number;
  /** Active online room code & RTT ping (shown in HUD badge when racing online) */
  onlineRoomCode?: string | null;
  onlinePingMs?: number | null;
  /** Active Capture the Flag match state (when playing CTF offline or online!) */
  ctfFlag?: CtfFlagState | null;
  /** Active Party / Arcade Mode state (Bomb Tag, Derby, Knockout, KOTH, Drift King, Infection, Soccer, Drone Hunt) */
  partyState?: PartyModeState | null;
}

export class GameRenderer {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly atlas: SpriteAtlas;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.ctx.imageSmoothingEnabled = false;
    this.atlas = new SpriteAtlas();
  }

  private drawCar(car: CarState, time: number, alpha: number): void {
    const ctx = this.ctx;
    if (car.eliminated || car.crashTimer > 0) return;

    // Blink briefly during post-respawn invulnerability
    if (car.invulnTimer > 0 && Math.floor(time * 16) % 2 === 0) {
      return;
    }

    const rx = car.prevX + (car.x - car.prevX) * alpha;
    const ry = car.prevY + (car.y - car.prevY) * alpha;
    const rz = car.prevZ + (car.z - car.prevZ) * alpha;
    let dAng = car.angle - car.prevAngle;
    while (dAng > Math.PI) dAng -= Math.PI * 2;
    while (dAng < -Math.PI) dAng += Math.PI * 2;
    const rAngle = car.prevAngle + dAng * alpha;

    const liveryIdx =
      car.teamColor === 'red'
        ? 0
        : car.teamColor === 'blue'
          ? 1
          : car.teamColor === 'yellow'
            ? 2
            : car.teamColor === 'green'
              ? 3
              : car.liveryIndex;
    const sprite = this.atlas.getCarFrame(liveryIdx, rAngle);
    const scale = 1 + Math.min(0.45, rz / 38);
    const rollSquash = car.rollTimer > 0 ? Math.max(0.3, Math.abs(Math.cos(car.rollAngle))) : 1;
    const drawW = Math.round(sprite.width * scale * rollSquash);
    const drawH = Math.round(sprite.height * scale);

    // Grounded drop shadow offset scales with jump height z!
    const shadowOffX = 2 + Math.round(rz * 0.42);
    const shadowOffY = 3 + Math.round(rz * 0.52);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.fillRect(
      Math.round(rx - 6 + shadowOffX),
      Math.round(ry - 4 + shadowOffY),
      12,
      8,
    );

    // Crisp tiny twin exhaust rocket flames in Retro 2D mode when boosting!
    if ((car.boosting || car.powerUps.megaBoostTimer > 0) && car.respawnTimer <= 0) {
      const cosA = Math.cos(rAngle);
      const sinA = Math.sin(rAngle);
      const rxPerp = -sinA;
      const ryPerp = cosA;
      const flameLen = (5.5 + Math.sin(time * 72 + car.id * 4) * 1.4) * scale;
      const rearDist = 6.2 * scale;
      ctx.save();
      for (const side of [-2.0 * scale, 2.0 * scale]) {
        const bx = rx - cosA * rearDist + rxPerp * side;
        const by = ry - rz * 0.85 - sinA * rearDist + ryPerp * side;
        const tipX = bx - cosA * flameLen;
        const tipY = by - sinA * flameLen;
        // Outer orange-red tapered rocket flame
        ctx.fillStyle = '#ff5a14';
        ctx.beginPath();
        ctx.moveTo(bx + rxPerp * 1.3, by + ryPerp * 1.3);
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(bx - rxPerp * 1.3, by - ryPerp * 1.3);
        ctx.closePath();
        ctx.fill();
        // Inner hot blue-white core
        ctx.fillStyle = '#e0f7ff';
        ctx.beginPath();
        ctx.moveTo(bx + rxPerp * 0.65, by + ryPerp * 0.65);
        ctx.lineTo(bx - cosA * flameLen * 0.55, by - sinA * flameLen * 0.55);
        ctx.lineTo(bx - rxPerp * 0.65, by - ryPerp * 0.65);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    const drawX = Math.round(rx - drawW * 0.5);
    const drawY = Math.round(ry - drawH * 0.5 - rz * 0.85);
    ctx.drawImage(sprite, drawX, drawY, drawW, drawH);

    // Subtle P1 / P2 marker pip above human cars during start & chaos so you NEVER lose your car
    if (car.isHuman && car.respawnTimer <= 0) {
      const markerY = drawY - 4;
      const mx = Math.round(rx);
      ctx.fillStyle = '#0c1018';
      ctx.fillRect(mx - 4, markerY - 1, 9, 4);
      ctx.fillStyle = car.playerSlot === 0 ? '#ffe169' : '#64d2ff';
      ctx.fillRect(mx - 3, markerY, 7, 2);
    }
  }

  private drawSpectators(track: BakedTrack, time: number, excited: boolean): void {
    const ctx = this.ctx;
    const speed = excited ? 14 : 5;
    for (let i = 0; i < track.spectators.length; i++) {
      const sp = track.spectators[i];
      const hop = Math.sin(time * speed + sp.phase) > 0.35 ? -1 : 0;
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(sp.x, sp.y + 2, 3, 2);
      ctx.fillStyle = sp.color;
      ctx.fillRect(sp.x, sp.y + hop, 3, 3);
      ctx.fillStyle = '#ffd6b0';
      ctx.fillRect(sp.x + 1, sp.y - 1 + hop, 1, 1);
    }
  }

  private drawGhostCar(pose: GhostSample): void {
    const ctx = this.ctx;
    const sprite = this.atlas.getCarFrame(1, pose.angle);
    const scale = 1 + Math.min(0.45, pose.z / 38);
    const drawW = Math.round(sprite.width * scale);
    const drawH = Math.round(sprite.height * scale);
    const drawX = Math.round(pose.x - drawW * 0.5);
    const drawY = Math.round(pose.y - drawH * 0.5 - pose.z * 0.85);

    ctx.save();
    ctx.globalAlpha = 0.44;
    ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = '#6cf0ff';
    ctx.fillRect(Math.round(pose.x) - 3, drawY - 3, 6, 2);
    ctx.restore();
  }

  private formatLap(sec: number | null): string {
    if (sec === null || !Number.isFinite(sec)) return '--:--.-';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const t = Math.floor((sec * 10) % 10);
    return `${m}:${s.toString().padStart(2, '0')}.${t}`;
  }

  private drawTimeTrialHUD(state: RenderContextState): void {
    const ctx = this.ctx;
    const p1 = state.cars[0];
    const surf = SURFACES[p1.currentSurface];
    const curLap = Math.max(0, state.raceTime - p1.lapStartTime);

    // Stage badge + Mode
    ctx.fillStyle = '#1b4d3e';
    ctx.fillRect(6, 4, 72, 19);
    ctx.fillStyle = '#5ee6a8';
    ctx.fillRect(6, 4, 3, 19);
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#e6fff2';
    ctx.fillText('TIME TRIAL', 12, 5);
    ctx.fillStyle = '#ffe275';
    ctx.fillText(`LAP ${p1.lap}`, 12, 14);

    // Current Lap Timer
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#8ea9cf';
    ctx.fillText('CUR LAP', 88, 4);
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(this.formatLap(curLap), 88, 13);

    // Last Lap + Delta
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#8ea9cf';
    ctx.fillText('LAST LAP', 158, 4);
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = '#d4e2f7';
    ctx.fillText(this.formatLap(p1.lastLapTime), 158, 13);

    if (state.lastLapDelta !== null) {
      const sign = state.lastLapDelta <= 0 ? '-' : '+';
      ctx.font = 'bold 8px monospace';
      ctx.fillStyle = state.lastLapDelta <= 0 ? '#5ef29a' : '#ff6b6b';
      ctx.fillText(`${sign}${Math.abs(state.lastLapDelta).toFixed(1)}s`, 212, 14);
    }

    // Best Lap (persisted record or session best)
    const bestShown =
      p1.bestLapTime !== null && state.savedBestLap !== null
        ? Math.min(p1.bestLapTime, state.savedBestLap)
        : (p1.bestLapTime ?? state.savedBestLap);
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#ffd54f';
    ctx.fillText('BEST LAP', 256, 4);
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = '#ffe985';
    ctx.fillText(this.formatLap(bestShown), 256, 13);

    // Ghost indicator
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = state.ghostPose ? '#6cf0ff' : '#536785';
    ctx.fillText(state.ghostPose ? 'GHOST:ON' : 'GHOST:--', 324, 9);

    // Live Surface badge
    const rightX = 378;
    ctx.fillStyle = '#1b2436';
    ctx.fillRect(rightX, 4, 62, 18);
    ctx.fillStyle = surf.particleColor;
    ctx.fillRect(rightX + 3, 6, 4, 14);
    ctx.font = 'bold 7px monospace';
    ctx.fillStyle = '#8ea9cf';
    ctx.fillText('ROAD', rightX + 10, 5);
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#f4f7fc';
    ctx.fillText(surf.name.toUpperCase().slice(0, 7), rightX + 10, 13);
  }

  private drawArcadeHUD(state: RenderContextState): void {
    const ctx = this.ctx;
    // Top arcade HUD bar (28px tall)
    ctx.fillStyle = '#0e131e';
    ctx.fillRect(0, 0, SCREEN_WIDTH, HUD_HEIGHT);
    ctx.fillStyle = '#2b3952';
    ctx.fillRect(0, HUD_HEIGHT - 2, SCREEN_WIDTH, 2);

    ctx.textBaseline = 'top';

    if (state.mode === 'timetrial') {
      this.drawTimeTrialHUD(state);
      return;
    }

    // Sort standings for live position badges (1ST..4TH)
    const ranked = [...state.cars].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.totalProgress - a.totalProgress;
    });
    const posByCar = new Map<number, number>();
    ranked.forEach((c, i) => posByCar.set(c.id, i + 1));

    ctx.textBaseline = 'top';
    const slotW = 104;

    for (let i = 0; i < state.cars.length; i++) {
      const car = state.cars[i];
      const sx = 6 + i * slotW;
      const pos = posByCar.get(car.id) ?? i + 1;

      // Color badge
      ctx.fillStyle = car.primaryColor;
      ctx.fillRect(sx, 4, 8, 18);
      ctx.fillStyle = car.accentColor;
      ctx.fillRect(sx + 2, 4, 3, 18);

      // Driver tag + Position
      ctx.font = 'bold 8px monospace';
      ctx.fillStyle = car.isHuman ? '#ffe275' : '#95a9c9';
      const label = car.isHuman ? (car.playerSlot === 0 ? 'P1' : 'P2') : car.name;
      ctx.fillText(`${label} #${pos}`, sx + 11, 3);

      // Score & Lap (or Flags in Capture the Flag!)
      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = state.ctfFlag ? '#facc15' : '#f2f6ff';
      if (state.ctfFlag) {
        ctx.fillText(`F:${car.flagScore}/${state.ctfFlag.targetScore}`, sx + 11, 14);
      } else {
        const lapShown = Math.min(car.lap, TOTAL_LAPS);
        ctx.fillText(`L${lapShown}/${TOTAL_LAPS}`, sx + 11, 14);
      }

      // Points & Golden Wrenches
      ctx.fillStyle = '#ffd54f';
      ctx.font = 'bold 8px monospace';
      ctx.fillText(`W:${car.wrenches}`, sx + 48, 3);
      ctx.fillStyle = '#8ce8b6';
      ctx.fillText(`${car.points}PT`, sx + 48, 14);

      // Subtle slot divider
      if (i < 3) {
        ctx.fillStyle = '#202b40';
        ctx.fillRect(sx + slotW - 5, 4, 1, 19);
      }
    }

    // Right-side Surface Indicator + Stage Timer
    const rightX = 424;
    const p1 = state.cars.find((c) => c.playerSlot === 0) ?? state.cars[0];
    const surf = SURFACES[p1.currentSurface];

    // Live surface pill for Player 1 so surface changes pop visually!
    ctx.fillStyle = '#1b2436';
    ctx.fillRect(rightX, 3, 62, 10);
    ctx.fillStyle = surf.particleColor;
    ctx.fillRect(rightX + 2, 5, 4, 6);
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#f4f7fc';
    ctx.fillText(surf.name.toUpperCase().slice(0, 7), rightX + 9, 4);

    // Stage time
    const mins = Math.floor(state.raceTime / 60);
    const secs = Math.floor(state.raceTime % 60);
    const tenths = Math.floor((state.raceTime * 10) % 10);
    const timeStr = `${mins}:${secs.toString().padStart(2, '0')}.${tenths}`;
    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = '#a5c4eb';
    ctx.fillText(timeStr, rightX + 2, 15);
  }

  private drawMiniMap(state: RenderContextState): void {
    const ctx = this.ctx;
    const mapW = 104;
    const mapH = 66;
    const mx = SCREEN_WIDTH - mapW - 7;
    const my = SCREEN_HEIGHT - mapH - 7;

    ctx.save();
    ctx.fillStyle = 'rgba(10, 14, 22, 0.78)';
    ctx.fillRect(mx, my, mapW, mapH);
    ctx.strokeStyle = '#4c6082';
    ctx.lineWidth = 1;
    ctx.strokeRect(mx + 0.5, my + 0.5, mapW - 1, mapH - 1);

    const sx = (mapW - 12) / WORLD_WIDTH;
    const sy = (mapH - 10) / WORLD_HEIGHT;
    const ox = mx + 6;
    const oy = my + 5;

    const toMapX = (wx: number) => ox + wx * sx;
    const toMapY = (wy: number) => oy + wy * sy;

    // Draw track loop colored by surface (or open arena floor & obstacles for CTF!)
    if (state.track.isArena) {
      ctx.fillStyle = 'rgba(71, 85, 105, 0.55)';
      ctx.fillRect(toMapX(62), toMapY(52), (WORLD_WIDTH - 124) * sx, (WORLD_HEIGHT - 104) * sy);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.strokeRect(toMapX(62), toMapY(52), (WORLD_WIDTH - 124) * sx, (WORLD_HEIGHT - 104) * sy);
      if (state.track.arenaObstacles) {
        for (const obs of state.track.arenaObstacles) {
          ctx.fillStyle = obs.kind === 'bumper' ? '#facc15' : '#cbd5e1';
          ctx.beginPath();
          ctx.arc(toMapX(obs.x), toMapY(obs.y), Math.max(1.8, obs.radius * sx), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (state.ctfFlag && state.ctfFlag.active) {
        const fx = toMapX(state.ctfFlag.x);
        const fy = toMapY(state.ctfFlag.y);
        const pulse = 3 + Math.sin(state.time * 9) * 1.4;
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(fx, fy, pulse + 1.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#ff3b30';
        ctx.fillRect(Math.round(fx) - 2, Math.round(fy) - 2, 4, 4);
      }
    } else {
      const nodes = state.track.nodes;
      ctx.lineWidth = 3;
      for (let i = 0; i < nodes.length; i += 3) {
        const a = nodes[i];
        const b = nodes[(i + 3) % nodes.length];
        ctx.strokeStyle = SURFACES[a.surface].particleColor;
        ctx.beginPath();
        ctx.moveTo(toMapX(a.x), toMapY(a.y));
        ctx.lineTo(toMapX(b.x), toMapY(b.y));
        ctx.stroke();
      }

      // Start/finish marker
      const sn = state.track.startNode;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(toMapX(sn.x)) - 2, Math.round(toMapY(sn.y)) - 2, 4, 4);
    }

    // Active wrenches
    ctx.fillStyle = '#ffd54f';
    for (const w of state.wrenches) {
      if (!w.active) continue;
      ctx.fillRect(Math.round(toMapX(w.x)) - 1, Math.round(toMapY(w.y)) - 1, 2, 2);
    }

    // Time trial ghost dot
    if (state.ghostPose) {
      ctx.fillStyle = '#6cf0ff';
      ctx.fillRect(Math.round(toMapX(state.ghostPose.x)) - 2, Math.round(toMapY(state.ghostPose.y)) - 2, 3, 3);
    }

    // Car dots
    for (const car of state.cars) {
      const cx = Math.round(toMapX(car.x));
      const cy = Math.round(toMapY(car.y));
      ctx.fillStyle = '#0a0e16';
      ctx.fillRect(cx - 3, cy - 3, 6, 6);
      ctx.fillStyle = car.primaryColor;
      ctx.fillRect(cx - 2, cy - 2, 4, 4);
    }
    ctx.restore();
  }

  /** Classic Sega Rally / World Rally co-driver pace-note banner looking ahead of P1 in 3D Chase Cam! */
  private drawPaceNote(state: RenderContextState): void {
    const p1 = state.cars.find((c) => c.playerSlot === 0);
    if (!p1 || p1.crashTimer > 0 || p1.respawnTimer > 0) return;

    const nodes = state.track.nodes;
    const n = nodes.length;
    let peakCurv = 0;
    let upcomingHazard = '';

    for (let step = 12; step <= 38; step++) {
      const nd = nodes[(p1.lastNodeIdx + step) % n];
      if (Math.abs(nd.curvature) > Math.abs(peakCurv)) {
        peakCurv = nd.curvature;
      }
      if (!upcomingHazard && nd.surface !== p1.currentSurface) {
        if (nd.surface === 5) upcomingHazard = 'MUD AHEAD';
        else if (nd.surface === 6) upcomingHazard = 'WATER SPLASH';
        else if (nd.surface === 7) upcomingHazard = 'SNOW / ICE';
      }
    }

    // Check upcoming jump ramps
    for (const rp of state.track.ramps) {
      const d = Math.hypot(rp.x - p1.x, rp.y - p1.y);
      const fwd = (rp.x - p1.x) * Math.cos(p1.angle) + (rp.y - p1.y) * Math.sin(p1.angle);
      if (d < 130 && fwd > 24) {
        upcomingHazard = 'JUMP AHEAD!';
        break;
      }
    }

    let callout = '';
    let accent = '#ffd54f';
    if (Math.abs(peakCurv) > 0.44) {
      callout = peakCurv > 0 ? 'HAIRPIN RIGHT >>>' : '<<< HAIRPIN LEFT';
      accent = '#ff5252';
    } else if (Math.abs(peakCurv) > 0.25) {
      callout = peakCurv > 0 ? 'HARD RIGHT >>' : '<< HARD LEFT';
      accent = '#ffd54f';
    } else if (upcomingHazard) {
      callout = upcomingHazard;
      accent = '#64d2ff';
    } else {
      return;
    }

    // Pulse gently for sharp hairpins
    const pulse = Math.abs(peakCurv) > 0.44 && Math.floor(state.time * 10) % 2 === 0;
    const ctx = this.ctx;
    ctx.save();
    ctx.font = 'bold 10px monospace';
    const tw = ctx.measureText(callout).width;
    const bw = Math.round(tw + 16);
    const bx = Math.round((SCREEN_WIDTH - bw) * 0.5);
    const by = HUD_HEIGHT + 7;
    ctx.fillStyle = pulse ? 'rgba(180, 32, 24, 0.88)' : 'rgba(12, 16, 26, 0.82)';
    ctx.fillRect(bx, by, bw, 16);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, 15);
    ctx.fillStyle = pulse ? '#ffffff' : accent;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(callout, SCREEN_WIDTH * 0.5, by + 8.5);
    ctx.restore();
  }

  /** Draw crisp recharging Turbo Boost gauge(s) at bottom-left of viewport */
  private drawTurboMeters(state: RenderContextState): void {
    const ctx = this.ctx;
    const humans = state.cars.filter((c) => c.isHuman);
    if (humans.length === 0) return;

    for (let i = 0; i < humans.length; i++) {
      const car = humans[i];
      const bx = i === 0 ? 8 : Math.round(SCREEN_WIDTH * 0.5) + 8;
      const by = SCREEN_HEIGHT - 19;
      const barW = 78;
      const barH = 12;
      const frac = Math.max(0, Math.min(1, car.turboEnergy / 100));

      const ready = car.boosting || frac >= 0.5;
      ctx.save();
      ctx.fillStyle = 'rgba(10, 14, 22, 0.82)';
      ctx.fillRect(bx, by, barW, barH);
      ctx.strokeStyle = car.boosting ? '#ff9d2e' : ready ? '#5ce1ff' : '#4a5770';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 0.5, by + 0.5, barW - 1, barH - 1);

      const fillW = Math.round((barW - 4) * frac);
      if (fillW > 0) {
        ctx.fillStyle = car.boosting
          ? (Math.floor(state.time * 24) % 2 === 0 ? '#ff8c24' : '#ffe159')
          : frac >= 0.99
            ? '#5ef29a'
            : ready
              ? '#3ac8ff'
              : '#3b5878';
        ctx.fillRect(bx + 2, by + 2, fillW, barH - 4);
      }

      // Crisp 50% minimum activation threshold notch
      const midX = Math.round(bx + barW * 0.5);
      ctx.fillStyle = ready ? 'rgba(255, 255, 255, 0.45)' : '#ffd54f';
      ctx.fillRect(midX, by + 1, 1, barH - 2);

      const label = car.boosting ? 'BOOST!' : ready ? 'TURBO [SHIFT]' : 'CHARGING';
      ctx.font = 'bold 7px monospace';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0c1018';
      ctx.fillText(label, bx + barW * 0.5 + 1, by + barH * 0.5 + 1);
      ctx.fillStyle = ready ? '#ffffff' : '#9eb2cc';
      ctx.fillText(label, bx + barW * 0.5, by + barH * 0.5);
      ctx.restore();
    }
  }

  clearHUD(): void {
    this.ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  }

  /** Overlay-only pass for 3D views (HUD, minimap, split-screen divider, projected honk bubbles, toasts) */
  renderOverlayHUD(
    state: RenderContextState,
    cameraMode: CameraMode,
    playerCount: PlayerCount,
    projectedHonks: ProjectedHonk[],
  ): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // 2P split-screen divider line & P1/P2 corner badges
    const split2P = cameraMode === 'chase3d' && playerCount === 2 && state.mode !== 'timetrial' && state.cars.length >= 2;
    if (split2P) {
      ctx.fillStyle = '#121826';
      ctx.fillRect(Math.round(SCREEN_WIDTH * 0.5) - 1, HUD_HEIGHT, 2, SCREEN_HEIGHT - HUD_HEIGHT);
      ctx.fillStyle = '#f2c94c';
      ctx.font = 'bold 8px monospace';
      ctx.textBaseline = 'top';
      ctx.fillText('P1', 6, HUD_HEIGHT + 5);
      ctx.fillStyle = '#64d2ff';
      ctx.fillText('P2', Math.round(SCREEN_WIDTH * 0.5) + 6, HUD_HEIGHT + 5);
    }

    void projectedHonks;

    // Track minimap + co-driver pace notes in 3D Chase Cam!
    if (cameraMode === 'chase3d') {
      this.drawMiniMap(state);
      if (!state.lapToast || state.lapToast.timer <= 0) {
        this.drawPaceNote(state);
      }
    }

    // Recharging Turbo Boost gauge(s)
    this.drawTurboMeters(state);

    // Top arcade / Time Trial HUD bar
    this.drawArcadeHUD(state);

    // Time Trial lap-split toast
    if (state.lapToast && state.lapToast.timer > 0) {
      const alpha = Math.min(1, state.lapToast.timer * 1.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 11px monospace';
      const w = Math.max(150, ctx.measureText(state.lapToast.text).width + 20);
      const bx = Math.round((SCREEN_WIDTH - w) * 0.5);
      const by = HUD_HEIGHT + 8;
      ctx.fillStyle = 'rgba(12, 16, 26, 0.88)';
      ctx.fillRect(bx, by, w, 19);
      ctx.strokeStyle = state.lapToast.good ? '#5ef29a' : '#f2c94c';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 0.5, by + 0.5, w - 1, 18);
      ctx.fillStyle = state.lapToast.good ? '#5ef29a' : '#ffe275';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.lapToast.text, SCREEN_WIDTH * 0.5, by + 10);
      ctx.restore();
    }
  }

  render(state: RenderContextState): void {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    const shakeX = state.shakeAmount > 0.2 ? Math.round((Math.random() - 0.5) * state.shakeAmount * 2) : 0;
    const shakeY = state.shakeAmount > 0.2 ? Math.round((Math.random() - 0.5) * state.shakeAmount * 2) : 0;

    // Smooth 2D follow camera centered on P1 (or following live action when P1 is wiped out!)
    const alpha = state.interpAlpha;
    let focus = state.cars.find((c) => c.playerSlot === 0) ?? state.cars[0];
    if (focus && (focus.eliminated || focus.crashTimer > 0 || focus.respawnTimer > 0.34)) {
      const ps = state.partyState;
      if (ps?.kind === 'bomb_tag' && ps.bombCarrierId >= 0 && state.cars[ps.bombCarrierId] && !state.cars[ps.bombCarrierId].eliminated) {
        focus = state.cars[ps.bombCarrierId];
      } else {
        const aliveOther = state.cars
          .filter((c) => c.id !== focus.id && !c.eliminated && c.crashTimer <= 0)
          .sort((a, b) => b.totalProgress - a.totalProgress)[0];
        if (aliveOther) focus = aliveOther;
      }
    }
    const viewH = SCREEN_HEIGHT - HUD_HEIGHT;
    const fx = focus ? focus.prevX + (focus.x - focus.prevX) * alpha : WORLD_WIDTH * 0.5;
    const fy = focus ? focus.prevY + (focus.y - focus.prevY) * alpha : WORLD_HEIGHT * 0.5;
    let lookX = focus ? fx + Math.cos(focus.angle) * 28 : WORLD_WIDTH * 0.5;
    let lookY = focus ? fy + Math.sin(focus.angle) * 22 : WORLD_HEIGHT * 0.5;
    if (state.partyState?.kind === 'soccer' && state.partyState.soccerBall && state.cars[0]?.crashTimer > 0) {
      lookX = state.partyState.soccerBall.x;
      lookY = state.partyState.soccerBall.y;
    }
    const camX = Math.max(0, Math.min(WORLD_WIDTH - SCREEN_WIDTH, Math.round(lookX - SCREEN_WIDTH * 0.5)));
    const camY = Math.max(0, Math.min(WORLD_HEIGHT - viewH, Math.round(lookY - viewH * 0.5)));

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, HUD_HEIGHT, SCREEN_WIDTH, viewH);
    ctx.clip();
    ctx.translate(shakeX - camX, HUD_HEIGHT + shakeY - camY);

    // 1. Ground track + persistent ground ruts/skid marks
    ctx.drawImage(state.track.groundCanvas, 0, 0);
    ctx.drawImage(state.particles.decalGroundCanvas, 0, 0);

    // Spectators cheer wildly on final lap!
    const finalLap = state.cars.some((c) => c.lap >= TOTAL_LAPS);
    this.drawSpectators(state.track, state.time, finalLap);

    // 2. Ground layer wrenches, power-up mystery boxes, active hazards & destructible rally cones / hay bales
    for (const w of state.wrenches) {
      if (w.active && w.layer === 0) {
        drawGoldenWrench(ctx, w.x, w.y, w.spinPhase);
      }
    }
    for (const b of state.powerUpBoxes) {
      if (!b.active) continue;
      const def = POWERUP_DEFS[b.kind];
      const bx = Math.round(b.x);
      const by = Math.round(b.y - Math.sin(b.spinPhase * 1.2) * 1.6);
      ctx.save();
      ctx.fillStyle = 'rgba(10, 15, 28, 0.9)';
      ctx.beginPath();
      ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = def.color;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.font = '9px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(def.icon, bx, by + 0.5);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 5px sans-serif';
      ctx.fillText(def.shortName, bx, by + 11);
      ctx.restore();
    }
    for (const hz of state.powerUpHazards) {
      const hx = Math.round(hz.x);
      const hy = Math.round(hz.y - hz.z * 0.7);
      if (hz.kind === 'oil') {
        ctx.fillStyle = 'rgba(24, 16, 46, 0.85)';
        ctx.beginPath();
        ctx.ellipse(hx, hy, hz.radius * 0.8, hz.radius * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (hz.kind === 'mine') {
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = Math.sin(state.time * 18) > 0 ? '#ff3b30' : '#7f1d1d';
        ctx.beginPath();
        ctx.arc(hx, hy, 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (hz.kind === 'rocket') {
        ctx.fillStyle = '#ff3b30';
        ctx.fillRect(hx - 3, hy - 3, 6, 6);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(hx - 1, hy - 1, 2, 2);
      } else if (hz.kind === 'ice_wave') {
        ctx.fillStyle = '#7dd3fc';
        ctx.beginPath();
        ctx.arc(hx, hy, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (hz.kind === 'shockwave') {
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(hx, hy, hz.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    for (const p of state.props) {
      if (!p.intact && !p.flying) continue;
      const px = Math.round(p.x);
      const py = Math.round(p.y - p.z * 0.7);
      if (p.kind === 'cone') {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(px - 2, Math.round(p.y) + 1, 4, 2);
        ctx.fillStyle = '#ff5a1f';
        ctx.fillRect(px - 2, py - 2, 4, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px - 1, py - 1, 2, 1);
      } else {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(px - 3, py - 1, 7, 5);
        ctx.fillStyle = '#e3b842';
        ctx.fillRect(px - 4, py - 3, 7, 5);
        ctx.fillStyle = '#7d5022';
        ctx.fillRect(px - 2, py - 3, 1, 5);
        ctx.fillRect(px + 1, py - 3, 1, 5);
      }
    }

    // 2b. Live Capture the Flag Beacon + Player Direction Pointer in 2D Retro Mode!
    if (state.ctfFlag && state.ctfFlag.active) {
      const fl = state.ctfFlag;
      const pulse = 15 + Math.sin(state.time * 7) * 3.5;
      ctx.save();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, 17, 0, Math.PI * 2);
      ctx.fill();
      // Flag pole & waving red/gold pennant
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(Math.round(fl.x) - 1, Math.round(fl.y) - 18, 2, 19);
      const wave = Math.round(Math.sin(state.time * 10) * 2);
      ctx.fillStyle = '#ff3b30';
      ctx.fillRect(Math.round(fl.x) + 1, Math.round(fl.y) - 18, 12, 7);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(Math.round(fl.x) + 1, Math.round(fl.y) - 18, 6, 3);
      ctx.fillRect(Math.round(fl.x) + 7, Math.round(fl.y) - 15 + Math.min(1, wave), 6, 4);

      // Subtle golden arrow ring around the player car pointing straight to the Flag!
      if (focus && focus.crashTimer <= 0 && focus.respawnTimer <= 0) {
        const ang = Math.atan2(fl.y - fy, fl.x - fx);
        const ax = fx + Math.cos(ang) * 18;
        const ay = fy + Math.sin(ang) * 18;
        ctx.translate(ax, ay);
        ctx.rotate(ang);
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(-3, -4);
        ctx.lineTo(-3, 4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 2c. Live Party Mode 2D Retro Visuals (Storm Ring, KOTH Dome, Soccer Ball, Bomb Carrier, Infected Glow)
    const ps = state.partyState;
    if (ps) {
      ctx.save();
      if (ps.kind === 'derby') {
        ctx.strokeStyle = 'rgba(255, 75, 25, 0.85)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, ps.derbyRingRadius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (ps.kind === 'koth') {
        const kCol = ps.kothContested ? '#facc15' : ps.kothOwnerId >= 0 ? (state.cars[ps.kothOwnerId]?.primaryColor ?? '#38bdf8') : '#38bdf8';
        ctx.fillStyle = `${kCol}28`;
        ctx.strokeStyle = kCol;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(ps.kothX, ps.kothY, ps.kothRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (ps.kind === 'soccer' && ps.soccerBall) {
        const b = ps.soccerBall;
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath();
        ctx.arc(b.x + 3, b.y + 4, b.radius * 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(b.x, b.y - b.z * 0.65, b.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (ps.kind === 'bomb_tag' && ps.bombCarrierId >= 0) {
        const carrier = state.cars[ps.bombCarrierId];
        if (carrier && !carrier.eliminated) {
          ctx.strokeStyle = Math.sin(state.time * 18) > 0 ? '#ff3b30' : '#facc15';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(carrier.x, carrier.y, 15 + Math.sin(state.time * 12) * 2, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (ps.kind === 'infection') {
        for (const c of state.cars) {
          if (c.infected && !c.eliminated) {
            ctx.strokeStyle = '#4ade80';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(c.x, c.y, 13, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // 3. Ground layer ghost + ground layer cars (non-airborne)
    if (state.ghostPose && state.ghostPose.layer === 0 && state.ghostPose.z <= 2) {
      this.drawGhostCar(state.ghostPose);
    }
    for (const car of state.cars) {
      if (car.layer === 0 && car.z <= 2) {
        this.drawCar(car, state.time, alpha);
      }
    }

    // 4. Ground layer particles & dust tornado
    state.particles.render(ctx, 0);
    if (state.tornado.active) {
      drawTornado(ctx, state.tornado.x, state.tornado.y, state.tornado.phase);
    }

    // 5. Bridge upper deck & Start Gantry overhead banner + bridge ruts
    ctx.drawImage(state.track.bridgeCanvas, 0, 0);
    ctx.drawImage(state.particles.decalBridgeCanvas, 0, 0);

    // 6. Bridge layer wrenches
    for (const w of state.wrenches) {
      if (w.active && w.layer === 1) {
        drawGoldenWrench(ctx, w.x, w.y, w.spinPhase);
      }
    }

    // 7. Bridge layer ghost + bridge layer cars + any airborne jumping cars!
    if (state.ghostPose && (state.ghostPose.layer === 1 || state.ghostPose.z > 2)) {
      this.drawGhostCar(state.ghostPose);
    }
    for (const car of state.cars) {
      if (car.layer === 1 || car.z > 2) {
        this.drawCar(car, state.time, alpha);
      }
    }

    // 8. Bridge particles
    state.particles.render(ctx, 1);

    // 10. Rescue helicopters carrying crashed cars!
    for (const car of state.cars) {
      if (car.respawnTimer > 0) {
        drawRescueHelicopter(ctx, car.x, car.y - car.z * 0.85 - 10, state.time);
      }
    }

    // 11. Countdown start gantry traffic lights near start line
    if (state.countdownValue !== null) {
      const sn = state.track.startNode;
      const lx = Math.max(40, Math.min(WORLD_WIDTH - 40, Math.round(sn.x)));
      const ly = Math.max(24, Math.min(WORLD_HEIGHT - 24, Math.round(sn.y - 38)));
      ctx.fillStyle = '#111622';
      ctx.fillRect(lx - 21, ly - 8, 42, 16);
      ctx.strokeStyle = '#f2c94c';
      ctx.lineWidth = 1;
      ctx.strokeRect(lx - 20.5, ly - 7.5, 41, 15);
      for (let b = 0; b < 3; b++) {
        const bx = lx - 14 + b * 14;
        const litGreen = state.countdownValue === 0;
        const litRed = state.countdownValue > 0 && 3 - state.countdownValue >= b;
        ctx.fillStyle = litGreen ? '#4df58b' : litRed ? '#ff3b30' : '#2c3445';
        ctx.fillRect(bx - 4, ly - 4, 8, 8);
      }
    }

    ctx.restore();

    // Screen-space 2D weather (HUD, mini-map, turbo & pace notes are rendered in native Retina HTML RaceHUD!)
    state.particles.renderWeather(ctx);
  }
}
