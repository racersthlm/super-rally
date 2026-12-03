import {
  BakedTrack,
  CarState,
  CTF_TARGET_FLAGS,
  CTF_TIME_LIMIT,
  CtfFlagState,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../types';
import { ParticleSystem } from './particles';

export interface CtfStepResult {
  capturedBy: CarState | null;
  newFlagSpawned: boolean;
  enteredSuddenDeath: boolean;
  matchEnded: boolean;
  winnerId: number;
}

const FLAG_CAPTURE_RADIUS = 19.0;

/** Pick a strategic, well-spaced next flag location far from the previous flag and crowded cars */
export function pickNextFlagSpot(
  track: BakedTrack,
  prevX: number,
  prevY: number,
  cars: CarState[],
): { x: number; y: number } {
  const spots = track.flagSpots;
  if (!spots || spots.length === 0) {
    return { x: WORLD_WIDTH * 0.5, y: WORLD_HEIGHT * 0.5 };
  }

  // Prefer spots at least 320u from previous flag and 115u from any car so players race across the arena!
  const candidates: Array<{ x: number; y: number }> = [];
  for (const s of spots) {
    const distPrev = Math.hypot(s.x - prevX, s.y - prevY);
    if (distPrev < 320) continue;
    const tooCloseCar = cars.some((c) => Math.hypot(c.x - s.x, c.y - s.y) < 115);
    if (tooCloseCar) continue;
    candidates.push(s);
  }
  if (candidates.length > 0) {
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  // Relax car-proximity rule if arena is busy
  const farSpots = spots.filter((s) => Math.hypot(s.x - prevX, s.y - prevY) >= 240);
  if (farSpots.length > 0) {
    return farSpots[Math.floor(Math.random() * farSpots.length)];
  }
  return spots[Math.floor(Math.random() * spots.length)];
}

/** Create fresh Capture the Flag match state with Flag #1 dead-center for an explosive kickoff! */
export function createInitialCtfState(track: BakedTrack): CtfFlagState {
  const first =
    track.flagSpots && track.flagSpots.length > 0
      ? track.flagSpots[0]
      : { x: WORLD_WIDTH * 0.5, y: WORLD_HEIGHT * 0.5 };
  return {
    active: true,
    x: first.x,
    y: first.y,
    seq: 1,
    spawnPulse: 1.0,
    lastScorerId: -1,
    targetScore: CTF_TARGET_FLAGS,
    timeRemaining: CTF_TIME_LIMIT,
    suddenDeath: false,
  };
}

/** Emit a celebratory golden + team-colored fireworks burst at the captured flag location */
export function emitFlagCaptureBurst(
  particles: ParticleSystem,
  x: number,
  y: number,
  teamColor: string,
): void {
  for (let k = 0; k < 28; k++) {
    const a = (k / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
    const spd = 48 + Math.random() * 96;
    const col = k % 3 === 0 ? '#facc15' : k % 3 === 1 ? teamColor : '#ffffff';
    particles.spawn(
      x,
      y,
      Math.cos(a) * spd,
      Math.sin(a) * spd,
      0.55 + Math.random() * 0.35,
      3.4,
      col,
      0,
    );
  }
}

/** Sort cars by CTF standings (flagScore descending, then finishOrder/id) */
export function sortCarsByCtfStanding(cars: CarState[]): CarState[] {
  return [...cars].sort((a, b) => {
    if (b.flagScore !== a.flagScore) return b.flagScore - a.flagScore;
    if (a.finished && b.finished) return a.finishOrder - b.finishOrder;
    if (a.finished) return -1;
    if (b.finished) return 1;
    return a.id - b.id;
  });
}

/**
 * Step Capture the Flag clock, capture collision, scoring, next-flag spawning, and sudden-death tiebreakers!
 * When `authoritative` is false (non-host online client), only local visual pulses/clock tick and host syncs captures.
 */
export function stepCtfFlag(
  flag: CtfFlagState,
  track: BakedTrack,
  cars: CarState[],
  particles: ParticleSystem,
  dt: number,
  authoritative = true,
): CtfStepResult {
  const res: CtfStepResult = {
    capturedBy: null,
    newFlagSpawned: false,
    enteredSuddenDeath: false,
    matchEnded: false,
    winnerId: -1,
  };

  if (flag.spawnPulse > 0) {
    flag.spawnPulse = Math.max(0, flag.spawnPulse - dt * 1.45);
  }

  if (!flag.active) return res;

  // Countdown match clock (unless already in Sudden Death overtime)
  if (!flag.suddenDeath) {
    flag.timeRemaining = Math.max(0, flag.timeRemaining - dt);
    if (flag.timeRemaining <= 0 && authoritative) {
      const sorted = sortCarsByCtfStanding(cars);
      const topScore = sorted[0]?.flagScore ?? 0;
      const secondScore = sorted[1]?.flagScore ?? -1;
      if (sorted.length <= 1 || topScore > secondScore) {
        flag.active = false;
        res.matchEnded = true;
        res.winnerId = sorted[0]?.id ?? 0;
        return res;
      } else {
        // Tied for 1st when time expires -> SUDDEN DEATH: NEXT FLAG WINS!
        flag.suddenDeath = true;
        flag.spawnPulse = 1.0;
        res.enteredSuddenDeath = true;
      }
    }
  }

  if (!authoritative) return res;

  // Check capture by any active car!
  let capturer: CarState | null = null;
  let bestDist = FLAG_CAPTURE_RADIUS;

  for (const car of cars) {
    if (car.crashTimer > 0 || car.respawnTimer > 0) continue;
    if (car.z > 24) continue;
    const d = Math.hypot(car.x - flag.x, car.y - flag.y);
    if (d < bestDist) {
      bestDist = d;
      capturer = car;
    }
  }

  if (capturer) {
    const oldX = flag.x;
    const oldY = flag.y;
    capturer.flagScore += 1;
    capturer.totalProgress = capturer.flagScore;
    capturer.turboEnergy = Math.min(100, capturer.turboEnergy + 35);
    capturer.invulnTimer = Math.max(capturer.invulnTimer, 0.55);
    flag.lastScorerId = capturer.id;

    emitFlagCaptureBurst(particles, oldX, oldY, capturer.primaryColor);
    res.capturedBy = capturer;

    if (capturer.flagScore >= flag.targetScore || flag.suddenDeath) {
      flag.active = false;
      res.matchEnded = true;
      res.winnerId = capturer.id;
    } else {
      const next = pickNextFlagSpot(track, oldX, oldY, cars);
      flag.x = next.x;
      flag.y = next.y;
      flag.seq += 1;
      flag.spawnPulse = 1.0;
      res.newFlagSpawned = true;
      // Shimmer burst at the newly spawned flag beacon
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        particles.spawn(
          flag.x,
          flag.y,
          Math.cos(a) * 52,
          Math.sin(a) * 52,
          0.42,
          2.8,
          '#facc15',
          0,
        );
      }
    }
  }

  return res;
}
