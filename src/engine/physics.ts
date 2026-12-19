import { getCarClassSpec } from '../config/carClasses';
import { SURFACES } from '../config/surfaces';
import { sampleTerrainSlope } from '../tracks/terrainHeight';
import {
  BakedTrack,
  CarDebrisKind,
  CarDebrisPiece,
  CarState,
  createFreshDamage,
  createFreshSuspension,
  InputState,
  PowerUpKind,
  RoadBumpKind,
  SurfaceType,
  TornadoHazard,
  TOTAL_LAPS,
  TrackPropState,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  WrenchPickup,
} from '../types';
import { ParticleSystem } from './particles';

export interface PhysicsEvents {
  wallHit: Array<{ carId: number; impact: number; isHuman: boolean }>;
  carBump: Array<{
    impact: number;
    involvesHuman: boolean;
    carA?: number;
    carB?: number;
    nx?: number;
    ny?: number;
    impulse?: number;
    torqueA?: number;
    torqueB?: number;
    takedown?: boolean;
  }>;
  partDetached: Array<{ kind: CarDebrisKind; involvesHuman: boolean }>;
  bumpThump: Array<{ kind: RoadBumpKind; intensity: number; isHuman: boolean }>;
  honks: Array<{ carId: number; doubleHonk: boolean }>;
  propHit: Array<{ kind: 'cone' | 'haybale'; involvesHuman: boolean }>;
  backfire: Array<{ carId: number; isHuman: boolean }>;
  crash: Array<{ carId: number; isHuman: boolean }>;
  lapCompleted: Array<{ carId: number; lap: number; isHuman: boolean; finished: boolean; lapTime: number }>;
  wrenchPicked: Array<{ carId: number; isHuman: boolean }>;
  rampLaunch: Array<{ carId: number; isHuman: boolean }>;
  oilSpin: Array<{ carId: number; isHuman: boolean }>;
  powerUpPicked: Array<{ carId: number; kind: PowerUpKind; isHuman: boolean }>;
  powerUpUsed: Array<{
    carId: number;
    kind: PowerUpKind;
    isHuman: boolean;
    targetCarId?: number;
    hitCount?: number;
  }>;
  powerUpHit: Array<{
    carId: number;
    attackerId: number;
    kind: PowerUpKind;
    blocked: boolean;
    isHuman: boolean;
  }>;
  antigravDrop: Array<{ carId: number; isHuman: boolean }>;
  screenShake: number;
}

export function createEmptyEvents(): PhysicsEvents {
  return {
    wallHit: [],
    carBump: [],
    partDetached: [],
    bumpThump: [],
    honks: [],
    propHit: [],
    backfire: [],
    crash: [],
    lapCompleted: [],
    wrenchPicked: [],
    rampLaunch: [],
    oilSpin: [],
    powerUpPicked: [],
    powerUpUsed: [],
    powerUpHit: [],
    antigravDrop: [],
    screenShake: 0,
  };
}

/** Spawn a real physical flying 3D car body panel (bumper, hood, door, spoiler) into the debris pool! */
function spawnCarDebris(
  car: CarState,
  kind: CarDebrisKind,
  debris: CarDebrisPiece[] | undefined,
  events: PhysicsEvents,
): void {
  events.partDetached.push({ kind, involvesHuman: car.isHuman });
  if (!debris) return;

  let slot = debris.find((d) => !d.active);
  if (!slot) {
    if (debris.length < 28) {
      slot = {
        active: false,
        kind,
        colorHex: car.primaryColor,
        accentHex: car.accentColor,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        rz: 0,
        vrx: 0,
        vry: 0,
        vrz: 0,
        layer: 0,
        life: 0,
        maxLife: 7.5,
      };
      debris.push(slot);
    } else {
      // Recycle oldest debris piece
      slot = debris.reduce((a, b) => (a.life < b.life ? a : b));
    }
  }

  const fx = Math.cos(car.angle);
  const fy = Math.sin(car.angle);
  const rx = -fy;
  const ry = fx;

  let offFwd = 0;
  let offSide = 0;
  let offZ = 2.6;
  if (kind === 'frontBumper') {
    offFwd = 6.2;
    offZ = 1.4;
  } else if (kind === 'rearBumper') {
    offFwd = -6.2;
    offZ = 1.4;
  } else if (kind === 'hood') {
    offFwd = 3.2;
    offZ = 3.2;
  } else if (kind === 'spoiler') {
    offFwd = -5.8;
    offZ = 4.2;
  } else if (kind === 'leftDoor') {
    offSide = -3.4;
    offZ = 2.4;
  } else if (kind === 'rightDoor') {
    offSide = 3.4;
    offZ = 2.4;
  }

  const spread = (Math.random() - 0.5) * 44;
  slot.active = true;
  slot.kind = kind;
  slot.colorHex = car.primaryColor;
  slot.accentHex = car.accentColor;
  slot.x = car.x + fx * offFwd + rx * offSide;
  slot.y = car.y + fy * offFwd + ry * offSide;
  slot.z = car.z + offZ;
  slot.vx = car.vx * 0.68 + fx * offFwd * 4 + rx * (offSide * 9 + spread);
  slot.vy = car.vy * 0.68 + fy * offFwd * 4 + ry * (offSide * 9 + spread);
  slot.vz = 42 + Math.random() * 44;
  slot.rx = (Math.random() - 0.5) * 0.4;
  slot.ry = -car.angle;
  slot.rz = (Math.random() - 0.5) * 0.4;
  slot.vrx = (Math.random() - 0.5) * 14;
  slot.vry = (Math.random() - 0.5) * 12;
  slot.vrz = (Math.random() - 0.5) * 14;
  slot.layer = car.layer;
  slot.maxLife = 7.5;
  slot.life = 7.5;
}

/** Fully restore a car's body panels, headlights, and suspension (used after helicopter respawn) */
export function repairCarFull(car: CarState): void {
  car.damage = createFreshDamage();
  car.suspension = createFreshSuspension();
}

/** Partial arcade field repair on Golden Wrench pickup — patches dents, fixes lights, bolts panels back on! */
export function repairCarWrench(car: CarState): void {
  const d = car.damage;
  const s = car.suspension;
  d.health = Math.min(100, d.health + 42);
  d.fireTimer = 0;
  d.repairFlashTimer = 0.9;
  d.front *= 0.35;
  d.rear *= 0.35;
  d.left *= 0.35;
  d.right *= 0.35;
  d.roof *= 0.35;
  d.leftHeadlightBroken = false;
  d.rightHeadlightBroken = false;
  s.frontBumperSag *= 0.3;
  s.rearBumperSag *= 0.3;
  s.spoilerTilt *= 0.3;

  const healPart = (p: 'intact' | 'loose' | 'detached'): 'intact' | 'loose' | 'detached' => {
    if (p === 'loose') return 'intact';
    if (p === 'detached' && d.health >= 72) return 'intact';
    return p;
  };
  d.frontBumper = healPart(d.frontBumper);
  d.hood = healPart(d.hood);
  d.rearBumper = healPart(d.rearBumper);
  d.spoiler = healPart(d.spoiler);
  d.leftDoor = healPart(d.leftDoor);
  d.rightDoor = healPart(d.rightDoor);
  if (d.hood === 'intact') {
    s.hoodAngle = 0;
    s.hoodVel = 0;
  }
  if (d.leftDoor === 'intact') {
    s.leftDoorAngle = 0;
    s.leftDoorVel = 0;
  }
  if (d.rightDoor === 'intact') {
    s.rightDoorAngle = 0;
    s.rightDoorVel = 0;
  }
}

/**
 * GTA-style directional fender-bender & part-detachment damage system!
 * `hitDirX, hitDirY` points FROM car center TOWARD the point of impact.
 */
export function applyCarImpactDamage(
  car: CarState,
  hitDirX: number,
  hitDirY: number,
  impact: number,
  particles: ParticleSystem,
  events: PhysicsEvents,
  debris?: CarDebrisPiece[],
  roofHit = false,
): void {
  if (impact < 24 || car.invulnTimer > 0 || car.crashTimer > 0 || car.respawnTimer > 0) return;

  const d = car.damage;
  const s = car.suspension;
  const dirLen = Math.hypot(hitDirX, hitDirY) || 1;
  const hx = hitDirX / dirLen;
  const hy = hitDirY / dirLen;

  const fx = Math.cos(car.angle);
  const fy = Math.sin(car.angle);
  const rx = -fy;
  const ry = fx;

  const localFwd = hx * fx + hy * fy;
  const localRight = hx * rx + hy * ry;

  // Calibrated for blistering arcade speeds: awesome progressive fender-benders & flying parts without fragile wall-rub deaths!
  const sev = Math.min(0.52, (impact - 22) / 145);
  const hpLoss = Math.min(24, (impact - 22) * 0.16) * (car.isHuman ? 1.0 : 0.45);
  d.health = Math.max(0, d.health - hpLoss);

  // Chassis spring-damper impact shudder!
  s.heaveVel -= Math.min(18, impact * 0.16);
  s.pitchVel += localFwd * Math.min(4.2, impact * 0.045);
  s.rollVel += localRight * Math.min(5.0, impact * 0.055);

  if (roofHit) {
    d.roof = Math.min(1, d.roof + 0.42);
    s.spoilerTilt += (Math.random() < 0.5 ? 1 : -1) * 0.35;
    if (d.spoiler === 'intact') {
      d.spoiler = 'loose';
    } else if (d.spoiler === 'loose' && d.roof > 0.52) {
      d.spoiler = 'detached';
      spawnCarDebris(car, 'spoiler', debris, events);
    }
    if (d.hood === 'intact' && Math.random() < 0.45) {
      d.hood = 'loose';
      s.hoodVel += 5.5;
    }
  }

  // Front zone fender-bender (bumper, headlights, flapping/flying hood!)
  if (localFwd > 0.28) {
    d.front = Math.min(1, d.front + sev * 1.25);
    s.frontBumperSag = Math.min(1, s.frontBumperSag + sev * 1.2);
    if (d.front > 0.22) {
      if (localRight <= 0.22) d.leftHeadlightBroken = true;
      if (localRight >= -0.22) d.rightHeadlightBroken = true;
    }
    if (d.frontBumper === 'intact' && d.front > 0.24) {
      d.frontBumper = 'loose';
    } else if (d.frontBumper === 'loose' && d.front > 0.54) {
      d.frontBumper = 'detached';
      spawnCarDebris(car, 'frontBumper', debris, events);
    }
    if (d.hood === 'intact' && d.front > 0.38) {
      d.hood = 'loose';
      s.hoodVel += 7.5;
    } else if (d.hood === 'loose' && d.front > 0.78) {
      d.hood = 'detached';
      spawnCarDebris(car, 'hood', debris, events);
    }
  }

  // Rear zone fender-bender (rear bumper, crooked/flying rally wing!)
  if (localFwd < -0.28) {
    d.rear = Math.min(1, d.rear + sev * 1.25);
    s.rearBumperSag = Math.min(1, s.rearBumperSag + sev * 1.2);
    s.spoilerTilt += (localRight >= 0 ? 1 : -1) * sev * 0.52;
    if (d.rearBumper === 'intact' && d.rear > 0.24) {
      d.rearBumper = 'loose';
    } else if (d.rearBumper === 'loose' && d.rear > 0.55) {
      d.rearBumper = 'detached';
      spawnCarDebris(car, 'rearBumper', debris, events);
    }
    if (d.spoiler === 'intact' && d.rear > 0.34) {
      d.spoiler = 'loose';
    } else if (d.spoiler === 'loose' && d.rear > 0.66) {
      d.spoiler = 'detached';
      spawnCarDebris(car, 'spoiler', debris, events);
    }
  }

  // Left side T-bone / guardrail scrape (door unlatches & flaps -> rips off!)
  if (localRight < -0.3) {
    d.left = Math.min(1, d.left + sev * 1.25);
    if (d.leftDoor === 'intact' && d.left > 0.28) {
      d.leftDoor = 'loose';
      s.leftDoorVel += 6.5;
    } else if (d.leftDoor === 'loose' && d.left > 0.64) {
      d.leftDoor = 'detached';
      spawnCarDebris(car, 'leftDoor', debris, events);
    }
  }

  // Right side T-bone / guardrail scrape
  if (localRight > 0.3) {
    d.right = Math.min(1, d.right + sev * 1.25);
    if (d.rightDoor === 'intact' && d.right > 0.28) {
      d.rightDoor = 'loose';
      s.rightDoorVel += 6.5;
    } else if (d.rightDoor === 'loose' && d.right > 0.64) {
      d.rightDoor = 'detached';
      spawnCarDebris(car, 'rightDoor', debris, events);
    }
  }

  // Critical GTA engine fire! Car blazes briefly before exploding if battered to 0 HP
  if (d.health <= 0 && d.fireTimer <= 0) {
    d.fireTimer = 0.68;
    particles.emitCollisionBurst(car.x + fx * 4, car.y + fy * 4, fx, fy, car.layer, 14);
  }
}

