import { arenaSignedDist } from '../tracks/trackBaker';
import {
  BakedTrack,
  CarState,
  CtfFlagState,
  InputState,
  PartyModeState,
  PowerUpBox,
  SurfaceType,
  TornadoHazard,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  WrenchPickup,
} from '../types';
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

  const rivalBias = [0.015, 0.01, -0.012, -0.03][car.id % 4] ?? 0;
  let paceFactor = car.aiSkill;
  let aheadOfHuman = false;
  let huntingHuman = false;

  if (humanProgress > -50) {
    const gap = car.totalProgress - (humanProgress + rivalBias);
    // Ease catch-up on the final run to the checkered flag so clean driving is genuinely rewarded!
    const lateFinalLap = humanProgress > 3.55;
    if (gap > 0.05) {
      aheadOfHuman = true;
      const ease = Math.min(0.12, (gap - 0.05) * 0.45);
      paceFactor = Math.max(0.88, car.aiSkill * (1 - ease));
    } else if (gap < -0.025 && !lateFinalLap) {
      huntingHuman = true;
      const deficit = -gap - 0.025;
      // Fair, competitive catch-up capped at +18% (no artificial rocket-ship rubber-banding!)
      const boost = Math.min(0.18, 0.04 + deficit * 0.85);
      paceFactor = Math.min(1.18, Math.max(car.aiSkill, 1.0) + boost);
    } else {
      paceFactor = Math.max(car.aiSkill, 1.01);
    }
  }
  car.aiPaceMult += (paceFactor - car.aiPaceMult) * Math.min(1, 5.5 * dt);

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

/**
 * Smart Open-Arena Capture-the-Flag Chase AI:
 * - Races directly toward the active Flag beacon with smooth U-turn drifts when a new flag spawns behind it
 * - Navigates cleanly around boulders, pillars, shipping containers, bumpers, oil slicks & tornados
 * - Opportunistically grabs nearby Mystery Power-Up Boxes and repair Wrenches on the way
 * - Adapts pace gently to human player flag score so every CTF match stays fierce!
 */
