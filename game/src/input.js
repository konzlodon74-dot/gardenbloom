// Gardenbloom input: mouse clicks on beds/panel buttons, keyboard shortcuts.
import { CROPS, bedRect } from './config.js';
import { clickBed, endDay } from './crops.js';
import { UI } from './render.js';

const inside = (p, r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;

export function bindInput(canvas, g, mouse) {
  const pos = (e) => { const b = canvas.getBoundingClientRect(); return { x: (e.clientX - b.left) * (1024 / b.width), y: (e.clientY - b.top) * (640 / b.height) }; };
  canvas.addEventListener('mousemove', (e) => {
    const p = pos(e); mouse.x = p.x; mouse.y = p.y; g.hover = -1;
    for (let i = 0; i < g.beds.length; i++) if (inside(p, bedRect(i))) g.hover = i;
  });
  canvas.addEventListener('click', (e) => {
    const p = pos(e);
    if (inside(p, UI.endDay)) return endDay(g);
    if (inside(p, UI.can)) { g.tool = 'water'; g.message = 'Watering can in hand — click beds to water them.'; return; }
    for (const row of UI.seedRows) if (inside(p, row)) { g.tool = 'seed'; g.selected = row.crop; g.message = row.crop + ' seeds selected — click an empty bed to plant.'; return; }
    for (let i = 0; i < g.beds.length; i++) if (inside(p, bedRect(i))) return clickBed(g, i);
  });
  window.addEventListener('keydown', (e) => {
    const c = CROPS.find((x) => x.key === e.key);
    if (c) { g.tool = 'seed'; g.selected = c.id; g.message = c.name + ' seeds selected — click an empty bed to plant.'; }
    else if (e.key === 'w' || e.key === 'W') { g.tool = 'water'; g.message = 'Watering can in hand — click beds to water them.'; }
    else if (e.key === ' ') { e.preventDefault(); endDay(g); }
  });
}
