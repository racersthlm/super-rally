import { LIVERIES } from './art/spriteAtlas';
import { SoundEngine } from './audio/soundEngine';
import {
  AnnouncerCue,
  CarColorKey,
  LIVERY_COLOR_KEYS,
  LIVERY_COLOR_LABELS,
} from './audio/voices';
import { getCarClassSpec, getGridTeamColors, TEAM_COLOR_HEX, TEAM_COLOR_LABEL } from './config/carClasses';
import { POWERUP_DEFS } from './config/powerups';
import { SURFACES } from './config/surfaces';
import { computeAIInput } from './engine/ai';
import { ParticleSystem } from './engine/particles';
import {
  createEmptyEvents,
  PhysicsEvents,
  repairCarFull,
  resolveCarCollisions,
  stepCarPhysics,
  updateCarDebris,
  updateTornado,
  updateTrackProps,
  updateWrenches,
} from './engine/physics';
import {
  activateCarPowerUp,
  randomizePowerUpBoxesForNewLap,
  spawnPowerUpBoxesForTrack,
  updatePowerUpBoxes,
  updatePowerUpHazards,
} from './engine/powerups';
import { InputManager } from './input/inputManager';
import { RemoteCarInterpolator } from './net/interpolator';
import {
  generateRoomCode,
  MAX_ONLINE_PLAYERS,
  P2PMultiplayerClient,
  sanitizeRoomCode,
} from './net/p2pClient';
import { CarTelemetryPacket, NetControlMessage, RaceSlotAssignment } from './net/protocol';
import { RaceHUD } from './render/raceHud';
import { GameRenderer, RenderContextState } from './render/renderer';
import { SpectatorHUD } from './render/spectatorHud';
import { RALLY_CAR_CATALOG } from './render3d/carModelLoader';
import { Renderer3D, SpectatorDroneInput } from './render3d/renderer3d';
import { bakeTrack } from './tracks/trackBaker';
import { TRACKS } from './tracks/trackDefinitions';
import {
  BakedTrack,
  BroadcastFeedItem,
  CameraMode,
  CarDebrisPiece,
  CarState,
  CarUpgrades,
  createFreshDamage,
  createFreshPowerUps,
  createFreshSuspension,
  CtfFlagState,
  FIXED_DT,
  GameMode,
  GamePhase,
  GhostSample,
  OnlineMatchMode,
  PartyModeState,
  PlayerCount,
  PowerUpBox,
  SportsCalloutBanner,
  SurfaceType,
  TornadoHazard,
  TOTAL_LAPS,
  TrackPropState,
  WorldPowerUpHazard,
  WrenchPickup,
} from './types';

const BEST_LAPS_KEY = 'super_rally_sprint_best_laps_v1';
const DRAG_GHOST_KEY = 'super_rally_sprint_drag_ghost_v1';
const DRIVER_NAME_KEY = 'super_rally_sprint_driver_name_v1';
const RTX_MODE_KEY = 'super_rally_sprint_rtx_v1';

interface DragGhostRecord {
  et: number;
  trapSpeedKmh: number;
  launchRating: string;
  perfectShifts: number;
  samples: number[];
}
const STAGE_POINTS = [10, 6, 4, 2];
const STAGE_BONUS_WRENCHES = [3, 2, 1, 1];
const UPGRADE_COST = 2;
const MAX_UPGRADE_LVL = 5;

type UpgradeKey = keyof CarUpgrades;
type TitleGameMode = Exclude<GameMode, 'online' | 'spectator'>;

interface TitleModeOption {
  id: TitleGameMode;
  icon: string;
  name: string;
  shortName: string;
  desc: string;
  mapKind: 'stage' | 'arena' | 'soccer' | 'drag';
  category: 'rally' | 'arcade';
}

const SVG_TROPHY = `<svg class="ui-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`;
const SVG_FLAG = `<svg class="ui-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`;
const SVG_TIMER = `<svg class="ui-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/></svg>`;
const SVG_VOL_ON = `<svg class="ui-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const SVG_VOL_OFF = `<svg class="ui-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`;

const TITLE_MODES: TitleModeOption[] = [
  {
    id: 'championship',
    icon: SVG_TROPHY,
    name: 'Championship',
    shortName: 'Championship',
    desc: '16-stage world tour · Earn wrenches & buy Service Park upgrades',
    mapKind: 'stage',
    category: 'rally',
  },
  {
    id: 'single',
    icon: SVG_FLAG,
    name: 'Single Stage',
    shortName: 'Single Race',
    desc: '4-lap rally race with power-ups & directional damage',
    mapKind: 'stage',
    category: 'rally',
  },
  {
    id: 'timetrial',
    icon: SVG_TIMER,
    name: 'Time Trial',
    shortName: 'Time Trial',
    desc: 'Solo hot-lapping · Chase your best-lap ghost car',
    mapKind: 'stage',
    category: 'rally',
  },
];

const UPGRADE_META: Array<{ key: UpgradeKey; label: string; desc: string }> = [
  { key: 'tires', label: 'TIRES & GRIP', desc: 'Sharper turn-in & tighter drifts on gravel, wet & snow' },
  { key: 'suspension', label: 'MUD SUSPENSION', desc: 'Cuts bogging in deep mud pits & river crossings' },
  { key: 'turbo', label: 'TURBO ACCEL', desc: 'Explosive hairpin exits & quicker crash recovery' },
  { key: 'topSpeed', label: 'TOP SPEED', desc: 'Higher straightaway velocity on tarmac & gravel' },
];

type StageMedal = 'gold' | 'silver' | 'bronze' | null;

function computeStageMedal(bestSec: number | null | undefined, parLapSec: number): StageMedal {
  if (bestSec === null || bestSec === undefined || !Number.isFinite(bestSec)) return null;
  if (bestSec <= parLapSec) return 'gold';
  if (bestSec <= parLapSec * 1.1) return 'silver';
  if (bestSec <= parLapSec * 1.24) return 'bronze';
  return null;
}

