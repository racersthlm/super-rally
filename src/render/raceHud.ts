import { POWERUP_DEFS } from '../config/powerups';
import { SURFACES } from '../config/surfaces';
import {
  CameraMode,
  PlayerCount,
  SurfaceType,
  TOTAL_LAPS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../types';
import { ProjectedNameplate } from '../render3d/renderer3d';
import { RenderContextState } from './renderer';

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const t = Math.floor((sec * 10) % 10);
  return `${m}:${s.toString().padStart(2, '0')}.${t}`;
}

function surfaceHex(s: SurfaceType): string {
  switch (s) {
    case SurfaceType.Tarmac:
      return '#94a3b8';
    case SurfaceType.WetTarmac:
      return '#60a5fa';
    case SurfaceType.Gravel:
      return '#d99b52';
    case SurfaceType.Mud:
      return '#a1623b';
    case SurfaceType.Water:
      return '#38bdf8';
    case SurfaceType.Snow:
      return '#f1f5f9';
    case SurfaceType.Ramp:
      return '#facc15';
    default:
      return '#94a3b8';
  }
}

interface TelemetryRefs {
  card: HTMLElement;
  speedVal: HTMLElement;
  surfPill: HTMLElement;
  driftBadge: HTMLElement;
  turboStatus: HTMLElement;
  turboFill: HTMLElement;
  dmgFront: SVGElement;
  dmgRear: SVGElement;
  dmgLeft: SVGElement;
  dmgRight: SVGElement;
  dmgCore: SVGElement;
  dmgHpText: HTMLElement;
}

function zoneColor(sev: number, detached: boolean): string {
  if (detached) return 'rgba(255, 59, 48, 0.25)';
  if (sev > 0.55) return '#ff3b30';
  if (sev > 0.22) return '#ffb800';
  return '#2ee59d';
}

export interface RaceHUDCallbacks {
  onCycleCamera: () => void;
  onNextTimeTrialStage: () => void;
  onToggleRtx: () => void;
  onToggleMute: () => void;
  onRestart: () => void;
  onMenu: () => void;
}

/**
 * High-DPI, zero-DOM-thrash modern motorsport broadcast HUD.
 * Mounts once when racing starts and updates only lightweight DOM properties & Retina mini-map per frame.
 */
export class RaceHUD {
  private root: HTMLElement | null = null;
  private splitDivider: HTMLElement | null = null;
  private posCard: HTMLElement | null = null;
  private posNum: HTMLElement | null = null;
  private posTotal: HTMLElement | null = null;
  private lapEl: HTMLElement | null = null;
  private timerEl: HTMLElement | null = null;
  private stageLabelEl: HTMLElement | null = null;
  private wrenchEl: HTMLElement | null = null;

  private pacePill: HTMLElement | null = null;
  private paceIcon: HTMLElement | null = null;
  private paceText: HTMLElement | null = null;
  private lapToastPill: HTMLElement | null = null;

  private minimapCard: HTMLElement | null = null;
  private minimapCanvas: HTMLCanvasElement | null = null;
  private minimapCtx: CanvasRenderingContext2D | null = null;

  private camBtn: HTMLElement | null = null;
  private rtxBtn: HTMLElement | null = null;
  private muteBtn: HTMLElement | null = null;
  private onlineBadgeEl: HTMLElement | null = null;
  private nameplateLayer: HTMLElement | null = null;
  private nameplateEls: HTMLElement[] = [];
  private powerupCardEl: HTMLElement | null = null;
  private powerupIconEl: HTMLElement | null = null;
  private powerupNameEl: HTMLElement | null = null;
  private powerupDescEl: HTMLElement | null = null;
  private powerupKeyEl: HTMLElement | null = null;
  private activeEffectPill: HTMLElement | null = null;
  private sportsBannerEl: HTMLElement | null = null;
  private sportsBannerIconEl: HTMLElement | null = null;
  private sportsBannerEyebrowEl: HTMLElement | null = null;
  private sportsBannerHeadlineEl: HTMLElement | null = null;
  private sportsBannerSublineEl: HTMLElement | null = null;
  private lastBannerId = -1;
  private broadcastFeedEl: HTMLElement | null = null;
  private lastFeedSig = '';

  private telemetry: TelemetryRefs[] = [];
  private cachedTrackId = '';
  private trackStaticCanvas: HTMLCanvasElement | null = null;