/** Step 4-corner spring-damper suspension, per-wheel potholes/bumps, nose-stand physics, squat/dive/roll, and flapping panels! */
function stepSuspensionAndPanels(
  car: CarState,
  track: BakedTrack,
  dt: number,
  raceTime: number,
  isAirborne: boolean,
  particles: ParticleSystem,
  events: PhysicsEvents,
): void {
  const s = car.suspension;
  const d = car.damage;

  const fx = Math.cos(car.angle);
  const fy = Math.sin(car.angle);
  const rx = -fy;
  const ry = fx;
  const fwdVel = car.vx * fx + car.vy * fy;
  const latVel = car.vx * rx + car.vy * ry;
  const speed = Math.hypot(car.vx, car.vy);

  const longG = Math.max(-340, Math.min(340, (fwdVel - s.prevForwardVel) / Math.max(0.008, dt)));
  s.prevForwardVel = fwdVel;

  // 0. Nose-stand ("standing on front wheels") rigid-body gravity & rear-wheel touchdown bounce!
  if (!isAirborne) {
    if (s.noseStandAngle < -0.002 || s.noseStandVel < -0.02) {
      // Gravity pulls the lifted rear end back down onto the road!
      s.noseStandVel += 11.2 * dt;
      s.noseStandAngle += s.noseStandVel * dt;

      // Clamp extreme nose-stand (~48 deg!) so it looks wild & dramatic without flipping flat on the roof
      if (s.noseStandAngle < -0.84) {
        s.noseStandAngle = -0.84;
        s.noseStandVel = Math.max(0, -s.noseStandVel * 0.25);
      }

      // Rear wheels slammed back down onto the ground -> juicy secondary bounce + dust chirp!
      if (s.noseStandAngle >= 0) {
        const slamVel = Math.abs(s.noseStandVel);
        s.noseStandAngle = 0;
        if (slamVel > 1.35) {
          s.noseStandVel = -slamVel * 0.34;
          s.heaveVel -= Math.min(14, slamVel * 2.4);
          const rearX = car.x - fx * 4.5;
          const rearY = car.y - fy * 4.5;
          particles.emitSurfaceSpray(rearX, rearY, car.vx, car.vy, car.currentSurface, 0.85, car.layer);
        } else {
          s.noseStandVel = 0;
        }
      }
    } else {
      s.noseStandAngle = 0;
      s.noseStandVel = 0;
    }
  } else {
    // Mid-air front-engine weight naturally tilts the nose slightly down at high jump speed!
    const airNosePull = (0.35 + Math.min(1.4, speed * 0.009)) * dt;
    s.noseStandVel -= airNosePull;
    s.noseStandAngle = Math.max(-0.46, Math.min(0.18, s.noseStandAngle + s.noseStandVel * dt));
    s.noseStandVel *= Math.pow(0.96, dt * 60);
  }

  // 2WD Rear-Wheel Ground Contact: rear tires ONLY have traction when on the ground & not hoisted in a nose-stand!
  s.rearGrounded = !isAirborne && s.noseStandAngle > -0.14;

  // 1. Spring-damper body pitch (squat nose-up under 2WD rear acceleration, dive nose-down under braking!)
  const targetPitch =
    isAirborne || !s.rearGrounded
      ? 0
      : Math.max(-0.22, Math.min(0.22, longG * 0.00072 + (car.boosting ? 0.085 : 0)));
  const pitchAcc = (targetPitch - s.pitch) * 62 - s.pitchVel * 8.2;
  s.pitchVel += pitchAcc * dt;
  s.pitch = Math.max(-0.32, Math.min(0.32, s.pitch + s.pitchVel * dt));

  // 2. Spring-damper body roll (expressive rally lean into 2WD oversteer drifts!)
  const targetRoll = isAirborne
    ? 0
    : Math.max(-0.3, Math.min(0.3, latVel * 0.0056 + car.angularVel * 0.04));
  const rollAcc = (targetRoll - s.roll) * 60 - s.rollVel * 8.4;
  s.rollVel += rollAcc * dt;
  s.roll = Math.max(-0.38, Math.min(0.38, s.roll + s.rollVel * dt));

  // 3. Spring-damper vertical heave (livelier bouncy rally suspension on landings & rough dirt!)
  const roughMult =
    car.currentSurface === SurfaceType.Gravel
      ? 1.05
      : car.currentSurface === SurfaceType.Mud || car.currentSurface === SurfaceType.Water
        ? 1.3
        : car.currentSurface === SurfaceType.Snow
          ? 0.68
          : 0.28;
  const chatterAmp = isAirborne ? 0 : Math.min(1, speed / 85) * 0.28 * roughMult;
  const heaveAcc = -s.heave * 76 - s.heaveVel * 7.2;
  s.heaveVel += heaveAcc * dt;
  s.heave = Math.max(-1.25, Math.min(1.15, s.heave + s.heaveVel * dt));

  // 4. Independent 4-corner wheel travel [FL, FR, RL, RR]
  // Front wheels stay compressed during a nose-stand while rear wheels droop down in mid-air!
  const cornerSigns: Array<[number, number, number]> = [
    [1, -1, 0.0], // FL
    [1, 1, 1.7], // FR
    [-1, -1, 3.1], // RL
    [-1, 1, 4.9], // RR
  ];
  const blend = Math.min(1, 22 * dt);
  for (let i = 0; i < 4; i++) {
    const [pSign, rSign, phase] = cornerSigns[i];
    const isRear = i >= 2;
    let targetTravel: number;
    if (isAirborne || (isRear && !s.rearGrounded)) {
      // Full visible yellow-coilover suspension droop when airborne OR when rear axle is hoisted in a nose-stand!
      targetTravel = -0.98;
    } else {
      const roadBump =
        Math.sin(raceTime * (19 + speed * 0.14) + phase) * chatterAmp +
        Math.cos(raceTime * (31 + speed * 0.18) + phase * 1.9) * chatterAmp * 0.55;
      const frontStoppieCrush = !isRear && s.noseStandAngle < -0.05 ? Math.min(0.75, -s.noseStandAngle * 1.4) : 0;
      targetTravel = Math.max(
        -0.78,
        Math.min(0.95, -s.heave * 0.9 - pSign * s.pitch * 3.4 + rSign * s.roll * 2.9 + roadBump + frontStoppieCrush),
      );
    }
    s.wheelTravel[i] += (targetTravel - s.wheelTravel[i]) * blend;
  }

  // 4b. True Per-Wheel Pothole, Small Bump & Washboard Interaction!
  if (!isAirborne && car.layer === 0 && speed > 24 && track.roadBumps.length > 0) {
    const spdFactor = Math.min(1.3, speed / 150);
    let hitKind: RoadBumpKind | null = null;
    let hitIntensity = 0;

    for (let bi = 0; bi < track.roadBumps.length; bi++) {
      const rb = track.roadBumps[bi];
      const cdx = car.x - rb.x;
      const cdy = car.y - rb.y;
      const maxReach = rb.radius + 7.5;
      if (cdx * cdx + cdy * cdy > maxReach * maxReach) continue;

      for (let wi = 0; wi < 4; wi++) {
        const [pSign, rSign] = cornerSigns[wi];
        const wx = car.x + fx * (pSign * 3.7) + rx * (rSign * 3.7);
        const wy = car.y + fy * (pSign * 3.7) + ry * (rSign * 3.7);
        const wdx = wx - rb.x;
        const wdy = wy - rb.y;
        const distSq = wdx * wdx + wdy * wdy;
        if (distSq > rb.radius * rb.radius) continue;

        const distFrac = 1 - Math.sqrt(distSq) / Math.max(1, rb.radius);
        const sev = rb.severity * (0.55 + distFrac * 0.65) * spdFactor;

        if (rb.kind === 'pothole') {
          // That exact wheel drops down into the pothole -> asymmetric body jolt, subtle steering tug & dust puff!
          s.wheelTravel[wi] = Math.max(-0.96, s.wheelTravel[wi] - 0.62 * sev);
          s.heaveVel -= 5.8 * sev * (dt * 60);
          s.rollVel += rSign * 1.35 * sev * (dt * 60);
          s.pitchVel -= pSign * 0.9 * sev * (dt * 60);
          if (wi < 2 && car.isHuman) {
            // Subtle tactile steering tug when a front tire drops into a pothole!
            car.angularVel += rSign * 0.55 * sev * dt;
          }
          if (d.hood === 'loose') s.hoodVel += 2.2 * sev;
          if (Math.random() < 0.25) {
            particles.emitSurfaceSpray(wx, wy, car.vx * 0.5, car.vy * 0.5, car.currentSurface, 0.55, car.layer);
          }
          hitKind = 'pothole';
          hitIntensity = Math.max(hitIntensity, sev);
        } else if (rb.kind === 'bump') {
          // Raised dirt mound / frost heave compresses that wheel upward & can launch a crisp mini-hop at high speed!
          s.wheelTravel[wi] = Math.min(0.96, s.wheelTravel[wi] + 0.72 * sev);
          s.heaveVel += 7.2 * sev * (dt * 60);
          s.rollVel -= rSign * 1.25 * sev * (dt * 60);
          s.pitchVel += pSign * 1.05 * sev * (dt * 60);
          if (speed > 142 && car.z <= 0.1 && car.vz <= 0 && distFrac > 0.45 && rb.severity > 0.92) {
            car.vz = 16 + rb.severity * 9.5;
            car.z = 0.55;
            if (car.isHuman) {
              s.pitchVel += 1.4;
            }
          }
          hitKind = 'bump';
          hitIntensity = Math.max(hitIntensity, sev);
        } else {
          // Washboard corrugation: rapid sinusoidal hammering across all 4 shocks!
          const along = wdx * rb.tx + wdy * rb.ty;
          const wave = Math.sin(along * 1.15);
          s.wheelTravel[wi] = Math.max(-0.85, Math.min(0.92, s.wheelTravel[wi] + wave * 0.52 * sev));
          s.heaveVel += wave * 5.2 * sev * (dt * 60);
          s.rollVel += wave * rSign * 0.65 * sev * (dt * 60);
          if (car.isHuman && wi >= 2 && s.throttleActive && speed > 90) {
            // Washboard ripples slightly unsettle 2WD rear end when flat-out!
            car.angularVel += wave * 0.45 * sev * dt;
          }
          hitKind = 'washboard';
          hitIntensity = Math.max(hitIntensity, sev * 0.75);
        }
      }
    }

    if (hitKind && hitIntensity > 0.25) {
      events.bumpThump.push({ kind: hitKind, intensity: hitIntensity, isHuman: car.isHuman });
      if (car.isHuman && hitIntensity > 0.65) {
        events.screenShake = Math.max(events.screenShake, Math.min(1.6, hitIntensity * 1.15));
      }
    }
  }

  // 5. Wind & G-force animated loose hinged panels (GTA flapping hood & swinging doors!)
  if (d.hood === 'loose') {
    const windLift = Math.min(1.08, Math.max(0, fwdVel * fwdVel * 0.000038));
    const flutter = Math.sin(raceTime * 22 + car.id * 2) * Math.min(0.18, speed * 0.0014);
    const targetHood = Math.max(0.08, windLift + flutter - longG * 0.0006);
    const hAcc = (targetHood - s.hoodAngle) * 42 - s.hoodVel * 6.5;
    s.hoodVel += hAcc * dt;
    s.hoodAngle += s.hoodVel * dt;
    if (s.hoodAngle < 0.05) {
      s.hoodAngle = 0.05;
      s.hoodVel = Math.abs(s.hoodVel) * 0.45;
    } else if (s.hoodAngle > 1.18) {
      s.hoodAngle = 1.18;
      s.hoodVel = -Math.abs(s.hoodVel) * 0.35;
    }
  } else {
    s.hoodAngle *= Math.pow(0.8, dt * 60);
    s.hoodVel = 0;
  }

  // Left door swings open when turning right or braking hard!
  if (d.leftDoor === 'loose') {
    const force = Math.max(0, 0.22 + latVel * 0.0085 - longG * 0.0015 + car.angularVel * 0.11);
    const targetL = Math.min(1.05, force);
    const lAcc = (targetL - s.leftDoorAngle) * 34 - s.leftDoorVel * 5.8;
    s.leftDoorVel += lAcc * dt;
    s.leftDoorAngle += s.leftDoorVel * dt;
    if (s.leftDoorAngle < 0.04) {
      s.leftDoorAngle = 0.04;
      s.leftDoorVel = Math.abs(s.leftDoorVel) * 0.4;
    } else if (s.leftDoorAngle > 1.15) {
      s.leftDoorAngle = 1.15;
      s.leftDoorVel = -Math.abs(s.leftDoorVel) * 0.35;
    }
  } else {
    s.leftDoorAngle *= Math.pow(0.8, dt * 60);
    s.leftDoorVel = 0;
  }

  // Right door swings open when turning left or braking hard!
  if (d.rightDoor === 'loose') {
    const force = Math.max(0, 0.22 - latVel * 0.0085 - longG * 0.0015 - car.angularVel * 0.11);
    const targetR = Math.min(1.05, force);
    const rAcc = (targetR - s.rightDoorAngle) * 34 - s.rightDoorVel * 5.8;
    s.rightDoorVel += rAcc * dt;
    s.rightDoorAngle += s.rightDoorVel * dt;
    if (s.rightDoorAngle < 0.04) {
      s.rightDoorAngle = 0.04;
      s.rightDoorVel = Math.abs(s.rightDoorVel) * 0.4;
    } else if (s.rightDoorAngle > 1.15) {
      s.rightDoorAngle = 1.15;
      s.rightDoorVel = -Math.abs(s.rightDoorVel) * 0.35;
    }
  } else {
    s.rightDoorAngle *= Math.pow(0.8, dt * 60);
    s.rightDoorVel = 0;
  }
}

