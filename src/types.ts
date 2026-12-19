export const SCREEN_WIDTH = 544;
export const SCREEN_HEIGHT = 360;
export const HUD_HEIGHT = 28;
/** Full rally circuit world dimensions (~32-38s/lap with sweeping hills & steep climbs!) */
export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 800;
export const FIXED_DT = 1 / 60;
export const TOTAL_LAPS = 4;
export const CTF_TARGET_FLAGS = 7;
export const CTF_TIME_LIMIT = 150;

export enum SurfaceType {
  Wall = 0,
  OffTrack = 1,
  Tarmac = 2,
  WetTarmac = 3,
  Gravel = 4,
  Mud = 5,
  Water = 6,
  Snow = 7,
  Ramp = 8,
  Oil = 9,
}

export interface SurfaceProfile {
  id: SurfaceType;
  name: string;
  pillClass: string;
  /** Fraction of lateral velocity retained each 60Hz frame (higher = more drift/slide) */
  lateralRetention: number;
  /** Base forward drag multiplier per frame */
  linearDrag: number;
  /** Engine acceleration multiplier */
  accelMult: number;
  /** Max speed multiplier */
  maxSpeedMult: number;
  /** Steering authority multiplier */
  steerMult: number;
  /** Primary & secondary palette colors for particles/ruts */
  particleColor: string;
  particleAltColor: string;
  skidColor: string;
  skidAlpha: number;
  /** Audio friction texture profile */
  audioKind: 'tarmac' | 'wet' | 'gravel' | 'mud' | 'water' | 'snow' | 'none';
}

export type BiomeType =
  | 'alpine'
  | 'forest'
  | 'highland'
  | 'canyon'
  | 'monte'
  | 'rallycross'
  | 'sakura'
  | 'midnight'
  | 'aurora'
  | 'sahara'
  | 'autumn'
  | 'volcano'
  | 'nordic'
  | 'jungle'
  | 'mediterranean'
  | 'glacier'
  | 'stadium';

export type WeatherType = 'clear' | 'rain' | 'snow' | 'dust' | 'petals' | 'ash';

export interface SplinePoint {
  x: number;
  y: number;
  /** Road half-width at this control point */
  width?: number;
  /** Surface starting from this control point toward the next */
  surface: SurfaceType;
  /** Elevated bridge deck segment (layer 1) */
  bridge?: boolean;
  /** Optional kerb styling on corners */
  kerb?: 'red-white' | 'yellow-black' | 'stone' | 'wood';
}

export interface HazardPatch {
  /** Normalized position t in [0, 1) along track spline */
  t: number;
  /** Lateral offset from centerline in pixels (-1..1 fraction of halfWidth) */
  lateralFrac: number;
  radiusX: number;
  radiusY: number;
  surface: SurfaceType.Mud | SurfaceType.Water | SurfaceType.Oil | SurfaceType.Snow;
}

export interface RampSpec {
  /** Normalized position t in [0, 1) along track spline */
  t: number;
  length: number;
  widthFrac: number;
  launchVz: number;
}

export interface TrackDefinition {
  id: string;
  name: string;
  subtitle: string;
  biome: BiomeType;
  weather: WeatherType;
  hasTornado?: boolean;
  defaultWidth: number;
  points: SplinePoint[];
  patches: HazardPatch[];
  ramps: RampSpec[];
  /** Wrench spawn positions as normalized t values */
  wrenchTs: number[];
  /** Accent surfaces shown on stage card */
  featuredSurfaces: SurfaceType[];
  /** Par lap time in seconds for reference */
  parLapSec: number;
}

export interface SampledNode {
  x: number;
  y: number;
  tx: number; // unit tangent x
  ty: number; // unit tangent y
  nx: number; // unit right normal x
  ny: number; // unit right normal y
  halfWidth: number;
  surface: SurfaceType;
  bridge: boolean;
  curvature: number;
  distFromStart: number;
  t: number;
}

export interface BridgeSpan {
  startIdx: number;
  endIdx: number;
  entryX: number;
  entryY: number;
  exitX: number;
  exitY: number;
  style: 'wood' | 'stone';
}

export interface RampZone {
  x: number;
  y: number;
  tx: number;
  ty: number;
  halfLen: number;
  halfWidth: number;
  launchVz: number;
}

export interface SpectatorProp {
  x: number;
  y: number;
  color: string;
  phase: number;
}

export interface TrackPropSpawn {
  x: number;
  y: number;
  layer: 0 | 1;
  kind: 'cone' | 'haybale';
}

export type RoadBumpKind = 'pothole' | 'bump' | 'washboard';

