import { LIVERIES } from './art/spriteAtlas';
import { SoundEngine } from './audio/soundEngine';
import { SURFACES } from './config/surfaces';
import { computeAIInput } from './engine/ai';
import { ParticleSystem } from './engine/particles';
import {
  createEmptyEvents,
  repairCarFull,
  resolveCarCollisions,
  stepCarPhysics,
  updateCarDebris,
  updateTornado,
  updateTrackProps,
  updateWrenches,
} from './engine/physics';
import { InputManager } from './input/inputManager';
import { RaceHUD } from './render/raceHud';
import { GameRenderer, RenderContextState } from './render/renderer';
import { Renderer3D } from './render3d/renderer3d';
import { bakeTrack } from './tracks/trackBaker';
import { TRACKS } from './tracks/trackDefinitions';
import {
  BakedTrack,
  CameraMode,
  CarDebrisPiece,
  CarState,
  CarUpgrades,
  createFreshDamage,
  createFreshSuspension,
  FIXED_DT,
  GameMode,
  GamePhase,
  GhostSample,
  PlayerCount,
  SurfaceType,
  TornadoHazard,
  TOTAL_LAPS,
  TrackPropState,
  WrenchPickup,
} from './types';

const BEST_LAPS_KEY = 'super_rally_sprint_best_laps_v1';
const STAGE_POINTS = [10, 6, 4, 2];
const STAGE_BONUS_WRENCHES = [3, 2, 1, 1];
const UPGRADE_COST = 2;
const MAX_UPGRADE_LVL = 5;

type UpgradeKey = keyof CarUpgrades;

