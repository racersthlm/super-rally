import { PowerUpKind } from '../types';

export interface PowerUpDef {
  id: PowerUpKind;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  bgGlow: string;
  desc: string;
  /** Relative drop weight when in 1st place vs trailing */
  leadWeight: number;
  trailWeight: number;
}

export const POWERUP_DEFS: Record<PowerUpKind, PowerUpDef> = {
  oil_drop: {
    id: 'oil_drop',
    name: 'Oil Slick',
    shortName: 'OIL DROP',
    icon: '🛢️',
    color: '#a78bfa',
    bgGlow: 'rgba(167, 139, 250, 0.35)',
    desc: 'Drops a slippery oil trap behind you',
    leadWeight: 1.5,
    trailWeight: 0.7,
  },
  antigrav: {
    id: 'antigrav',
    name: 'Anti-Gravity',
    shortName: 'ANTI-GRAV',
    icon: '🛸',
    color: '#22d3ee',
    bgGlow: 'rgba(34, 211, 238, 0.38)',
    desc: 'Float 3m above track — drops instantly off-road!',
    leadWeight: 1.1,
    trailWeight: 1.2,
  },
  rocket: {
    id: 'rocket',
    name: 'Homing Rocket',
    shortName: 'ROCKET',
    icon: '🚀',
    color: '#ff453a',
    bgGlow: 'rgba(255, 69, 58, 0.42)',
    desc: 'Tracks the rival ahead and blasts them sky-high',
    leadWeight: 0.5,
    trailWeight: 1.6,
  },
  nitro_star: {
    id: 'nitro_star',
    name: 'Super Star',
    shortName: 'STAR',
    icon: '⭐',
    color: '#facc15',
    bgGlow: 'rgba(250, 204, 21, 0.45)',
    desc: 'Invincible speed frenzy — ram rivals on contact!',
    leadWeight: 0.35,
    trailWeight: 1.4,
  },
  mine: {
    id: 'mine',
    name: 'Blast Mine',
    shortName: 'BOMB MINE',
    icon: '💣',
    color: '#fb923c',
    bgGlow: 'rgba(251, 146, 60, 0.4)',
    desc: 'Drops a proximity explosive behind your car',
    leadWeight: 1.5,
    trailWeight: 0.75,
  },
  emp_shock: {
    id: 'emp_shock',
    name: 'EMP Lightning',
    shortName: 'EMP BOLT',
    icon: '⚡',
    color: '#fde047',
    bgGlow: 'rgba(253, 224, 71, 0.42)',
    desc: 'Zaps every rival on the track and cuts their power',
    leadWeight: 0.3,
    trailWeight: 1.35,
  },
  shockwave: {
    id: 'shockwave',
    name: 'Sonic Pulse',
    shortName: 'PULSE',
    icon: '💥',
    color: '#f472b6',
    bgGlow: 'rgba(244, 114, 182, 0.4)',
    desc: 'Blasts nearby rivals & clears rockets/oil around you',
    leadWeight: 1.2,
    trailWeight: 1.0,
  },
  mega_boost: {
    id: 'mega_boost',
    name: 'Hyper Jet',
    shortName: 'HYPER JET',
    icon: '🔥',
    color: '#38bdf8',
    bgGlow: 'rgba(56, 189, 248, 0.42)',
    desc: 'Roaring rocket jet + instant 100% Turbo refill',
    leadWeight: 0.9,
    trailWeight: 1.35,
  },
  spring_jump: {
    id: 'spring_jump',
    name: 'Mega Spring',
    shortName: 'MEGA JUMP',
    icon: '🦘',
    color: '#4ade80',
    bgGlow: 'rgba(74, 222, 128, 0.38)',
    desc: 'Launches sky-high over rivals, hairpins & hazards',
    leadWeight: 1.0,
    trailWeight: 1.0,
  },
  shield: {
    id: 'shield',
    name: 'Plasma Shield',
    shortName: 'SHIELD',
    icon: '🛡️',
    color: '#67e8f9',
    bgGlow: 'rgba(103, 232, 249, 0.4)',
    desc: 'Energy dome blocks the next crash, rocket or hazard',
    leadWeight: 1.45,
    trailWeight: 0.85,
  },
  ice_freeze: {
    id: 'ice_freeze',
    name: 'Cryo Wave',
    shortName: 'FREEZE',
    icon: '❄️',
    color: '#93c5fd',
    bgGlow: 'rgba(147, 197, 253, 0.42)',
    desc: 'Fires an ice blast that freezes rivals’ tires solid',
    leadWeight: 0.85,
    trailWeight: 1.25,
  },
  swap_warp: {
    id: 'swap_warp',
    name: 'Magnet Slingshot',
    shortName: 'MAGNET',
    icon: '🧲',
    color: '#c084fc',
    bgGlow: 'rgba(192, 132, 252, 0.42)',
    desc: 'Grapples the rival ahead for a huge slingshot pull',
    leadWeight: 0.35,
    trailWeight: 1.45,
  },
};

export const ALL_POWERUP_KINDS: PowerUpKind[] = Object.keys(POWERUP_DEFS) as PowerUpKind[];

/** Mario-Kart style rank-weighted random roll (slightly favors comeback items when trailing!) */
export function rollRandomPowerUp(rank: number, totalCars: number, avoid?: PowerUpKind | null): PowerUpKind {
  const trailFrac = totalCars <= 1 ? 0.5 : Math.max(0, Math.min(1, (rank - 1) / (totalCars - 1)));
  let totalW = 0;
  const weights: Array<{ kind: PowerUpKind; w: number }> = [];
  for (const kind of ALL_POWERUP_KINDS) {
    const def = POWERUP_DEFS[kind];
    let w = def.leadWeight + (def.trailWeight - def.leadWeight) * trailFrac;
    if (avoid && kind === avoid) w *= 0.25;
    weights.push({ kind, w });
    totalW += w;
  }
  let r = Math.random() * totalW;
  for (const item of weights) {
    r -= item.w;
    if (r <= 0) return item.kind;
  }
  return ALL_POWERUP_KINDS[0];
}
