import { BakedTrack, CarState, InputState, SurfaceType, TornadoHazard, WrenchPickup } from '../types';
import { PhysicsEvents, sampleTrackSurface } from './physics';

function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Smart, competitive rally AI:
 * - Predictive corner-speed planning scanning 36 nodes ahead (adapts to tarmac/gravel/wet/mud/snow!)
 * - Proper outside -> apex -> outside racing line + active guardrail margin awareness
 * - Early 75-unit overtaking lane selection + oil/tornado avoidance
 * - Dynamic pack-lock rubber-banding so all 3 rivals stay fast, clever, and right in the fight
 */
export function computeAIInput(
  car: CarState,
  allCars: CarState[],
  track: BakedTrack,
  wrenches: WrenchPickup[],
  dt: number,
  _events?: PhysicsEvents,
  speedScale = 1.0,
  tornado?: TornadoHazard,
): InputState {
  const nodes = track.nodes;
  const n = nodes.length;
  const speed = Math.hypot(car.vx, car.vy);
  const curNode = nodes[car.lastNodeIdx];

  // Periodically vary preferred lane slightly so rivals feel organic
  car.aiOffsetTimer -= dt;
  if (car.aiOffsetTimer <= 0) {
    car.aiOffsetTimer = 1.3 + Math.random() * 1.4;
    car.aiTargetOffset = (Math.random() - 0.5) * 0.6;
  }

  // Stuck-against-wall quick recovery
  if (speed < 14 && car.crashTimer <= 0 && car.respawnTimer <= 0 && car.spinTimer <= 0 && car.rollTimer <= 0) {
    car.aiStuckTimer += dt;
  } else {
    car.aiStuckTimer = Math.max(0, car.aiStuckTimer - dt * 3.0);
  }

  if (car.aiStuckTimer > 0.45) {
    const nextNode = nodes[(car.lastNodeIdx + 8) % n];
    const desired = Math.atan2(nextNode.y - car.y, nextNode.x - car.x);
    const diff = wrapAngle(desired - car.angle);
    if (car.aiStuckTimer > 1.05) {
      car.aiStuckTimer = 0;
    }
    if (Math.abs(diff) < 1.0 && speed > 4) {
      return {
        left: diff < -0.06,
        right: diff > 0.06,
        up: true,
        down: false,
        handbrake: false,
        boost: false,
        powerUp: false,
      };
    }
    return {
      left: diff > 0,
      right: diff < 0,
      up: false,
      down: true,
      handbrake: false,
      boost: false,
      powerUp: false,
    };
  }

  // 1. Predictive scan 4..24 nodes ahead for sharp upcoming hairpins (stays flat-out down straights & brakes late!)
  let nearCurv = 0;
  let farCurv = 0;
  let signedUpcomingCurv = 0;
  let upcomingSlippery = false;

  for (let s = 4; s <= 18; s++) {
    const nd = nodes[(car.lastNodeIdx + s) % n];
    if (Math.abs(nd.curvature) > Math.abs(nearCurv)) nearCurv = nd.curvature;
  }
  for (let s = 16; s <= 34; s++) {
    const nd = nodes[(car.lastNodeIdx + s) % n];
    if (Math.abs(nd.curvature) > Math.abs(farCurv)) {
      farCurv = nd.curvature;
      signedUpcomingCurv = nd.curvature;
    }
    if (nd.surface === SurfaceType.Snow || nd.surface === SurfaceType.WetTarmac) {
      upcomingSlippery = true;
    }
  }

  // 2. Dynamic Pack-Lock Adaptation around human player
  let humanProgress = -99;
  for (const other of allCars) {
    if (other.isHuman && other.totalProgress > humanProgress) {
      humanProgress = other.totalProgress;
    }
  }

  const rivalBias = [0.015, 0.012, -0.008, -0.025][car.id % 4] ?? 0;
  let paceFactor = car.aiSkill;
  let aheadOfHuman = false;
  let huntingHuman = false;

  if (humanProgress > -50) {
    const gap = car.totalProgress - (humanProgress + rivalBias);
    if (gap > 0.035) {
      aheadOfHuman = true;
      const ease = Math.min(0.16, (gap - 0.035) * 0.65);
      paceFactor = Math.max(0.86, car.aiSkill * (1 - ease));
    } else if (gap < -0.012) {
      huntingHuman = true;
      const deficit = -gap - 0.012;
      const boost = Math.min(0.62, 0.12 + deficit * 2.8);
      paceFactor = Math.min(1.62, Math.max(car.aiSkill, 1.04) + boost);
    } else {
      paceFactor = Math.max(car.aiSkill, 1.05);
    }
  }
  car.aiPaceMult += (paceFactor - car.aiPaceMult) * Math.min(1, 7 * dt);

  // Subtle occasional human-like mistakes (only when comfortably ahead, never reckless wall-smashes)
  if (car.aiMistakeTimer > 0) {
    car.aiMistakeTimer -= dt;
    if (car.aiMistakeTimer <= 0) car.aiMistakeKind = 'none';
  } else if (speed > 95 && aheadOfHuman && !huntingHuman) {
    const mistakeRate = 0.045 * (Math.abs(nearCurv) > 0.35 ? 1.5 : 0.4);
    if (Math.random() < mistakeRate * dt) {
      car.aiMistakeKind = Math.random() < 0.7 ? 'wide' : 'lift';
      car.aiMistakeTimer = 0.45 + Math.random() * 0.3;
      car.aiMistakeDir = nearCurv >= 0 ? -1 : 1;
    }
  }

  // 3. Clean Center-Biased Rally Racing Line (stays well clear of guardrails so AIs don't shred their cars!)
  let lateralFrac = car.aiTargetOffset * 0.22;
  if (Math.abs(nearCurv) > 0.24) {
    // Clean inside-mid apex with generous guardrail cushion
    lateralFrac = nearCurv > 0 ? 0.26 : -0.26;
  } else if (Math.abs(farCurv) > 0.28) {
    // Gentle outside setup before entering an upcoming corner
    lateralFrac = signedUpcomingCurv > 0 ? -0.2 : 0.2;
  }

  if (car.aiMistakeKind === 'wide') {
    lateralFrac = car.aiMistakeDir * 0.34;
  }

  // 4. Smart Early Overtaking (look 75 units ahead & pick the wider open side without scraping walls!)
  const cosA = Math.cos(car.angle);
  const sinA = Math.sin(car.angle);
  for (const other of allCars) {
    if (other.id === car.id || other.layer !== car.layer || other.crashTimer > 0 || other.respawnTimer > 0) continue;
    const dx = other.x - car.x;
    const dy = other.y - car.y;
    const d = Math.hypot(dx, dy);
    if (d < 78 && d > 2) {
      const fwd = dx * cosA + dy * sinA;
      const sideRel = dx * -sinA + dy * cosA;
      if (fwd > 8 && Math.abs(sideRel) < 16) {
        // Check which side of the track around the car ahead has more open room
        const otherLat =
          ((other.x - curNode.x) * curNode.nx + (other.y - curNode.y) * curNode.ny) / Math.max(1, curNode.halfWidth);
        const passSide = otherLat > 0.05 ? -0.34 : 0.34;
        lateralFrac = passSide;
        break;
      }
    }
  }

  // 5. Curvature-Adaptive Lookahead (tightens in bends so AIs never cut corner chords into inner guardrails!)
  const bendSeverity = Math.min(1, Math.max(Math.abs(nearCurv), Math.abs(farCurv) * 0.7) / 0.55);
  const baseLook = Math.max(8, Math.min(24, Math.round(8 + speed / 12)));
  let lookSteps = Math.max(7, Math.round(baseLook * (1 - bendSeverity * 0.52)));

  // 6. Predictive Wall-Margin Cushion (checks BOTH current lateral offset AND velocity toward the barrier!)
  const curOffsetFrac =
    ((car.x - curNode.x) * curNode.nx + (car.y - curNode.y) * curNode.ny) / Math.max(1, curNode.halfWidth);
  const latVelAcrossRoad = car.vx * curNode.nx + car.vy * curNode.ny;
  const predictedOffsetFrac = curOffsetFrac + (latVelAcrossRoad * 0.3) / Math.max(1, curNode.halfWidth);

  if (Math.abs(predictedOffsetFrac) > 0.42 || Math.abs(curOffsetFrac) > 0.44) {
    // Pull decisively back toward road center BEFORE reaching the guardrail!
    const pullDir = predictedOffsetFrac >= 0 ? -1 : 1;
    lateralFrac = pullDir * 0.24;
    lookSteps = Math.min(lookSteps, 8);
  }

  const targetNode = nodes[(car.lastNodeIdx + lookSteps) % n];

  if (tornado && tornado.active && car.layer === 0) {
    const tDist = Math.hypot(tornado.x - car.x, tornado.y - car.y);
    if (tDist < 72) {
      const tLat = (tornado.x - targetNode.x) * targetNode.nx + (tornado.y - targetNode.y) * targetNode.ny;
      lateralFrac = tLat >= 0 ? -0.38 : 0.38;
    }
  }

  // Opportunistic wrench pickup on clean line (only if not dangerously near wall!)
  if (car.aiMistakeKind === 'none' && Math.abs(curOffsetFrac) < 0.42) {
    for (const w of wrenches) {
      if (!w.active || w.layer !== car.layer) continue;
      const d = Math.hypot(w.x - targetNode.x, w.y - targetNode.y);
      if (d < targetNode.halfWidth * 0.55) {
        const side = (w.x - targetNode.x) * targetNode.nx + (w.y - targetNode.y) * targetNode.ny;
        lateralFrac = Math.max(-0.34, Math.min(0.34, side / targetNode.halfWidth));
        break;
      }
    }
  }

  // Dodge oil slicks ahead
  const testX = targetNode.x + targetNode.nx * lateralFrac * targetNode.halfWidth;
  const testY = targetNode.y + targetNode.ny * lateralFrac * targetNode.halfWidth;
  const peek = sampleTrackSurface(track, testX, testY, targetNode.bridge ? 1 : 0);
  if (peek.surface === SurfaceType.Oil) {
    lateralFrac = lateralFrac >= 0 ? -0.36 : 0.36;
  }

  lateralFrac = Math.max(-0.38, Math.min(0.38, lateralFrac));
  const aimX = targetNode.x + targetNode.nx * lateralFrac * targetNode.halfWidth;
  const aimY = targetNode.y + targetNode.ny * lateralFrac * targetNode.halfWidth;

  // Lead-compensate steering slightly for current velocity drift vector (eliminates ping-pong wobble!)
  const velAng = speed > 28 ? Math.atan2(car.vy, car.vx) : car.angle;
  const effectiveHeading = wrapAngle(car.angle + wrapAngle(velAng - car.angle) * 0.42);
  const desiredAngle = Math.atan2(aimY - car.y, aimX - car.x);
  const angleErr = wrapAngle(desiredAngle - effectiveHeading);

  // 7. Aggressive Pro-Rally Cornering Speed (blistering straights, physical hairpin braking curve!)
  const maxCurv = Math.max(Math.abs(nearCurv), Math.abs(farCurv) * 0.8);
  const surfaceFactor = upcomingSlippery ? 0.9 : 1.0;
  const cornerScale = Math.min(1.04, speedScale);
  const safeCornerSpeed =
    maxCurv > 0.3
      ? (215 / (1 + (maxCurv - 0.26) * 1.45)) * surfaceFactor * (huntingHuman ? 1.12 : 1.0) * cornerScale
      : 999;

  const targetCruiseSpeed = Math.min(
    safeCornerSpeed,
    (188 + car.upgrades.topSpeed * 9.0) * car.effectiveMaxSpeed * car.aiPaceMult * speedScale,
  );

  const shouldBrake =
    car.aiMistakeKind === 'lift' ||
    (speed > safeCornerSpeed * 1.12 && maxCurv > 0.42) ||
    Math.abs(angleErr) > 1.25;

  const shouldHandbrake =
    Math.abs(nearCurv) > 0.56 &&
    Math.abs(angleErr) > 0.55 &&
    speed > 92 * speedScale &&
    car.currentSurface !== SurfaceType.Snow;

  const wantsGas =
    !shouldBrake &&
    (Math.abs(angleErr) < 1.05 || speed < 52 * speedScale) &&
    speed < targetCruiseSpeed;

  // Smart straightaway Turbo Boost (only when pointed straight down an open stretch!)
  const wantsBoost =
    wantsGas &&
    !aheadOfHuman &&
    maxCurv < 0.2 &&
    Math.abs(angleErr) < 0.22 &&
    speed > 75 * speedScale &&
    (car.boosting ? car.turboEnergy > 5 : car.turboEnergy >= (huntingHuman ? 50 : 62));

  // Tighter deadzone prevents jerky binary zig-zagging on straights!
  return {
    left: angleErr < -0.065,
    right: angleErr > 0.065,
    up: wantsGas,
    down: shouldBrake && speed > 58,
    handbrake: shouldHandbrake,
    boost: wantsBoost,
    powerUp: false,
  };
}