/** Update flying detached 3D bumpers, hoods, doors & rally spoilers bouncing across the track! */
export function updateCarDebris(debris: CarDebrisPiece[], dt: number): void {
  for (let i = 0; i < debris.length; i++) {
    const p = debris[i];
    if (!p.active) continue;
    p.life -= dt;
    if (p.life <= 0) {
      p.active = false;
      continue;
    }
    p.x = Math.max(4, Math.min(WORLD_WIDTH - 4, p.x + p.vx * dt));
    p.y = Math.max(4, Math.min(WORLD_HEIGHT - 4, p.y + p.vy * dt));
    p.z += p.vz * dt;
    p.vz -= 215 * dt;
    p.rx += p.vrx * dt;
    p.ry += p.vry * dt;
    p.rz += p.vrz * dt;
    p.vx *= Math.pow(0.985, dt * 60);
    p.vy *= Math.pow(0.985, dt * 60);

    if (p.z <= 0.4) {
      p.z = 0.4;
      if (Math.abs(p.vz) > 22) {
        p.vz = -p.vz * 0.42;
        p.vx *= 0.7;
        p.vy *= 0.7;
        p.vrx *= 0.7;
        p.vry *= 0.7;
        p.vrz *= 0.7;
      } else {
        p.vz = 0;
        p.vx *= Math.pow(0.82, dt * 60);
        p.vy *= Math.pow(0.82, dt * 60);
        p.vrx *= Math.pow(0.75, dt * 60);
        p.vry *= Math.pow(0.75, dt * 60);
        p.vrz *= Math.pow(0.75, dt * 60);
      }
    }
  }
}

export function sampleTrackSurface(
  track: BakedTrack,
  x: number,
  y: number,
  layer: 0 | 1,
): { surface: SurfaceType; nx: number; ny: number } {
  const ix = Math.max(0, Math.min(WORLD_WIDTH - 1, Math.round(x)));
  const iy = Math.max(0, Math.min(WORLD_HEIGHT - 1, Math.round(y)));
  const idx = iy * WORLD_WIDTH + ix;

  if (layer === 1) {
    const bs = track.bridgeSurface[idx] as SurfaceType;
    if (bs !== SurfaceType.Wall) {
      return {
        surface: bs,
        nx: track.bridgeNormalX[idx] / 127,
        ny: track.bridgeNormalY[idx] / 127,
      };
    }
    return {
      surface: SurfaceType.Wall,
      nx: track.bridgeNormalX[idx] / 127,
      ny: track.bridgeNormalY[idx] / 127,
    };
  }

  return {
    surface: track.groundSurface[idx] as SurfaceType,
    nx: track.groundNormalX[idx] / 127,
    ny: track.groundNormalY[idx] / 127,
  };
}

/** Update car's nearest spline node within a local window so bridges never jump across layers */
function updateCarNodeAndProgress(
  car: CarState,
  track: BakedTrack,
  raceTime: number,
  events: PhysicsEvents,
  endlessLaps: boolean,
): void {
  const nodes = track.nodes;
  const n = nodes.length;
  const prevIdx = car.lastNodeIdx;

  // Search local window [-22, +32] around previous node index
  let bestIdx = prevIdx;
  let bestDistSq = Infinity;
  for (let delta = -22; delta <= 32; delta++) {
    const idx = (prevIdx + delta + n) % n;
    const dx = car.x - nodes[idx].x;
    const dy = car.y - nodes[idx].y;
    const dSq = dx * dx + dy * dy;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestIdx = idx;
    }
  }

  // Fallback global search only if somehow very far away
  if (bestDistSq > 85 * 85) {
    for (let i = 0; i < n; i++) {
      if ((nodes[i].bridge ? 1 : 0) !== car.layer) continue;
      const dx = car.x - nodes[i].x;
      const dy = car.y - nodes[i].y;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestIdx = i;
      }
    }
  }

  car.lastNodeIdx = bestIdx;

  // Seamless bridge elevation layer switching: switch to layer 1 slightly BEFORE the bridge deck
  // starts and hold until slightly AFTER it ends so the car is always drawn cleanly ON TOP of the bridge!
  let onBridgeApproach = nodes[bestIdx].bridge;
  if (!onBridgeApproach && track.bridges.length > 0) {
    for (let bi = 0; bi < track.bridges.length; bi++) {
      const br = track.bridges[bi];
      const dStart = (bestIdx - br.startIdx + n) % n;
      const dBeforeStart = (br.startIdx - bestIdx + n) % n;
      const dAfterEnd = (bestIdx - br.endIdx + n) % n;
      if (
        (bestIdx >= br.startIdx && bestIdx <= br.endIdx) ||
        dBeforeStart <= 8 ||
        dAfterEnd <= 8 ||
        dStart === 0
      ) {
        onBridgeApproach = true;
        break;
      }
    }
  }
  car.layer = onBridgeApproach ? 1 : 0;

  // Quarter-track checkpoint gates (0 -> 1 -> 2 -> 3 -> lap complete!)
  const frac = bestIdx / n;
  if (car.checkpointStage === 0 && frac >= 0.2 && frac < 0.45) {
    car.checkpointStage = 1;
  } else if (car.checkpointStage === 1 && frac >= 0.45 && frac < 0.72) {
    car.checkpointStage = 2;
  } else if (car.checkpointStage === 2 && frac >= 0.72) {
    car.checkpointStage = 3;
  } else if (car.checkpointStage === 3 && frac < 0.15 && prevIdx > n * 0.8) {
    // Crossed Start/Finish line legally!
    const lapTime = Math.max(1, raceTime - car.lapStartTime);
    car.lastLapTime = lapTime;
    if (car.bestLapTime === null || lapTime < car.bestLapTime) {
      car.bestLapTime = lapTime;
    }
    car.lapStartTime = raceTime;
    car.checkpointStage = 0;
    car.lap += 1;
    const finished = !endlessLaps && car.lap > TOTAL_LAPS;
    if (finished && !car.finished) {
      car.finished = true;
      car.finishTime = raceTime;
    }
    events.lapCompleted.push({
      carId: car.id,
      lap: endlessLaps ? car.lap : Math.min(car.lap, TOTAL_LAPS),
      isHuman: car.isHuman,
      finished,
      lapTime,
    });
  }

  // Smooth monotonic progress metric for live 1st..4th race rankings
  const lapFrac =
    car.checkpointStage === 0 && frac > 0.8
      ? frac - 1
      : frac;
  car.totalProgress = (car.lap - 1) + Math.max(-0.2, lapFrac);
}

function queueHeliRescue(car: CarState, track: BakedTrack, fromCurrentSpot: boolean): void {
  if (track.isArena) {
    // Pick nearest obstacle-free flagSpot (or arena center) as safe helicopter drop zone!
    const spots = track.flagSpots && track.flagSpots.length > 0
      ? track.flagSpots
      : [{ x: WORLD_WIDTH * 0.5, y: WORLD_HEIGHT * 0.5 }];
    let best = spots[0];
    let bestD = Infinity;
    for (const s of spots) {
      const d = Math.hypot(s.x - car.x, s.y - car.y);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    car.respawnToX = best.x;
    car.respawnToY = best.y;
    car.respawnAngle = Math.atan2(WORLD_HEIGHT * 0.5 - best.y, WORLD_WIDTH * 0.5 - best.x);
    car.respawnLayer = 0;
  } else {
    const nodes = track.nodes;
    const safeIdx = (car.lastNodeIdx - 4 + nodes.length) % nodes.length;
    const safeNode = nodes[safeIdx];
    car.respawnToX = safeNode.x;
    car.respawnToY = safeNode.y;
    car.respawnAngle = Math.atan2(safeNode.ty, safeNode.tx);
    car.respawnLayer = safeNode.bridge ? 1 : 0;
  }
  if (fromCurrentSpot) {
    car.respawnFromX = car.x;
    car.respawnFromY = car.y;
  } else {
    car.respawnFromX =
      car.respawnToX < WORLD_WIDTH * 0.5
        ? Math.max(0, car.respawnToX - 110)
        : Math.min(WORLD_WIDTH, car.respawnToX + 110);
    car.respawnFromY = Math.max(16, car.respawnToY - 75);
  }
}

/** Resolve crisp analytical collisions against Open CTF Arena Obstacles (boulders, pillars, containers/walls, bouncy pinball bumpers!) */
function resolveArenaObstacles(
  car: CarState,
  track: BakedTrack,
  particles: ParticleSystem,
  events: PhysicsEvents,
  debris: CarDebrisPiece[] | undefined,
  speedScale: number,
): boolean {
  const obstacles = track.arenaObstacles;
  if (!obstacles || obstacles.length === 0) return false;
  const carRad = 4.9;

  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    // High-flying cars (Jump Ramp / Mega Spring / Anti-Grav) can soar cleanly RIGHT OVER low barriers & bumpers!
    if (car.z > obs.height + 1.2) continue;

    let hit = false;
    let nx = 0;
    let ny = 0;
    let pen = 0;

    if (obs.kind === 'barrier') {
      const hw = obs.halfW ?? obs.radius;
      const hh = obs.halfH ?? 12;
      const ang = obs.angle ?? 0;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const dx = car.x - obs.x;
      const dy = car.y - obs.y;
      // Transform car center into barrier local axes
      const lx = dx * ca + dy * sa;
      const ly = -dx * sa + dy * ca;
      const cx = Math.max(-hw, Math.min(hw, lx));
      const cy = Math.max(-hh, Math.min(hh, ly));
      const rx = lx - cx;
      const ry = ly - cy;
      const d = Math.hypot(rx, ry);
      if (d < carRad) {
        hit = true;
        let lnx = 0;
        let lny = 0;
        if (d > 1e-4) {
          lnx = rx / d;
          lny = ry / d;
          pen = carRad - d;
        } else {
          // Center inside box — push out nearest face
          const penX = hw - Math.abs(lx);
          const penY = hh - Math.abs(ly);
          if (penX < penY) {
            lnx = lx >= 0 ? 1 : -1;
            pen = penX + carRad;
          } else {
            lny = ly >= 0 ? 1 : -1;
            pen = penY + carRad;
          }
        }
        nx = lnx * ca - lny * sa;
        ny = lnx * sa + lny * ca;
      }
    } else {
      const dx = car.x - obs.x;
      const dy = car.y - obs.y;
      const d = Math.hypot(dx, dy);
      const minDist = obs.radius + carRad;
      if (d < minDist) {
        hit = true;
        if (d > 1e-4) {
          nx = dx / d;
          ny = dy / d;
          pen = minDist - d;
        } else {
          nx = 1;
          ny = 0;
          pen = minDist;
        }
      }
    }

    if (!hit) continue;

    // Push car cleanly outside obstacle
    car.x += nx * (pen + 0.6);
    car.y += ny * (pen + 0.6);

    const vn = car.vx * nx + car.vy * ny;
    const impact = Math.max(0, -vn);

    if (obs.kind === 'bumper') {
      // Pinball rubber bumper! Energetic rebound, golden sparks, zero car damage!
      const bounceSpd = Math.max(125, impact * 1.35 + 88);
      if (vn < 0) {
        car.vx -= vn * nx;
        car.vy -= vn * ny;
      }
      car.vx += nx * bounceSpd;
      car.vy += ny * bounceSpd;
      car.angularVel += (-Math.sin(car.angle) * nx + Math.cos(car.angle) * ny) * 2.2;
      particles.emitSparks(car.x - nx * 4, car.y - ny * 4, nx, ny, 0, 14);
      events.carBump.push({ impact: Math.max(48, impact + 22), involvesHuman: car.isHuman && !car.isRemoteHuman });
      if (car.isHuman && !car.isRemoteHuman) {
        events.screenShake = Math.max(events.screenShake, 3.2);
      }
      continue;
    }

    if (vn < 0) {
      // High-speed head-on smash into solid boulder/pillar/container
      const crashThreshold = 135 * Math.max(1.0, speedScale);
      if (impact > crashThreshold && car.invulnTimer <= 0 && car.powerUps.starTimer <= 0) {
        applyCarImpactDamage(car, -nx, -ny, impact, particles, events, debris, false);
        triggerCrash(car, track, particles, events);
        return true;
      }

      const preSpd = Math.hypot(car.vx, car.vy) || 1;
      const hitRatio = Math.min(1, impact / preSpd);
      const bounce = 0.36;
      car.vx -= (1 + bounce) * vn * nx;
      car.vy -= (1 + bounce) * vn * ny;
      const tangentRetain = 0.96 - hitRatio * 0.2;
      car.vx *= tangentRetain;
      car.vy *= tangentRetain;

      if (impact > 18) {
        applyCarImpactDamage(car, -nx, -ny, impact * 0.85, particles, events, debris, false);
        particles.emitSparks(car.x - nx * 4, car.y - ny * 4, nx, ny, 0, impact > 55 ? 11 : 5);
        if (impact > 52) {
          car.smokeTimer = Math.max(car.smokeTimer, 1.5);
        }
        events.wallHit.push({ carId: car.id, impact, isHuman: car.isHuman });
        if (car.isHuman && !car.isRemoteHuman && impact > 42) {
          events.screenShake = Math.max(events.screenShake, Math.min(4, impact / 25));
        }
      }
    }
  }
  return false;
}

