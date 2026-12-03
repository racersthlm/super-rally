import {
  BakedTrack,
  CarState,
  DragCarState,
  InputState,
  PartyModeState,
  SurfaceType,
} from '../types';
import { ParticleSystem } from './particles';

export const DRAG_MAX_GEAR = 6;
export const DRAG_MAX_RPM = 8000;
export const DRAG_IDLE_RPM = 1100;
export const DRAG_SPEED_TO_KMH = 1.95;

/** Exact speed (world units/sec) at 8,000 RPM redline per gear 1..6.
 *  Gear 6 is a tall overdrive so the car pulls relentlessly all the way through the 402m finish traps! */
const GEAR_TOP_SPEED = [0, 40, 70, 102, 134, 166, 224];
/** Speed at ~3,400 RPM lower band per gear 1..6 so RPM sweeps smoothly without premature redline */
const GEAR_MIN_SPEED = [0, 0, 26, 52, 80, 110, 136];
/** Base acceleration force (world units/sec^2) per gear 1..6 */
const GEAR_BASE_ACCEL = [0, 26, 21.5, 18.0, 15.2, 13.0, 11.4];

export interface DragShiftEvent {
  carId: number;
  isHuman: boolean;
  quality: 'perfect' | 'good' | 'early' | 'late';
  text: string;
  color: string;
  isLaunch?: boolean;
  wheelspin?: boolean;
}

export interface DragStepResult {
  shifts: DragShiftEvent[];
  finishedCarIds: number[];
}

function rollAiLaunchRpm(skillTier: number): number {
  const r = Math.random();
  const perfChance = 0.18 + skillTier * 0.24; // 18%..42%
  const goodChance = 0.34;
  const spinChance = 0.22;
  if (r < perfChance) {
    return 4720 + Math.random() * 860; // PERFECT launch window
  }
  if (r < perfChance + goodChance) {
    return Math.random() < 0.5
      ? 4150 + Math.random() * 460
      : 5700 + Math.random() * 520; // GOOD launch
  }
  if (r < perfChance + goodChance + spinChance) {
    return 6420 + Math.random() * 1250; // WHEELSPIN (too eager!)
  }
  return 2450 + Math.random() * 1450; // BOGGED (too low!)
}

function rollAiShiftPlan(
  win: { min: number; max: number },
  skillTier: number,
): { targetRpm: number; holdTimer: number } {
  const r = Math.random();
  const perfChance = 0.18 + skillTier * 0.26; // 18%..44% per gear
  const goodChance = 0.34;
  const earlyChance = 0.22 - skillTier * 0.06;
  if (r < perfChance) {
    return {
      targetRpm: win.min + 60 + Math.random() * Math.max(80, win.max - win.min - 120),
      holdTimer: 0,
    };
  }
  if (r < perfChance + goodChance) {
    const slightlyEarly = Math.random() < 0.55;
    return {
      targetRpm: slightlyEarly
        ? win.min - 140 - Math.random() * 320
        : win.max + 45 + Math.random() * 185,
      holdTimer: 0,
    };
  }
  if (r < perfChance + goodChance + earlyChance) {
    // Early shift (bogs briefly!)
    return {
      targetRpm: win.min - 580 - Math.random() * 480,
      holdTimer: 0,
    };
  }
  // Over-rev / late shift (hangs briefly on redline limiter!)
  return {
    targetRpm: DRAG_MAX_RPM - 260,
    holdTimer: 0.08 + Math.random() * (0.26 - skillTier * 0.1),
  };
}