export interface RoadBump {
  x: number;
  y: number;
  tx: number;
  ty: number;
  radius: number;
  kind: RoadBumpKind;
  severity: number; // 0.65..1.35
  layer: 0 | 1;
}

export interface TrackPropState {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rot: number;
  vRot: number;
  layer: 0 | 1;
  kind: 'cone' | 'haybale';
  intact: boolean;
  flying: boolean;
  respawnTimer: number;
}

export type ArenaObstacleKind = 'boulder' | 'pillar' | 'barrier' | 'bumper';

export interface ArenaObstacle {
  x: number;
  y: number;
  kind: ArenaObstacleKind;
  /** Circular collision radius (used for boulder/pillar/bumper, and bounding sphere for barrier) */
  radius: number;
  /** Oriented box half-extents for rectangular 'barrier' obstacles (containers, walls, logs) */
  halfW?: number;
  halfH?: number;
  angle?: number;
  /** 3D height in world units — cars airborne higher than this can jump right over it! */
  height: number;
  /** Optional custom hex color accent (e.g. painted shipping containers or neon bumpers) */
  color?: string;
}

export interface ArenaSurfaceZone {
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
  angle?: number;
  surface: SurfaceType;
  shape?: 'ellipse' | 'rect' | 'ring';
  innerFrac?: number;
}

export interface ArenaRampSpec {
  x: number;
  y: number;
  angle: number;
  halfLen: number;
  halfWidth: number;
  launchVz: number;
}

export interface CtfArenaDefinition {
  id: string;
  name: string;
  subtitle: string;
  biome: BiomeType;
  weather: WeatherType;
  hasTornado?: boolean;
  isSoccerPitch?: boolean;
  goalHalfWidth?: number;
  isDragStrip?: boolean;
  dragStartX?: number;
  dragFinishX?: number;
  baseSurface: SurfaceType;
  featuredSurfaces: SurfaceType[];
  zones: ArenaSurfaceZone[];
  obstacles: ArenaObstacle[];
  ramps: ArenaRampSpec[];
  flagSpots: Array<{ x: number; y: number }>;
  wrenchSpots: Array<{ x: number; y: number }>;
  spawns: Array<{ x: number; y: number; angle: number }>;
}

export interface SoccerBallState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  rotX: number;
  rotZ: number;
  lastTouchCarId: number;
}

export type PartyModeKind =
  | 'bomb_tag'
  | 'derby'
  | 'knockout'
  | 'koth'
  | 'drift_king'
  | 'infection'
  | 'soccer'
  | 'drone_hunt'
  | 'drag_race';

export type OnlineMatchMode = 'race' | 'ctf' | PartyModeKind;

export interface DragCarState {
  carId: number;
  gear: number; // 0 = staging, 1..6 = driving gears
  rpm: number; // 900..8200
  maxRpm: number; // 8000
  launchMinRpm: number;
  launchMaxRpm: number;
  shiftMinRpm: number;
  shiftMaxRpm: number;
  wheelspinTimer: number;
  bogTimer: number;
  surgeTimer: number;
  redlineTimer: number;
  launchRating: string;
  lastShiftText: string;
  lastShiftColor: string;
  lastShiftTimer: number;
  perfectShifts: number;
  totalShifts: number;
  trapSpeedKmh: number;
  etTime: number | null;
  aiLaunchRpm: number;
  aiShiftTargetRpm: number;
  aiSkillTier: number;
  aiReactionDelay: number;
  aiShiftHoldTimer: number;
  aiUsesNitro: boolean;
}

export interface PartyModeState {
  kind: PartyModeKind;
  timeRemaining: number;
  suddenDeath: boolean;
  matchOver: boolean;
  winnerLabel: string;
  winnerColor: string;
  /** Bomb Tag */
  bombCarrierId: number;
  bombTimer: number;
  bombRound: number;
  bombPassCooldown: number;
  /** Demolition Derby */
  derbyRingRadius: number;
  /** Knockout Elimination */
  knockoutTimer: number;
  knockoutRound: number;
  /** King of the Hill */
  kothX: number;
  kothY: number;
  kothRadius: number;
  kothMoveTimer: number;
  kothTargetScore: number;
  kothContested: boolean;
  kothOwnerId: number;
  /** Rally Soccer */
  soccerBall: SoccerBallState | null;
  soccerScore: [number, number]; // [Red Team (0,2), Blue Team (1,3)]
  soccerTargetGoals: number;
  soccerGoalPause: number;
  /** Drone vs. Drivers */
  droneCooldowns: [number, number, number, number]; // [Mine, Oil, Cryo, EMP]
  droneMaxCooldowns: [number, number, number, number];
  droneAimX: number;
  droneAimY: number;
  droneTakedowns: number;
  droneTargetLaps: number;
  /** Drag Racing Contest (Quarter-Mile RPM Launch + 6-Speed Spacebar Shift!) */
  dragCars?: DragCarState[];
  dragStartX: number;
  dragFinishX: number;
  dragStaging: boolean;
  dragSoloGhost?: boolean;
}