export function triggerRollover(
  car: CarState,
  particles: ParticleSystem,
  events: PhysicsEvents,
  rollDir = 1,
  debris?: CarDebrisPiece[],
): void {
  if (car.rollTimer > 0 || car.crashTimer > 0 || car.respawnTimer > 0 || car.invulnTimer > 0) return;
  car.rollTimer = 0.92;
  car.rollVel = rollDir * (12.0 + Math.random() * 3.5);
  car.pitchVel = (Math.random() - 0.5) * 5.0;
  car.vz = Math.max(car.vz, 48 + Math.random() * 18);
  car.z = Math.max(car.z, 2.0);
  car.smokeTimer = Math.max(car.smokeTimer, 1.5);
  car.boosting = false;
  applyCarImpactDamage(car, -Math.sin(car.angle) * rollDir, Math.cos(car.angle) * rollDir, 62, particles, events, debris, true);
  particles.emitCollisionBurst(car.x, car.y, Math.cos(car.angle), Math.sin(car.angle), car.layer, 14);
  events.wallHit.push({ carId: car.id, impact: 95, isHuman: car.isHuman });
  if (car.isHuman) {
    events.screenShake = Math.max(events.screenShake, 4.5);
  }
}

export function triggerCrash(car: CarState, track: BakedTrack, particles: ParticleSystem, events: PhysicsEvents): void {
  if (car.crashTimer > 0 || car.respawnTimer > 0 || car.invulnTimer > 0) return;
  particles.emitExplosion(car.x, car.y, car.layer);
  car.crashTimer = 0.45;
  car.rollTimer = 0;
  car.rollAngle = 0;
  car.pitchAngle = 0;
  car.vx = 0;
  car.vy = 0;
  car.z = 0;
  car.vz = 0;
  car.boosting = false;
  queueHeliRescue(car, track, false);

  events.crash.push({ carId: car.id, isHuman: car.isHuman });
  if (car.isHuman) {
    events.screenShake = Math.max(events.screenShake, 5.5);
  }
}

