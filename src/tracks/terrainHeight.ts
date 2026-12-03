import { BiomeType, WORLD_HEIGHT, WORLD_WIDTH } from '../types';

/**
 * Smooth, continuous analytical 3D terrain heightfield per rally biome!
 * Shared identically between 3D terrain displacement, barriers, bridges, props, cars, and slope physics.
 * Coordinates: x in [0..WORLD_WIDTH], y (3D Z) in [0..WORLD_HEIGHT].
 */
export function sampleTerrainHeight(biome: BiomeType, x: number, y: number): number {
  // Normalized coordinates u in [0..1] (West->East), v in [0..1] (North->South)
  const u = x / WORLD_WIDTH;
  const v = y / WORLD_HEIGHT;

  // Smooth fade near outer skirt edges so distant mountains sit cleanly
  const edgeFade =
    Math.max(0, Math.min(1, 1.4 - Math.hypot((u - 0.5) * 1.45, (v - 0.5) * 1.45)));

  let h = 0;

  switch (biome) {
    case 'alpine': {
      // Sweeping Alpine climb up the northern mountain ridge + dramatic rollercoaster switchbacks!
      const northClimb = (1 - v) * 62;
      const ridgeWave = Math.sin(u * Math.PI * 2.6 + 0.5) * 19 * (0.45 + 0.55 * (1 - v));
      const valleyDip = -Math.exp(-((u - 0.22) ** 2 / 0.032 + (v - 0.44) ** 2 / 0.032)) * 24;
      const eastKnoll = Math.exp(-((u - 0.85) ** 2 / 0.036 + (v - 0.55) ** 2 / 0.036)) * 28;
      const southCrest = Math.exp(-((u - 0.52) ** 2 / 0.028 + (v - 0.82) ** 2 / 0.02)) * 20;
      h = Math.max(0, northClimb + ridgeWave + valleyDip + eastKnoll + southCrest + 8);
      break;
    }

    case 'forest': {
      // Rolling timberland hills with a deep sunken creek gully right under the central wooden bridge!
      const centerGully = -Math.exp(-((u - 0.5) ** 2 / 0.028 + (v - 0.52) ** 2 / 0.04)) * 24;
      const eastHill = Math.exp(-((u - 0.86) ** 2 / 0.045 + (v - 0.28) ** 2 / 0.06)) * 46;
      const westHill = Math.exp(-((u - 0.16) ** 2 / 0.045 + (v - 0.26) ** 2 / 0.06)) * 42;
      const southSwell = Math.sin(u * Math.PI * 2.4) * 15 * v;
      const roll = Math.sin(u * Math.PI * 3.4) * Math.cos(v * Math.PI * 2.4) * 13;
      h = Math.max(0, 24 + centerGully + eastHill + westHill + southSwell + roll);
      break;
    }

    case 'highland': {
      // Undulating misty Scottish highland hills plunging down into sunken river fords!
      const ridge = (1 - v) * 38 + Math.sin(u * Math.PI * 3.4) * 20;
      const eastFord = -Math.exp(-((u - 0.88) ** 2 / 0.025 + (v - 0.62) ** 2 / 0.032)) * 22;
      const westFord = -Math.exp(-((u - 0.14) ** 2 / 0.025 + (v - 0.36) ** 2 / 0.032)) * 22;
      const centralMoor = Math.exp(-((u - 0.5) ** 2 / 0.032 + (v - 0.25) ** 2 / 0.032)) * 32;
      h = Math.max(0, 20 + ridge + eastFord + westFord + centralMoor);
      break;
    }

    case 'canyon': {
      // Dramatic Red Rock mesas & steep rollercoaster desert switchbacks!
      const mesa = Math.sin(u * Math.PI * 2.8 - 0.4) * 24 + Math.cos(v * Math.PI * 2.6) * 20;
      const centerCanyon = -Math.exp(-((u - 0.5) ** 2 / 0.032 + (v - 0.54) ** 2 / 0.04)) * 32;
      const northRim = (1 - v) * 46;
      const westButte = Math.exp(-((u - 0.14) ** 2 / 0.032 + (v - 0.2) ** 2 / 0.036)) * 30;
      h = Math.max(0, 28 + mesa + centerCanyon + northRim + westButte);
      break;
    }

    case 'monte': {
      // Iconic Col de Turini Mountain Pass: steep 80-unit climb from valley tarmac to snowy alpine summit!
      const summitClimb = Math.pow(Math.max(0, 1 - v), 1.12) * 82;
      const switchbackSwell = Math.sin(u * Math.PI * 2.8) * 16 * (1 - v * 0.45);
      const eastShelf = Math.sin(v * Math.PI * 3.6) * 12;
      h = Math.max(0, 6 + summitClimb + switchbackSwell + eastShelf);
      break;
    }

    case 'rallycross': {
      // Rolling stadium amphitheater hills + sunken water-ford under the central bridge!
      const centerBasin = -Math.exp(-((u - 0.5) ** 2 / 0.028 + (v - 0.5) ** 2 / 0.036)) * 22;
      const eastBank = Math.exp(-((u - 0.88) ** 2 / 0.04 + (v - 0.48) ** 2 / 0.07)) * 38;
      const westBank = Math.exp(-((u - 0.13) ** 2 / 0.04 + (v - 0.45) ** 2 / 0.07)) * 36;
      const northCrest = Math.exp(-((u - 0.5) ** 2 / 0.065 + (v - 0.12) ** 2 / 0.024)) * 30;
      h = Math.max(0, 22 + centerBasin + eastBank + westBank + northCrest);
      break;
    }

    case 'sakura': {
      // Kyoto Mountain Touge: steep tiered hillside climb up to a temple ridge + fast plummeting downhill chute!
      const tougeClimb = Math.pow(Math.max(0, 1 - v), 1.15) * 86;
      const eastRidge = Math.exp(-((u - 0.84) ** 2 / 0.042 + (v - 0.34) ** 2 / 0.065)) * 42;
      const westGorge = -Math.exp(-((u - 0.24) ** 2 / 0.03 + (v - 0.54) ** 2 / 0.04)) * 26;
      const terraceWave = Math.sin(u * Math.PI * 3.0 + 0.4) * 14;
      h = Math.max(0, 12 + tougeClimb + eastRidge + westGorge + terraceWave);
      break;
    }

    case 'midnight': {
      // Tokyo Midnight Express: super-fast undulating coastal highway + dramatic elevated viaduct approach!
      const northOverpass = Math.exp(-((u - 0.5) ** 2 / 0.14 + (v - 0.14) ** 2 / 0.032)) * 38;
      const eastSlope = Math.sin(u * Math.PI * 2.2) * 14;
      const bayDip = -Math.exp(-((u - 0.5) ** 2 / 0.05 + (v - 0.52) ** 2 / 0.04)) * 18;
      const southStraight = Math.sin(u * Math.PI * 1.5) * 8 * v;
      h = Math.max(0, 16 + northOverpass + eastSlope + bayDip + southStraight);
      break;
    }

    case 'aurora': {
      // Lofoten Arctic Fjord: sheer coastal climb up frozen cliffs with plunging downhill crests!
      const fjordClimb = Math.pow(Math.max(0, 1 - v), 1.05) * 90;
      const twinPeaks =
        Math.exp(-((u - 0.2) ** 2 / 0.035 + (v - 0.22) ** 2 / 0.04)) * 38 +
        Math.exp(-((u - 0.82) ** 2 / 0.035 + (v - 0.24) ** 2 / 0.04)) * 44;
      const icyHollow = -Math.exp(-((u - 0.5) ** 2 / 0.03 + (v - 0.58) ** 2 / 0.04)) * 26;
      const swell = Math.cos(u * Math.PI * 3.2) * 12;
      h = Math.max(0, 10 + fjordClimb + twinPeaks + icyHollow + swell);
      break;
    }

    case 'sahara': {
      // Sahara Dune Blitz: giant sweeping wind-sculpted desert sand dune rollers for massive air crests!
      const dune1 = Math.sin(u * Math.PI * 3.4 + v * 1.4) * 26;
      const dune2 = Math.cos(v * Math.PI * 2.8 - u * 1.2) * 22;
      const northDune = Math.exp(-((u - 0.62) ** 2 / 0.06 + (v - 0.22) ** 2 / 0.04)) * 46;
      const oasisBasin = -Math.exp(-((u - 0.24) ** 2 / 0.032 + (v - 0.62) ** 2 / 0.032)) * 22;
      h = Math.max(0, 32 + dune1 + dune2 + northDune + oasisBasin);
      break;
    }

    case 'autumn': {
      // Vermont Maple Ridge: exhilarating rollercoaster Appalachian hills + central river valley under bridge!
      const northRidge = (1 - v) * 68;
      const coaster = Math.sin(u * Math.PI * 4.0) * 21;
      const creekValley = -Math.exp(-((u - 0.5) ** 2 / 0.028 + (v - 0.5) ** 2 / 0.036)) * 28;
      const eastBluff = Math.exp(-((u - 0.86) ** 2 / 0.04 + (v - 0.36) ** 2 / 0.05)) * 36;
      h = Math.max(0, 18 + northRidge + coaster + creekValley + eastBluff);
      break;
    }

    case 'volcano': {
      // Etna Volcano Descent: MONSTER 98-unit volcanic caldera climb on north rim & plunging corkscrew!
      const calderaRim = Math.pow(Math.max(0, 1 - v), 1.18) * 98;
      const westCone = Math.exp(-((u - 0.18) ** 2 / 0.045 + (v - 0.25) ** 2 / 0.05)) * 42;
      const craterPit = -Math.exp(-((u - 0.52) ** 2 / 0.042 + (v - 0.54) ** 2 / 0.045)) * 38;
      const lavaShelf = Math.sin(u * Math.PI * 2.6 - 0.6) * 18;
      h = Math.max(0, 16 + calderaRim + westCone + craterPit + lavaShelf);
      break;
    }

    case 'nordic': {
      // Jyväskylä 1000 Lakes: legendary Finnish rally rollercoaster jump crests at blistering speeds!
      const jumpRollers = Math.sin(u * Math.PI * 5.2) * 18 + Math.cos(v * Math.PI * 3.2) * 16;
      const northHill = Math.exp(-((u - 0.48) ** 2 / 0.07 + (v - 0.16) ** 2 / 0.035)) * 44;
      const lakeDip = -Math.exp(-((u - 0.8) ** 2 / 0.035 + (v - 0.56) ** 2 / 0.04)) * 22;
      const westCrest = Math.exp(-((u - 0.16) ** 2 / 0.04 + (v - 0.44) ** 2 / 0.05)) * 34;
      h = Math.max(0, 26 + jumpRollers + northHill + lakeDip + westCrest);
      break;
    }

    case 'jungle': {
      // Borneo Monsoon Jungle: steep misty canyon walls dropping into deep flooded river gorges!
      const canyonWalls =
        Math.exp(-((u - 0.14) ** 2 / 0.045 + (v - 0.32) ** 2 / 0.06)) * 56 +
        Math.exp(-((u - 0.86) ** 2 / 0.045 + (v - 0.36) ** 2 / 0.06)) * 58;
      const northSlope = (1 - v) * 44;
      const centralGorge = -Math.exp(-((u - 0.5) ** 2 / 0.035 + (v - 0.52) ** 2 / 0.048)) * 34;
      const ripple = Math.sin(u * Math.PI * 3.0) * Math.sin(v * Math.PI * 2.5) * 14;
      h = Math.max(0, 24 + canyonWalls + northSlope + centralGorge + ripple);
      break;
    }

    case 'mediterranean': {
      // Santorini Cliff Sprint: soaring white-cliff ocean terrace high on the north plunging down to the harbor!
      const cliffRise = Math.pow(Math.max(0, 1 - v), 1.08) * 84;
      const headland = Math.exp(-((u - 0.78) ** 2 / 0.05 + (v - 0.24) ** 2 / 0.045)) * 36;
      const harborCove = -Math.exp(-((u - 0.32) ** 2 / 0.04 + (v - 0.78) ** 2 / 0.035)) * 20;
      const coastalWave = Math.sin(u * Math.PI * 2.6) * 15;
      h = Math.max(0, 14 + cliffRise + headland + harborCove + coastalWave);
      break;
    }

    case 'glacier': {
      // Patagonia Glacier Peak: EXTREME 105-unit Andean ice mountain climb & glacial crevasse valley!
      const andeanClimb = Math.pow(Math.max(0, 1 - v), 1.22) * 105;
      const eastSpire = Math.exp(-((u - 0.86) ** 2 / 0.04 + (v - 0.22) ** 2 / 0.045)) * 46;
      const westSpire = Math.exp(-((u - 0.14) ** 2 / 0.04 + (v - 0.26) ** 2 / 0.045)) * 42;
      const crevasse = -Math.exp(-((u - 0.5) ** 2 / 0.026 + (v - 0.54) ** 2 / 0.04)) * 36;
      const ridge = Math.cos(u * Math.PI * 3.0) * 14;
      h = Math.max(0, 14 + andeanClimb + eastSpire + westSpire + crevasse + ridge);
      break;
    }

    case 'stadium': {
      // Razor-flat floodlit Rally Soccer stadium pitch!
      return 6;
    }
  }

  return Math.max(0, h) * edgeFade;
}

/** Sample forward slope (dh/ds), lateral bank slope, and hilltop crest curvature along heading angle */
export function sampleTerrainSlope(
  biome: BiomeType,
  x: number,
  y: number,
  angle: number,
): { height: number; forwardSlope: number; rightSlope: number; crestCurvature: number } {
  const fx = Math.cos(angle);
  const fy = Math.sin(angle);
  const rx = -fy;
  const ry = fx;
  const eps = 8.0;

  const hC = sampleTerrainHeight(biome, x, y);
  const hFwd = sampleTerrainHeight(biome, x + fx * eps, y + fy * eps);
  const hBack = sampleTerrainHeight(biome, x - fx * eps, y - fy * eps);
  const hRight = sampleTerrainHeight(biome, x + rx * eps, y + ry * eps);
  const hLeft = sampleTerrainHeight(biome, x - rx * eps, y - ry * eps);

  const forwardSlope = (hFwd - hBack) / (2 * eps);
  const rightSlope = (hRight - hLeft) / (2 * eps);
  // Positive crestCurvature (-d2h/ds2) when cresting a convex hilltop!
  const crestCurvature = (2 * hC - hFwd - hBack) / (eps * eps);

  return { height: hC, forwardSlope, rightSlope, crestCurvature };
}
