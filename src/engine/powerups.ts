import { POWERUP_DEFS, rollRandomPowerUp } from '../config/powerups';
import { arenaSignedDist } from '../tracks/ctfArenaBaker';
import {
  BakedTrack,
  CarState,
  PowerUpBox,
  PowerUpKind,
  WorldPowerUpHazard,
} from '../types';
import { ParticleSystem } from './particles';
import { PhysicsEvents } from './physics';

let nextHazardId = 1;

/** Target hover height for Anti-Gravity (~3 meters above a 3.6-unit car!) */
export const ANTIGRAV_HOVER_Z = 11.5;

/** Pick a genuinely random, well-spaced spot on the track (or anywhere open in a CTF Arena!) away from obstacles, other boxes, and cars */
function pickRandomTrackSpot(
  track: BakedTrack,
  boxes: PowerUpBox[],
  cars: CarState[],
  ignoreBox?: PowerUpBox,
): { x: number; y: number; layer: 0 | 1 } {
  if (track.isArena && track.arenaBounds) {
    const ab = track.arenaBounds;
    const obsList = track.arenaObstacles ?? [];
    for (let attempt = 0; attempt < 40; attempt++) {
      const x = ab.minX + 46 + Math.random() * (ab.maxX - ab.minX - 92);
      const y = ab.minY + 46 + Math.random() * (ab.maxY - ab.minY - 92);
      const { sd } = arenaSignedDist(x, y, ab.minX, ab.maxX, ab.minY, ab.maxY, ab.cornerRadius);
      if (sd > -26) continue;

      let blocked = false;
      for (const obs of obsList) {
        if (Math.hypot(x - obs.x, y - obs.y) < obs.radius + 26) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      for (const other of boxes) {
        if (other === ignoreBox || !other.active) continue;
        if (Math.hypot(other.x - x, other.y - y) < 110) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      for (const c of cars) {
        if (Math.hypot(c.x - x, c.y - y) < 68) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      return { x, y, layer: 0 };
    }
    // Fallback to a known clear flagSpot
    if (track.flagSpots && track.flagSpots.length > 0) {
      const s = track.flagSpots[Math.floor(Math.random() * track.flagSpots.length)];
      return { x: s.x, y: s.y, layer: 0 };
    }
  }

  const nodes = track.nodes;
  const n = nodes.length;
  for (let attempt = 0; attempt < 28; attempt++) {
    const idx = 16 + Math.floor(Math.random() * Math.max(1, n - 32));
    const nd = nodes[idx % n];
    const latFrac = (Math.random() * 2 - 1) * 0.56;
    const x = nd.x + nd.nx * latFrac * nd.halfWidth;
    const y = nd.y + nd.ny * latFrac * nd.halfWidth;

    let tooClose = false;
    for (const other of boxes) {
      if (other === ignoreBox || !other.active) continue;
      if (Math.hypot(other.x - x, other.y - y) < 72) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    for (const c of cars) {
      if (Math.hypot(c.x - x, c.y - y) < 55) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    return { x, y, layer: nd.bridge ? 1 : 0 };
  }

  // Fallback random spot if track is crowded
  const idx = 16 + Math.floor(Math.random() * Math.max(1, n - 32));
  const nd = nodes[idx % n];
  const latFrac = (Math.random() * 2 - 1) * 0.5;
  return {
    x: nd.x + nd.nx * latFrac * nd.halfWidth,
    y: nd.y + nd.ny * latFrac * nd.halfWidth,
    layer: nd.bridge ? 1 : 0,
  };
}

/** Spawn 8 Mario-Kart style spinning Mystery Power-Up Boxes at genuinely random track locations */
export function spawnPowerUpBoxesForTrack(track: BakedTrack): PowerUpBox[] {
  const n = track.nodes.length;
  if (n < 20) return [];

  const boxes: PowerUpBox[] = [];
  const count = 8;
  for (let i = 0; i < count; i++) {
    const spot = pickRandomTrackSpot(track, boxes, []);
    boxes.push({
      x: spot.x,
      y: spot.y,
      layer: spot.layer,
      active: true,
      respawnTimer: 0,
      spinPhase: Math.random() * Math.PI * 2,
    });
  }
  return boxes;
}

/** Relocate boxes to brand-new random locations when a new lap begins (skipping any box right in front of a car!) */
export function randomizePowerUpBoxesForNewLap(
  boxes: PowerUpBox[],
  track: BakedTrack,
  cars: CarState[],
): void {
  for (const b of boxes) {
    // Don't yank a box away if a car is literally about to grab it!
    const nearCar = cars.some((c) => Math.hypot(c.x - b.x, c.y - b.y) < 75);
    if (nearCar) continue;
    const spot = pickRandomTrackSpot(track, boxes, cars, b);
    b.x = spot.x;
    b.y = spot.y;
    b.layer = spot.layer;
    b.active = true;
    b.respawnTimer = 0;
  }
}

function getCarRank(car: CarState, cars: CarState[]): number {
  let rank = 1;
  for (const other of cars) {
    if (other.id !== car.id && other.totalProgress > car.totalProgress) {
      rank++;
    }
  }
  return rank;
}

/** Update spinning mystery boxes — ONLY the latest picked-up power-up is kept, and boxes respawn at NEW random locations! */
export function updatePowerUpBoxes(
  boxes: PowerUpBox[],
  cars: CarState[],
  track: BakedTrack,
  particles: ParticleSystem,
  dt: number,
  events: PhysicsEvents,
): void {
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    b.spinPhase += dt * 3.8;
    if (!b.active) {
      b.respawnTimer -= dt;
      if (b.respawnTimer <= 0) {
        const spot = pickRandomTrackSpot(track, boxes, cars, b);
        b.x = spot.x;
        b.y = spot.y;
        b.layer = spot.layer;
        b.active = true;
      }
      continue;
    }

    for (const car of cars) {
      if (car.eliminated || car.crashTimer > 0 || car.respawnTimer > 0) continue;
      if (car.layer !== b.layer) continue;
      if (car.z > 16) continue;
      const dist = Math.hypot(car.x - b.x, car.y - b.y);
      if (dist < 14.5) {
        b.active = false;
        b.respawnTimer = 7.5;

        const rank = getCarRank(car, cars);
        const rolled = rollRandomPowerUp(rank, cars.length, car.powerUps.held);
        // Rule: only the LATEST picked up power-up is possible to use!
        car.powerUps.held = rolled;
        if (!car.isHuman) {
          car.powerUps.aiUseDelay = 1.6 + Math.random() * 2.6;
        }

        const def = POWERUP_DEFS[rolled];
        // Celebratory mystery-box shatter burst
        for (let k = 0; k < 14; k++) {
          const a = (k / 14) * Math.PI * 2;
          const spd = 32 + Math.random() * 58;
          particles.spawn(
            b.x,
            b.y,
            Math.cos(a) * spd,
            Math.sin(a) * spd,
            0.35 + Math.random() * 0.2,
            2.6,
            k % 2 === 0 ? def.color : '#ffffff',
            b.layer,
          );
        }

        events.powerUpPicked.push({
          carId: car.id,
          kind: rolled,
          isHuman: car.isHuman && !car.isRemoteHuman,
        });
        break;
      }
    }
  }
}

function findRivalAhead(car: CarState, cars: CarState[]): CarState | null {
  let bestAhead: CarState | null = null;
  let bestAheadDiff = Infinity;
  let nearestAny: CarState | null = null;
  let nearestDist = Infinity;

  for (const other of cars) {
    if (other.id === car.id) continue;
    if (other.eliminated || other.crashTimer > 0 || other.respawnTimer > 0) continue;
    const progDiff = other.totalProgress - car.totalProgress;
    if (progDiff > 0.002 && progDiff < bestAheadDiff) {
      bestAheadDiff = progDiff;
      bestAhead = other;
    }
    const d = Math.hypot(other.x - car.x, other.y - car.y);
    if (d < nearestDist) {
      nearestDist = d;
      nearestAny = other;
    }
  }
  return bestAhead ?? nearestAny;
}

/** Consume a shield if active, returning true if the hit was blocked! */
export function tryAbsorbWithShield(
  car: CarState,
  particles: ParticleSystem,
  events: PhysicsEvents,
  attackerId = -1,
  incomingKind: PowerUpKind = 'shield',
): boolean {
  if (car.powerUps.starTimer > 0) return true;
  if (car.powerUps.shieldTimer > 0) {
    car.powerUps.shieldTimer = 0;
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2;
      const spd = 48 + Math.random() * 65;
      particles.spawn(
        car.x,
        car.y,
        Math.cos(a) * spd,
        Math.sin(a) * spd,
        0.35,
        2.8,
        k % 2 === 0 ? '#67e8f9' : '#ffffff',
        car.layer,
      );
    }
    events.powerUpHit.push({
      carId: car.id,
      attackerId,
      kind: incomingKind,
      blocked: true,
      isHuman: car.isHuman && !car.isRemoteHuman,
    });
    return true;
  }
  return false;
}

/** Activate the car's currently held power-up (or a specific forced kind for online sync!) */
export function activateCarPowerUp(
  car: CarState,
  cars: CarState[],
  hazards: WorldPowerUpHazard[],
  particles: ParticleSystem,
  events: PhysicsEvents,
  forcedKind?: PowerUpKind,
): PowerUpKind | null {
  const kind = forcedKind ?? car.powerUps.held;
  if (!kind) return null;
  if (car.crashTimer > 0 || car.respawnTimer > 0) return null;

  if (!forcedKind) {
    car.powerUps.held = null;
  }

  const cosA = Math.cos(car.angle);
  const sinA = Math.sin(car.angle);
  const isLocalHuman = car.isHuman && !car.isRemoteHuman;
  let targetCarId: number | undefined;
  let empHitCount: number | undefined;

  switch (kind) {
    case 'oil_drop': {
      hazards.push({
        id: nextHazardId++,
        kind: 'oil',
        ownerId: car.id,
        x: car.x - cosA * 14,
        y: car.y - sinA * 14,
        z: 0,
        vx: 0,
        vy: 0,
        angle: car.angle,
        layer: car.layer,
        radius: 13,
        maxRadius: 13,
        life: 20,
        maxLife: 20,
        armTimer: 0.45,
        targetCarId: -1,
      });
      for (let k = 0; k < 10; k++) {
        particles.spawn(
          car.x - cosA * 12,
          car.y - sinA * 12,
          -cosA * 25 + (Math.random() - 0.5) * 35,
          -sinA * 25 + (Math.random() - 0.5) * 35,
          0.35,
          2.6,
          k % 2 === 0 ? '#1e1b2e' : '#7c3aed',
          car.layer,
        );
      }
      break;
    }

    case 'antigrav': {
      car.powerUps.antigravTimer = 6.5;
      car.z = Math.max(car.z, 2.2);
      car.vz = Math.max(car.vz, 58);
      for (let k = 0; k < 18; k++) {
        const a = (k / 18) * Math.PI * 2;
        particles.spawn(
          car.x + Math.cos(a) * 6,
          car.y + Math.sin(a) * 6,
          Math.cos(a) * 42,
          Math.sin(a) * 42,
          0.42,
          2.6,
          k % 2 === 0 ? '#22d3ee' : '#e0f2fe',
          car.layer,
        );
      }
      break;
    }

    case 'rocket': {
      const target = findRivalAhead(car, cars);
      targetCarId = target ? target.id : -1;
      const launchSpd = Math.max(290, Math.hypot(car.vx, car.vy) + 120);
      hazards.push({
        id: nextHazardId++,
        kind: 'rocket',
        ownerId: car.id,
        x: car.x + cosA * 13,
        y: car.y + sinA * 13,
        z: Math.max(2.5, car.z + 2.5),
        vx: cosA * launchSpd,
        vy: sinA * launchSpd,
        angle: car.angle,
        layer: car.layer,
        radius: 9.5,
        maxRadius: 9.5,
        life: 6.5,
        maxLife: 6.5,
        armTimer: 0.14,
        targetCarId: target ? target.id : -1,
      });
      particles.emitBackfirePop(car.x + cosA * 11, car.y + sinA * 11, car.angle + Math.PI, car.vx, car.vy, car.layer);
      break;
    }

    case 'nitro_star': {
      car.powerUps.starTimer = 6.0;
      car.powerUps.empSlowTimer = 0;
      car.powerUps.frozenTimer = 0;
      car.spinTimer = 0;
      car.vx += cosA * 65;
      car.vy += sinA * 65;
      for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        const cols = ['#facc15', '#ff453a', '#38bdf8', '#4ade80', '#f472b6'];
        particles.spawn(
          car.x,
          car.y,
          Math.cos(a) * 65,
          Math.sin(a) * 65,
          0.4,
          3.0,
          cols[k % cols.length],
          car.layer,
        );
      }
      break;
    }

    case 'mine': {
      hazards.push({
        id: nextHazardId++,
        kind: 'mine',
        ownerId: car.id,
        x: car.x - cosA * 15,
        y: car.y - sinA * 15,
        z: 0,
        vx: 0,
        vy: 0,
        angle: 0,
        layer: car.layer,
        radius: 12.5,
        maxRadius: 12.5,
        life: 24,
        maxLife: 24,
        armTimer: 0.55,
        targetCarId: -1,
      });
      break;
    }

    case 'emp_shock': {
      let zapped = 0;
      for (const other of cars) {
        if (other.id === car.id) continue;
        if (other.crashTimer > 0 || other.respawnTimer > 0) continue;
        if (tryAbsorbWithShield(other, particles, events, car.id, 'emp_shock')) continue;

        other.powerUps.empSlowTimer = 4.2;
        other.vx *= 0.62;
        other.vy *= 0.62;
        other.angularVel += (Math.random() < 0.5 ? 1 : -1) * 4.2;
        other.spinTimer = Math.max(other.spinTimer, 0.45);
        zapped++;
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2;
          particles.spawn(
            other.x,
            other.y,
            Math.cos(a) * 58,
            Math.sin(a) * 58,
            0.38,
            2.8,
            k % 2 === 0 ? '#fde047' : '#ffffff',
            other.layer,
          );
        }
        events.powerUpHit.push({
          carId: other.id,
          attackerId: car.id,
          kind: 'emp_shock',
          blocked: false,
          isHuman: other.isHuman && !other.isRemoteHuman,
        });
      }
      empHitCount = zapped;
      events.screenShake = Math.max(events.screenShake, 4.2);
      break;
    }

    case 'shockwave': {
      hazards.push({
        id: nextHazardId++,
        kind: 'shockwave',
        ownerId: car.id,
        x: car.x,
        y: car.y,
        z: car.z + 1.5,
        vx: 0,
        vy: 0,
        angle: 0,
        layer: car.layer,
        radius: 10,
        maxRadius: 72,
        life: 0.48,
        maxLife: 0.48,
        armTimer: 0,
        targetCarId: -1,
        hitCarIds: [],
      });
      events.screenShake = Math.max(events.screenShake, isLocalHuman ? 4.8 : 2.0);
      break;
    }

    case 'mega_boost': {
      car.turboEnergy = 100;
      car.turboCooldown = 0;
      car.powerUps.megaBoostTimer = 3.6;
      car.powerUps.empSlowTimer = 0;
      car.vx += cosA * 105;
      car.vy += sinA * 105;
      particles.emitTurboFlame(car.x - cosA * 8, car.y - sinA * 8, car.angle, car.vx, car.vy, car.layer);
      break;
    }

    case 'spring_jump': {
      car.z = Math.max(car.z, 2.5);
      car.vz = 158;
      car.vx += cosA * 48;
      car.vy += sinA * 48;
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        particles.spawn(
          car.x,
          car.y,
          Math.cos(a) * 44,
          Math.sin(a) * 44,
          0.35,
          2.6,
          k % 2 === 0 ? '#4ade80' : '#dcfce7',
          car.layer,
        );
      }
      events.rampLaunch.push({ carId: car.id, isHuman: isLocalHuman });
      break;
    }

    case 'shield': {
      car.powerUps.shieldTimer = 9.0;
      car.powerUps.empSlowTimer = 0;
      car.powerUps.frozenTimer = 0;
      break;
    }

    case 'ice_freeze': {
      const spd = Math.max(255, Math.hypot(car.vx, car.vy) + 110);
      hazards.push({
        id: nextHazardId++,
        kind: 'ice_wave',
        ownerId: car.id,
        x: car.x + cosA * 13,
        y: car.y + sinA * 13,
        z: car.z + 2.0,
        vx: cosA * spd,
        vy: sinA * spd,
        angle: car.angle,
        layer: car.layer,
        radius: 13.5,
        maxRadius: 13.5,
        life: 3.4,
        maxLife: 3.4,
        armTimer: 0.12,
        targetCarId: -1,
      });
      break;
    }

    case 'swap_warp': {
      const target = findRivalAhead(car, cars);
      targetCarId = target ? target.id : -1;
      car.powerUps.magnetTimer = 2.6;
      car.powerUps.magnetTargetId = target ? target.id : -1;
      car.vx += cosA * 72;
      car.vy += sinA * 72;
      break;
    }
  }

  events.powerUpUsed.push({
    carId: car.id,
    kind,
    isHuman: isLocalHuman,
    targetCarId,
    hitCount: empHitCount,
  });

  return kind;
}