export function stepCarPhysics(
  car: CarState,
  input: InputState,
  track: BakedTrack,
  particles: ParticleSystem,
  dt: number,
  raceTime: number,
  events: PhysicsEvents,
  endlessLaps = false,
  speedScale = 1.0,
  accelScale = 0.72,
  debris?: CarDebrisPiece[],
): void {
  if (car.eliminated) {
    car.vx = 0;
    car.vy = 0;
    car.boosting = false;
    return;
  }
  // Handle dramatic 3D barrel-rollover ("volt"):
  // If you volt ON the track, you flip 360/720, land back on your wheels, and keep driving—NO helicopter needed!
  // Only calls the Rescue Helicopter if you actually end up OUTSIDE the track!
  if (car.rollTimer > 0) {
    car.rollTimer -= dt;
    const rPrevX = car.x;
    const rPrevY = car.y;
    car.x = Math.max(10, Math.min(WORLD_WIDTH - 10, car.x + car.vx * dt));
    car.y = Math.max(10, Math.min(WORLD_HEIGHT - 10, car.y + car.vy * dt));
    car.vx *= Math.pow(0.975, dt * 60);
    car.vy *= Math.pow(0.975, dt * 60);
    car.z += car.vz * dt;
    car.vz -= 255 * dt;

    // Keep low on-track rolls bouncing cleanly off barriers instead of clipping out of bounds
    const wasOnTrack =
      sampleTrackSurface(track, rPrevX, rPrevY, car.layer).surface !== SurfaceType.Wall ||
      sampleTrackSurface(track, rPrevX, rPrevY, 0).surface !== SurfaceType.Wall;
    const nowSample = sampleTrackSurface(track, car.x, car.y, car.layer);
    const nowOffTrack =
      nowSample.surface === SurfaceType.Wall &&
      sampleTrackSurface(track, car.x, car.y, 0).surface === SurfaceType.Wall;

    if (wasOnTrack && nowOffTrack && car.z <= 3.2) {
      let nx = nowSample.nx;
      let ny = nowSample.ny;
      const nLen = Math.hypot(nx, ny);
      if (nLen > 0.1) {
        nx /= nLen;
        ny /= nLen;
        car.x = rPrevX + nx * 2.0;
        car.y = rPrevY + ny * 2.0;
        const vn = car.vx * nx + car.vy * ny;
        if (vn < 0) {
          car.vx -= 1.4 * vn * nx;
          car.vy -= 1.4 * vn * ny;
        }
      }
    }

    // In the final 0.28s of an on-track volt, settle smoothly back upright onto all 4 wheels!
    if (car.rollTimer < 0.28 && !nowOffTrack) {
      const targetUpright = Math.round(car.rollAngle / (Math.PI * 2)) * Math.PI * 2;
      car.rollAngle += (targetUpright - car.rollAngle) * Math.min(1, 16 * dt);
      car.pitchAngle *= Math.pow(0.75, dt * 60);
    } else {
      car.rollAngle += car.rollVel * dt;
      car.pitchAngle += car.pitchVel * dt;
      car.rollVel *= Math.pow(0.975, dt * 60);
      car.pitchVel *= Math.pow(0.94, dt * 60);
    }

    // Bounce off the ground with sparks & dust during the rollover!
    if (car.z <= 0) {
      car.z = 0;
      if (Math.abs(car.vz) > 20) {
        car.vz = -car.vz * 0.42;
        particles.emitCollisionBurst(car.x, car.y, Math.cos(car.angle), Math.sin(car.angle), car.layer, 7);
        events.wallHit.push({ carId: car.id, impact: 44, isHuman: car.isHuman });
        if (car.isHuman) events.screenShake = Math.max(events.screenShake, 2.4);
      } else {
        car.vz = 0;
        if (nowOffTrack) {
          const targetFlip = Math.round(car.rollAngle / Math.PI) * Math.PI;
          car.rollAngle += (targetFlip - car.rollAngle) * Math.min(1, 10 * dt);
        }
        car.pitchAngle *= Math.pow(0.82, dt * 60);
      }
    }

    if (Math.random() < 0.22) {
      particles.emitHitSmoke(car.x, car.y, car.vx, car.vy, car.layer, false);
    }

    if (car.rollTimer <= 0) {
      const endOffTrack =
        sampleTrackSurface(track, car.x, car.y, car.layer).surface === SurfaceType.Wall &&
        sampleTrackSurface(track, car.x, car.y, 0).surface === SurfaceType.Wall;

      if (endOffTrack) {
        // Actually landed OUTSIDE the track -> Rescue Helicopter swoops in to pull you back!
        queueHeliRescue(car, track, true);
        car.respawnTimer = 1.15;
        events.crash.push({ carId: car.id, isHuman: car.isHuman });
      } else {
        // Volted ON the track -> landed right back on your wheels, drive straight on!
        car.rollAngle = 0;
        car.rollVel = 0;
        car.pitchAngle = 0;
        car.pitchVel = 0;
        car.z = 0;
        car.vz = 0;
        car.airborneOffTrack = false;
        car.invulnTimer = 0.85;
      }
    }
    return;
  }

  // Handle crash delay -> Rescue Helicopter respawn sequence (classic Super Sprint!)
  if (car.crashTimer > 0) {
    car.crashTimer -= dt;
    if (car.crashTimer <= 0) {
      car.respawnTimer = 1.1;
    }
    return;
  }

  if (car.respawnTimer > 0) {
    car.respawnTimer -= dt;
    const totalDur = 1.15;
    const p = 1 - Math.max(0, car.respawnTimer) / totalDur;
    // Smooth 3-stage helicopter hoist: lift up (0..0.28) -> fly over to road (0.28..0.82) -> lower onto track (0.82..1)
    if (p < 0.25) {
      const u = p / 0.25;
      car.x = car.respawnFromX;
      car.y = car.respawnFromY;
      car.z = u * 26;
      car.rollAngle *= 1 - u * 0.6;
      car.pitchAngle *= 1 - u * 0.6;
    } else if (p < 0.8) {
      const u = (p - 0.25) / 0.55;
      const ease = u * u * (3 - 2 * u);
      car.x = car.respawnFromX + (car.respawnToX - car.respawnFromX) * ease;
      car.y = car.respawnFromY + (car.respawnToY - car.respawnFromY) * ease;
      car.z = 26;
      car.angle = car.respawnAngle;
      car.layer = car.respawnLayer;
      car.rollAngle *= 0.82;
      car.pitchAngle *= 0.82;
    } else {
      const u = (p - 0.8) / 0.2;
      car.x = car.respawnToX;
      car.y = car.respawnToY;
      car.z = (1 - u) * 26;
      car.angle = car.respawnAngle;
      car.layer = car.respawnLayer;
      car.rollAngle = 0;
      car.pitchAngle = 0;
    }

    if (car.respawnTimer <= 0) {
      car.x = car.respawnToX;
      car.y = car.respawnToY;
      car.prevX = car.x;
      car.prevY = car.y;
      car.prevZ = 0;
      car.prevAngle = car.angle;
      car.vx = 0;
      car.vy = 0;
      car.z = 0;
      car.vz = 0;
      car.rollAngle = 0;
      car.rollVel = 0;
      car.pitchAngle = 0;
      car.pitchVel = 0;
      car.airborneOffTrack = false;
      car.invulnTimer = 1.25;
      // Rescue helicopter drops off a freshly repaired rally car!
      repairCarFull(car);
    }
    return;
  }

  if (car.invulnTimer > 0) {
    car.invulnTimer = Math.max(0, car.invulnTimer - dt);
  }
  if (car.damage.repairFlashTimer > 0) {
    car.damage.repairFlashTimer = Math.max(0, car.damage.repairFlashTimer - dt);
  }
  // GTA-style critical engine fire countdown before dramatic explosion!
  if (car.damage.fireTimer > 0) {
    car.damage.fireTimer -= dt;
    const hoodX = car.x + Math.cos(car.angle) * 4.2;
    const hoodY = car.y + Math.sin(car.angle) * 4.2;
    if (Math.random() < 0.75) {
      particles.emitBackfirePop(hoodX, hoodY, car.angle + Math.PI, car.vx * 0.4, car.vy * 0.4, car.layer);
    }
    if (Math.random() < 0.45) {
      particles.emitHitSmoke(hoodX, hoodY, car.vx, car.vy, car.layer, true);
    }
    if (car.damage.fireTimer <= 0) {
      triggerCrash(car, track, particles, events);
      return;
    }
  }
  if (car.honkTimer > 0) {
    car.honkTimer = Math.max(0, car.honkTimer - dt);
  }
  if (car.honkCooldown > 0) {
    car.honkCooldown = Math.max(0, car.honkCooldown - dt);
  }
  // Light, wispy hood smoke when recently hit OR continuously smoking when heavily damaged (< 42 HP)
  const damagedSmoke = car.damage.health < 42;
  if (car.smokeTimer > 0 || damagedSmoke) {
    if (car.smokeTimer > 0) car.smokeTimer = Math.max(0, car.smokeTimer - dt);
    const smokeChance = car.damage.health < 22 ? 0.28 : car.smokeTimer > 1.0 ? 0.2 : 0.11;
    if (Math.random() < smokeChance) {
      const hoodX = car.x + Math.cos(car.angle) * 3.8;
      const hoodY = car.y + Math.sin(car.angle) * 3.8;
      particles.emitHitSmoke(hoodX, hoodY, car.vx, car.vy, car.layer, car.damage.health < 26 || car.smokeTimer > 1.3);
    }
  }

  // Sample active surface (allowing seamless transition near bridge endpoints)
  let sample = sampleTrackSurface(track, car.x, car.y, car.layer);
  if (sample.surface === SurfaceType.Wall) {
    // Check if car is right on a bridge approach/exit seam (never middle of bridge span!)
    const node = track.nodes[car.lastNodeIdx];
    const prevBridge = track.nodes[(car.lastNodeIdx - 8 + track.nodes.length) % track.nodes.length].bridge;
    const nextBridge = track.nodes[(car.lastNodeIdx + 8) % track.nodes.length].bridge;
    if (!node.bridge || node.bridge !== prevBridge || node.bridge !== nextBridge) {
      const alt = sampleTrackSurface(track, car.x, car.y, car.layer === 1 ? 0 : 1);
      if (alt.surface !== SurfaceType.Wall) {
        sample = alt;
      }
    }
  }

  const rawSurface = sample.surface;
  if (rawSurface !== SurfaceType.Wall) {
    car.currentSurface = rawSurface;
  }

  // Tick active Mario-Kart style power-up timers!
  const pu = car.powerUps;
  if (pu.starTimer > 0) pu.starTimer = Math.max(0, pu.starTimer - dt);
  if (pu.shieldTimer > 0) pu.shieldTimer = Math.max(0, pu.shieldTimer - dt);
  if (pu.megaBoostTimer > 0) pu.megaBoostTimer = Math.max(0, pu.megaBoostTimer - dt);
  if (pu.empSlowTimer > 0) pu.empSlowTimer = Math.max(0, pu.empSlowTimer - dt);
  if (pu.frozenTimer > 0) pu.frozenTimer = Math.max(0, pu.frozenTimer - dt);
  if (pu.statusTimer > 0) {
    pu.statusTimer = Math.max(0, pu.statusTimer - dt);
    if (pu.statusTimer <= 0) pu.statusBadge = '';
  }
  if (pu.magnetTimer > 0) {
    pu.magnetTimer = Math.max(0, pu.magnetTimer - dt);
    if (pu.magnetTimer <= 0) pu.magnetTargetId = -1;
  }

  // ANTI-GRAVITY HOVER: Float 3 meters (z = 11.5) above the track — INSTANTLY falls down if outside the track!
  let isHovering = false;
  if (pu.antigravTimer > 0) {
    pu.antigravTimer = Math.max(0, pu.antigravTimer - dt);
    const outsideTrack = track.isArena
      ? rawSurface === SurfaceType.Wall
      : rawSurface === SurfaceType.Wall || rawSurface === SurfaceType.OffTrack;
    if (outsideTrack) {
      // Instantly lose anti-gravity outside the track and plummet straight down!
      pu.antigravTimer = 0;
      car.vz = Math.min(car.vz, -58);
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        particles.spawn(car.x, car.y, Math.cos(a) * 44, Math.sin(a) * 44, 0.3, 2.5, '#22d3ee', car.layer);
      }
      events.antigravDrop.push({ carId: car.id, isHuman: car.isHuman && !car.isRemoteHuman });
    } else if (pu.antigravTimer > 0) {
      isHovering = true;
      const hoverTargetZ = 11.5 + Math.sin(raceTime * 6.5 + car.id) * 0.55;
      car.vz = (hoverTargetZ - car.z) * 14;
      car.z = Math.max(0, car.z + car.vz * dt);
      car.suspension.noseStandAngle *= Math.exp(-12 * dt);
      car.suspension.noseStandVel = 0;
      if (Math.random() < 0.55) {
        particles.spawn(
          car.x + (Math.random() - 0.5) * 6,
          car.y + (Math.random() - 0.5) * 6,
          -car.vx * 0.15 + (Math.random() - 0.5) * 20,
          -car.vy * 0.15 + (Math.random() - 0.5) * 20,
          0.22,
          2.2,
          Math.random() < 0.5 ? '#22d3ee' : '#e0f2fe',
          car.layer,
        );
      }
    }
  }

  // Active power-up ambient particles (Star rainbow trail, EMP sparks, Cryo frost)
  if (pu.starTimer > 0 && Math.random() < 0.75) {
    const cols = ['#facc15', '#ff453a', '#38bdf8', '#4ade80', '#f472b6'];
    particles.spawn(
      car.x + (Math.random() - 0.5) * 8,
      car.y + (Math.random() - 0.5) * 8,
      -car.vx * 0.2 + (Math.random() - 0.5) * 32,
      -car.vy * 0.2 + (Math.random() - 0.5) * 32,
      0.28,
      2.6,
      cols[Math.floor(Math.random() * cols.length)],
      car.layer,
    );
  } else if (pu.empSlowTimer > 0 && Math.random() < 0.5) {
    particles.spawn(
      car.x + (Math.random() - 0.5) * 8,
      car.y + (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 45,
      (Math.random() - 0.5) * 45,
      0.16,
      2.3,
      '#fde047',
      car.layer,
    );
  } else if (pu.frozenTimer > 0 && Math.random() < 0.55) {
    particles.spawn(
      car.x + (Math.random() - 0.5) * 8,
      car.y + (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 24,
      (Math.random() - 0.5) * 24,
      0.28,
      2.3,
      '#bfdbfe',
      car.layer,
    );
  }

  // Upgrade bonuses (0..5 levels) + Real 5-Class Rally Car Physics Profile!
  const tireLvl = car.upgrades.tires;
  const suspLvl = car.upgrades.suspension;
  const turboLvl = car.upgrades.turbo;
  const speedLvl = car.upgrades.topSpeed;
  const cls = getCarClassSpec(car.carClassIdx);

  const aiMult = car.isHuman ? 1.0 : Math.max(0.8, Math.min(1.65, car.aiPaceMult || 1.0));
  const aiHunting = !car.isHuman && aiMult > 1.08;
  // Subtle arcade engine damage trim only when heavily battered (< 45 HP) — keeps racing fun & rewards Wrench repair!
  const dmgSpeedMult = car.damage.health < 45 ? 0.94 + (car.damage.health / 45) * 0.06 : 1.0;
  const powerUpSpeedMult =
    (pu.starTimer > 0 ? 1.32 : 1.0) *
    (pu.megaBoostTimer > 0 ? 1.24 : 1.0) *
    (isHovering ? 1.12 : 1.0) *
    (pu.empSlowTimer > 0 ? 0.58 : 1.0);
  const powerUpAccelMult =
    (pu.starTimer > 0 ? 1.45 : 1.0) *
    (pu.megaBoostTimer > 0 ? 1.55 : 1.0) *
    (isHovering ? 1.18 : 1.0) *
    (pu.empSlowTimer > 0 ? 0.55 : 1.0);
  const baseMaxSpeed =
    (182 + speedLvl * 9.0) * cls.topSpeedMult * speedScale * aiMult * dmgSpeedMult * powerUpSpeedMult;
  const baseAccel =
    (210 + turboLvl * 18) *
    cls.accelMult *
    accelScale *
    powerUpAccelMult *
    (car.isHuman ? 1.0 : 1.0 + Math.max(0, aiMult - 1.0) * 1.45);
  const baseBrake = 250 * Math.max(0.85, speedScale);
  const baseSteerRate =
    (car.isHuman ? 3.3 + tireLvl * 0.09 : 3.85 + tireLvl * 0.1) *
    cls.steerMult *
    (speedScale < 0.95 ? 0.98 : 1.0) *
    (pu.frozenTimer > 0 ? 0.65 : 1.0);

  const surf = SURFACES[car.currentSurface];

  // Tires + car class refine cornering bite cleanly without making loose surfaces feel like ice
  const gripBonus = tireLvl * 0.008 + cls.gripBonus;
  let targetLatRetention = Math.max(0.75, Math.min(0.955, surf.lateralRetention - gripBonus));
  if (pu.frozenTimer > 0) {
    targetLatRetention = 0.975; // Cryo Freeze turns tires into slippery ice!
  }

  // Suspension + Off-Road class spec mitigates Mud, Water, Gravel & Snow slowdown!
  let targetAccelMult = surf.accelMult;
  let targetMaxMult = surf.maxSpeedMult;
  let targetDrag = surf.linearDrag;
  if (isHovering || pu.starTimer > 0 || pu.megaBoostTimer > 0) {
    targetAccelMult = Math.max(targetAccelMult, 1.02);
    targetMaxMult = Math.max(targetMaxMult, 1.02);
    targetDrag = Math.max(targetDrag, 0.993);
  } else if (car.currentSurface === SurfaceType.Mud || car.currentSurface === SurfaceType.Water) {
    const mudRelief = suspLvl * 0.04 + cls.offroadBonus + (aiHunting ? 0.16 : 0);
    targetAccelMult = Math.max(0.76, Math.min(0.99, surf.accelMult + mudRelief));
    targetMaxMult = Math.max(0.76, Math.min(0.99, surf.maxSpeedMult + mudRelief));
    targetDrag = Math.min(0.991, surf.linearDrag + suspLvl * 0.004 + cls.offroadBonus * 0.04 + (aiHunting ? 0.012 : 0));
  } else if (car.currentSurface === SurfaceType.Gravel || car.currentSurface === SurfaceType.Snow) {
    const looseRelief = cls.offroadBonus * 0.45;
    targetAccelMult = Math.max(0.78, Math.min(0.99, surf.accelMult + looseRelief));
    targetMaxMult = Math.max(0.80, Math.min(0.99, surf.maxSpeedMult + looseRelief));
  }

  // Authentic Classic 2WD Rear-Wheel-Drive Rally Oversteer Model (Lancia 037 / Escort Mk2)!
  // Compute current body sideslip angle (beta) — stomping the gas in turns breaks the rear wheels loose into wild oversteer!
  const isAirborne = !isHovering && car.z > 0.5;
  const rearHasGrip = isHovering || (!isAirborne && car.suspension.rearGrounded);
  car.suspension.throttleActive = Boolean(input.up || car.boosting);
  const curSpeed = Math.hypot(car.vx, car.vy);
  const curFx = Math.cos(car.angle);
  const curFy = Math.sin(car.angle);
  const curFwd = car.vx * curFx + car.vy * curFy;
  car.braking = Boolean(input.down && curFwd > 6);
  const curLat = car.vx * -curFy + car.vy * curFx;
  const absSlipRad = Math.atan2(Math.abs(curLat), Math.abs(curFwd) + 8);
  const absSlipDeg = absSlipRad * (180 / Math.PI);

  const onPower = (input.up || car.boosting) && rearHasGrip;
  const breakawayDeg =
    car.currentSurface === SurfaceType.Tarmac
      ? onPower ? 16 : 20
      : car.currentSurface === SurfaceType.WetTarmac
        ? onPower ? 12 : 16
        : onPower ? 10 : 14; // Predictable grip on normal turns; brake/handbrake kicks into rally drift!

  const turningNow = (input.left || input.right) && !isAirborne && car.spinTimer <= 0;
  const trailBraking = Boolean(input.down && turningNow && rearHasGrip && curFwd > 55);
  const inActiveDrift = rearHasGrip && curSpeed > 38 && (absSlipDeg > breakawayDeg || car.handbraking || trailBraking);

  if (car.isHuman) {
    const tarmacGripScale = car.currentSurface === SurfaceType.Tarmac ? 0.45 : 1.0;
    if (trailBraking) {
      // Trail-braking weight transfer: braking while turning unloads rear for clean corner-entry rotation
      targetLatRetention = Math.min(0.955, targetLatRetention + 0.035);
    } else if (turningNow && onPower && curSpeed > 44) {
      // Mild, controllable power-oversteer on loose surfaces (planted on dry Tarmac)
      const speedRatio = Math.min(1, (curSpeed - 44) / 95);
      const powerSlip = (car.boosting ? 0.032 : 0.018) * tarmacGripScale;
      targetLatRetention = Math.min(0.95, targetLatRetention + powerSlip * speedRatio);
    } else if (turningNow && curSpeed > 52) {
      const speedRatio = Math.min(1, (curSpeed - 52) / 100);
      targetLatRetention = Math.min(0.935, targetLatRetention + 0.008 * tarmacGripScale * speedRatio);
    }
    if (inActiveDrift) {
      // Controllable rally drift envelope: staying on throttle holds smooth angles without ice-skating
      const postStall = Math.min(1, Math.max(0, (absSlipDeg - breakawayDeg) / 28));
      const throttleKeep = (onPower ? 0.018 : 0.004) * (car.currentSurface === SurfaceType.Tarmac ? 0.65 : 1.0);
      targetLatRetention = Math.min(0.958, targetLatRetention + throttleKeep * postStall);
    }
  } else if (aiHunting) {
    // Sega Rally style masked catch-up: hunting AI grips corners crisply to reel the player in!
    targetLatRetention = Math.min(targetLatRetention, 0.82);
  }

  car.handbraking = input.handbrake && !isAirborne && car.spinTimer <= 0;
  if (car.handbraking) {
    targetLatRetention = Math.min(0.968, targetLatRetention + 0.065);
    targetDrag *= 0.992;
  }

  // Recharging Turbo Boost logic (must recharge to >= 50% before engaging; Hyper Jet power-up forces boost ON!)
  const wantsBoost = (input.boost || pu.megaBoostTimer > 0) && !isAirborne && car.spinTimer <= 0;
  if (pu.megaBoostTimer > 0) {
    car.boosting = true;
    car.turboEnergy = 100;
  } else if (wantsBoost && (car.boosting ? car.turboEnergy > 0.5 : car.turboEnergy >= 50)) {
    car.boosting = true;
    car.turboEnergy = Math.max(0, car.turboEnergy - 46 * dt);
    car.turboCooldown = 1.2;
    if (car.turboEnergy <= 0) {
      car.boosting = false;
    }
  } else {
    car.boosting = false;
    if (car.turboCooldown > 0) {
      car.turboCooldown = Math.max(0, car.turboCooldown - dt);
    } else if (car.turboEnergy < 100) {
      const driftBonus = car.driftIntensity > 0.22 ? 1.75 : 1.0;
      const rechargeRate = (6.5 + turboLvl * 0.85) * driftBonus;
      car.turboEnergy = Math.min(100, car.turboEnergy + rechargeRate * dt);
    }
  }

  // Smoothly blend surface parameters so crossing Tarmac -> Gravel -> Mud feels natural
  const blend = 1 - Math.exp(-12 * dt);
  car.effectiveLateralRetention += (targetLatRetention - car.effectiveLateralRetention) * blend;
  car.effectiveDrag += (targetDrag - car.effectiveDrag) * blend;
  car.effectiveAccel += (targetAccelMult - car.effectiveAccel) * blend;
  car.effectiveMaxSpeed += (targetMaxMult - car.effectiveMaxSpeed) * blend;
  car.effectiveSteer += (surf.steerMult - car.effectiveSteer) * blend;

  // Oil slick spinout trigger (Anti-Gravity hovers right over oil; Star & Shield block it!)
  if (!isAirborne && !isHovering && car.currentSurface === SurfaceType.Oil && car.spinTimer <= 0 && pu.starTimer <= 0) {
    const speed = Math.hypot(car.vx, car.vy);
    if (speed > 45) {
      if (pu.shieldTimer > 0) {
        pu.shieldTimer = 0;
        events.powerUpHit.push({
          carId: car.id,
          attackerId: -1,
          kind: 'oil_drop',
          blocked: true,
          isHuman: car.isHuman && !car.isRemoteHuman,
        });
      } else {
        car.spinTimer = 0.58;
        car.angularVel = (Math.random() < 0.5 ? 1 : -1) * 11.5;
        events.oilSpin.push({ carId: car.id, isHuman: car.isHuman });
      }
    }
  }

  // Jump ramp climb & launch!
  let onRampSlope = false;
  if (car.vz <= 0 && car.currentSurface === SurfaceType.Ramp) {
    const speed = Math.hypot(car.vx, car.vy);
    for (const rp of track.ramps) {
      const dx = car.x - rp.x;
      const dy = car.y - rp.y;
      const along = dx * rp.tx + dy * rp.ty;
      const across = Math.abs(-dx * rp.ty + dy * rp.tx);
      if (Math.abs(along) <= rp.halfLen + 3 && across <= rp.halfWidth + 2) {
        const dirAlign = speed > 5 ? (car.vx * rp.tx + car.vy * rp.ty) / speed : 1;
        if (dirAlign > 0.35) {
          onRampSlope = true;
          // Smoothly lift car as it drives up the ramp incline
          const slopeFrac = Math.max(0, Math.min(1, (along + rp.halfLen) / (rp.halfLen * 2)));
          car.z = Math.max(car.z, slopeFrac * 5.5);

          // Launch cleanly off the ramp lip!
          if (along > rp.halfLen * 0.45 && speed > 36 * speedScale) {
            car.vz = rp.launchVz * 0.78 * Math.min(1.15, speed / (120 * speedScale)) * (1 + suspLvl * 0.02);
            car.z = Math.max(car.z, 5.5);
            onRampSlope = false;
            events.rampLaunch.push({ carId: car.id, isHuman: car.isHuman });
          }
          break;
        }
      }
    }
  }

  // Forward / right unit vectors
  const fx = Math.cos(car.angle);
  const fy = Math.sin(car.angle);
  const rx = -fy;
  const ry = fx;

  let forwardVel = car.vx * fx + car.vy * fy;
  let lateralVel = car.vx * rx + car.vy * ry;

  const isInFlight = !isHovering && (car.vz > 0 || (!onRampSlope && car.z > 0.5));

  if (car.spinTimer > 0) {
    car.spinTimer -= dt;
    car.steerSmooth = 0;
    car.angle += car.angularVel * dt;
    car.vx *= 0.985;
    car.vy *= 0.985;
  } else if (!isInFlight) {
    if (!onRampSlope && !isHovering && car.z > 0) {
      car.z = Math.max(0, car.z - 40 * dt);
    }
    // Progressive, speed-sensitive steering for crisp keyboard micro-taps & controllable rally drifts
    const rawSteer = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    let steerInput = rawSteer;
    if (car.isHuman) {
      let s = car.steerSmooth ?? 0;
      if (rawSteer !== 0) {
        // Faster crossing through zero when counter-steering / reversing direction; crisp ~0.10s ramp to full lock
        const reversing = s !== 0 && Math.sign(rawSteer) !== Math.sign(s);
        const rampRate = reversing ? 16.0 : 10.2;
        const delta = rawSteer - s;
        const step = rampRate * dt;
        s = Math.abs(delta) <= step ? rawSteer : s + Math.sign(delta) * step;
      } else {
        // Crisp self-centering when steering keys are released
        const step = 20.0 * dt;
        s = Math.abs(s) <= step ? 0 : s - Math.sign(s) * step;
      }
      car.steerSmooth = s;
      // Non-linear response curve: short taps give fine lane corrections, holding delivers full lock
      steerInput = Math.sign(s) * (0.55 * Math.abs(s) + 0.45 * s * s);
    } else {
      car.steerSmooth = rawSteer;
    }

    const speed = Math.hypot(car.vx, car.vy);
    // Speed-sensitive steering taper for human cars: agile in slow hairpins, calm & planted at high speed!
    const highSpeedTaper =
      car.isHuman && !car.handbraking
        ? 1.0 - 0.3 * Math.max(0, Math.min(1, (speed - 65) / 145))
        : 1.0;
    // When standing up on the front wheels (nose-stand!), steering feels lighter with less rear stability
    const steerAuthority =
      Math.min(1, speed / 20) * (0.52 + 0.48 * car.effectiveSteer) * highSpeedTaper * (rearHasGrip ? 1.0 : 0.65);
    const reverseSign = forwardVel < -10 ? -1 : 1;

    // Turning right (+1) puts velocity to the car's left (lateralVel < 0); counter-steering left (-1) matches lateralVel's sign!
    const isCounterSteering =
      rawSteer !== 0 &&
      Math.abs(lateralVel) > 8 &&
      Math.sign(rawSteer) === Math.sign(lateralVel);

    // Controlled rally yaw multipliers (save big snap-rotation for Handbrake & Trail-Braking!)
    const rwdOversteerBoost =
      car.isHuman && isCounterSteering
        ? 1.05
        : car.isHuman && trailBraking
          ? 1.14
          : car.isHuman && onPower && speed > 45
            ? car.currentSurface === SurfaceType.Tarmac
              ? 1.0
              : car.boosting
                ? 1.12
                : 1.06
            : 1.0;

    // Smooth yaw damping inside active drifts so sustained slides stay steady instead of snapping around
    const inSweetSpot = car.isHuman && !car.handbraking && absSlipDeg >= 20 && absSlipDeg <= 44 && !isCounterSteering;
    const sweetSpotDamp = inSweetSpot ? 0.82 : 1.0;

    const driftYawBoost =
      (car.handbraking
        ? 1.34
        : inActiveDrift && !isCounterSteering && car.isHuman
          ? Math.max(1.06, rwdOversteerBoost)
          : rwdOversteerBoost) * sweetSpotDamp;

    if (Math.abs(steerInput) > 0.005) {
      const targetYaw = steerInput * baseSteerRate * steerAuthority * driftYawBoost * reverseSign;
      const yawResp = car.isHuman ? 22 : 30;
      car.angularVel += (targetYaw - car.angularVel) * Math.min(1, yawResp * dt);
    } else {
      // Wheels snap cleanly back to straight tracking when steering is released!
      car.angularVel *= Math.exp(-36 * dt);
      if (Math.abs(car.angularVel) < 0.05) {
        car.angularVel = 0;
      }
    }

    // Subtle tail kick ONLY when deliberately handbraking or boosting hard on loose gravel/snow
    if (
      car.isHuman &&
      (car.handbraking || (car.boosting && car.currentSurface !== SurfaceType.Tarmac)) &&
      rawSteer !== 0 &&
      !isCounterSteering &&
      speed > 48
    ) {
      const tailKick = steerInput * (car.handbraking ? 0.75 : 0.45) * dt;
      car.angularVel += tailKick;
    }

    car.angle += car.angularVel * dt;

    // Controllable rally slip envelope (~41 deg on power, ~53 deg on handbrake — never spins backwards uncontrollably!)
    if (car.isHuman && speed > 42) {
      const velAng = Math.atan2(car.vy, car.vx);
      let slipAfter = car.angle - velAng;
      while (slipAfter > Math.PI) slipAfter -= Math.PI * 2;
      while (slipAfter < -Math.PI) slipAfter += Math.PI * 2;
      const maxSlip = car.handbraking ? 0.92 : onPower ? 0.72 : 0.62;
      if (Math.abs(slipAfter) > maxSlip) {
        car.angle = velAng + Math.sign(slipAfter) * maxSlip;
        car.angularVel *= 0.45;
      }
    }

    // Recompute basis after turn
    const nfx = Math.cos(car.angle);
    const nfy = Math.sin(car.angle);
    const nrx = -nfy;
    const nry = nfx;

    forwardVel = car.vx * nfx + car.vy * nfy;
    lateralVel = car.vx * nrx + car.vy * nry;

    // 2WD Rear-Wheel Drive Throttle / Brake / Reverse!
    // CRITICAL: While standing on your front wheels (rearHasGrip === false), ZERO forward drive or turbo traction until the back wheels touch down!
    const terrain =
      car.layer === 0
        ? sampleTerrainSlope(track.def.biome, car.x, car.y, car.angle)
        : { height: 0, forwardSlope: 0, rightSlope: 0, crestCurvature: 0 };
    const boostMaxMult = car.boosting ? 1.3 : 1.0;
    const boostAccelMult = car.boosting ? 1.85 : 1.0;
    const slopeTopBonus = Math.max(-0.08, Math.min(0.12, -terrain.forwardSlope * 0.35));
    const maxSpd = baseMaxSpeed * car.effectiveMaxSpeed * boostMaxMult * (1 + slopeTopBonus);

    if (input.up || car.boosting) {
      if (rearHasGrip) {
        const speedFrac = Math.max(0, Math.min(1, forwardVel / Math.max(1, maxSpd)));
        const torqueCurve = car.boosting ? 1.25 - speedFrac * 0.25 : 1.08 - speedFrac * 0.34;
        const accel = baseAccel * car.effectiveAccel * boostAccelMult * torqueCurve;
        forwardVel += accel * dt;
      } else {
        // Rear wheels spinning uselessly in the air while standing on front wheels -> slight front-tire scrub!
        forwardVel *= Math.pow(0.988, dt * 60);
      }
    } else if (input.down) {
      // Front brakes still bite hard — braking while already nose-heavy tips the tail up even higher!
      if (forwardVel > 8) {
        forwardVel -= baseBrake * dt;
        if (!rearHasGrip) {
          car.suspension.noseStandVel -= 2.2 * dt;
        }
      } else if (rearHasGrip) {
        forwardVel -= baseAccel * 0.58 * dt;
      }
    }

    // Real 3D hill slope gravity (climbing steep slopes pulls back; plunging downhill rockets forward!)
    if (car.layer === 0 && Math.abs(terrain.forwardSlope) > 0.005) {
      forwardVel -= terrain.forwardSlope * 96 * dt;
    }

    // Natural blind-crest rally "yump" airtime when blasting flat-out over a sharp hilltop!
    if (
      car.layer === 0 &&
      !onRampSlope &&
      car.vz <= 0 &&
      car.z <= 0.1 &&
      terrain.crestCurvature > 0.0023 &&
      forwardVel > 138 * speedScale
    ) {
      const liftAccel = forwardVel * forwardVel * terrain.crestCurvature;
      if (liftAccel > 46) {
        car.vz = Math.min(50, Math.max(24, (liftAccel - 34) * 0.48));
        car.z = 0.8;
        if (car.vz >= 30) {
          events.rampLaunch.push({ carId: car.id, isHuman: car.isHuman });
        }
      }
    }

    // Apply rolling drag, cornering scrub, & crisp self-aligning traction recovery!
    const frameScale = dt * 60;
    const straightenGrip =
      car.handbraking
        ? 1.0
        : rawSteer === 0
          ? 0.91 // crisp exit hook-up when wheels straighten
          : isCounterSteering
            ? 0.945 // counter-steering actively stabilizes and catches the slide!
            : 1.0;
    const isHeavyTerrain = car.currentSurface === SurfaceType.Mud || car.currentSurface === SurfaceType.Water;
    const activeDrag =
      input.up || car.boosting
        ? 1 - (1 - car.effectiveDrag) * (isHeavyTerrain ? 0.55 : 0.22)
        : car.effectiveDrag;
    // Sega Rally arcade flow: turning normally still slows vs flat-out straights,
    // while powered 2WD drifts preserve blazing apex momentum!
    const driftFlowRelief = inActiveDrift && onPower ? 0.45 : 1.0;
    const turnScrub =
      steerInput !== 0 && !car.boosting && !aiHunting
        ? 1 - Math.min(0.0082, (Math.abs(car.angularVel) * 0.0014 + car.driftIntensity * 0.003) * driftFlowRelief)
        : 1.0;

    forwardVel *= Math.pow(activeDrag * turnScrub, frameScale);
    lateralVel *= Math.pow(car.effectiveLateralRetention * straightenGrip, frameScale);

    // Occasional Group-B antilag backfire pops when braking/drifting hard (3D boost flames are rendered directly on the twin exhausts — no round particle bubbles!)
    if (
      !car.boosting &&
      car.powerUps.megaBoostTimer <= 0 &&
      forwardVel > 88 &&
      (car.handbraking || input.down || (!input.up && car.driftIntensity > 0.35)) &&
      Math.random() < 0.055
    ) {
      const tailX = car.x - nfx * 6.5;
      const tailY = car.y - nfy * 6.5;
      particles.emitBackfirePop(tailX, tailY, car.angle, car.vx, car.vy, car.layer);
      events.backfire.push({ carId: car.id, isHuman: car.isHuman });
    }

    // Clamp forward & reverse speeds
    if (forwardVel > maxSpd) {
      forwardVel += (maxSpd - forwardVel) * Math.min(1, 8 * dt);
    }
    if (forwardVel < -44) {
      forwardVel = -44;
    }

    car.vx = nfx * forwardVel + nrx * lateralVel;
    car.vy = nfy * forwardVel + nry * lateralVel;

    // Velocity Vector Redirection (tires pull momentum toward where the nose is aimed — ONLY when rear wheels are grounded!):
    if ((input.up || car.boosting) && rearHasGrip && !car.handbraking && forwardVel > 28 && Math.abs(lateralVel) > 6) {
      const totalSpd = Math.hypot(car.vx, car.vy);
      const biteRate =
        car.currentSurface === SurfaceType.Tarmac
          ? 3.4
          : car.currentSurface === SurfaceType.Snow
            ? 1.75
            : 2.5;
      const blend = Math.min(0.2, biteRate * dt);
      const curDirX = car.vx / (totalSpd || 1);
      const curDirY = car.vy / (totalSpd || 1);
      const bx = curDirX + (nfx - curDirX) * blend;
      const by = curDirY + (nfy - curDirY) * blend;
      const bLen = Math.hypot(bx, by) || 1;
      car.vx = (bx / bLen) * totalSpd;
      car.vy = (by / bLen) * totalSpd;
    }
  } else {
    // Airborne jump arc with subtle arcade mid-air nose trim!
    const steerInput = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    if (steerInput !== 0) {
      car.angle += steerInput * baseSteerRate * 0.28 * dt;
    }
    // Mid-air gas/brake gently trims nose attitude (braking in mid-air pitches nose steeper down!)
    if (input.down) {
      car.suspension.noseStandVel -= 1.8 * dt;
    } else if (input.up) {
      car.suspension.noseStandVel += 0.65 * dt;
    }

    car.z += car.vz * dt;
    car.vz -= 240 * dt;
    if (car.z <= 0) {
      const impactVz = Math.abs(car.vz);
      const landSpd = Math.hypot(car.vx, car.vy);
      car.z = 0;

      // Check if we flew OVER the guardrail and landed OUTSIDE the track!
      const landSample = sampleTrackSurface(track, car.x, car.y, car.layer);
      const landedOutside =
        landSample.surface === SurfaceType.Wall &&
        sampleTrackSurface(track, car.x, car.y, 0).surface === SurfaceType.Wall;

      if (landedOutside) {
        car.vz = 0;
        car.airborneOffTrack = false;
        triggerRollover(car, particles, events, Math.random() < 0.5 ? 1 : -1, debris);
        return;
      }

      // Check for crooked high-speed jump landing rollover on track!
      if (car.isHuman && impactVz > 58 && landSpd > 75 && car.invulnTimer <= 0) {
        const lfx = Math.cos(car.angle);
        const lfy = Math.sin(car.angle);
        const lLat = car.vx * -lfy + car.vy * lfx;
        const lFwd = car.vx * lfx + car.vy * lfy;
        const landSlip = Math.atan2(Math.abs(lLat), Math.abs(lFwd) + 5);
        if (landSlip > 0.72) {
          car.vz = 0;
          triggerRollover(car, particles, events, Math.sign(lLat) || 1, debris);
          return;
        }
      }

      // REAL RALLY SUSPENSION BOUNCE + HIGH-SPEED NOSE-STAND (STANDING ON FRONT WHEELS)!
      car.suspension.heaveVel -= Math.min(36, impactVz * 0.54);
      car.suspension.pitchVel -= Math.min(3.8, impactVz * 0.048);

      // Going too fast off a jump or crest plants the front wheels and vaults the rear axle UP into the air!
      if (landSpd > 105 * speedScale && impactVz > 28) {
        const excessSpd = Math.min(1.2, (landSpd - 95 * speedScale) / (72 * speedScale));
        const stoppieKick = (2.6 + excessSpd * 3.8) * Math.min(1.35, impactVz / 48) * (car.isHuman ? 1.0 : 0.65);
        car.suspension.noseStandVel -= stoppieKick;
        car.suspension.noseStandAngle = Math.min(car.suspension.noseStandAngle, -0.18 - excessSpd * 0.22);
        // Skid plate sparks if slamming nose-first super fast!
        if (landSpd > 135 * speedScale) {
          const noseX = car.x + Math.cos(car.angle) * 5.5;
          const noseY = car.y + Math.sin(car.angle) * 5.5;
          particles.emitSparks(noseX, noseY, -Math.cos(car.angle), -Math.sin(car.angle), car.layer, 7);
        }
      }

      // Visible elastic jump bounce! Big drops bounce cleanly 1-2 times on the rally shocks before settling!
      if (impactVz > 34) {
        car.vz = impactVz * 0.44;
        car.z = 0.65;
        // Brief speed scrub on harsh bouncy impact
        car.vx *= 0.965;
        car.vy *= 0.965;
      } else {
        car.vz = 0;
      }

      // Landing dust burst & punchy shake
      particles.emitSurfaceSpray(car.x, car.y, car.vx, car.vy, car.currentSurface, 1.0, car.layer);
      if (car.isHuman) {
        events.screenShake = Math.max(events.screenShake, Math.min(4.2, 1.8 + impactVz * 0.035));
      }
      car.airborneOffTrack = false;
    }
  }

  // Integrate position
  const prevX = car.x;
  const prevY = car.y;
  car.x += car.vx * dt;
  car.y += car.vy * dt;

  // Keep inside full world bounds
  car.x = Math.max(8, Math.min(WORLD_WIDTH - 8, car.x));
  car.y = Math.max(8, Math.min(WORLD_HEIGHT - 8, car.y));

  // Wall / Barrier collision:
  // If airborne HIGHER than the 3D guardrail (z > 3.2), you literally FLY OVER THE BARRIER off-track (on rally stages; arena perimeter walls always contain you!)
  const postSample = sampleTrackSurface(track, car.x, car.y, car.layer);
  let hitWall = postSample.surface === SurfaceType.Wall;
  if (hitWall && car.z > 3.2 && !track.isArena) {
    car.airborneOffTrack = true;
    hitWall = false;
  } else if (hitWall && !track.isArena) {
    // Double-check bridge approach/exit seam grace (strict bridge parapets stay solid in the middle of the span!)
    const node = track.nodes[car.lastNodeIdx];
    const prevB = track.nodes[(car.lastNodeIdx - 8 + track.nodes.length) % track.nodes.length].bridge;
    const nextB = track.nodes[(car.lastNodeIdx + 8) % track.nodes.length].bridge;
    if ((car.layer === 1 && !node.bridge) || node.bridge !== prevB || node.bridge !== nextB) {
      const alt = sampleTrackSurface(track, car.x, car.y, car.layer === 1 ? 0 : 1);
      if (alt.surface !== SurfaceType.Wall) {
        hitWall = false;
      }
    }
  }

  if (hitWall) {
    // If already outside the track on the ground (e.g. just dropped over a barrier), trigger rollover + heli rescue!
    if (car.airborneOffTrack) {
      car.airborneOffTrack = false;
      triggerRollover(car, particles, events, Math.random() < 0.5 ? 1 : -1, debris);
      return;
    }

    let nx = postSample.nx;
    let ny = postSample.ny;
    const nLen = Math.hypot(nx, ny);
    if (nLen < 0.1) {
      const near = track.nodes[car.lastNodeIdx];
      const dx = near.x - car.x;
      const dy = near.y - car.y;
      const d = Math.hypot(dx, dy) || 1;
      nx = dx / d;
      ny = dy / d;
    } else {
      nx /= nLen;
      ny /= nLen;
    }

    // Push car cleanly back onto drivable road
    car.x = prevX + nx * 2.2;
    car.y = prevY + ny * 2.2;

    const vn = car.vx * nx + car.vy * ny;
    const impact = Math.max(0, -vn);
    if (vn < 0) {
      // Sideways high-speed barrier dig-in -> dramatic rally barrel-rollover!
      // Slightly higher threshold for AI so they race smartly instead of flipping themselves randomly!
      const sideFactor = Math.abs(-Math.sin(car.angle) * nx + Math.cos(car.angle) * ny);
      const rollThreshold = (car.isHuman ? 108 : 125) * Math.max(1.0, speedScale);
      if (impact > rollThreshold && sideFactor > 0.65 && car.invulnTimer <= 0 && !isInFlight) {
        const rollDir = (-Math.sin(car.angle) * nx + Math.cos(car.angle) * ny) >= 0 ? 1 : -1;
        // Bounce slightly back into track so the barrel-roll tumbles dramatically along the road!
        car.vx -= 1.25 * vn * nx;
        car.vy -= 1.25 * vn * ny;
        car.vx *= 0.72;
        car.vy *= 0.72;
        triggerRollover(car, particles, events, rollDir, debris);
        return;
      }

      // Head-on high-speed smash explodes like Super Sprint (forgiving on glancing wall rubs!)
      const crashThreshold = 148 * Math.max(1.0, speedScale);
      if (impact > crashThreshold && car.invulnTimer <= 0 && !isInFlight) {
        applyCarImpactDamage(car, -nx, -ny, impact, particles, events, debris, false);
        triggerCrash(car, track, particles, events);
        return;
      }
      // Angle-proportional arcade guardrail slide: shallow rubs spark & keep flowing (0.97x), blunt hits scrub harder (0.78x)!
      const preSpd = Math.hypot(car.vx, car.vy) || 1;
      const hitRatio = Math.min(1, impact / preSpd);
      const bounce = 0.26;
      car.vx -= (1 + bounce) * vn * nx;
      car.vy -= (1 + bounce) * vn * ny;
      const tangentRetain = 0.97 - hitRatio * 0.19;
      car.vx *= tangentRetain;
      car.vy *= tangentRetain;

      if (impact > 18) {
        applyCarImpactDamage(car, -nx, -ny, impact, particles, events, debris, false);
        particles.emitSparks(car.x - nx * 4, car.y - ny * 4, nx, ny, car.layer, impact > 55 ? 11 : 5);
        if (impact > 52) {
          car.smokeTimer = Math.max(car.smokeTimer, 1.8);
        }
        events.wallHit.push({ carId: car.id, impact, isHuman: car.isHuman });
        if (car.isHuman && impact > 42) {
          events.screenShake = Math.max(events.screenShake, Math.min(4, impact / 25));
        }
      }
    }
  }

  // Resolve solid & bouncy 3D Arena Obstacles (boulders, pillars, shipping containers, bumpers) in Capture the Flag!
  if (track.isArena) {
    const crashedOnObs = resolveArenaObstacles(car, track, particles, events, debris, speedScale);
    if (crashedOnObs) return;
  }

  // Drift intensity & visual feedback (2WD rear tire tracks & spray ONLY when rear wheels are grounded!)
  const absLat = Math.abs(lateralVel);
  const speed = Math.hypot(car.vx, car.vy);
  car.driftIntensity = !rearHasGrip ? 0 : Math.min(1, absLat / 44);

  if (rearHasGrip && speed > 20) {
    const cosA = Math.cos(car.angle);
    const sinA = Math.sin(car.angle);
    const rearX = car.x - cosA * 5.2;
    const rearY = car.y - sinA * 5.2;
    const rlX = rearX - sinA * 3.1;
    const rlY = rearY + cosA * 3.1;
    const rrX = rearX + sinA * 3.1;
    const rrY = rearY - cosA * 3.1;

    const alwaysTrack =
      car.currentSurface === SurfaceType.Mud ||
      car.currentSurface === SurfaceType.Snow ||
      car.currentSurface === SurfaceType.Gravel;

    if (car.driftIntensity > 0.22 || car.handbraking || (alwaysTrack && speed > 36)) {
      const strength = Math.max(car.driftIntensity, alwaysTrack ? 0.45 : 0);
      particles.stampTireTracks(rlX, rlY, rrX, rrY, car.currentSurface, strength, car.layer);
    }

    const emitChance =
      car.currentSurface === SurfaceType.Water
        ? 0.52
        : car.currentSurface === SurfaceType.Mud
          ? 0.36
          : car.currentSurface === SurfaceType.Gravel
            ? 0.16 + car.driftIntensity * 0.32
            : car.currentSurface === SurfaceType.Snow
              ? 0.16 + car.driftIntensity * 0.3
              : car.driftIntensity > 0.38
                ? 0.28
                : 0;

    if (Math.random() < emitChance) {
      particles.emitSurfaceSpray(rearX, rearY, car.vx, car.vy, car.currentSurface, car.driftIntensity, car.layer);
    }
  }

  stepSuspensionAndPanels(car, track, dt, raceTime, isAirborne, particles, events);
  if (!track.isArena) {
    updateCarNodeAndProgress(car, track, raceTime, events, endlessLaps);
  } else {
    car.layer = 0;
    car.totalProgress = car.flagScore;
  }
}

/** Resolve car-to-car arcade bumper physics: lively bounce, GTA fender-benders, Turbo Takedowns, sparks & smoke! */
export function resolveCarCollisions(
  cars: CarState[],
  track: BakedTrack,
  particles: ParticleSystem,
  events: PhysicsEvents,
  debris?: CarDebrisPiece[],
): void {
  const minDist = 9.8;

  for (let i = 0; i < cars.length; i++) {
    const a = cars[i];
    if (a.eliminated || a.crashTimer > 0 || a.respawnTimer > 0) continue;
    for (let j = i + 1; j < cars.length; j++) {
      const b = cars[j];
      if (b.eliminated || b.crashTimer > 0 || b.respawnTimer > 0) continue;
      if (a.layer !== b.layer) continue;
      if (Math.abs(a.z - b.z) > 7) continue;

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.01 && dist < minDist) {
        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = (minDist - dist) * 0.65 + 0.8;
        a.x -= nx * overlap;
        a.y -= ny * overlap;
        b.x += nx * overlap;
        b.y += ny * overlap;

        const rvx = b.vx - a.vx;
        const rvy = b.vy - a.vy;
        const relNormal = rvx * nx + rvy * ny;

        // Super Star invincible ramming!
        const starMidX = (a.x + b.x) * 0.5;
        const starMidY = (a.y + b.y) * 0.5;
        if (a.powerUps.starTimer > 0 && b.powerUps.starTimer <= 0) {
          const freshHit = b.spinTimer < 0.55;
          b.vx += nx * 165;
          b.vy += ny * 165;
          b.vz = Math.max(b.vz, 92);
          b.z = Math.max(b.z, 2.0);
          b.spinTimer = Math.max(b.spinTimer, 0.95);
          b.angularVel = (Math.random() < 0.5 ? 1 : -1) * 11;
          particles.emitExplosion(starMidX, starMidY, a.layer);
          if (freshHit) {
            events.powerUpHit.push({
              carId: b.id,
              attackerId: a.id,
              kind: 'nitro_star',
              blocked: false,
              isHuman: b.isHuman && !b.isRemoteHuman,
            });
          }
          continue;
        } else if (b.powerUps.starTimer > 0 && a.powerUps.starTimer <= 0) {
          const freshHit = a.spinTimer < 0.55;
          a.vx -= nx * 165;
          a.vy -= ny * 165;
          a.vz = Math.max(a.vz, 92);
          a.z = Math.max(a.z, 2.0);
          a.spinTimer = Math.max(a.spinTimer, 0.95);
          a.angularVel = (Math.random() < 0.5 ? 1 : -1) * 11;
          particles.emitExplosion(starMidX, starMidY, b.layer);
          if (freshHit) {
            events.powerUpHit.push({
              carId: a.id,
              attackerId: b.id,
              kind: 'nitro_star',
              blocked: false,
              isHuman: a.isHuman && !a.isRemoteHuman,
            });
          }
          continue;
        }

        // Big retro arcade bumper-car bounce!
        const closing = Math.max(0, -relNormal);
        const speedA = Math.hypot(a.vx, a.vy);
        const speedB = Math.hypot(b.vx, b.vy);
        const boostFactor = a.boosting || b.boosting ? 1.35 : 1.0;
        const bounceImpulse = Math.max(48, (closing * 1.45 + 30) * boostFactor);
        a.vx -= nx * bounceImpulse * (a.boosting && !b.boosting ? 0.55 : 1.0);
        a.vy -= ny * bounceImpulse * (a.boosting && !b.boosting ? 0.55 : 1.0);
        b.vx += nx * bounceImpulse * (b.boosting && !a.boosting ? 0.55 : 1.0);
        b.vy += ny * bounceImpulse * (b.boosting && !a.boosting ? 0.55 : 1.0);

        // Playful rotational kick on side-swipes
        const torqueA = (-Math.sin(a.angle) * nx + Math.cos(a.angle) * ny) * (2.2 + closing * 0.03);
        const torqueB = (-Math.sin(b.angle) * -nx + Math.cos(b.angle) * -ny) * (2.2 + closing * 0.03);
        a.angularVel += Math.max(-5.5, Math.min(5.5, torqueA));
        b.angularVel += Math.max(-5.5, Math.min(5.5, torqueB));

        const midX = (a.x + b.x) * 0.5;
        const midY = (a.y + b.y) * 0.5;
        const sparkCount = Math.min(24, 12 + Math.floor(closing / 10));
        particles.emitCollisionBurst(midX, midY, nx, ny, a.layer, sparkCount);

        // Directional GTA fender-bender damage on both colliding cars!
        const hitMag = Math.max(24, closing + (a.boosting || b.boosting ? 26 : 0));
        applyCarImpactDamage(a, nx, ny, hitMag * (a.boosting && !b.boosting ? 0.55 : 1.0), particles, events, debris, false);
        applyCarImpactDamage(b, -nx, -ny, hitMag * (b.boosting && !a.boosting ? 0.55 : 1.0), particles, events, debris, false);

        // Both hit cars trail brief light hood smoke
        const smokeDur = 1.2 + Math.min(1.2, closing / 45);
        a.smokeTimer = Math.max(a.smokeTimer, smokeDur);
        b.smokeTimer = Math.max(b.smokeTimer, smokeDur);

        const involvesHuman =
          (a.isHuman && !a.isRemoteHuman) || (b.isHuman && !b.isRemoteHuman);
        events.carBump.push({
          impact: Math.max(32, closing),
          involvesHuman,
          carA: a.id,
          carB: b.id,
          nx,
          ny,
          impulse: bounceImpulse,
          torqueA: Math.max(-5.5, Math.min(5.5, torqueA)),
          torqueB: Math.max(-5.5, Math.min(5.5, torqueB)),
          takedown: (a.boosting || b.boosting) && closing > 46,
        });

        if (involvesHuman) {
          events.screenShake = Math.max(events.screenShake, Math.min(5.5, 2.2 + closing / 26));
        }

        // Distinguish rear-end bumps (destabilize & kick into wild drift!) vs brutal side T-bones / head-on slams!
        const applyRearDestabilize = (victim: CarState, hitDirX: number, hitDirY: number, intensity: number): void => {
          const vfx = Math.cos(victim.angle);
          const vfy = Math.sin(victim.angle);
          const vrx = -vfy;
          const vry = vfx;
          // Kick tail sideways based on which corner of the rear bumper was clipped (PIT maneuver!)
          const offCenter = hitDirX * vrx + hitDirY * vry;
          const kickDir = Math.abs(offCenter) > 0.08 ? Math.sign(offCenter) : (Math.random() < 0.5 ? 1 : -1);
          const sidewaysKick = (38 + Math.min(55, intensity * 0.65)) * kickDir;
          victim.vx += vrx * sidewaysKick;
          victim.vy += vry * sidewaysKick;
          victim.angularVel += kickDir * (4.5 + Math.min(4.5, intensity * 0.04));
          victim.effectiveLateralRetention = 0.992; // momentarily breaks rear traction into a dramatic fishtail!
          if (!victim.isHuman) {
            victim.aiMistakeKind = 'wiggle';
            victim.aiMistakeTimer = 0.75 + Math.min(0.55, intensity * 0.005);
            victim.aiMistakeDir = kickDir;
          }
        };

        const resolveImpactOutcome = (
          attacker: CarState,
          victim: CarState,
          toVictimX: number,
          toVictimY: number,
          atkSpeed: number,
        ): void => {
          if (victim.invulnTimer > 0) return;
          const rearDot = toVictimX * Math.cos(victim.angle) + toVictimY * Math.sin(victim.angle);
          const isRearBump = rearDot > 0.52;

          if (isRearBump) {
            // Bumping from behind NEVER instakills — kicks their tail loose into an unstable drift!
            applyRearDestabilize(victim, toVictimX, toVictimY, closing + (attacker.boosting ? 35 : 0));
            return;
          }

          // Side T-bone or head-on smash!
          if (attacker.boosting && !victim.boosting && atkSpeed > 130) {
            if (closing > 95) {
              triggerCrash(victim, track, particles, events);
              attacker.turboEnergy = Math.min(100, attacker.turboEnergy + 30);
            } else if (closing > 52) {
              triggerRollover(victim, particles, events, Math.random() < 0.5 ? 1 : -1, debris);
              attacker.turboEnergy = Math.min(100, attacker.turboEnergy + 25);
            } else {
              applyRearDestabilize(victim, toVictimX, toVictimY, closing + 40);
            }
          } else if (closing > 98 && victim.rollTimer <= 0) {
            triggerRollover(victim, particles, events, Math.random() < 0.5 ? 1 : -1, debris);
          }
        };

        if (a.boosting && !b.boosting) {
          resolveImpactOutcome(a, b, nx, ny, speedA);
        } else if (b.boosting && !a.boosting) {
          resolveImpactOutcome(b, a, -nx, -ny, speedB);
        } else if (speedA >= speedB && closing > 24) {
          resolveImpactOutcome(a, b, nx, ny, speedA);
        } else if (closing > 24) {
          resolveImpactOutcome(b, a, -nx, -ny, speedB);
        }
      }
    }
  }
}

