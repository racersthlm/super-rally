import {
  BakedTrack,
  CarState,
  OnlineMatchMode,
  PartyModeKind,
  PartyModeState,
  SurfaceType,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  WorldPowerUpHazard,
} from '../types';
import { createDragCarStates } from './dragRace';
import { ParticleSystem } from './particles';
import { PhysicsEvents, triggerCrash } from './physics';

export interface ArcadeModeMeta {
  id: Exclude<OnlineMatchMode, 'race'>;
  name: string;
  shortName: string;
  icon: string;
  accent: string;
  desc: string;
  mapKind: 'arena' | 'track' | 'soccer' | 'drag' | 'both';
}

export const ARCADE_MODES: ArcadeModeMeta[] = [
  {
    id: 'ctf',
    name: 'Capture the Flag',
    shortName: 'CTF',
    icon: '🚩',
    accent: '#facc15',
    desc: 'Race rivals to the beacon · First to 7 flags (2:30)',
    mapKind: 'arena',
  },
  {
    id: 'bomb_tag',
    name: 'Bomb Tag',
    shortName: 'BOMB TAG',
    icon: '💣',
    accent: '#ff453a',
    desc: 'Hot potato time bomb · Ram rivals to pass before 0.0!',
    mapKind: 'arena',
  },
  {
    id: 'derby',
    name: 'Demolition Derby',
    shortName: 'DERBY',
    icon: '💥',
    accent: '#fb923c',
    desc: '3 lives + shrinking storm ring · Last car standing wins!',
    mapKind: 'arena',
  },
  {
    id: 'knockout',
    name: 'Knockout Race',
    shortName: 'KNOCKOUT',
    icon: '⚡',
    accent: '#f43f5e',
    desc: 'Last place explodes every 25s · Survive to the 1v1!',
    mapKind: 'track',
  },
  {
    id: 'koth',
    name: 'King of the Hill',
    shortName: 'KOTH',
    icon: '👑',
    accent: '#38bdf8',
    desc: 'Hold the moving Capture Dome to 100 pts · Ram intruders!',
    mapKind: 'arena',
  },
  {
    id: 'drift_king',
    name: 'Drift King',
    shortName: 'DRIFT KING',
    icon: '🔥',
    accent: '#f97316',
    desc: '2:00 Gymkhana score battle · Chain drifts, big air & cones!',
    mapKind: 'track',
  },
  {
    id: 'infection',
    name: 'Infection',
    shortName: 'INFECTION',
    icon: '🦠',
    accent: '#4ade80',
    desc: '1 toxic Hunter vs Survivors · Don’t get tagged for 2:00!',
    mapKind: 'arena',
  },
  {
    id: 'soccer',
    name: 'Rally Soccer',
    shortName: 'SOCCER',
    icon: '⚽',
    accent: '#60a5fa',
    desc: '2v2 stadium pitch with giant physics ball · First to 5!',
    mapKind: 'soccer',
  },
  {
    id: 'drone_hunt',
    name: 'Drone vs. Drivers',
    shortName: 'DRONE HUNT',
    icon: '🛸',
    accent: '#22d3ee',
    desc: 'Fly an armed Drone & drop mines/EMP/cryo on racers below!',
    mapKind: 'track',
  },
  {
    id: 'drag_race',
    name: 'Drag Racing Contest',
    shortName: 'DRAG RACE',
    icon: '🚦',
    accent: '#2ee59d',
    desc: 'Nail the RPM launch zone & time 6-speed Spacebar gear shifts!',
    mapKind: 'drag',
  },
];

export function isPartyModeKind(m: string): m is PartyModeKind {
  return (
    m === 'bomb_tag' ||
    m === 'derby' ||
    m === 'knockout' ||
    m === 'koth' ||
    m === 'drift_king' ||
    m === 'infection' ||
    m === 'soccer' ||
    m === 'drone_hunt' ||
    m === 'drag_race'
  );
}

export function modeUsesArena(m: OnlineMatchMode): boolean {
  return m === 'ctf' || m === 'bomb_tag' || m === 'derby' || m === 'koth' || m === 'infection';
}

export interface PartyNotification {
  eyebrow: string;
  headline: string;
  subline: string;
  icon: string;
  color: string;
  tone: 'hit' | 'danger' | 'deploy' | 'shield' | 'hype';
  sound?: 'boom' | 'score' | 'beep' | 'tag';
  feedText?: string;
}

export interface PartyStepResult {
  notifications: PartyNotification[];
  matchEnded: boolean;
  needsSync: boolean;
  resetSoccerKickoff: boolean;
}

let nextDroneHazardId = 90000;

