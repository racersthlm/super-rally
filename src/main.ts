import { RallyGame } from './game';

const glCanvas = document.getElementById('gl-canvas') as HTMLCanvasElement | null;
const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
const overlay = document.getElementById('ui-overlay') as HTMLElement | null;

if (!glCanvas || !canvas || !overlay) {
  throw new Error('Missing #gl-canvas, #game-canvas, or #ui-overlay root elements');
}

new RallyGame(glCanvas, canvas, overlay);