/** Update destructible apex rally cones & exploding hay bales! */
export function updateTrackProps(
  props: TrackPropState[],
  cars: CarState[],
  particles: ParticleSystem,
  dt: number,
  events: PhysicsEvents,
): void {
  for (let i = 0; i < props.length; i++) {
    const p = props[i];

    if (!p.intact) {
      if (p.flying) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.vz -= 210 * dt;
        p.rot += p.vRot * dt;
        p.vx *= 0.98;
        p.vy *= 0.98;
        if (p.z <= 0) {
          p.z = 0;
          if (Math.abs(p.vz) > 28) {
            p.vz = -p.vz * 0.42;
            p.vx *= 0.72;
            p.vy *= 0.72;
          } else {
            p.vz = 0;
            p.vx *= 0.85;
            p.vy *= 0.85;
            p.vRot *= 0.85;
            if (Math.hypot(p.vx, p.vy) < 4) {
              p.flying = false;
            }
          }
        }
      }

      p.respawnTimer -= dt;
      if (p.respawnTimer <= 0) {
        p.x = p.homeX;
        p.y = p.homeY;
        p.z = 0;
        p.vx = 0;
        p.vy = 0;
        p.vz = 0;
        p.rot = 0;
        p.vRot = 0;
        p.intact = true;
        p.flying = false;
      }
      continue;
    }

    // Check collisions with active cars on same layer
    const hitRad = p.kind === 'haybale' ? 10.5 : 8.5;
    for (let c = 0; c < cars.length; c++) {
      const car = cars[c];
      if (car.crashTimer > 0 || car.respawnTimer > 0 || car.layer !== p.layer || car.z > 5) continue;
      const dx = p.x - car.x;
      const dy = p.y - car.y;
      if (dx * dx + dy * dy < hitRad * hitRad) {
        p.intact = false;
        p.respawnTimer = 18;
        const speed = Math.hypot(car.vx, car.vy);
        if (p.kind === 'cone') {
          // Send the orange cone tumbling high through the air!
          p.flying = true;
          const kick = Math.max(65, speed * 1.35);
          const ang = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.5;
          p.vx = Math.cos(ang) * kick;
          p.vy = Math.sin(ang) * kick;
          p.vz = 68 + Math.random() * 52;
          p.vRot = (Math.random() < 0.5 ? 1 : -1) * (10 + Math.random() * 8);
          particles.emitSparks(p.x, p.y, Math.cos(ang), Math.sin(ang), p.layer, 3);
        } else {
          // Explode hay bale into golden flying straw chunks + punchy light thump!
          p.flying = false;
          particles.emitHayBurst(p.x, p.y, car.vx, car.vy, p.layer);
          car.vx *= 0.88;
          car.vy *= 0.88;
          if (car.isHuman) {
            events.screenShake = Math.max(events.screenShake, 2.0);
          }
        }
        events.propHit.push({ kind: p.kind, involvesHuman: car.isHuman });
        break;
      }
    }
  }
}