export function createInitialPartyState(
  kind: PartyModeKind,
  track: BakedTrack,
  cars: CarState[],
): PartyModeState {
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i];
    c.eliminated = false;
    c.lives = kind === 'derby' || kind === 'drone_hunt' ? 3 : 1;
    c.modeScore = 0;
    c.infected = false;
    c.team = (i % 2) as 0 | 1;
    c.driftBank = 0;
    c.driftCombo = 1;
    c.driftComboTimer = 0;
  }

  let bombCarrierId = -1;
  if (kind === 'bomb_tag' && cars.length > 0) {
    bombCarrierId = Math.floor(Math.random() * cars.length);
  }

  if (kind === 'infection' && cars.length > 1) {
    // Pick 1 initial Infected Hunter (prefer AI in 1P solo 70% of the time so players get intense chase survival too!)
    const aiCars = cars.filter((c) => !c.isHuman);
    const chosen =
      aiCars.length > 0 && Math.random() < 0.72
        ? aiCars[Math.floor(Math.random() * aiCars.length)]
        : cars[Math.floor(Math.random() * cars.length)];
    chosen.infected = true;
  }

  const firstSpot =
    track.flagSpots && track.flagSpots.length > 0
      ? track.flagSpots[0]
      : { x: WORLD_WIDTH * 0.5, y: WORLD_HEIGHT * 0.5 };

  return {
    kind,
    timeRemaining:
      kind === 'drift_king' || kind === 'infection'
        ? 120
        : kind === 'koth' || kind === 'soccer'
          ? 150
          : 180,
    suddenDeath: false,
    matchOver: false,
    winnerLabel: '',
    winnerColor: '#facc15',

    bombCarrierId,
    bombTimer: 16.0,
    bombRound: 1,
    bombPassCooldown: 1.0,

    derbyRingRadius: 560,

    knockoutTimer: 25.0,
    knockoutRound: 1,

    kothX: firstSpot.x,
    kothY: firstSpot.y,
    kothRadius: 72,
    kothMoveTimer: 22.0,
    kothTargetScore: 100,
    kothContested: false,
    kothOwnerId: -1,

    soccerBall:
      kind === 'soccer'
        ? {
            x: WORLD_WIDTH * 0.5,
            y: WORLD_HEIGHT * 0.5,
            z: 0,
            vx: 0,
            vy: 0,
            vz: 0,
            radius: 15.5,
            rotX: 0,
            rotZ: 0,
            lastTouchCarId: -1,
          }
        : null,
    soccerScore: [0, 0],
    soccerTargetGoals: 5,
    soccerGoalPause: 0,

    droneCooldowns: [0, 0, 0, 0],
    droneMaxCooldowns: [2.8, 3.4, 5.2, 6.8],
    droneAimX: track.startNode.x,
    droneAimY: track.startNode.y,
    droneTakedowns: 0,
    droneTargetLaps: 3,

    dragCars: kind === 'drag_race' ? createDragCarStates(cars) : undefined,
    dragStartX: track.dragStartX ?? 118,
    dragFinishX: track.dragFinishX ?? 1188,
    dragStaging: kind === 'drag_race',
  };
}

export function resetSoccerBallAndCars(state: PartyModeState, track: BakedTrack, cars: CarState[]): void {
  if (state.soccerBall) {
    state.soccerBall.x = WORLD_WIDTH * 0.5;
    state.soccerBall.y = WORLD_HEIGHT * 0.5;
    state.soccerBall.z = 12;
    state.soccerBall.vx = 0;
    state.soccerBall.vy = 0;
    state.soccerBall.vz = 0;
    state.soccerBall.lastTouchCarId = -1;
  }
  const spawns = track.arenaSpawns ?? [];
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i];
    const sp = spawns[i % Math.max(1, spawns.length)];
    if (sp) {
      c.x = sp.x;
      c.y = sp.y;
      c.prevX = sp.x;
      c.prevY = sp.y;
      c.angle = sp.angle;
      c.prevAngle = sp.angle;
    }
    c.vx = 0;
    c.vy = 0;
    c.z = 0;
    c.vz = 0;
    c.spinTimer = 0;
    c.rollTimer = 0;
    c.crashTimer = 0;
    c.respawnTimer = 0;
    c.turboEnergy = Math.max(c.turboEnergy, 75);
  }
}

export function sortCarsByPartyStanding(
  kind: PartyModeKind,
  cars: CarState[],
  state?: PartyModeState | null,
): CarState[] {
  return [...cars].sort((a, b) => {
    if (kind === 'bomb_tag' || kind === 'derby' || kind === 'knockout') {
      if (a.eliminated !== b.eliminated) return a.eliminated ? 1 : -1;
      if (kind === 'derby' && b.lives !== a.lives) return b.lives - a.lives;
      if (kind === 'knockout') return b.totalProgress - a.totalProgress;
      return b.modeScore - a.modeScore || a.id - b.id;
    }
    if (kind === 'infection') {
      // Uninfected survivors beat infected; among infected, rank by tags & survival score!
      if (a.infected !== b.infected) return a.infected ? 1 : -1;
      return b.modeScore - a.modeScore || a.id - b.id;
    }
    if (kind === 'soccer' && state) {
      const aWin = state.soccerScore[a.team] - state.soccerScore[1 - a.team];
      const bWin = state.soccerScore[b.team] - state.soccerScore[1 - b.team];
      if (aWin !== bWin) return bWin - aWin;
      return b.modeScore - a.modeScore || a.id - b.id;
    }
    if (kind === 'drag_race') {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.x - a.x;
    }
    if (kind === 'drone_hunt') {
      if (a.eliminated !== b.eliminated) return a.eliminated ? 1 : -1;
      return b.totalProgress - a.totalProgress;
    }
    // koth, drift_king
    const aTotal = a.modeScore + (kind === 'drift_king' ? Math.round(a.driftBank * a.driftCombo) : 0);
    const bTotal = b.modeScore + (kind === 'drift_king' ? Math.round(b.driftBank * b.driftCombo) : 0);
    return bTotal - aTotal || a.id - b.id;
  });
}

function emitBurst(particles: ParticleSystem, x: number, y: number, color: string, count = 22): void {
  for (let k = 0; k < count; k++) {
    const a = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
    const spd = 42 + Math.random() * 92;
    particles.spawn(x, y, Math.cos(a) * spd, Math.sin(a) * spd, 0.5 + Math.random() * 0.3, 3.2, k % 2 === 0 ? color : '#ffffff', 0);
  }
}

/**
 * Trigger an aerial Drone Strike in Drone vs. Drivers mode!
 * 0 = Blast Mine, 1 = Oil Slick, 2 = Cryo Freeze Strike, 3 = EMP Shock Blast
 */