  mount(
    container: HTMLElement,
    playerCount: PlayerCount,
    isTimeTrial: boolean,
    cameraMode: CameraMode,
    muted: boolean,
    callbacks: RaceHUDCallbacks,
    rtxEnabled = false,
  ): void {
    const camShort = cameraMode === 'chase3d' ? 'Chase' : cameraMode === 'overhead3d' ? 'Overview' : '2D';
    const nextBtn = isTimeTrial ? `<button class="mini-btn" id="hud-tt-next">Next Stage</button>` : '';
    const count = playerCount === 2 && !isTimeTrial ? 2 : 1;

    const telemetryHtml = Array.from({ length: count }, (_, idx) => {
      const pTag = count === 2 ? `<span class="speed-unit" style="color:${idx === 0 ? '#ff6b5b' : '#38bdf8'};margin-right:4px;">P${idx + 1}</span>` : '';
      return `
        <div class="telemetry-card" id="hud-tel-${idx}">
          <div class="telemetry-main-row">
            <div class="dmg-diagram-wrap" title="Car Integrity (Grab Golden Wrenches to Repair!)">
              <svg class="dmg-svg" viewBox="0 0 36 58" aria-hidden="true">
                <rect id="hud-dmg-f-${idx}" x="8" y="3" width="20" height="8" rx="3" fill="#2ee59d" />
                <rect id="hud-dmg-l-${idx}" x="3" y="13" width="5" height="30" rx="2" fill="#2ee59d" />
                <rect id="hud-dmg-r-${idx}" x="28" y="13" width="5" height="30" rx="2" fill="#2ee59d" />
                <rect id="hud-dmg-c-${idx}" x="10" y="14" width="16" height="28" rx="4" fill="#2ee59d" fill-opacity="0.82" />
                <rect id="hud-dmg-b-${idx}" x="8" y="45" width="20" height="8" rx="3" fill="#2ee59d" />
              </svg>
              <span class="dmg-hp-val" id="hud-dmg-hp-${idx}">100%</span>
            </div>
            <div class="telemetry-right-col">
              <div class="telemetry-top">
                <div class="speed-readout">
                  ${pTag}
                  <span class="speed-val" id="hud-spd-${idx}">0</span>
                  <span class="speed-unit">km/h</span>
                </div>
                <div class="telemetry-badges">
                  <span class="drift-badge" id="hud-drift-${idx}">Drift</span>
                  <span class="surface-pill pill-tarmac" id="hud-surf-${idx}">Tarmac</span>
                </div>
              </div>
              <div class="turbo-section">
                <div class="turbo-header">
                  <span class="turbo-label">Turbo Boost</span>
                  <span class="turbo-status ready" id="hud-turbo-st-${idx}">Ready</span>
                </div>
                <div class="turbo-track">
                  <div class="turbo-fill" id="hud-turbo-fill-${idx}"></div>
                  <div class="turbo-notch"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="race-hud" id="race-hud-root">
        <div class="hud-nameplates" id="hud-nameplates">
          <div class="car-nameplate" id="hud-np-0" style="display:none;"></div>
          <div class="car-nameplate" id="hud-np-1" style="display:none;"></div>
          <div class="car-nameplate" id="hud-np-2" style="display:none;"></div>
          <div class="car-nameplate" id="hud-np-3" style="display:none;"></div>
        </div>
        <div class="hud-split-divider" id="hud-split-div" style="display:none;"></div>

        <div class="hud-top-row">
          <div class="hud-timing-cluster">
            <div class="hud-pos-card p1" id="hud-pos-card" style="${isTimeTrial ? 'display:none;' : ''}">
              <span class="hud-pos-num" id="hud-pos-num">1</span>
              <span class="hud-pos-total" id="hud-pos-total">/4</span>
            </div>
            <div class="hud-info-card">
              <div class="hud-info-top">
                <span class="hud-lap" id="hud-lap">Lap 1/${TOTAL_LAPS}</span>
                <span class="hud-timer" id="hud-timer">0:00.0</span>
              </div>
              <div class="hud-info-bottom">
                <span class="hud-stage-label" id="hud-stage">Alpine Hairpins</span>
                <span class="hud-wrench-pill" id="hud-wrench"></span>
              </div>
            </div>
          </div>

          <div class="hud-actions">
            <span class="online-hud-pill" id="hud-online-pill" style="display:none;"></span>
            <button class="mini-btn" id="hud-cam" title="Switch Camera (V) or Zoom (Z / Scroll)">${camShort}</button>
            <button class="mini-btn ${rtxEnabled ? 'rtx-active' : ''}" id="hud-rtx" title="Toggle Insane GPU Ray-Tracing Graphics (G)">${rtxEnabled ? 'RTX ON' : 'RTX'}</button>
            ${nextBtn}
            <button class="mini-btn" id="hud-mute">${muted ? 'Muted' : 'Audio'}</button>
            <button class="mini-btn" id="hud-restart" title="Restart Stage (R)">Restart</button>
            <button class="mini-btn" id="hud-menu" title="Main Menu (Esc)">Menu</button>
          </div>
        </div>

        <div class="hud-center-col">
          <div class="sports-banner hidden" id="hud-sports-banner">
            <div class="sports-banner-icon" id="hud-sb-icon">🎯</div>
            <div class="sports-banner-body">
              <div class="sports-banner-eyebrow" id="hud-sb-eyebrow">RACE COMMENTARY</div>
              <div class="sports-banner-headline" id="hud-sb-headline">DIRECT HIT!</div>
              <div class="sports-banner-subline" id="hud-sb-subline"></div>
            </div>
          </div>
          <div class="pace-note-pill hidden" id="hud-pace">
            <span class="pace-icon-box" id="hud-pace-icon">&#8593;</span>
            <span class="pace-note-text" id="hud-pace-text">Sharp Left</span>
          </div>
          <div class="lap-toast-pill hidden" id="hud-lap-toast"></div>
        </div>

        <div class="broadcast-feed" id="hud-broadcast-feed"></div>

        <div class="hud-bottom-row">
          <div class="minimap-card" id="hud-minimap-card">
            <canvas class="minimap-canvas" id="hud-minimap-canvas" width="320" height="200"></canvas>
          </div>

          <div class="hud-powerup-col" style="${isTimeTrial ? 'display:none;' : ''}">
            <div class="active-effect-pill hidden" id="hud-active-effect"></div>
            <div class="powerup-slot empty" id="hud-pu-card">
              <div class="powerup-icon-wrap" id="hud-pu-icon">?</div>
              <div class="powerup-info">
                <div class="powerup-name" id="hud-pu-name">NO POWER-UP</div>
                <div class="powerup-desc" id="hud-pu-desc">Grab a Mystery Box</div>
              </div>
              <span class="powerup-keycap" id="hud-pu-key">SPACE</span>
            </div>
          </div>

          <div class="telemetry-stack">${telemetryHtml}</div>
        </div>
      </div>
    `;

    this.root = container.querySelector('#race-hud-root');
    this.splitDivider = container.querySelector('#hud-split-div');
    this.posCard = container.querySelector('#hud-pos-card');
    this.posNum = container.querySelector('#hud-pos-num');
    this.posTotal = container.querySelector('#hud-pos-total');
    this.lapEl = container.querySelector('#hud-lap');
    this.timerEl = container.querySelector('#hud-timer');
    this.stageLabelEl = container.querySelector('#hud-stage');
    this.wrenchEl = container.querySelector('#hud-wrench');

    this.pacePill = container.querySelector('#hud-pace');
    this.paceIcon = container.querySelector('#hud-pace-icon');
    this.paceText = container.querySelector('#hud-pace-text');
    this.lapToastPill = container.querySelector('#hud-lap-toast');

    this.minimapCard = container.querySelector('#hud-minimap-card');
    this.minimapCanvas = container.querySelector('#hud-minimap-canvas');
    this.minimapCtx = this.minimapCanvas?.getContext('2d') ?? null;

    this.camBtn = container.querySelector('#hud-cam');
    this.rtxBtn = container.querySelector('#hud-rtx');
    this.muteBtn = container.querySelector('#hud-mute');
    this.onlineBadgeEl = container.querySelector('#hud-online-pill');
    this.nameplateLayer = container.querySelector('#hud-nameplates');
    this.nameplateEls = [0, 1, 2, 3]
      .map((i) => container.querySelector(`#hud-np-${i}`) as HTMLElement | null)
      .filter((el): el is HTMLElement => el !== null);
    this.powerupCardEl = container.querySelector('#hud-pu-card');
    this.powerupIconEl = container.querySelector('#hud-pu-icon');
    this.powerupNameEl = container.querySelector('#hud-pu-name');
    this.powerupDescEl = container.querySelector('#hud-pu-desc');
    this.powerupKeyEl = container.querySelector('#hud-pu-key');
    this.activeEffectPill = container.querySelector('#hud-active-effect');
    this.sportsBannerEl = container.querySelector('#hud-sports-banner');
    this.sportsBannerIconEl = container.querySelector('#hud-sb-icon');
    this.sportsBannerEyebrowEl = container.querySelector('#hud-sb-eyebrow');
    this.sportsBannerHeadlineEl = container.querySelector('#hud-sb-headline');
    this.sportsBannerSublineEl = container.querySelector('#hud-sb-subline');
    this.broadcastFeedEl = container.querySelector('#hud-broadcast-feed');
    this.lastBannerId = -1;
    this.lastFeedSig = '';

    this.telemetry = [];
    for (let i = 0; i < count; i++) {
      const card = container.querySelector(`#hud-tel-${i}`) as HTMLElement | null;
      const speedVal = container.querySelector(`#hud-spd-${i}`) as HTMLElement | null;
      const surfPill = container.querySelector(`#hud-surf-${i}`) as HTMLElement | null;
      const driftBadge = container.querySelector(`#hud-drift-${i}`) as HTMLElement | null;
      const turboStatus = container.querySelector(`#hud-turbo-st-${i}`) as HTMLElement | null;
      const turboFill = container.querySelector(`#hud-turbo-fill-${i}`) as HTMLElement | null;
      const dmgFront = container.querySelector(`#hud-dmg-f-${i}`) as SVGElement | null;
      const dmgRear = container.querySelector(`#hud-dmg-b-${i}`) as SVGElement | null;
      const dmgLeft = container.querySelector(`#hud-dmg-l-${i}`) as SVGElement | null;
      const dmgRight = container.querySelector(`#hud-dmg-r-${i}`) as SVGElement | null;
      const dmgCore = container.querySelector(`#hud-dmg-c-${i}`) as SVGElement | null;
      const dmgHpText = container.querySelector(`#hud-dmg-hp-${i}`) as HTMLElement | null;
      if (
        card &&
        speedVal &&
        surfPill &&
        driftBadge &&
        turboStatus &&
        turboFill &&
        dmgFront &&
        dmgRear &&
        dmgLeft &&
        dmgRight &&
        dmgCore &&
        dmgHpText
      ) {
        this.telemetry.push({
          card,
          speedVal,
          surfPill,
          driftBadge,
          turboStatus,
          turboFill,
          dmgFront,
          dmgRear,
          dmgLeft,
          dmgRight,
          dmgCore,
          dmgHpText,
        });
      }
    }

    this.camBtn?.addEventListener('click', callbacks.onCycleCamera);
    this.rtxBtn?.addEventListener('click', callbacks.onToggleRtx);
    container.querySelector('#hud-tt-next')?.addEventListener('click', callbacks.onNextTimeTrialStage);
    this.muteBtn?.addEventListener('click', callbacks.onToggleMute);
    container.querySelector('#hud-restart')?.addEventListener('click', callbacks.onRestart);
    container.querySelector('#hud-menu')?.addEventListener('click', callbacks.onMenu);
  }

  unmount(): void {
    this.root = null;
    this.telemetry = [];
    this.minimapCanvas = null;
    this.minimapCtx = null;
    this.onlineBadgeEl = null;
    this.nameplateLayer = null;
    this.nameplateEls = [];
    this.powerupCardEl = null;
    this.powerupIconEl = null;
    this.powerupNameEl = null;
    this.powerupDescEl = null;
    this.powerupKeyEl = null;
    this.activeEffectPill = null;
    this.sportsBannerEl = null;
    this.sportsBannerIconEl = null;
    this.sportsBannerEyebrowEl = null;
    this.sportsBannerHeadlineEl = null;
    this.sportsBannerSublineEl = null;
    this.broadcastFeedEl = null;
    this.lastBannerId = -1;
    this.lastFeedSig = '';
  }

  updateNameplates(plates: ProjectedNameplate[]): void {
    if (!this.nameplateLayer || this.nameplateEls.length === 0) return;
    for (let i = 0; i < this.nameplateEls.length; i++) {
      const el = this.nameplateEls[i];
      const p = plates[i];
      if (!p) {
        el.style.display = 'none';
        continue;
      }
      el.style.display = 'inline-flex';
      el.style.transform = `translate3d(${p.screenX.toFixed(1)}px, ${p.screenY.toFixed(1)}px, 0) translate(-50%, -100%)`;
      const hasBadge = Boolean(p.statusBadge);
      el.className = `car-nameplate ${p.isRemote ? 'remote' : 'ai'}${hasBadge ? ' has-status' : ''}`;
      const sig = `${p.name}|${p.color}|${p.statusBadge ?? ''}|${p.statusColor ?? ''}`;
      if (el.dataset.sig !== sig) {
        el.dataset.sig = sig;
        el.innerHTML = '';
        const dot = document.createElement('span');
        dot.className = 'np-dot';
        dot.style.background = p.color;
        const txt = document.createElement('span');
        txt.className = 'np-txt';
        txt.textContent = p.name;
        el.appendChild(dot);
        el.appendChild(txt);
        if (p.statusBadge) {
          const badge = document.createElement('span');
          badge.className = 'np-status-pill';
          badge.textContent = p.statusBadge;
          badge.style.background = p.statusColor ?? '#ff453a';
          el.appendChild(badge);
        }
      }
    }
  }

  syncButtons(cameraMode: CameraMode, muted: boolean, rtxEnabled?: boolean): void {
    if (this.camBtn) {
      this.camBtn.textContent = cameraMode === 'chase3d' ? 'Chase' : cameraMode === 'overhead3d' ? 'Overview' : '2D';
    }
    if (this.rtxBtn && rtxEnabled !== undefined) {
      this.rtxBtn.textContent = rtxEnabled ? 'RTX ON' : 'RTX';
      this.rtxBtn.classList.toggle('rtx-active', rtxEnabled);
    }
    if (this.muteBtn) {
      this.muteBtn.textContent = muted ? 'Muted' : 'Audio';
    }
  }

  private ensureStaticMiniMap(state: RenderContextState): void {
    if (this.cachedTrackId === state.track.def.id && this.trackStaticCanvas) return;
    this.cachedTrackId = state.track.def.id;

    const w = 320;
    const h = 200;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d')!;
    const pad = 14;
    const scaleX = (w - pad * 2) / WORLD_WIDTH;
    const scaleY = (h - pad * 2) / WORLD_HEIGHT;

    const nodes = state.track.nodes;
    const n = nodes.length;

    // Soft dark road outer glow / halo for razor-sharp readability
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 10;
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    for (let i = 0; i <= n; i += 2) {
      const nd = nodes[i % n];
      const px = pad + nd.x * scaleX;
      const py = pad + nd.y * scaleY;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Color-coded surface spline segments
    ctx.lineWidth = 5.5;
    for (let i = 0; i < n; i += 2) {
      const a = nodes[i];
      const b = nodes[(i + 2) % n];
      ctx.strokeStyle = surfaceHex(a.surface);
      ctx.beginPath();
      ctx.moveTo(pad + a.x * scaleX, pad + a.y * scaleY);
      ctx.lineTo(pad + b.x * scaleX, pad + b.y * scaleY);
      ctx.stroke();
    }

    // Start/Finish marker dot
    const sn = state.track.startNode;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pad + sn.x * scaleX, pad + sn.y * scaleY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    this.trackStaticCanvas = c;
  }

  private drawMiniMap(state: RenderContextState): void {
    if (!this.minimapCtx || !this.minimapCanvas) return;
    this.ensureStaticMiniMap(state);
    const ctx = this.minimapCtx;
    const w = this.minimapCanvas.width;
    const h = this.minimapCanvas.height;
    ctx.clearRect(0, 0, w, h);

    if (this.trackStaticCanvas) {
      ctx.drawImage(this.trackStaticCanvas, 0, 0);
    }

    const pad = 14;
    const scaleX = (w - pad * 2) / WORLD_WIDTH;
    const scaleY = (h - pad * 2) / WORLD_HEIGHT;

    // Ghost dot in Time Trial
    if (state.ghostPose) {
      const gx = pad + state.ghostPose.x * scaleX;
      const gy = pad + state.ghostPose.y * scaleY;
      ctx.fillStyle = 'rgba(103, 232, 249, 0.85)';
      ctx.beginPath();
      ctx.arc(gx, gy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw AI dots first, then human dots on top with bright rings
    for (const pass of [false, true]) {
      for (const car of state.cars) {
        if (car.isHuman !== pass) continue;
        const cx = pad + car.x * scaleX;
        const cy = pad + car.y * scaleY;
        const r = car.isHuman ? 6.5 : 4.5;

        ctx.fillStyle = car.primaryColor;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        if (car.isHuman) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }
    }
  }

  private updatePaceNote(state: RenderContextState, showPace: boolean): void {
    if (!this.pacePill || !this.paceIcon || !this.paceText) return;
    const focusIdx = state.focusCarIdx ?? 0;
    const p1 = state.cars[focusIdx] ?? state.cars[0];
    if (!showPace || !p1) {
      this.pacePill.classList.add('hidden');
      return;
    }

    const nodes = state.track.nodes;
    const n = nodes.length;
    let peakCurv = 0;
    let upcomingRamp = false;
    let upcomingBridge = false;

    for (let s = 14; s <= 44; s++) {
      const nd = nodes[(p1.lastNodeIdx + s) % n];
      if (Math.abs(nd.curvature) > Math.abs(peakCurv)) peakCurv = nd.curvature;
      if (nd.surface === SurfaceType.Ramp) upcomingRamp = true;
      if (nd.bridge && !nodes[p1.lastNodeIdx].bridge) upcomingBridge = true;
    }

    let label = '';
    let icon = '↑';
    let sevClass = '';

    if (upcomingRamp) {
      label = 'Jump Crest';
      icon = '▲';
      sevClass = 'sev-jump';
    } else if (Math.abs(peakCurv) > 0.54) {
      label = peakCurv > 0 ? 'Hairpin Right' : 'Hairpin Left';
      icon = peakCurv > 0 ? '↱' : '↰';
      sevClass = 'sev-danger';
    } else if (Math.abs(peakCurv) > 0.34) {
      label = peakCurv > 0 ? 'Sharp Right' : 'Sharp Left';
      icon = peakCurv > 0 ? '↗' : '↖';
      sevClass = '';
    } else if (upcomingBridge) {
      label = 'Bridge Overpass';
      icon = '⇪';
      sevClass = 'sev-jump';
    }

    if (!label) {
      this.pacePill.classList.add('hidden');
      return;
    }

    this.pacePill.className = `pace-note-pill ${sevClass}`;
    this.paceIcon.textContent = icon;
    this.paceText.textContent = label;
  }

  update(state: RenderContextState, cameraMode: CameraMode, playerCount: PlayerCount): void {
    if (!this.root) return;
    const focusIdx = state.focusCarIdx ?? 0;
    const p1 = state.cars[focusIdx] ?? state.cars[0];
    if (!p1) return;

    if (this.onlineBadgeEl) {
      if (state.mode === 'online' && state.onlineRoomCode) {
        const pingTxt = state.onlinePingMs !== null && state.onlinePingMs !== undefined ? ` · ${state.onlinePingMs}ms` : '';
        this.onlineBadgeEl.textContent = `ONLINE · ${state.onlineRoomCode}${pingTxt}`;
        this.onlineBadgeEl.style.display = 'inline-flex';
      } else {
        this.onlineBadgeEl.style.display = 'none';
      }
    }

    const isTimeTrial = state.mode === 'timetrial';
    const split2P =
      cameraMode === 'chase3d' && playerCount === 2 && !isTimeTrial && state.cars.length >= 2;

    if (this.splitDivider) {
      this.splitDivider.style.display = split2P ? 'block' : 'none';
    }

    // 1. Live race ranking & timing cluster
    if (!isTimeTrial && this.posCard && this.posNum && this.posTotal) {
      const sorted = [...state.cars].sort((a, b) => {
        if (a.finished && b.finished) return a.finishOrder - b.finishOrder;
        if (a.finished) return -1;
        if (b.finished) return 1;
        return b.totalProgress - a.totalProgress;
      });
      const rank = sorted.findIndex((c) => c.id === p1.id) + 1;
      this.posNum.textContent = String(rank);
      this.posTotal.textContent = `/${state.cars.length}`;
      this.posCard.className = `hud-pos-card p${Math.min(4, Math.max(1, rank))}`;
    }

    if (this.lapEl) {
      if (isTimeTrial) {
        this.lapEl.textContent = `Time Trial · Lap ${p1.lap}`;
      } else {
        this.lapEl.textContent = `Lap ${Math.min(p1.lap, TOTAL_LAPS)}/${TOTAL_LAPS}`;
      }
    }

    if (this.timerEl) {
      const t = isTimeTrial ? Math.max(0, state.raceTime - p1.lapStartTime) : state.raceTime;
      this.timerEl.textContent = formatClock(t);
    }

    if (this.stageLabelEl) {
      this.stageLabelEl.textContent = state.track.def.name;
    }

    if (this.wrenchEl) {
      if (isTimeTrial) {
        this.wrenchEl.textContent = state.savedBestLap ? `Best ${formatClock(state.savedBestLap)}` : 'No Record';
      } else {
        this.wrenchEl.textContent = `· ${p1.wrenches}W`;
      }
    }

    // 2. Sports Broadcast Callout Banner + Co-driver pace note + Time Trial lap toast
    const banner = state.sportsBanner && state.sportsBanner.timer > 0 ? state.sportsBanner : null;
    if (
      this.sportsBannerEl &&
      this.sportsBannerIconEl &&
      this.sportsBannerEyebrowEl &&
      this.sportsBannerHeadlineEl &&
      this.sportsBannerSublineEl
    ) {
      if (banner) {
        if (this.lastBannerId !== banner.id) {
          this.lastBannerId = banner.id;
          this.sportsBannerEl.className = `sports-banner tone-${banner.tone}`;
          this.sportsBannerEl.style.borderLeftColor = banner.accentColor;
          this.sportsBannerEl.style.boxShadow = `0 12px 34px rgba(0, 0, 0, 0.55), 0 0 22px ${banner.accentColor}44`;
          this.sportsBannerIconEl.textContent = banner.icon;
          this.sportsBannerEyebrowEl.textContent = banner.eyebrow;
          this.sportsBannerEyebrowEl.style.color = banner.accentColor;
          this.sportsBannerHeadlineEl.textContent = banner.headline;
          this.sportsBannerSublineEl.textContent = banner.subline;
          this.sportsBannerSublineEl.style.display = banner.subline ? 'block' : 'none';
          // Retrigger pop animation cleanly
          void this.sportsBannerEl.offsetWidth;
          this.sportsBannerEl.classList.add('pop');
        }
        const fadeOut = Math.min(1, banner.timer / 0.32);
        this.sportsBannerEl.style.opacity = fadeOut.toFixed(2);
      } else {
        this.sportsBannerEl.className = 'sports-banner hidden';
        this.sportsBannerEl.style.opacity = '0';
        this.lastBannerId = -1;
      }
    }

    // 2b. Live Motorsport Combat & Commentary Feed (upper-right ticker!)
    if (this.broadcastFeedEl) {
      const items = state.broadcastFeed ?? [];
      const sig = items.map((it) => `${it.id}:${it.timer < 0.4 ? 'f' : 'v'}`).join('|');
      if (sig !== this.lastFeedSig) {
        this.lastFeedSig = sig;
        this.broadcastFeedEl.innerHTML = '';
        for (const it of items) {
          const row = document.createElement('div');
          row.className = `feed-pill tone-${it.tone}${it.timer < 0.4 ? ' fading' : ''}`;
          row.style.borderLeftColor = it.accentColor;
          const ic = document.createElement('span');
          ic.className = 'feed-icon';
          ic.textContent = it.icon;
          const tx = document.createElement('span');
          tx.className = 'feed-text';
          tx.textContent = it.text;
          row.appendChild(ic);
          row.appendChild(tx);
          this.broadcastFeedEl.appendChild(row);
        }
      }
    }

    this.updatePaceNote(
      state,
      cameraMode === 'chase3d' && !banner && (!state.lapToast || state.lapToast.timer <= 0),
    );

    if (this.lapToastPill) {
      if (!banner && state.lapToast && state.lapToast.timer > 0) {
        this.lapToastPill.textContent = state.lapToast.text;
        this.lapToastPill.className = `lap-toast-pill ${state.lapToast.good ? '' : 'warn'}`;
      } else {
        this.lapToastPill.classList.add('hidden');
      }
    }

    // 3. Retina Mini-Map (hidden when already zoomed out to 3D Overview)
    if (this.minimapCard) {
      if (cameraMode === 'overhead3d') {
        this.minimapCard.classList.add('hidden');
      } else {
        this.minimapCard.classList.remove('hidden');
        this.drawMiniMap(state);
      }
    }

    // 3b. Power-Up Slot (shows ONLY latest held power-up + [SPACE] prompt + active effect timer!)
    if (this.powerupCardEl && this.powerupIconEl && this.powerupNameEl && this.powerupDescEl && this.powerupKeyEl) {
      const held = p1.powerUps.held;
      if (held) {
        const def = POWERUP_DEFS[held];
        this.powerupCardEl.className = 'powerup-slot ready';
        this.powerupCardEl.style.borderColor = def.color;
        this.powerupCardEl.style.boxShadow = `0 10px 28px ${def.bgGlow}`;
        this.powerupIconEl.textContent = def.icon;
        this.powerupNameEl.textContent = def.shortName;
        this.powerupNameEl.style.color = def.color;
        this.powerupDescEl.textContent = def.desc;
        this.powerupKeyEl.style.opacity = '1';
      } else {
        this.powerupCardEl.className = 'powerup-slot empty';
        this.powerupCardEl.style.borderColor = '';
        this.powerupCardEl.style.boxShadow = '';
        this.powerupIconEl.textContent = '?';
        this.powerupNameEl.textContent = 'NO POWER-UP';
        this.powerupNameEl.style.color = '';
        this.powerupDescEl.textContent = 'Hit a Mystery Box';
        this.powerupKeyEl.style.opacity = '0.35';
      }
    }

    if (this.activeEffectPill) {
      const pu = p1.powerUps;
      let label = '';
      let color = '#22d3ee';
      if (pu.antigravTimer > 0) {
        label = `🛸 ANTI-GRAV HOVER ${pu.antigravTimer.toFixed(1)}s · STAY ON TRACK!`;
        color = '#22d3ee';
      } else if (pu.starTimer > 0) {
        label = `⭐ SUPER STAR ${pu.starTimer.toFixed(1)}s`;
        color = '#facc15';
      } else if (pu.megaBoostTimer > 0) {
        label = `🔥 HYPER JET ${pu.megaBoostTimer.toFixed(1)}s`;
        color = '#38bdf8';
      } else if (pu.shieldTimer > 0) {
        label = `🛡️ PLASMA SHIELD ${pu.shieldTimer.toFixed(1)}s`;
        color = '#67e8f9';
      } else if (pu.magnetTimer > 0) {
        label = `🧲 MAGNET PULL ${pu.magnetTimer.toFixed(1)}s`;
        color = '#c084fc';
      } else if (pu.empSlowTimer > 0) {
        label = `⚡ EMP ZAPPED ${pu.empSlowTimer.toFixed(1)}s`;
        color = '#fde047';
      } else if (pu.frozenTimer > 0) {
        label = `❄️ FROZEN TIRES ${pu.frozenTimer.toFixed(1)}s`;
        color = '#93c5fd';
      }

      if (label) {
        this.activeEffectPill.textContent = label;
        this.activeEffectPill.style.borderColor = color;
        this.activeEffectPill.style.color = color;
        this.activeEffectPill.className = 'active-effect-pill';
      } else {
        this.activeEffectPill.className = 'active-effect-pill hidden';
      }
    }

    // 4. Speedometer + Surface Pill + Drift Indicator + Turbo Boost Gauge(s)
    for (let i = 0; i < this.telemetry.length; i++) {
      const car = this.telemetry.length === 1 ? p1 : state.cars[i];
      const t = this.telemetry[i];
      if (!car) continue;

      const spdKmh = Math.round(Math.hypot(car.vx, car.vy) * 1.18);
      t.speedVal.textContent = String(spdKmh);

      const surf = SURFACES[car.currentSurface];
      t.surfPill.textContent = surf.name;
      t.surfPill.className = `surface-pill ${surf.pillClass}`;

      const noRearGrip = !car.suspension.rearGrounded && car.crashTimer <= 0 && car.respawnTimer <= 0;
      const drifting = !noRearGrip && car.driftIntensity > 0.24 && spdKmh > 42;
      if (noRearGrip) {
        t.driftBadge.textContent = car.z > 0.6 ? 'Airborne' : 'No Grip';
        t.driftBadge.className = 'drift-badge active nogrip';
      } else if (drifting) {
        t.driftBadge.textContent = '2WD Drift';
        t.driftBadge.className = 'drift-badge active';
      } else {
        t.driftBadge.className = 'drift-badge';
      }

      const pct = Math.max(0, Math.min(100, car.turboEnergy));
      const ready = pct >= 50 || car.boosting;
      t.turboFill.style.width = `${pct.toFixed(1)}%`;
      t.turboFill.className = `turbo-fill ${car.boosting ? 'firing' : ready ? '' : 'low'}`;
      t.card.classList.toggle('boosting', car.boosting);

      if (car.boosting) {
        t.turboStatus.textContent = 'Boosting';
        t.turboStatus.className = 'turbo-status firing';
      } else if (pct >= 50) {
        t.turboStatus.textContent = 'Ready';
        t.turboStatus.className = 'turbo-status ready';
      } else {
        t.turboStatus.textContent = `${Math.floor(pct)}%`;
        t.turboStatus.className = 'turbo-status';
      }

      // Live GTA-style directional car integrity silhouette (flashes bright mint when Wrench repairs!)
      const d = car.damage;
      const hpPct = Math.round(Math.max(0, Math.min(100, d.health)));
      const flashRepair = d.repairFlashTimer > 0;
      t.card.classList.toggle('repaired', flashRepair);
      t.dmgFront.setAttribute('fill', flashRepair ? '#5ef2b6' : zoneColor(d.front, d.frontBumper === 'detached' && d.hood === 'detached'));
      t.dmgRear.setAttribute('fill', flashRepair ? '#5ef2b6' : zoneColor(d.rear, d.rearBumper === 'detached' && d.spoiler === 'detached'));
      t.dmgLeft.setAttribute('fill', flashRepair ? '#5ef2b6' : zoneColor(d.left, d.leftDoor === 'detached'));
      t.dmgRight.setAttribute('fill', flashRepair ? '#5ef2b6' : zoneColor(d.right, d.rightDoor === 'detached'));
      const coreCol = flashRepair ? '#5ef2b6' : hpPct < 28 ? '#ff3b30' : hpPct < 60 ? '#ffb800' : '#2ee59d';
      t.dmgCore.setAttribute('fill', coreCol);
      t.dmgHpText.textContent = flashRepair ? 'FIXED' : `${hpPct}%`;
      t.dmgHpText.style.color = coreCol;
    }
  }
}