export function createDragCarStates(cars: CarState[]): DragCarState[] {
  // Varied skill profiles per lane with fresh per-heat randomness so CPUs never feel robotic!
  const laneBaseSkill = [0.65, 0.72, 0.45, 0.22];
  return cars.map((car, idx) => {
    const base = laneBaseSkill[idx % laneBaseSkill.length];
    const aiSkillTier = Math.max(0.08, Math.min(0.9, base + (Math.random() - 0.5) * 0.34));
    const win1 = getShiftWindowForGear(1);
    const plan1 = rollAiShiftPlan(win1, aiSkillTier);
    return {
      carId: car.id,
      gear: 0,
      rpm: DRAG_IDLE_RPM,
      maxRpm: DRAG_MAX_RPM,
      launchMinRpm: 4650,
      launchMaxRpm: 5650,
      shiftMinRpm: win1.min,
      shiftMaxRpm: win1.max,
      wheelspinTimer: 0,
      bogTimer: 0,
      surgeTimer: 0,
      redlineTimer: 0,
      launchRating: '',
      lastShiftText: '',
      lastShiftColor: '#facc15',
      lastShiftTimer: 0,
      perfectShifts: 0,
      totalShifts: 0,
      trapSpeedKmh: 0,
      etTime: null,
      aiLaunchRpm: rollAiLaunchRpm(aiSkillTier),
      aiShiftTargetRpm: plan1.targetRpm,
      aiSkillTier,
      aiReactionDelay: 0.05 + (1 - aiSkillTier) * 0.16 + Math.random() * 0.14,
      aiShiftHoldTimer: plan1.holdTimer,
      aiUsesNitro: Math.random() < 0.22 + aiSkillTier * 0.28,
    };
  });
}

function getShiftWindowForGear(gear: number): { min: number; max: number } {
  // Slightly tighter sweet spot in higher gears for crisp skill expression!
  const tighten = Math.max(0, gear - 1) * 45;
  return {
    min: 6860 + tighten,
    max: 7540 - tighten * 0.45,
  };
}

/** Step staging revving during the NHRA Christmas Tree countdown! */
export function stepDragStaging(
  state: PartyModeState,
  cars: CarState[],
  inputs: InputState[],
  particles: ParticleSystem,
  dt: number,
): void {
  const dragCars = state.dragCars;
  if (!dragCars) return;
  state.dragStaging = true;

  for (let i = 0; i < cars.length; i++) {
    const car = cars[i];
    const dc = dragCars[i];
    if (!dc) continue;

    dc.gear = 0;
    const inp = inputs[i];
    let wantsGas = false;

    if (car.isHuman && !car.isRemoteHuman) {
      wantsGas = Boolean(inp?.up);
    } else if (!car.isHuman) {
      // AI feathers throttle to hover near its target launch RPM!
      const wobble = Math.sin(performance.now() * 0.008 + i * 2.1) * 260;
      wantsGas = dc.rpm < dc.aiLaunchRpm + wobble;
    }

    if (wantsGas) {
      dc.rpm = Math.min(DRAG_MAX_RPM, dc.rpm + 4750 * dt);
    } else {
      dc.rpm = Math.max(DRAG_IDLE_RPM, dc.rpm - 3850 * dt);
    }

    // Rev-limiter bounce on staging line if mashed to 8000 RPM
    if (dc.rpm >= DRAG_MAX_RPM - 80 && wantsGas) {
      dc.rpm = DRAG_MAX_RPM - 240 + Math.random() * 260;
      if (Math.random() < 0.35) {
        particles.emitBackfirePop(car.x - 6.5, car.y, car.angle, 0, 0, 0);
      }
    }

    // Subtle tactile engine-rev chassis vibration on the starting line!
    const revFrac = Math.max(0, (dc.rpm - DRAG_IDLE_RPM) / (DRAG_MAX_RPM - DRAG_IDLE_RPM));
    car.suspension.throttleActive = wantsGas;
    car.suspension.roll = Math.sin(performance.now() * 0.045 + i) * 0.025 * revFrac;
    car.suspension.heave = Math.sin(performance.now() * 0.06 + i) * 0.05 * revFrac;
    car.vx = 0;
    car.vy = 0;
    car.angle = 0;
  }
}