const UPGRADE_META: Array<{ key: UpgradeKey; label: string; desc: string }> = [
  { key: 'tires', label: 'TIRES & GRIP', desc: 'Sharper turn-in & tighter drifts on gravel, wet & snow' },
  { key: 'suspension', label: 'MUD SUSPENSION', desc: 'Cuts bogging in deep mud pits & river crossings' },
  { key: 'turbo', label: 'TURBO ACCEL', desc: 'Explosive hairpin exits & quicker crash recovery' },
  { key: 'topSpeed', label: 'TOP SPEED', desc: 'Higher straightaway velocity on tarmac & gravel' },
];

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
  private readonly particles: ParticleSystem;
  private readonly sound: SoundEngine;
  private readonly input: InputManager;
  private readonly overlay: HTMLElement;

  private readonly trackCache = new Map<string, BakedTrack>();
  private readonly ghostCache = new Map<string, { lapTime: number; samples: GhostSample[] }>();
  private bestLaps: Record<string, number> = {};

  private currentLapGhost: GhostSample[] = [];
  private lastLapDelta: number | null = null;
  private lapToast: { text: string; good: boolean; timer: number } | null = null;

  private phase: GamePhase = 'title';
  private droneShowcase = false;
  private mode: GameMode = 'championship';
  private cameraMode: CameraMode = 'chase3d';
  private playerCount: PlayerCount = 1;
  private selectedStageIdx = 0;
  private currentStageIdx = 0;
  private shopPlayerSlot: 0 | 1 = 0;

  private track!: BakedTrack;
  private cars: CarState[] = [];
  private wrenches: WrenchPickup[] = [];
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
    this.raceHud = new RaceHUD();
    this.particles = new ParticleSystem();
    this.sound = new SoundEngine();
    this.input = new InputManager((code) => this.handleGlobalKey(code));

    // Smooth mouse-wheel 3D zoom-out <-> zoom-in between Chase Cam & 3D Overview!
    window.addEventListener(
      'wheel',
      (e: WheelEvent) => {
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
    this.syncCameraVisibility();

    // Unlock audio cleanly on any pointer/key interaction
    window.addEventListener('pointerdown', () => this.sound.unlock(), { passive: true });
    window.addEventListener('keydown', () => this.sound.unlock(), { passive: true });

    // Start in live attract mode on Stage 0!
    this.enterTitle();
    this.lastFrameMs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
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

  private getBakedTrack(stageIdx: number): BakedTrack {
    const def = TRACKS[stageIdx % TRACKS.length];
    const cached = this.trackCache.get(def.id);
    if (cached) return cached;
    const baked = bakeTrack(def);
    this.trackCache.set(def.id, baked);
    return baked;
  }

  private createFreshCars(attractMode: boolean, solo = false): CarState[] {
    const aiSkills = [0.98, 0.97, 0.93, 0.89];
    const indices = solo ? [0] : [0, 1, 2, 3];
    return indices.map((i) => {
      const liv = LIVERIES[i];
      const isHuman = !attractMode && (i === 0 || (!solo && i === 1 && this.playerCount === 2));
      const slot: 0 | 1 | null = isHuman ? (i as 0 | 1) : null;
      return {
        id: i,
        name: isHuman ? (i === 0 ? 'P1 RED' : 'P2 BLUE') : `CPU ${liv.name}`,
        isHuman,
        playerSlot: slot,
        liveryIndex: i,
        primaryColor: liv.hex,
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
        wrenches: attractMode ? 0 : 2, // Start with 2 starter wrenches or earn during stage 1!
        stageWrenches: 0,
        upgrades: {
          tires: solo ? 1 : 0,
          suspension: solo ? 1 : 0,
          turbo: solo ? 1 : 0,
          topSpeed: solo ? 1 : 0,
        },
        damage: createFreshDamage(),
        suspension: createFreshSuspension(),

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
      const g = gridOffsets[i];
      const idx = (n - g.backNodes) % n;
      const node = nodes[idx];
      car.x = node.x + node.nx * g.side * node.halfWidth;
      car.y = node.y + node.ny * g.side * node.halfWidth;
      car.prevX = car.x;
      car.prevY = car.y;
      car.vx = 0;
      car.vy = 0;
      car.angle = Math.atan2(node.ty, node.tx);
      car.prevAngle = car.angle;
      car.angularVel = 0;
      car.layer = node.bridge ? 1 : 0;
      car.z = 0;
      car.prevZ = 0;
      car.vz = 0;
      car.currentSurface = node.surface;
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
      car.finished = false;
      car.finishTime = 0;
      car.finishOrder = 0;
      car.lastNodeIdx = idx;
      car.checkpointStage = 0;
      car.totalProgress = -g.backNodes / n;
      car.lapStartTime = 0;
      car.bestLapTime = null;
      car.lastLapTime = null;
      car.stageWrenches = 0;
      car.aiStuckTimer = 0;
      car.aiPaceMult = car.aiSkill;
      repairCarFull(car);
      car.aiMistakeTimer = 0;
      car.aiMistakeKind = 'none';
    });
  }

  private setupStage(stageIdx: number, attractMode = false): void {
    this.currentStageIdx = stageIdx;
    this.track = this.getBakedTrack(stageIdx);
    this.particles.reset(this.track.def.weather);
    this.raceTime = 0;
    this.finishCounter = 0;
    this.postFinishTimer = 0;
    this.shakeAmount = 0;
    this.currentLapGhost = [];
    this.lastLapDelta = null;
    this.lapToast = null;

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
    this.wrenches = isTimeTrial
      ? []
      : this.track.wrenchSpots.map((spot, i) => ({
        x: spot.x,
        y: spot.y,
        layer: spot.layer,
        active: true,
        respawnTimer: 0,
        spinPhase: i * 1.6,
      }));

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

  private syncCameraVisibility(): void {
    const show3D = (this.phase === 'title' && this.droneShowcase) || this.cameraMode !== 'retro2d';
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
    this.phase = 'title';
    this.droneShowcase = false;
    this.mode = 'championship';
    this.syncCameraVisibility();
    this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);
    this.sound.setMenuMusic(true);
    this.setupStage(this.selectedStageIdx, true);
    this.renderOverlay();
  }

  private setDroneShowcase(active: boolean): void {
    if (this.phase !== 'title') return;
    this.droneShowcase = active;
    this.syncCameraVisibility();
    if (active) {
      this.sound.unlock();
      this.renderer3d.startDroneFlyover();
    }
    this.renderOverlay();
  }

  private startNewGame(mode: GameMode, stageIdx: number): void {
    this.sound.unlock();
    this.mode = mode;
    this.cars = this.createFreshCars(false, mode === 'timetrial');
    this.startStage(stageIdx);
  }

  private startStage(stageIdx: number): void {
    this.droneShowcase = false;
    this.sound.setMenuMusic(false);
    this.setupStage(stageIdx, false);
    this.syncCameraVisibility();
    this.phase = 'stage_intro';
    this.phaseTimer = 1.65;
    this.lastCountdownShown = -1;
    this.renderOverlay();
  }

  private handleGlobalKey(code: string): void {
    if (this.phase === 'title' && this.droneShowcase) {
      if (code === 'Escape' || code === 'Enter' || code === 'Space') {
        this.setDroneShowcase(false);
        return;
      }
      if (code === 'ArrowRight' || code === 'KeyD') {
        this.selectedStageIdx = (this.selectedStageIdx + 1) % TRACKS.length;
        this.setupStage(this.selectedStageIdx, true);
        this.renderer3d.startDroneFlyover();
        this.renderOverlay();
        return;
      }
      if (code === 'ArrowLeft' || code === 'KeyA') {
        this.selectedStageIdx = (this.selectedStageIdx - 1 + TRACKS.length) % TRACKS.length;
        this.setupStage(this.selectedStageIdx, true);
        this.renderer3d.startDroneFlyover();
        this.renderOverlay();
        return;
      }
    }
    if (code === 'KeyM') {
      this.sound.toggleMute();
      if (this.phase === 'racing') {
        this.raceHud.syncButtons(this.cameraMode, this.sound.muted);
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
      this.startStage(this.currentStageIdx);
    } else if (code === 'Escape' && this.phase !== 'title') {
      this.enterTitle();
    }
  }

  private finishStage(): void {
    this.phase = 'stage_results';
    this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false);

    // Rank all 4 cars (finished cars by finishTime, unfinished by totalProgress)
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

    if (this.phase === 'title') {
      // Live AI attract-mode race behind the menu!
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
      // Let the player rev the cammed Group-B rally engine right on the starting grid!
      const p1In = this.input.getPlayerInput(0, this.mode === 'timetrial' ? 1 : this.playerCount);
      const revSpd = p1In.up || p1In.boost ? 78 : 0;
      this.sound.updateDrivingAudio(true, revSpd, 0, SurfaceType.Tarmac, false, p1In.boost, p1In.up || p1In.boost, true);
      const val = Math.ceil(this.phaseTimer / 0.8);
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

      const events = createEmptyEvents();
      const isTimeTrial = this.mode === 'timetrial';
      const speedScale = this.cameraMode === 'chase3d' ? 1.18 : 1.14;
      const accelScale = 0.96;

      for (const car of this.cars) {
        const ctrl =
          car.isHuman && !car.finished
            ? this.input.getPlayerInput(car.playerSlot as 0 | 1, isTimeTrial ? 1 : this.playerCount)
            : computeAIInput(car, this.cars, this.track, this.wrenches, dt, events, speedScale, this.tornado);
        stepCarPhysics(car, ctrl, this.track, this.particles, dt, this.raceTime, events, isTimeTrial, speedScale, accelScale, this.debris);
      }

      if (isTimeTrial && this.cars[0]) {
        const p1 = this.cars[0];
        // Record ghost frame for current lap (capped at ~120s per lap)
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
      updateTornado(this.tornado, this.track, this.cars, this.particles, dt, events);
      this.particles.update(dt);

      if (events.screenShake > 0) {
        this.shakeAmount = Math.max(this.shakeAmount, events.screenShake);
      }

      // Trigger SFX from physics events
      for (const hit of events.wallHit) {
        if (hit.isHuman) this.sound.playWallHit(hit.impact);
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
        if (bf.isHuman) this.sound.playBackfire();
      }
      for (const cr of events.crash) {
        if (cr.isHuman) this.sound.playCrash();
      }
      for (const wr of events.wrenchPicked) {
        if (wr.isHuman) this.sound.playWrench();
      }
      for (const rp of events.rampLaunch) {
        if (rp.isHuman) this.sound.playRamp();
      }
      for (const oil of events.oilSpin) {
        if (oil.isHuman) this.sound.playOilSpin();
      }
      for (const lap of events.lapCompleted) {
        if (lap.isHuman) {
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
          this.saveBestLap(trackId, lap.lapTime);
          this.sound.playLap(lap.finished || (isTimeTrial && (prevBest === null || lap.lapTime < prevBest)));
        }
        if (lap.finished) {
          this.finishCounter += 1;
        }
      }

      // Continuous driving audio driven by P1 with live throttle, 2WD rear-wheel contact & turbo state!
      const p1 = this.cars.find((c) => c.playerSlot === 0);
      if (p1 && p1.crashTimer <= 0 && p1.respawnTimer <= 0) {
        const spd = Math.hypot(p1.vx, p1.vy);
        this.sound.updateDrivingAudio(
          true,
          spd,
          p1.driftIntensity,
          p1.currentSurface,
          p1.z > 0.8,
          p1.boosting,
          p1.suspension.throttleActive,
          p1.suspension.rearGrounded,
        );
      } else {
        this.sound.updateDrivingAudio(false, 0, 0, SurfaceType.Tarmac, false, false, false, true);
      }

      // End stage once all human players finish (never auto-ends in endless Time Trial!)
      if (!isTimeTrial) {
        const humans = this.cars.filter((c) => c.isHuman);
        const allHumansFinished = humans.every((c) => c.finished);
        if (allHumansFinished) {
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

    const countdownValue =
      this.phase === 'countdown'
        ? Math.max(0, Math.min(3, Math.ceil(this.phaseTimer / 0.8)))
        : null;

    let ghostPose: GhostSample | null = null;
    if (this.mode === 'timetrial' && this.phase === 'racing' && this.cars[0]) {
      const ghost = this.ghostCache.get(this.track.def.id);
      if (ghost && ghost.samples.length > 0) {
        const lapElapsed = Math.max(0, this.raceTime - this.cars[0].lapStartTime);
        const frameIdx = Math.floor(lapElapsed / FIXED_DT) % ghost.samples.length;
        ghostPose = ghost.samples[frameIdx];
      }
    }

    const renderState: RenderContextState = {
      track: this.track,
      cars: this.cars,
      wrenches: this.wrenches,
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
      savedBestLap: this.bestLaps[this.track.def.id] ?? null,
      lastLapDelta: this.lastLapDelta,
      lapToast: this.lapToast,
      interpAlpha: Math.max(0, Math.min(1, this.accumulator / FIXED_DT)),
    };

    if (this.phase === 'title') {
      if (this.droneShowcase || this.cameraMode !== 'retro2d') {
        this.renderer3d.render(
          renderState,
          this.cameraMode,
          this.playerCount,
          rawDt || FIXED_DT,
          this.droneShowcase,
          true,
        );
        this.renderer.clearHUD();
      } else {
        this.renderer.render(renderState);
      }
    } else if (this.cameraMode === 'retro2d') {
      this.renderer.render(renderState);
      if (this.phase === 'racing') {
        this.raceHud.update(renderState, this.cameraMode, this.playerCount);
      }
    } else {
      // Full-bleed edge-to-edge 3D viewport with crisp native-resolution HTML broadcast HUD!
      this.renderer3d.render(renderState, this.cameraMode, this.playerCount, rawDt || FIXED_DT, false, true);
      this.renderer.clearHUD();
      if (this.phase === 'racing') {
        this.raceHud.update(renderState, this.cameraMode, this.playerCount);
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
          onToggleMute: () => {
            this.sound.toggleMute();
            this.raceHud.syncButtons(this.cameraMode, this.sound.muted);
          },
          onRestart: () => this.startStage(this.currentStageIdx),
          onMenu: () => this.enterTitle(),
        },
      );
      return;
    }

    this.raceHud.unmount();

    if (this.phase === 'stage_intro') {
      el.classList.remove('interactive', 'title-backdrop', 'drone-backdrop');
      el.onclick = null;
      const prefix =
        this.mode === 'timetrial'
          ? 'Time Trial · Solo Practice'
          : `Stage 0${this.currentStageIdx + 1} / 0${TRACKS.length}`;
      el.innerHTML = `
        <div class="banner-toast">
          <div class="banner-eyebrow">${prefix}</div>
          <div class="banner-stage">${this.track.def.name}</div>
          <div class="banner-sub">${this.mode === 'timetrial' ? 'Unlimited Laps · Best-Lap Ghost Active' : this.track.def.subtitle}</div>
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
          <span class="drone-title">Drone Cam &middot; 0${this.selectedStageIdx + 1} ${this.track.def.name}</span>
          <button class="mini-btn" id="btn-drone-next" title="Next Stage (→)">&#8594;</button>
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
        this.setupStage(this.selectedStageIdx, true);
        this.renderer3d.startDroneFlyover();
        this.renderOverlay();
      });
      el.querySelector('#btn-drone-next')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectedStageIdx = (this.selectedStageIdx + 1) % TRACKS.length;
        this.setupStage(this.selectedStageIdx, true);
        this.renderer3d.startDroneFlyover();
        this.renderOverlay();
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
      const curStage = TRACKS[this.selectedStageIdx] ?? TRACKS[0];
      const curBest = this.bestLaps[curStage.id] ?? null;

      const stageChips = TRACKS.map(
        (t, idx) => `
          <button class="stage-chip ${idx === this.selectedStageIdx ? 'selected' : ''}" data-stage="${idx}">
            <span class="stage-chip-num">0${idx + 1}</span>
            <span class="stage-chip-name">${t.name}</span>
          </button>
        `,
      ).join('');

      el.innerHTML = `
        <div class="title-screen">
          <aside class="title-dock">
            <div class="brand-header">
              <div class="brand-eyebrow">World Rally Championship</div>
              <div class="brand-title">SUPER <span>RALLY</span></div>
              <div class="brand-sub">Mixed-surface hills, crests &amp; gravel drift action</div>
            </div>

            <div class="mode-stack">
              <button class="nav-cta primary" id="btn-championship">
                <span class="nav-cta-text">
                  <span class="nav-cta-title">Championship</span>
                  <span class="nav-cta-desc">6-stage tour &middot; Service Park upgrades</span>
                </span>
                <span class="nav-cta-arrow">&#8594;</span>
              </button>

              <button class="nav-cta" id="btn-single">
                <span class="nav-cta-text">
                  <span class="nav-cta-title">Single Stage</span>
                  <span class="nav-cta-desc">4-lap race on ${curStage.name}</span>
                </span>
                <span class="nav-cta-arrow">&#8594;</span>
              </button>

              <button class="nav-cta" id="btn-timetrial">
                <span class="nav-cta-text">
                  <span class="nav-cta-title">Time Trial</span>
                  <span class="nav-cta-desc">Solo practice &middot; Best-lap ghost car</span>
                </span>
                <span class="nav-cta-arrow">&#8594;</span>
              </button>
            </div>

            <div class="settings-group">
              <div class="seg-row">
                <div class="seg-control" role="group" aria-label="Players">
                  <button class="seg-btn ${this.playerCount === 1 ? 'active' : ''}" id="btn-1p">1 Player</button>
                  <button class="seg-btn ${this.playerCount === 2 ? 'active' : ''}" id="btn-2p">2P Split</button>
                </div>
              </div>
              <div class="seg-row">
                <button class="icon-pill-btn" style="flex:1;" id="btn-title-cam" title="Switch Camera View (V)">
                  Camera: ${this.cameraLabel()}
                </button>
                <button class="icon-pill-btn ${this.sound.muted ? 'muted' : ''}" id="btn-title-mute" title="Toggle Audio (M)">
                  ${this.sound.muted ? 'Audio Off' : 'Audio On'}
                </button>
              </div>
            </div>

            <div class="keycap-footer">
              ${
                this.playerCount === 1
                  ? `
                    <span class="keycap-item"><kbd>WASD</kbd> / <kbd>&#8593;&#8595;&#8592;&#8594;</kbd> Drive</span>
                    <span class="keycap-item"><kbd>Space</kbd> Drift</span>
                    <span class="keycap-item"><kbd>Shift</kbd> Turbo</span>
                    <span class="keycap-item"><kbd>Z</kbd> / <kbd>Scroll</kbd> Zoom</span>
                  `
                  : `
                    <span class="keycap-item"><strong>P1</strong> <kbd>WASD</kbd> <kbd>Space</kbd> <kbd>L-Shift</kbd></span>
                    <span class="keycap-item"><strong>P2</strong> <kbd>&#8593;&#8595;&#8592;&#8594;</kbd> <kbd>Enter</kbd> <kbd>R-Shift</kbd></span>
                  `
              }
            </div>
          </aside>

          <section class="title-right-col">
            <button class="drone-hint-pill" id="btn-drone-launch">
              <span class="pulse-dot"></span>
              Click track for Drone Flyover
            </button>

            <div class="stage-strip-wrap">
              <div class="stage-spotlight">
                <div class="stage-spotlight-left">
                  <div class="stage-code">Stage 0${this.selectedStageIdx + 1} of 0${TRACKS.length}</div>
                  <div class="stage-spotlight-name">${curStage.name}</div>
                  <div class="stage-spotlight-sub">${curStage.subtitle}</div>
                </div>
                <div class="stage-spotlight-meta">
                  <div class="stage-best-badge"><span>BEST</span>${formatTime(curBest)}</div>
                  <div class="stage-tags">${this.renderSurfacePills(curStage.featuredSurfaces)}</div>
                </div>
              </div>
              <div class="stage-selector-grid">${stageChips}</div>
            </div>
          </section>
        </div>
      `;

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
      el.querySelector('#btn-championship')?.addEventListener('click', () => {
        this.startNewGame('championship', 0);
      });
      el.querySelector('#btn-single')?.addEventListener('click', () => {
        this.startNewGame('single', this.selectedStageIdx);
      });
      el.querySelector('#btn-timetrial')?.addEventListener('click', () => {
        this.startNewGame('timetrial', this.selectedStageIdx);
      });
      el.querySelector('#btn-drone-launch')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setDroneShowcase(true);
      });
      el.onclick = (e: MouseEvent) => {
        // Clicking anywhere on the open live track outside the dock/stage bar launches Drone Flyover!
        const target = e.target as HTMLElement | null;
        if (
          target === el ||
          target?.classList.contains('title-screen') ||
          target?.classList.contains('title-right-col')
        ) {
          this.setDroneShowcase(true);
        }
      };
      el.querySelectorAll<HTMLButtonElement>('.stage-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.stage ?? 0);
          this.selectedStageIdx = idx;
          this.setupStage(idx, true);
          this.renderOverlay();
        });
      });
      return;
    }

    el.classList.remove('title-backdrop');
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
              <td><span class="driver-cell"><span class="swatch" style="background:${c.primaryColor}"></span>${c.name}</span></td>
              <td>${formatTime(c.bestLapTime)}</td>
              <td><span class="pts-delta">+${ptsGain}</span> <span style="color:var(--text-muted)">(${c.points})</span></td>
              <td><span class="wrench-delta">+${wrGain + c.stageWrenches} W</span></td>
            </tr>
          `;
        })
        .join('');

      const isFinalChampStage =
        this.mode === 'championship' && this.currentStageIdx >= TRACKS.length - 1;

      el.innerHTML = `
        <div class="glass-modal">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow">Stage 0${this.currentStageIdx + 1} Finish &middot; ${TOTAL_LAPS} Laps</div>
              <div class="modal-title">${this.track.def.name}</div>
              <div class="modal-sub">${this.track.def.subtitle}</div>
            </div>
          </div>
          <table class="results-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Driver</th>
                <th>Best Lap</th>
                <th>Points</th>
                <th>Wrenches</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="btn-row">
            <button class="btn-modern" id="btn-results-menu">Main Menu</button>
            ${
              this.mode === 'championship'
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
      el.querySelector('#btn-replay')?.addEventListener('click', () => this.startStage(this.currentStageIdx));
      el.querySelector('#btn-next-single')?.addEventListener('click', () => {
        const nextIdx = (this.currentStageIdx + 1) % TRACKS.length;
        this.selectedStageIdx = nextIdx;
        this.startStage(nextIdx);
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
              <div class="modal-sub">Next Stage: 0${this.currentStageIdx + 2} ${nextTrack.name} &mdash; ${nextTrack.subtitle}</div>
            </div>
            <div class="wrench-chip">${car.name} &middot; ${car.wrenches} Wrenches</div>
          </div>
          ${playerTabs}
          <div class="upgrade-grid">${cards}</div>
          <div class="btn-row">
            <button class="btn-modern primary" id="btn-next-stage">Start Stage 0${this.currentStageIdx + 2}: ${nextTrack.name} &#8594;</button>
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

  destroy(): void {
    cancelAnimationFrame(this.rafId);
  }
}