export function triggerDroneStrike(
  state: PartyModeState,
  strikeIdx: 0 | 1 | 2 | 3,
  x: number,
  y: number,
  cars: CarState[],
  hazards: WorldPowerUpHazard[],
  particles: ParticleSystem,
  events: PhysicsEvents,
): { fired: boolean; label: string; color: string } {
  if (state.kind !== 'drone_hunt' || state.matchOver) {
    return { fired: false, label: '', color: '#22d3ee' };
  }
  if (state.droneCooldowns[strikeIdx] > 0) {
    return { fired: false, label: '', color: '#22d3ee' };
  }
  state.droneCooldowns[strikeIdx] = state.droneMaxCooldowns[strikeIdx];

  if (strikeIdx === 0) {
    // Drop Armed Proximity Blast Mine!
    hazards.push({
      id: nextDroneHazardId++,
      kind: 'mine',
      ownerId: -99,
      x,
      y,
      z: 0,
      vx: 0,
      vy: 0,
      angle: 0,
      layer: 0,
      radius: 14,
      maxRadius: 14,
      life: 24,
      maxLife: 24,
      armTimer: 0.25,
      targetCarId: -1,
    });
    emitBurst(particles, x, y, '#fb923c', 14);
    return { fired: true, label: '💣 BLAST MINE DROPPED!', color: '#fb923c' };
  }

  if (strikeIdx === 1) {
    // Drop Giant Oil Slick!
    hazards.push({
      id: nextDroneHazardId++,
      kind: 'oil',
      ownerId: -99,
      x,
      y,
      z: 0,
      vx: 0,
      vy: 0,
      angle: 0,
      layer: 0,
      radius: 18,
      maxRadius: 18,
      life: 22,
      maxLife: 22,
      armTimer: 0.1,
      targetCarId: -1,
    });
    emitBurst(particles, x, y, '#a78bfa', 14);
    return { fired: true, label: '🛢️ OIL SLICK DROPPED!', color: '#a78bfa' };
  }

  if (strikeIdx === 2) {
    // Cryo Freeze AOE Strike!
    hazards.push({
      id: nextDroneHazardId++,
      kind: 'shockwave',
      ownerId: -99,
      x,
      y,
      z: 2,
      vx: 0,
      vy: 0,
      angle: 0,
      layer: 0,
      radius: 10,
      maxRadius: 96,
      life: 0.45,
      maxLife: 0.45,
      armTimer: 0,
      targetCarId: -1,
      hitCarIds: [],
    });
    emitBurst(particles, x, y, '#7dd3fc', 24);
    for (const c of cars) {
      if (c.eliminated || c.crashTimer > 0 || c.respawnTimer > 0) continue;
      if (Math.hypot(c.x - x, c.y - y) < 88) {
        c.powerUps.frozenTimer = Math.max(c.powerUps.frozenTimer, 4.5);
        c.spinTimer = Math.max(c.spinTimer, 0.55);
        c.angularVel = (Math.random() < 0.5 ? 1 : -1) * 9;
        events.powerUpHit.push({ carId: c.id, attackerId: -99, kind: 'ice_freeze', blocked: false, isHuman: c.isHuman });
      }
    }
    return { fired: true, label: '❄️ CRYO STRIKE!', color: '#7dd3fc' };
  }

  // strikeIdx === 3: Heavy EMP Shock Bomb (deals heavy damage + blasts nearby drivers!)
  hazards.push({
    id: nextDroneHazardId++,
    kind: 'shockwave',
    ownerId: -99,
    x,
    y,
    z: 2,
    vx: 0,
    vy: 0,
    angle: 0,
    layer: 0,
    radius: 12,
    maxRadius: 112,
    life: 0.55,
    maxLife: 0.55,
    armTimer: 0,
    targetCarId: -1,
    hitCarIds: [],
  });
  particles.emitExplosion(x, y, 0);
  for (const c of cars) {
    if (c.eliminated || c.crashTimer > 0 || c.respawnTimer > 0) continue;
    const dx = c.x - x;
    const dy = c.y - y;
    const d = Math.hypot(dx, dy);
    if (d < 98) {
      const nx = d > 1 ? dx / d : 1;
      const ny = d > 1 ? dy / d : 0;
      c.vx += nx * 135;
      c.vy += ny * 135;
      c.vz = Math.max(c.vz, 75);
      c.z = Math.max(c.z, 2);
      c.powerUps.empSlowTimer = Math.max(c.powerUps.empSlowTimer, 3.8);
      c.damage.health = Math.max(0, c.damage.health - 46);
      if (c.damage.health <= 0) {
        c.damage.fireTimer = 0.25;
      }
      events.powerUpHit.push({ carId: c.id, attackerId: -99, kind: 'emp_shock', blocked: false, isHuman: c.isHuman });
    }
  }
  return { fired: true, label: '⚡ EMP SHOCK STRIKE!', color: '#fde047' };
}

/**
 * Unified fixed-timestep simulation step for all 8 Party & Arcade Modes!
 */