/** Fire the GREEN-LIGHT LAUNCH for all cars the instant the Christmas Tree turns GREEN! */
export function triggerDragLaunch(
  state: PartyModeState,
  cars: CarState[],
  particles: ParticleSystem,
): DragShiftEvent[] {
  const dragCars = state.dragCars;
  const out: DragShiftEvent[] = [];
  if (!dragCars) return out;
  state.dragStaging = false;

  for (let i = 0; i < cars.length; i++) {
    const car = cars[i];
    const dc = dragCars[i];
    if (!dc) continue;

    dc.gear = 1;
    const win = getShiftWindowForGear(1);
    dc.shiftMinRpm = win.min;
    dc.shiftMaxRpm = win.max;

    const rpm = dc.rpm;
    let quality: DragShiftEvent['quality'] = 'good';
    let text = 'GOOD LAUNCH';
    let color = '#38bdf8';
    let wheelspin = false;

    if (rpm >= dc.launchMinRpm && rpm <= dc.launchMaxRpm) {
      // PERFECT LAUNCH! Explosive hook-up, big squat, turbo flame burst!
      quality = 'perfect';
      text = '⚡ PERFECT LAUNCH!';
      color = '#2ee59d';
      dc.launchRating = 'PERFECT';
      dc.surgeTimer = 0.95;
      car.vx = 18;
      car.suspension.pitch = -0.22;
      car.suspension.pitchVel = -1.4;
      for (let k = 0; k < 6; k++) {
        particles.emitTurboFlame(car.x - 6.5, car.y, 0, 40, 0, 0);
      }
      particles.emitBackfirePop(car.x - 6.5, car.y, 0, 20, 0, 0);
    } else if (rpm > dc.launchMaxRpm + 620) {
      // TOO HIGH RPM -> VIOLENT WHEELSPIN!
      quality = 'late';
      text = '💨 WHEELSPIN!';
      color = '#ff453a';
      wheelspin = true;
      dc.launchRating = 'WHEELSPIN';
      dc.wheelspinTimer = 1.3;
      car.vx = 6;
      car.suspension.pitch = -0.14;
      for (let k = 0; k < 10; k++) {
        particles.emitSurfaceSpray(car.x - 5.5, car.y, -40, (Math.random() - 0.5) * 28, SurfaceType.Tarmac, 1.0, 0);
      }
    } else if (rpm < dc.launchMinRpm - 620) {
      // TOO LOW RPM -> ENGINE BOGGED!
      quality = 'early';
      text = '🐌 BOGGED START!';
      color = '#fb923c';
      dc.launchRating = 'BOGGED';
      dc.bogTimer = 1.15;
      car.vx = 3.5;
    } else {
      // GOOD LAUNCH (just outside the tight green core)
      quality = 'good';
      text = '👍 GOOD LAUNCH';
      color = '#38bdf8';
      dc.launchRating = 'GOOD';
      dc.surgeTimer = 0.35;
      car.vx = 12;
      car.suspension.pitch = -0.15;
    }

    dc.lastShiftText = text;
    dc.lastShiftColor = color;
    dc.lastShiftTimer = 1.45;
    dc.rpm = Math.max(2400, rpm * 0.58);

    out.push({
      carId: car.id,
      isHuman: car.isHuman && !car.isRemoteHuman,
      quality,
      text,
      color,
      isLaunch: true,
      wheelspin,
    });
  }

  return out;
}

