import { CtfArenaDefinition, SurfaceType } from '../types';

const DEFAULT_SPAWNS = [
  { x: 185, y: 165, angle: Math.atan2(400 - 165, 640 - 185) },
  { x: 1095, y: 165, angle: Math.atan2(400 - 165, 640 - 1095) },
  { x: 185, y: 635, angle: Math.atan2(400 - 635, 640 - 185) },
  { x: 1095, y: 635, angle: Math.atan2(400 - 635, 640 - 1095) },
];

export const CTF_ARENAS: CtfArenaDefinition[] = [
  // 1. Dustbowl Quarry — Desert red-rock canyon arena with mesas, shipping containers, oasis & sand tornado
  {
    id: 'ctf-dustbowl-quarry',
    name: 'Dustbowl Quarry',
    subtitle: 'Red-rock desert bowl with sandstone mesas, oasis crossing & roaming tornado',
    biome: 'canyon',
    weather: 'dust',
    hasTornado: true,
    baseSurface: SurfaceType.Gravel,
    featuredSurfaces: [SurfaceType.Gravel, SurfaceType.Tarmac, SurfaceType.Water, SurfaceType.Ramp],
    zones: [
      // Outer fast tarmac loop ring
      { x: 640, y: 400, radiusX: 505, radiusY: 280, surface: SurfaceType.Tarmac, shape: 'ring', innerFrac: 0.78 },
      // Central oasis water shallow crossing
      { x: 640, y: 400, radiusX: 115, radiusY: 78, surface: SurfaceType.Water, shape: 'ellipse' },
      // Mud flats on east and west quarry edges
      { x: 310, y: 400, radiusX: 95, radiusY: 72, surface: SurfaceType.Mud, shape: 'ellipse' },
      { x: 970, y: 400, radiusX: 95, radiusY: 72, surface: SurfaceType.Mud, shape: 'ellipse' },
      // Slick oil spills near north & south corners
      { x: 640, y: 155, radiusX: 48, radiusY: 26, surface: SurfaceType.Oil, shape: 'ellipse' },
      { x: 640, y: 645, radiusX: 48, radiusY: 26, surface: SurfaceType.Oil, shape: 'ellipse' },
    ],
    obstacles: [
      // 4 massive red-rock boulders framing the inner bowl
      { x: 425, y: 245, kind: 'boulder', radius: 34, height: 22, color: '#a84f2b' },
      { x: 855, y: 245, kind: 'boulder', radius: 34, height: 22, color: '#a84f2b' },
      { x: 425, y: 555, kind: 'boulder', radius: 34, height: 22, color: '#a84f2b' },
      { x: 855, y: 555, kind: 'boulder', radius: 34, height: 22, color: '#a84f2b' },
      // Angled quarry walls / shipping barriers
      { x: 255, y: 295, kind: 'barrier', radius: 38, halfW: 36, halfH: 11, angle: 0.45, height: 10, color: '#d97706' },
      { x: 1025, y: 295, kind: 'barrier', radius: 38, halfW: 36, halfH: 11, angle: -0.45, height: 10, color: '#d97706' },
      { x: 255, y: 505, kind: 'barrier', radius: 38, halfW: 36, halfH: 11, angle: -0.45, height: 10, color: '#b45309' },
      { x: 1025, y: 505, kind: 'barrier', radius: 38, halfW: 36, halfH: 11, angle: 0.45, height: 10, color: '#b45309' },
      // Bouncy pinball tire bumpers guarding the oasis approaches
      { x: 525, y: 400, kind: 'bumper', radius: 17, height: 7, color: '#facc15' },
      { x: 755, y: 400, kind: 'bumper', radius: 17, height: 7, color: '#facc15' },
      // Concrete mining pillars north & south
      { x: 545, y: 145, kind: 'pillar', radius: 16, height: 24, color: '#9ca3af' },
      { x: 735, y: 145, kind: 'pillar', radius: 16, height: 24, color: '#9ca3af' },
      { x: 545, y: 655, kind: 'pillar', radius: 16, height: 24, color: '#9ca3af' },
      { x: 735, y: 655, kind: 'pillar', radius: 16, height: 24, color: '#9ca3af' },
    ],
    ramps: [
      { x: 640, y: 270, angle: Math.PI * 0.5, halfLen: 22, halfWidth: 18, launchVz: 108 },
      { x: 640, y: 530, angle: -Math.PI * 0.5, halfLen: 22, halfWidth: 18, launchVz: 108 },
      { x: 355, y: 400, angle: 0, halfLen: 22, halfWidth: 18, launchVz: 105 },
      { x: 925, y: 400, angle: Math.PI, halfLen: 22, halfWidth: 18, launchVz: 105 },
    ],
    flagSpots: [
      { x: 640, y: 400 },
      { x: 200, y: 165 },
      { x: 1080, y: 165 },
      { x: 200, y: 635 },
      { x: 1080, y: 635 },
      { x: 640, y: 112 },
      { x: 640, y: 688 },
      { x: 160, y: 400 },
      { x: 1120, y: 400 },
      { x: 430, y: 135 },
      { x: 850, y: 135 },
      { x: 430, y: 665 },
      { x: 850, y: 665 },
      { x: 450, y: 400 },
      { x: 830, y: 400 },
      { x: 640, y: 210 },
      { x: 640, y: 590 },
    ],
    wrenchSpots: [
      { x: 325, y: 165 },
      { x: 955, y: 165 },
      { x: 325, y: 635 },
      { x: 955, y: 635 },
    ],
    spawns: DEFAULT_SPAWNS,
  },

  // 2. Neon Dockyard — Rain-soaked Tokyo midnight container port with container corridors & neon bumpers
  {
    id: 'ctf-neon-dockyard',
    name: 'Neon Dockyard',
    subtitle: 'Midnight rain shipping terminal with container corridors, neon bumpers & wet drift lanes',
    biome: 'midnight',
    weather: 'rain',
    baseSurface: SurfaceType.WetTarmac,
    featuredSurfaces: [SurfaceType.WetTarmac, SurfaceType.Tarmac, SurfaceType.Water, SurfaceType.Oil],
    zones: [
      // Dry covered warehouse tarmac avenues (cross shape)
      { x: 640, y: 400, radiusX: 540, radiusY: 56, surface: SurfaceType.Tarmac, shape: 'rect' },
      { x: 640, y: 400, radiusX: 68, radiusY: 310, surface: SurfaceType.Tarmac, shape: 'rect' },
      // Flooded rain puddles in the loading bays
      { x: 345, y: 225, radiusX: 92, radiusY: 55, surface: SurfaceType.Water, shape: 'ellipse' },
      { x: 935, y: 225, radiusX: 92, radiusY: 55, surface: SurfaceType.Water, shape: 'ellipse' },
      { x: 345, y: 575, radiusX: 92, radiusY: 55, surface: SurfaceType.Water, shape: 'ellipse' },
      { x: 935, y: 575, radiusX: 92, radiusY: 55, surface: SurfaceType.Water, shape: 'ellipse' },
      // Diesel oil slicks near docks
      { x: 475, y: 400, radiusX: 38, radiusY: 24, surface: SurfaceType.Oil, shape: 'ellipse' },
      { x: 805, y: 400, radiusX: 38, radiusY: 24, surface: SurfaceType.Oil, shape: 'ellipse' },
    ],
    obstacles: [
      // Brightly painted shipping container maze blocks
      { x: 425, y: 285, kind: 'barrier', radius: 46, halfW: 44, halfH: 13, angle: 0, height: 11, color: '#ef4444' },
      { x: 855, y: 285, kind: 'barrier', radius: 46, halfW: 44, halfH: 13, angle: 0, height: 11, color: '#06b6d4' },
      { x: 425, y: 515, kind: 'barrier', radius: 46, halfW: 44, halfH: 13, angle: 0, height: 11, color: '#f59e0b' },
      { x: 855, y: 515, kind: 'barrier', radius: 46, halfW: 44, halfH: 13, angle: 0, height: 11, color: '#10b981' },
      // Outer angled crane containers
      { x: 240, y: 400, kind: 'barrier', radius: 44, halfW: 13, halfH: 42, angle: 0, height: 11, color: '#ec4899' },
      { x: 1040, y: 400, kind: 'barrier', radius: 44, halfW: 13, halfH: 42, angle: 0, height: 11, color: '#3b82f6' },
      // Concrete dock gantry columns
      { x: 540, y: 175, kind: 'pillar', radius: 17, height: 28, color: '#64748b' },
      { x: 740, y: 175, kind: 'pillar', radius: 17, height: 28, color: '#64748b' },
      { x: 540, y: 625, kind: 'pillar', radius: 17, height: 28, color: '#64748b' },
      { x: 740, y: 625, kind: 'pillar', radius: 17, height: 28, color: '#64748b' },
      // Glowing cyan/magenta arcade pinball bumpers in the central plaza!
      { x: 555, y: 335, kind: 'bumper', radius: 16, height: 7, color: '#22d3ee' },
      { x: 725, y: 335, kind: 'bumper', radius: 16, height: 7, color: '#f472b6' },
      { x: 555, y: 465, kind: 'bumper', radius: 16, height: 7, color: '#f472b6' },
      { x: 725, y: 465, kind: 'bumper', radius: 16, height: 7, color: '#22d3ee' },
    ],
    ramps: [
      { x: 350, y: 400, angle: 0, halfLen: 22, halfWidth: 19, launchVz: 112 },
      { x: 930, y: 400, angle: Math.PI, halfLen: 22, halfWidth: 19, launchVz: 112 },
      { x: 640, y: 225, angle: Math.PI * 0.5, halfLen: 22, halfWidth: 19, launchVz: 110 },
      { x: 640, y: 575, angle: -Math.PI * 0.5, halfLen: 22, halfWidth: 19, launchVz: 110 },
    ],
    flagSpots: [
      { x: 640, y: 400 },
      { x: 165, y: 160 },
      { x: 1115, y: 160 },
      { x: 165, y: 640 },
      { x: 1115, y: 640 },
      { x: 640, y: 120 },
      { x: 640, y: 680 },
      { x: 148, y: 400 },
      { x: 1132, y: 400 },
      { x: 345, y: 175 },
      { x: 935, y: 175 },
      { x: 345, y: 625 },
      { x: 935, y: 625 },
      { x: 430, y: 400 },
      { x: 850, y: 400 },
      { x: 640, y: 295 },
      { x: 640, y: 505 },
    ],
    wrenchSpots: [
      { x: 280, y: 285 },
      { x: 1000, y: 285 },
      { x: 280, y: 515 },
      { x: 1000, y: 515 },
    ],
    spawns: DEFAULT_SPAWNS,
  },

  // 3. Glacier Crater — Arctic Aurora frozen ice basin with sweeping drifts, icebergs & glowing pylons
  {
    id: 'ctf-glacier-crater',
    name: 'Glacier Crater',
    subtitle: 'Northern Lights ice rink ringed by snowdrifts, glacial icebergs & aurora bumpers',
    biome: 'aurora',
    weather: 'snow',
    baseSurface: SurfaceType.Snow,
    featuredSurfaces: [SurfaceType.Snow, SurfaceType.Water, SurfaceType.Gravel, SurfaceType.Ramp],
    zones: [
      // Packed gravel speed rim around the perimeter so players can grip-sprint the outside
      { x: 640, y: 400, radiusX: 525, radiusY: 295, surface: SurfaceType.Gravel, shape: 'ring', innerFrac: 0.8 },
      // Frozen meltwater pools on the flanks
      { x: 380, y: 400, radiusX: 85, radiusY: 110, surface: SurfaceType.Water, shape: 'ellipse' },
      { x: 900, y: 400, radiusX: 85, radiusY: 110, surface: SurfaceType.Water, shape: 'ellipse' },
      // Central wet-tarmac/black-ice mirror pad
      { x: 640, y: 400, radiusX: 125, radiusY: 85, surface: SurfaceType.WetTarmac, shape: 'ellipse' },
    ],
    obstacles: [
      // Towering crystalline glacial boulders
      { x: 495, y: 235, kind: 'boulder', radius: 32, height: 24, color: '#93c5fd' },
      { x: 785, y: 235, kind: 'boulder', radius: 32, height: 24, color: '#93c5fd' },
      { x: 495, y: 565, kind: 'boulder', radius: 32, height: 24, color: '#bae6fd' },
      { x: 785, y: 565, kind: 'boulder', radius: 32, height: 24, color: '#bae6fd' },
      { x: 260, y: 315, kind: 'boulder', radius: 28, height: 20, color: '#7dd3fc' },
      { x: 1020, y: 485, kind: 'boulder', radius: 28, height: 20, color: '#7dd3fc' },
      { x: 260, y: 485, kind: 'boulder', radius: 28, height: 20, color: '#7dd3fc' },
      { x: 1020, y: 315, kind: 'boulder', radius: 28, height: 20, color: '#7dd3fc' },
      // Bouncy Aurora Emerald Bumpers forming a diamond around center!
      { x: 640, y: 265, kind: 'bumper', radius: 18, height: 7, color: '#34d399' },
      { x: 640, y: 535, kind: 'bumper', radius: 18, height: 7, color: '#34d399' },
      { x: 485, y: 400, kind: 'bumper', radius: 18, height: 7, color: '#22d3ee' },
      { x: 795, y: 400, kind: 'bumper', radius: 18, height: 7, color: '#22d3ee' },
      // Arctic research station barriers
      { x: 640, y: 135, kind: 'barrier', radius: 42, halfW: 40, halfH: 10, angle: 0, height: 9, color: '#e2e8f0' },
      { x: 640, y: 665, kind: 'barrier', radius: 42, halfW: 40, halfH: 10, angle: 0, height: 9, color: '#e2e8f0' },
    ],
    ramps: [
      { x: 560, y: 325, angle: Math.PI * 0.25, halfLen: 21, halfWidth: 17, launchVz: 114 },
      { x: 720, y: 325, angle: Math.PI * 0.75, halfLen: 21, halfWidth: 17, launchVz: 114 },
      { x: 560, y: 475, angle: -Math.PI * 0.25, halfLen: 21, halfWidth: 17, launchVz: 114 },
      { x: 720, y: 475, angle: -Math.PI * 0.75, halfLen: 21, halfWidth: 17, launchVz: 114 },
    ],
    flagSpots: [
      { x: 640, y: 400 },
      { x: 180, y: 165 },
      { x: 1100, y: 165 },
      { x: 180, y: 635 },
      { x: 1100, y: 635 },
      { x: 165, y: 400 },
      { x: 1115, y: 400 },
      { x: 375, y: 155 },
      { x: 905, y: 155 },
      { x: 375, y: 645 },
      { x: 905, y: 645 },
      { x: 640, y: 205 },
      { x: 640, y: 595 },
      { x: 380, y: 400 },
      { x: 900, y: 400 },
      { x: 545, y: 108 },
      { x: 735, y: 692 },
    ],
    wrenchSpots: [
      { x: 440, y: 120 },
      { x: 840, y: 120 },
      { x: 440, y: 680 },
      { x: 840, y: 680 },
    ],
    spawns: DEFAULT_SPAWNS,
  },

  // 4. Monsoon Ruins — Flooded Borneo jungle temple courtyard with ancient pillars, mud swamps & rivers
  {
    id: 'ctf-monsoon-ruins',
    name: 'Monsoon Ruins',
    subtitle: 'Flooded jungle temple courtyard with mossy pillars, deep mud traps & river sprints',
    biome: 'jungle',
    weather: 'rain',
    baseSurface: SurfaceType.Gravel,
    featuredSurfaces: [SurfaceType.Mud, SurfaceType.Water, SurfaceType.Gravel, SurfaceType.Tarmac],
    zones: [
      // Ancient stone flagstone courtyard in center
      { x: 640, y: 400, radiusX: 165, radiusY: 120, surface: SurfaceType.Tarmac, shape: 'rect' },
      // Flooded river cutting diagonally across the courtyard
      { x: 460, y: 230, radiusX: 130, radiusY: 60, angle: 0.45, surface: SurfaceType.Water, shape: 'ellipse' },
      { x: 820, y: 570, radiusX: 130, radiusY: 60, angle: 0.45, surface: SurfaceType.Water, shape: 'ellipse' },
      // Deep jungle mud bogs
      { x: 820, y: 230, radiusX: 125, radiusY: 68, angle: -0.35, surface: SurfaceType.Mud, shape: 'ellipse' },
      { x: 460, y: 570, radiusX: 125, radiusY: 68, angle: -0.35, surface: SurfaceType.Mud, shape: 'ellipse' },
      { x: 205, y: 400, radiusX: 75, radiusY: 95, surface: SurfaceType.Mud, shape: 'ellipse' },
      { x: 1075, y: 400, radiusX: 75, radiusY: 95, surface: SurfaceType.Mud, shape: 'ellipse' },
    ],
    obstacles: [
      // Ancient temple stone columns ringing the central altar
      { x: 515, y: 310, kind: 'pillar', radius: 19, height: 28, color: '#78716c' },
      { x: 765, y: 310, kind: 'pillar', radius: 19, height: 28, color: '#78716c' },
      { x: 515, y: 490, kind: 'pillar', radius: 19, height: 28, color: '#78716c' },
      { x: 765, y: 490, kind: 'pillar', radius: 19, height: 28, color: '#78716c' },
      // Ruined temple stone walls
      { x: 325, y: 290, kind: 'barrier', radius: 42, halfW: 38, halfH: 12, angle: -0.5, height: 11, color: '#57534e' },
      { x: 955, y: 290, kind: 'barrier', radius: 42, halfW: 38, halfH: 12, angle: 0.5, height: 11, color: '#57534e' },
      { x: 325, y: 510, kind: 'barrier', radius: 42, halfW: 38, halfH: 12, angle: 0.5, height: 11, color: '#57534e' },
      { x: 955, y: 510, kind: 'barrier', radius: 42, halfW: 38, halfH: 12, angle: -0.5, height: 11, color: '#57534e' },
      // Mossy boulders around outer edges
      { x: 640, y: 145, kind: 'boulder', radius: 28, height: 20, color: '#4d7c0f' },
      { x: 640, y: 655, kind: 'boulder', radius: 28, height: 20, color: '#4d7c0f' },
      // Golden temple totem bumpers
      { x: 350, y: 400, kind: 'bumper', radius: 17, height: 8, color: '#f59e0b' },
      { x: 930, y: 400, kind: 'bumper', radius: 17, height: 8, color: '#f59e0b' },
    ],
    ramps: [
      { x: 640, y: 250, angle: Math.PI * 0.5, halfLen: 22, halfWidth: 18, launchVz: 110 },
      { x: 640, y: 550, angle: -Math.PI * 0.5, halfLen: 22, halfWidth: 18, launchVz: 110 },
      { x: 435, y: 400, angle: 0, halfLen: 22, halfWidth: 18, launchVz: 108 },
      { x: 845, y: 400, angle: Math.PI, halfLen: 22, halfWidth: 18, launchVz: 108 },
    ],
    flagSpots: [
      { x: 640, y: 400 },
      { x: 175, y: 160 },
      { x: 1105, y: 160 },
      { x: 175, y: 640 },
      { x: 1105, y: 640 },
      { x: 485, y: 135 },
      { x: 795, y: 135 },
      { x: 485, y: 665 },
      { x: 795, y: 665 },
      { x: 175, y: 400 },
      { x: 1105, y: 400 },
      { x: 290, y: 400 },
      { x: 990, y: 400 },
      { x: 640, y: 310 },
      { x: 640, y: 490 },
      { x: 365, y: 185 },
      { x: 915, y: 615 },
    ],
    wrenchSpots: [
      { x: 560, y: 215 },
      { x: 720, y: 215 },
      { x: 560, y: 585 },
      { x: 720, y: 585 },
    ],
    spawns: DEFAULT_SPAWNS,
  },

  // 5. Caldera Bowl — Volcanic Etna crater with obsidian spires, magma bumpers & high-speed tarmac rim
  {
    id: 'ctf-caldera-bowl',
    name: 'Caldera Bowl',
    subtitle: 'Volcanic crater amphitheater with obsidian rocks, rising ash & explosive magma bumpers',
    biome: 'volcano',
    weather: 'ash',
    baseSurface: SurfaceType.Gravel,
    featuredSurfaces: [SurfaceType.Tarmac, SurfaceType.Gravel, SurfaceType.Oil, SurfaceType.Ramp],
    zones: [
      // Blazing tarmac speed ring around the crater edge
      { x: 640, y: 400, radiusX: 520, radiusY: 290, surface: SurfaceType.Tarmac, shape: 'ring', innerFrac: 0.72 },
      // Scorched basalt center circle
      { x: 640, y: 400, radiusX: 110, radiusY: 110, surface: SurfaceType.Tarmac, shape: 'ellipse' },
      // Tar/oil vents around the inner crater floor
      { x: 455, y: 315, radiusX: 46, radiusY: 32, surface: SurfaceType.Oil, shape: 'ellipse' },
      { x: 825, y: 485, radiusX: 46, radiusY: 32, surface: SurfaceType.Oil, shape: 'ellipse' },
      { x: 825, y: 315, radiusX: 46, radiusY: 32, surface: SurfaceType.Oil, shape: 'ellipse' },
      { x: 455, y: 485, radiusX: 46, radiusY: 32, surface: SurfaceType.Oil, shape: 'ellipse' },
    ],
    obstacles: [
      // Huge dark volcanic obsidian boulders
      { x: 340, y: 230, kind: 'boulder', radius: 34, height: 24, color: '#292524' },
      { x: 940, y: 230, kind: 'boulder', radius: 34, height: 24, color: '#292524' },
      { x: 340, y: 570, kind: 'boulder', radius: 34, height: 24, color: '#292524' },
      { x: 940, y: 570, kind: 'boulder', radius: 34, height: 24, color: '#292524' },
      { x: 640, y: 175, kind: 'boulder', radius: 30, height: 22, color: '#44403c' },
      { x: 640, y: 625, kind: 'boulder', radius: 30, height: 22, color: '#44403c' },
      // Glowing molten-orange bouncy magma bumpers ringing the crater!
      { x: 525, y: 295, kind: 'bumper', radius: 18, height: 7, color: '#ff5722' },
      { x: 755, y: 295, kind: 'bumper', radius: 18, height: 7, color: '#ff5722' },
      { x: 525, y: 505, kind: 'bumper', radius: 18, height: 7, color: '#ff5722' },
      { x: 755, y: 505, kind: 'bumper', radius: 18, height: 7, color: '#ff5722' },
      { x: 255, y: 400, kind: 'bumper', radius: 18, height: 7, color: '#fb923c' },
      { x: 1025, y: 400, kind: 'bumper', radius: 18, height: 7, color: '#fb923c' },
      // Basalt blast walls
      { x: 430, y: 400, kind: 'barrier', radius: 36, halfW: 11, halfH: 34, angle: 0, height: 9, color: '#57534e' },
      { x: 850, y: 400, kind: 'barrier', radius: 36, halfW: 11, halfH: 34, angle: 0, height: 9, color: '#57534e' },
    ],
    ramps: [
      { x: 520, y: 400, angle: 0, halfLen: 22, halfWidth: 18, launchVz: 118 },
      { x: 760, y: 400, angle: Math.PI, halfLen: 22, halfWidth: 18, launchVz: 118 },
      { x: 640, y: 295, angle: Math.PI * 0.5, halfLen: 22, halfWidth: 18, launchVz: 118 },
      { x: 640, y: 505, angle: -Math.PI * 0.5, halfLen: 22, halfWidth: 18, launchVz: 118 },
    ],
    flagSpots: [
      { x: 640, y: 400 },
      { x: 180, y: 155 },
      { x: 1100, y: 155 },
      { x: 180, y: 645 },
      { x: 1100, y: 645 },
      { x: 155, y: 400 },
      { x: 1125, y: 400 },
      { x: 475, y: 135 },
      { x: 805, y: 135 },
      { x: 475, y: 665 },
      { x: 805, y: 665 },
      { x: 345, y: 400 },
      { x: 935, y: 400 },
      { x: 640, y: 98 },
      { x: 640, y: 702 },
      { x: 550, y: 215 },
      { x: 730, y: 585 },
    ],
    wrenchSpots: [
      { x: 255, y: 280 },
      { x: 1025, y: 280 },
      { x: 255, y: 520 },
      { x: 1025, y: 520 },
    ],
    spawns: DEFAULT_SPAWNS,
  },

  // 6. Timber Yard Rallycross — Autumn Vermont sawmill stadium with timber barriers, mud pits & mega jumps
  {
    id: 'ctf-timber-yard',
    name: 'Timber Yard',
    subtitle: 'Golden autumn rallycross stadium with log-stack walls, mud bogs & mega crest jumps',
    biome: 'autumn',
    weather: 'clear',
    baseSurface: SurfaceType.Gravel,
    featuredSurfaces: [SurfaceType.Tarmac, SurfaceType.Gravel, SurfaceType.Mud, SurfaceType.Water],
    zones: [
      // Tarmac X-crossway cutting corner-to-corner
      { x: 640, y: 400, radiusX: 460, radiusY: 42, angle: 0.48, surface: SurfaceType.Tarmac, shape: 'rect' },
      { x: 640, y: 400, radiusX: 460, radiusY: 42, angle: -0.48, surface: SurfaceType.Tarmac, shape: 'rect' },
      // Sawmill creek pond on north & south
      { x: 640, y: 175, radiusX: 115, radiusY: 56, surface: SurfaceType.Water, shape: 'ellipse' },
      { x: 640, y: 625, radiusX: 115, radiusY: 56, surface: SurfaceType.Water, shape: 'ellipse' },
      // Deep logging mud pits east & west
      { x: 275, y: 400, radiusX: 100, radiusY: 88, surface: SurfaceType.Mud, shape: 'ellipse' },
      { x: 1005, y: 400, radiusX: 100, radiusY: 88, surface: SurfaceType.Mud, shape: 'ellipse' },
    ],
    obstacles: [
      // Stacked timber log-wall barriers
      { x: 465, y: 225, kind: 'barrier', radius: 44, halfW: 42, halfH: 12, angle: 0.25, height: 10, color: '#92400e' },
      { x: 815, y: 225, kind: 'barrier', radius: 44, halfW: 42, halfH: 12, angle: -0.25, height: 10, color: '#92400e' },
      { x: 465, y: 575, kind: 'barrier', radius: 44, halfW: 42, halfH: 12, angle: -0.25, height: 10, color: '#78350f' },
      { x: 815, y: 575, kind: 'barrier', radius: 44, halfW: 42, halfH: 12, angle: 0.25, height: 10, color: '#78350f' },
      // Sawmill concrete silos / pillars
      { x: 350, y: 315, kind: 'pillar', radius: 20, height: 26, color: '#b45309' },
      { x: 930, y: 315, kind: 'pillar', radius: 20, height: 26, color: '#b45309' },
      { x: 350, y: 485, kind: 'pillar', radius: 20, height: 26, color: '#b45309' },
      { x: 930, y: 485, kind: 'pillar', radius: 20, height: 26, color: '#b45309' },
      // Tractor tire bumpers near the central X-junction!
      { x: 540, y: 400, kind: 'bumper', radius: 17, height: 7, color: '#facc15' },
      { x: 740, y: 400, kind: 'bumper', radius: 17, height: 7, color: '#facc15' },
      { x: 640, y: 310, kind: 'bumper', radius: 17, height: 7, color: '#ef4444' },
      { x: 640, y: 490, kind: 'bumper', radius: 17, height: 7, color: '#ef4444' },
    ],
    ramps: [
      { x: 255, y: 245, angle: 0.48, halfLen: 22, halfWidth: 18, launchVz: 112 },
      { x: 1025, y: 245, angle: Math.PI - 0.48, halfLen: 22, halfWidth: 18, launchVz: 112 },
      { x: 255, y: 555, angle: -0.48, halfLen: 22, halfWidth: 18, launchVz: 112 },
      { x: 1025, y: 555, angle: Math.PI + 0.48, halfLen: 22, halfWidth: 18, launchVz: 112 },
    ],
    flagSpots: [
      { x: 640, y: 400 },
      { x: 175, y: 155 },
      { x: 1105, y: 155 },
      { x: 175, y: 645 },
      { x: 1105, y: 645 },
      { x: 640, y: 120 },
      { x: 640, y: 680 },
      { x: 160, y: 400 },
      { x: 1120, y: 400 },
      { x: 430, y: 400 },
      { x: 850, y: 400 },
      { x: 640, y: 235 },
      { x: 640, y: 565 },
      { x: 350, y: 145 },
      { x: 930, y: 145 },
      { x: 350, y: 655 },
      { x: 930, y: 655 },
    ],
    wrenchSpots: [
      { x: 495, y: 315 },
      { x: 785, y: 315 },
      { x: 495, y: 485 },
      { x: 785, y: 485 },
    ],
    spawns: DEFAULT_SPAWNS,
  },
];