export interface CtfFlagState {
  active: boolean;
  x: number;
  y: number;
  seq: number;
  /** Brief flash/pulse timer right when a new flag spawns */
  spawnPulse: number;
  lastScorerId: number;
  targetScore: number;
  timeRemaining: number;
  suddenDeath: boolean;
}

export interface BakedTrack {
  def: TrackDefinition;
  nodes: SampledNode[];
  totalLength: number;
  bridges: BridgeSpan[];
  ramps: RampZone[];
  spectators: SpectatorProp[];
  propSpawns: TrackPropSpawn[];
  roadBumps: RoadBump[];
  groundCanvas: HTMLCanvasElement;
  /** Clean 3D terrain albedo canvas without baked 2D flat pixel-art tree squares or 2D signs */
  groundCanvas3D?: HTMLCanvasElement;
  bridgeCanvas: HTMLCanvasElement;
  /** SurfaceType per pixel on layer 0 (ground) */
  groundSurface: Uint8Array;
  /** SurfaceType per pixel on layer 1 (bridge deck) */
  bridgeSurface: Uint8Array;
  /** Outward-to-inward wall recovery normal * 127 for layer 0 */
  groundNormalX: Int8Array;
  groundNormalY: Int8Array;
  /** Outward-to-inward wall recovery normal * 127 for layer 1 */
  bridgeNormalX: Int8Array;
  bridgeNormalY: Int8Array;
  /** Wrench candidate world positions */
  wrenchSpots: Array<{ x: number; y: number; layer: 0 | 1 }>;
  /** Start/finish gantry position */
  startNode: SampledNode;
  /** Open-arena Capture the Flag & Party fields (undefined on normal rally spline stages) */
  isArena?: boolean;
  isSoccerPitch?: boolean;
  goalHalfWidth?: number;
  isDragStrip?: boolean;
  dragStartX?: number;
  dragFinishX?: number;
  arenaBounds?: { minX: number; maxX: number; minY: number; maxY: number; cornerRadius: number };
  arenaObstacles?: ArenaObstacle[];
  flagSpots?: Array<{ x: number; y: number }>;
  arenaSpawns?: Array<{ x: number; y: number; angle: number }>;
}

export interface CarUpgrades {
  tires: number; // 0..5 grip & loose surface control
  suspension: number; // 0..5 mud/water resistance & ramp stability
  turbo: number; // 0..5 acceleration
  topSpeed: number; // 0..5 max speed
}

export type PartIntegrity = 'intact' | 'loose' | 'detached';

export type CarDebrisKind =
  | 'frontBumper'
  | 'rearBumper'
  | 'hood'
  | 'spoiler'
  | 'leftDoor'
  | 'rightDoor';

export interface CarDebrisPiece {
  active: boolean;
  kind: CarDebrisKind;
  colorHex: string;
  accentHex: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  layer: 0 | 1;
  life: number;
  maxLife: number;
}

export interface CarDamageState {
  health: number; // 0..100
  front: number; // 0..1 crumple severity
  rear: number; // 0..1
  left: number; // 0..1
  right: number; // 0..1
  roof: number; // 0..1
  frontBumper: PartIntegrity;
  hood: PartIntegrity;
  rearBumper: PartIntegrity;
  spoiler: PartIntegrity;
  leftDoor: PartIntegrity;
  rightDoor: PartIntegrity;
  leftHeadlightBroken: boolean;
  rightHeadlightBroken: boolean;
  fireTimer: number; // brief GTA engine fire countdown before boom!
  repairFlashTimer: number; // brief green HUD flash when wrench repairs car
}

