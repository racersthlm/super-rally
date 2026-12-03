import { ProjectedNameplate, SpectatorDroneTelemetry } from '../render3d/renderer3d';
import { TOTAL_LAPS } from '../types';
import { RenderContextState } from './renderer';

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const t = Math.floor((sec * 10) % 10);
  return `${m}:${s.toString().padStart(2, '0')}.${t}`;
}

export interface SpectatorHUDCallbacks {
  onPrevStage: () => void;
  onNextStage: () => void;
  onToggleAutoPilot: () => void;
  onTogglePointerLock: () => void;
  onSelectTrackCar: (carId: number) => void;
  onDroneStrike?: (strikeIdx: 0 | 1 | 2 | 3) => void;
  onToggleRtx: () => void;
  onToggleMute: () => void;
  onRestartRace: () => void;
  onMenu: () => void;
}

/**
 * Lightweight, zero-DOM-thrash FPV Cinema Drone Broadcast HUD for Spectator Mode.
 * Displays live P1-P4 race tower, sports commentary banners, combat feed, 3D car nameplates,
 * and FPV altitude/speed/heading/perimeter telemetry without blocking mouse-drag flying.
 */
export class SpectatorHUD {
  private root: HTMLElement | null = null;
  private nameplateEls: HTMLElement[] = [];
  private stageLabelEl: HTMLElement | null = null;
  private timerEl: HTMLElement | null = null;
  private leaderboardEl: HTMLElement | null = null;
  private lastLeaderboardSig = '';

  private sportsBannerEl: HTMLElement | null = null;
  private sportsBannerIconEl: HTMLElement | null = null;
  private sportsBannerEyebrowEl: HTMLElement | null = null;
  private sportsBannerHeadlineEl: HTMLElement | null = null;
  private sportsBannerSublineEl: HTMLElement | null = null;
  private lastBannerId = -1;

  private broadcastFeedEl: HTMLElement | null = null;
  private lastFeedSig = '';

  private autoBtn: HTMLElement | null = null;
  private lockBtn: HTMLElement | null = null;
  private rtxBtn: HTMLElement | null = null;
  private muteBtn: HTMLElement | null = null;
  private onlinePillEl: HTMLElement | null = null;
  private isOnline = false;

  private altValEl: HTMLElement | null = null;
  private spdValEl: HTMLElement | null = null;
  private hdgValEl: HTMLElement | null = null;
  private modePillEl: HTMLElement | null = null;
  private perimeterPillEl: HTMLElement | null = null;
  private reticleEl: HTMLElement | null = null;
  private finishPillEl: HTMLElement | null = null;
  private strikeBtns: HTMLElement[] = [];
  private isDroneHunt = false;

  private onSelectTrackCar: ((carId: number) => void) | null = null;

