import type { CarColorKey } from '../audio/voices';

export interface CarClassSpec {
  id: string;
  tagline: string;
  /** Spoken announcer color matching this 3D car's real livery ('red' | 'blue' | 'yellow' | 'green') */
  voiceColor: CarColorKey;
  colorLabel: string;
  colorHex: string;
  /** Top-speed physics multiplier (~0.965 .. 1.06) */
  topSpeedMult: number;
  /** Acceleration physics multiplier (~0.98 .. 1.07) */
  accelMult: number;
  /** Lateral grip delta (higher = tighter cornering bite, subtracts from lateralRetention) */
  gripBonus: number;
  /** Off-road/mud/water/snow traction & drag relief (higher = crushes loose & flooded stages) */
  offroadBonus: number;
  /** Steering turn-in responsiveness multiplier */
  steerMult: number;
  /** Engine exhaust pitch multiplier (0.80 = deep V8 Raid, 1.14 = screaming Group B turbo) */
  audioPitch: number;
  /** Turbo wastegate flutter intensity multiplier */
  turboFlutter: number;
  /** UI display stats (0..100) */
  stats: {
    speed: number;
    accel: number;
    grip: number;
    offroad: number;
  };
}

export const CAR_CLASS_SPECS: CarClassSpec[] = [
  {
    id: 'wrc_hatch',
    tagline: 'Balanced Modern AWD All-Rounder',
    voiceColor: 'blue',
    colorLabel: 'Blue',
    colorHex: '#2563eb',
    topSpeedMult: 1.0,
    accelMult: 1.01,
    gripBonus: 0.004,
    offroadBonus: 0.025,
    steerMult: 1.01,
    audioPitch: 1.0,
    turboFlutter: 1.0,
    stats: { speed: 86, accel: 88, grip: 88, offroad: 84 },
  },
  {
    id: 'groupb_coupe',
    tagline: 'Unrestricted Straightaway & Tarmac Rocket',
    voiceColor: 'red',
    colorLabel: 'Red',
    colorHex: '#dc2626',
    topSpeedMult: 1.06,
    accelMult: 1.07,
    gripBonus: -0.008,
    offroadBonus: -0.02,
    steerMult: 1.03,
    audioPitch: 1.14,
    turboFlutter: 1.35,
    stats: { speed: 98, accel: 96, grip: 78, offroad: 74 },
  },
  {
    id: 'wrc_sedan',
    tagline: 'Precision Tarmac & Hairpin Apex Carver',
    voiceColor: 'green',
    colorLabel: 'Green',
    colorHex: '#16a34a',
    topSpeedMult: 1.01,
    accelMult: 0.99,
    gripBonus: 0.016,
    offroadBonus: 0.015,
    steerMult: 1.04,
    audioPitch: 1.04,
    turboFlutter: 1.05,
    stats: { speed: 88, accel: 84, grip: 96, offroad: 80 },
  },
  {
    id: 'castrol_85',
    tagline: 'Agile Group-B Drift & Snow Specialist',
    voiceColor: 'green',
    colorLabel: 'Green',
    colorHex: '#16a34a',
    topSpeedMult: 0.98,
    accelMult: 1.04,
    gripBonus: 0.002,
    offroadBonus: 0.055,
    steerMult: 1.05,
    audioPitch: 0.94,
    turboFlutter: 0.9,
    stats: { speed: 82, accel: 92, grip: 82, offroad: 90 },
  },
  {
    id: 'dakar_raid',
    tagline: 'Mud, Flooded River & Desert Dune Crusher',
    voiceColor: 'yellow',
    colorLabel: 'Yellow',
    colorHex: '#eab308',
    topSpeedMult: 0.965,
    accelMult: 0.98,
    gripBonus: -0.005,
    offroadBonus: 0.11,
    steerMult: 0.96,
    audioPitch: 0.8,
    turboFlutter: 0.65,
    stats: { speed: 80, accel: 82, grip: 76, offroad: 98 },
  },
];

export function getCarClassSpec(idx?: number): CarClassSpec {
  if (idx === undefined || !Number.isFinite(idx)) return CAR_CLASS_SPECS[0];
  const safe = ((Math.floor(idx) % CAR_CLASS_SPECS.length) + CAR_CLASS_SPECS.length) % CAR_CLASS_SPECS.length;
  return CAR_CLASS_SPECS[safe];
}

export const TEAM_COLOR_HEX: Record<CarColorKey, string> = {
  red: '#dc2626',
  blue: '#2563eb',
  yellow: '#eab308',
  green: '#16a34a',
};

export const TEAM_COLOR_LABEL: Record<CarColorKey, string> = {
  red: 'Red',
  blue: 'Blue',
  yellow: 'Yellow',
  green: 'Green',
};

/**
 * Guarantees every 4-car race grid has 4 unmistakable distinct full-body colors
 * (Red, Blue, Yellow, Green), with Slot 0 matching Player 1's selected rally car!
 */
export function getGridTeamColors(p1ClassIdx: number): [CarColorKey, CarColorKey, CarColorKey, CarColorKey] {
  const p1Col = getCarClassSpec(p1ClassIdx).voiceColor;
  const all: CarColorKey[] = ['red', 'blue', 'yellow', 'green'];
  const rest = all.filter((c) => c !== p1Col);
  return [p1Col, rest[0], rest[1], rest[2]];
}
