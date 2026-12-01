// Gardenbloom boot: canvas, game loop, ?shot=1..4 showcase states for screenshots.
import { newGame, shotState } from './state.js';
import { draw } from './render.js';
import { bindInput } from './input.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const shot = new URLSearchParams(location.search).get('shot');
const g = shot ? shotState(Number(shot)) : newGame();
const mouse = shot ? { x: 420, y: 300 } : { x: -100, y: -100 };
bindInput(canvas, g, mouse);

function frame() {
  if (g.splash) { g.splash.t++; if (g.splash.t > 22) g.splash = null; }
  draw(ctx, g, mouse);
  requestAnimationFrame(frame);
}
frame();