export interface CarSuspensionState {
  /** Spring-damper body heave (vertical bounce), pitch (squat/dive), and roll (body lean) */
  heave: number;
  heaveVel: number;
  pitch: number;
  pitchVel: number;
  roll: number;
  rollVel: number;
  /** Per-wheel independent vertical travel [FL, FR, RL, RR] in local units (-1.1 droop .. +0.85 compression) */
  wheelTravel: [number, number, number, number];
  /** Dynamic hinged panel angles driven by wind, braking, and lateral G-forces! */
  hoodAngle: number;
  hoodVel: number;
  leftDoorAngle: number;
  leftDoorVel: number;
  rightDoorAngle: number;
  rightDoorVel: number;
  frontBumperSag: number;
  rearBumperSag: number;
  spoilerTilt: number;
  /** Previous forward velocity for longitudinal G-force squat/dive calculation */
  prevForwardVel: number;
  /** Nose-stand ("stoppie") pitch when landing fast on front wheels (negative = tail high in air!) */
  noseStandAngle: number;
  noseStandVel: number;
  /** True only when 2WD rear drive wheels are actually touching the ground! */
  rearGrounded: boolean;
  /** True when driver is pressing gas/boost (for visual rear wheelspin in mid-air/drifts) */
  throttleActive: boolean;
}

export function createFreshDamage(): CarDamageState {
  return {
    health: 100,
    front: 0,
    rear: 0,
    left: 0,
    right: 0,
    roof: 0,
    frontBumper: 'intact',
    hood: 'intact',
    rearBumper: 'intact',
    spoiler: 'intact',
    leftDoor: 'intact',
    rightDoor: 'intact',
    leftHeadlightBroken: false,
    rightHeadlightBroken: false,
    fireTimer: 0,
    repairFlashTimer: 0,
  };
}

export function createFreshSuspension(): CarSuspensionState {
  return {
    heave: 0,
    heaveVel: 0,
    pitch: 0,
    pitchVel: 0,
    roll: 0,
    rollVel: 0,
    wheelTravel: [0, 0, 0, 0],
    hoodAngle: 0,
    hoodVel: 0,
    leftDoorAngle: 0,
    leftDoorVel: 0,
    rightDoorAngle: 0,
    rightDoorVel: 0,
    frontBumperSag: 0,
    rearBumperSag: 0,
    spoilerTilt: 0,
    prevForwardVel: 0,
    noseStandAngle: 0,
    noseStandVel: 0,
    rearGrounded: true,
    throttleActive: false,
  };
}

export type PowerUpKind =
  | 'oil_drop'
  | 'antigrav'
  | 'rocket'
  | 'nitro_star'
  | 'mine'
  | 'emp_shock'
  | 'shockwave'
  | 'mega_boost'
  | 'spring_jump'
  | 'shield'
  | 'ice_freeze'
  | 'swap_warp';

export interface PowerUpBox {
  x: number;
  y: number;
  layer: 0 | 1;
  /** Exact visible power-up granted on pickup (no random mystery roll!) */
  kind: PowerUpKind;
  active: boolean;
  respawnTimer: number;
  spinPhase: number;
}

export type PowerUpHazardKind = 'oil' | 'mine' | 'rocket' | 'ice_wave' | 'shockwave';

export interface WorldPowerUpHazard {
  id: number;
  kind: PowerUpHazardKind;
  ownerId: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  angle: number;
  layer: 0 | 1;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  armTimer: number;
  targetCarId: number;
  hitCarIds?: number[];
}

export interface CarPowerUpState {
  held: PowerUpKind | null;
  antigravTimer: number;
  starTimer: number;
  shieldTimer: number;
  megaBoostTimer: number;
  empSlowTimer: number;
  frozenTimer: number;
  magnetTimer: number;
  magnetTargetId: number;
  aiUseDelay: number;
  /** Floating 3D combat callout badge shown above this car when hit / deploying! */
  statusBadge: string;
  statusColor: string;
  statusTimer: number;
}

export function createFreshPowerUps(): CarPowerUpState {
  return {
    held: null,
    antigravTimer: 0,
    starTimer: 0,
    shieldTimer: 0,
    megaBoostTimer: 0,
    empSlowTimer: 0,
    frozenTimer: 0,
    magnetTimer: 0,
    magnetTargetId: -1,
    aiUseDelay: 0,
    statusBadge: '',
    statusColor: '#ffffff',
    statusTimer: 0,
  };
}

export interface BroadcastFeedItem {
  id: number;
  icon: string;
  text: string;
  accentColor: string;
  tone: 'hit' | 'danger' | 'deploy' | 'shield' | 'info';
  timer: number;
  maxTimer: number;
}

export interface SportsCalloutBanner {
  id: number;
  eyebrow: string;
  headline: string;
  subline: string;
  icon: string;
  accentColor: string;
  tone: 'hit' | 'danger' | 'deploy' | 'shield' | 'hype';
  timer: number;
  maxTimer: number;
}

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  handbrake: boolean;
  boost: boolean;
  powerUp: boolean;
}