export function stepPartyMode(
  state: PartyModeState,
  track: BakedTrack,
  cars: CarState[],
  particles: ParticleSystem,
  events: PhysicsEvents,
  dt: number,
  authoritative = true,
): PartyStepResult {
  const res: PartyStepResult = {
    notifications: [],
    matchEnded: false,
    needsSync: false,
    resetSoccerKickoff: false,
  };

  if (state.matchOver) return res;

  // =========================================================================
  // 1. BOMB TAG (Hot Potato Time Bomb!)
  // =========================================================================
  if (state.kind === 'bomb_tag') {
    if (state.bombPassCooldown > 0) state.bombPassCooldown = Math.max(0, state.bombPassCooldown - dt);
    const alive = cars.filter((c) => !c.eliminated);
    for (const c of alive) {
      c.modeScore += dt * 10; // Survival points
    }

    if (alive.length <= 1) {
      if (authoritative) {
        const w = alive[0] ?? cars[0];
        state.matchOver = true;
        state.winnerLabel = w ? `${w.name} SURVIVES!` : 'MATCH OVER';
        state.winnerColor = w?.primaryColor ?? '#facc15';
        res.matchEnded = true;
        res.needsSync = true;
      }
      return res;
    }

    let carrier = cars[state.bombCarrierId];
    if (!carrier || carrier.eliminated) {
      if (authoritative) {
        carrier = alive[Math.floor(Math.random() * alive.length)];
        state.bombCarrierId = carrier.id;
        state.bombTimer = Math.max(9, 17 - state.bombRound * 2.5);
        state.bombPassCooldown = 0.8;
        res.needsSync = true;
      } else {
        return res;
      }
    }

    // Slight speed/turbo edge for bomb carrier so they can actually catch runners!
    carrier.turboEnergy = Math.min(100, carrier.turboEnergy + 18 * dt);
    if (Math.random() < 0.45) {
      particles.spawn(
        carrier.x + (Math.random() - 0.5) * 6,
        carrier.y + (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 35,
        0.24,
        2.5,
        state.bombTimer < 4 ? '#ff3b30' : '#facc15',
        0,
      );
    }

    const prevSec = Math.ceil(state.bombTimer);
    state.bombTimer = Math.max(0, state.bombTimer - dt);
    const nowSec = Math.ceil(state.bombTimer);
    if (nowSec < prevSec && nowSec <= 5 && nowSec > 0) {
      res.notifications.push({
        eyebrow: '',
        headline: '',
        subline: '',
        icon: '💣',
        color: '#ff3b30',
        tone: 'danger',
        sound: 'beep',
      });
    }

    if (!authoritative) return res;

    // Pass bomb on close contact with any surviving rival!
    if (state.bombPassCooldown <= 0 && carrier.crashTimer <= 0 && carrier.respawnTimer <= 0) {
      for (const other of alive) {
        if (other.id === carrier.id || other.crashTimer > 0 || other.respawnTimer > 0) continue;
        if (Math.hypot(other.x - carrier.x, other.y - carrier.y) < 16.5) {
          state.bombCarrierId = other.id;
          state.bombPassCooldown = 0.72;
          // Give at least 2.6s grace so last-millisecond passes are dramatic instead of instant!
          state.bombTimer = Math.max(state.bombTimer, 2.6);
          emitBurst(particles, other.x, other.y, '#ff453a', 18);
          res.notifications.push({
            eyebrow: 'BOMB PASSED!',
            headline: `${other.name} HAS THE BOMB!`,
            subline: `${carrier.name} tagged ${other.name} — RUN!`,
            icon: '💣',
            color: '#ff453a',
            tone: 'danger',
            sound: 'tag',
            feedText: `💣 ${carrier.name} passed the Bomb to ${other.name}!`,
          });
          res.needsSync = true;
          break;
        }
      }
    }

    // Fuse hit 0.0 -> BOOM! Eliminate carrier!
    if (state.bombTimer <= 0) {
      particles.emitExplosion(carrier.x, carrier.y, 0);
      emitBurst(particles, carrier.x, carrier.y, '#ff453a', 32);
      carrier.eliminated = true;
      carrier.vx = 0;
      carrier.vy = 0;
      carrier.crashTimer = 0.8;
      state.bombRound += 1;

      const remaining = cars.filter((c) => !c.eliminated);
      res.notifications.push({
        eyebrow: 'TIME BOMB DETONATED!',
        headline: `${carrier.name} ELIMINATED!`,
        subline: remaining.length === 1 ? `${remaining[0].name} is the Last Car Standing!` : `${remaining.length} cars left!`,
        icon: '💥',
        color: '#ff3b30',
        tone: 'danger',
        sound: 'boom',
        feedText: `💥 BOOM! ${carrier.name} exploded with the Bomb!`,
      });

      if (remaining.length <= 1) {
        const w = remaining[0] ?? cars[0];
        state.matchOver = true;
        state.winnerLabel = w ? `${w.name} WINS BOMB TAG!` : 'MATCH OVER';
        state.winnerColor = w?.primaryColor ?? '#facc15';
        res.matchEnded = true;
      } else {
        const nextCarrier = remaining[Math.floor(Math.random() * remaining.length)];
        state.bombCarrierId = nextCarrier.id;
        state.bombTimer = Math.max(9.5, 16.5 - (state.bombRound - 1) * 2.5);
        state.bombPassCooldown = 1.0;
      }
      res.needsSync = true;
    }
    return res;
  }

  // =========================================================================
  // 2. DEMOLITION DERBY + SHRINKING STORM RING
  // =========================================================================
  if (state.kind === 'derby') {
    state.timeRemaining = Math.max(0, state.timeRemaining - dt);
    // Shrink storm ring smoothly from 560 -> 135 over ~95 seconds!
    state.derbyRingRadius = Math.max(135, state.derbyRingRadius - 4.4 * dt);

    const cx = WORLD_WIDTH * 0.5;
    const cy = WORLD_HEIGHT * 0.5;

    // Amplify crash/takedown damage & deduct lives on crash!
    for (const bump of events.carBump) {
      if (bump.carA !== undefined && bump.carB !== undefined && bump.impact > 30) {
        const a = cars[bump.carA];
        const b = cars[bump.carB];
        if (a && b && !a.eliminated && !b.eliminated) {
          const extraDmg = Math.min(28, bump.impact * 0.24);
          if (a.boosting && !b.boosting) {
            b.damage.health = Math.max(0, b.damage.health - extraDmg * 1.5);
            a.modeScore += Math.round(extraDmg * 2);
          } else if (b.boosting && !a.boosting) {
            a.damage.health = Math.max(0, a.damage.health - extraDmg * 1.5);
            b.modeScore += Math.round(extraDmg * 2);
          } else {
            a.damage.health = Math.max(0, a.damage.health - extraDmg * 0.7);
            b.damage.health = Math.max(0, b.damage.health - extraDmg * 0.7);
          }
          if (a.damage.health <= 0 && a.damage.fireTimer <= 0 && a.crashTimer <= 0) a.damage.fireTimer = 0.25;
          if (b.damage.health <= 0 && b.damage.fireTimer <= 0 && b.crashTimer <= 0) b.damage.fireTimer = 0.25;
        }
      }
    }

    for (const c of cars) {
      if (c.eliminated) continue;
      if (c.crashTimer <= 0 && c.respawnTimer <= 0) {
        // Storm Ring damage outside the safe circle!
        const distCenter = Math.hypot(c.x - cx, c.y - cy);
        if (distCenter > state.derbyRingRadius) {
          c.damage.health = Math.max(0, c.damage.health - 22 * dt);
          if (Math.random() < 0.45) {
            particles.spawn(c.x, c.y, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, 0.25, 2.5, '#ff5722', 0);
          }
          if (c.damage.health <= 0) {
            triggerCrash(c, track, particles, events);
          }
        }
      }
    }

    if (!authoritative) return res;

    // Deduct a life whenever a car crashes/explodes
    for (const cr of events.crash) {
      const c = cars[cr.carId];
      if (!c || c.eliminated) continue;
      c.lives = Math.max(0, c.lives - 1);
      res.needsSync = true;
      if (c.lives <= 0) {
        c.eliminated = true;
        c.respawnTimer = 0;
        const alive = cars.filter((x) => !x.eliminated);
        res.notifications.push({
          eyebrow: 'WRECKED · OUT OF LIVES!',
          headline: `${c.name} KNOCKED OUT!`,
          subline: alive.length === 1 ? `${alive[0].name} wins Demolition Derby!` : `${alive.length} cars still standing!`,
          icon: '💥',
          color: '#fb923c',
          tone: 'danger',
          sound: 'boom',
          feedText: `💥 ${c.name} wrecked out of Demolition Derby!`,
        });
      } else {
        res.notifications.push({
          eyebrow: 'CAR WRECKED!',
          headline: `${c.name} — ${c.lives} ${c.lives === 1 ? 'LIFE' : 'LIVES'} LEFT`,
          subline: 'Rescue Helicopter dropping fresh chassis!',
          icon: '❤️',
          color: '#fb923c',
          tone: 'deploy',
          feedText: `💥 ${c.name} lost a life (${c.lives} left)!`,
        });
      }
    }

    const alive = cars.filter((c) => !c.eliminated);
    if (alive.length <= 1 || state.timeRemaining <= 0) {
      const ranked = sortCarsByPartyStanding('derby', cars, state);
      const w = ranked[0];
      state.matchOver = true;
      state.winnerLabel = w ? `${w.name} WINS DERBY!` : 'DERBY OVER';
      state.winnerColor = w?.primaryColor ?? '#fb923c';
      res.matchEnded = true;
      res.needsSync = true;
    }
    return res;
  }

  // =========================================================================
  // 3. KNOCKOUT ELIMINATION RACE (Last Place Explodes Every 25s!)
  // =========================================================================
  if (state.kind === 'knockout') {
    const alive = cars.filter((c) => !c.eliminated);
    if (alive.length <= 1) {
      if (authoritative) {
        const w = alive[0] ?? cars[0];
        state.matchOver = true;
        state.winnerLabel = w ? `${w.name} WINS KNOCKOUT!` : 'KNOCKOUT OVER';
        state.winnerColor = w?.primaryColor ?? '#f43f5e';
        res.matchEnded = true;
        res.needsSync = true;
      }
      return res;
    }

    const prevSec = Math.ceil(state.knockoutTimer);
    state.knockoutTimer = Math.max(0, state.knockoutTimer - dt);
    const nowSec = Math.ceil(state.knockoutTimer);
    if (nowSec < prevSec && nowSec <= 5 && nowSec > 0) {
      res.notifications.push({
        eyebrow: '',
        headline: '',
        subline: '',
        icon: '⚡',
        color: '#f43f5e',
        tone: 'danger',
        sound: 'beep',
      });
    }

    if (!authoritative) return res;

    if (state.knockoutTimer <= 0) {
      // Eliminate the active car in DEAD LAST!
      const sorted = [...alive].sort((a, b) => a.totalProgress - b.totalProgress);
      const victim = sorted[0];
      if (victim) {
        particles.emitExplosion(victim.x, victim.y, victim.layer);
        victim.eliminated = true;
        victim.vx = 0;
        victim.vy = 0;
        victim.crashTimer = 0.8;
        state.knockoutRound += 1;
        const left = cars.filter((c) => !c.eliminated);
        res.notifications.push({
          eyebrow: `ROUND ${state.knockoutRound - 1} ELIMINATION`,
          headline: `${victim.name} KNOCKED OUT!`,
          subline: left.length === 1 ? `${left[0].name} is the Knockout Champion!` : `${left.length} drivers remain — next KO in 25s!`,
          icon: '⚡',
          color: '#f43f5e',
          tone: 'danger',
          sound: 'boom',
          feedText: `⚡ KNOCKOUT! ${victim.name} exploded in last place!`,
        });

        if (left.length <= 1) {
          const w = left[0] ?? cars[0];
          state.matchOver = true;
          state.winnerLabel = w ? `${w.name} WINS KNOCKOUT!` : 'KNOCKOUT OVER';
          state.winnerColor = w?.primaryColor ?? '#f43f5e';
          res.matchEnded = true;
        } else {
          state.knockoutTimer = 25.0;
        }
        res.needsSync = true;
      }
    }
    return res;
  }

  // =========================================================================
  // 4. KING OF THE HILL (Moving Capture Dome!)
  // =========================================================================
  if (state.kind === 'koth') {
    state.timeRemaining = Math.max(0, state.timeRemaining - dt);
    state.kothMoveTimer -= dt;

    const inside: CarState[] = [];
    for (const c of cars) {
      if (c.eliminated || c.crashTimer > 0 || c.respawnTimer > 0) continue;
      if (Math.hypot(c.x - state.kothX, c.y - state.kothY) <= state.kothRadius) {
        inside.push(c);
      }
    }

    state.kothContested = inside.length >= 2;
    state.kothOwnerId = inside.length === 1 ? inside[0].id : -1;

    if (!authoritative) return res;

    const rate = inside.length === 1 ? 10.5 : 4.5;
    for (const c of inside) {
      const prevWhole = Math.floor(c.modeScore);
      c.modeScore = Math.min(state.kothTargetScore, c.modeScore + rate * dt);
      c.totalProgress = c.modeScore;
      const newWhole = Math.floor(c.modeScore);
      if (newWhole > prevWhole && newWhole % 25 === 0 && newWhole < state.kothTargetScore) {
        res.notifications.push({
          eyebrow: 'KING OF THE HILL',
          headline: `${c.name} AT ${newWhole} PTS!`,
          subline: `${state.kothTargetScore - newWhole} pts away from crowning!`,
          icon: '👑',
          color: c.primaryColor,
          tone: 'hype',
          sound: 'score',
          feedText: `👑 ${c.name} reached ${newWhole}/${state.kothTargetScore} hill points!`,
        });
        res.needsSync = true;
      }
      if (c.modeScore >= state.kothTargetScore) {
        state.matchOver = true;
        state.winnerLabel = `${c.name} IS KING OF THE HILL!`;
        state.winnerColor = c.primaryColor;
        res.matchEnded = true;
        res.needsSync = true;
        return res;
      }
    }

    // Relocate the Hill Dome every 22s!
    if (state.kothMoveTimer <= 0) {
      state.kothMoveTimer = 22.0;
      const spots = track.flagSpots ?? [{ x: WORLD_WIDTH * 0.5, y: WORLD_HEIGHT * 0.5 }];
      const far = spots.filter((s) => Math.hypot(s.x - state.kothX, s.y - state.kothY) > 260);
      const next = (far.length > 0 ? far : spots)[Math.floor(Math.random() * (far.length > 0 ? far.length : spots.length))];
      state.kothX = next.x;
      state.kothY = next.y;
      emitBurst(particles, state.kothX, state.kothY, '#38bdf8', 24);
      res.notifications.push({
        eyebrow: 'ZONE RELOCATED!',
        headline: 'NEW HILL SPAWNED!',
        subline: 'Follow the compass to claim the new Capture Dome!',
        icon: '👑',
        color: '#38bdf8',
        tone: 'deploy',
        sound: 'tag',
        feedText: '👑 Capture Dome moved to a new location!',
      });
      res.needsSync = true;
    }

    if (state.timeRemaining <= 0) {
      const ranked = sortCarsByPartyStanding('koth', cars, state);
      const w = ranked[0];
      state.matchOver = true;
      state.winnerLabel = w ? `${w.name} IS KING OF THE HILL!` : 'TIME UP';
      state.winnerColor = w?.primaryColor ?? '#38bdf8';
      res.matchEnded = true;
      res.needsSync = true;
    }
    return res;
  }

  // =========================================================================
  // 5. DRIFT KING / GYMKHANA SCORE ATTACK
  // =========================================================================
  if (state.kind === 'drift_king') {
    state.timeRemaining = Math.max(0, state.timeRemaining - dt);

    // Track cone/haybale bonus hits!
    for (const pr of events.propHit) {
      // Credit nearest car to the hit (usually human or active drifter)
      for (const c of cars) {
        if (c.isHuman && pr.involvesHuman) {
          c.driftBank += 180;
          c.driftCombo = Math.min(8.0, c.driftCombo + 0.45);
          c.driftComboTimer = 2.6;
        }
      }
    }

    for (const c of cars) {
      if (c.crashTimer > 0 || c.respawnTimer > 0) {
        if (c.driftBank > 150) {
          c.driftBank = 0;
          c.driftCombo = 1;
          c.driftComboTimer = 0;
        }
        continue;
      }

      const spd = Math.hypot(c.vx, c.vy);
      const isDrifting = c.driftIntensity > 0.22 && spd > 42 && c.z < 1.2;
      const isBigAir = c.z > 4.2 && spd > 45;

      if (isDrifting || isBigAir) {
        const surfBonus =
          c.currentSurface === SurfaceType.Gravel ||
          c.currentSurface === SurfaceType.Snow ||
          c.currentSurface === SurfaceType.WetTarmac ||
          c.currentSurface === SurfaceType.Mud
            ? 1.35
            : 1.0;
        const ptsPerSec = isBigAir ? 280 : 195 * c.driftIntensity * surfBonus;
        c.driftBank += ptsPerSec * dt;
        c.driftCombo = Math.min(8.0, c.driftCombo + (isBigAir ? 0.55 : 0.34) * dt);
        c.driftComboTimer = 2.3;
      } else if (c.driftBank > 0) {
        c.driftComboTimer -= dt;
        if (c.driftComboTimer <= 0) {
          // Cleanly bank the combo!
          const banked = Math.round(c.driftBank * c.driftCombo);
          c.modeScore += banked;
          c.totalProgress = c.modeScore;
          if (c.isHuman && !c.isRemoteHuman && banked >= 900) {
            res.notifications.push({
              eyebrow: `DRIFT COMBO BANKED (${c.driftCombo.toFixed(1)}x)`,
              headline: `+${banked.toLocaleString()} PTS!`,
              subline: `Total Score: ${c.modeScore.toLocaleString()}`,
              icon: '🔥',
              color: '#f97316',
              tone: 'hit',
              sound: 'score',
            });
          }
          c.driftBank = 0;
          c.driftCombo = 1;
          c.driftComboTimer = 0;
        }
      }
    }

    // Hard wall slam breaks unbanked combo!
    for (const wh of events.wallHit) {
      if (wh.impact > 54) {
        const c = cars[wh.carId];
        if (c && c.driftBank > 220) {
          c.driftBank = 0;
          c.driftCombo = 1;
          c.driftComboTimer = 0;
          if (c.isHuman && !c.isRemoteHuman) {
            res.notifications.push({
              eyebrow: 'HARD WALL SLAM!',
              headline: 'COMBO LOST!',
              subline: 'Keep it clean off the barriers to bank huge multipliers!',
              icon: '💔',
              color: '#ff453a',
              tone: 'danger',
            });
          }
        }
      }
    }

    if (authoritative && state.timeRemaining <= 0) {
      // Bank any active combos at the buzzer
      for (const c of cars) {
        if (c.driftBank > 0) {
          c.modeScore += Math.round(c.driftBank * c.driftCombo);
          c.driftBank = 0;
        }
      }
      const ranked = sortCarsByPartyStanding('drift_king', cars, state);
      const w = ranked[0];
      state.matchOver = true;
      state.winnerLabel = w ? `${w.name} IS DRIFT KING!` : 'TIME UP';
      state.winnerColor = w?.primaryColor ?? '#f97316';
      res.matchEnded = true;
      res.needsSync = true;
    }
    return res;
  }

  // =========================================================================
  // 6. INFECTION / OUTBREAK (1 Toxic Hunter vs Survivors!)
  // =========================================================================
  if (state.kind === 'infection') {
    state.timeRemaining = Math.max(0, state.timeRemaining - dt);

    for (const c of cars) {
      if (c.infected) {
        // Infected cars get toxic green trails & faster turbo recharge!
        c.turboEnergy = Math.min(100, c.turboEnergy + 14 * dt);
        if (Math.random() < 0.4) {
          particles.spawn(
            c.x + (Math.random() - 0.5) * 8,
            c.y + (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 28,
            (Math.random() - 0.5) * 28,
            0.3,
            2.6,
            '#4ade80',
            0,
          );
        }
      } else {
        c.modeScore += dt * 10; // Survival score!
      }
    }

    if (!authoritative) return res;

    // Check Infected -> Survivor tag!
    const infectedCars = cars.filter((c) => c.infected && c.crashTimer <= 0 && c.respawnTimer <= 0);
    const survivors = cars.filter((c) => !c.infected && c.crashTimer <= 0 && c.respawnTimer <= 0);
    for (const hunter of infectedCars) {
      for (const surv of survivors) {
        if (surv.infected || surv.powerUps.starTimer > 0) continue;
        if (Math.hypot(hunter.x - surv.x, hunter.y - surv.y) < 16.0) {
          surv.infected = true;
          hunter.modeScore += 250; // Tag bonus
          emitBurst(particles, surv.x, surv.y, '#4ade80', 26);
          const leftCount = cars.filter((x) => !x.infected).length;
          res.notifications.push({
            eyebrow: 'OUTBREAK SPREADING!',
            headline: `${surv.name} INFECTED!`,
            subline: leftCount === 0 ? 'All drivers infected — Hunters win!' : `${leftCount} ${leftCount === 1 ? 'Survivor' : 'Survivors'} remaining!`,
            icon: '🦠',
            color: '#4ade80',
            tone: 'danger',
            sound: 'tag',
            feedText: `🦠 ${hunter.name} infected ${surv.name}! (${leftCount} left)`,
          });
          res.needsSync = true;
        }
      }
    }

    const remSurvivors = cars.filter((c) => !c.infected);
    if (remSurvivors.length === 0) {
      state.matchOver = true;
      state.winnerLabel = '🦠 INFECTED WIN!';
      state.winnerColor = '#4ade80';
      res.matchEnded = true;
      res.needsSync = true;
    } else if (state.timeRemaining <= 0) {
      state.matchOver = true;
      state.winnerLabel = remSurvivors.length === 1 ? `🛡️ ${remSurvivors[0].name} SURVIVED!` : '🛡️ SURVIVORS WIN!';
      state.winnerColor = '#38bdf8';
      res.matchEnded = true;
      res.needsSync = true;
    }
    return res;
  }

  // =========================================================================
  // 7. RALLY SOCCER (2v2 Stadium Pitch with Giant Bouncy Physics Ball!)
  // =========================================================================
  if (state.kind === 'soccer' && state.soccerBall) {
    const ball = state.soccerBall;
    if (state.soccerGoalPause > 0) {
      state.soccerGoalPause -= dt;
      if (state.soccerGoalPause <= 0 && authoritative) {
        resetSoccerBallAndCars(state, track, cars);
        res.resetSoccerKickoff = true;
        res.needsSync = true;
      }
      return res;
    }

    if (!state.suddenDeath) {
      state.timeRemaining = Math.max(0, state.timeRemaining - dt);
      if (state.timeRemaining <= 0 && authoritative) {
        if (state.soccerScore[0] !== state.soccerScore[1]) {
          state.matchOver = true;
          const redWon = state.soccerScore[0] > state.soccerScore[1];
          state.winnerLabel = redWon ? '🔴 RED TEAM WINS!' : '🔵 BLUE TEAM WINS!';
          state.winnerColor = redWon ? '#ff453a' : '#3b82f6';
          res.matchEnded = true;
          res.needsSync = true;
          return res;
        } else {
          state.suddenDeath = true;
          res.notifications.push({
            eyebrow: 'TIED AT FULL TIME!',
            headline: 'GOLDEN GOAL OVERTIME!',
            subline: 'Next goal wins the championship match!',
            icon: '⚽',
            color: '#facc15',
            tone: 'hype',
            sound: 'beep',
            feedText: '⚽ GOLDEN GOAL OVERTIME! Next goal wins!',
          });
          res.needsSync = true;
        }
      }
    }

    // Physics step for giant 3D Soccer Ball (rolling, bouncing, car shots, wall & goal detection!)
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    ball.z += ball.vz * dt;
    ball.vz -= 210 * dt;
    if (ball.z <= 0) {
      ball.z = 0;
      if (Math.abs(ball.vz) > 24) {
        ball.vz = -ball.vz * 0.62;
      } else {
        ball.vz = 0;
      }
    }
    const ballDrag = Math.pow(ball.z > 0.5 ? 0.994 : 0.985, dt * 60);
    ball.vx *= ballDrag;
    ball.vy *= ballDrag;
    ball.rotZ -= (ball.vx * dt) / ball.radius;
    ball.rotX += (ball.vy * dt) / ball.radius;

    // Car-vs-Ball elastic shot collisions!
    for (const c of cars) {
      if (c.crashTimer > 0 || c.respawnTimer > 0) continue;
      if (Math.abs(c.z - ball.z) > 22) continue;
      const dx = ball.x - c.x;
      const dy = ball.y - c.y;
      const dist = Math.hypot(dx, dy);
      const minD = ball.radius + 7.4;
      if (dist > 0.01 && dist < minD) {
        const nx = dx / dist;
        const ny = dy / dist;
        ball.x = c.x + nx * (minD + 0.5);
        ball.y = c.y + ny * (minD + 0.5);
        const carSpd = Math.hypot(c.vx, c.vy);
        const shotPower = Math.max(95, carSpd * (c.boosting ? 1.85 : 1.48) + 45);
        ball.vx = nx * shotPower + c.vx * 0.45;
        ball.vy = ny * shotPower + c.vy * 0.45;
        if (carSpd > 85 || c.boosting) {
          ball.vz = Math.max(ball.vz, 48 + Math.min(75, carSpd * 0.35));
        }
        ball.lastTouchCarId = c.id;
        // Slight recoil on car
        c.vx -= nx * 24;
        c.vy -= ny * 24;
        particles.emitSparks(ball.x - nx * ball.radius, ball.y - ny * ball.radius, nx, ny, 0, 8);
        events.carBump.push({ impact: Math.max(35, carSpd * 0.5), involvesHuman: c.isHuman && !c.isRemoteHuman });
      }
    }

    // Stadium walls & West/East Goals!
    const ab = track.arenaBounds ?? { minX: 62, maxX: WORLD_WIDTH - 62, minY: 52, maxY: WORLD_HEIGHT - 52, cornerRadius: 96 };
    const goalHalfW = track.goalHalfWidth ?? 112;
    const cy = WORLD_HEIGHT * 0.5;
    const inGoalMouthY = Math.abs(ball.y - cy) < goalHalfW - ball.radius * 0.3;

    // North & South sideline walls
    if (ball.y - ball.radius < ab.minY) {
      ball.y = ab.minY + ball.radius;
      ball.vy = Math.abs(ball.vy) * 0.82;
    } else if (ball.y + ball.radius > ab.maxY) {
      ball.y = ab.maxY - ball.radius;
      ball.vy = -Math.abs(ball.vy) * 0.82;
    }

    // West Goal (Red Team's net -> Blue Team scores!) & East Goal (Blue Team's net -> Red Team scores!)
    if (ball.x - ball.radius < ab.minX) {
      if (inGoalMouthY && authoritative) {
        // BLUE TEAM SCORES!
        state.soccerScore[1] += 1;
        const scorer = cars[ball.lastTouchCarId];
        if (scorer && scorer.team === 1) scorer.modeScore += 1;
        emitBurst(particles, ab.minX + 12, ball.y, '#3b82f6', 36);
        const won = state.soccerScore[1] >= state.soccerTargetGoals || state.suddenDeath;
        res.notifications.push({
          eyebrow: `GOAL!! RED ${state.soccerScore[0]} — ${state.soccerScore[1]} BLUE`,
          headline: '🔵 BLUE TEAM SCORES!',
          subline: scorer ? `Goal by ${scorer.name}!` : 'What a strike into the net!',
          icon: '⚽',
          color: '#3b82f6',
          tone: 'hype',
          sound: 'score',
          feedText: `⚽ GOAL! Blue Team scores (${state.soccerScore[0]}-${state.soccerScore[1]})!`,
        });
        if (won) {
          state.matchOver = true;
          state.winnerLabel = '🔵 BLUE TEAM WINS!';
          state.winnerColor = '#3b82f6';
          res.matchEnded = true;
        } else {
          state.soccerGoalPause = 1.9;
        }
        res.needsSync = true;
      } else {
        ball.x = ab.minX + ball.radius;
        ball.vx = Math.abs(ball.vx) * 0.82;
      }
    } else if (ball.x + ball.radius > ab.maxX) {
      if (inGoalMouthY && authoritative) {
        // RED TEAM SCORES!
        state.soccerScore[0] += 1;
        const scorer = cars[ball.lastTouchCarId];
        if (scorer && scorer.team === 0) scorer.modeScore += 1;
        emitBurst(particles, ab.maxX - 12, ball.y, '#ff453a', 36);
        const won = state.soccerScore[0] >= state.soccerTargetGoals || state.suddenDeath;
        res.notifications.push({
          eyebrow: `GOAL!! RED ${state.soccerScore[0]} — ${state.soccerScore[1]} BLUE`,
          headline: '🔴 RED TEAM SCORES!',
          subline: scorer ? `Goal by ${scorer.name}!` : 'Rocket shot into the corner!',
          icon: '⚽',
          color: '#ff453a',
          tone: 'hype',
          sound: 'score',
          feedText: `⚽ GOAL! Red Team scores (${state.soccerScore[0]}-${state.soccerScore[1]})!`,
        });
        if (won) {
          state.matchOver = true;
          state.winnerLabel = '🔴 RED TEAM WINS!';
          state.winnerColor = '#ff453a';
          res.matchEnded = true;
        } else {
          state.soccerGoalPause = 1.9;
        }
        res.needsSync = true;
      } else {
        ball.x = ab.maxX - ball.radius;
        ball.vx = -Math.abs(ball.vx) * 0.82;
      }
    }
    return res;
  }

  // =========================================================================
  // 8. DRONE VS. DRIVERS (1v3 Armed Aerial Boss Drone!)
  // =========================================================================
  if (state.kind === 'drone_hunt') {
    state.timeRemaining = Math.max(0, state.timeRemaining - dt);
    for (let i = 0; i < 4; i++) {
      if (state.droneCooldowns[i] > 0) {
        state.droneCooldowns[i] = Math.max(0, state.droneCooldowns[i] - dt);
      }
    }

    if (!authoritative) return res;

    // Track driver wrecks!
    for (const cr of events.crash) {
      const c = cars[cr.carId];
      if (!c || c.eliminated) continue;
      c.lives = Math.max(0, c.lives - 1);
      state.droneTakedowns += 1;
      res.needsSync = true;
      if (c.lives <= 0) {
        c.eliminated = true;
        c.respawnTimer = 0;
        const left = cars.filter((x) => !x.eliminated);
        res.notifications.push({
          eyebrow: 'DRONE TAKEDOWN!',
          headline: `${c.name} DESTROYED!`,
          subline: left.length === 0 ? 'All drivers eliminated — Drone Boss wins!' : `${left.length} drivers still racing!`,
          icon: '🛸',
          color: '#22d3ee',
          tone: 'hit',
          sound: 'boom',
          feedText: `🛸 Drone destroyed ${c.name}! (${left.length} left)`,
        });
      }
    }

    const alive = cars.filter((c) => !c.eliminated);
    const anyEscaped = alive.some((c) => c.lap > state.droneTargetLaps);
    if (alive.length === 0 || state.timeRemaining <= 0) {
      state.matchOver = true;
      state.winnerLabel = '🛸 DRONE BOSS WINS!';
      state.winnerColor = '#22d3ee';
      res.matchEnded = true;
      res.needsSync = true;
    } else if (anyEscaped) {
      const escaper = alive.find((c) => c.lap > state.droneTargetLaps) ?? alive[0];
      state.matchOver = true;
      state.winnerLabel = `🏁 ${escaper.name} ESCAPED THE DRONE!`;
      state.winnerColor = escaper.primaryColor;
      res.matchEnded = true;
      res.needsSync = true;
    }
    return res;
  }

  return res;
}
