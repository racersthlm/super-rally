import { CarState, OnlineMatchMode, PowerUpKind, SurfaceType } from '../types';

export const TELEMETRY_PACKET_BYTES = 52;

// Bitmask flags in bytes [2..3]
export const FLAG_LAYER_1 = 1 << 0;
export const FLAG_BOOSTING = 1 << 1;
export const FLAG_HANDBRAKING = 1 << 2;
export const FLAG_ROLLING = 1 << 3;
export const FLAG_CRASHED = 1 << 4;
export const FLAG_RESPAWNING = 1 << 5;
export const FLAG_AIRBORNE_OFF = 1 << 6;
export const FLAG_REAR_GROUNDED = 1 << 7;
export const FLAG_THROTTLE = 1 << 8;
export const FLAG_FINISHED = 1 << 9;
export const FLAG_DET_FRONT_BUMPER = 1 << 10;
export const FLAG_DET_HOOD = 1 << 11;
export const FLAG_DET_REAR_BUMPER = 1 << 12;
export const FLAG_DET_SPOILER = 1 << 13;
export const FLAG_DET_LEFT_DOOR = 1 << 14;
export const FLAG_DET_RIGHT_DOOR = 1 << 15;

export interface CarTelemetryPacket {
  slot: number;
  surface: SurfaceType;
  flags: number;
  simTimeMs: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  angle: number;
  angularVel: number;
  rollAngle: number;
  pitchAngle: number;
  driftIntensity: number; // 0..1
  health: number; // 0..100
  lastNodeIdx: number; // 0..1023
  lap: number; // 1..15
}

export function encodeCarTelemetry(car: CarState, slot: number, simTimeMs: number): Uint8Array {
  const buf = new ArrayBuffer(TELEMETRY_PACKET_BYTES);
  const view = new DataView(buf);

  let flags = 0;
  if (car.layer === 1) flags |= FLAG_LAYER_1;
  if (car.boosting) flags |= FLAG_BOOSTING;
  if (car.handbraking) flags |= FLAG_HANDBRAKING;
  if (car.rollTimer > 0) flags |= FLAG_ROLLING;
  if (car.crashTimer > 0) flags |= FLAG_CRASHED;
  if (car.respawnTimer > 0) flags |= FLAG_RESPAWNING;
  if (car.airborneOffTrack) flags |= FLAG_AIRBORNE_OFF;
  if (car.suspension.rearGrounded) flags |= FLAG_REAR_GROUNDED;
  if (car.suspension.throttleActive) flags |= FLAG_THROTTLE;
  if (car.finished) flags |= FLAG_FINISHED;
  if (car.damage.frontBumper === 'detached') flags |= FLAG_DET_FRONT_BUMPER;
  if (car.damage.hood === 'detached') flags |= FLAG_DET_HOOD;
  if (car.damage.rearBumper === 'detached') flags |= FLAG_DET_REAR_BUMPER;
  if (car.damage.spoiler === 'detached') flags |= FLAG_DET_SPOILER;
  if (car.damage.leftDoor === 'detached') flags |= FLAG_DET_LEFT_DOOR;
  if (car.damage.rightDoor === 'detached') flags |= FLAG_DET_RIGHT_DOOR;

  const combinedPitch = car.pitchAngle + car.suspension.noseStandAngle + car.suspension.pitch;
  const nodeClamped = Math.max(0, Math.min(1023, car.lastNodeIdx | 0));
  const lapClamped = Math.max(0, Math.min(15, car.lap | 0));
  const nodeAndLap = nodeClamped | (lapClamped << 10);

  view.setUint8(0, slot & 0xff);
  view.setUint8(1, car.currentSurface & 0xff);
  view.setUint16(2, flags, true);
  view.setUint32(4, Math.max(0, Math.round(simTimeMs)) >>> 0, true);
  view.setFloat32(8, car.x, true);
  view.setFloat32(12, car.y, true);
  view.setFloat32(16, car.z, true);
  view.setFloat32(20, car.vx, true);
  view.setFloat32(24, car.vy, true);
  view.setFloat32(28, car.vz, true);
  view.setFloat32(32, car.angle, true);
  view.setFloat32(36, car.angularVel, true);
  view.setFloat32(40, car.rollAngle, true);
  view.setFloat32(44, combinedPitch, true);
  view.setUint8(48, Math.max(0, Math.min(255, Math.round(car.driftIntensity * 255))));
  view.setUint8(49, Math.max(0, Math.min(100, Math.round(car.damage.health))));
  view.setUint16(50, nodeAndLap, true);

  return new Uint8Array(buf);
}