/** Attempt a Spacebar manual upshift (Gear 1 -> 2 -> 3 -> 4 -> 5 -> 6) and grade RPM timing! */
export function performDragUpshift(
  car: CarState,
  dc: DragCarState,
  particles: ParticleSystem,
): DragShiftEvent | null {
  if (dc.gear <= 0 || dc.gear >= DRAG_MAX_GEAR || car.finished) return null;

  const rpm = dc.rpm;
  const minRpm = dc.shiftMinRpm;
  const maxRpm = dc.shiftMaxRpm;

  dc.gear += 1;
  dc.totalShifts += 1;
  dc.wheelspinTimer = 0;
  dc.redlineTimer = 0;

  let quality: DragShiftEvent['quality'] = 'good';
  let text = '👍 GOOD SHIFT';
  let color = '#38bdf8';

  if (rpm >= minRpm && rpm <= maxRpm) {
    quality = 'perfect';
    text = '⚡ PERFECT SHIFT!';
    color = '#2ee59d';
    dc.perfectShifts += 1;
    dc.surgeTimer = 0.78;
    dc.bogTimer = 0;
    car.vx += 6.5;
    car.suspension.pitch = -0.17;
    car.suspension.pitchVel = -1.1;
    particles.emitBackfirePop(car.x - 6.5, car.y, 0, car.vx * 0.4, 0, 0);
    for (let k = 0; k < 4; k++) {
      particles.emitTurboFlame(car.x - 6.5, car.y, 0, car.vx, 0, 0);
    }
  } else if (rpm > maxRpm + 260) {
    quality = 'late';
    text = '🔥 OVER-REV SHIFT!';
    color = '#ff453a';
    dc.bogTimer = 0.4;
    dc.surgeTimer = 0;
  } else if (rpm < minRpm - 520) {
    quality = 'early';
    text = '🐌 EARLY SHIFT!';
    color = '#fb923c';
    dc.bogTimer = 0.85;
    dc.surgeTimer = 0;
  } else {
    quality = 'good';
    text = '👍 GOOD SHIFT';
    color = '#38bdf8';
    dc.surgeTimer = 0.24;
    dc.bogTimer = 0;
    car.vx += 3.5;
    car.suspension.pitch = -0.1;
  }

  // Update shift sweet spot for the new gear & drop RPM smoothly to the new gear's band!
  const nextWin = getShiftWindowForGear(dc.gear);
  dc.shiftMinRpm = nextWin.min;
  dc.shiftMaxRpm = nextWin.max;
  dc.rpm = Math.max(3200, Math.min(5400, rpm * 0.66));
  dc.lastShiftText = text;
  dc.lastShiftColor = color;
  dc.lastShiftTimer = 1.25;
  const nextPlan = rollAiShiftPlan(nextWin, dc.aiSkillTier);
  dc.aiShiftTargetRpm = nextPlan.targetRpm;
  dc.aiShiftHoldTimer = nextPlan.holdTimer;

  return {
    carId: car.id,
    isHuman: car.isHuman && !car.isRemoteHuman,
    quality,
    text,
    color,
  };
}

/**
 * Step live 4-Lane Quarter-Mile Drag Racing physics, RPM climb, wheelspin/bog/surge, AI shifting & finish trap!
 */