export interface CarState {
  id: number;
  name: string;
  /** Selected 3D Rally Car class index (0..4 -> distinct physics & exhaust voice!) */
  carClassIdx?: number;
  /** Unmistakable full-body team paint color ('red' | 'blue' | 'yellow' | 'green') matching announcer voice! */
  teamColor?: 'red' | 'blue' | 'yellow' | 'green';
  isHuman: boolean;
  isRemoteHuman?: boolean;
  netPeerId?: string | null;
  playerSlot: 0 | 1 | null;
  liveryIndex: number;
  primaryColor: string;
  accentColor: string;

  x: number;
  y: number;
  prevX: number;
  prevY: number;
  prevZ: number;
  prevAngle: number;
  vx: number;
  vy: number;
  angle: number;
  angularVel: number;
  /** Progressive smoothed steering input (-1..1) for crisp keyboard tap control */
  steerSmooth?: number;

  /** Elevation layer: 0 = ground, 1 = on bridge overpass */
  layer: 0 | 1;
  /** Vertical jump height & velocity */
  z: number;
  vz: number;

  /** Blended surface physics state */
  currentSurface: SurfaceType;
  effectiveLateralRetention: number;
  effectiveDrag: number;
  effectiveAccel: number;
  effectiveMaxSpeed: number;
  effectiveSteer: number;
  handbraking: boolean;
  braking?: boolean;
  driftIntensity: number;
  /** Recharging turbo boost meter (0..100) */
  turboEnergy: number;
  turboCooldown: number;
  boosting: boolean;

  /** Spinout / rollover / crash / helicopter respawn state */
  spinTimer: number;
  rollTimer: number;
  rollAngle: number;
  rollVel: number;
  pitchAngle: number;
  pitchVel: number;
  airborneOffTrack: boolean;
  crashTimer: number;
  respawnTimer: number;
  respawnFromX: number;
  respawnFromY: number;
  respawnToX: number;
  respawnToY: number;
  respawnAngle: number;
  respawnLayer: 0 | 1;
  invulnTimer: number;
  /** Lingering hood smoke after taking a collision hit */
  smokeTimer: number;
  /** Comic honk popup timer & cooldown */
  honkTimer: number;
  honkCooldown: number;
  honkText: string;

  /** Race progress */
  lap: number; // 1..TOTAL_LAPS, > TOTAL_LAPS when finished
  finished: boolean;
  finishTime: number;
  finishOrder: number;
  lastNodeIdx: number;
  checkpointStage: number; // 0..3 quarter-track progress gates
  totalProgress: number;
  lapStartTime: number;
  bestLapTime: number | null;
  lastLapTime: number | null;

  /** Scoring & Service Park economy */
  points: number;
  flagScore: number;
  wrenches: number;
  stageWrenches: number;
  upgrades: CarUpgrades;

  /** Arcade & Party Mode per-car state (Bomb Tag, Derby, Knockout, KOTH, Drift King, Infection, Soccer, Drone Hunt) */
  eliminated: boolean;
  lives: number;
  modeScore: number;
  infected: boolean;
  team: 0 | 1; // 0 = Red Team, 1 = Blue Team (Rally Soccer)
  driftBank: number;
  driftCombo: number;
  driftComboTimer: number;

  /** GTA-style directional arcade damage & visible 4-corner spring-damper suspension */
  damage: CarDamageState;
  suspension: CarSuspensionState;
  /** Mario-Kart style crazy power-ups (only latest picked up is held, activated with Space!) */
  powerUps: CarPowerUpState;

  /** AI state */
  aiTargetOffset: number;
  aiOffsetTimer: number;
  aiSkill: number;
  aiPaceMult: number;
  aiStuckTimer: number;
  aiMistakeTimer: number;
  aiMistakeKind: 'none' | 'wide' | 'wiggle' | 'lift';
  aiMistakeDir: number;
}

export interface WrenchPickup {
  x: number;
  y: number;
  layer: 0 | 1;
  active: boolean;
  respawnTimer: number;
  spinPhase: number;
}

export interface TornadoHazard {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  nodeIdx: number;
}

export interface GhostSample {
  x: number;
  y: number;
  angle: number;
  layer: 0 | 1;
  z: number;
}

export type GameMode =
  | 'championship'
  | 'single'
  | 'timetrial'
  | 'ctf'
  | PartyModeKind
  | 'online'
  | 'spectator';
export type CameraMode = 'chase3d' | 'overhead3d' | 'retro2d';
export type PlayerCount = 1 | 2;
export type GamePhase =
  | 'title'
  | 'online_lobby'
  | 'stage_intro'
  | 'countdown'
  | 'racing'
  | 'stage_results'
  | 'service_park'
  | 'championship_over';
