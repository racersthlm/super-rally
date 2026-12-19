import { SURFACES } from '../config/surfaces';
import { HUD_HEIGHT, SCREEN_HEIGHT, SCREEN_WIDTH, SurfaceType, WeatherType, WORLD_HEIGHT, WORLD_WIDTH } from '../types';

export interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  layer: 0 | 1;
  gravity: number;
  /** Soft semi-transparent smoke/dust/mist vs crisp bright sparks/flames */
  soft: boolean;
}

export interface WeatherDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  color: string;
}

const MAX_PARTICLES = 420;

export class ParticleSystem {
  readonly particles: Particle[] = [];
  readonly weatherDrops: WeatherDrop[] = [];
  readonly decalGroundCanvas: HTMLCanvasElement;
  readonly decalGroundCtx: CanvasRenderingContext2D;
  readonly decalBridgeCanvas: HTMLCanvasElement;
  readonly decalBridgeCtx: CanvasRenderingContext2D;
  private cursor = 0;
  private weatherKind: WeatherType = 'clear';

  constructor() {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 1,
        size: 2,
        color: '#ffffff',
        layer: 0,
        gravity: 0,
        soft: false,
      });
    }

    this.decalGroundCanvas = document.createElement('canvas');
    this.decalGroundCanvas.width = WORLD_WIDTH;
    this.decalGroundCanvas.height = WORLD_HEIGHT;
    this.decalGroundCtx = this.decalGroundCanvas.getContext('2d')!;

    this.decalBridgeCanvas = document.createElement('canvas');
    this.decalBridgeCanvas.width = WORLD_WIDTH;
    this.decalBridgeCanvas.height = WORLD_HEIGHT;
    this.decalBridgeCtx = this.decalBridgeCanvas.getContext('2d')!;
  }

  reset(weather: WeatherType): void {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles[i].active = false;
    }
    this.decalGroundCtx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.decalBridgeCtx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    this.weatherKind = weather;
    this.weatherDrops.length = 0;
    const count =
      weather === 'rain'
        ? 75
        : weather === 'snow'
          ? 60
          : weather === 'petals'
            ? 46
            : weather === 'ash'
              ? 44
              : weather === 'dust'
                ? 28
                : 0;
    for (let i = 0; i < count; i++) {
      this.weatherDrops.push({
        x: Math.random() * SCREEN_WIDTH,
        y: HUD_HEIGHT + Math.random() * (SCREEN_HEIGHT - HUD_HEIGHT),
        vx:
          weather === 'rain'
            ? -46
            : weather === 'snow'
              ? -14 + Math.random() * 10
              : weather === 'petals'
                ? 24 + Math.random() * 18
                : weather === 'ash'
                  ? 18 + Math.random() * 16
                  : 38 + Math.random() * 20,
        vy:
          weather === 'rain'
            ? 175 + Math.random() * 55
            : weather === 'snow'
              ? 26 + Math.random() * 18
              : weather === 'petals'
                ? 18 + Math.random() * 14
                : weather === 'ash'
                  ? -14 - Math.random() * 12
                  : 6 + Math.random() * 8,
        len: weather === 'rain' ? 6 + Math.random() * 4 : weather === 'snow' ? 2 : weather === 'petals' ? 3 : 3,
        color:
          weather === 'rain'
            ? 'rgba(176, 220, 255, 0.55)'
            : weather === 'snow'
              ? 'rgba(245, 252, 255, 0.8)'
              : weather === 'petals'
                ? 'rgba(255, 182, 213, 0.82)'
                : weather === 'ash'
                  ? i % 3 === 0
                    ? 'rgba(255, 130, 42, 0.85)'
                    : 'rgba(195, 175, 165, 0.5)'
                  : 'rgba(224, 178, 120, 0.35)',
      });
    }
  }

  spawn(
    x: number,
    y: number,
    vx: number,
    vy: number,
    life: number,
    size: number,
    color: string,
    layer: 0 | 1 = 0,
    gravity = 0,
    soft = false,
  ): void {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % MAX_PARTICLES;
    p.active = true;
    p.x = x;
    p.y = y;
    p.vx = vx;
    p.vy = vy;
    p.life = life;
    p.maxLife = life;
    p.size = size;
    p.color = color;
    p.layer = layer;
    p.gravity = gravity;
    p.soft = soft;
  }

  emitSurfaceSpray(
    x: number,
    y: number,
    carVx: number,
    carVy: number,
    surface: SurfaceType,
    intensity: number,
    layer: 0 | 1,
  ): void {
    const profile = SURFACES[surface];
    if (surface === SurfaceType.Wall) return;
    const count = surface === SurfaceType.Water ? 2 : 1;
    const isSoftSmoke =
      surface === SurfaceType.Tarmac ||
      surface === SurfaceType.WetTarmac ||
      surface === SurfaceType.Gravel ||
      surface === SurfaceType.Snow;
    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * 38;
      const spread2 = (Math.random() - 0.5) * 38;
      const color = Math.random() < 0.55 ? profile.particleColor : profile.particleAltColor;
      const size =
        surface === SurfaceType.Mud || surface === SurfaceType.Water
          ? 2
          : intensity > 0.75 ? 2.4 : 1.8;
      const life = surface === SurfaceType.Water ? 0.2 + Math.random() * 0.12 : 0.22 + Math.random() * 0.16;
      this.spawn(
        x + (Math.random() - 0.5) * 4,
        y + (Math.random() - 0.5) * 4,
        -carVx * 0.2 + spread,
        -carVy * 0.2 + spread2,
        life,
        size,
        color,
        layer,
        0,
        isSoftSmoke,
      );
    }
  }

  emitSparks(x: number, y: number, nx: number, ny: number, layer: 0 | 1, count = 6): void {
    for (let i = 0; i < count; i++) {
      const a = Math.atan2(ny, nx) + (Math.random() - 0.5) * 2.2;
      const spd = 42 + Math.random() * 105;
      const col = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#fff282' : '#ff7b29';
      this.spawn(
        x + (Math.random() - 0.5) * 3,
        y + (Math.random() - 0.5) * 3,
        Math.cos(a) * spd,
        Math.sin(a) * spd,
        0.18 + Math.random() * 0.2,
        i % 4 === 0 ? 3 : 2,
        col,
        layer,
      );
    }
  }

  emitCollisionBurst(x: number, y: number, nx: number, ny: number, layer: 0 | 1, count = 14): void {
    // Hot metal sparks radiating out both directions + light wispy impact smoke
    this.emitSparks(x, y, nx, ny, layer, Math.ceil(count * 0.55));
    this.emitSparks(x, y, -nx, -ny, layer, Math.floor(count * 0.45));
    for (let i = 0; i < 3; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 12 + Math.random() * 24;
      this.spawn(
        x + (Math.random() - 0.5) * 4,
        y + (Math.random() - 0.5) * 4,
        Math.cos(a) * spd,
        Math.sin(a) * spd - 6,
        0.28 + Math.random() * 0.18,
        2.4,
        i % 2 === 0 ? '#cfd6e0' : '#8e98a8',
        layer,
        -10,
        true,
      );
    }
  }

  emitHitSmoke(x: number, y: number, carVx: number, carVy: number, layer: 0 | 1, heavy = false): void {
    const colors = heavy ? ['#788294', '#9aa4b5', '#c8d0de'] : ['#9ea8b8', '#c6d0de', '#e0e6f0'];
    this.spawn(
      x + (Math.random() - 0.5) * 3,
      y + (Math.random() - 0.5) * 3,
      -carVx * 0.1 + (Math.random() - 0.5) * 14,
      -carVy * 0.1 - 8 + (Math.random() - 0.5) * 10,
      0.3 + Math.random() * 0.2,
      heavy ? 2.5 : 2.0,
      colors[Math.floor(Math.random() * colors.length)],
      layer,
      -8,
      true,
    );
  }

  emitTurboFlame(x: number, y: number, angle: number, carVx: number, carVy: number, layer: 0 | 1): void {
    if (Math.random() > 0.55) return;
    const bx = -Math.cos(angle);
    const by = -Math.sin(angle);
    const rx = -Math.sin(angle);
    const ry = Math.cos(angle);
    const fireColors = ['#fff2a8', '#ffad2e', '#ff6414'];
    const side = Math.random() < 0.5 ? -1.65 : 1.65;
    const px = x + rx * side + (Math.random() - 0.5) * 0.35;
    const py = y + ry * side + (Math.random() - 0.5) * 0.35;
    const jetSpd = 45 + Math.random() * 35;
    const col = fireColors[Math.floor(Math.random() * fireColors.length)];
    this.spawn(
      px,
      py,
      carVx * 0.35 + bx * jetSpd + (Math.random() - 0.5) * 8,
      carVy * 0.35 + by * jetSpd + (Math.random() - 0.5) * 8,
      0.06 + Math.random() * 0.04,
      1.6,
      col,
      layer,
    );
  }

  emitExplosion(x: number, y: number, layer: 0 | 1): void {
    const colors = ['#ffffff', '#fff59d', '#ffca28', '#ff7043', '#d84315', '#37474f', '#1c222b'];
    for (let i = 0; i < 42; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 28 + Math.random() * 135;
      this.spawn(
        x + (Math.random() - 0.5) * 6,
        y + (Math.random() - 0.5) * 6,
        Math.cos(a) * spd,
        Math.sin(a) * spd,
        0.35 + Math.random() * 0.45,
        Math.random() < 0.5 ? 4 : 3,
        colors[i % colors.length],
        layer,
      );
    }
  }

  emitHayBurst(x: number, y: number, carVx: number, carVy: number, layer: 0 | 1): void {
    const colors = ['#f5d76e', '#e0b342', '#c48f2a', '#fff0a8'];
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 30 + Math.random() * 85;
      this.spawn(
        x + (Math.random() - 0.5) * 6,
        y + (Math.random() - 0.5) * 6,
        carVx * 0.35 + Math.cos(a) * spd,
        carVy * 0.35 + Math.sin(a) * spd,
        0.35 + Math.random() * 0.35,
        Math.random() < 0.5 ? 3 : 2,
        colors[i % colors.length],
        layer,
      );
    }
  }

  emitBackfirePop(x: number, y: number, angle: number, carVx: number, carVy: number, layer: 0 | 1): void {
    const bx = -Math.cos(angle);
    const by = -Math.sin(angle);
    const colors = ['#ffffff', '#ffe566', '#ff7a1f'];
    for (let i = 0; i < 5; i++) {
      this.spawn(
        x,
        y,
        carVx * 0.15 + bx * (50 + Math.random() * 55) + (Math.random() - 0.5) * 20,
        carVy * 0.15 + by * (50 + Math.random() * 55) + (Math.random() - 0.5) * 20,
        0.12 + Math.random() * 0.08,
        i === 0 ? 4 : 2,
        colors[i % colors.length],
        layer,
      );
    }
  }

  /** Stamp persistent rear-wheel tire tracks / ruts onto the track decal canvas */
  stampTireTracks(
    rearLeftX: number,
    rearLeftY: number,
    rearRightX: number,
    rearRightY: number,
    surface: SurfaceType,
    strength: number,
    layer: 0 | 1,
  ): void {
    const prof = SURFACES[surface];
    if (prof.skidAlpha <= 0 || strength <= 0.05) return;
    const ctx = layer === 1 ? this.decalBridgeCtx : this.decalGroundCtx;
    ctx.save();
    ctx.globalAlpha = Math.min(0.6, prof.skidAlpha * strength);
    ctx.fillStyle = prof.skidColor;
    const sz = surface === SurfaceType.Mud ? 2 : 1.5;
    ctx.fillRect(Math.round(rearLeftX), Math.round(rearLeftY), sz, sz);
    ctx.fillRect(Math.round(rearRightX), Math.round(rearRightY), sz, sz);
    ctx.restore();
  }

  update(dt: number): void {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.vy += p.gravity * dt;
    }

    if (this.weatherKind !== 'clear') {
      for (let i = 0; i < this.weatherDrops.length; i++) {
        const w = this.weatherDrops[i];
        w.x += w.vx * dt;
        w.y += w.vy * dt;
        if (w.y >= SCREEN_HEIGHT) {
          w.y = HUD_HEIGHT + 1;
          w.x = Math.random() * SCREEN_WIDTH;
        }
        if (w.x < 0) w.x += SCREEN_WIDTH;
        if (w.x >= SCREEN_WIDTH) w.x -= SCREEN_WIDTH;
      }
    }
  }

  render(ctx: CanvasRenderingContext2D, layer: 0 | 1): void {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active || p.layer !== layer) continue;
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife)) * (p.soft ? 0.36 : 0.92);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x - p.size * 0.5), Math.round(p.y - p.size * 0.5), p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }

  renderWeather(ctx: CanvasRenderingContext2D): void {
    if (this.weatherKind === 'clear') return;
    for (let i = 0; i < this.weatherDrops.length; i++) {
      const w = this.weatherDrops[i];
      ctx.fillStyle = w.color;
      if (this.weatherKind === 'rain') {
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.round(w.x), Math.round(w.y));
        ctx.lineTo(Math.round(w.x - 2), Math.round(w.y + w.len));
        ctx.stroke();
      } else {
        ctx.fillRect(Math.round(w.x), Math.round(w.y), w.len, w.len);
      }
    }
  }
}