/** Dedicated flat floodlit stadium pitch for 2v2 / 1v1 Rally Soccer! */
export const SOCCER_ARENA: CtfArenaDefinition = {
  id: 'arena-rally-soccer',
  name: 'Super Rally Pitch',
  subtitle: 'Floodlit stadium turf with 2v2 goals, corner launch ramps & giant physics soccer ball',
  biome: 'stadium',
  weather: 'clear',
  isSoccerPitch: true,
  goalHalfWidth: 112,
  baseSurface: SurfaceType.Tarmac,
  featuredSurfaces: [SurfaceType.Tarmac, SurfaceType.Gravel, SurfaceType.Ramp],
  zones: [
    // Soft gravel runoff wings along north & south sidelines
    { x: 640, y: 84, radiusX: 480, radiusY: 28, surface: SurfaceType.Gravel, shape: 'rect' },
    { x: 640, y: 716, radiusX: 480, radiusY: 28, surface: SurfaceType.Gravel, shape: 'rect' },
  ],
  obstacles: [],
  ramps: [
    // 4 angled corner launch ramps for aerial volleys!
    { x: 255, y: 175, angle: 0.45, halfLen: 20, halfWidth: 16, launchVz: 108 },
    { x: 1025, y: 175, angle: Math.PI - 0.45, halfLen: 20, halfWidth: 16, launchVz: 108 },
    { x: 255, y: 625, angle: -0.45, halfLen: 20, halfWidth: 16, launchVz: 108 },
    { x: 1025, y: 625, angle: Math.PI + 0.45, halfLen: 20, halfWidth: 16, launchVz: 108 },
  ],
  flagSpots: [
    { x: 640, y: 400 },
    { x: 340, y: 240 },
    { x: 940, y: 240 },
    { x: 340, y: 560 },
    { x: 940, y: 560 },
  ],
  wrenchSpots: [
    { x: 640, y: 160 },
    { x: 640, y: 640 },
  ],
  // Symmetric 2v2 kickoff formation: Cars 0 & 2 (Red Team) on West facing East; Cars 1 & 3 (Blue Team) on East facing West!
  spawns: [
    { x: 360, y: 315, angle: 0 },
    { x: 920, y: 315, angle: Math.PI },
    { x: 280, y: 485, angle: 0 },
    { x: 1000, y: 485, angle: Math.PI },
  ],
};

