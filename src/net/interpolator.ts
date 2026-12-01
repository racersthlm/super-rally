import { SURFACES } from '../config/surfaces';
import { ParticleSystem } from '../engine/particles';
import { BakedTrack, CarState, SurfaceType } from '../types';
import {
  CarTelemetryPacket,
  FLAG_AIRBORNE_OFF,
  FLAG_BOOSTING,
  FLAG_CRASHED,
  FLAG_DET_FRONT_BUMPER,
  FLAG_DET_HOOD,
  FLAG_DET_LEFT_DOOR,
  FLAG_DET_REAR_BUMPER,
  FLAG_DET_RIGHT_DOOR,
  FLAG_DET_SPOILER,
  FLAG_FINISHED,
  FLAG_HANDBRAKING,
  FLAG_LAYER_1,
  FLAG_REAR_GROUNDED,
  FLAG_RESPAWNING,
  FLAG_ROLLING,
  FLAG_THROTTLE,
} from './protocol';

interface TimedSample {
  recvMs: number;
  pkt: CarTelemetryPacket;
}

const INTERP_DELAY_MS = 72;
const MAX_EXTRAP_SEC = 0.16;
const MAX_BUFFER_LEN = 10;

function lerpAngle(a: number, b: number, t: number): number {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

/**
 * Snapshot ring-buffer interpolator for remote cars over WebRTC DataChannels.
 * Produces silky-smooth 60/120Hz motion from 20Hz binary telemetry packets with
 * gentle dead-reckoning during packet jitter and local particle/skid synthesis.
 */
export class RemoteCarInterpolator {
  private readonly streams = new Map<number, TimedSample[]>();

  reset(): void {
    this.streams.clear();
  }

  clearSlot(slot: number): void {
    this.streams.delete(slot);
  }

  pushPacket(pkt: CarTelemetryPacket, nowMs: number): void {
    let list = this.streams.get(pkt.slot);
    if (!list) {
      list = [];
      this.streams.set(pkt.slot, list);
    }

    // Drop out-of-order stale packets
    if (list.length > 0 && pkt.simTimeMs < list[list.length - 1].pkt.simTimeMs - 40) {
      return;
    }

    list.push({ recvMs: nowMs, pkt });
    if (list.length > MAX_BUFFER_LEN) {
      list.shift();
    }
  }

  /** Apply interpolated pose + visual effects to a remote car for the current physics tick */
  applyToCar(
    car: CarState,
    slot: number,
    nowMs: number,
    dt: number,
    track: BakedTrack,
    particles: ParticleSystem,
  ): boolean {
    const list = this.streams.get(slot);
    if (!list || list.length === 0) return false;

    const renderMs = nowMs - INTERP_DELAY_MS;
    const latest = list[list.length - 1];

    let x = latest.pkt.x;
    let y = latest.pkt.y;
    let z = latest.pkt.z;
    let vx = latest.pkt.vx;
    let vy = latest.pkt.vy;
    let vz = latest.pkt.vz;
    let angle = latest.pkt.angle;
    let angularVel = latest.pkt.angularVel;
    let rollAngle = latest.pkt.rollAngle;
    let pitchAngle = latest.pkt.pitchAngle;
    let activePkt = latest.pkt;

    if (list.length >= 2 && renderMs <= latest.recvMs) {
      // Find bracketing snapshots around renderMs
      let idx = list.length - 2;
      while (idx > 0 && list[idx].recvMs > renderMs) {
        idx--;
      }
      const a = list[idx];
      const b = list[idx + 1];
      const span = Math.max(1, b.recvMs - a.recvMs);
      const t = Math.max(0, Math.min(1, (renderMs - a.recvMs) / span));

      // Guard against respawn teleport jumps (> 95 units in one packet -> snap cleanly)
      const dist = Math.hypot(b.pkt.x - a.pkt.x, b.pkt.y - a.pkt.y);
      if (dist > 95) {
        x = b.pkt.x;
        y = b.pkt.y;
        z = b.pkt.z;
        angle = b.pkt.angle;
      } else {
        x = a.pkt.x + (b.pkt.x - a.pkt.x) * t;
        y = a.pkt.y + (b.pkt.y - a.pkt.y) * t;
        z = a.pkt.z + (b.pkt.z - a.pkt.z) * t;
        angle = lerpAngle(a.pkt.angle, b.pkt.angle, t);
      }
      vx = a.pkt.vx + (b.pkt.vx - a.pkt.vx) * t;
      vy = a.pkt.vy + (b.pkt.vy - a.pkt.vy) * t;
      vz = a.pkt.vz + (b.pkt.vz - a.pkt.vz) * t;
      angularVel = a.pkt.angularVel + (b.pkt.angularVel - a.pkt.angularVel) * t;
      rollAngle = a.pkt.rollAngle + (b.pkt.rollAngle - a.pkt.rollAngle) * t;
      pitchAngle = a.pkt.pitchAngle + (b.pkt.pitchAngle - a.pkt.pitchAngle) * t;
      activePkt = t >= 0.5 ? b.pkt : a.pkt;
    } else {
      // Brief dead-reckoning extrapolation during packet jitter
      const extraSec = Math.max(0, Math.min(MAX_EXTRAP_SEC, (renderMs - latest.recvMs) / 1000));
      x = latest.pkt.x + latest.pkt.vx * extraSec;
      y = latest.pkt.y + latest.pkt.vy * extraSec;
      z = Math.max(0, latest.pkt.z + latest.pkt.vz * extraSec);
      angle = latest.pkt.angle + latest.pkt.angularVel * extraSec;
    }

    // Smoothly blend toward target to absorb minor jitter without snapping
    const jumpDist = Math.hypot(x - car.x, y - car.y);
    if (jumpDist > 70) {
      car.x = x;
      car.y = y;
      car.z = z;
      car.angle = angle;
    } else {
      const blend = Math.min(1, dt * 26);
      car.x += (x - car.x) * blend;
      car.y += (y - car.y) * blend;
      car.z += (z - car.z) * blend;
      car.angle = lerpAngle(car.angle, angle, blend);
    }

    car.vx = vx;
    car.vy = vy;
    car.vz = vz;
    car.angularVel = angularVel;
    car.rollAngle = rollAngle;
    car.pitchAngle = pitchAngle;
    car.suspension.noseStandAngle = 0;
    car.suspension.pitch = 0;

    const f = activePkt.flags;
    car.layer = (f & FLAG_LAYER_1) !== 0 ? 1 : 0;
    car.boosting = (f & FLAG_BOOSTING) !== 0;
    car.handbraking = (f & FLAG_HANDBRAKING) !== 0;
    car.rollTimer = (f & FLAG_ROLLING) !== 0 ? 0.25 : 0;
    car.crashTimer = (f & FLAG_CRASHED) !== 0 ? 0.3 : 0;
    car.respawnTimer = (f & FLAG_RESPAWNING) !== 0 ? 0.3 : 0;
    car.airborneOffTrack = (f & FLAG_AIRBORNE_OFF) !== 0;
    car.suspension.rearGrounded = (f & FLAG_REAR_GROUNDED) !== 0;
    car.suspension.throttleActive = (f & FLAG_THROTTLE) !== 0;
    if ((f & FLAG_FINISHED) !== 0 && !car.finished) {
      car.finished = true;
    }

    // Sync visual car damage & detached body parts so friends see ripped hoods/doors/spoilers!
    car.damage.health = activePkt.health;
    const dmgFrac = Math.max(0, Math.min(1, (100 - activePkt.health) / 100));
    car.damage.front = Math.max(car.damage.front, dmgFrac * 0.85);
    car.damage.rear = Math.max(car.damage.rear, dmgFrac * 0.6);
    car.damage.frontBumper = (f & FLAG_DET_FRONT_BUMPER) !== 0 ? 'detached' : dmgFrac > 0.35 ? 'loose' : 'intact';
    car.damage.hood = (f & FLAG_DET_HOOD) !== 0 ? 'detached' : dmgFrac > 0.45 ? 'loose' : 'intact';
    car.damage.rearBumper = (f & FLAG_DET_REAR_BUMPER) !== 0 ? 'detached' : dmgFrac > 0.4 ? 'loose' : 'intact';
    car.damage.spoiler = (f & FLAG_DET_SPOILER) !== 0 ? 'detached' : dmgFrac > 0.5 ? 'loose' : 'intact';
    car.damage.leftDoor = (f & FLAG_DET_LEFT_DOOR) !== 0 ? 'detached' : dmgFrac > 0.5 ? 'loose' : 'intact';
    car.damage.rightDoor = (f & FLAG_DET_RIGHT_DOOR) !== 0 ? 'detached' : dmgFrac > 0.5 ? 'loose' : 'intact';

    car.currentSurface = activePkt.surface;
    car.driftIntensity = activePkt.driftIntensity;
    car.lastNodeIdx = activePkt.lastNodeIdx % Math.max(1, track.nodes.length);
    if (activePkt.lap > car.lap) {
      car.lap = activePkt.lap;
    }
    const n = Math.max(1, track.nodes.length);
    car.totalProgress = (car.lap - 1) + car.lastNodeIdx / n;

    // Synthesize local tire spray, turbo exhaust flames & skidmarks for remote cars!
    const spd = Math.hypot(vx, vy);
    if (car.z <= 0.6 && car.crashTimer <= 0 && car.respawnTimer <= 0 && spd > 28) {
      const cosA = Math.cos(car.angle);
      const sinA = Math.sin(car.angle);
      const rearX = car.x - cosA * 5;
      const rearY = car.y - sinA * 5;
      const prof = SURFACES[car.currentSurface] ?? SURFACES[SurfaceType.Tarmac];

      if (
        car.driftIntensity > 0.28 ||
        car.currentSurface === SurfaceType.Gravel ||
        car.currentSurface === SurfaceType.Water ||
        car.currentSurface === SurfaceType.Mud
      ) {
        if (Math.random() < (car.driftIntensity > 0.3 ? 0.65 : 0.32)) {
          particles.emitSurfaceSpray(
            rearX,
            rearY,
            vx,
            vy,
            car.currentSurface,
            Math.max(0.45, car.driftIntensity),
            car.layer,
          );
        }
        if (car.driftIntensity > 0.32 && prof.skidAlpha > 0) {
          const rx = -sinA * 2.6;
          const ry = cosA * 2.6;
          particles.stampTireTracks(
            rearX + rx,
            rearY + ry,
            rearX - rx,
            rearY - ry,
            car.currentSurface,
            Math.min(1, car.driftIntensity),
            car.layer,
          );
        }
      }

      if (car.boosting && Math.random() < 0.75) {
        particles.emitTurboFlame(rearX - cosA * 2.5, rearY - sinA * 2.5, car.angle, vx, vy, car.layer);
      }
    }

    return true;
  }
}
