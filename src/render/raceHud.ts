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
  private ctfBoardEl: HTMLElement | null = null;
  private lastCtfBoardSig = '';
  private dragPanelEl: HTMLElement | null = null;
  private dragCards: Array<{
    card: HTMLElement;
    prompt: HTMLElement;
    gear: HTMLElement;
    rpmVal: HTMLElement;
    speedVal: HTMLElement;
    fill: HTMLElement;
    needle: HTMLElement;
    zone: HTMLElement;
    rating: HTMLElement;
  }> = [];
  private dragProgBarEl: HTMLElement | null = null;
  private dragTreeEl: HTMLElement | null = null;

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
            <div class="ctf-score-strip hidden" id="hud-ctf-board"></div>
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

        <div class="drag-hud-wrap hidden" id="hud-drag-panel">
          <div class="drag-tree-bar hidden" id="hud-drag-tree"></div>
          <div class="drag-progress-strip" id="hud-drag-prog"></div>
          <div class="drag-tach-row">
            ${Array.from({ length: count }, (_, idx) => {
              const pLabel = count === 2 ? `P${idx + 1} · ` : '';
              const keyLbl = idx === 0 ? 'SPACE' : 'ENTER';
              return `
                <div class="drag-tach-card" id="drag-tach-${idx}">
                  <div class="drag-tach-header">
                    <span class="drag-prompt" id="drag-prompt-${idx}">${pLabel}HOLD [W] IN GREEN ZONE</span>
                    <span class="drag-rating hidden" id="drag-rating-${idx}"></span>
                  </div>
                  <div class="drag-tach-body">
                    <div class="drag-gear-box" id="drag-gear-${idx}">N</div>
                    <div class="drag-meter-col">
                      <div class="drag-meter-track">
                        <div class="drag-sweet-zone" id="drag-zone-${idx}"></div>
                        <div class="drag-redline-zone"></div>
                        <div class="drag-rpm-fill" id="drag-fill-${idx}"></div>
                        <div class="drag-rpm-needle" id="drag-needle-${idx}"></div>
                      </div>
                      <div class="drag-meter-meta">
                        <span class="drag-rpm-val" id="drag-rpm-${idx}">1,100 RPM</span>
                        <span class="drag-key-hint">SHIFT: <kbd>${keyLbl}</kbd></span>
                        <span class="drag-spd-val" id="drag-spd-${idx}">0 km/h</span>
                      </div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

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
                <div class="powerup-desc" id="hud-pu-desc">Drive over a Power-Up Pad</div>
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
    this.ctfBoardEl = container.querySelector('#hud-ctf-board');
    this.lastCtfBoardSig = '';
    this.dragPanelEl = container.querySelector('#hud-drag-panel');
    this.dragProgBarEl = container.querySelector('#hud-drag-prog');
    this.dragTreeEl = container.querySelector('#hud-drag-tree');
    this.dragCards = [];
    for (let i = 0; i < count; i++) {
      const card = container.querySelector(`#drag-tach-${i}`) as HTMLElement | null;
      const prompt = container.querySelector(`#drag-prompt-${i}`) as HTMLElement | null;
      const gear = container.querySelector(`#drag-gear-${i}`) as HTMLElement | null;
      const rpmVal = container.querySelector(`#drag-rpm-${i}`) as HTMLElement | null;
      const speedVal = container.querySelector(`#drag-spd-${i}`) as HTMLElement | null;
      const fill = container.querySelector(`#drag-fill-${i}`) as HTMLElement | null;
      const needle = container.querySelector(`#drag-needle-${i}`) as HTMLElement | null;
      const zone = container.querySelector(`#drag-zone-${i}`) as HTMLElement | null;
      const rating = container.querySelector(`#drag-rating-${i}`) as HTMLElement | null;
      if (card && prompt && gear && rpmVal && speedVal && fill && needle && zone && rating) {
        this.dragCards.push({ card, prompt, gear, rpmVal, speedVal, fill, needle, zone, rating });
      }
    }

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

  isMounted(): boolean {
    return this.root !== null;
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
    this.dragPanelEl = null;
    this.dragCards = [];
    this.dragProgBarEl = null;
    this.dragTreeEl = null;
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

    if (state.track.isArena) {
      // Crisp Retina CTF Arena Mini-Map: draw scaled groundCanvas + obstacle outlines!
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 16);
      ctx.clip();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(state.track.groundCanvas, pad, pad, w - pad * 2, h - pad * 2);
      ctx.globalAlpha = 1;
      ctx.restore();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 16);
      ctx.stroke();

      if (state.track.arenaObstacles) {
        for (const obs of state.track.arenaObstacles) {
          const ox = pad + obs.x * scaleX;
          const oy = pad + obs.y * scaleY;
          ctx.fillStyle = obs.kind === 'bumper' ? '#facc15' : 'rgba(226, 232, 240, 0.88)';
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.lineWidth = 1.5;
          if (obs.kind === 'barrier') {
            const hw = (obs.halfW ?? obs.radius) * scaleX;
            const hh = (obs.halfH ?? 12) * scaleY;
            ctx.save();
            ctx.translate(ox, oy);
            ctx.rotate(obs.angle ?? 0);
            ctx.fillRect(-hw, -hh, hw * 2, hh * 2);
            ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
            ctx.restore();
          } else {
            ctx.beginPath();
            ctx.arc(ox, oy, Math.max(3, obs.radius * scaleX), 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      }
      this.trackStaticCanvas = c;
      return;
    }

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

    // Active Capture the Flag beacon pulse on Mini-Map!
    if (state.ctfFlag && state.ctfFlag.active) {
      const fx = pad + state.ctfFlag.x * scaleX;
      const fy = pad + state.ctfFlag.y * scaleY;
      const pulseR = 8 + Math.sin(state.time * 8.5) * 3.5;
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(fx, fy, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ff3b30';
      ctx.beginPath();
      ctx.arc(fx, fy, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Active Party Mode overlays on Mini-Map (Derby Ring, KOTH Dome, Soccer Ball, Bomb Tag!)
    const ps = state.partyState;
    if (ps) {
      if (ps.kind === 'derby') {
        ctx.strokeStyle = 'rgba(255, 87, 34, 0.9)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(pad + WORLD_WIDTH * 0.5 * scaleX, pad + WORLD_HEIGHT * 0.5 * scaleY, ps.derbyRingRadius * scaleX, ps.derbyRingRadius * scaleY, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (ps.kind === 'koth') {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.strokeStyle = ps.kothContested ? '#facc15' : '#38bdf8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(pad + ps.kothX * scaleX, pad + ps.kothY * scaleY, ps.kothRadius * scaleX, ps.kothRadius * scaleY, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (ps.kind === 'soccer' && ps.soccerBall) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pad + ps.soccerBall.x * scaleX, pad + ps.soccerBall.y * scaleY, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (ps.kind === 'bomb_tag' && ps.bombCarrierId >= 0) {
        const bc = state.cars[ps.bombCarrierId];
        if (bc && !bc.eliminated) {
          ctx.strokeStyle = '#ff3b30';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(pad + bc.x * scaleX, pad + bc.y * scaleY, 10 + Math.sin(state.time * 14) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }

    // Draw AI dots first, then human dots on top with bright rings
    for (const pass of [false, true]) {
      for (const car of state.cars) {
        if (car.eliminated || car.isHuman !== pass) continue;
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

    // Temporary Wipeout Action Drone banner across ALL games while Rescue Helicopter recovers your car!
    if (p1.crashTimer > 0 || p1.respawnTimer > 0.34) {
      this.pacePill.className = 'pace-note-pill sev-ctf';
      this.paceIcon.textContent = '🛸';
      this.paceText.textContent = 'ACTION DRONE · RESCUE INCOMING';
      return;
    }

    // In Capture the Flag mode, show a crisp live Flag Compass directional pill!
    if (state.ctfFlag && state.ctfFlag.active) {
      const dx = state.ctfFlag.x - p1.x;
      const dy = state.ctfFlag.y - p1.y;
      const dist = Math.hypot(dx, dy);
      const targetAng = Math.atan2(dy, dx);
      let rel = targetAng - p1.angle;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      const arrows = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
      const octant = ((Math.round(rel / (Math.PI / 4)) % 8) + 8) % 8;
      const meters = Math.max(1, Math.round(dist * 0.42));
      this.pacePill.className = `pace-note-pill ${dist < 110 ? 'sev-jump' : 'sev-ctf'}`;
      this.paceIcon.textContent = arrows[octant];
      this.paceText.textContent =
        state.ctfFlag.suddenDeath ? `SUDDEN DEATH FLAG · ${meters}m` : `FLAG · ${meters}m`;
      return;
    }

    // Party Mode Dynamic Compass / Drift Combo Pill!
    const ps = state.partyState;
    if (ps) {
      const arrows = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
      const dirTo = (tx: number, ty: number) => {
        const dx = tx - p1.x;
        const dy = ty - p1.y;
        const dist = Math.hypot(dx, dy);
        let rel = Math.atan2(dy, dx) - p1.angle;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        const oct = ((Math.round(rel / (Math.PI / 4)) % 8) + 8) % 8;
        return { arrow: arrows[oct], meters: Math.max(1, Math.round(dist * 0.42)), dist };
      };

      if (ps.kind === 'drift_king') {
        if (p1.driftBank > 15) {
          this.pacePill.className = 'pace-note-pill sev-ctf';
          this.paceIcon.textContent = '🔥';
          this.paceText.textContent = `${p1.driftCombo.toFixed(1)}x COMBO · +${Math.round(p1.driftBank * p1.driftCombo).toLocaleString()}`;
          return;
        }
      } else if (ps.kind === 'koth') {
        const info = dirTo(ps.kothX, ps.kothY);
        this.pacePill.className = `pace-note-pill ${info.dist <= ps.kothRadius ? 'sev-jump' : 'sev-ctf'}`;
        this.paceIcon.textContent = info.dist <= ps.kothRadius ? '👑' : info.arrow;
        this.paceText.textContent =
          info.dist <= ps.kothRadius
            ? ps.kothContested
              ? 'CONTESTED — RAM THEM OUT!'
              : 'HOLDING THE HILL! +10/s'
            : `HILL ZONE · ${info.meters}m`;
        return;
      } else if (ps.kind === 'soccer' && ps.soccerBall) {
        const info = dirTo(ps.soccerBall.x, ps.soccerBall.y);
        this.pacePill.className = 'pace-note-pill sev-ctf';
        this.paceIcon.textContent = info.arrow;
        this.paceText.textContent = `⚽ BALL · ${info.meters}m`;
        return;
      } else if (ps.kind === 'bomb_tag') {
        if (p1.eliminated) {
          this.pacePill.className = 'pace-note-pill sev-danger';
          this.paceIcon.textContent = '💥';
          this.paceText.textContent = 'ELIMINATED · WATCHING SURVIVORS';
          return;
        }
        const iHaveBomb = ps.bombCarrierId === p1.id;
        this.pacePill.className = `pace-note-pill ${iHaveBomb ? 'sev-danger' : 'sev-ctf'}`;
        this.paceIcon.textContent = '💣';
        this.paceText.textContent = iHaveBomb
          ? `YOU HAVE THE BOMB! RAM A RIVAL! (${ps.bombTimer.toFixed(1)}s)`
          : `AVOID BOMB CARRIER · ${ps.bombTimer.toFixed(1)}s`;
        return;
      } else if (ps.kind === 'derby') {
        const distC = Math.hypot(p1.x - WORLD_WIDTH * 0.5, p1.y - WORLD_HEIGHT * 0.5);
        if (p1.eliminated) {
          this.pacePill.className = 'pace-note-pill sev-danger';
          this.paceIcon.textContent = '💥';
          this.paceText.textContent = 'WRECKED OUT · WATCHING FINALE';
          return;
        }
        if (distC > ps.derbyRingRadius * 0.88) {
          const info = dirTo(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5);
          this.pacePill.className = 'pace-note-pill sev-danger';
          this.paceIcon.textContent = info.arrow;
          this.paceText.textContent = '⚠️ STORM RING! GET TO CENTER!';
          return;
        }
      } else if (ps.kind === 'infection') {
        this.pacePill.className = `pace-note-pill ${p1.infected ? 'sev-jump' : 'sev-ctf'}`;
        this.paceIcon.textContent = p1.infected ? '🦠' : '🛡️';
        this.paceText.textContent = p1.infected
          ? 'YOU ARE INFECTED — RAM SURVIVORS!'
          : `SURVIVOR — EVADE THE INFECTED!`;
        return;
      } else if (ps.kind === 'knockout') {
        const alive = state.cars.filter((c) => !c.eliminated).sort((a, b) => a.totalProgress - b.totalProgress);
        const inDanger = !p1.eliminated && alive.length > 1 && alive[0]?.id === p1.id;
        if (inDanger) {
          this.pacePill.className = 'pace-note-pill sev-danger';
          this.paceIcon.textContent = '⚡';
          this.paceText.textContent = `LAST PLACE! KO IN ${ps.knockoutTimer.toFixed(1)}s!`;
          return;
        }
      }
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

    const isCtf = Boolean(state.ctfFlag);
    const ps = state.partyState;
    const isParty = Boolean(ps);

    // 1. Live race ranking & timing cluster
    if (!isTimeTrial && this.posCard && this.posNum && this.posTotal) {
      const sorted = [...state.cars].sort((a, b) => {
        if (isCtf) {
          if (b.flagScore !== a.flagScore) return b.flagScore - a.flagScore;
          return a.id - b.id;
        }
        if (ps) {
          if (a.eliminated !== b.eliminated) return a.eliminated ? 1 : -1;
          if (ps.kind === 'derby' && b.lives !== a.lives) return b.lives - a.lives;
          if (ps.kind === 'koth' || ps.kind === 'drift_king' || ps.kind === 'infection') {
            return b.modeScore - a.modeScore || a.id - b.id;
          }
          if (ps.kind === 'soccer') {
            return ps.soccerScore[b.team] - ps.soccerScore[a.team];
          }
        }
        if (a.finished && b.finished) return a.finishOrder - b.finishOrder;
        if (a.finished) return -1;
        if (b.finished) return 1;
        return b.totalProgress - a.totalProgress;
      });
      if (ps?.kind === 'drag_race' && ps.dragSoloGhost) {
        this.posNum.textContent = '👻';
        this.posTotal.textContent = 'PB';
        this.posCard.className = 'hud-pos-card p1';
      } else {
        const rank = sorted.findIndex((c) => c.id === p1.id) + 1;
        this.posNum.textContent = String(rank);
        this.posTotal.textContent = `/${state.cars.length}`;
        this.posCard.className = `hud-pos-card p${Math.min(4, Math.max(1, rank))}`;
      }
    }

    if (this.lapEl) {
      if (isCtf && state.ctfFlag) {
        this.lapEl.textContent = state.ctfFlag.suddenDeath
          ? '⚡ SUDDEN DEATH'
          : `🚩 ${p1.flagScore} / ${state.ctfFlag.targetScore}`;
      } else if (ps) {
        if (ps.kind === 'bomb_tag') {
          this.lapEl.textContent = `💣 BOMB ${ps.bombTimer.toFixed(1)}s`;
        } else if (ps.kind === 'derby') {
          this.lapEl.textContent = `💥 ${'❤️'.repeat(Math.max(0, p1.lives)) || 'OUT'}`;
        } else if (ps.kind === 'knockout') {
          const aliveCount = state.cars.filter((c) => !c.eliminated).length;
          this.lapEl.textContent = `⚡ KO · ${aliveCount} LEFT`;
        } else if (ps.kind === 'koth') {
          this.lapEl.textContent = `👑 ${Math.floor(p1.modeScore)} / ${ps.kothTargetScore}`;
        } else if (ps.kind === 'drift_king') {
          this.lapEl.textContent = `🔥 ${p1.modeScore.toLocaleString()} PTS`;
        } else if (ps.kind === 'infection') {
          const survCount = state.cars.filter((c) => !c.infected).length;
          this.lapEl.textContent = p1.infected ? `🦠 INFECTED (${survCount} LEFT)` : `🛡️ SURVIVOR (${survCount} LEFT)`;
        } else if (ps.kind === 'soccer') {
          this.lapEl.textContent = `⚽ RED ${ps.soccerScore[0]} — ${ps.soccerScore[1]} BLUE`;
        } else if (ps.kind === 'drag_race') {
          const dc = ps.dragCars?.[p1.id];
          if (ps.dragSoloGhost) {
            this.lapEl.textContent = ps.dragStaging ? '👻 SOLO GHOST · STAGE' : `👻 SOLO GHOST · GEAR ${dc?.gear ?? 1}/6`;
          } else {
            this.lapEl.textContent = ps.dragStaging ? '🚦 STAGE · REV IN GREEN' : `🚦 GEAR ${dc?.gear ?? 1} / 6`;
          }
        } else {
          this.lapEl.textContent = `Lap ${p1.lap}`;
        }
      } else if (isTimeTrial) {
        this.lapEl.textContent = `Time Trial · Lap ${p1.lap}`;
      } else {
        this.lapEl.textContent = `Lap ${Math.min(p1.lap, TOTAL_LAPS)}/${TOTAL_LAPS}`;
      }
    }

    if (this.timerEl) {
      if (isCtf && state.ctfFlag) {
        this.timerEl.textContent = state.ctfFlag.suddenDeath
          ? 'NEXT FLAG!'
          : formatClock(state.ctfFlag.timeRemaining);
        this.timerEl.style.color =
          state.ctfFlag.suddenDeath || state.ctfFlag.timeRemaining < 20 ? '#ff5252' : '';
      } else if (ps) {
        if (ps.kind === 'bomb_tag') {
          this.timerEl.textContent = `${ps.bombTimer.toFixed(1)}s`;
          this.timerEl.style.color = ps.bombTimer < 5 ? '#ff5252' : '#facc15';
        } else if (ps.kind === 'knockout') {
          this.timerEl.textContent = `${ps.knockoutTimer.toFixed(1)}s`;
          this.timerEl.style.color = ps.knockoutTimer < 6 ? '#ff5252' : '#facc15';
        } else if (ps.kind === 'drag_race') {
          this.timerEl.textContent = ps.dragStaging ? 'STAGE' : `${state.raceTime.toFixed(2)}s`;
          this.timerEl.style.color = ps.dragStaging ? '#facc15' : '#2ee59d';
        } else {
          this.timerEl.textContent = ps.suddenDeath ? 'GOLDEN GOAL!' : formatClock(ps.timeRemaining);
          this.timerEl.style.color = ps.suddenDeath || ps.timeRemaining < 20 ? '#ff5252' : '';
        }
      } else {
        const t = isTimeTrial ? Math.max(0, state.raceTime - p1.lapStartTime) : state.raceTime;
        this.timerEl.textContent = formatClock(t);
        this.timerEl.style.color = '';
      }
    }

    // Live 4-driver Scoreboard Strip (CTF + ALL Party Modes!)
    if (this.ctfBoardEl) {
      if (isCtf && state.ctfFlag) {
        const ranked = [...state.cars].sort((a, b) => b.flagScore - a.flagScore || a.id - b.id);
        const topScore = ranked[0]?.flagScore ?? 0;
        const sig = ranked.map((c) => `${c.id}:${c.flagScore}`).join('|') + `:${topScore}`;
        if (sig !== this.lastCtfBoardSig) {
          this.lastCtfBoardSig = sig;
          this.ctfBoardEl.className = 'ctf-score-strip';
          this.ctfBoardEl.innerHTML = ranked
            .map((c) => {
              const isLead = c.flagScore === topScore && topScore > 0;
              const shortTag = c.isHuman ? (c.playerSlot === 0 ? 'P1' : c.playerSlot === 1 ? 'P2' : c.name.slice(0, 6)) : c.name.slice(0, 6);
              return `<span class="ctf-score-chip${isLead ? ' leading' : ''}"><span class="ctf-dot" style="background:${c.primaryColor}"></span><span class="ctf-name">${shortTag}</span><strong class="ctf-val">${c.flagScore}</strong></span>`;
            })
            .join('');
        }
      } else if (ps && ps.kind !== 'drone_hunt') {
        const chipVal = (c: (typeof state.cars)[number]): string => {
          if (ps.kind === 'bomb_tag') return c.eliminated ? '💀' : c.id === ps.bombCarrierId ? '💣' : 'OK';
          if (ps.kind === 'derby') return c.eliminated ? '💀' : `❤️${c.lives}`;
          if (ps.kind === 'knockout') return c.eliminated ? '💀' : `L${c.lap}`;
          if (ps.kind === 'koth') return `${Math.floor(c.modeScore)}`;
          if (ps.kind === 'drift_king') return `${Math.floor(c.modeScore / 100) / 10}k`;
          if (ps.kind === 'infection') return c.infected ? '🦠' : '🛡️';
          if (ps.kind === 'soccer') return c.team === 0 ? 'RED' : 'BLU';
          return '';
        };
        const sig = `${ps.kind}:` + state.cars.map((c) => `${c.id}:${chipVal(c)}`).join('|');
        if (sig !== this.lastCtfBoardSig) {
          this.lastCtfBoardSig = sig;
          this.ctfBoardEl.className = 'ctf-score-strip';
          this.ctfBoardEl.innerHTML = state.cars
            .map((c) => {
              const shortTag = c.isHuman ? (c.playerSlot === 0 ? 'P1' : c.playerSlot === 1 ? 'P2' : c.name.slice(0, 5)) : c.name.slice(0, 5);
              const val = chipVal(c);
              const hl =
                (ps.kind === 'bomb_tag' && c.id === ps.bombCarrierId) ||
                (ps.kind === 'infection' && c.infected) ||
                (ps.kind === 'koth' && c.id === ps.kothOwnerId);
              return `<span class="ctf-score-chip${hl ? ' leading' : ''}" style="${c.eliminated ? 'opacity:0.4;' : ''}"><span class="ctf-dot" style="background:${c.primaryColor}"></span><span class="ctf-name">${shortTag}</span><strong class="ctf-val">${val}</strong></span>`;
            })
            .join('');
        }
      } else if (this.lastCtfBoardSig !== 'off') {
        this.lastCtfBoardSig = 'off';
        this.ctfBoardEl.className = 'ctf-score-strip hidden';
        this.ctfBoardEl.innerHTML = '';
      }
    }

    if (this.stageLabelEl) {
      this.stageLabelEl.textContent = state.track.def.name;
    }

    if (this.wrenchEl) {
      if (isTimeTrial) {
        this.wrenchEl.textContent = state.savedBestLap ? `Best ${formatClock(state.savedBestLap)}` : 'No Record';
      } else if (ps?.kind === 'drag_race') {
        this.wrenchEl.textContent = state.savedBestLap ? `· PB ${state.savedBestLap.toFixed(2)}s` : '· Set PB!';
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
      (isCtf || isParty || cameraMode === 'chase3d') && !banner && (!state.lapToast || state.lapToast.timer <= 0),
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

    // 3b. Power-Up Slot (hidden cleanly in Pure Rally & Time Trial!)
    const showItemsHud = state.powerUpBoxes.length > 0 || Boolean(p1.powerUps.held);
    if (this.powerupCardEl?.parentElement) {
      this.powerupCardEl.parentElement.style.display = showItemsHud ? '' : 'none';
    }
    if (showItemsHud && this.powerupCardEl && this.powerupIconEl && this.powerupNameEl && this.powerupDescEl && this.powerupKeyEl) {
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
        this.powerupDescEl.textContent = 'Collect a Power-Up Pad';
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

    // 3c. Dedicated Drag Racing Contest Tachometer + NHRA Christmas Tree + 1/4-Mile Strip Progress!
    const isDrag = Boolean(ps && ps.kind === 'drag_race' && ps.dragCars);
    if (this.dragPanelEl) {
      if (isDrag && ps?.dragCars) {
        this.dragPanelEl.classList.remove('hidden');
        if (this.powerupCardEl?.parentElement) {
          this.powerupCardEl.parentElement.style.display = 'none';
        }

        // Christmas Tree countdown lights during staging!
        if (this.dragTreeEl) {
          if (state.countdownValue !== null && state.countdownValue > 0) {
            this.dragTreeEl.classList.remove('hidden');
            const v = state.countdownValue;
            this.dragTreeEl.innerHTML = `
              <span class="tree-lamp amber ${v <= 3 ? 'on' : ''}"></span>
              <span class="tree-lamp amber ${v <= 2 ? 'on' : ''}"></span>
              <span class="tree-lamp amber ${v <= 1 ? 'on' : ''}"></span>
              <span class="tree-lamp green"></span>
              <span class="tree-label">STAGING · HOLD RPM IN GREEN!</span>
            `;
          } else if (state.raceTime < 0.85 && !ps.dragStaging) {
            this.dragTreeEl.classList.remove('hidden');
            this.dragTreeEl.innerHTML = `
              <span class="tree-lamp amber on"></span>
              <span class="tree-lamp amber on"></span>
              <span class="tree-lamp amber on"></span>
              <span class="tree-lamp green on"></span>
              <span class="tree-label go">GO!!</span>
            `;
          } else {
            this.dragTreeEl.classList.add('hidden');
          }
        }

        // 1/4-Mile Strip Progress Bar (all cars + cyan Ghost dot in Solo Ghost mode!)
        if (this.dragProgBarEl) {
          const dots = state.cars
            .map((c) => {
              const pct = Math.max(0, Math.min(100, c.totalProgress * 100));
              return `<span class="drag-prog-car" style="left:${pct.toFixed(1)}%; background:${c.primaryColor};" title="${c.name}"></span>`;
            })
            .join('');
          let ghostDot = '';
          if (state.ghostPose) {
            const stripLen = Math.max(100, ps.dragFinishX - ps.dragStartX);
            const gPct = Math.max(0, Math.min(100, ((state.ghostPose.x - ps.dragStartX) / stripLen) * 100));
            ghostDot = `<span class="drag-prog-car ghost" style="left:${gPct.toFixed(1)}%;" title="Saved Personal Best Ghost"></span>`;
          }
          this.dragProgBarEl.innerHTML = `<span class="drag-prog-lbl">START</span><div class="drag-prog-track">${ghostDot}${dots}</div><span class="drag-prog-lbl">402m 🏁</span>`;
        }

        // Live Tachometer Card(s) for P1 (& P2 in 2P Split-Screen!)
        for (let i = 0; i < this.dragCards.length; i++) {
          const ui = this.dragCards[i];
          const car = this.dragCards.length === 1 ? p1 : state.cars[i];
          const dc = car ? ps.dragCars[car.id] : undefined;
          if (!car || !dc) continue;

          const pPrefix = this.dragCards.length === 2 ? `P${i + 1} · ` : '';
          const gasKey = this.dragCards.length === 2 ? (i === 0 ? 'W' : '↑') : 'W / ↑';
          const keyLbl = i === 0 ? 'SPACE' : 'ENTER';
          const rpmPct = Math.max(0, Math.min(100, (dc.rpm / dc.maxRpm) * 100));
          const zoneMin = ps.dragStaging ? dc.launchMinRpm : dc.shiftMinRpm;
          const zoneMax = ps.dragStaging ? dc.launchMaxRpm : dc.shiftMaxRpm;
          const zLeft = (zoneMin / dc.maxRpm) * 100;
          const zWidth = ((zoneMax - zoneMin) / dc.maxRpm) * 100;
          const inZone = dc.rpm >= zoneMin && dc.rpm <= zoneMax && (ps.dragStaging || dc.gear < 6);
          const atRed = dc.rpm >= dc.maxRpm - 180;

          ui.gear.textContent = dc.gear === 0 ? 'N' : String(dc.gear);
          ui.gear.className = `drag-gear-box${inZone ? ' in-zone' : atRed ? ' redline' : ''}`;
          ui.rpmVal.textContent = `${Math.round(dc.rpm).toLocaleString()} RPM`;
          ui.speedVal.textContent = `${Math.round(Math.hypot(car.vx, car.vy) * 1.95)} km/h`;
          ui.zone.style.left = `${zLeft.toFixed(1)}%`;
          ui.zone.style.width = `${zWidth.toFixed(1)}%`;
          ui.zone.style.display = !ps.dragStaging && dc.gear >= 6 ? 'none' : 'block';
          ui.fill.style.width = `${rpmPct.toFixed(1)}%`;
          ui.fill.className = `drag-rpm-fill${inZone ? ' sweet' : atRed ? ' redline' : ''}`;
          ui.needle.style.left = `${rpmPct.toFixed(1)}%`;
          ui.card.classList.toggle('in-sweet', inZone);
          ui.card.classList.toggle('at-redline', atRed && !ps.dragStaging && dc.gear < 6);

          if (car.finished && dc.etTime !== null) {
            ui.prompt.textContent = `${pPrefix}🏁 FINISHED · ${dc.etTime.toFixed(2)}s (${dc.trapSpeedKmh} km/h)`;
          } else if (ps.dragStaging) {
            ui.prompt.textContent = inZone
              ? `${pPrefix}✅ PERFECT LAUNCH ZONE — HOLD IT!`
              : dc.rpm > zoneMax
                ? `${pPrefix}⚠️ TOO HIGH — EASE OFF [${gasKey}]!`
                : `${pPrefix}HOLD [${gasKey}] INTO GREEN LAUNCH ZONE`;
          } else if (dc.gear >= 6) {
            ui.prompt.textContent = `${pPrefix}🔥 TOP GEAR (6) — FULL THROTTLE TO 402m!`;
          } else if (inZone) {
            ui.prompt.textContent = `${pPrefix}⚡ SHIFT NOW! PRESS [${keyLbl}]!`;
          } else if (atRed) {
            ui.prompt.textContent = `${pPrefix}🔴 REDLINE! PRESS [${keyLbl}] NOW!`;
          } else {
            ui.prompt.textContent = `${pPrefix}REV UP — SHIFT IN GREEN WITH [${keyLbl}]`;
          }

          if (dc.lastShiftTimer > 0 && dc.lastShiftText) {
            ui.rating.textContent = dc.lastShiftText;
            ui.rating.style.color = dc.lastShiftColor;
            ui.rating.className = 'drag-rating';
          } else {
            ui.rating.className = 'drag-rating hidden';
          }
        }
      } else {
        this.dragPanelEl.classList.add('hidden');
        if (this.powerupCardEl?.parentElement) {
          this.powerupCardEl.parentElement.style.display = '';
        }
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