export function decodeCarTelemetry(raw: Uint8Array): CarTelemetryPacket | null {
  if (raw.byteLength < TELEMETRY_PACKET_BYTES) return null;
  const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const nodeAndLap = view.getUint16(50, true);

  return {
    slot: view.getUint8(0),
    surface: view.getUint8(1) as SurfaceType,
    flags: view.getUint16(2, true),
    simTimeMs: view.getUint32(4, true),
    x: view.getFloat32(8, true),
    y: view.getFloat32(12, true),
    z: view.getFloat32(16, true),
    vx: view.getFloat32(20, true),
    vy: view.getFloat32(24, true),
    vz: view.getFloat32(28, true),
    angle: view.getFloat32(32, true),
    angularVel: view.getFloat32(36, true),
    rollAngle: view.getFloat32(40, true),
    pitchAngle: view.getFloat32(44, true),
    driftIntensity: view.getUint8(48) / 255,
    health: view.getUint8(49),
    lastNodeIdx: nodeAndLap & 0x3ff,
    lap: (nodeAndLap >> 10) & 0xf,
  };
}

export interface LobbyPlayerProfile {
  name: string;
  livery: number;
  ready: boolean;
  joinedAt: number;
  isCreator: boolean;
  spectator?: boolean;
}

export interface LobbyRoomSettings {
  stageIdx: number;
  aiFill: boolean;
  isPublic: boolean;
  inRace: boolean;
  raceId: number;
  /** Online match mode: Rally Race */
  gameMode?: OnlineMatchMode;
  /** Whether arcade power-up pads are active (false = Pure Rally) */
  itemsEnabled?: boolean;
  /** Active race grid slots broadcast by Host so late-joining Drone Spectators can jump straight in! */
  activeSlots?: RaceSlotAssignment[];
}

export interface PublicRoomAd {
  code: string;
  hostName: string;
  stageIdx: number;
  players: number;
  spectators?: number;
  maxPlayers: number;
  inRace: boolean;
  gameMode?: OnlineMatchMode;
  updatedAt: number;
}

export interface RaceSlotAssignment {
  slot: number;
  peerId: string | null; // null => AI car
  name: string;
  livery: number;
}

export type NetControlMessage =
  | {
      type: 'hello';
      profile: LobbyPlayerProfile;
      settings?: LobbyRoomSettings | null;
      reply?: boolean;
    }
  | {
      type: 'bye';
    }
  | {
      type: 'ping';
      t: number;
    }
  | {
      type: 'pong';
      to: string;
      t: number;
    }
  | {
      type: 'race_start';
      raceId: number;
      stageIdx: number;
      aiFill: boolean;
      gameMode?: OnlineMatchMode;
      itemsEnabled?: boolean;
      slots: RaceSlotAssignment[];
    }
  | {
      type: 'party_sync';
      raceId: number;
      timeRemaining: number;
      suddenDeath: boolean;
      matchOver: boolean;
      winnerLabel: string;
      winnerColor: string;
      bombCarrierId: number;
      bombTimer: number;
      derbyRingRadius: number;
      knockoutTimer: number;
      kothX: number;
      kothY: number;
      kothOwnerId: number;
      kothContested: boolean;
      soccerScore: [number, number];
      soccerBall?: { x: number; y: number; z: number; vx: number; vy: number; vz: number } | null;
      cars: Array<{ eliminated: boolean; lives: number; modeScore: number; infected: boolean }>;
    }
  | {
      type: 'drone_strike';
      raceId: number;
      strikeIdx: 0 | 1 | 2 | 3;
      x: number;
      y: number;
    }
  | {
      type: 'ctf_flag_state';
      raceId: number;
      flagSeq: number;
      x: number;
      y: number;
      scores: number[];
      timeRemaining: number;
      scorerSlot?: number;
      suddenDeath?: boolean;
      matchOver?: boolean;
    }
  | {
      type: 'car_bump';
      fromSlot: number;
      toSlot: number;
      dvx: number;
      dvy: number;
      spinKick: number;
      impact: number;
      takedown: boolean;
    }
  | {
      type: 'lap_finish';
      raceId: number;
      slot: number;
      lap: number;
      lapTime: number;
      finished: boolean;
      finishTime: number;
      bestLapTime: number | null;
    }
  | {
      type: 'world_event';
      kind: 'wrench' | 'prop';
      index: number;
      vx: number;
      vy: number;
      vz: number;
    }
  | {
      type: 'powerup_use';
      slot: number;
      kind: PowerUpKind;
    }
  | {
      type: 'return_lobby';
    };