/** Update golden wrenches & check pickups */
export function updateWrenches(
  wrenches: WrenchPickup[],
  cars: CarState[],
  dt: number,
  events: PhysicsEvents,
): void {
  for (const w of wrenches) {
    w.spinPhase += dt * 5.2;
    if (!w.active) {
      w.respawnTimer -= dt;
      if (w.respawnTimer <= 0) {
        w.active = true;
      }
      continue;
    }

    for (const car of cars) {
      if (car.crashTimer > 0 || car.respawnTimer > 0 || car.layer !== w.layer) continue;
      const dist = Math.hypot(car.x - w.x, car.y - w.y);
      if (dist < 11) {
        w.active = false;
        w.respawnTimer = 14;
        car.wrenches += 1;
        car.stageWrenches += 1;
        // Golden Wrench instantly performs a GTA-style field repair on dents, lights & missing parts!
        repairCarWrench(car);
        events.wrenchPicked.push({ carId: car.id, isHuman: car.isHuman });
        break;
      }
    }
  }
}

/** Update roaming Super Sprint dust devil tornado hazard */
export function updateTornado(
  tornado: TornadoHazard,
  track: BakedTrack,
  cars: CarState[],
  particles: ParticleSystem,
  dt: number,
  events: PhysicsEvents,
): void {
  if (!tornado.active) return;
  tornado.phase += dt * 11;

  // Drift smoothly along the canyon track circuit in reverse direction so racers must dodge it!
  const nodes = track.nodes;
  tornado.nodeIdx = (tornado.nodeIdx - dt * 13 + nodes.length) % nodes.length;
  const idx = Math.floor(tornado.nodeIdx) % nodes.length;
  const node = nodes[idx];
  const wobble = Math.sin(tornado.phase * 0.32) * node.halfWidth * 0.55;
  const targetX = node.x + node.nx * wobble;
  const targetY = node.y + node.ny * wobble;
  tornado.x += (targetX - tornado.x) * Math.min(1, 5 * dt);
  tornado.y += (targetY - tornado.y) * Math.min(1, 5 * dt);

  if (Math.random() < 0.65) {
    const a = tornado.phase;
    particles.spawn(
      tornado.x + Math.cos(a) * 6,
      tornado.y + Math.sin(a) * 6,
      -Math.sin(a) * 28,
      Math.cos(a) * 28,
      0.32,
      2,
      Math.random() < 0.5 ? '#e8c496' : '#c28b59',
      0,
    );
  }

  for (const car of cars) {
    if (car.crashTimer > 0 || car.respawnTimer > 0 || car.invulnTimer > 0 || car.z > 5) continue;
    const dist = Math.hypot(car.x - tornado.x, car.y - tornado.y);
    if (dist < 13 && car.spinTimer <= 0) {
      car.spinTimer = 0.52;
      car.invulnTimer = 1.6;
      car.angularVel = 12;
      const pushA = Math.atan2(car.y - tornado.y, car.x - tornado.x);
      car.vx += Math.cos(pushA) * 44;
      car.vy += Math.sin(pushA) * 44;
      events.oilSpin.push({ carId: car.id, isHuman: car.isHuman });
      if (car.isHuman) {
        events.screenShake = Math.max(events.screenShake, 3.5);
      }
    }
  }
}