  mount(
    container: HTMLElement,
    stageIndex: number,
    stageName: string,
    autoPilot: boolean,
    pointerLocked: boolean,
    muted: boolean,
    callbacks: SpectatorHUDCallbacks,
    isOnline = false,
    rtxEnabled = false,
    isDroneHunt = false,
    customBadge?: string,
  ): void {
    this.onSelectTrackCar = callbacks.onSelectTrackCar;
    this.isOnline = isOnline;
    this.isDroneHunt = isDroneHunt;

    const badgeText = customBadge ?? (isDroneHunt ? '🛸 DRONE BOSS' : isOnline ? 'LIVE SPEC' : 'DRONE CAM');
    const offlineControls =
      isOnline || Boolean(customBadge)
        ? `<span class="online-hud-pill" id="spec-online-pill" style="display:none;"></span>`
        : `
            <button class="mini-btn" id="spec-prev-stage" title="Previous Stage">&#8592;</button>
            <button class="mini-btn" id="spec-next-stage" title="Next Stage">&#8594;</button>
          `;
    const restartBtn = isOnline
      ? ''
      : `<button class="mini-btn" id="spec-restart-btn" title="Restart Race (R)">Restart</button>`;
    const exitLabel = isOnline ? 'Lobby' : 'Menu';

    container.innerHTML = `
      <div class="spectator-hud" id="spec-hud-root">
        <div class="hud-nameplates" id="spec-nameplates">
          <div class="car-nameplate" id="spec-np-0" style="display:none;"></div>
          <div class="car-nameplate" id="spec-np-1" style="display:none;"></div>
          <div class="car-nameplate" id="spec-np-2" style="display:none;"></div>
          <div class="car-nameplate" id="spec-np-3" style="display:none;"></div>
        </div>

        <div class="spec-reticle" id="spec-reticle"></div>

        <div class="spec-top-left">
          <div class="spec-stage-card">
            <div class="spec-stage-top">
              <span class="spec-live-badge"><span class="pulse-dot"></span>${badgeText}</span>
              <span class="spec-stage-name" id="spec-stage-label">${String(stageIndex + 1).padStart(2, '0')} ${stageName}</span>
              <span class="spec-timer" id="spec-timer">0:00.0</span>
            </div>
            <div class="spec-tower" id="spec-leaderboard"></div>
          </div>
        </div>

        <div class="hud-actions spec-actions">
          ${offlineControls}
          <button class="mini-btn ${autoPilot ? 'spec-active-btn' : ''}" id="spec-auto-btn" title="Toggle Auto-Drone / Manual Pilot (P)">
            ${autoPilot ? 'Auto-Drone' : 'Manual Pilot'}
          </button>
          <button class="mini-btn ${pointerLocked ? 'spec-active-btn' : ''}" id="spec-lock-btn" title="Toggle Mouse Free-Look">
            ${pointerLocked ? 'Look Locked' : 'Free Look'}
          </button>
          ${restartBtn}
          <button class="mini-btn ${rtxEnabled ? 'rtx-active' : ''}" id="spec-rtx-btn" title="Toggle Insane GPU Ray-Tracing Graphics (G)">
            ${rtxEnabled ? 'RTX ON' : 'RTX'}
          </button>
          <button class="mini-btn" id="spec-mute-btn" title="Toggle Audio (M)">${muted ? 'Muted' : 'Audio'}</button>
          <button class="mini-btn drone-back" id="spec-menu-btn" title="${isOnline ? 'Return to Online Lobby (Esc)' : 'Main Menu (Esc)'}">${exitLabel}</button>
        </div>

        <div class="hud-center-col">
          <div class="sports-banner hidden" id="spec-sports-banner">
            <div class="sports-banner-icon" id="spec-sb-icon">🎯</div>
            <div class="sports-banner-body">
              <div class="sports-banner-eyebrow" id="spec-sb-eyebrow">RACE COMMENTARY</div>
              <div class="sports-banner-headline" id="spec-sb-headline"></div>
              <div class="sports-banner-subline" id="spec-sb-subline"></div>
            </div>
          </div>
          <div class="spec-finish-pill hidden" id="spec-finish-pill"></div>
        </div>

        <div class="broadcast-feed" id="spec-broadcast-feed"></div>

        <div class="spec-bottom-dock">
          ${
            isDroneHunt
              ? `
                <div class="drone-strike-bar" id="drone-strike-bar">
                  <button class="drone-strike-btn ready" id="ds-btn-0" data-strike="0"><kbd>Q</kbd> 💣 Mine <span class="ds-cd" id="ds-cd-0">READY</span></button>
                  <button class="drone-strike-btn ready" id="ds-btn-1" data-strike="1"><kbd>E</kbd> 🛢️ Oil <span class="ds-cd" id="ds-cd-1">READY</span></button>
                  <button class="drone-strike-btn ready" id="ds-btn-2" data-strike="2"><kbd>R</kbd> ❄️ Cryo <span class="ds-cd" id="ds-cd-2">READY</span></button>
                  <button class="drone-strike-btn ready" id="ds-btn-3" data-strike="3"><kbd>F</kbd> ⚡ EMP <span class="ds-cd" id="ds-cd-3">READY</span></button>
                </div>
              `
              : ''
          }
          <div class="spec-perimeter-pill hidden" id="spec-perimeter-pill">ARENA PERIMETER REACHED</div>
          <div class="spec-telemetry-bar">
            <span class="spec-tel-chip"><strong>ALT</strong> <span id="spec-alt">0m</span></span>
            <span class="spec-tel-chip"><strong>SPD</strong> <span id="spec-spd">0</span> km/h</span>
            <span class="spec-tel-chip"><strong>HDG</strong> <span id="spec-hdg">000°</span></span>
            <span class="spec-mode-pill" id="spec-mode-pill">MANUAL PILOT</span>
          </div>
          <div class="spec-controls-hint">
            <span><kbd>WASD</kbd> Fly</span>
            <span><kbd>Space</kbd>/<kbd>C</kbd> Altitude</span>
            <span><kbd>Drag</kbd> Look</span>
            <span><kbd>Shift</kbd> Fast</span>
            <span><kbd>1</kbd>-<kbd>4</kbd> Track Car</span>
            <span><kbd>F</kbd> Free Cam</span>
            <span><kbd>P</kbd> Auto-Pilot</span>
          </div>
        </div>
      </div>
    `;

    this.root = container.querySelector('#spec-hud-root');
    this.nameplateEls = [0, 1, 2, 3]
      .map((i) => container.querySelector(`#spec-np-${i}`) as HTMLElement | null)
      .filter((el): el is HTMLElement => el !== null);
    this.stageLabelEl = container.querySelector('#spec-stage-label');
    this.timerEl = container.querySelector('#spec-timer');
    this.leaderboardEl = container.querySelector('#spec-leaderboard');
    this.lastLeaderboardSig = '';

    this.sportsBannerEl = container.querySelector('#spec-sports-banner');
    this.sportsBannerIconEl = container.querySelector('#spec-sb-icon');
    this.sportsBannerEyebrowEl = container.querySelector('#spec-sb-eyebrow');
    this.sportsBannerHeadlineEl = container.querySelector('#spec-sb-headline');
    this.sportsBannerSublineEl = container.querySelector('#spec-sb-subline');
    this.lastBannerId = -1;

    this.broadcastFeedEl = container.querySelector('#spec-broadcast-feed');
    this.lastFeedSig = '';

    this.autoBtn = container.querySelector('#spec-auto-btn');
    this.lockBtn = container.querySelector('#spec-lock-btn');
    this.rtxBtn = container.querySelector('#spec-rtx-btn');
    this.muteBtn = container.querySelector('#spec-mute-btn');
    this.onlinePillEl = container.querySelector('#spec-online-pill');

    this.altValEl = container.querySelector('#spec-alt');
    this.spdValEl = container.querySelector('#spec-spd');
    this.hdgValEl = container.querySelector('#spec-hdg');
    this.modePillEl = container.querySelector('#spec-mode-pill');
    this.perimeterPillEl = container.querySelector('#spec-perimeter-pill');
    this.reticleEl = container.querySelector('#spec-reticle');
    this.finishPillEl = container.querySelector('#spec-finish-pill');
    this.strikeBtns = [0, 1, 2, 3]
      .map((i) => container.querySelector(`#ds-btn-${i}`) as HTMLElement | null)
      .filter((el): el is HTMLElement => el !== null);

    if (callbacks.onDroneStrike) {
      const fire = callbacks.onDroneStrike;
      this.strikeBtns.forEach((btn, idx) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          fire(idx as 0 | 1 | 2 | 3);
        });
      });
    }

    const bindStop = (sel: string, fn: () => void): void => {
      container.querySelector(sel)?.addEventListener('click', (e) => {
        e.stopPropagation();
        fn();
      });
    };
    bindStop('#spec-prev-stage', callbacks.onPrevStage);
    bindStop('#spec-next-stage', callbacks.onNextStage);
    bindStop('#spec-auto-btn', callbacks.onToggleAutoPilot);
    bindStop('#spec-lock-btn', callbacks.onTogglePointerLock);
    bindStop('#spec-restart-btn', callbacks.onRestartRace);
    bindStop('#spec-rtx-btn', callbacks.onToggleRtx);
    bindStop('#spec-mute-btn', callbacks.onToggleMute);
    bindStop('#spec-menu-btn', callbacks.onMenu);
  }

  unmount(): void {
    this.root = null;
    this.nameplateEls = [];
    this.leaderboardEl = null;
    this.sportsBannerEl = null;
    this.broadcastFeedEl = null;
    this.onSelectTrackCar = null;
  }

  syncButtons(autoPilot: boolean, pointerLocked: boolean, muted: boolean, rtxEnabled?: boolean): void {
    if (this.autoBtn) {
      this.autoBtn.textContent = autoPilot ? 'Auto-Drone' : 'Manual Pilot';
      this.autoBtn.classList.toggle('spec-active-btn', autoPilot);
    }
    if (this.lockBtn) {
      this.lockBtn.textContent = pointerLocked ? 'Look Locked' : 'Free Look';
      this.lockBtn.classList.toggle('spec-active-btn', pointerLocked);
    }
    if (this.rtxBtn && rtxEnabled !== undefined) {
      this.rtxBtn.textContent = rtxEnabled ? 'RTX ON' : 'RTX';
      this.rtxBtn.classList.toggle('rtx-active', rtxEnabled);
    }
    if (this.muteBtn) {
      this.muteBtn.textContent = muted ? 'Muted' : 'Audio';
    }
  }

  updateNameplates(plates: ProjectedNameplate[]): void {
    if (this.nameplateEls.length === 0) return;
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

  update(state: RenderContextState, tel: SpectatorDroneTelemetry): void {
    if (!this.root) return;

    if (this.onlinePillEl) {
      if (this.isOnline && state.onlineRoomCode) {
        const pingTxt =
          state.onlinePingMs !== null && state.onlinePingMs !== undefined ? ` · ${state.onlinePingMs}ms` : '';
        this.onlinePillEl.textContent = `SPECTATING · ${state.onlineRoomCode}${pingTxt}`;
        this.onlinePillEl.style.display = 'inline-flex';
      } else {
        this.onlinePillEl.style.display = 'none';
      }
    }

    if (this.stageLabelEl) {
      this.stageLabelEl.textContent = `${String(state.stageIndex + 1).padStart(2, '0')} ${state.track.def.name}`;
    }
    if (this.timerEl) {
      if (state.ctfFlag) {
        this.timerEl.textContent = state.ctfFlag.suddenDeath ? 'SUDDEN DEATH' : formatClock(state.ctfFlag.timeRemaining);
      } else if (state.partyState) {
        const ps = state.partyState;
        this.timerEl.textContent =
          ps.kind === 'bomb_tag'
            ? `💣 ${ps.bombTimer.toFixed(1)}s`
            : ps.kind === 'knockout'
              ? `⚡ ${ps.knockoutTimer.toFixed(1)}s`
              : ps.suddenDeath
                ? 'GOLDEN GOAL'
                : formatClock(ps.timeRemaining);
      } else {
        this.timerEl.textContent = formatClock(state.raceTime);
      }
    }

    // 1. Live clickable P1-P4 Race / Mode Tower
    if (this.leaderboardEl) {
      const ps = state.partyState;
      const sorted = [...state.cars].sort((a, b) => {
        if (state.ctfFlag) return b.flagScore - a.flagScore || a.id - b.id;
        if (ps) {
          if (a.eliminated !== b.eliminated) return a.eliminated ? 1 : -1;
          if (ps.kind === 'derby' && b.lives !== a.lives) return b.lives - a.lives;
          if (ps.kind === 'koth' || ps.kind === 'drift_king' || ps.kind === 'infection') {
            return b.modeScore - a.modeScore || a.id - b.id;
          }
        }
        if (a.finished && b.finished) return a.finishOrder - b.finishOrder;
        if (a.finished) return -1;
        if (b.finished) return 1;
        return b.totalProgress - a.totalProgress;
      });
      const statFor = (c: (typeof state.cars)[number]): string => {
        if (c.eliminated) return '💀 OUT';
        if (state.ctfFlag) return `🚩${c.flagScore}`;
        if (ps) {
          if (ps.kind === 'bomb_tag') return c.id === ps.bombCarrierId ? '💣' : 'OK';
          if (ps.kind === 'derby' || ps.kind === 'drone_hunt') return `❤️${c.lives}`;
          if (ps.kind === 'koth') return `👑${Math.floor(c.modeScore)}`;
          if (ps.kind === 'drift_king') return `${Math.floor(c.modeScore / 100) / 10}k`;
          if (ps.kind === 'infection') return c.infected ? '🦠' : '🛡️';
          if (ps.kind === 'soccer') return c.team === 0 ? 'RED' : 'BLU';
        }
        return c.finished ? 'FIN' : `L${Math.min(c.lap, TOTAL_LAPS)}/${TOTAL_LAPS}`;
      };
      const sig = sorted
        .map((c) => `${c.id}:${statFor(c)}:${tel.trackCarId === c.id ? 1 : 0}`)
        .join('|');
      if (sig !== this.lastLeaderboardSig) {
        this.lastLeaderboardSig = sig;
        this.leaderboardEl.innerHTML = '';
        sorted.forEach((car, idx) => {
          const row = document.createElement('button');
          row.className = `spec-tower-row${tel.trackCarId === car.id ? ' tracked' : ''}`;
          if (car.eliminated) row.style.opacity = '0.45';
          row.title = car.eliminated ? `${car.name} (Eliminated)` : `Click to track ${car.name}`;
          row.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!car.eliminated) this.onSelectTrackCar?.(car.id);
          });

          const pos = document.createElement('span');
          pos.className = `spec-pos p${idx + 1}`;
          pos.textContent = `P${idx + 1}`;

          const dot = document.createElement('span');
          dot.className = 'spec-car-swatch';
          dot.style.background = car.primaryColor;

          const name = document.createElement('span');
          name.className = 'spec-car-name';
          name.textContent = car.name;

          const lap = document.createElement('span');
          lap.className = 'spec-car-lap';
          lap.textContent = statFor(car);

          row.append(pos, dot, name, lap);
          this.leaderboardEl!.appendChild(row);
        });
      }

      // Non-blocking finish celebration pill if winner has crossed!
      if (this.finishPillEl) {
        const winner = sorted[0];
        if (winner && winner.finished) {
          this.finishPillEl.textContent = this.isOnline
            ? `🏁 ${winner.name} WON THE RACE! · Waiting for remaining drivers…`
            : `🏁 ${winner.name} WON THE HEAT! · Press R for New Heat or → for Next Stage`;
          this.finishPillEl.classList.remove('hidden');
        } else {
          this.finishPillEl.classList.add('hidden');
        }
      }
    }

    // 2. Sports Broadcast Callout Banner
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

    // 3. Live Broadcast Combat Feed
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
          row.append(ic, tx);
          this.broadcastFeedEl.appendChild(row);
        }
      }
    }

    // 4. FPV Telemetry Readout
    if (this.altValEl) this.altValEl.textContent = `${tel.altitudeM}m`;
    if (this.spdValEl) this.spdValEl.textContent = String(tel.speedKmh);
    if (this.hdgValEl) this.hdgValEl.textContent = `${String(tel.yawDeg).padStart(3, '0')}°`;

    if (this.modePillEl) {
      const tracked = tel.trackCarId >= 0 ? state.cars[tel.trackCarId] : undefined;
      if (tel.autoPilot) {
        this.modePillEl.textContent = tracked ? `AUTO · ${tracked.name}` : 'AUTO-DRONE';
        this.modePillEl.className = 'spec-mode-pill auto';
      } else if (tracked) {
        this.modePillEl.textContent = `LOCKED · ${tracked.name}`;
        this.modePillEl.className = 'spec-mode-pill locked';
      } else {
        this.modePillEl.textContent = 'MANUAL PILOT';
        this.modePillEl.className = 'spec-mode-pill manual';
      }
    }

    if (this.perimeterPillEl) {
      this.perimeterPillEl.classList.toggle('hidden', !tel.atPerimeter);
    }
    if (this.reticleEl) {
      this.reticleEl.classList.toggle('perimeter', tel.atPerimeter);
      this.reticleEl.classList.toggle('hidden', tel.autoPilot);
    }

    // 5. Armed Drone Boss Strike Hotbar Cooldowns
    if (this.isDroneHunt && state.partyState && state.partyState.kind === 'drone_hunt') {
      const cds = state.partyState.droneCooldowns;
      for (let i = 0; i < this.strikeBtns.length; i++) {
        const btn = this.strikeBtns[i];
        const cdEl = btn.querySelector('.ds-cd');
        const rem = cds[i] ?? 0;
        const ready = rem <= 0.05;
        btn.classList.toggle('ready', ready);
        btn.classList.toggle('cooling', !ready);
        if (cdEl) {
          cdEl.textContent = ready ? 'READY' : `${rem.toFixed(1)}s`;
        }
      }
    }
  }
}