export function stepDragRace(
  state: PartyModeState,
  _track: BakedTrack,
  cars: CarState[],
  inputs: InputState[],
  shiftPressed: boolean[],
  particles: ParticleSystem,
  raceTime: number,
  dt: number,
  authoritative = true,
): DragStepResult {
  const res: DragStepResult = { shifts: [], finishedCarIds: [] };
  const dragCars = state.dragCars;
  if (!dragCars) return res;

  const startX = state.dragStartX;
  const finishX = state.dragFinishX;
  const stripLen = Math.max(100, finishX - startX);
  const laneYs = [265, 355, 445, 535];

  for (let i = 0; i < cars.length; i++) {
    const car = cars[i];
    const dc = dragCars[i];
    if (!dc) continue;

    if (dc.wheelspinTimer > 0) dc.wheelspinTimer = Math.max(0, dc.wheelspinTimer - dt);
    if (dc.bogTimer > 0) dc.bogTimer = Math.max(0, dc.bogTimer - dt);
    if (dc.surgeTimer > 0) dc.surgeTimer = Math.max(0, dc.surgeTimer - dt);
    if (dc.lastShiftTimer > 0) dc.lastShiftTimer = Math.max(0, dc.lastShiftTimer - dt);

    // Remote human cars (and Host-owned AI cars on online guests) are interpolated by telemetry packets
    if (car.isRemoteHuman || (!car.isHuman && !authoritative)) {
      car.totalProgress = Math.max(0, Math.min(1.2, (car.x - startX) / stripLen));
      if (!car.finished && car.x >= finishX) {
        car.finished = true;
        car.finishTime = raceTime;
        dc.etTime = raceTime;
        dc.trapSpeedKmh = Math.round(Math.hypot(car.vx, car.vy) * DRAG_SPEED_TO_KMH);
        res.finishedCarIds.push(car.id);
      }
      continue;
    }

    const inp = inputs[i];
    const isHumanLocal = car.isHuman && !car.isRemoteHuman;

    // Coast smoothly past the checkered line once finished!
    if (car.finished) {
      car.vx *= Math.pow(0.96, dt * 60);
      car.x = Math.min(1252, car.x + car.vx * dt);
      dc.rpm = Math.max(DRAG_IDLE_RPM, dc.rpm - 3200 * dt);
      car.boosting = false;
      car.suspension.throttleActive = false;
      car.suspension.pitch *= Math.exp(-6 * dt);
      continue;
    }

    // Handle Spacebar / Enter manual upshift for humans, or randomized human-like AI upshift!
    if (isHumanLocal) {
      if (shiftPressed[i] && dc.gear > 0 && dc.gear < DRAG_MAX_GEAR) {
        const ev = performDragUpshift(car, dc, particles);
        if (ev) res.shifts.push(ev);
      }
    } else if (!car.isHuman && dc.gear > 0 && dc.gear < DRAG_MAX_GEAR) {
      if (dc.rpm >= dc.aiShiftTargetRpm) {
        if (dc.aiShiftHoldTimer > 0) {
          dc.aiShiftHoldTimer = Math.max(0, dc.aiShiftHoldTimer - dt);
        } else {
          const ev = performDragUpshift(car, dc, particles);
          if (ev) res.shifts.push(ev);
        }
      }
    }

    const gear = Math.max(1, Math.min(DRAG_MAX_GEAR, dc.gear || 1));
    const topSpd = GEAR_TOP_SPEED[gear];
    const minSpd = GEAR_MIN_SPEED[gear];
    const baseAcc = GEAR_BASE_ACCEL[gear];

    // Throttle: human holds W / Up; AI has slight realistic green-light reaction delay!
    if (!car.isHuman && dc.aiReactionDelay > 0) {
      dc.aiReactionDelay = Math.max(0, dc.aiReactionDelay - dt);
    }
    const wantsGas = isHumanLocal ? Boolean(inp?.up) : dc.aiReactionDelay <= 0;
    const wantsNitro = isHumanLocal
      ? Boolean(inp?.boost) && gear >= 3
      : dc.aiUsesNitro && gear >= 5 && car.turboEnergy >= 65;

    if (wantsNitro && (car.boosting ? car.turboEnergy > 1 : car.turboEnergy >= 50)) {
      car.boosting = true;
      car.turboEnergy = Math.max(0, car.turboEnergy - 42 * dt);
    } else {
      car.boosting = false;
    }

    // Torque multiplier from Launch/Shift quality + Nitrous!
    let torqueMult = 1.0;
    if (dc.wheelspinTimer > 0) {
      torqueMult *= 0.44;
      car.driftIntensity = 0.85;
      // Billowing white burnout smoke while spinning tires!
      if (Math.random() < 0.72) {
        particles.emitSurfaceSpray(car.x - 5.5, car.y, -35, (Math.random() - 0.5) * 24, SurfaceType.Tarmac, 0.95, 0);
      }
    } else {
      car.driftIntensity = 0;
    }
    if (dc.bogTimer > 0) torqueMult *= 0.52;
    if (dc.surgeTimer > 0) torqueMult *= 1.32;
    if (car.boosting) {
      torqueMult *= 1.18;
      particles.emitTurboFlame(car.x - 6.5, car.y, 0, car.vx, 0, 0);
    }

    // Powerband curve: peaks smoothly around 5,000-7,500 RPM, cuts out at redline limiter in Gears 1-5!
    const atRedline = gear < DRAG_MAX_GEAR && dc.rpm >= DRAG_MAX_RPM - 110;
    if (atRedline && wantsGas) {
      dc.redlineTimer += dt;
      torqueMult *= 0.06; // Hitting the rev limiter kills acceleration until you press Space to shift!
      if (Math.random() < 0.35) {
        particles.emitBackfirePop(car.x - 6.5, car.y, 0, car.vx * 0.5, 0, 0);
      }
    } else {
      dc.redlineTimer = 0;
    }

    const effTop = topSpd * (car.boosting ? 1.12 : 1.0) * (dc.surgeTimer > 0 ? 1.06 : 1.0);
    if (wantsGas) {
      if (car.vx < effTop) {
        car.vx += baseAcc * torqueMult * dt;
      } else if (gear < DRAG_MAX_GEAR) {
        // Soft rev-limiter ceiling on gears 1-5 (prompts Spacebar upshift)
        car.vx += (effTop - car.vx) * Math.min(1, 2.5 * dt);
      }
      // In Gear 6 (top overdrive), never artificially brake the car back down!
    } else {
      car.vx *= Math.pow(0.982, dt * 60);
    }

    // Update RPM cleanly from current speed across this gear's exact speed span!
    const gearSpan = Math.max(20, topSpd - minSpd);
    const speedFrac = Math.max(0, Math.min(1.06, (car.vx - minSpd) / gearSpan));
    const rpmFloor = gear === 1 ? 2200 : 3500;
    let targetRpm = rpmFloor + speedFrac * (DRAG_MAX_RPM - rpmFloor);
    if (dc.wheelspinTimer > 0 && wantsGas) {
      targetRpm = Math.max(targetRpm, 7250 + Math.sin(raceTime * 40) * 320);
    }
    if (wantsGas && targetRpm > DRAG_MAX_RPM - 60) {
      targetRpm = DRAG_MAX_RPM - 190 + Math.random() * 210;
    }
    if (!wantsGas) {
      targetRpm = Math.max(DRAG_IDLE_RPM, targetRpm * 0.65);
    }
    dc.rpm += (targetRpm - dc.rpm) * Math.min(1, 14 * dt);

    // Keep car dead-straight in its assigned drag lane!
    const targetLaneY = laneYs[i % laneYs.length];
    car.x += car.vx * dt;
    car.y += (targetLaneY - car.y) * Math.min(1, 10 * dt);
    car.vy = 0;
    car.angle = 0;
    car.layer = 0;
    car.currentSurface = SurfaceType.Tarmac;
    car.suspension.throttleActive = wantsGas;
    car.suspension.rearGrounded = true;
    // Elastic pitch squat recovery
    const targetPitch = wantsGas && dc.bogTimer <= 0 && !atRedline ? -0.055 * Math.min(1.8, torqueMult) : 0;
    car.suspension.pitch += (targetPitch - car.suspension.pitch) * Math.min(1, 9 * dt);
    car.suspension.roll *= Math.exp(-10 * dt);
    car.suspension.heave *= Math.exp(-10 * dt);

    const prog = Math.max(0, (car.x - startX) / stripLen);
    car.totalProgress = prog;
    car.modeScore = Math.round(prog * 402); // meters down the 1/4 mile!

    // Check 1/4-Mile Finish Line!
    if (car.x >= finishX) {
      car.finished = true;
      car.finishTime = raceTime;
      dc.etTime = raceTime;
      dc.trapSpeedKmh = Math.round(car.vx * DRAG_SPEED_TO_KMH);
      car.modeScore = 402;
      res.finishedCarIds.push(car.id);
    }
  }

  // End contest once all cars cross the 1/4-mile traps (or 2.2s after all human cars finish!)
  if (authoritative && !state.matchOver) {
    const allDone = cars.length > 0 && cars.every((c) => c.finished);
    const humans = cars.filter((c) => c.isHuman);
    const allHumansDone = humans.length > 0 && humans.every((c) => c.finished);
    const firstFinish = Math.min(...cars.map((c) => (c.finished ? c.finishTime : Infinity)));
    if (allDone || (allHumansDone && raceTime - firstFinish >= 1.6)) {
      // Assign estimated ET for any slow trailing AI so results are always complete
      for (let i = 0; i < cars.length; i++) {
        const dc = dragCars[i];
        if (!cars[i].finished && dc) {
          const rem = Math.max(0, finishX - cars[i].x);
          const estSpd = Math.max(95, cars[i].vx);
          cars[i].finishTime = raceTime + rem / estSpd;
          dc.etTime = cars[i].finishTime;
          dc.trapSpeedKmh = Math.round(estSpd * DRAG_SPEED_TO_KMH);
        }
      }
      const winner = [...cars].sort((a, b) => a.finishTime - b.finishTime)[0];
      state.matchOver = true;
      state.winnerLabel = state.dragSoloGhost && winner
        ? `👻 SOLO RUN · ${winner.finishTime.toFixed(2)}s!`
        : winner
          ? `🏁 ${winner.name} WINS IN ${winner.finishTime.toFixed(2)}s!`
          : 'DRAG CONTEST COMPLETE!';
      state.winnerColor = state.dragSoloGhost ? '#38bdf8' : (winner?.primaryColor ?? '#facc15');
    }
  }

  return res;
}