/** Update dropped oil slicks, armed mines, homing rockets, cryo waves, magnet slingshots, and expanding shockwaves */
export function updatePowerUpHazards(
  hazards: WorldPowerUpHazard[],
  cars: CarState[],
  track: BakedTrack,
  particles: ParticleSystem,
  dt: number,
  events: PhysicsEvents,
): void {
  // Active Magnet Slingshot tether pull between cars
  for (const car of cars) {
    if (car.powerUps.magnetTimer > 0 && car.powerUps.magnetTargetId >= 0) {
      const target = cars.find((c) => c.id === car.powerUps.magnetTargetId);
      if (target && target.crashTimer <= 0 && target.respawnTimer <= 0) {
        const dx = target.x - car.x;
        const dy = target.y - car.y;
        const d = Math.hypot(dx, dy);
        if (d > 14 && d < 520) {
          const nx = dx / d;
          const ny = dy / d;
          car.vx += nx * 185 * dt;
          car.vy += ny * 185 * dt;
          // Gentle drag tug on target rival (unless shielded/starred!)
          if (target.powerUps.starTimer <= 0 && target.powerUps.shieldTimer <= 0) {
            target.vx *= Math.pow(0.992, dt * 60);
            target.vy *= Math.pow(0.992, dt * 60);
          }
          if (Math.random() < 0.7) {
            const frac = Math.random();
            particles.spawn(
              car.x + dx * frac,
              car.y + dy * frac,
              (Math.random() - 0.5) * 18,
              (Math.random() - 0.5) * 18,
              0.18,
              2.2,
              Math.random() < 0.5 ? '#c084fc' : '#ffffff',
              car.layer,
            );
          }
        }
      }
    }
  }

  const nodes = track.nodes;
  const n = nodes.length;

  for (let i = hazards.length - 1; i >= 0; i--) {
    const h = hazards[i];
    h.life -= dt;
    if (h.armTimer > 0) h.armTimer = Math.max(0, h.armTimer - dt);
    if (h.life <= 0) {
      hazards.splice(i, 1);
      continue;
    }

    // 1. Expanding Sonic Shockwave Ring (blasts nearby cars AND vaporizes rockets/mines/oil!)
    if (h.kind === 'shockwave') {
      const owner = cars[h.ownerId];
      if (owner) {
        h.x = owner.x;
        h.y = owner.y;
        h.z = owner.z + 1.5;
        h.layer = owner.layer;
      }
      const frac = 1 - h.life / h.maxLife;
      h.radius = 10 + (h.maxRadius - 10) * frac;

      // Vaporize rival projectiles/traps inside shockwave!
      for (let j = hazards.length - 1; j >= 0; j--) {
        if (j === i) continue;
        const otherH = hazards[j];
        if (otherH.kind === 'shockwave') continue;
        if (Math.hypot(otherH.x - h.x, otherH.y - h.y) <= h.radius) {
          particles.emitSparks(otherH.x, otherH.y, 0, -1, otherH.layer, 8);
          hazards.splice(j, 1);
          if (j < i) i--;
        }
      }

      // Blast nearby rivals outward!
      if (!h.hitCarIds) h.hitCarIds = [];
      for (const car of cars) {
        if (car.id === h.ownerId || car.crashTimer > 0 || car.respawnTimer > 0) continue;
        if (h.hitCarIds.includes(car.id)) continue;
        const dx = car.x - h.x;
        const dy = car.y - h.y;
        const d = Math.hypot(dx, dy);
        if (d > 0.1 && d <= h.radius && Math.abs(d - h.radius) < 16) {
          h.hitCarIds.push(car.id);
          if (tryAbsorbWithShield(car, particles, events, h.ownerId, 'shockwave')) continue;
          const nx = dx / d;
          const ny = dy / d;
          car.vx += nx * 135;
          car.vy += ny * 135;
          car.vz = Math.max(car.vz, 55);
          car.angularVel += (Math.random() < 0.5 ? 1 : -1) * 7.5;
          car.spinTimer = Math.max(car.spinTimer, 0.7);
          particles.emitCollisionBurst(car.x, car.y, nx, ny, car.layer, 12);
          events.powerUpHit.push({
            carId: car.id,
            attackerId: h.ownerId,
            kind: 'shockwave',
            blocked: false,
            isHuman: car.isHuman && !car.isRemoteHuman,
          });
        }
      }
      continue;
    }

    // 2. Homing Red Rocket movement & tracking!
    if (h.kind === 'rocket') {
      let target = h.targetCarId >= 0 ? cars.find((c) => c.id === h.targetCarId) : undefined;
      if (!target || target.crashTimer > 0 || target.respawnTimer > 0) {
        // Re-lock onto nearest rival!
        let bestD = Infinity;
        for (const c of cars) {
          if (c.id === h.ownerId || c.crashTimer > 0 || c.respawnTimer > 0) continue;
          const d = Math.hypot(c.x - h.x, c.y - h.y);
          if (d < bestD) {
            bestD = d;
            target = c;
          }
        }
        h.targetCarId = target ? target.id : -1;
      }

      const spd = 295;
      if (target) {
        const dx = target.x - h.x;
        const dy = target.y - h.y;
        const desiredAngle = Math.atan2(dy, dx);
        let diff = desiredAngle - h.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        h.angle += Math.max(-5.8 * dt, Math.min(5.8 * dt, diff));
        h.layer = target.layer;
        h.z += (target.z + 2.2 - h.z) * Math.min(1, 7 * dt);
      } else if (n > 0) {
        // Follow track spline if no target found
        let bestIdx = 0;
        let bestD = Infinity;
        for (let k = 0; k < n; k += 4) {
          const d = Math.hypot(nodes[k].x - h.x, nodes[k].y - h.y);
          if (d < bestD) {
            bestD = d;
            bestIdx = k;
          }
        }
        const ahead = nodes[(bestIdx + 10) % n];
        const desiredAngle = Math.atan2(ahead.y - h.y, ahead.x - h.x);
        let diff = desiredAngle - h.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        h.angle += Math.max(-4.5 * dt, Math.min(4.5 * dt, diff));
      }

      h.vx = Math.cos(h.angle) * spd;
      h.vy = Math.sin(h.angle) * spd;
      h.x += h.vx * dt;
      h.y += h.vy * dt;

      if (Math.random() < 0.85) {
        particles.spawn(
          h.x - Math.cos(h.angle) * 5,
          h.y - Math.sin(h.angle) * 5,
          -h.vx * 0.1 + (Math.random() - 0.5) * 18,
          -h.vy * 0.1 + (Math.random() - 0.5) * 18,
          0.22,
          2.6,
          Math.random() < 0.5 ? '#ff5722' : '#fde047',
          h.layer,
        );
      }
    }

    // 3. Cryo Ice Wave forward projectile
    if (h.kind === 'ice_wave') {
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      if (Math.random() < 0.85) {
        particles.spawn(
          h.x + (Math.random() - 0.5) * 8,
          h.y + (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          0.28,
          2.5,
          Math.random() < 0.5 ? '#93c5fd' : '#ffffff',
          h.layer,
        );
      }
    }

    // 4. Car impact checks for Oil, Mine, Rocket, Ice Wave!
    for (const car of cars) {
      if (car.eliminated || car.crashTimer > 0 || car.respawnTimer > 0) continue;
      if (car.id === h.ownerId && h.armTimer > 0) continue;
      if (car.layer !== h.layer) continue;

      // Ground hazards (oil & mine) are cleanly flown right OVER if car is jumping or Anti-Gravity hovering!
      if ((h.kind === 'oil' || h.kind === 'mine') && car.z > 4.2) continue;
      if (h.kind === 'rocket' && Math.abs(car.z - h.z) > 16) continue;

      const d = Math.hypot(car.x - h.x, car.y - h.y);
      if (d > h.radius + 5.5) continue;

      const isLocalHuman = car.isHuman && !car.isRemoteHuman;

      if (h.kind === 'oil') {
        if (car.spinTimer > 0.25) continue;
        if (tryAbsorbWithShield(car, particles, events, h.ownerId, 'oil_drop')) {
          hazards.splice(i, 1);
          break;
        }
        car.spinTimer = 1.05;
        car.angularVel = (Math.random() < 0.5 ? 1 : -1) * 11.5;
        car.vx *= 0.82;
        car.vy *= 0.82;
        events.oilSpin.push({ carId: car.id, isHuman: isLocalHuman });
        events.powerUpHit.push({
          carId: car.id,
          attackerId: h.ownerId,
          kind: 'oil_drop',
          blocked: false,
          isHuman: isLocalHuman,
        });
        hazards.splice(i, 1);
        break;
      }

      if (h.kind === 'mine' || h.kind === 'rocket') {
        particles.emitExplosion(h.x, h.y, h.layer);
        const hitKind: PowerUpKind = h.kind === 'mine' ? 'mine' : 'rocket';
        if (!tryAbsorbWithShield(car, particles, events, h.ownerId, hitKind)) {
          car.vx *= 0.35;
          car.vy *= 0.35;
          car.vz = 105;
          car.z = Math.max(car.z, 2.0);
          car.rollTimer = 0.85;
          car.rollVel = (Math.random() < 0.5 ? 1 : -1) * 10.5;
          car.spinTimer = 0.9;
          car.angularVel = (Math.random() < 0.5 ? 1 : -1) * 9.0;
          car.damage.health = Math.max(15, car.damage.health - 22);
          car.smokeTimer = Math.max(car.smokeTimer, 2.5);
          if (isLocalHuman) {
            events.screenShake = Math.max(events.screenShake, 7.5);
          }
          events.powerUpHit.push({
            carId: car.id,
            attackerId: h.ownerId,
            kind: hitKind,
            blocked: false,
            isHuman: isLocalHuman,
          });
        }
        hazards.splice(i, 1);
        break;
      }

      if (h.kind === 'ice_wave') {
        if (!tryAbsorbWithShield(car, particles, events, h.ownerId, 'ice_freeze')) {
          car.powerUps.frozenTimer = 4.5;
          car.angularVel += (Math.random() < 0.5 ? 1 : -1) * 5.2;
          for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            particles.spawn(car.x, car.y, Math.cos(a) * 45, Math.sin(a) * 45, 0.35, 2.8, '#bfdbfe', car.layer);
          }
          events.powerUpHit.push({
            carId: car.id,
            attackerId: h.ownerId,
            kind: 'ice_freeze',
            blocked: false,
            isHuman: isLocalHuman,
          });
        }
        hazards.splice(i, 1);
        break;
      }
    }
  }
}