/** Dedicated 4-Lane Floodlit Quarter-Mile Drag Strip for the Drag Racing Contest! */
export const DRAG_STRIP_ARENA: CtfArenaDefinition = {
  id: 'arena-drag-strip',
  name: 'Thunder Mile Dragway',
  subtitle: '4-lane VHT-prepped quarter-mile strip · Nail the RPM launch zone & time every Spacebar gear shift!',
  biome: 'stadium',
  weather: 'clear',
  isDragStrip: true,
  dragStartX: 118,
  dragFinishX: 1188,
  baseSurface: SurfaceType.Tarmac,
  featuredSurfaces: [SurfaceType.Tarmac],
  zones: [
    // Gravel runoff shoulders outside the 4 paved drag lanes
    { x: 640, y: 115, radiusX: 600, radiusY: 70, surface: SurfaceType.Gravel, shape: 'rect' },
    { x: 640, y: 685, radiusX: 600, radiusY: 70, surface: SurfaceType.Gravel, shape: 'rect' },
  ],
  obstacles: [],
  ramps: [],
  flagSpots: [{ x: 640, y: 400 }],
  wrenchSpots: [],
  // 4 parallel side-by-side drag lanes nose-to-nose behind the Staging Line (x = 118)!
  spawns: [
    { x: 118, y: 265, angle: 0 },
    { x: 118, y: 355, angle: 0 },
    { x: 118, y: 445, angle: 0 },
    { x: 118, y: 535, angle: 0 },
  ],
};