export function computeCtfAIInput(
  car: CarState,
  allCars: CarState[],
  track: BakedTrack,
  flag: CtfFlagState,
  wrenches: WrenchPickup[],
  powerUpBoxes: PowerUpBox[],
  dt: number,
  speedScale = 1.0,
  tornado?: TornadoHazard,
): InputState {
  const speed = Math.hypot(car.vx, car.vy);

  // Stuck recovery against boulders, containers, or arena walls
  if (speed < 14 && car.crashTimer <= 0 && car.respawnTimer <= 0 && car.spinTimer <= 0 && car.rollTimer <= 0) {
    car.aiStuckTimer += dt;
  } else {
    car.aiStuckTimer = Math.max(0, car.aiStuckTimer - dt * 3.2);
  }

  if (car.aiStuckTimer > 0.42) {
    const desired = Math.atan2(flag.y - car.y, flag.x - car.x);
    const diff = wrapAngle(desired - car.angle);
    if (car.aiStuckTimer > 1.05) {
      car.aiStuckTimer = 0;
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

  // Dynamic pace scaling relative to best human flag score
  let humanScore = -1;
  for (const other of allCars) {
    if (other.isHuman && other.flagScore > humanScore) {
      humanScore = other.flagScore;
    }
  }
  let paceFactor = car.aiSkill;
  if (humanScore >= 0) {
    const scoreDiff = car.flagScore - humanScore;
    if (scoreDiff >= 2) {
      paceFactor = Math.max(0.84, car.aiSkill * 0.9);
    } else if (scoreDiff <= -1) {
      paceFactor = Math.min(1.24, Math.max(car.aiSkill, 1.04) + (-scoreDiff) * 0.06);
    } else {
      paceFactor = Math.max(car.aiSkill, 1.0);
    }
  }
  car.aiPaceMult += (paceFactor - car.aiPaceMult) * Math.min(1, 6 * dt);

  // 1. Choose primary target: Active Flag (or slight opportunistic detour for close Mystery Box / Wrench!)
  let targetX = flag.x;
  let targetY = flag.y;
  const distToFlag = Math.hypot(flag.x - car.x, flag.y - car.y);

  if (distToFlag > 140) {
    const toFlagX = (flag.x - car.x) / Math.max(1, distToFlag);
    const toFlagY = (flag.y - car.y) / Math.max(1, distToFlag);

    if (!car.powerUps.held) {
      let bestBoxD = 115;
      for (const b of powerUpBoxes) {
        if (!b.active) continue;
        const bx = b.x - car.x;
        const by = b.y - car.y;
        const bd = Math.hypot(bx, by);
        if (bd < bestBoxD && bd > 12) {
          const align = (bx * toFlagX + by * toFlagY) / bd;
          if (align > 0.38) {
            bestBoxD = bd;
            targetX = b.x;
            targetY = b.y;
          }
        }
      }
    }

    if (car.damage.health < 65) {
      let bestWD = 125;
      for (const w of wrenches) {
        if (!w.active) continue;
        const wx = w.x - car.x;
        const wy = w.y - car.y;
        const wd = Math.hypot(wx, wy);
        if (wd < bestWD && wd > 10) {
          const align = (wx * toFlagX + wy * toFlagY) / wd;
          if (align > 0.25) {
            bestWD = wd;
            targetX = w.x;
            targetY = w.y;
          }
        }
      }
    }
  }

  // 2. Desired steering vector toward target
  const dxT = targetX - car.x;
  const dyT = targetY - car.y;
  const dT = Math.hypot(dxT, dyT) || 1;
  let steerX = dxT / dT;
  let steerY = dyT / dT;

  // 3. Analytical Obstacle Avoidance (boulders, pillars, containers/walls, bumpers!)
  const obstacles = track.arenaObstacles ?? [];
  const lookAhead = Math.min(dT, 54 + speed * 0.48);
  const sidePref = (car.id % 2 === 0 ? 1 : -1);

  let obstacleAheadTight = false;
  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const ox = obs.x - car.x;
    const oy = obs.y - car.y;
    const dist = Math.hypot(ox, oy);
    const clearRad = obs.radius + 24;
    if (dist > lookAhead + clearRad || dist < 1) continue;

    // Project obstacle center onto our desired travel ray
    const proj = ox * steerX + oy * steerY;
    if (proj < -12 || proj > lookAhead + obs.radius) continue;

    // Perpendicular signed distance from our ray to obstacle center
    const perp = ox * -steerY + oy * steerX;
    if (Math.abs(perp) < clearRad) {
      // Pick the clearer side around the obstacle (using perp sign, falling back to car's side preference)
      const dodgeSign = Math.abs(perp) > 4 ? (perp > 0 ? -1 : 1) : sidePref;
      const urgency = Math.max(0.25, 1 - Math.max(0, dist - obs.radius) / Math.max(30, lookAhead));
      const weight = urgency * (obs.kind === 'barrier' ? 2.4 : 1.9);
      // Tangential steer perpendicular to ray + slight push away from obstacle center
      steerX += -steerY * dodgeSign * weight - (ox / dist) * urgency * 0.65;
      steerY += steerX * dodgeSign * weight - (oy / dist) * urgency * 0.65;
      if (dist < obs.radius + 36) {
        obstacleAheadTight = true;
      }
    }
  }

  // 4. Outer stadium wall cushion so AI doesn't scrape the arena fence
  if (track.arenaBounds) {
    const ab = track.arenaBounds;
    const { sd, nx, ny } = arenaSignedDist(car.x, car.y, ab.minX, ab.maxX, ab.minY, ab.maxY, ab.cornerRadius);
    if (sd > -36) {
      const wallPush = Math.min(2.0, (sd + 36) / 18);
      steerX += nx * wallPush;
      steerY += ny * wallPush;
    }
  }

  // 5. Dodge roaming sand tornado & oil slicks
  if (tornado && tornado.active) {
    const tx = tornado.x - car.x;
    const ty = tornado.y - car.y;
    const td = Math.hypot(tx, ty);
    if (td < 95 && td > 1) {
      steerX -= (tx / td) * 1.8;
      steerY -= (ty / td) * 1.8;
    }
  }

  const peekDist = Math.min(dT, 34);
  const sLen = Math.hypot(steerX, steerY) || 1;
  steerX /= sLen;
  steerY /= sLen;
  const peek = sampleTrackSurface(track, car.x + steerX * peekDist, car.y + steerY * peekDist, 0);
  if (peek.surface === SurfaceType.Oil) {
    const tmpX = steerX;
    steerX = steerX - steerY * sidePref * 0.7;
    steerY = steerY + tmpX * sidePref * 0.7;
  }

  // 6. Convert desired steer vector into smooth arcade driving controls
  const desiredAngle = Math.atan2(steerY, steerX);
  const velAng = speed > 28 ? Math.atan2(car.vy, car.vx) : car.angle;
  const effectiveHeading = wrapAngle(car.angle + wrapAngle(velAng - car.angle) * 0.35);
  const angleErr = wrapAngle(desiredAngle - effectiveHeading);

  const absErr = Math.abs(angleErr);
  const shouldHandbrake = absErr > 0.92 && speed > 72 * speedScale && car.currentSurface !== SurfaceType.Snow;
  const shouldBrake = (absErr > 1.38 && speed > 62) || (obstacleAheadTight && absErr > 0.7 && speed > 118);
  const wantsGas = !shouldBrake && (absErr < 1.25 || speed < 48);

  // Boost aggressively on open straight dashes toward the flag!
  const rivalCloseToFlag = allCars.some(
    (other) => other.id !== car.id && Math.hypot(other.x - flag.x, other.y - flag.y) < 160,
  );
  const wantsBoost =
    wantsGas &&
    !obstacleAheadTight &&
    absErr < 0.28 &&
    distToFlag > 90 &&
    speed > 55 * speedScale &&
    (car.boosting ? car.turboEnergy > 5 : car.turboEnergy >= (rivalCloseToFlag ? 50 : 65));

  return {
    left: angleErr < -0.07,
    right: angleErr > 0.07,
    up: wantsGas,
    down: shouldBrake,
    handbrake: shouldHandbrake,
    boost: wantsBoost,
    powerUp: false,
  };
}

/** Shared obstacle-avoiding open-arena driver helper for Bomb Tag, Derby, KOTH, Infection & Rally Soccer! */
function driveArenaToward(
  car: CarState,
  targetX: number,
  targetY: number,
  track: BakedTrack,
  dt: number,
  speedScale: number,
  urgentBoost: boolean,
  tornado?: TornadoHazard,
): InputState {
  const speed = Math.hypot(car.vx, car.vy);

  if (speed < 14 && car.crashTimer <= 0 && car.respawnTimer <= 0 && car.spinTimer <= 0 && car.rollTimer <= 0) {
    car.aiStuckTimer += dt;
  } else {
    car.aiStuckTimer = Math.max(0, car.aiStuckTimer - dt * 3.2);
  }
  if (car.aiStuckTimer > 0.42) {
    const desired = Math.atan2(targetY - car.y, targetX - car.x);
    const diff = wrapAngle(desired - car.angle);
    if (car.aiStuckTimer > 1.0) car.aiStuckTimer = 0;
    return { left: diff > 0, right: diff < 0, up: false, down: true, handbrake: false, boost: false, powerUp: false };
  }

  const dxT = targetX - car.x;
  const dyT = targetY - car.y;
  const dT = Math.hypot(dxT, dyT) || 1;
  let steerX = dxT / dT;
  let steerY = dyT / dT;

  const obstacles = track.arenaObstacles ?? [];
  const lookAhead = Math.min(dT, 54 + speed * 0.48);
  const sidePref = car.id % 2 === 0 ? 1 : -1;
  let tightObs = false;

  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const ox = obs.x - car.x;
    const oy = obs.y - car.y;
    const dist = Math.hypot(ox, oy);
    const clearRad = obs.radius + 24;
    if (dist > lookAhead + clearRad || dist < 1) continue;
    const proj = ox * steerX + oy * steerY;
    if (proj < -12 || proj > lookAhead + obs.radius) continue;
    const perp = ox * -steerY + oy * steerX;
    if (Math.abs(perp) < clearRad) {
      const dodgeSign = Math.abs(perp) > 4 ? (perp > 0 ? -1 : 1) : sidePref;
      const urgency = Math.max(0.25, 1 - Math.max(0, dist - obs.radius) / Math.max(30, lookAhead));
      const weight = urgency * (obs.kind === 'barrier' ? 2.4 : 1.9);
      steerX += -steerY * dodgeSign * weight - (ox / dist) * urgency * 0.6;
      steerY += steerX * dodgeSign * weight - (oy / dist) * urgency * 0.6;
      if (dist < obs.radius + 34) tightObs = true;
    }
  }

  if (track.arenaBounds) {
    const ab = track.arenaBounds;
    const { sd, nx, ny } = arenaSignedDist(car.x, car.y, ab.minX, ab.maxX, ab.minY, ab.maxY, ab.cornerRadius);
    if (sd > -36) {
      const wallPush = Math.min(2.2, (sd + 36) / 16);
      steerX += nx * wallPush;
      steerY += ny * wallPush;
    }
  }

  if (tornado && tornado.active) {
    const tx = tornado.x - car.x;
    const ty = tornado.y - car.y;
    const td = Math.hypot(tx, ty);
    if (td < 95 && td > 1) {
      steerX -= (tx / td) * 1.8;
      steerY -= (ty / td) * 1.8;
    }
  }

  const sLen = Math.hypot(steerX, steerY) || 1;
  steerX /= sLen;
  steerY /= sLen;

  const desiredAngle = Math.atan2(steerY, steerX);
  const velAng = speed > 28 ? Math.atan2(car.vy, car.vx) : car.angle;
  const effectiveHeading = wrapAngle(car.angle + wrapAngle(velAng - car.angle) * 0.35);
  const angleErr = wrapAngle(desiredAngle - effectiveHeading);
  const absErr = Math.abs(angleErr);

  const shouldHandbrake = absErr > 0.92 && speed > 72 * speedScale && car.currentSurface !== SurfaceType.Snow;
  const shouldBrake = (absErr > 1.38 && speed > 62) || (tightObs && absErr > 0.72 && speed > 118);
  const wantsGas = !shouldBrake && (absErr < 1.25 || speed < 48);
  const wantsBoost =
    wantsGas &&
    !tightObs &&
    absErr < 0.3 &&
    speed > 45 * speedScale &&
    (car.boosting ? car.turboEnergy > 5 : car.turboEnergy >= (urgentBoost ? 50 : 72));

  return {
    left: angleErr < -0.07,
    right: angleErr > 0.07,
    up: wantsGas,
    down: shouldBrake,
    handbrake: shouldHandbrake,
    boost: wantsBoost,
    powerUp: false,
  };
}