function padStage(num: number): string {
  return String(num).padStart(2, '0');
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTime(sec: number | null): string {
  if (sec === null || !Number.isFinite(sec)) return '--:--.-';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const t = Math.floor((sec * 10) % 10);
  return `${m}:${s.toString().padStart(2, '0')}.${t}`;
}

export class RallyGame {
  private readonly glCanvas: HTMLCanvasElement;
  private readonly renderer: GameRenderer;
  private readonly renderer3d: Renderer3D;
  private readonly raceHud: RaceHUD;
  private readonly spectatorHud: SpectatorHUD;
  private readonly particles: ParticleSystem;
  private readonly sound: SoundEngine;
  private readonly input: InputManager;
  private readonly overlay: HTMLElement;
  private readonly net: P2PMultiplayerClient;
  private readonly interpolator = new RemoteCarInterpolator();

  private driverName = 'Driver';
  private onlineLocalSlot = 0;
  private onlineIsSpectator = false;
  private pendingSpectateJoin = false;
  private onlineRaceId = 0;
  private lastNetSendMs = 0;
  private readonly lastBumpSendMs = new Map<string, number>();
  private lobbyIsPublic = true;
  private lobbyJoinCode = '';
  private copyLinkLabel = 'Copy Invite Link';
  private lobbyNotice = '';
  private onlineFinishWait = 0;

  private readonly trackCache = new Map<string, BakedTrack>();
  private readonly ghostCache = new Map<string, { lapTime: number; samples: GhostSample[] }>();
  private bestLaps: Record<string, number> = {};

  private currentLapGhost: GhostSample[] = [];
  private lastLapDelta: number | null = null;
  private dragSoloGhost = false;
  private dragGhostRecord: DragGhostRecord | null = null;
  private prevDragBestBeforeRun: DragGhostRecord | null = null;
  private lapToast: { text: string; good: boolean; timer: number } | null = null;
  private sportsBanner: SportsCalloutBanner | null = null;
  private broadcastFeed: BroadcastFeedItem[] = [];
  private nextBroadcastId = 1;
  private currentLeaderId = -1;
  private lastLeadChangeAt = -10;
  private raceFastestLap: number | null = null;

  private phase: GamePhase = 'title';
  private droneShowcase = false;
  private wipedOutDrone = false;
  private spectatorAutoPilot = false;
  private spectatorTrackCarId = -1;
  private spectatorDragging = false;
  private spectatorLastX = 0;
  private spectatorLastY = 0;
  private spectatorYawDelta = 0;
  private spectatorPitchDelta = 0;
  private spectatorWheelAscend = 0;
  private mode: GameMode = 'championship';
  private cameraMode: CameraMode = 'chase3d';
  private rtxEnabled = false;
  private playerCount: PlayerCount = 1;
  private selectedStageIdx = 0;
  private selectedCtfArenaIdx = 0;
  private selectedRallyCarIdx = 0;
  private itemsEnabled = false; // Default: Pure Rally (Arcade Items opt-in!)
  private selectedTitleMode: TitleGameMode = 'championship';
  private onlineGameMode: OnlineMatchMode = 'race';
  private ctfFlag: CtfFlagState | null = null;
  private ctfMatchOver = false;
  private partyState: PartyModeState | null = null;
  private currentStageIdx = 0;
  private shopPlayerSlot: 0 | 1 = 0;

  private track!: BakedTrack;
  private cars: CarState[] = [];
  private wrenches: WrenchPickup[] = [];
  private powerUpBoxes: PowerUpBox[] = [];
  private powerUpHazards: WorldPowerUpHazard[] = [];
  private prevPowerUpBtn: [boolean, boolean] = [false, false];
  private props: TrackPropState[] = [];
  private debris: CarDebrisPiece[] = [];
  private tornado: TornadoHazard = { active: false, x: 0, y: 0, vx: 0, vy: 0, phase: 0, nodeIdx: 0 };

  private simTime = 0;
  private raceTime = 0;
  private phaseTimer = 0;
  private lastCountdownShown = -1;
  private shakeAmount = 0;
  private finishCounter = 0;
  private postFinishTimer = 0;

  private rafId = 0;
  private lastFrameMs = 0;
  private accumulator = 0;

  constructor(glCanvas: HTMLCanvasElement, canvas: HTMLCanvasElement, overlay: HTMLElement) {
    this.glCanvas = glCanvas;
    this.overlay = overlay;
    this.renderer = new GameRenderer(canvas);
    this.renderer3d = new Renderer3D(glCanvas);
    try {
      const savedCar = Number(localStorage.getItem('srs_rally_car_idx'));
      if (Number.isInteger(savedCar) && savedCar >= 0 && savedCar < RALLY_CAR_CATALOG.length) {
        this.selectedRallyCarIdx = savedCar;
      }
      const savedItems = localStorage.getItem('srs_items_enabled');
      if (savedItems === '1') this.itemsEnabled = true;
    } catch {
      // Ignore storage errors in private browsing
    }
    this.renderer3d.setSelectedRallyCar(this.selectedRallyCarIdx);
    this.raceHud = new RaceHUD();
    this.spectatorHud = new SpectatorHUD();
    this.particles = new ParticleSystem();
    this.sound = new SoundEngine();
    const initSpec = getCarClassSpec(this.selectedRallyCarIdx);
    this.sound.setEngineVoice(initSpec.audioPitch, initSpec.turboFlutter);
    this.input = new InputManager((code) => this.handleGlobalKey(code));

    // Spectator Drone mouse drag, double-click Free-Look pointer lock, and scroll altitude!
    window.addEventListener('pointerdown', (e: PointerEvent) => {
      if (!this.isSpectatingRace() || e.button !== 0) return;
      const tgt = e.target as HTMLElement | null;
      if (tgt?.closest('button, .spec-stage-card, .hud-actions')) return;
      this.spectatorDragging = true;
      this.spectatorLastX = e.clientX;
      this.spectatorLastY = e.clientY;
    });
    window.addEventListener('pointermove', (e: PointerEvent) => {
      if (!this.isSpectatingRace()) return;
      if (document.pointerLockElement === this.glCanvas) {
        this.spectatorYawDelta += e.movementX * 0.0024;
        this.spectatorPitchDelta -= e.movementY * 0.0024;
        if (Math.abs(e.movementX) + Math.abs(e.movementY) > 4) {
          this.spectatorTrackCarId = -1;
          this.spectatorAutoPilot = false;
        }
        return;
      }
      if (!this.spectatorDragging) return;
      const dx = e.clientX - this.spectatorLastX;
      const dy = e.clientY - this.spectatorLastY;
      this.spectatorLastX = e.clientX;
      this.spectatorLastY = e.clientY;
      this.spectatorYawDelta += dx * 0.0034;
      this.spectatorPitchDelta -= dy * 0.0034;
      if (Math.abs(dx) + Math.abs(dy) > 3) {
        this.spectatorTrackCarId = -1;
        this.spectatorAutoPilot = false;
      }
    });
    window.addEventListener('pointerup', () => {
      this.spectatorDragging = false;
    });
    window.addEventListener('blur', () => {
      this.spectatorDragging = false;
    });
    document.addEventListener('pointerlockchange', () => {
      if (this.isSpectatingRace()) {
        this.spectatorHud.syncButtons(
          this.spectatorAutoPilot,
          document.pointerLockElement === this.glCanvas,
          this.sound.muted,
        );
      }
    });
    this.glCanvas.addEventListener('dblclick', () => {
      if (!this.isSpectatingRace()) return;
      this.toggleSpectatorPointerLock();
    });

    // Smooth mouse-wheel 3D zoom-out <-> zoom-in (or Spectator Drone altitude control!)
    window.addEventListener(
      'wheel',
      (e: WheelEvent) => {
        if (this.isSpectatingRace()) {
          e.preventDefault();
          this.spectatorWheelAscend = Math.max(-1.6, Math.min(1.6, this.spectatorWheelAscend - Math.sign(e.deltaY) * 0.85));
          return;
        }
        if (this.cameraMode === 'retro2d') return;
        if (this.phase !== 'racing' && this.phase !== 'countdown' && this.phase !== 'stage_intro') return;
        e.preventDefault();
        const step = Math.sign(e.deltaY) * 0.16;
        const nextZoom = this.renderer3d.adjustZoom(step);
        const nextMode: CameraMode = nextZoom >= 0.55 ? 'overhead3d' : 'chase3d';
        if (nextMode !== this.cameraMode) {
          this.cameraMode = nextMode;
          if (this.phase === 'racing') {
            this.raceHud.syncButtons(this.cameraMode, this.sound.muted);
          } else {
            this.renderOverlay();
          }
        }
      },
      { passive: false },
    );

    this.loadBestLaps();
    this.loadDragGhost();
    this.loadDriverName();
    this.loadRtxPref();
    this.net = new P2PMultiplayerClient({
      onLobbyChange: () => {
        if (this.phase === 'online_lobby') {
          const settings = this.net.getSettings();
          if (this.net.status === 'connected' && settings.stageIdx !== this.selectedStageIdx) {
            this.selectedStageIdx = settings.stageIdx;
            this.setupStage(this.selectedStageIdx, true);
          }
          // If a friend clicked "Spectate" on an already-running online race, launch right into the live Drone!
          if (
            this.net.status === 'connected' &&
            this.pendingSpectateJoin &&
            settings.inRace &&
            settings.activeSlots &&
            settings.activeSlots.length > 0
          ) {
            this.pendingSpectateJoin = false;
            this.launchOnlineRace(settings.raceId, settings.stageIdx, settings.activeSlots, true);
            return;
          }
          this.refreshOnlineLobbyUI();
        }
      },
      onDirectoryChange: () => {
        if (this.phase === 'online_lobby' && this.net.status !== 'connected') {
          this.refreshOpenRoomsOnly();
        }
      },
      onTelemetry: (pkt) => this.handleNetTelemetry(pkt),
      onControl: (msg, fromPeerId) => this.handleNetControl(msg, fromPeerId),
      onHostChanged: (isNowHost) => this.handleHostChanged(isNowHost),
      onPeerDisconnected: (peerId) => this.handlePeerDisconnected(peerId),
      onError: (msg) => {
        this.lobbyNotice = msg;
        if (this.phase === 'online_lobby') this.renderOverlay();
      },
    });
    this.syncCameraVisibility();

    // Unlock audio cleanly on any pointer/key interaction
    window.addEventListener('pointerdown', () => this.sound.unlock(), { passive: true });
    window.addEventListener('keydown', () => this.sound.unlock(), { passive: true });

    // Check for deep-link invite URL (?room=WRC7 or ?room=WRC7&spectate=1) -> jump straight into Online Lobby!
    const urlParams = new URLSearchParams(window.location.search);
    const roomParam = urlParams.get('room');
    const spectateParam = urlParams.get('spectate') === '1';
    const cleanInvite = roomParam ? sanitizeRoomCode(roomParam) : '';
    if (cleanInvite.length >= 3) {
      this.openOnlineLobby(cleanInvite, spectateParam);
    } else {
      // Start in live attract mode on Stage 0!
      this.enterTitle();
    }
    this.lastFrameMs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private loadDriverName(): void {
    try {
      const saved = localStorage.getItem(DRIVER_NAME_KEY);
      if (saved && saved.trim()) {
        this.driverName = saved.trim().slice(0, 14);
        return;
      }
    } catch {
      // ignore storage errors
    }
    this.driverName = `Driver-${Math.floor(100 + Math.random() * 900)}`;
  }

  private saveDriverName(name: string): void {
    const clean = name.trim().slice(0, 14) || 'Rally Driver';
    this.driverName = clean;
    try {
      localStorage.setItem(DRIVER_NAME_KEY, clean);
    } catch {
      // ignore storage errors
    }
  }

  private loadRtxPref(): void {
    try {
      const saved = localStorage.getItem(RTX_MODE_KEY);
      if (saved === '1') {
        this.rtxEnabled = true;
        this.renderer3d.setRtxMode(true);
      }
    } catch {
      // ignore storage errors
    }
  }

  private toggleRtxMode(): void {
    this.rtxEnabled = !this.rtxEnabled;
    this.renderer3d.setRtxMode(this.rtxEnabled);
    try {
      localStorage.setItem(RTX_MODE_KEY, this.rtxEnabled ? '1' : '0');
    } catch {
      // ignore storage errors
    }
    if (this.phase === 'racing') {
      if (this.isSpectatingRace()) {
        this.spectatorHud.syncButtons(
          this.spectatorAutoPilot,
          document.pointerLockElement === this.glCanvas,
          this.sound.muted,
          this.rtxEnabled,
        );
      } else {
        this.raceHud.syncButtons(this.cameraMode, this.sound.muted, this.rtxEnabled);
      }
      this.showSportsBanner(
        'GPU RENDERING PIPELINE',
        this.rtxEnabled ? 'INSANE RTX GRAPHICS ON!' : 'STANDARD GRAPHICS',
        this.rtxEnabled
          ? '4K Shadows · Live Cube Reflections · GTAO · HDR Bloom & God-Rays'
          : 'Switched back to standard high-FPS renderer',
        this.rtxEnabled ? '✨' : '⚡',
        this.rtxEnabled ? '#34d399' : '#94a3b8',
        this.rtxEnabled ? 'hit' : 'deploy',
        2.3,
      );
    } else {
      this.renderOverlay();
    }
  }

  private setUrlRoomParam(code: string | null): void {
    try {
      const url = new URL(window.location.href);
      if (code) {
        url.searchParams.set('room', code);
      } else {
        url.searchParams.delete('room');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  }

  private loadBestLaps(): void {
    try {
      const raw = localStorage.getItem(BEST_LAPS_KEY);
      if (raw) this.bestLaps = JSON.parse(raw) as Record<string, number>;
    } catch {
      this.bestLaps = {};
    }
  }

  private saveBestLap(trackId: string, lapTime: number): void {
    const prev = this.bestLaps[trackId];
    if (prev === undefined || lapTime < prev) {
      this.bestLaps[trackId] = lapTime;
      try {
        localStorage.setItem(BEST_LAPS_KEY, JSON.stringify(this.bestLaps));
      } catch {
        // ignore quota errors
      }
    }
  }

  private loadDragGhost(): void {
    try {
      const raw = localStorage.getItem(DRAG_GHOST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DragGhostRecord;
        if (parsed && Number.isFinite(parsed.et) && Array.isArray(parsed.samples) && parsed.samples.length > 10) {
          this.dragGhostRecord = parsed;
        }
      }
    } catch {
      this.dragGhostRecord = null;
    }
  }

  private getBakedTrack(stageIdx: number): BakedTrack {
    const def = TRACKS[stageIdx % TRACKS.length];
    const cached = this.trackCache.get(def.id);
    if (cached) return cached;
    const baked = bakeTrack(def);
    this.trackCache.set(def.id, baked);
    return baked;
  }

  private isItemsActive(attractMode = false): boolean {
    if (!attractMode && this.mode === 'timetrial') return false;
    if (this.mode === 'online' || this.phase === 'online_lobby') {
      return Boolean(this.net.getSettings().itemsEnabled);
    }
    return this.itemsEnabled;
  }

  private isDroneBossActive(): boolean {
    return false;
  }

  private getTitleModeMeta(mode: TitleGameMode = this.selectedTitleMode): TitleModeOption {
    return TITLE_MODES.find((m) => m.id === mode) ?? TITLE_MODES[0];
  }

  private getTitleOnlineEquivalent(mode: TitleGameMode = this.selectedTitleMode): OnlineMatchMode {
    if (mode === 'championship' || mode === 'single' || mode === 'timetrial') return 'race';
    return mode;
  }

  private getTitlePreviewLocationIdx(mode: TitleGameMode = this.selectedTitleMode): number {
    const kind = this.getTitleModeMeta(mode).mapKind;
    if (kind === 'soccer' || kind === 'drag') return 0;
    if (kind === 'arena') return this.selectedCtfArenaIdx;
    return this.selectedStageIdx;
  }

  private createFreshCars(attractMode: boolean, solo = false): CarState[] {
    const aiSkills = [0.98, 0.97, 0.93, 0.89];
    const indices = solo ? [0] : [0, 1, 2, 3];
    return indices.map((i) => {
      const liv = LIVERIES[i];
      const isHuman = !attractMode && (i === 0 || (!solo && i === 1 && this.playerCount === 2));
      const slot: 0 | 1 | null = isHuman ? (i as 0 | 1) : null;
      const clsIdx = (this.selectedRallyCarIdx + i) % RALLY_CAR_CATALOG.length;
      const gridColors = getGridTeamColors(this.selectedRallyCarIdx);
      const tCol = gridColors[i % 4];
      const tLabel = TEAM_COLOR_LABEL[tCol];
      const tHex = TEAM_COLOR_HEX[tCol];
      return {
        id: i,
        name: isHuman
          ? (i === 0 ? `P1 ${tLabel.toUpperCase()}` : `P2 ${tLabel.toUpperCase()}`)
          : `CPU ${tLabel.toUpperCase()}`,
        carClassIdx: clsIdx,
        teamColor: tCol,
        isHuman,
        playerSlot: slot,
        liveryIndex: i,
        primaryColor: tHex,
        accentColor: liv.accentHex,

        x: 0,
        y: 0,
        prevX: 0,
        prevY: 0,
        prevZ: 0,
        prevAngle: 0,
        vx: 0,
        vy: 0,
        angle: 0,
        angularVel: 0,
        layer: 0,
        z: 0,
        vz: 0,

        currentSurface: SurfaceType.Tarmac,
        effectiveLateralRetention: 0.85,
        effectiveDrag: 0.985,
        effectiveAccel: 1,
        effectiveMaxSpeed: 1,
        effectiveSteer: 1,
        handbraking: false,
        driftIntensity: 0,
        turboEnergy: 100,
        turboCooldown: 0,
        boosting: false,

        spinTimer: 0,
        rollTimer: 0,
        rollAngle: 0,
        rollVel: 0,
        pitchAngle: 0,
        pitchVel: 0,
        airborneOffTrack: false,
        crashTimer: 0,
        respawnTimer: 0,
        respawnFromX: 0,
        respawnFromY: 0,
        respawnToX: 0,
        respawnToY: 0,
        respawnAngle: 0,
        respawnLayer: 0,
        invulnTimer: 0,
        smokeTimer: 0,
        honkTimer: 0,
        honkCooldown: 0,
        honkText: '',

        lap: 1,
        finished: false,
        finishTime: 0,
        finishOrder: 0,
        lastNodeIdx: 0,
        checkpointStage: 0,
        totalProgress: 0,
        lapStartTime: 0,
        bestLapTime: null,
        lastLapTime: null,

        points: 0,
        flagScore: 0,
        wrenches: attractMode ? 0 : 2, // Start with 2 starter wrenches or earn during stage 1!
        stageWrenches: 0,
        upgrades: {
          tires: solo ? 1 : 0,
          suspension: solo ? 1 : 0,
          turbo: solo ? 1 : 0,
          topSpeed: solo ? 1 : 0,
        },
        eliminated: false,
        lives: 3,
        modeScore: 0,
        infected: false,
        team: (i % 2) as 0 | 1,
        driftBank: 0,
        driftCombo: 1,
        driftComboTimer: 0,
        damage: createFreshDamage(),
        suspension: createFreshSuspension(),
        powerUps: createFreshPowerUps(),

        aiTargetOffset: (i - 1.5) * 0.25,
        aiOffsetTimer: 1 + i * 0.4,
        aiSkill: aiSkills[i] ?? 0.92,
        aiPaceMult: aiSkills[i] ?? 0.92,
        aiStuckTimer: 0,
        aiMistakeTimer: 0,
        aiMistakeKind: 'none',
        aiMistakeDir: 1,
      };
    });
  }

  private placeCarsOnStartingGrid(track: BakedTrack): void {
    const nodes = track.nodes;
    const n = nodes.length;
    const solo = this.cars.length === 1;
    const gridOffsets = solo
      ? [{ backNodes: 4, side: 0 }]
      : [
        { backNodes: 4, side: -0.34 },
        { backNodes: 4, side: 0.34 },
        { backNodes: 9, side: -0.34 },
        { backNodes: 9, side: 0.34 },
      ];

    this.cars.forEach((car, i) => {
      if (track.isArena && track.arenaSpawns && track.arenaSpawns.length > 0) {
        const sp = track.arenaSpawns[i % track.arenaSpawns.length];
        car.x = sp.x;
        car.y = sp.y;
        car.angle = sp.angle;
        car.layer = 0;
        car.currentSurface = track.def.featuredSurfaces[0] ?? SurfaceType.Gravel;
        car.lastNodeIdx = 0;
        car.totalProgress = 0;
      } else {
        const g = gridOffsets[i];
        const idx = (n - g.backNodes) % n;
        const node = nodes[idx];
        car.x = node.x + node.nx * g.side * node.halfWidth;
        car.y = node.y + node.ny * g.side * node.halfWidth;
        car.angle = Math.atan2(node.ty, node.tx);
        car.layer = node.bridge ? 1 : 0;
        car.currentSurface = node.surface;
        car.lastNodeIdx = idx;
        car.totalProgress = -g.backNodes / n;
      }
      car.prevX = car.x;
      car.prevY = car.y;
      car.vx = 0;
      car.vy = 0;
      car.prevAngle = car.angle;
      car.angularVel = 0;
      car.z = 0;
      car.prevZ = 0;
      car.vz = 0;
      car.spinTimer = 0;
      car.rollTimer = 0;
      car.rollAngle = 0;
      car.rollVel = 0;
      car.pitchAngle = 0;
      car.pitchVel = 0;
      car.airborneOffTrack = false;
      car.crashTimer = 0;
      car.respawnTimer = 0;
      car.invulnTimer = 0;
      car.smokeTimer = 0;
      car.honkTimer = 0;
      car.honkCooldown = 0;
      car.honkText = '';
      car.turboEnergy = 100;
      car.turboCooldown = 0;
      car.boosting = false;
      car.lap = 1;
      car.flagScore = 0;
      car.eliminated = false;
      car.lives = 3;
      car.modeScore = 0;
      car.infected = false;
      car.team = (i % 2) as 0 | 1;
      car.driftBank = 0;
      car.driftCombo = 1;
      car.driftComboTimer = 0;
      car.finished = false;
      car.finishTime = 0;
      car.finishOrder = 0;
      car.checkpointStage = 0;
      car.lapStartTime = 0;
      car.bestLapTime = null;
      car.lastLapTime = null;
      car.stageWrenches = 0;
      car.aiStuckTimer = 0;
      car.aiPaceMult = car.aiSkill;
      repairCarFull(car);
      car.powerUps = createFreshPowerUps();
      car.aiMistakeTimer = 0;
      car.aiMistakeKind = 'none';
    });
  }

  private setupStage(stageIdx: number, attractMode = false, _forceMode?: OnlineMatchMode | boolean): void {
    this.currentStageIdx = stageIdx;
    this.track = this.getBakedTrack(stageIdx);
    this.ctfMatchOver = false;
    this.wipedOutDrone = false;
    this.ctfFlag = null;
    this.partyState = null;
    this.particles.reset(this.track.def.weather);
    this.raceTime = 0;
    this.finishCounter = 0;
    this.postFinishTimer = 0;
    this.shakeAmount = 0;
    this.currentLapGhost = [];
    this.lastLapDelta = null;
    this.lapToast = null;
    this.sportsBanner = null;
    this.broadcastFeed = [];
    this.currentLeaderId = -1;
    this.lastLeadChangeAt = -10;
    this.raceFastestLap = null;

    if (attractMode) {
      this.cars = this.createFreshCars(true, false);
    }

    // Gently scale AI upgrades across championship stages so later stages ramp up without feeling unfair
    if (!attractMode && this.mode === 'championship') {
      const stageLvl = Math.max(0, Math.min(3, stageIdx - 1));
      for (const car of this.cars) {
        if (!car.isHuman) {
          car.upgrades.tires = Math.min(MAX_UPGRADE_LVL, Math.floor(stageLvl * 0.7));
          car.upgrades.suspension = Math.min(MAX_UPGRADE_LVL, Math.floor(stageLvl * 0.6));
          car.upgrades.turbo = Math.min(MAX_UPGRADE_LVL, Math.floor(stageLvl * 0.65));
          car.upgrades.topSpeed = Math.min(MAX_UPGRADE_LVL, Math.floor(stageLvl * 0.6));
        }
      }
    }

    this.placeCarsOnStartingGrid(this.track);

    const isTimeTrial = !attractMode && this.mode === 'timetrial';
    const skipPickups = isTimeTrial;
    this.wrenches = skipPickups
      ? []
      : this.track.wrenchSpots.map((spot, i) => ({
        x: spot.x,
        y: spot.y,
        layer: spot.layer,
        active: true,
        respawnTimer: 0,
        spinPhase: i * 1.6,
      }));
    this.powerUpBoxes =
      skipPickups || !this.isItemsActive(attractMode) ? [] : spawnPowerUpBoxesForTrack(this.track);
    this.powerUpHazards = [];
    this.prevPowerUpBtn = [false, false];

    this.props = this.track.propSpawns.map((sp) => ({
      homeX: sp.x,
      homeY: sp.y,
      x: sp.x,
      y: sp.y,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      rot: 0,
      vRot: 0,
      layer: sp.layer,
      kind: sp.kind,
      intact: true,
      flying: false,
      respawnTimer: 0,
    }));

    this.debris = [];

    const startNodeIdx = Math.floor(this.track.nodes.length * 0.55);
    const tNode = this.track.nodes[startNodeIdx];
    this.tornado = {
      active: Boolean(this.track.def.hasTornado),
      x: tNode.x,
      y: tNode.y,
      vx: 0,
      vy: 0,
      phase: 0,
      nodeIdx: startNodeIdx,
    };

    this.renderer3d.resetCameraSnap(this.cameraMode === 'overhead3d' ? 1 : 0);
  }

  private isSpectatingRace(): boolean {
    return (
      this.phase === 'racing' &&
      (this.mode === 'spectator' ||
        this.wipedOutDrone ||
        this.isDroneBossActive() ||
        (this.mode === 'online' && this.onlineIsSpectator))
    );
  }

  private syncCameraVisibility(): void {
    const show3D =
      this.phase === 'title' ||
      this.mode === 'spectator' ||
      this.wipedOutDrone ||
      this.mode === 'drone_hunt' ||
      (this.mode === 'online' && (this.onlineIsSpectator || (this.onlineGameMode === 'drone_hunt' && this.net.isHost()))) ||
      this.cameraMode !== 'retro2d';
    this.glCanvas.style.display = show3D ? 'block' : 'none';
  }

  private cycleCameraMode(): void {
    const prev = this.cameraMode;
    const order: CameraMode[] = ['chase3d', 'overhead3d', 'retro2d'];
    const idx = order.indexOf(this.cameraMode);
    this.cameraMode = order[(idx + 1) % order.length];
    this.syncCameraVisibility();
    if (this.cameraMode === 'chase3d' || this.cameraMode === 'overhead3d') {
      const targetZoom = this.cameraMode === 'overhead3d' ? 1 : 0;
      if (prev === 'retro2d') {
        this.renderer3d.resetCameraSnap(targetZoom);
      } else {
        // Buttery smooth 3D zoom-out / zoom-in swoop between Chase & Overview!
        this.renderer3d.setZoomTarget(targetZoom, false);
      }
    }
    if (this.phase === 'racing') {
      this.raceHud.syncButtons(this.cameraMode, this.sound.muted);
    } else {
      this.renderOverlay();
    }
  }

  private toggleOverviewZoom(): void {
    if (this.cameraMode === 'retro2d') {
      this.cameraMode = 'overhead3d';
      this.syncCameraVisibility();
      this.renderer3d.resetCameraSnap(0);
      this.renderer3d.setZoomTarget(1, false);
    } else if (this.renderer3d.getZoomTarget() < 0.5) {
      this.cameraMode = 'overhead3d';
      this.renderer3d.setZoomTarget(1, false);
    } else {
      this.cameraMode = 'chase3d';
      this.renderer3d.setZoomTarget(0, false);
    }
    if (this.phase === 'racing') {
      this.raceHud.syncButtons(this.cameraMode, this.sound.muted);
    } else {
      this.renderOverlay();
    }
  }

  private cameraLabel(): string {
    if (this.cameraMode === 'chase3d') return '3D Chase';
    if (this.cameraMode === 'overhead3d') return '3D Overview';
    return '2D Retro';
  }

  private enterTitle(): void {
    if (document.pointerLockElement === this.glCanvas) {
      document.exitPointerLock?.();
    }
    this.spectatorDragging = false;
    this.spectatorHud.unmount();
    if (this.net.status !== 'idle') {
      void this.net.leaveRoom();
    }
    this.net.stopDirectory();
    this.setUrlRoomParam(null);
    this.phase = 'title';
    this.droneShowcase = false;
    this.wipedOutDrone = false;
    this.mode = 'championship';
    this.onlineLocalSlot = 0;
    this.onlineIsSpectator = false;
    this.pendingSpectateJoin = false;
    this.syncCameraVisibility();
    this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);
    this.sound.setMenuMusic(true);
    this.setupStage(this.getTitlePreviewLocationIdx(), true);
    this.renderer3d.startDroneFlyover(false);
    this.renderOverlay();
  }

  private openOnlineLobby(autoJoinCode?: string, asSpectator = false): void {
    this.sound.unlock();
    this.phase = 'online_lobby';
    this.droneShowcase = false;
    this.mode = 'online';
    this.playerCount = 1;
    this.lobbyNotice = '';
    this.copyLinkLabel = 'Copy Invite Link';
    this.syncCameraVisibility();
    this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);
    this.sound.setMenuMusic(true);
    this.setupStage(this.getTitlePreviewLocationIdx(), true);
    this.net.startDirectory();
    this.renderOverlay();

    if (autoJoinCode) {
      this.lobbyJoinCode = sanitizeRoomCode(autoJoinCode);
      void this.joinOnlineRoom(this.lobbyJoinCode, false, asSpectator);
    }
  }

  private async joinOnlineRoom(code: string, isCreate: boolean, asSpectator = false): Promise<void> {
    const cleanCode = sanitizeRoomCode(code) || generateRoomCode();
    this.lobbyNotice = '';
    this.copyLinkLabel = 'Copy Invite Link';
    this.pendingSpectateJoin = asSpectator;
    this.setUrlRoomParam(cleanCode);
    const initialMode: OnlineMatchMode = 'race';
    const initialStage = this.selectedStageIdx;
    await this.net.connectRoom(cleanCode, this.driverName, {
      isCreate,
      isPublic: isCreate ? this.lobbyIsPublic : true,
      stageIdx: initialStage,
      gameMode: initialMode,
      preferredLivery: 0,
      spectator: asSpectator,
    });
    if (this.phase === 'online_lobby') {
      this.renderOverlay();
    }
  }

  private async leaveOnlineRoom(goToTitle = false): Promise<void> {
    if (document.pointerLockElement === this.glCanvas) {
      document.exitPointerLock?.();
    }
    await this.net.leaveRoom();
    this.setUrlRoomParam(null);
    this.lobbyNotice = '';
    this.onlineLocalSlot = 0;
    this.onlineIsSpectator = false;
    this.pendingSpectateJoin = false;
    if (goToTitle) {
      this.enterTitle();
    } else {
      this.phase = 'online_lobby';
      this.net.startDirectory();
      this.setupStage(this.selectedStageIdx, true);
      this.renderOverlay();
    }
  }

  private startOnlineRaceAsHost(): void {
    if (!this.net.isHost() || this.net.status !== 'connected') return;
    const settings = this.net.getSettings();
    const nextRaceId = (settings.raceId || 0) + 1;
    const gameMode: OnlineMatchMode = settings.gameMode ?? 'race';
    const slots = this.net.buildRaceAssignments();
    this.net.updateRoomSettings({ inRace: true, raceId: nextRaceId, gameMode, activeSlots: slots });
    const msg: NetControlMessage = {
      type: 'race_start',
      raceId: nextRaceId,
      stageIdx: settings.stageIdx,
      aiFill: settings.aiFill,
      gameMode,
      itemsEnabled: Boolean(settings.itemsEnabled),
      slots,
    };
    this.net.sendControl(msg);
    this.launchOnlineRace(nextRaceId, settings.stageIdx, slots, false, gameMode);
    if (gameMode === 'ctf' && this.ctfFlag) {
      this.net.sendControl({
        type: 'ctf_flag_state',
        raceId: nextRaceId,
        flagSeq: this.ctfFlag.seq,
        x: this.ctfFlag.x,
        y: this.ctfFlag.y,
        scores: this.cars.map((c) => c.flagScore),
        timeRemaining: this.ctfFlag.timeRemaining,
        suddenDeath: this.ctfFlag.suddenDeath,
        matchOver: false,
      });
    } else if (this.partyState) {
      this.broadcastPartySync();
    }
  }

  private launchOnlineRace(
    raceId: number,
    stageIdx: number,
    slots: RaceSlotAssignment[],
    midRaceJoin = false,
    gameMode: OnlineMatchMode = 'race',
  ): void {
    this.sound.unlock();
    this.mode = 'online';
    this.onlineGameMode = gameMode;
    this.playerCount = 1;
    this.onlineRaceId = raceId;
    this.onlineFinishWait = 0;
    this.lastNetSendMs = 0;
    this.lastBumpSendMs.clear();
    this.interpolator.reset();

    const aiSkills = [0.97, 0.96, 0.93, 0.89];
    const selfId = this.net.selfPeerId;
    this.onlineLocalSlot = -1;
    this.onlineIsSpectator = false;

    this.cars = slots.map((s, idx) => {
      const liv = LIVERIES[s.livery % LIVERIES.length];
      const isSelf = !midRaceJoin && s.peerId !== null && s.peerId === selfId;
      const isRemote = s.peerId !== null && !isSelf;
      if (isSelf) {
        this.onlineLocalSlot = idx;
      }
      const rigSlot = s.livery % 4;
      const clsIdx = (this.selectedRallyCarIdx + rigSlot) % RALLY_CAR_CATALOG.length;
      const gridColors = getGridTeamColors(this.selectedRallyCarIdx);
      const tCol = gridColors[rigSlot];
      return {
        id: idx,
        name: s.name,
        carClassIdx: clsIdx,
        teamColor: tCol,
        isHuman: s.peerId !== null,
        isRemoteHuman: isRemote,
        netPeerId: s.peerId,
        playerSlot: isSelf ? 0 : null,
        liveryIndex: s.livery % LIVERIES.length,
        primaryColor: TEAM_COLOR_HEX[tCol],
        accentColor: liv.accentHex,

        x: 0,
        y: 0,
        prevX: 0,
        prevY: 0,
        prevZ: 0,
        prevAngle: 0,
        vx: 0,
        vy: 0,
        angle: 0,
        angularVel: 0,
        layer: 0,
        z: 0,
        vz: 0,

        currentSurface: SurfaceType.Tarmac,
        effectiveLateralRetention: 0.85,
        effectiveDrag: 0.985,
        effectiveAccel: 1,
        effectiveMaxSpeed: 1,
        effectiveSteer: 1,
        handbraking: false,
        driftIntensity: 0,
        turboEnergy: 100,
        turboCooldown: 0,
        boosting: false,

        spinTimer: 0,
        rollTimer: 0,
        rollAngle: 0,
        rollVel: 0,
        pitchAngle: 0,
        pitchVel: 0,
        airborneOffTrack: false,
        crashTimer: 0,
        respawnTimer: 0,
        respawnFromX: 0,
        respawnFromY: 0,
        respawnToX: 0,
        respawnToY: 0,
        respawnAngle: 0,
        respawnLayer: 0,
        invulnTimer: 0,
        smokeTimer: 0,
        honkTimer: 0,
        honkCooldown: 0,
        honkText: '',

        lap: 1,
        finished: false,
        finishTime: 0,
        finishOrder: 0,
        lastNodeIdx: 0,
        checkpointStage: 0,
        totalProgress: 0,
        lapStartTime: 0,
        bestLapTime: null,
        lastLapTime: null,

        points: 0,
        flagScore: 0,
        wrenches: 0,
        stageWrenches: 0,
        upgrades: { tires: 1, suspension: 1, turbo: 1, topSpeed: 1 },
        eliminated: false,
        lives: 3,
        modeScore: 0,
        infected: false,
        team: (idx % 2) as 0 | 1,
        driftBank: 0,
        driftCombo: 1,
        driftComboTimer: 0,
        damage: createFreshDamage(),
        suspension: createFreshSuspension(),
        powerUps: createFreshPowerUps(),

        aiTargetOffset: (idx - 1.5) * 0.24,
        aiOffsetTimer: 1 + idx * 0.4,
        aiSkill: aiSkills[idx] ?? 0.92,
        aiPaceMult: aiSkills[idx] ?? 0.92,
        aiStuckTimer: 0,
        aiMistakeTimer: 0,
        aiMistakeKind: 'none',
        aiMistakeDir: 1,
      };
    });

    this.selectedStageIdx = stageIdx;
    // Online Drone vs. Drivers: Host becomes the Armed Drone Boss!
    if (gameMode === 'drone_hunt' && this.net.isHost() && this.onlineLocalSlot >= 0) {
      const hostCar = this.cars[this.onlineLocalSlot];
      if (hostCar) {
        hostCar.isHuman = false;
        hostCar.playerSlot = null;
        hostCar.netPeerId = null;
      }
      this.onlineLocalSlot = -1;
    }
    if (this.onlineLocalSlot < 0) {
      // Launch straight into Live Flyable Multiplayer Spectator Drone!
      this.onlineIsSpectator = true;
      this.droneShowcase = false;
      this.sound.setMenuMusic(false);
      this.spectatorAutoPilot = false;
      this.spectatorTrackCarId = -1;
      this.spectatorDragging = false;
      this.spectatorYawDelta = 0;
      this.spectatorPitchDelta = 0;
      this.spectatorWheelAscend = 0;
      this.setupStage(stageIdx, false);
      this.syncCameraVisibility();
      this.renderer3d.initSpectatorDrone(this.track, false);
      this.phase = 'racing';
      this.renderOverlay();
      return;
    }
    this.startStage(stageIdx);
  }

  private handleNetTelemetry(pkt: CarTelemetryPacket): void {
    if (this.mode !== 'online') return;
    if (this.phase !== 'racing' && this.phase !== 'countdown') return;
    // Never overwrite our own locally driven car (or Host's locally simulated AI cars)
    if (pkt.slot === this.onlineLocalSlot) return;
    const target = this.cars[pkt.slot];
    if (!target) return;
    if (!target.isRemoteHuman && this.net.isHost()) return;
    this.interpolator.pushPacket(pkt, performance.now());
  }

  private handleNetControl(msg: NetControlMessage, _fromPeerId: string): void {
    if (msg.type === 'race_start') {
      if (this.phase === 'online_lobby' || this.phase === 'stage_results') {
        this.launchOnlineRace(msg.raceId, msg.stageIdx, msg.slots, false, 'race');
      }
      return;
    }

    if (msg.type === 'return_lobby') {
      if (this.mode === 'online' && this.net.status === 'connected') {
        this.returnToOnlineLobby();
      }
      return;
    }

    if (this.mode !== 'online' || this.phase !== 'racing') return;

    if (msg.type === 'car_bump') {
      const target = this.cars[msg.toSlot];
      if (!target || target.playerSlot !== 0) return;
      if (target.crashTimer > 0 || target.respawnTimer > 0) return;
      target.vx += msg.dvx;
      target.vy += msg.dvy;
      target.angularVel += msg.spinKick;
      target.smokeTimer = Math.max(target.smokeTimer, 1.4);
      if (msg.takedown && target.spinTimer <= 0) {
        target.spinTimer = 0.72;
      }
      this.shakeAmount = Math.max(this.shakeAmount, Math.min(5.5, 2.2 + msg.impact / 28));
      this.particles.emitCollisionBurst(target.x, target.y, 0, 0, target.layer, 14);
      this.sound.playBump(msg.impact);
      return;
    }

    if (msg.type === 'powerup_use') {
      const car = this.cars[msg.slot];
      if (!car || car.playerSlot === 0) return;
      const ev = createEmptyEvents();
      activateCarPowerUp(car, this.cars, this.powerUpHazards, this.particles, ev, msg.kind);
      this.processPowerUpBroadcastEvents(ev);
      return;
    }

    if (msg.type === 'lap_finish' && msg.raceId === this.onlineRaceId) {
      const car = this.cars[msg.slot];
      if (!car || car.playerSlot === 0) return;
      car.lap = Math.max(car.lap, msg.lap);
      if (msg.bestLapTime !== null) {
        car.bestLapTime =
          car.bestLapTime === null ? msg.bestLapTime : Math.min(car.bestLapTime, msg.bestLapTime);
      }
      if (msg.lapTime > 4) {
        this.announceLapRecordIfBeaten(car, msg.lapTime);
      }
      if (msg.finished && !car.finished) {
        car.finished = true;
        car.finishTime = msg.finishTime;
        this.finishCounter += 1;
      }
    }
  }

  private handleHostChanged(isNowHost: boolean): void {
    if (this.mode === 'online' && this.phase === 'racing' && isNowHost) {
      // Newly promoted Host takes over AI cars seamlessly
      for (let i = 0; i < this.cars.length; i++) {
        if (!this.cars[i].isHuman) {
          this.interpolator.clearSlot(i);
        }
      }
      this.lapToast = { text: 'Host migrated — you are now Host', good: true, timer: 2.5 };
    }
    if (this.phase === 'online_lobby') {
      this.refreshOnlineLobbyUI();
    }
  }

  private handlePeerDisconnected(peerId: string): void {
    if (this.mode !== 'online') return;
    if (this.phase === 'racing' || this.phase === 'countdown') {
      const idx = this.cars.findIndex((c) => c.netPeerId === peerId);
      if (idx >= 0) {
        const car = this.cars[idx];
        const prevName = car.name;
        car.isHuman = false;
        car.isRemoteHuman = false;
        car.netPeerId = null;
        car.name = `${prevName} (AI)`;
        if (this.net.isHost()) {
          this.interpolator.clearSlot(idx);
        }
        this.lapToast = { text: `${prevName} left — AI took over`, good: false, timer: 2.4 };
      }
    }
  }

  private refreshOnlineLobbyUI(): void {
    if (this.phase !== 'online_lobby') return;
    // Sync live 3D lobby preview if Host switched mode or stage/arena!
    if (this.net.status === 'connected') {
      const s = this.net.getSettings();
      const wantId = TRACKS[s.stageIdx % TRACKS.length]?.id;
      if (wantId && this.track?.def.id !== wantId) {
        this.setupStage(s.stageIdx, true, 'race');
      }
    }
    // Never blow away an actively focused text input while the user is typing their name or room code
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' && this.net.status !== 'connected') {
      this.refreshOpenRoomsOnly();
      return;
    }
    this.renderOverlay();
  }

  private refreshOpenRoomsOnly(): void {
    const listEl = this.overlay.querySelector('#lobby-open-rooms');
    if (!listEl) return;
    listEl.innerHTML = this.renderOpenRoomsHtml();
    this.bindOpenRoomButtons(listEl);
  }

  private setDroneShowcase(active: boolean): void {
    if (this.phase !== 'title') return;
    this.droneShowcase = active;
    this.syncCameraVisibility();
    if (active) {
      this.sound.unlock();
      // Preserve live drone pose so clicking outside reveals full view seamlessly without jumping!
      this.renderer3d.startDroneFlyover(true);
    }
    this.renderOverlay();
  }

  private toggleSpectatorPointerLock(): void {
    if (document.pointerLockElement === this.glCanvas) {
      document.exitPointerLock?.();
    } else {
      this.glCanvas.requestPointerLock?.();
    }
  }

  private startSpectatorMode(stageIdx: number, inheritCurrentDrone = false): void {
    this.sound.unlock();
    this.sound.setMenuMusic(false);
    this.droneShowcase = false;
    this.mode = 'spectator';
    this.selectedStageIdx = stageIdx;
    this.spectatorAutoPilot = false;
    this.spectatorTrackCarId = -1;
    this.spectatorDragging = false;
    this.spectatorYawDelta = 0;
    this.spectatorPitchDelta = 0;
    this.spectatorWheelAscend = 0;
    this.cars = this.createFreshCars(true, false);
    this.setupStage(stageIdx, false);
    this.syncCameraVisibility();
    this.renderer3d.initSpectatorDrone(this.track, inheritCurrentDrone);
    this.phase = 'racing';
    this.renderOverlay();
  }

  private selectSpectatorTrackCar(carId: number): void {
    if (!this.isSpectatingRace()) return;
    if (this.spectatorTrackCarId === carId) {
      this.spectatorTrackCarId = -1;
    } else {
      const car = this.cars[carId];
      if (!car) return;
      this.spectatorTrackCarId = carId;
      if (!this.spectatorAutoPilot) {
        this.renderer3d.swoopSpectatorToCar(car, this.track);
      }
    }
    this.spectatorHud.syncButtons(
      this.spectatorAutoPilot,
      document.pointerLockElement === this.glCanvas,
      this.sound.muted,
    );
  }

  private returnToOnlineLobby(): void {
    if (document.pointerLockElement === this.glCanvas) {
      document.exitPointerLock?.();
    }
    this.spectatorDragging = false;
    this.spectatorHud.unmount();
    this.wipedOutDrone = false;
    this.onlineIsSpectator = false;
    this.pendingSpectateJoin = false;
    this.net.setReady(this.net.isSelfSpectator());
    this.phase = 'online_lobby';
    this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);
    this.sound.setMenuMusic(true);
    const s = this.net.getSettings();
    this.setupStage(s.stageIdx, true, s.gameMode ?? 'race');
    this.renderOverlay();
  }

  private startNewGame(mode: GameMode, stageIdx: number): void {
    this.sound.unlock();
    this.mode = mode;
    const isSolo = mode === 'timetrial' || (mode === 'drag_race' && this.dragSoloGhost);
    // Offline Drone vs. Drivers: all 4 cars are AI racers while YOU fly the Armed Drone Boss overhead!
    this.cars = this.createFreshCars(mode === 'drone_hunt', isSolo);
    this.startStage(stageIdx);
  }

  private startStage(stageIdx: number): void {
    this.droneShowcase = false;
    this.sound.setMenuMusic(false);
    this.setupStage(stageIdx, false);
    this.syncCameraVisibility();
    if (this.mode === 'drone_hunt') {
      this.spectatorAutoPilot = false;
      this.spectatorTrackCarId = -1;
      this.spectatorDragging = false;
      this.renderer3d.initSpectatorDrone(this.track, false);
      this.phase = 'racing';
      this.renderOverlay();
      return;
    }
    this.phase = 'stage_intro';
    this.phaseTimer = 1.65;
    this.lastCountdownShown = -1;
    this.renderOverlay();
  }

  private broadcastPartySync(): void {
    if (!this.partyState || this.mode !== 'online' || !this.net.isHost()) return;
    const ps = this.partyState;
    this.net.sendControl({
      type: 'party_sync',
      raceId: this.onlineRaceId,
      timeRemaining: ps.timeRemaining,
      suddenDeath: ps.suddenDeath,
      matchOver: ps.matchOver,
      winnerLabel: ps.winnerLabel,
      winnerColor: ps.winnerColor,
      bombCarrierId: ps.bombCarrierId,
      bombTimer: ps.bombTimer,
      derbyRingRadius: ps.derbyRingRadius,
      knockoutTimer: ps.knockoutTimer,
      kothX: ps.kothX,
      kothY: ps.kothY,
      kothOwnerId: ps.kothOwnerId,
      kothContested: ps.kothContested,
      soccerScore: [ps.soccerScore[0], ps.soccerScore[1]],
      soccerBall: ps.soccerBall
        ? {
          x: ps.soccerBall.x,
          y: ps.soccerBall.y,
          z: ps.soccerBall.z,
          vx: ps.soccerBall.vx,
          vy: ps.soccerBall.vy,
          vz: ps.soccerBall.vz,
        }
        : null,
      cars: this.cars.map((c) => ({
        eliminated: c.eliminated,
        lives: c.lives,
        modeScore: c.modeScore,
        infected: c.infected,
      })),
    });
  }

  private fireDroneBossStrike(_strikeIdx: 0 | 1 | 2 | 3): void {
    // Removed with party modes
  }

  private handleGlobalKey(code: string): void {
    if (this.phase === 'title' && this.droneShowcase) {
      if (code === 'Escape' || code === 'Enter' || code === 'Space') {
        this.setDroneShowcase(false);
        return;
      }
      if (code === 'ArrowRight' || code === 'KeyD') {
        this.selectedStageIdx = (this.selectedStageIdx + 1) % TRACKS.length;
        this.setupStage(this.selectedStageIdx, true, 'race');
        this.renderer3d.startDroneFlyover(false);
        this.renderOverlay();
        return;
      }
      if (code === 'ArrowLeft' || code === 'KeyA') {
        this.selectedStageIdx = (this.selectedStageIdx - 1 + TRACKS.length) % TRACKS.length;
        this.setupStage(this.selectedStageIdx, true, 'race');
        this.renderer3d.startDroneFlyover(false);
        this.renderOverlay();
        return;
      }
    }

    // Spectator Drone Mode & Armed Drone Boss dedicated flight & strike hotkeys!
    if (this.isSpectatingRace()) {
      if (this.isDroneBossActive()) {
        if (code === 'KeyQ') {
          this.fireDroneBossStrike(0);
          return;
        }
        if (code === 'KeyE') {
          this.fireDroneBossStrike(1);
          return;
        }
        if (code === 'KeyR') {
          this.fireDroneBossStrike(2);
          return;
        }
        if (code === 'KeyF') {
          this.fireDroneBossStrike(3);
          return;
        }
      }
      if (code === 'KeyP') {
        this.spectatorAutoPilot = !this.spectatorAutoPilot;
        this.spectatorHud.syncButtons(
          this.spectatorAutoPilot,
          document.pointerLockElement === this.glCanvas,
          this.sound.muted,
        );
        return;
      }
      if (code === 'KeyF' || code === 'Digit0') {
        this.spectatorTrackCarId = -1;
        this.spectatorAutoPilot = false;
        this.spectatorHud.syncButtons(false, document.pointerLockElement === this.glCanvas, this.sound.muted);
        return;
      }
      if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3' || code === 'Digit4') {
        const idx = Number(code.slice(-1)) - 1;
        this.selectSpectatorTrackCar(idx);
        return;
      }
      if (this.mode === 'spectator' && code === 'BracketRight') {
        this.startSpectatorMode((this.currentStageIdx + 1) % TRACKS.length, false);
        return;
      }
      if (this.mode === 'spectator' && code === 'BracketLeft') {
        this.startSpectatorMode((this.currentStageIdx - 1 + TRACKS.length) % TRACKS.length, false);
        return;
      }
      if (this.mode === 'spectator' && code === 'KeyR') {
        this.startSpectatorMode(this.currentStageIdx, true);
        return;
      }
      if (this.wipedOutDrone && this.mode !== 'online' && code === 'KeyR') {
        this.startStage(this.currentStageIdx);
        return;
      }
      if (code === 'KeyG') {
        this.toggleRtxMode();
        return;
      }
      if (code === 'KeyM') {
        this.sound.toggleMute();
        this.spectatorHud.syncButtons(
          this.spectatorAutoPilot,
          document.pointerLockElement === this.glCanvas,
          this.sound.muted,
          this.rtxEnabled,
        );
        return;
      }
      if (code === 'Escape') {
        if (document.pointerLockElement === this.glCanvas) {
          document.exitPointerLock?.();
          return;
        }
        if (this.mode === 'online' && this.net.status === 'connected') {
          this.returnToOnlineLobby();
        } else {
          this.enterTitle();
        }
        return;
      }
      return;
    }
    if (code === 'KeyG') {
      this.toggleRtxMode();
    } else if (code === 'KeyM') {
      this.sound.toggleMute();
      if (this.phase === 'racing') {
        this.raceHud.syncButtons(this.cameraMode, this.sound.muted, this.rtxEnabled);
      } else {
        this.renderOverlay();
      }
    } else if (code === 'KeyV') {
      this.cycleCameraMode();
    } else if (code === 'KeyZ' || code === 'Tab') {
      this.toggleOverviewZoom();
    } else if ((code === 'KeyH' || code === 'KeyE') && (this.phase === 'racing' || this.phase === 'countdown')) {
      const p1 = this.cars.find((c) => c.playerSlot === 0);
      if (p1 && p1.honkCooldown <= 0) {
        p1.honkCooldown = 0.35;
        this.sound.playHonk(p1.id, true);
      }
    } else if (code === 'KeyR' && (this.phase === 'racing' || this.phase === 'countdown')) {
      if (this.mode !== 'online') {
        this.startStage(this.currentStageIdx);
      }
    } else if (code === 'Escape' && this.phase !== 'title') {
      if (this.mode === 'online' && this.phase !== 'online_lobby' && this.net.status === 'connected') {
        this.net.setReady(false);
        this.phase = 'online_lobby';
        this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);
        this.sound.setMenuMusic(true);
        this.setupStage(this.selectedStageIdx, true);
        this.renderOverlay();
      } else {
        this.enterTitle();
      }
    }
  }

  private finishStage(): void {
    if (document.pointerLockElement === this.glCanvas) {
      document.exitPointerLock?.();
    }
    this.spectatorDragging = false;
    this.spectatorHud.unmount();
    this.wipedOutDrone = false;
    this.phase = 'stage_results';
    this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);
    if (this.mode === 'online' && this.net.isHost()) {
      this.net.updateRoomSettings({ inRace: false, activeSlots: undefined });
    }

    // Rank all 4 cars by finish time / lap progress
    const ranked = [...this.cars].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.totalProgress - a.totalProgress;
    });

    ranked.forEach((car, idx) => {
      car.finishOrder = idx + 1;
      car.points += STAGE_POINTS[idx] ?? 1;
      car.wrenches += STAGE_BONUS_WRENCHES[idx] ?? 1;
    });

    this.renderOverlay();
  }

  private openServicePark(): void {
    this.phase = 'service_park';
    this.shopPlayerSlot = 0;
    this.renderOverlay();
  }

  private buyUpgrade(slot: 0 | 1, key: UpgradeKey): void {
    const car = this.cars.find((c) => c.playerSlot === slot);
    if (!car) return;
    if (car.wrenches < UPGRADE_COST || car.upgrades[key] >= MAX_UPGRADE_LVL) return;
    car.wrenches -= UPGRADE_COST;
    car.upgrades[key] += 1;
    this.sound.playUpgrade();
    this.renderOverlay();
  }

  private showSportsBanner(
    eyebrow: string,
    headline: string,
    subline: string,
    icon: string,
    accentColor: string,
    tone: SportsCalloutBanner['tone'],
    duration = 2.1,
  ): void {
    this.sportsBanner = {
      id: this.nextBroadcastId++,
      eyebrow,
      headline,
      subline,
      icon,
      accentColor,
      tone,
      timer: duration,
      maxTimer: duration,
    };
  }

  private pushBroadcastFeed(
    icon: string,
    text: string,
    accentColor: string,
    tone: BroadcastFeedItem['tone'],
    duration = 4.4,
  ): void {
    this.broadcastFeed.unshift({
      id: this.nextBroadcastId++,
      icon,
      text,
      accentColor,
      tone,
      timer: duration,
      maxTimer: duration,
    });
    if (this.broadcastFeed.length > 4) {
      this.broadcastFeed.length = 4;
    }
  }

  private setCarCombatBadge(car: CarState | undefined, badge: string, color: string, duration = 2.4): void {
    if (!car) return;
    car.powerUps.statusBadge = badge;
    car.powerUps.statusColor = color;
    car.powerUps.statusTimer = duration;
  }

  private isLocalPlayerCar(carId: number): boolean {
    const car = this.cars[carId];
    if (!car || !car.isHuman || car.isRemoteHuman) return false;
    if (this.mode === 'online') return carId === this.onlineLocalSlot;
    return true;
  }

  private getCarColorMeta(car: CarState): { key: CarColorKey; label: string; hex: string } {
    if (car.teamColor) {
      return {
        key: car.teamColor,
        label: TEAM_COLOR_LABEL[car.teamColor],
        hex: TEAM_COLOR_HEX[car.teamColor],
      };
    }
    if (car.carClassIdx !== undefined) {
      const cls = getCarClassSpec(car.carClassIdx);
      return {
        key: cls.voiceColor,
        label: cls.colorLabel,
        hex: cls.colorHex,
      };
    }
    const idx = ((car.liveryIndex % LIVERY_COLOR_KEYS.length) + LIVERY_COLOR_KEYS.length) % LIVERY_COLOR_KEYS.length;
    const key = LIVERY_COLOR_KEYS[idx];
    return {
      key,
      label: LIVERY_COLOR_LABELS[key],
      hex: car.primaryColor,
    };
  }

  /** Announce "New lap record by the [color] car!" whenever ANY car sets a new fastest lap! */
  private announceLapRecordIfBeaten(car: CarState | undefined, lapTime: number): boolean {
    if (!car || !Number.isFinite(lapTime) || lapTime < 4) return false;
    const trackId = this.track.def.id;
    const savedStageRecord = this.bestLaps[trackId] ?? null;
    const beatAllTime = savedStageRecord !== null && lapTime < savedStageRecord - 0.01;
    const beatRaceFastest = this.raceFastestLap !== null && lapTime < this.raceFastestLap - 0.01;
    const firstEverStageBenchmark = savedStageRecord === null && this.raceFastestLap === null;

    if (this.raceFastestLap === null || lapTime < this.raceFastestLap) {
      this.raceFastestLap = lapTime;
    }

    if (!beatAllTime && !beatRaceFastest && !firstEverStageBenchmark) {
      return false;
    }

    const col = this.getCarColorMeta(car);
    const cue = `laprec_${col.key}` as AnnouncerCue;
    const reason = beatAllTime
      ? `${formatTime(lapTime)} — New all-time stage record!`
      : firstEverStageBenchmark
        ? `${formatTime(lapTime)} — New stage benchmark!`
        : `${formatTime(lapTime)} — Fastest lap of the race!`;

    this.sound.playAnnouncer(cue);
    this.setCarCombatBadge(car, '⏱️ LAP RECORD!', col.hex, 2.8);
    this.showSportsBanner(
      beatAllTime ? 'ALL-TIME TRACK RECORD' : 'NEW FASTEST LAP',
      `NEW LAP RECORD BY ${col.label.toUpperCase()} CAR!`,
      `${car.name} · ${reason}`,
      '⏱️',
      col.hex,
      'hype',
      2.6,
    );
    this.pushBroadcastFeed(
      '⏱️',
      `New lap record by ${col.label} car (${car.name}) — ${formatTime(lapTime)}!`,
      col.hex,
      this.isLocalPlayerCar(car.id) ? 'hit' : 'info',
      5.0,
    );
    return true;
  }

  /** Announce "[Color] car takes the lead!" whenever ANY car overtakes into 1st place! */
  private checkLeadChangeCommentary(): void {
    if (this.mode === 'timetrial' || this.cars.length < 2) return;
    if (this.raceTime < 2.0) return;

    // Sort active race order (finished cars keep finishOrder; live cars ranked by totalProgress)
    let leader = this.cars[0];
    for (let i = 1; i < this.cars.length; i++) {
      const c = this.cars[i];
      if (c.finished && leader.finished) {
        if (c.finishOrder > 0 && (leader.finishOrder <= 0 || c.finishOrder < leader.finishOrder)) {
          leader = c;
        }
      } else if (c.finished) {
        leader = c;
      } else if (!leader.finished && c.totalProgress > leader.totalProgress) {
        leader = c;
      }
    }

    if (!leader) return;
    if (this.currentLeaderId < 0) {
      this.currentLeaderId = leader.id;
      return;
    }

    if (leader.id === this.currentLeaderId) return;

    // Require a clean overtake margin so side-by-side bumper jitter doesn't ping-pong
    const prevLeader = this.cars[this.currentLeaderId];
    if (prevLeader && !leader.finished && !prevLeader.finished) {
      if (leader.totalProgress - prevLeader.totalProgress < 0.0045) {
        return;
      }
    }
    if (this.raceTime - this.lastLeadChangeAt < 3.2) return;

    this.currentLeaderId = leader.id;
    this.lastLeadChangeAt = this.raceTime;

    const col = this.getCarColorMeta(leader);
    const isLocal = this.isLocalPlayerCar(leader.id);
    const cue = `lead_${col.key}` as AnnouncerCue;

    this.sound.playAnnouncer(cue);
    if (!isLocal) {
      this.setCarCombatBadge(leader, '👑 LEADER!', col.hex, 2.4);
    }
    this.showSportsBanner(
      'LEAD CHANGE · P1',
      `${col.label.toUpperCase()} CAR TAKES THE LEAD!`,
      isLocal ? 'You moved into 1st place — defend the line!' : `${leader.name} just overtook into 1st place!`,
      '👑',
      col.hex,
      isLocal ? 'hype' : 'deploy',
      2.25,
    );
    this.pushBroadcastFeed(
      '👑',
      `${col.label} car (${leader.name}) takes the lead!`,
      col.hex,
      isLocal ? 'hit' : 'info',
      4.4,
    );
  }

  /** Rich motorsport sports commentary, hit-confirm chimes, live combat ticker & 3D rival hit badges! */
  private processPowerUpBroadcastEvents(events: PhysicsEvents): void {
    // 1. Mystery Box Pickups
    for (const pk of events.powerUpPicked) {
      const def = POWERUP_DEFS[pk.kind];
      if (this.isLocalPlayerCar(pk.carId)) {
        this.sound.playPowerUpPickup();
        this.sound.playAnnouncer(Math.random() < 0.72 ? 'powerup' : 'mystery_box');
        this.showSportsBanner(
          'POWER-UP READY · PRESS SPACE',
          `${def.name.toUpperCase()}!`,
          def.desc,
          def.icon,
          def.color,
          'deploy',
          1.95,
        );
      }
    }

    // Track if a multi-hit EMP just fired on this tick so we give one epic celebration instead of spamming 3 hits
    let localMultiEmpFired = false;

    // 2. Power-Up Deployments & Activations
    for (const pu of events.powerUpUsed) {
      const actor = this.cars[pu.carId];
      const def = POWERUP_DEFS[pu.kind];
      const isLocal = this.isLocalPlayerCar(pu.carId);
      const target =
        pu.targetCarId !== undefined && pu.targetCarId >= 0 ? this.cars[pu.targetCarId] : undefined;

      // Highlight dramatic active states on rival 3D nameplates
      if (actor && !isLocal) {
        if (pu.kind === 'antigrav') this.setCarCombatBadge(actor, '🛸 ANTI-GRAV', '#22d3ee', 2.4);
        else if (pu.kind === 'nitro_star') this.setCarCombatBadge(actor, '⭐ SUPER STAR', '#facc15', 2.6);
        else if (pu.kind === 'shield') this.setCarCombatBadge(actor, '🛡️ SHIELDED', '#67e8f9', 2.0);
        else if (pu.kind === 'mega_boost') this.setCarCombatBadge(actor, '🔥 HYPER JET', '#38bdf8', 2.0);
      }

      if (isLocal) {
        this.sound.playPowerUpActivate(pu.kind);

        let headline = `${def.name.toUpperCase()}!`;
        let subline = def.desc;
        let eyebrow = 'SPORTS COMMENTARY';
        let tone: SportsCalloutBanner['tone'] = 'deploy';
        let cue: AnnouncerCue = pu.kind;

        switch (pu.kind) {
          case 'oil_drop':
            headline = 'OIL DEPLOYED!';
            subline = 'Slippery trap laid behind you — watch the mirrors!';
            break;
          case 'antigrav':
            headline = 'ANTI-GRAVITY!';
            subline = 'Floating 3m over the track — stay inside the road!';
            break;
          case 'rocket':
            headline = 'HOMING ROCKET AWAY!';
            subline = target ? `Locked onto ${target.name}!` : 'Tracking down the stage!';
            break;
          case 'nitro_star':
            headline = 'SUPER STAR!';
            subline = 'Invincible rainbow frenzy — smash through rivals!';
            tone = 'hype';
            break;
          case 'mine':
            headline = 'BLAST MINE ARMED!';
            subline = 'Proximity explosive armed on the racing line!';
            break;
          case 'emp_shock':
            if ((pu.hitCount ?? 0) >= 2) {
              localMultiEmpFired = true;
              eyebrow = 'MULTI-HIT SURGE!';
              headline = `EMP ZAPPED ${pu.hitCount} RIVALS!`;
              subline = 'Power cut across the field — massive gain!';
              tone = 'hit';
              cue = 'multi_hit';
              this.sound.playHitConfirm('emp_shock', false);
            } else {
              headline = 'EMP LIGHTNING!';
              subline = (pu.hitCount ?? 0) === 1 ? 'Rival power cut across the stage!' : 'Electric surge unleashed!';
            }
            break;
          case 'shockwave':
            headline = 'SONIC PULSE!';
            subline = 'Blast wave clearing nearby rivals & traps!';
            break;
          case 'mega_boost':
            headline = 'HYPER JET ENGAGED!';
            subline = '100% Turbo refill + overdrive afterburner!';
            break;
          case 'spring_jump':
            headline = 'MEGA JUMP!';
            subline = 'Vaulting sky-high over traps & hairpins!';
            break;
          case 'shield':
            headline = 'PLASMA SHIELD UP!';
            subline = 'Next rocket, mine, oil, or shockwave blocked!';
            tone = 'shield';
            break;
          case 'ice_freeze':
            headline = 'CRYO WAVE!';
            subline = 'Sub-zero frost blast launched down the road!';
            break;
          case 'swap_warp':
            headline = 'MAGNET SLINGSHOT!';
            subline = target ? `Grapple locked onto ${target.name}!` : 'Magnetic surge engaged!';
            break;
        }

        this.sound.playAnnouncer(cue);
        this.showSportsBanner(eyebrow, headline, subline, def.icon, def.color, tone, 2.05);

        const feedLabel =
          pu.kind === 'oil_drop'
            ? 'You deployed Oil Slick!'
            : pu.kind === 'mine'
              ? 'You armed a Blast Mine!'
              : pu.kind === 'rocket' && target
                ? `You fired a Rocket at ${target.name}!`
                : pu.kind === 'swap_warp' && target
                  ? `You grappled onto ${target.name}!`
                  : pu.kind === 'emp_shock' && (pu.hitCount ?? 0) > 0
                    ? `Your EMP zapped ${pu.hitCount} rival${pu.hitCount === 1 ? '' : 's'}!`
                    : `You activated ${def.name}!`;
        this.pushBroadcastFeed(
          def.icon,
          feedLabel,
          def.color,
          localMultiEmpFired ? 'hit' : 'deploy',
        );
      } else if (actor) {
        const rivalAction =
          pu.kind === 'oil_drop'
            ? `${actor.name} deployed Oil Slick`
            : pu.kind === 'mine'
              ? `${actor.name} dropped a Blast Mine`
              : pu.kind === 'rocket'
                ? `${actor.name} fired a Homing Rocket!`
                : pu.kind === 'emp_shock'
                  ? `${actor.name} triggered EMP Lightning!`
                  : pu.kind === 'antigrav'
                    ? `${actor.name} engaged Anti-Gravity!`
                    : `${actor.name} used ${def.name}`;
        this.pushBroadcastFeed(def.icon, rivalAction, def.color, 'deploy', 3.6);
      }
    }

    // 3. Power-Up Hits & Shield Blocks (with full Attacker -> Victim commentary!)
    for (const ph of events.powerUpHit) {
      const victim = this.cars[ph.carId];
      const attacker = ph.attackerId >= 0 ? this.cars[ph.attackerId] : undefined;
      const def = POWERUP_DEFS[ph.kind];
      const victimIsLocal = this.isLocalPlayerCar(ph.carId);
      const attackerIsLocal = attacker ? this.isLocalPlayerCar(attacker.id) : false;

      // Floating 3D combat badge right above the impacted car!
      if (victim) {
        if (ph.blocked) {
          this.setCarCombatBadge(victim, '🛡️ BLOCKED!', '#67e8f9', 2.2);
        } else {
          const badgeMap: Record<typeof ph.kind, string> = {
            oil_drop: '🛢️ SPUN OUT!',
            rocket: '🚀 BLASTED!',
            mine: '💣 BLOWN UP!',
            ice_freeze: '❄️ FROZEN!',
            emp_shock: '⚡ ZAPPED!',
            shockwave: '💥 PULSED!',
            nitro_star: '⭐ SMASHED!',
            antigrav: '🛸 HIT!',
            mega_boost: '🔥 HIT!',
            spring_jump: '🦘 HIT!',
            shield: '🛡️ HIT!',
            swap_warp: '🧲 PULLED!',
          };
          this.setCarCombatBadge(victim, badgeMap[ph.kind] ?? '💥 HIT!', def.color, 2.6);
        }
      }

      if (attackerIsLocal && !victimIsLocal && victim) {
        // YOU HIT A RIVAL! Celebrate with hit-confirm chime, announcer hype & emerald banner!
        this.sound.playHitConfirm(ph.kind, ph.blocked);

        if (ph.blocked) {
          this.sound.playAnnouncer('shield_blocked');
          this.showSportsBanner(
            'BLOCKED BY RIVAL',
            'SHIELD BLOCKED!',
            `${victim.name}'s Plasma Shield absorbed your ${def.name}!`,
            '🛡️',
            '#67e8f9',
            'shield',
            2.15,
          );
          this.pushBroadcastFeed('🛡️', `${victim.name} blocked your ${def.name}!`, '#67e8f9', 'shield');
        } else {
          if (ph.kind === 'emp_shock' && localMultiEmpFired) {
            // Already showed big Multi-Hit EMP banner & announcer cue; just log each victim cleanly in the feed
            this.pushBroadcastFeed('⚡', `Your EMP zapped ${victim.name}!`, '#2ee59d', 'hit');
            continue;
          }

          let cue: AnnouncerCue = 'direct_hit';
          let eyebrow = 'DIRECT HIT!';
          let headline = 'TARGET WIPED OUT!';
          let subline = `${victim.name} hit by your ${def.name}!`;
          let feedText = `🎯 Your ${def.name} hit ${victim.name}!`;

          if (ph.kind === 'oil_drop') {
            cue = 'oil_hit';
            eyebrow = 'OIL TRAP SPRUNG!';
            headline = 'WHAT A SPIN!';
            subline = `${victim.name} spun out on your Oil Slick!`;
            feedText = `🛢️ ${victim.name} spun out on YOUR Oil Slick!`;
          } else if (ph.kind === 'rocket') {
            cue = 'rocket_hit';
            eyebrow = 'DIRECT HIT!';
            headline = 'BULLSEYE!';
            subline = `Your Homing Rocket blasted ${victim.name} sky-high!`;
            feedText = `🚀 YOUR Rocket blasted ${victim.name}!`;
          } else if (ph.kind === 'mine') {
            cue = 'mine_hit';
            eyebrow = 'MINE DETONATED!';
            headline = 'BOOM!';
            subline = `${victim.name} drove right into your Blast Mine!`;
            feedText = `💣 ${victim.name} hit YOUR Blast Mine!`;
          } else if (ph.kind === 'ice_freeze') {
            cue = 'freeze_hit';
            eyebrow = 'CRYO IMPACT!';
            headline = 'FROZEN SOLID!';
            subline = `${victim.name}'s tires are frozen by your Cryo Wave!`;
            feedText = `❄️ YOUR Cryo Wave froze ${victim.name}!`;
          } else if (ph.kind === 'shockwave') {
            cue = 'wipeout';
            eyebrow = 'SONIC BLAST!';
            headline = 'WHAT A WIPEOUT!';
            subline = `Your Sonic Pulse launched ${victim.name} sideways!`;
            feedText = `💥 YOUR Sonic Pulse blasted ${victim.name}!`;
          } else if (ph.kind === 'nitro_star') {
            cue = 'wipeout';
            eyebrow = 'STAR TAKEDOWN!';
            headline = 'UNSTOPPABLE!';
            subline = `You smashed right through ${victim.name}!`;
            feedText = `⭐ You smashed ${victim.name} with Super Star!`;
          } else if (ph.kind === 'emp_shock') {
            cue = 'direct_hit';
            eyebrow = 'EMP DIRECT HIT!';
            headline = 'POWER CUT!';
            subline = `Your EMP zapped ${victim.name}!`;
            feedText = `⚡ YOUR EMP zapped ${victim.name}!`;
          }

          this.sound.playAnnouncer(cue);
          this.showSportsBanner(eyebrow, headline, subline, def.icon, '#2ee59d', 'hit', 2.45);
          this.pushBroadcastFeed(def.icon, feedText, '#2ee59d', 'hit', 4.8);
        }
      } else if (victimIsLocal) {
        // YOU GOT HIT (OR YOUR SHIELD SAVED YOU)!
        this.sound.playPowerUpHit(ph.kind, ph.blocked);
        if (ph.blocked) {
          this.sound.playAnnouncer('shield_blocked');
          this.showSportsBanner(
            'PLASMA DEFENSE',
            'SHIELD BLOCKED!',
            attacker ? `Blocked ${attacker.name}'s ${def.name}!` : `Plasma Shield blocked ${def.name}!`,
            '🛡️',
            '#67e8f9',
            'shield',
            2.1,
          );
          this.pushBroadcastFeed(
            '🛡️',
            attacker ? `Your Shield blocked ${attacker.name}'s ${def.name}!` : 'Your Shield blocked a hazard!',
            '#67e8f9',
            'shield',
          );
        } else {
          const hitCue: AnnouncerCue = ph.kind === 'ice_freeze' ? 'freeze_hit' : 'wipeout';
          this.sound.playAnnouncer(hitCue);
          this.showSportsBanner(
            'INCOMING HIT!',
            `${def.shortName} IMPACT!`,
            attacker ? `Hit by ${attacker.name}'s ${def.name}!` : `Spun out on ${def.name}!`,
            def.icon,
            '#ff453a',
            'danger',
            2.15,
          );
          this.pushBroadcastFeed(
            def.icon,
            attacker ? `${attacker.name} hit YOU with ${def.name}!` : `You spun out on ${def.name}!`,
            '#ff453a',
            'danger',
          );
        }
      } else if (victim && attacker) {
        // RIVAL-ON-RIVAL ACTION IN THE LIVE BROADCAST FEED (plus full sports commentary in Spectator Mode!)
        const msg = ph.blocked
          ? `${victim.name}'s Shield blocked ${attacker.name}'s ${def.shortName}`
          : ph.kind === 'oil_drop'
            ? `${victim.name} spun out on ${attacker.name}'s Oil!`
            : ph.kind === 'rocket'
              ? `${attacker.name} rocketed ${victim.name}!`
              : ph.kind === 'mine'
                ? `${victim.name} hit ${attacker.name}'s Blast Mine!`
                : ph.kind === 'ice_freeze'
                  ? `${attacker.name} froze ${victim.name}!`
                  : `${attacker.name} hit ${victim.name} with ${def.shortName}!`;
        this.pushBroadcastFeed(ph.blocked ? '🛡️' : def.icon, msg, ph.blocked ? '#67e8f9' : def.color, 'info', 3.8);

        if (this.isSpectatingRace()) {
          this.sound.playPowerUpHit(ph.kind, ph.blocked);
          const specCue: AnnouncerCue = ph.blocked
            ? 'shield_blocked'
            : ph.kind === 'oil_drop'
              ? 'oil_hit'
              : ph.kind === 'rocket'
                ? 'rocket_hit'
                : ph.kind === 'mine'
                  ? 'mine_hit'
                  : ph.kind === 'ice_freeze'
                    ? 'freeze_hit'
                    : 'wipeout';
          this.sound.playAnnouncer(specCue);
          this.showSportsBanner(
            ph.blocked ? 'DEFENSE' : 'LIVE TRACK ACTION',
            ph.blocked ? 'SHIELD BLOCKED!' : `${def.shortName} HIT!`,
            msg,
            ph.blocked ? '🛡️' : def.icon,
            ph.blocked ? '#67e8f9' : def.color,
            ph.blocked ? 'shield' : 'deploy',
            2.1,
          );
        }
      }
    }

    // 4. Anti-Gravity Off-Track Drops
    for (const ag of events.antigravDrop) {
      const car = this.cars[ag.carId];
      this.setCarCombatBadge(car, '🛸 OFF-TRACK!', '#22d3ee', 2.2);
      if (this.isLocalPlayerCar(ag.carId)) {
        this.sound.playAntiGravDrop();
        this.sound.playAnnouncer('antigrav_lost');
        this.showSportsBanner(
          'ANTI-GRAVITY CUTOUT',
          'OFF-TRACK DROP!',
          'Drifted off the road — anti-gravity disengaged!',
          '🛸',
          '#ff453a',
          'danger',
          2.2,
        );
        this.pushBroadcastFeed('🛸', 'You drifted off-track & lost Anti-Gravity!', '#ff453a', 'danger');
      } else if (car) {
        this.pushBroadcastFeed('🛸', `${car.name} lost Anti-Gravity off-track!`, '#22d3ee', 'info', 3.6);
        if (this.isSpectatingRace()) {
          this.sound.playAntiGravDrop();
          this.sound.playAnnouncer('antigrav_lost');
          this.showSportsBanner(
            'ANTI-GRAVITY CUTOUT',
            'OFF-TRACK DROP!',
            `${car.name} drifted outside the road and plummeted!`,
            '🛸',
            '#22d3ee',
            'danger',
            2.1,
          );
        }
      }
    }
  }

  private stepSimulation(dt: number): void {
    this.simTime += dt;
    this.shakeAmount = Math.max(0, this.shakeAmount - dt * 14);

    // Snapshot previous poses for silky-smooth sub-frame render interpolation!
    for (let i = 0; i < this.cars.length; i++) {
      const c = this.cars[i];
      c.prevX = c.x;
      c.prevY = c.y;
      c.prevZ = c.z;
      c.prevAngle = c.angle;
    }

    if (this.phase === 'title' || this.phase === 'online_lobby') {
      // Live AI attract-mode rally race behind the menu / online lobby!
      const events = createEmptyEvents();
      const attractSpeed = this.cameraMode === 'chase3d' ? 1.16 : 1.12;
      const attractAccel = 0.96;
      for (const car of this.cars) {
        const aiIn = computeAIInput(car, this.cars, this.track, this.wrenches, dt, undefined, attractSpeed, this.tornado);
        stepCarPhysics(car, aiIn, this.track, this.particles, dt, this.simTime, events, false, attractSpeed, attractAccel, this.debris);
      }
      resolveCarCollisions(this.cars, this.track, this.particles, events, this.debris);
      updateTrackProps(this.props, this.cars, this.particles, dt, events);
      updateCarDebris(this.debris, dt);
      updateWrenches(this.wrenches, this.cars, dt, events);
      updatePowerUpBoxes(this.powerUpBoxes, this.cars, this.track, this.particles, dt, events);
      for (const car of this.cars) {
        if (car.powerUps.held) {
          car.powerUps.aiUseDelay -= dt;
          if (car.powerUps.aiUseDelay <= 0) {
            activateCarPowerUp(car, this.cars, this.powerUpHazards, this.particles, events);
          }
        }
      }
      updatePowerUpHazards(this.powerUpHazards, this.cars, this.track, this.particles, dt, events);
      updateTornado(this.tornado, this.track, this.cars, this.particles, dt, events);
      this.particles.update(dt);
      return;
    }

    if (this.phase === 'stage_intro') {
      this.phaseTimer -= dt;
      this.particles.update(dt);
      if (this.phaseTimer <= 0) {
        this.phase = 'countdown';
        this.phaseTimer = 2.6;
        this.lastCountdownShown = -1;
        this.renderOverlay();
      }
      return;
    }

    if (this.phase === 'countdown') {
      this.phaseTimer -= dt;
      this.particles.update(dt);
      const stepDur = 0.8;

      // Let the player rev the rally engine right on the starting grid!
      const p1In = this.input.getPlayerInput(0, this.mode === 'timetrial' ? 1 : this.playerCount);
      const revSpd = p1In.up || p1In.boost ? 78 : 0;
      this.sound.updateDrivingAudio(true, revSpd, 0, SurfaceType.Tarmac, false, p1In.boost, p1In.up || p1In.boost, true);

      const val = Math.ceil(this.phaseTimer / stepDur);
      const clamped = Math.max(0, Math.min(3, val));
      if (clamped !== this.lastCountdownShown) {
        this.lastCountdownShown = clamped;
        this.sound.playCountdown(clamped === 0);
        this.renderOverlay();
      }
      if (this.phaseTimer <= 0) {
        this.phase = 'racing';
        this.sound.playCountdown(true);
        this.renderOverlay();
      }
      return;
    }

    if (this.phase === 'racing') {
      this.raceTime += dt;
      if (this.lapToast) {
        this.lapToast.timer -= dt;
        if (this.lapToast.timer <= 0) this.lapToast = null;
      }
      if (this.sportsBanner) {
        this.sportsBanner.timer -= dt;
        if (this.sportsBanner.timer <= 0) this.sportsBanner = null;
      }
      for (let i = this.broadcastFeed.length - 1; i >= 0; i--) {
        this.broadcastFeed[i].timer -= dt;
        if (this.broadcastFeed[i].timer <= 0) {
          this.broadcastFeed.splice(i, 1);
        }
      }

      const events = createEmptyEvents();
      const isTimeTrial = this.mode === 'timetrial';
      const isOnline = this.mode === 'online';
      const isOnlineHost = isOnline && this.net.isHost();
      const isCtf = false;
      const isParty = false;
      const endlessCircuit = isTimeTrial;
      const speedScale = this.cameraMode === 'chase3d' ? 1.03 : 1.0;
      const accelScale = 0.96;
      const nowPerf = performance.now();

      const getAiInput = (c: CarState) =>
        computeAIInput(c, this.cars, this.track, this.wrenches, dt, events, speedScale, this.tornado);

      for (let i = 0; i < this.cars.length; i++) {
        const car = this.cars[i];
        if (isOnline) {
          if (car.playerSlot === 0) {
            const pIn = this.input.getPlayerInput(0, 1);
            if (!car.finished && pIn.powerUp && !this.prevPowerUpBtn[0] && car.powerUps.held) {
              const fired = activateCarPowerUp(car, this.cars, this.powerUpHazards, this.particles, events);
              if (fired) {
                this.net.sendControl({ type: 'powerup_use', slot: i, kind: fired });
              }
            }
            this.prevPowerUpBtn[0] = pIn.powerUp;
            const ctrl = !car.finished ? pIn : getAiInput(car);
            stepCarPhysics(car, ctrl, this.track, this.particles, dt, this.raceTime, events, endlessCircuit, speedScale, accelScale, this.debris);
          } else if (!car.isHuman && isOnlineHost) {
            if (car.powerUps.held && !car.finished) {
              car.powerUps.aiUseDelay -= dt;
              if (car.powerUps.aiUseDelay <= 0) {
                const fired = activateCarPowerUp(car, this.cars, this.powerUpHazards, this.particles, events);
                if (fired) {
                  this.net.sendControl({ type: 'powerup_use', slot: i, kind: fired });
                }
              }
            }
            const aiIn = getAiInput(car);
            stepCarPhysics(car, aiIn, this.track, this.particles, dt, this.raceTime, events, endlessCircuit, speedScale, accelScale, this.debris);
          } else {
            this.interpolator.applyToCar(car, i, nowPerf, dt, this.track, this.particles);
          }
        } else {
          if (car.isHuman && !car.finished && !car.eliminated && car.playerSlot !== null) {
            const slotIdx = car.playerSlot as 0 | 1;
            const pIn = this.input.getPlayerInput(slotIdx, isTimeTrial ? 1 : this.playerCount);
            if (pIn.powerUp && !this.prevPowerUpBtn[slotIdx] && car.powerUps.held) {
              activateCarPowerUp(car, this.cars, this.powerUpHazards, this.particles, events);
            }
            this.prevPowerUpBtn[slotIdx] = pIn.powerUp;
            stepCarPhysics(car, pIn, this.track, this.particles, dt, this.raceTime, events, endlessCircuit, speedScale, accelScale, this.debris);
          } else {
            if (!isTimeTrial && car.powerUps.held && !car.finished && !car.eliminated) {
              car.powerUps.aiUseDelay -= dt;
              if (car.powerUps.aiUseDelay <= 0) {
                activateCarPowerUp(car, this.cars, this.powerUpHazards, this.particles, events);
              }
            }
            const aiIn = getAiInput(car);
            stepCarPhysics(car, aiIn, this.track, this.particles, dt, this.raceTime, events, endlessCircuit, speedScale, accelScale, this.debris);
          }
        }
      }

      if (isTimeTrial && this.cars[0]) {
        const p1 = this.cars[0];
        if (this.currentLapGhost.length < 7200) {
          this.currentLapGhost.push({
            x: p1.x,
            y: p1.y,
            angle: p1.angle,
            layer: p1.layer,
            z: p1.z,
          });
        }
      }

      resolveCarCollisions(this.cars, this.track, this.particles, events, this.debris);
      updateTrackProps(this.props, this.cars, this.particles, dt, events);
      updateCarDebris(this.debris, dt);
      updateWrenches(this.wrenches, this.cars, dt, events);
      updatePowerUpBoxes(this.powerUpBoxes, this.cars, this.track, this.particles, dt, events);
      updatePowerUpHazards(this.powerUpHazards, this.cars, this.track, this.particles, dt, events);
      updateTornado(this.tornado, this.track, this.cars, this.particles, dt, events);
      this.particles.update(dt);

      if (events.screenShake > 0) {
        this.shakeAmount = Math.max(this.shakeAmount, events.screenShake);
      }

      // Broadcast 20Hz binary telemetry over WSS for our local car (+ AI cars if Host!)
      if (isOnline && nowPerf - this.lastNetSendMs >= 50) {
        this.lastNetSendMs = nowPerf;
        const simMs = this.raceTime * 1000;
        if (this.onlineLocalSlot >= 0) {
          const localCar = this.cars[this.onlineLocalSlot];
          if (localCar) {
            this.net.sendCarTelemetry(localCar, this.onlineLocalSlot, simMs);
          }
        }
        if (isOnlineHost) {
          for (let i = 0; i < this.cars.length; i++) {
            if (!this.cars[i].isHuman) {
              this.net.sendCarTelemetry(this.cars[i], i, simMs);
            }
          }
        }
      }

      // Relay online car-to-car bump impulses to remote friends (160ms debounce per pair)
      if (isOnline) {
        for (const bump of events.carBump) {
          if (bump.carA === undefined || bump.carB === undefined || bump.nx === undefined || bump.ny === undefined) {
            continue;
          }
          const a = this.cars[bump.carA];
          const b = this.cars[bump.carB];
          if (!a || !b) continue;
          const localHitRemote =
            (a.playerSlot === 0 && b.isRemoteHuman) || (b.playerSlot === 0 && a.isRemoteHuman);
          if (!localHitRemote) continue;

          const fromSlot = a.playerSlot === 0 ? bump.carA : bump.carB;
          const toSlot = a.playerSlot === 0 ? bump.carB : bump.carA;
          const key = `${fromSlot}-${toSlot}`;
          const lastMs = this.lastBumpSendMs.get(key) ?? 0;
          if (nowPerf - lastMs < 160) continue;
          this.lastBumpSendMs.set(key, nowPerf);

          const dirSign = a.playerSlot === 0 ? 1 : -1;
          const imp = bump.impulse ?? 52;
          this.net.sendControl({
            type: 'car_bump',
            fromSlot,
            toSlot,
            dvx: bump.nx * imp * dirSign * 0.85,
            dvy: bump.ny * imp * dirSign * 0.85,
            spinKick: (a.playerSlot === 0 ? bump.torqueB : bump.torqueA) ?? 0,
            impact: bump.impact,
            takedown: Boolean(bump.takedown),
          });
        }
      }

      const isLocalCarId = (carId: number): boolean => {
        if (!isOnline) return true;
        return carId === this.onlineLocalSlot;
      };

      // Trigger SFX from physics events (only for local player(s) in Online mode!)
      for (const hit of events.wallHit) {
        if (hit.isHuman && isLocalCarId(hit.carId)) this.sound.playWallHit(hit.impact);
      }
      for (const bump of events.carBump) {
        if (bump.involvesHuman) this.sound.playBump(bump.impact);
      }
      for (const det of events.partDetached) {
        if (det.involvesHuman) this.sound.playPartDetach();
      }
      for (const bt of events.bumpThump) {
        if (bt.isHuman) this.sound.playBumpThump(bt.kind, bt.intensity);
      }
      for (const hk of events.honks) {
        this.sound.playHonk(hk.carId, hk.doubleHonk);
      }
      for (const pr of events.propHit) {
        if (pr.involvesHuman) this.sound.playPropHit(pr.kind);
      }
      for (const bf of events.backfire) {
        if (bf.isHuman && isLocalCarId(bf.carId)) this.sound.playBackfire();
      }
      for (const cr of events.crash) {
        if (cr.isHuman && isLocalCarId(cr.carId)) this.sound.playCrash();
      }
      for (const wr of events.wrenchPicked) {
        if (wr.isHuman && isLocalCarId(wr.carId)) this.sound.playWrench();
      }
      for (const rp of events.rampLaunch) {
        if (rp.isHuman && isLocalCarId(rp.carId)) this.sound.playRamp();
      }
      for (const oil of events.oilSpin) {
        if (oil.isHuman && isLocalCarId(oil.carId)) this.sound.playOilSpin();
      }
      this.processPowerUpBroadcastEvents(events);
      for (const lap of events.lapCompleted) {
        const car = this.cars[lap.carId];
        if (isOnline && car && (car.playerSlot === 0 || (!car.isHuman && isOnlineHost))) {
          this.net.sendControl({
            type: 'lap_finish',
            raceId: this.onlineRaceId,
            slot: lap.carId,
            lap: lap.lap,
            lapTime: lap.lapTime,
            finished: lap.finished,
            finishTime: car.finishTime || this.raceTime,
            bestLapTime: car.bestLapTime,
          });
        }

        if (lap.isHuman && isLocalCarId(lap.carId)) {
          const trackId = this.track.def.id;
          const prevBest = this.bestLaps[trackId] ?? null;
          if (isTimeTrial) {
            this.lastLapDelta = prevBest !== null ? lap.lapTime - prevBest : null;
            const isNewRecord = prevBest === null || lap.lapTime < prevBest;
            const prevGhost = this.ghostCache.get(trackId);
            if ((!prevGhost || lap.lapTime < prevGhost.lapTime) && this.currentLapGhost.length > 30) {
              this.ghostCache.set(trackId, {
                lapTime: lap.lapTime,
                samples: this.currentLapGhost,
              });
            }
            this.currentLapGhost = [];
            const deltaText =
              this.lastLapDelta !== null
                ? ` (${this.lastLapDelta <= 0 ? '-' : '+'}${Math.abs(this.lastLapDelta).toFixed(1)}s)`
                : '';
            this.lapToast = {
              text: isNewRecord
                ? `NEW BEST LAP! ${formatTime(lap.lapTime)}`
                : `LAP ${lap.lap - 1}: ${formatTime(lap.lapTime)}${deltaText}`,
              good: isNewRecord || (this.lastLapDelta !== null && this.lastLapDelta <= 0),
              timer: 2.3,
            };
          }
          const announcedRecord = this.announceLapRecordIfBeaten(car, lap.lapTime);
          this.saveBestLap(trackId, lap.lapTime);
          this.sound.playLap(lap.finished || (isTimeTrial && (prevBest === null || lap.lapTime < prevBest)));
          if (!isTimeTrial && !lap.finished) {
            const itemsOn = this.isItemsActive();
            if (itemsOn) {
              randomizePowerUpBoxesForNewLap(this.powerUpBoxes, this.track, this.cars);
            }
            if (lap.lap === TOTAL_LAPS) {
              this.sound.playAnnouncer('final_lap');
              if (!announcedRecord) {
                this.showSportsBanner(
                  `WHITE FLAG · LAP ${TOTAL_LAPS} OF ${TOTAL_LAPS}`,
                  'FINAL LAP!',
                  itemsOn ? 'Power-up pads recharged — push for the finish!' : 'One lap to go — push for the checkered flag!',
                  '🏁',
                  '#facc15',
                  'hype',
                  2.6,
                );
              }
              this.pushBroadcastFeed('🏁', `FINAL LAP (${TOTAL_LAPS}/${TOTAL_LAPS})!`, '#facc15', 'info', 4.6);
            } else {
              this.pushBroadcastFeed(
                '🏁',
                itemsOn ? `Lap ${lap.lap} of ${TOTAL_LAPS} — power-up pads recharged` : `Lap ${lap.lap} of ${TOTAL_LAPS}`,
                '#38bdf8',
                'info',
                3.2,
              );
            }
          }
        } else if (!isTimeTrial) {
          // AI or non-local car completed a lap — check if THEY set a new lap record!
          this.announceLapRecordIfBeaten(car, lap.lapTime);
          if (this.isSpectatingRace() && !lap.finished && lap.carId === this.currentLeaderId) {
            randomizePowerUpBoxesForNewLap(this.powerUpBoxes, this.track, this.cars);
            if (lap.lap === TOTAL_LAPS) {
              this.sound.playAnnouncer('final_lap');
              this.pushBroadcastFeed('🏁', `FINAL LAP (${TOTAL_LAPS}/${TOTAL_LAPS})!`, '#facc15', 'info', 4.6);
            }
          }
        }
        if (lap.finished) {
          this.finishCounter += 1;
          if (this.isSpectatingRace() && this.finishCounter === 1 && car) {
            this.sound.playLap(true);
            const col = this.getCarColorMeta(car);
            this.showSportsBanner(
              'CHECKERED FLAG',
              `${col.label.toUpperCase()} CAR WINS!`,
              `${car.name} takes the heat in ${formatTime(car.finishTime || this.raceTime)}!`,
              '🏆',
              col.hex,
              'hype',
              4.0,
            );
          }
        }
      }

      // Auto-enter Action Drone Mode whenever all local human cars are permanently wiped out (or waiting in Online!)
      if (!this.wipedOutDrone && !this.isSpectatingRace() && !(this.partyState?.matchOver || this.ctfMatchOver)) {
        const localHumans = this.cars.filter((c) => c.isHuman && !c.isRemoteHuman);
        const allLocalWipedOut = localHumans.length > 0 && localHumans.every((c) => c.eliminated);
        if (allLocalWipedOut) {
          this.wipedOutDrone = true;
          this.spectatorAutoPilot = true;
          this.spectatorTrackCarId = -1;
          this.spectatorDragging = false;
          this.spectatorYawDelta = 0;
          this.spectatorPitchDelta = 0;
          this.spectatorWheelAscend = 0;
          this.syncCameraVisibility();
          this.renderer3d.initSpectatorDroneFromCurrentCam();
          this.renderOverlay();
          this.pushBroadcastFeed('🛸', 'Wiped out — Action Drone following the live battle! (WASD to fly, 1-4 track)', '#22d3ee', 'info', 5.0);
        }
      }

      // Live "[Color] car takes the lead!" sports commentary whenever ANY car moves into 1st place!
      this.checkLeadChangeCommentary();

      // Continuous driving audio driven by local player car (or proximity rally roar in Spectator Drone Mode!)
      if (this.isSpectatingRace()) {
        const tel = this.renderer3d.getSpectatorTelemetry();
        const prox = Math.max(0, 1 - tel.nearestCarDist / 165);
        if (prox > 0.05) {
          this.sound.updateDrivingAudio(
            true,
            tel.nearestCarSpeed * prox,
            0,
            SurfaceType.Gravel,
            false,
            false,
            prox > 0.35,
            true,
          );
        } else {
          this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false, false, false, true);
        }
      } else {
        const p1 = this.cars.find((c) => c.playerSlot === 0);
        if (p1 && p1.crashTimer <= 0 && p1.respawnTimer <= 0) {
          const spd = Math.hypot(p1.vx, p1.vy);
          this.sound.updateDrivingAudio(
            true,
            spd,
            p1.driftIntensity,
            p1.currentSurface,
            p1.z > 0.8,
            p1.boosting || p1.powerUps.megaBoostTimer > 0,
            p1.suspension.throttleActive,
            p1.suspension.rearGrounded,
          );
        } else {
          this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false, false, false, true);
        }
      }

      // End stage once Party Mode / CTF match finishes OR once all human players finish a rally race!
      if (isParty && this.partyState) {
        if (this.partyState.matchOver) {
          this.postFinishTimer += dt;
          if (this.postFinishTimer >= 1.8) {
            this.finishStage();
          }
        }
      } else if (isCtf) {
        if (this.ctfMatchOver) {
          this.postFinishTimer += dt;
          if (this.postFinishTimer >= 1.8) {
            this.finishStage();
          }
        }
      } else if (!isTimeTrial && this.mode !== 'spectator') {
        const p1 = this.cars.find((c) => c.playerSlot === 0);
        const humans = this.cars.filter((c) => c.isHuman);
        const allHumansFinished =
          humans.length > 0
            ? humans.every((c) => c.finished)
            : isOnline && this.cars.length > 0 && this.cars.every((c) => c.finished);
        const localFinished = Boolean(p1?.finished);
        if (isOnline && localFinished && !allHumansFinished) {
          this.onlineFinishWait += dt;
        }
        if (allHumansFinished || (isOnline && !this.onlineIsSpectator && this.onlineFinishWait >= 12.0)) {
          this.postFinishTimer += dt;
          if (this.postFinishTimer >= 1.35) {
            this.finishStage();
          }
        }
      }
      return;
    }

    // Idle weather animation on results/shop screens
    this.particles.update(dt);
  }

  private loop = (nowMs: number): void => {
    const rawDt = Math.min(0.05, Math.max(0, (nowMs - this.lastFrameMs) / 1000));
    this.lastFrameMs = nowMs;
    this.accumulator += rawDt;

    while (this.accumulator >= FIXED_DT) {
      this.stepSimulation(FIXED_DT);
      this.accumulator -= FIXED_DT;
    }

    const countdownStepDur = this.partyState?.kind === 'drag_race' ? 0.95 : 0.8;
    const countdownValue =
      this.phase === 'countdown'
        ? Math.max(0, Math.min(3, Math.ceil(this.phaseTimer / countdownStepDur)))
        : null;

    let ghostPose: GhostSample | null = null;
    if (this.mode === 'timetrial' && this.phase === 'racing' && this.cars[0]) {
      const ghost = this.ghostCache.get(this.track.def.id);
      if (ghost && ghost.samples.length > 0) {
        const lapElapsed = Math.max(0, this.raceTime - this.cars[0].lapStartTime);
        const frameIdx = Math.floor(lapElapsed / FIXED_DT) % ghost.samples.length;
        ghostPose = ghost.samples[frameIdx];
      }
    } else if (
      this.partyState?.kind === 'drag_race' &&
      this.partyState.dragSoloGhost &&
      this.prevDragBestBeforeRun &&
      this.prevDragBestBeforeRun.samples.length > 0 &&
      (this.phase === 'countdown' || this.phase === 'racing')
    ) {
      // Stage the Personal Best Ghost Car right beside you in Lane 2 (y = 355)!
      const samples = this.prevDragBestBeforeRun.samples;
      let gx = this.partyState.dragStartX;
      if (this.phase === 'racing') {
        const exactIdx = Math.max(0, this.raceTime / FIXED_DT);
        const idx0 = Math.min(samples.length - 1, Math.floor(exactIdx));
        const idx1 = Math.min(samples.length - 1, idx0 + 1);
        const frac = exactIdx - Math.floor(exactIdx);
        gx = samples[idx0] + (samples[idx1] - samples[idx0]) * frac;
      }
      ghostPose = {
        x: gx,
        y: 355,
        angle: 0,
        layer: 0,
        z: 0,
      };
    }

    const renderState: RenderContextState = {
      track: this.track,
      cars: this.cars,
      wrenches: this.wrenches,
      powerUpBoxes: this.powerUpBoxes,
      powerUpHazards: this.powerUpHazards,
      props: this.props,
      debris: this.debris,
      tornado: this.tornado,
      particles: this.particles,
      time: this.simTime,
      raceTime: this.raceTime,
      shakeAmount: this.shakeAmount,
      countdownValue,
      stageIndex: this.currentStageIdx,
      totalStages: TRACKS.length,
      mode: this.mode,
      ghostPose,
      savedBestLap:
        this.partyState?.kind === 'drag_race'
          ? (this.prevDragBestBeforeRun?.et ?? this.dragGhostRecord?.et ?? null)
          : (this.bestLaps[this.track.def.id] ?? null),
      lastLapDelta: this.lastLapDelta,
      lapToast: this.lapToast,
      sportsBanner: this.sportsBanner,
      broadcastFeed: this.broadcastFeed,
      interpAlpha: Math.max(0, Math.min(1, this.accumulator / FIXED_DT)),
      focusCarIdx: this.mode === 'online' ? this.onlineLocalSlot : 0,
      onlineRoomCode: this.mode === 'online' ? this.net.roomCode : null,
      onlinePingMs: this.mode === 'online' ? this.net.getAveragePingMs() : null,
      ctfFlag: this.ctfFlag,
      partyState: this.partyState,
    };

    const effectivePlayerCount: PlayerCount = this.partyState?.dragSoloGhost ? 1 : this.playerCount;
    const showLiveRaceHud =
      this.phase === 'racing' || (this.phase === 'countdown' && this.partyState?.kind === 'drag_race');
    if (this.phase === 'title') {
      // Title screen ALWAYS runs the live 3D cinematic Drone Flyover!
      this.renderer3d.render(
        renderState,
        this.cameraMode,
        this.playerCount,
        rawDt || FIXED_DT,
        true,
        true,
      );
      this.renderer.clearHUD();
    } else if (this.phase === 'online_lobby') {
      if (this.cameraMode !== 'retro2d') {
        this.renderer3d.render(
          renderState,
          this.cameraMode,
          this.playerCount,
          rawDt || FIXED_DT,
          true,
          true,
        );
        this.renderer.clearHUD();
      } else {
        this.renderer.render(renderState);
      }
    } else if (this.isSpectatingRace()) {
      const frameDt = rawDt || FIXED_DT;
      const ctrl = this.input.getDroneControls();
      const ascendCombined = Math.max(-1, Math.min(1, ctrl.ascend + this.spectatorWheelAscend));
      this.spectatorWheelAscend *= Math.exp(-9 * frameDt);
      if (Math.abs(this.spectatorWheelAscend) < 0.02) this.spectatorWheelAscend = 0;

      const specIn: SpectatorDroneInput = {
        forward: ctrl.forward,
        strafe: ctrl.strafe,
        ascend: ascendCombined,
        yawDelta: this.spectatorYawDelta + ctrl.yawRate * frameDt,
        pitchDelta: this.spectatorPitchDelta + ctrl.pitchRate * frameDt,
        boost: ctrl.boost,
        autoPilot: this.spectatorAutoPilot,
        actionFollow: this.wipedOutDrone || (!this.isDroneBossActive() && Boolean(this.ctfFlag || this.partyState)),
        trackCarId: this.spectatorTrackCarId,
      };
      this.spectatorYawDelta = 0;
      this.spectatorPitchDelta = 0;

      this.renderer3d.render(renderState, 'chase3d', 1, frameDt, true, true, specIn);
      this.renderer.clearHUD();
      this.spectatorHud.update(renderState, this.renderer3d.getSpectatorTelemetry());
      this.spectatorHud.updateNameplates(this.renderer3d.getProjectedNameplates());
    } else if (this.cameraMode === 'retro2d') {
      this.renderer.render(renderState);
      if (showLiveRaceHud) {
        this.raceHud.update(renderState, this.cameraMode, effectivePlayerCount);
        this.raceHud.updateNameplates([]);
      }
    } else {
      // Full-bleed edge-to-edge 3D viewport with crisp native-resolution HTML broadcast HUD!
      this.renderer3d.render(renderState, this.cameraMode, effectivePlayerCount, rawDt || FIXED_DT, false, true);
      this.renderer.clearHUD();
      if (showLiveRaceHud) {
        this.raceHud.update(renderState, this.cameraMode, effectivePlayerCount);
        this.raceHud.updateNameplates(this.renderer3d.getProjectedNameplates());
      }
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  private renderSurfacePills(surfaces: SurfaceType[]): string {
    return surfaces
      .map((s) => {
        const prof = SURFACES[s];
        return `<span class="surface-pill ${prof.pillClass}">${prof.name}</span>`;
      })
      .join('');
  }

  private renderOverlay(): void {
    const el = this.overlay;

    if (this.phase === 'racing') {
      el.classList.remove('interactive', 'title-backdrop', 'drone-backdrop');
      el.onclick = null;
      if (this.isSpectatingRace()) {
        const isOnlineSpec = this.mode === 'online';
        this.raceHud.unmount();
        this.spectatorHud.mount(
          el,
          this.currentStageIdx,
          this.track.def.name,
          this.spectatorAutoPilot,
          document.pointerLockElement === this.glCanvas,
          this.sound.muted,
          {
            onPrevStage: () => {
              if (!isOnlineSpec) this.startSpectatorMode((this.currentStageIdx - 1 + TRACKS.length) % TRACKS.length, false);
            },
            onNextStage: () => {
              if (!isOnlineSpec) this.startSpectatorMode((this.currentStageIdx + 1) % TRACKS.length, false);
            },
            onToggleAutoPilot: () => {
              this.spectatorAutoPilot = !this.spectatorAutoPilot;
              this.spectatorHud.syncButtons(
                this.spectatorAutoPilot,
                document.pointerLockElement === this.glCanvas,
                this.sound.muted,
              );
            },
            onTogglePointerLock: () => this.toggleSpectatorPointerLock(),
            onSelectTrackCar: (carId) => this.selectSpectatorTrackCar(carId),
            onDroneStrike: (strikeIdx) => this.fireDroneBossStrike(strikeIdx),
            onToggleRtx: () => this.toggleRtxMode(),
            onToggleMute: () => {
              this.sound.toggleMute();
              this.spectatorHud.syncButtons(
                this.spectatorAutoPilot,
                document.pointerLockElement === this.glCanvas,
                this.sound.muted,
                this.rtxEnabled,
              );
            },
            onRestartRace: () => {
              if (this.mode === 'drone_hunt') {
                this.startNewGame('drone_hunt', this.currentStageIdx);
              } else if (this.wipedOutDrone && !isOnlineSpec) {
                this.startStage(this.currentStageIdx);
              } else if (!isOnlineSpec) {
                this.startSpectatorMode(this.currentStageIdx, true);
              }
            },
            onMenu: () => {
              if (isOnlineSpec && this.net.status === 'connected') {
                this.returnToOnlineLobby();
              } else {
                this.enterTitle();
              }
            },
          },
          isOnlineSpec,
          this.rtxEnabled,
          this.isDroneBossActive(),
          this.wipedOutDrone ? '💥 WIPED OUT · ACTION DRONE' : undefined,
        );
        return;
      }
      this.spectatorHud.unmount();
      if (this.partyState?.kind === 'drag_race' && this.raceHud.isMounted()) {
        return;
      }
      this.raceHud.mount(
        el,
        this.playerCount,
        this.mode === 'timetrial',
        this.cameraMode,
        this.sound.muted,
        {
          onCycleCamera: () => this.cycleCameraMode(),
          onNextTimeTrialStage: () => {
            const nextIdx = (this.currentStageIdx + 1) % TRACKS.length;
            this.selectedStageIdx = nextIdx;
            this.startStage(nextIdx);
          },
          onToggleRtx: () => this.toggleRtxMode(),
          onToggleMute: () => {
            this.sound.toggleMute();
            this.raceHud.syncButtons(this.cameraMode, this.sound.muted, this.rtxEnabled);
          },
          onRestart: () => {
            if (this.mode === 'online') {
              if (this.net.isHost()) this.startOnlineRaceAsHost();
            } else {
              this.startStage(this.currentStageIdx);
            }
          },
          onMenu: () => {
            if (this.mode === 'online' && this.net.status === 'connected') {
              this.net.setReady(false);
              this.phase = 'online_lobby';
              this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);
              this.sound.setMenuMusic(true);
              this.setupStage(this.selectedStageIdx, true);
              this.renderOverlay();
            } else {
              this.enterTitle();
            }
          },
        },
        this.rtxEnabled,
      );
      return;
    }

    if (this.phase === 'countdown' && this.partyState?.kind === 'drag_race') {
      el.classList.remove('interactive', 'title-backdrop', 'drone-backdrop');
      el.onclick = null;
      this.spectatorHud.unmount();
      const hudPlayers: PlayerCount = this.partyState?.dragSoloGhost ? 1 : this.playerCount;
      if (!this.raceHud.isMounted()) {
        this.raceHud.mount(
          el,
          hudPlayers,
          false,
          this.cameraMode,
          this.sound.muted,
          {
            onCycleCamera: () => this.cycleCameraMode(),
            onNextTimeTrialStage: () => { },
            onToggleRtx: () => this.toggleRtxMode(),
            onToggleMute: () => {
              this.sound.toggleMute();
              this.raceHud.syncButtons(this.cameraMode, this.sound.muted, this.rtxEnabled);
            },
            onRestart: () => {
              if (this.mode === 'online') {
                if (this.net.isHost()) this.startOnlineRaceAsHost();
              } else {
                this.startStage(this.currentStageIdx);
              }
            },
            onMenu: () => {
              if (this.mode === 'online' && this.net.status === 'connected') {
                this.returnToOnlineLobby();
              } else {
                this.enterTitle();
              }
            },
          },
          this.rtxEnabled,
        );
      } else {
        this.raceHud.syncButtons(this.cameraMode, this.sound.muted, this.rtxEnabled);
      }
      return;
    }

    this.raceHud.unmount();

    if (this.phase === 'stage_intro') {
      el.classList.remove('interactive', 'title-backdrop', 'drone-backdrop');
      el.onclick = null;
      const prefix =
        this.mode === 'timetrial'
          ? 'Time Trial · Solo Practice'
          : `Stage ${padStage(this.currentStageIdx + 1)} / ${padStage(TRACKS.length)}`;
      const subText =
        this.mode === 'timetrial'
          ? `Unlimited Laps · Best-Lap Ghost Active · Gold Par ${formatTime(this.track.def.parLapSec)}`
          : this.track.def.subtitle;
      el.innerHTML = `
        <div class="banner-toast">
          <div class="banner-eyebrow">${prefix}</div>
          <div class="banner-stage">${this.track.def.name}</div>
          <div class="banner-sub">${subText}</div>
          <div class="stage-tags" style="justify-content:center; margin-top:12px;">
            ${this.renderSurfacePills(this.track.def.featuredSurfaces)}
          </div>
        </div>
      `;
      return;
    }

    if (this.phase === 'countdown') {
      el.classList.remove('interactive', 'title-backdrop', 'drone-backdrop');
      el.onclick = null;
      const v = Math.max(0, Math.min(3, Math.ceil(this.phaseTimer / 0.8)));
      const text = v === 0 ? 'GO!' : String(v);
      el.innerHTML = `
        <div class="banner-countdown-wrap">
          <div class="banner-countdown ${v === 0 ? 'banner-go' : ''}">${text}</div>
        </div>
      `;
      return;
    }

    el.classList.add('interactive');

    if (this.phase === 'title' && this.droneShowcase) {
      el.classList.remove('title-backdrop');
      el.classList.add('drone-backdrop');
      el.innerHTML = `
        <div class="drone-bar">
          <button class="mini-btn" id="btn-drone-prev" title="Previous Stage (←)">&#8592;</button>
          <span class="pulse-dot"></span>
          <span class="drone-title">Drone Cam &middot; ${padStage(this.selectedStageIdx + 1)} ${this.track.def.name}</span>
          <button class="mini-btn" id="btn-drone-next" title="Next Stage (→)">&#8594;</button>
          <button class="mini-btn ${this.rtxEnabled ? 'rtx-active' : ''}" id="btn-drone-rtx" title="Toggle Insane GPU Ray-Tracing Graphics (G)">${this.rtxEnabled ? '✨ RTX ON' : 'RTX'}</button>
          <button class="mini-btn spec-active-btn" id="btn-drone-spectate" title="Take Manual Control of the Drone">Fly Drone</button>
          <button class="mini-btn drone-back" id="btn-drone-menu">Return to Menu</button>
        </div>
      `;
      el.onclick = (e: MouseEvent) => {
        if (e.target === el) {
          this.setDroneShowcase(false);
        }
      };
      el.querySelector('#btn-drone-prev')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectedStageIdx = (this.selectedStageIdx - 1 + TRACKS.length) % TRACKS.length;
        this.setupStage(this.selectedStageIdx, true, 'race');
        this.renderer3d.startDroneFlyover(false);
        this.renderOverlay();
      });
      el.querySelector('#btn-drone-next')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectedStageIdx = (this.selectedStageIdx + 1) % TRACKS.length;
        this.setupStage(this.selectedStageIdx, true, 'race');
        this.renderer3d.startDroneFlyover(false);
        this.renderOverlay();
      });
      el.querySelector('#btn-drone-rtx')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleRtxMode();
      });
      el.querySelector('#btn-drone-spectate')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.startSpectatorMode(this.selectedStageIdx, true);
      });
      el.querySelector('#btn-drone-menu')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setDroneShowcase(false);
      });
      return;
    }

    el.classList.remove('drone-backdrop');
    el.onclick = null;

    if (this.phase === 'title') {
      el.classList.add('title-backdrop');
      const modeMeta = this.getTitleModeMeta();
      const curStage = TRACKS[this.selectedStageIdx] ?? TRACKS[0];
      const curBest = this.bestLaps[curStage.id] ?? null;

      const rallyModeBtns = TITLE_MODES.map(
        (m) => `
          <button class="unified-mode-btn ${m.id === this.selectedTitleMode ? 'selected' : ''}" data-title-mode="${m.id}" title="${m.desc}">
            <span class="unified-mode-ico">${m.icon}</span>
            <span class="unified-mode-lbl">${m.shortName}</span>
          </button>
        `,
      ).join('');

      const isChamp = this.selectedTitleMode === 'championship';
      const goldCount = TRACKS.filter((t) => computeStageMedal(this.bestLaps[t.id], t.parLapSec) === 'gold').length;
      const step2Label = isChamp
        ? `World Tour · ${goldCount}/${TRACKS.length} Gold`
        : `Rally Stage · ${goldCount}/${TRACKS.length} Gold`;
      const locationName = isChamp ? `Stage 01–${padStage(TRACKS.length)} · ${curStage.name}` : curStage.name;
      const locationSub = curStage.subtitle;
      const curMedal = computeStageMedal(curBest, curStage.parLapSec);
      const medalTagHtml = curMedal
        ? `<span class="medal-pill medal-${curMedal}">${curMedal.toUpperCase()}</span>`
        : `<span class="medal-pill medal-target">GOLD ≤ ${formatTime(curStage.parLapSec)}</span>`;
      const locationBadgeHtml = `<div class="stage-best-badge">${medalTagHtml}<span>BEST</span>${formatTime(curBest)}</div>`;
      const locationSurfaces: SurfaceType[] = curStage.featuredSurfaces;
      const playCtaLabel = isChamp ? 'Start World Tour' : `Start ${modeMeta.shortName}`;
      const locationPickerHtml = `<div class="stage-selector-grid">${TRACKS.map((t, idx) => {
        const m = computeStageMedal(this.bestLaps[t.id], t.parLapSec);
        const dot = m ? `<span class="stage-medal-dot medal-${m}" title="${m.toUpperCase()} Medal (Gold ≤ ${formatTime(t.parLapSec)})"></span>` : '';
        return `
          <button class="stage-chip ${idx === this.selectedStageIdx ? 'selected' : ''}" data-stage="${idx}" title="Click to preview · Double-click to race (Gold ≤ ${formatTime(t.parLapSec)})">
            <span class="stage-chip-num">${padStage(idx + 1)}</span>
            <span class="stage-chip-name">${t.name}</span>
            ${dot}
          </button>
        `;
      }).join('')}</div>`;

      el.innerHTML = `
        <div class="title-screen left-unified-layout">
          <aside class="title-dock left-unified-dock">
            <div class="left-dock-scroll">
              <div class="brand-header compact-brand">
                <div class="brand-eyebrow">World Rally Championship</div>
                <div class="brand-title">SUPER <span>RALLY</span></div>
              </div>

              <section class="left-step-block">
                <div class="pro-section-head">
                  <span class="pro-section-rule"></span>
                  <span>Race Mode &amp; Ruleset</span>
                </div>
                <div class="unified-mode-grid three-col">${rallyModeBtns}</div>
                ${
                  this.selectedTitleMode !== 'timetrial'
                    ? `
                    <div class="seg-control ruleset-seg" role="group" aria-label="Race Ruleset">
                      <button class="seg-btn ${!this.itemsEnabled ? 'active' : ''}" id="btn-rule-pure" title="Clean authentic WRC rally racing — no sci-fi weapons or power-up pads">Pure Rally</button>
                      <button class="seg-btn ${this.itemsEnabled ? 'active' : ''}" id="btn-rule-arcade" title="Enable 12 track power-up pads (rockets, shields, oil, cryo, turbo)">Arcade Items</button>
                    </div>
                  `
                    : ''
                }
              </section>

              <section class="left-step-block">
                <div class="step2-header-bar">
                  <div class="pro-section-head" style="margin:0;">
                    <span class="pro-section-rule"></span>
                    <span>${step2Label}</span>
                  </div>
                  ${locationBadgeHtml}
                </div>

                <div class="left-location-summary">
                  <div class="left-loc-title">${locationName}</div>
                  <div class="left-loc-sub">${locationSub}</div>
                  <div class="stage-tags" style="margin-top:5px;">${this.renderSurfacePills(locationSurfaces)}</div>
                </div>

                ${locationPickerHtml}
              </section>

              <section class="left-step-block">
                <div class="pro-section-head">
                  <span class="pro-section-rule"></span>
                  <span>Garage &middot; ${RALLY_CAR_CATALOG.length} Rally Cars</span>
                </div>
                <div class="rally-car-grid">
                  ${RALLY_CAR_CATALOG.map(
        (rc, idx) => `
                    <button class="rally-car-chip ${idx === this.selectedRallyCarIdx ? 'selected' : ''}" data-rally-car="${idx}" title="${rc.desc}">
                      <span class="rally-car-dot" style="background:${rc.badgeColor};"></span>
                      <span class="rally-car-meta">
                        <span class="rally-car-name">${rc.shortName}</span>
                        <span class="rally-car-era">${rc.era}</span>
                      </span>
                    </button>
                  `,
      ).join('')}
                </div>
                ${(() => {
                  const spec = getCarClassSpec(this.selectedRallyCarIdx);
                  const rows: Array<[string, number]> = [
                    ['SPD', spec.stats.speed],
                    ['ACC', spec.stats.accel],
                    ['GRIP', spec.stats.grip],
                    ['OFF-RD', spec.stats.offroad],
                  ];
                  return `
                    <div class="garage-spec-card">
                      <div class="garage-spec-tagline">${spec.tagline}</div>
                      <div class="garage-stat-grid">
                        ${rows
                          .map(
                            ([lbl, val]) => `
                          <div class="garage-stat-row">
                            <span class="garage-stat-lbl">${lbl}</span>
                            <span class="garage-stat-track"><span class="garage-stat-fill" style="width:${val}%;"></span></span>
                            <span class="garage-stat-num">${val}</span>
                          </div>
                        `,
                          )
                          .join('')}
                      </div>
                    </div>
                  `;
                })()}
              </section>
            </div>

            <div class="left-dock-footer">
              <div class="left-launch-row">
                <button class="btn-modern primary left-play-cta" id="btn-play-selected">
                  <span>${playCtaLabel}</span>
                  <span class="nav-cta-arrow">&#8594;</span>
                </button>
                <button class="top-util-btn online-pill left-online-btn" id="btn-online" title="Online Multiplayer Rally Lobby">
                  <span class="online-badge-dot"></span>Online
                </button>
              </div>

              <div class="left-utils-row">
                <div class="seg-control top-seg" role="group" aria-label="Players">
                  <button class="seg-btn ${this.playerCount === 1 ? 'active' : ''}" id="btn-1p">1P</button>
                  <button class="seg-btn ${this.playerCount === 2 ? 'active' : ''}" id="btn-2p">2P</button>
                </div>
                <button class="top-util-btn" style="flex:1; justify-content:center;" id="btn-title-cam" title="Switch Camera View (V)">${this.cameraLabel()}</button>
                <button class="top-util-btn ${this.rtxEnabled ? 'rtx-active' : ''}" id="btn-title-rtx" title="Toggle Ultra GPU Lighting &amp; Reflections (G)">${this.rtxEnabled ? 'RTX ON' : 'RTX'}</button>
                <button class="top-util-btn ${this.sound.muted ? 'muted' : ''}" id="btn-title-mute" title="Toggle Audio (M)">${this.sound.muted ? SVG_VOL_OFF : SVG_VOL_ON}</button>
              </div>

              <div class="keycap-footer compact-keycaps">
                ${this.playerCount === 1
          ? `
                      <span class="keycap-item"><kbd>WASD</kbd>/<kbd>&#8593;&#8595;&#8592;&#8594;</kbd> Drive</span>
                      <span class="keycap-item"><kbd>Space</kbd> Use Item</span>
                      <span class="keycap-item"><kbd>C</kbd> Drift</span>
                      <span class="keycap-item"><kbd>Shift</kbd> Turbo</span>
                    `
          : `
                      <span class="keycap-item"><strong>P1</strong> <kbd>WASD</kbd> <kbd>Space</kbd> <kbd>C</kbd> <kbd>L-Shift</kbd></span>
                      <span class="keycap-item"><strong>P2</strong> <kbd>&#8593;&#8595;&#8592;&#8594;</kbd> <kbd>Enter</kbd> <kbd>R-Shift</kbd></span>
                    `
        }
              </div>
            </div>
          </aside>

          <button class="drone-hint-pill left-drone-pill" id="btn-drone-launch">
            <span class="pulse-dot"></span>
            Click outside for Full Drone View
          </button>
        </div>
      `;

      const launchSelectedGame = () => {
        const m = this.selectedTitleMode;
        if (m === 'championship') {
          this.startNewGame('championship', 0);
        } else {
          this.startNewGame(m, this.selectedStageIdx);
        }
      };

      el.querySelectorAll<HTMLButtonElement>('[data-title-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const m = btn.dataset.titleMode as TitleGameMode;
          if (!m) return;
          this.selectedTitleMode = m;
          const previewMode = this.getTitleOnlineEquivalent(m);
          const idx = this.getTitlePreviewLocationIdx(m);
          this.setupStage(idx, true, previewMode);
          this.renderer3d.startDroneFlyover(false);
          this.renderOverlay();
        });
      });

      el.querySelectorAll<HTMLButtonElement>('[data-rally-car]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.rallyCar);
          if (!Number.isInteger(idx) || idx < 0 || idx >= RALLY_CAR_CATALOG.length) return;
          this.selectedRallyCarIdx = idx;
          try {
            localStorage.setItem('srs_rally_car_idx', String(idx));
          } catch {
            // Ignore storage errors
          }
          const spec = getCarClassSpec(idx);
          this.sound.setEngineVoice(spec.audioPitch, spec.turboFlutter);
          const gridColors = getGridTeamColors(idx);
          for (const c of this.cars) {
            const clsIdx = (idx + c.id) % RALLY_CAR_CATALOG.length;
            const tCol = gridColors[c.id % 4];
            c.carClassIdx = clsIdx;
            c.teamColor = tCol;
            c.primaryColor = TEAM_COLOR_HEX[tCol];
            if (!c.isHuman) c.name = `CPU ${TEAM_COLOR_LABEL[tCol].toUpperCase()}`;
          }
          this.renderer3d.setSelectedRallyCar(idx);
          this.renderer3d.triggerDroneCarFlyby(0);
          this.renderOverlay();
        });
      });

      el.querySelector('#btn-rule-pure')?.addEventListener('click', () => {
        if (!this.itemsEnabled) return;
        this.itemsEnabled = false;
        try { localStorage.setItem('srs_items_enabled', '0'); } catch { /* ignore */ }
        this.setupStage(this.selectedStageIdx, true, 'race');
        this.renderer3d.startDroneFlyover(false);
        this.renderOverlay();
      });
      el.querySelector('#btn-rule-arcade')?.addEventListener('click', () => {
        if (this.itemsEnabled) return;
        this.itemsEnabled = true;
        try { localStorage.setItem('srs_items_enabled', '1'); } catch { /* ignore */ }
        this.setupStage(this.selectedStageIdx, true, 'race');
        this.renderer3d.startDroneFlyover(false);
        this.renderOverlay();
      });
      el.querySelector('#btn-play-selected')?.addEventListener('click', () => {
        launchSelectedGame();
      });
      el.querySelector('#btn-1p')?.addEventListener('click', () => {
        this.playerCount = 1;
        this.renderOverlay();
      });
      el.querySelector('#btn-2p')?.addEventListener('click', () => {
        this.playerCount = 2;
        this.renderOverlay();
      });
      el.querySelector('#btn-title-cam')?.addEventListener('click', () => {
        this.cycleCameraMode();
      });
      el.querySelector('#btn-title-mute')?.addEventListener('click', () => {
        this.sound.unlock();
        this.sound.toggleMute();
        this.renderOverlay();
      });
      el.querySelector('#btn-title-rtx')?.addEventListener('click', () => {
        this.toggleRtxMode();
      });
      el.querySelector('#btn-online')?.addEventListener('click', () => {
        this.openOnlineLobby();
      });
      el.querySelector('#btn-drone-launch')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setDroneShowcase(true);
      });
      el.onclick = (e: MouseEvent) => {
        // Clicking anywhere outside the menu panels reveals the full unobstructed Drone View!
        const target = e.target as HTMLElement | null;
        if (!target?.closest('.left-unified-dock, button')) {
          this.setDroneShowcase(true);
        }
      };
      el.querySelectorAll<HTMLButtonElement>('.stage-chip[data-stage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.stage ?? 0);
          this.selectedStageIdx = idx;
          this.setupStage(idx, true, this.getTitleOnlineEquivalent());
          this.renderer3d.startDroneFlyover(false);
          this.renderOverlay();
        });
        btn.addEventListener('dblclick', () => {
          const idx = Number(btn.dataset.stage ?? 0);
          this.selectedStageIdx = idx;
          launchSelectedGame();
        });
      });
      return;
    }

    el.classList.remove('title-backdrop');

    if (this.phase === 'online_lobby') {
      this.renderOnlineLobbyOverlay(el);
      return;
    }

    if (this.phase === 'stage_results') {
      const ranked = [...this.cars].sort((a, b) => a.finishOrder - b.finishOrder);
      const rows = ranked
        .map((c, idx) => {
          const ptsGain = STAGE_POINTS[idx] ?? 1;
          const wrGain = STAGE_BONUS_WRENCHES[idx] ?? 1;
          const pClass = idx === 0 ? 'p1' : idx === 1 ? 'p2' : idx === 2 ? 'p3' : '';
          return `
            <tr class="${idx === 0 ? 'podium-1' : ''}">
              <td><span class="pos-badge ${pClass}">${c.finishOrder}</span></td>
              <td><span class="driver-cell"><span class="swatch" style="background:${c.primaryColor}"></span>${escapeHtml(c.name)}</span></td>
              <td>${formatTime(c.bestLapTime)}</td>
              <td><span class="pts-delta">+${ptsGain}</span> <span style="color:var(--text-muted)">(${c.points})</span></td>
              <td><span class="wrench-delta">+${wrGain + c.stageWrenches} W</span></td>
            </tr>
          `;
        })
        .join('');

      const isFinalChampStage =
        this.mode === 'championship' && this.currentStageIdx >= TRACKS.length - 1;
      const isOnlineHost = this.mode === 'online' && this.net.isHost();

      const p1Best = this.cars.find((c) => c.playerSlot === 0)?.bestLapTime ?? this.bestLaps[this.track.def.id] ?? null;
      const stageMedal = computeStageMedal(p1Best, this.track.def.parLapSec);
      const medalBannerHtml = stageMedal
        ? `<div style="margin-top:6px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="medal-pill medal-${stageMedal}">${stageMedal.toUpperCase()} MEDAL</span>
            <span style="font-size:12px; color:var(--text-muted);">Best Lap ${formatTime(p1Best)} &middot; Gold Par ${formatTime(this.track.def.parLapSec)}</span>
          </div>`
        : `<div style="margin-top:6px; font-size:12px; color:var(--text-muted);">
            Gold Par: <strong style="color:#fde047;">${formatTime(this.track.def.parLapSec)}</strong>${p1Best ? ` (${(p1Best - this.track.def.parLapSec).toFixed(1)}s to Gold)` : ''}
          </div>`;

      el.innerHTML = `
        <div class="glass-modal">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow">${this.mode === 'online'
                ? `Online Room ${escapeHtml(this.net.roomCode)} &middot; ${TOTAL_LAPS} Laps`
                : `Stage ${padStage(this.currentStageIdx + 1)} Finish &middot; ${TOTAL_LAPS} Laps`
        }</div>
              <div class="modal-title">${this.track.def.name}</div>
              <div class="modal-sub">${this.track.def.subtitle}</div>
              ${medalBannerHtml}
            </div>
          </div>
          <table class="results-table">
            <thead>
              <tr><th>Pos</th><th>Driver</th><th>Best Lap</th><th>Points</th><th>Wrenches</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="btn-row">
            <button class="btn-modern" id="btn-results-menu">Main Menu</button>
            ${this.mode === 'online'
          ? `<button class="btn-modern secondary" id="btn-online-back-lobby">Back to Lobby</button>
                   ${isOnlineHost ? `<button class="btn-modern primary" id="btn-online-rematch">Race Again &#8594;</button>` : ''}`
          : this.mode === 'championship'
            ? isFinalChampStage
              ? `<button class="btn-modern primary" id="btn-final-podium">Final Standings &#8594;</button>`
              : `<button class="btn-modern primary" id="btn-service-park">Service Park Upgrades &#8594;</button>`
            : `<button class="btn-modern secondary" id="btn-replay">Race Again</button>
                     <button class="btn-modern primary" id="btn-next-single">Next Stage &#8594;</button>`
        }
          </div>
        </div>
      `;

      el.querySelector('#btn-service-park')?.addEventListener('click', () => this.openServicePark());
      el.querySelector('#btn-final-podium')?.addEventListener('click', () => {
        this.phase = 'championship_over';
        this.renderOverlay();
      });
      el.querySelector('#btn-replay')?.addEventListener('click', () => {
        this.startStage(this.currentStageIdx);
      });
      el.querySelector('#btn-next-single')?.addEventListener('click', () => {
        const nextIdx = (this.currentStageIdx + 1) % TRACKS.length;
        this.selectedStageIdx = nextIdx;
        this.startStage(nextIdx);
      });
      el.querySelector('#btn-online-back-lobby')?.addEventListener('click', () => {
        this.net.setReady(false);
        if (this.net.isHost()) {
          this.net.updateRoomSettings({ inRace: false });
          this.net.sendControl({ type: 'return_lobby' });
        }
        this.phase = 'online_lobby';
        this.sound.setMenuMusic(true);
        this.setupStage(this.selectedStageIdx, true);
        this.renderOverlay();
      });
      el.querySelector('#btn-online-rematch')?.addEventListener('click', () => {
        this.startOnlineRaceAsHost();
      });
      el.querySelector('#btn-results-menu')?.addEventListener('click', () => this.enterTitle());
      return;
    }

    if (this.phase === 'service_park') {
      const car = this.cars.find((c) => c.playerSlot === this.shopPlayerSlot) ?? this.cars[0];
      const nextTrack = TRACKS[this.currentStageIdx + 1];

      const playerTabs =
        this.playerCount === 2
          ? `
            <div class="p-tabs">
              <div class="seg-control" style="max-width:340px;">
                <button class="seg-btn ${this.shopPlayerSlot === 0 ? 'active' : ''}" id="tab-p1">P1 Red (${this.cars[0].wrenches}W)</button>
                <button class="seg-btn ${this.shopPlayerSlot === 1 ? 'active' : ''}" id="tab-p2">P2 Blue (${this.cars[1].wrenches}W)</button>
              </div>
            </div>
          `
          : '';

      const cards = UPGRADE_META.map((u) => {
        const lvl = car.upgrades[u.key];
        const canBuy = car.wrenches >= UPGRADE_COST && lvl < MAX_UPGRADE_LVL;
        const pips = Array.from({ length: MAX_UPGRADE_LVL }, (_, i) => `<div class="pip ${i < lvl ? 'filled' : ''}"></div>`).join('');
        return `
          <div class="upgrade-card">
            <div class="upgrade-header">
              <span>${u.label}</span>
              <span class="upgrade-lvl">LV ${lvl}/${MAX_UPGRADE_LVL}</span>
            </div>
            <div class="pip-bar">${pips}</div>
            <div class="upgrade-desc">${u.desc}</div>
            <button class="btn-modern ${canBuy ? 'secondary' : ''}" style="width:100%; padding:8px 12px;" data-upgrade="${u.key}" ${canBuy ? '' : 'disabled'}>
              ${lvl >= MAX_UPGRADE_LVL ? 'Max Level' : `Upgrade · ${UPGRADE_COST} Wrenches`}
            </button>
          </div>
        `;
      }).join('');

      el.innerHTML = `
        <div class="glass-modal wide">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow">Service Park Garage</div>
              <div class="modal-title">Car Setup &amp; Upgrades</div>
              <div class="modal-sub">Next Stage: ${padStage(this.currentStageIdx + 2)} ${nextTrack.name} &mdash; ${nextTrack.subtitle}</div>
            </div>
            <div class="wrench-chip">${car.name} &middot; ${car.wrenches} Wrenches</div>
          </div>
          ${playerTabs}
          <div class="upgrade-grid">${cards}</div>
          <div class="btn-row">
            <button class="btn-modern primary" id="btn-next-stage">Start Stage ${padStage(this.currentStageIdx + 2)}: ${nextTrack.name} &#8594;</button>
          </div>
        </div>
      `;

      el.querySelector('#tab-p1')?.addEventListener('click', () => {
        this.shopPlayerSlot = 0;
        this.renderOverlay();
      });
      el.querySelector('#tab-p2')?.addEventListener('click', () => {
        this.shopPlayerSlot = 1;
        this.renderOverlay();
      });
      el.querySelectorAll<HTMLButtonElement>('[data-upgrade]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.upgrade as UpgradeKey;
          this.buyUpgrade(this.shopPlayerSlot, key);
        });
      });
      el.querySelector('#btn-next-stage')?.addEventListener('click', () => {
        this.startStage(this.currentStageIdx + 1);
      });
      return;
    }

    if (this.phase === 'championship_over') {
      const standings = [...this.cars].sort((a, b) => b.points - a.points);
      const champ = standings[0];
      const rows = standings
        .map((c, i) => {
          const pClass = i === 0 ? 'p1' : i === 1 ? 'p2' : i === 2 ? 'p3' : '';
          return `
            <tr class="${i === 0 ? 'podium-1' : ''}">
              <td><span class="pos-badge ${pClass}">${i + 1}</span></td>
              <td><span class="driver-cell"><span class="swatch" style="background:${c.primaryColor}"></span>${c.name}</span></td>
              <td><span class="pts-delta">${c.points} PTS</span></td>
              <td style="color:var(--text-secondary); font-size:12px;">T:${c.upgrades.tires} &middot; S:${c.upgrades.suspension} &middot; A:${c.upgrades.turbo} &middot; V:${c.upgrades.topSpeed}</td>
            </tr>
          `;
        })
        .join('');

      el.innerHTML = `
        <div class="glass-modal">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow">World Tour Complete</div>
              <div class="modal-title">Championship Podium</div>
              <div class="modal-sub">Winner: ${champ.name} with ${champ.points} points</div>
            </div>
          </div>
          <table class="results-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Driver</th>
                <th>Total Pts</th>
                <th>Final Setup</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="btn-row">
            <button class="btn-modern" id="btn-champ-menu">Main Menu</button>
            <button class="btn-modern primary" id="btn-new-champ">New Championship &#8594;</button>
          </div>
        </div>
      `;

      el.querySelector('#btn-new-champ')?.addEventListener('click', () => this.startNewGame('championship', 0));
      el.querySelector('#btn-champ-menu')?.addEventListener('click', () => this.enterTitle());
    }
  }

  private renderOpenRoomsHtml(): string {
    const rooms = this.net.getPublicRooms();
    if (rooms.length === 0) {
      return `<div style="color:var(--text-muted); font-size:13px; padding:14px 4px; line-height:1.5;">
        Listening on P2P relays for open rooms&hellip;<br/>
        Create a room on the left and share the 4-letter code or invite link!
      </div>`;
    }
    return rooms
      .map((r) => {
        const trackName = TRACKS[r.stageIdx % TRACKS.length]?.name ?? 'Alpine Hairpins';
        const full = r.players >= r.maxPlayers || r.inRace;
        const specCount = r.spectators ?? 0;
        const specTxt = specCount > 0 ? ` &middot; ${specCount} Drone${specCount === 1 ? '' : 's'}` : '';
        return `
          <div class="open-room-row">
            <div>
              <div style="font-weight:700; font-size:14px; color:#f8fafc; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span>${escapeHtml(r.hostName)}'s Room</span>
                <span style="color:#7dd3fc; font-family:'Barlow Condensed',sans-serif; letter-spacing:0.1em;">${escapeHtml(r.code)}</span>
                <span class="online-mode-tag race">🏁 RALLY</span>
              </div>
              <div style="font-size:12px; color:var(--text-muted);">
                ${escapeHtml(trackName)} &middot; ${r.players}/${r.maxPlayers} drivers${specTxt} ${r.inRace ? '&middot; Live' : '&middot; Open'}
              </div>
            </div>
            <div style="display:flex; gap:6px; flex-shrink:0;">
              <button class="btn-modern ${full ? '' : 'secondary'}" style="padding:6px 10px; font-size:12px;" data-join-code="${escapeHtml(r.code)}" ${full ? 'disabled' : ''}>
                ${r.inRace ? 'In Race' : r.players >= r.maxPlayers ? 'Full' : 'Join'}
              </button>
              <button class="btn-modern spec-btn" style="padding:6px 10px; font-size:12px;" data-spectate-code="${escapeHtml(r.code)}" title="Join as Free-Flying Drone Spectator">
                🛸 Spectate
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  private bindOpenRoomButtons(root: Element): void {
    root.querySelectorAll<HTMLButtonElement>('[data-join-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.joinCode ?? '';
        if (code) void this.joinOnlineRoom(code, false, false);
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-spectate-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.spectateCode ?? '';
        if (code) void this.joinOnlineRoom(code, false, true);
      });
    });
  }

  private renderOnlineLobbyOverlay(el: HTMLElement): void {
    const inRoom = this.net.status === 'connected' || this.net.status === 'connecting';

    if (!inRoom) {
      el.innerHTML = `
        <div class="glass-modal wide">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow"><span class="online-badge-dot"></span>Live Online Multiplayer</div>
              <div class="modal-title">Online Rally Lobby</div>
              <div class="modal-sub">Race up to ${MAX_ONLINE_PLAYERS} friends with instant 4-letter room codes &mdash; no account needed</div>
            </div>
          </div>

          ${this.lobbyNotice ? `<div class="lobby-error-banner">${escapeHtml(this.lobbyNotice)}</div>` : ''}

          <div class="lobby-grid">
            <div class="lobby-panel">
              <div class="lobby-panel-title">Your Driver Profile</div>
              <input
                class="lobby-input"
                id="inp-driver-name"
                type="text"
                maxlength="14"
                placeholder="Driver Name"
                value="${escapeHtml(this.driverName)}"
              />

              <div class="lobby-panel-title" style="margin-top:4px;">Create a Room</div>
              <div class="seg-control" role="group">
                <button class="seg-btn ${this.lobbyIsPublic ? 'active' : ''}" id="btn-vis-public">Public Room</button>
                <button class="seg-btn ${!this.lobbyIsPublic ? 'active' : ''}" id="btn-vis-private">Private Code</button>
              </div>
              <button class="btn-modern primary" id="btn-create-room" style="width:100%;">
                Create Room &amp; Get Invite Link &#8594;
              </button>

              <div class="lobby-panel-title" style="margin-top:6px;">Join with Room Code</div>
              <div class="lobby-input-row">
                <input
                  class="lobby-input code-input"
                  id="inp-room-code"
                  type="text"
                  maxlength="6"
                  placeholder="WRC7"
                  value="${escapeHtml(this.lobbyJoinCode)}"
                />
                <button class="btn-modern secondary" id="btn-join-code" style="flex:1;">Join</button>
                <button class="btn-modern spec-btn" id="btn-spectate-code" title="Join room as Free-Flying Drone Spectator">🛸 Spectate</button>
              </div>
            </div>

            <div class="lobby-panel">
              <div class="lobby-panel-title">
                <span>Open Public Rooms</span>
                <span class="lobby-tag ping">Live P2P</span>
              </div>
              <div class="open-rooms-list" id="lobby-open-rooms">
                ${this.renderOpenRoomsHtml()}
              </div>
            </div>
          </div>

          <div class="btn-row">
            <button class="btn-modern" id="btn-lobby-back">Back to Main Menu</button>
          </div>
        </div>
      `;

      const nameInp = el.querySelector<HTMLInputElement>('#inp-driver-name');
      nameInp?.addEventListener('input', () => {
        this.saveDriverName(nameInp.value);
      });

      const codeInp = el.querySelector<HTMLInputElement>('#inp-room-code');
      codeInp?.addEventListener('input', () => {
        this.lobbyJoinCode = sanitizeRoomCode(codeInp.value);
        codeInp.value = this.lobbyJoinCode;
      });
      codeInp?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && this.lobbyJoinCode.length >= 3) {
          void this.joinOnlineRoom(this.lobbyJoinCode, false);
        }
      });

      el.querySelector('#btn-vis-public')?.addEventListener('click', () => {
        this.lobbyIsPublic = true;
        this.renderOverlay();
      });
      el.querySelector('#btn-vis-private')?.addEventListener('click', () => {
        this.lobbyIsPublic = false;
        this.renderOverlay();
      });
      el.querySelector('#btn-create-room')?.addEventListener('click', () => {
        if (nameInp) this.saveDriverName(nameInp.value);
        void this.joinOnlineRoom(generateRoomCode(), true);
      });
      el.querySelector('#btn-join-code')?.addEventListener('click', () => {
        if (nameInp) this.saveDriverName(nameInp.value);
        const code = sanitizeRoomCode(codeInp?.value ?? this.lobbyJoinCode);
        if (code.length < 3) {
          this.lobbyNotice = 'Enter a 4-letter room code to join.';
          this.renderOverlay();
          return;
        }
        void this.joinOnlineRoom(code, false, false);
      });
      el.querySelector('#btn-spectate-code')?.addEventListener('click', () => {
        if (nameInp) this.saveDriverName(nameInp.value);
        const code = sanitizeRoomCode(codeInp?.value ?? this.lobbyJoinCode);
        if (code.length < 3) {
          this.lobbyNotice = 'Enter a 4-letter room code to spectate.';
          this.renderOverlay();
          return;
        }
        void this.joinOnlineRoom(code, false, true);
      });
      el.querySelector('#btn-lobby-back')?.addEventListener('click', () => this.enterTitle());
      this.bindOpenRoomButtons(el);
      return;
    }

    // --- CONNECTED / CONNECTING ROOM LOBBY ---
    const players = this.net.getPlayers();
    const spectators = this.net.getSpectators();
    const settings = this.net.getSettings();
    const isHost = this.net.isHost();
    const selfIsSpectator = this.net.isSelfSpectator();
    const selfPlayer = players.find((p) => p.isSelf);
    const allGuestsReady = players.every((p) => p.isHost || p.ready);
    const connecting = this.net.status === 'connecting';
    const driversFull = players.length >= MAX_ONLINE_PLAYERS && selfIsSpectator;
    const liveRaceJoinable =
      !connecting && settings.inRace && Boolean(settings.activeSlots && settings.activeSlots.length > 0);

    const seatCards: string[] = [];
    for (let s = 0; s < MAX_ONLINE_PLAYERS; s++) {
      const p = players[s];
      if (p) {
        const liv = LIVERIES[p.livery % LIVERIES.length];
        const liveryPicker = p.isSelf
          ? `<div class="livery-picker">
              ${LIVERIES.map(
            (l, idx) =>
              `<button class="livery-dot-btn ${p.livery === idx ? 'active' : ''}" data-livery="${idx}" style="background:${l.hex};" title="${l.name}"></button>`,
          ).join('')}
            </div>`
          : '';
        seatCards.push(`
          <div class="lobby-seat-card ${p.isSelf ? 'self' : ''}">
            <div class="lobby-seat-left">
              <span class="swatch" style="background:${liv.hex}; width:14px; height:14px;"></span>
              <div>
                <div class="lobby-seat-name">
                  ${escapeHtml(p.name)}${p.isSelf ? ' <span style="color:#7dd3fc; font-weight:500;">(You)</span>' : ''}
                </div>
                <div style="display:flex; gap:5px; margin-top:3px;">
                  ${p.isHost ? `<span class="lobby-tag host">Host</span>` : ''}
                  ${p.isHost
            ? ''
            : p.ready
              ? `<span class="lobby-tag ready">Ready</span>`
              : `<span class="lobby-tag wait">Not Ready</span>`
          }
                  ${!p.isSelf && p.pingMs !== null
            ? `<span class="lobby-tag ping">${p.pingMs} ms</span>`
            : ''
          }
                </div>
              </div>
            </div>
            ${liveryPicker}
          </div>
        `);
      } else {
        seatCards.push(`
          <div class="lobby-seat-card empty">
            <div class="lobby-seat-left">
              <span class="swatch" style="background:rgba(148,163,184,0.35); width:14px; height:14px;"></span>
              <div style="font-size:13px; color:var(--text-muted);">
                ${settings.aiFill ? `Open Seat (AI Fill if empty)` : `Open Seat &mdash; Share code ${escapeHtml(this.net.roomCode)}`}
              </div>
            </div>
          </div>
        `);
      }
    }

    const stageBtns = TRACKS.map(
      (t, idx) => `
        <button class="lobby-stage-btn ${settings.stageIdx % TRACKS.length === idx ? 'selected' : ''}" data-lobby-stage="${idx}" ${isHost ? '' : 'disabled'}>
          ${padStage(idx + 1)} ${escapeHtml(t.name)}
        </button>
      `,
    ).join('');

    const curStage = TRACKS[settings.stageIdx % TRACKS.length] ?? TRACKS[0];
    const waitingForHost = this.net.isWaitingForHost();
    const relayStats = this.net.getRelayStats();
    const connBadge = relayStats.open > 0 ? 'Online' : 'Reconnecting…';
    const specSuffix = spectators.length > 0 ? ` · ${spectators.length} Drone${spectators.length === 1 ? '' : 's'}` : '';
    const statusLine = connecting
      ? 'Connecting to Rally Relay…'
      : waitingForHost
        ? `Connecting to Host in ${escapeHtml(this.net.roomCode)}… · ${connBadge}`
        : `${settings.isPublic ? 'Public Room' : 'Private Room'} · ${players.length}/${MAX_ONLINE_PLAYERS} Drivers${specSuffix} · ${connBadge}`;

    const spectatorStripHtml =
      spectators.length > 0
        ? `
          <div class="lobby-spectator-strip">
            <span class="lobby-spec-label">🛸 Drone Spectators</span>
            <div class="lobby-spec-chips">
              ${spectators
          .map(
            (sp) => `
                    <span class="lobby-spec-chip ${sp.isSelf ? 'self' : ''}">
                      ${escapeHtml(sp.name)}${sp.isSelf ? ' (You)' : ''}${sp.isHost ? ' · Host' : ''}
                    </span>
                  `,
          )
          .join('')}
            </div>
          </div>
        `
        : '';

    el.innerHTML = `
      <div class="glass-modal wide">
        <div class="room-code-banner">
          <div>
            <div class="modal-eyebrow" style="margin-bottom:2px;">
              <span class="online-badge-dot"></span>${statusLine}
            </div>
            <div class="room-code-big">${escapeHtml(this.net.roomCode)}</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <button class="btn-modern secondary" id="btn-copy-invite" style="padding:8px 14px; font-size:13px;">
              ${escapeHtml(this.copyLinkLabel)}
            </button>
          </div>
        </div>

        ${this.lobbyNotice ? `<div class="lobby-error-banner" style="margin-top:10px;">${escapeHtml(this.lobbyNotice)}</div>` : ''}
        ${waitingForHost && this.net.hostWaitTimedOut
        ? `<div class="lobby-error-banner" style="margin-top:10px; display:flex; align-items:center; justify-content:space-between; gap:12px; background:rgba(245,158,11,0.16); border-color:rgba(245,158,11,0.45); color:#fef3c7;">
                <span>Still searching for Host in <strong>${escapeHtml(this.net.roomCode)}</strong>. Keep the host tab open on the same version, or take over as Host.</span>
                <button class="mini-btn" id="btn-claim-host" style="flex-shrink:0;">Become Host</button>
              </div>`
        : ''
      }

        <div class="lobby-grid">
          <div class="lobby-panel">
            <div class="lobby-panel-title">
              <span>Your Role</span>
              <span>${selfIsSpectator ? 'Free-Fly Drone Cam' : 'Driving on Grid'}</span>
            </div>
            <div class="seg-control" role="group" aria-label="Role">
              <button class="seg-btn ${!selfIsSpectator ? 'active' : ''}" id="btn-role-driver" ${driversFull ? 'disabled title="Driver seats full"' : ''}>
                🏎️ Driver
              </button>
              <button class="seg-btn ${selfIsSpectator ? 'active' : ''}" id="btn-role-spectator">
                🛸 Drone Spectator
              </button>
            </div>

            <div class="lobby-panel-title" style="margin-top:4px;">
              <span>Starting Grid (${players.length}/${MAX_ONLINE_PLAYERS} Human)</span>
              <span>${settings.aiFill || players.length === 0 ? '4 Cars w/ AI' : 'Humans Only'}</span>
            </div>
            <div class="lobby-seat-list">${seatCards.join('')}</div>
            ${spectatorStripHtml}
          </div>

          <div class="lobby-panel">
            <div class="lobby-panel-title">
              <span>Rally Stage (${TRACKS.length})</span>
              <span>${isHost ? 'Host Controls' : 'Host Picks'}</span>
            </div>
            <div class="lobby-stage-grid">${stageBtns}</div>
            <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">
              ${escapeHtml(curStage.subtitle)}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:auto; padding-top:6px; border-top:1px solid rgba(255,255,255,0.08); gap:8px;">
              <span style="font-size:13px; color:#e2e8f0; font-weight:600;">Ruleset</span>
              <button class="mini-btn" id="btn-toggle-items" ${isHost ? '' : 'disabled'}>
                ${settings.itemsEnabled ? 'Arcade Items' : 'Pure Rally'}
              </button>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; padding-top:6px; border-top:1px solid rgba(255,255,255,0.08); gap:8px;">
              <span style="font-size:13px; color:#e2e8f0; font-weight:600;">Fill Empty Slots with AI</span>
              <button class="mini-btn" id="btn-toggle-aifill" ${isHost ? '' : 'disabled'}>
                ${settings.aiFill ? 'AI Fill: ON' : 'AI Fill: OFF'}
              </button>
            </div>
          </div>
        </div>

        <div class="btn-row">
          <button class="btn-modern" id="btn-leave-room">Leave Room</button>
          ${liveRaceJoinable
        ? `<button class="btn-modern spec-btn" id="btn-join-live-spec">
                  🛸 Race Live &mdash; Fly Drone Spectator &#8594;
                </button>`
        : isHost
          ? `<button class="btn-modern primary" id="btn-start-online" ${connecting ? 'disabled' : ''}>
                    ${selfIsSpectator
            ? 'Start Race (Fly Drone) &#8594;'
            : allGuestsReady
              ? 'Start Race &#8594;'
              : 'Start Race Anyway &#8594;'
          }
                  </button>`
          : waitingForHost
            ? `<button class="btn-modern" disabled>Waiting for Host…</button>`
            : selfIsSpectator
              ? `<button class="btn-modern spec-btn" disabled>🛸 Ready as Drone Spectator</button>`
              : `<button class="btn-modern ${selfPlayer?.ready ? 'secondary' : 'primary'}" id="btn-toggle-ready" ${connecting ? 'disabled' : ''}>
                        ${selfPlayer?.ready ? 'Ready ✓ (Click to Cancel)' : 'Ready Up ✓'}
                      </button>`
      }
        </div>
      </div>
    `;

    el.querySelector('#btn-claim-host')?.addEventListener('click', () => {
      this.net.claimHostNow();
    });

    el.querySelector('#btn-copy-invite')?.addEventListener('click', () => {
      const shareUrl = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(this.net.roomCode)}`;
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(shareUrl).then(() => {
          this.copyLinkLabel = 'Link Copied ✓';
          if (this.phase === 'online_lobby') this.renderOverlay();
          window.setTimeout(() => {
            this.copyLinkLabel = 'Copy Invite Link';
            if (this.phase === 'online_lobby') this.renderOverlay();
          }, 2200);
        });
      }
    });

    el.querySelectorAll<HTMLButtonElement>('[data-livery]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const liv = Number(btn.dataset.livery ?? 0);
        this.net.setLivery(liv);
      });
    });

    el.querySelectorAll<HTMLButtonElement>('[data-lobby-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.net.isHost()) return;
        const idx = Number(btn.dataset.lobbyStage ?? 0);
        this.selectedStageIdx = idx;
        this.setupStage(idx, true, 'race');
        this.net.updateRoomSettings({ gameMode: 'race', stageIdx: idx });
      });
    });

    el.querySelector('#btn-toggle-items')?.addEventListener('click', () => {
      if (!this.net.isHost()) return;
      const next = !this.net.getSettings().itemsEnabled;
      this.net.updateRoomSettings({ itemsEnabled: next });
      this.setupStage(this.selectedStageIdx, true, 'race');
    });

    el.querySelector('#btn-toggle-aifill')?.addEventListener('click', () => {
      if (!this.net.isHost()) return;
      this.net.updateRoomSettings({ aiFill: !this.net.getSettings().aiFill });
    });

    el.querySelector('#btn-role-driver')?.addEventListener('click', () => {
      this.pendingSpectateJoin = false;
      this.net.setSpectator(false);
    });

    el.querySelector('#btn-role-spectator')?.addEventListener('click', () => {
      this.net.setSpectator(true);
    });

    el.querySelector('#btn-join-live-spec')?.addEventListener('click', () => {
      const s = this.net.getSettings();
      if (s.inRace && s.activeSlots && s.activeSlots.length > 0) {
        this.net.setSpectator(true);
        this.launchOnlineRace(s.raceId, s.stageIdx, s.activeSlots, true, s.gameMode ?? 'race');
      }
    });

    el.querySelector('#btn-toggle-ready')?.addEventListener('click', () => {
      this.net.setReady(!selfPlayer?.ready);
    });

    el.querySelector('#btn-start-online')?.addEventListener('click', () => {
      this.startOnlineRaceAsHost();
    });

    el.querySelector('#btn-leave-room')?.addEventListener('click', () => {
      void this.leaveOnlineRoom(false);
    });
  }

  destroy(): void {
    cancelAnimationFrame(this.rafId);
    this.net.destroy();
  }
}