/**
 * Tailored competitive AI brain for ALL 8 Party & Arcade Modes!
 */
export function computePartyAIInput(
  car: CarState,
  allCars: CarState[],
  track: BakedTrack,
  state: PartyModeState,
  wrenches: WrenchPickup[],
  powerUpBoxes: PowerUpBox[],
  dt: number,
  speedScale = 1.0,
  tornado?: TornadoHazard,
): InputState {
  if (car.eliminated) {
    return { left: false, right: false, up: false, down: false, handbrake: false, boost: false, powerUp: false };
  }

  const cx = WORLD_WIDTH * 0.5;
  const cy = WORLD_HEIGHT * 0.5;

  // Circuit-based modes: Knockout, Drift King, Drone Hunt
  if (state.kind === 'knockout' || state.kind === 'drift_king' || state.kind === 'drone_hunt') {
    const base = computeAIInput(car, allCars, track, wrenches, dt, undefined, speedScale, tornado);
    if (state.kind === 'drift_king') {
      // Throw stylish sideways handbrake flicks into medium/sharp bends to rack up Drift King combos!
      const curNode = track.nodes[car.lastNodeIdx];
      if (curNode && Math.abs(curNode.curvature) > 0.28 && Math.hypot(car.vx, car.vy) > 72) {
        base.handbrake = true;
      }
    }
    if (state.kind === 'knockout' && state.knockoutTimer < 9 && car.turboEnergy >= 50) {
      const alive = allCars.filter((c) => !c.eliminated);
      const minProg = Math.min(...alive.map((c) => c.totalProgress));
      if (car.totalProgress <= minProg + 0.05) {
        base.boost = true;
      }
    }
    return base;
  }

  // 1. BOMB TAG: Carrier hunts nearest survivor; survivors evade the bomb!
  if (state.kind === 'bomb_tag') {
    const carrier = allCars[state.bombCarrierId];
    if (car.id === state.bombCarrierId) {
      let nearest: CarState | null = null;
      let bestD = Infinity;
      for (const o of allCars) {
        if (o.id === car.id || o.eliminated || o.crashTimer > 0) continue;
        const d = Math.hypot(o.x - car.x, o.y - car.y);
        if (d < bestD) {
          bestD = d;
          nearest = o;
        }
      }
      const tx = nearest ? nearest.x + nearest.vx * 0.22 : cx;
      const ty = nearest ? nearest.y + nearest.vy * 0.22 : cy;
      return driveArenaToward(car, tx, ty, track, dt, speedScale, true, tornado);
    } else if (carrier && !carrier.eliminated) {
      // Flee to the opposite arena quadrant from the bomb carrier!
      const awayX = car.x - carrier.x;
      const awayY = car.y - carrier.y;
      const len = Math.hypot(awayX, awayY) || 1;
      const fleeX = Math.max(150, Math.min(WORLD_WIDTH - 150, car.x + (awayX / len) * 260 + (cx - car.x) * 0.28));
      const fleeY = Math.max(130, Math.min(WORLD_HEIGHT - 130, car.y + (awayY / len) * 260 + (cy - car.y) * 0.28));
      return driveArenaToward(car, fleeX, fleeY, track, dt, speedScale, len < 160, tornado);
    }
  }

  // 2. DEMOLITION DERBY: Stay inside shrinking ring, grab wrenches when low HP, ram rivals!
  if (state.kind === 'derby') {
    const distC = Math.hypot(car.x - cx, car.y - cy);
    if (distC > state.derbyRingRadius * 0.82) {
      return driveArenaToward(car, cx, cy, track, dt, speedScale, true, tornado);
    }
    if (car.damage.health < 55) {
      for (const w of wrenches) {
        if (w.active && Math.hypot(w.x - cx, w.y - cy) < state.derbyRingRadius * 0.9) {
          return driveArenaToward(car, w.x, w.y, track, dt, speedScale, true, tornado);
        }
      }
    }
    let victim: CarState | null = null;
    let bestScore = Infinity;
    for (const o of allCars) {
      if (o.id === car.id || o.eliminated || o.crashTimer > 0) continue;
      const d = Math.hypot(o.x - car.x, o.y - car.y) + o.damage.health * 1.4;
      if (d < bestScore) {
        bestScore = d;
        victim = o;
      }
    }
    const tx = victim ? victim.x + victim.vx * 0.18 : cx;
    const ty = victim ? victim.y + victim.vy * 0.18 : cy;
    return driveArenaToward(car, tx, ty, track, dt, speedScale, true, tornado);
  }

  // 3. KING OF THE HILL: Charge into Capture Dome & orbit/defend inside!
  if (state.kind === 'koth') {
    const distHill = Math.hypot(state.kothX - car.x, state.kothY - car.y);
    if (distHill < state.kothRadius * 0.55) {
      // Orbit smoothly inside the hill dome (or bump any rival inside!)
      const orbAng = Math.atan2(car.y - state.kothY, car.x - state.kothX) + 0.85;
      const ox = state.kothX + Math.cos(orbAng) * (state.kothRadius * 0.48);
      const oy = state.kothY + Math.sin(orbAng) * (state.kothRadius * 0.48);
      return driveArenaToward(car, ox, oy, track, dt, speedScale * 0.72, false, tornado);
    }
    // Slight detour for a close power-up box on the way to the hill
    if (!car.powerUps.held && distHill > 160) {
      for (const b of powerUpBoxes) {
        if (b.active && Math.hypot(b.x - car.x, b.y - car.y) < 95) {
          return driveArenaToward(car, b.x, b.y, track, dt, speedScale, false, tornado);
        }
      }
    }
    return driveArenaToward(car, state.kothX, state.kothY, track, dt, speedScale, distHill > 180, tornado);
  }

  // 4. INFECTION: Infected cars hunt Survivors; Survivors flee from nearest Infected!
  if (state.kind === 'infection') {
    if (car.infected) {
      let prey: CarState | null = null;
      let bestD = Infinity;
      for (const o of allCars) {
        if (o.id === car.id || o.infected || o.crashTimer > 0) continue;
        const d = Math.hypot(o.x - car.x, o.y - car.y);
        if (d < bestD) {
          bestD = d;
          prey = o;
        }
      }
      const tx = prey ? prey.x + prey.vx * 0.24 : cx;
      const ty = prey ? prey.y + prey.vy * 0.24 : cy;
      return driveArenaToward(car, tx, ty, track, dt, speedScale, true, tornado);
    } else {
      let threat: CarState | null = null;
      let bestD = Infinity;
      for (const o of allCars) {
        if (!o.infected || o.crashTimer > 0) continue;
        const d = Math.hypot(o.x - car.x, o.y - car.y);
        if (d < bestD) {
          bestD = d;
          threat = o;
        }
      }
      if (threat) {
        const ax = car.x - threat.x;
        const ay = car.y - threat.y;
        const len = Math.hypot(ax, ay) || 1;
        const fx = Math.max(145, Math.min(WORLD_WIDTH - 145, car.x + (ax / len) * 280 + (cx - car.x) * 0.3));
        const fy = Math.max(125, Math.min(WORLD_HEIGHT - 125, car.y + (ay / len) * 280 + (cy - car.y) * 0.3));
        return driveArenaToward(car, fx, fy, track, dt, speedScale, len < 175, tornado);
      }
    }
  }

  // 5. RALLY SOCCER: Position behind the ball relative to opponent's goal and hammer shots!
  if (state.kind === 'soccer' && state.soccerBall) {
    const ball = state.soccerBall;
    const attackGoalX = car.team === 0 ? WORLD_WIDTH - 62 : 62;
    const attackGoalY = cy;
    const bx = ball.x + ball.vx * 0.2;
    const by = ball.y + ball.vy * 0.2;
    // Unit vector from ball toward opponent goal
    const gx = attackGoalX - bx;
    const gy = attackGoalY - by;
    const gLen = Math.hypot(gx, gy) || 1;
    const ux = gx / gLen;
    const uy = gy / gLen;

    // Check if we're already behind the ball (good shooting angle!)
    const fromBallX = car.x - bx;
    const fromBallY = car.y - by;
    const behindDot = fromBallX * -ux + fromBallY * -uy;
    const distBall = Math.hypot(fromBallX, fromBallY);

    let aimX = bx;
    let aimY = by;
    if (behindDot < 12) {
      // Loop around behind the ball (offset slightly north/south so we never hit it toward our own goal!)
      const side = car.y < by ? -1 : 1;
      aimX = Math.max(115, Math.min(WORLD_WIDTH - 115, bx - ux * 58));
      aimY = Math.max(100, Math.min(WORLD_HEIGHT - 100, by - uy * 58 + side * 42));
    } else if (distBall > 45) {
      // Aim slightly behind the ball to line up a laser shot toward goal!
      aimX = bx - ux * 16;
      aimY = by - uy * 16;
    }
    return driveArenaToward(car, aimX, aimY, track, dt, speedScale, behindDot > 10 && distBall < 190, tornado);
  }

  return driveArenaToward(car, cx, cy, track, dt, speedScale, false, tornado);
}
