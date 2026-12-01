// Gardenbloom renderer: sky, beds as the hero, plants per stage, calendar, inventory, watering can.
import { CROPS, PANEL, bedRect, seasonOf, dateLabel, DAYS_PER_SEASON } from './config.js';
import { cropById, stageOf, harvestValue } from './crops.js';

export const UI = { endDay: { x: 872, y: 14, w: 138, h: 40 }, can: { x: PANEL.x + 14, y: PANEL.y + 58, w: 228, h: 64 }, seedRows: [], harvestRows: [] };

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function txt(ctx, s, x, y, size, color, bold, align) {
  ctx.fillStyle = color; ctx.font = (bold ? 'bold ' : '') + size + 'px system-ui, sans-serif';
  ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}

export function drawPlant(ctx, bed, cx, cy, s) {
  const c = cropById(bed.crop), st = stageOf(bed);
  ctx.fillStyle = c.leaf;
  if (st === 0) { // seed: three pale dots in the soil
    ctx.fillStyle = '#e8d8a8';
    for (const dx of [-12, 0, 12]) { ctx.beginPath(); ctx.arc(cx + dx * s, cy + 8 * s, 3.4 * s, 0, 7); ctx.fill(); }
    return;
  }
  const h = [0, 14, 26, 34][st] * s;
  ctx.strokeStyle = c.leaf; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(cx, cy + 12 * s); ctx.lineTo(cx, cy + 12 * s - h); ctx.stroke();
  const leaf = (dx, dy, r) => { ctx.beginPath(); ctx.ellipse(cx + dx * s, cy + dy * s, r * s, r * 0.55 * s, dx > 0 ? -0.6 : 0.6, 0, 7); ctx.fill(); };
  leaf(-8, 12 - h / s + 6, 8); leaf(8, 12 - h / s + 6, 8);
  if (st >= 2) { leaf(-10, 2, 9); leaf(10, 2, 9); }
  if (st === 3) { // fruit, recognisable per crop
    ctx.fillStyle = c.fruit;
    if (bed.crop === 'carrot') { for (const dx of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(cx + (dx - 4) * s, cy + 6 * s); ctx.lineTo(cx + (dx + 4) * s, cy + 6 * s); ctx.lineTo(cx + dx * s, cy + 20 * s); ctx.fill(); } }
    else if (bed.crop === 'pumpkin') { ctx.beginPath(); ctx.ellipse(cx, cy + 10 * s, 16 * s, 12 * s, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#e65100'; ctx.lineWidth = 1.6 * s; for (const dx of [-8, 0, 8]) { ctx.beginPath(); ctx.ellipse(cx + dx * s, cy + 10 * s, 5 * s, 11 * s, 0, 0, 7); ctx.stroke(); } }
    else { for (const [dx, dy] of [[-11, -2], [0, -12], [11, -2], [-5, 6], [6, 6]]) { ctx.beginPath(); ctx.arc(cx + dx * s, cy + dy * s, 5.5 * s, 0, 7); ctx.fill(); } }
    txt(ctx, 'RIPE!', cx, cy - 30 * s, 10 * s, '#fff59d', true, 'center');
  }
}

export function drawWateringCan(ctx, x, y, s, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0); ctx.scale(s, s);
  ctx.fillStyle = '#29b6f6'; rr(ctx, -16, -8, 34, 26, 6); ctx.fill();
  ctx.fillStyle = '#0288d1'; ctx.fillRect(-16, 12, 34, 6);
  ctx.beginPath(); ctx.moveTo(18, -4); ctx.lineTo(38, -14); ctx.lineTo(40, -8); ctx.lineTo(20, 4); ctx.fill();
  ctx.beginPath(); ctx.ellipse(40, -11, 5, 7, 0.5, 0, 7); ctx.fill();
  ctx.strokeStyle = '#0288d1'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(-2, -12, 11, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-26, -8); ctx.stroke();
  ctx.restore();
}

function drawBed(ctx, g, i) {
  const r = bedRect(i), bed = g.beds[i];
  ctx.fillStyle = '#8d6e63'; rr(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 8, 8); ctx.fill();
  ctx.fillStyle = bed.watered ? '#4e342e' : '#795548'; rr(ctx, r.x, r.y, r.w, r.h, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2;
  for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(r.x + 6, r.y + (r.h / 3) * k); ctx.lineTo(r.x + r.w - 6, r.y + (r.h / 3) * k); ctx.stroke(); }
  if (bed.crop) {
    drawPlant(ctx, bed, r.x + r.w / 2 - 22, r.y + r.h / 2 - 4, 0.9);
    drawPlant(ctx, bed, r.x + r.w / 2 + 22, r.y + r.h / 2 + 2, 0.8);
    const c = cropById(bed.crop);
    txt(ctx, c.name + ' ' + bed.age + '/' + c.days + 'd', r.x + r.w / 2, r.y + r.h - 10, 10, '#ffe0b2', true, 'center');
  } else txt(ctx, 'empty bed', r.x + r.w / 2, r.y + r.h / 2, 11, 'rgba(255,255,255,.45)', false, 'center');
  if (bed.watered) txt(ctx, '💧', r.x + r.w - 12, r.y + 12, 13, '#fff', false, 'center');
  if (g.hover === i) { ctx.strokeStyle = '#fff59d'; ctx.lineWidth = 3; rr(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 8, 8); ctx.stroke(); }
}

function drawPanel(ctx, g) {
  const s = seasonOf(g.dayCount);
  ctx.fillStyle = 'rgba(255,252,240,.96)'; rr(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h, 12); ctx.fill();
  // Season calendar card
  ctx.fillStyle = s.accent; rr(ctx, PANEL.x + 12, PANEL.y + 10, PANEL.w - 24, 40, 8); ctx.fill();
  txt(ctx, '📅 ' + s.name + ' · Day ' + ((g.dayCount % DAYS_PER_SEASON) + 1) + ' of ' + DAYS_PER_SEASON + ' · ' + dateLabel(g.dayCount), PANEL.x + PANEL.w / 2, PANEL.y + 30, 15, '#263238', true, 'center');
  // Watering can tool (in hand when selected)
  const canSel = g.tool === 'water';
  ctx.fillStyle = canSel ? '#b3e5fc' : '#eceff1'; rr(ctx, UI.can.x, UI.can.y, UI.can.w, UI.can.h, 10); ctx.fill();
  if (canSel) { ctx.strokeStyle = '#0288d1'; ctx.lineWidth = 3; rr(ctx, UI.can.x, UI.can.y, UI.can.w, UI.can.h, 10); ctx.stroke(); }
  drawWateringCan(ctx, UI.can.x + 48, UI.can.y + 34, 1.05, canSel ? -0.35 : 0);
  txt(ctx, 'Watering Can', UI.can.x + 100, UI.can.y + 22, 15, '#263238', true);
  txt(ctx, canSel ? 'IN HAND — click beds to water' : 'press W or click to hold', UI.can.x + 100, UI.can.y + 44, 11, '#546e7a');
  // Seed inventory
  txt(ctx, 'SEED INVENTORY (keys 1-4)', PANEL.x + 14, PANEL.y + 140, 12, '#37474f', true);
  UI.seedRows = [];
  CROPS.forEach((c, idx) => {
    const y = PANEL.y + 152 + idx * 44, sel = g.tool === 'seed' && g.selected === c.id;
    UI.seedRows.push({ x: PANEL.x + 12, y, w: PANEL.w - 24, h: 40, crop: c.id });
    ctx.fillStyle = sel ? '#dcedc8' : '#f5f5f5'; rr(ctx, PANEL.x + 12, y, PANEL.w - 24, 40, 8); ctx.fill();
    if (sel) { ctx.strokeStyle = '#558b2f'; ctx.lineWidth = 2.5; rr(ctx, PANEL.x + 12, y, PANEL.w - 24, 40, 8); ctx.stroke(); }
    drawPlant(ctx, { crop: c.id, age: c.days }, PANEL.x + 34, y + 16, 0.62);
    txt(ctx, c.key + ' ' + c.name, PANEL.x + 58, y + 13, 13, '#263238', true);
    txt(ctx, c.days + ' days · sells ' + harvestValue(c.id, g.dayCount) + (s.name === c.favSeason ? ' (+50% ' + s.name + '!)' : ' · loves ' + c.favSeason), PANEL.x + 58, y + 29, 10, '#607d8b');
    txt(ctx, 'x' + g.seeds[c.id], PANEL.x + PANEL.w - 26, y + 20, 15, '#33691e', true, 'right');
  });
  // Harvest inventory
  const hy = PANEL.y + 340;
  txt(ctx, 'HARVEST INVENTORY', PANEL.x + 14, hy, 12, '#37474f', true);
  CROPS.forEach((c, idx) => {
    const y = hy + 10 + idx * 26;
    drawPlant(ctx, { crop: c.id, age: c.days }, PANEL.x + 28, y + 8, 0.5);
    txt(ctx, c.name, PANEL.x + 48, y + 10, 12, '#263238');
    txt(ctx, 'x' + g.harvest[c.id], PANEL.x + PANEL.w - 26, y + 10, 13, '#e65100', true, 'right');
  });
  txt(ctx, 'Seasons turn every 7 days.', PANEL.x + PANEL.w / 2, PANEL.y + PANEL.h - 14, 10, '#90a4ae', false, 'center');
}

export function draw(ctx, g, mouse) {
  const s = seasonOf(g.dayCount);
  ctx.fillStyle = s.sky; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = s.grass; ctx.fillRect(0, 96, 1024, 544);
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  for (const [x, y] of [[120, 40], [420, 28], [640, 46]]) { ctx.beginPath(); ctx.ellipse(x, y, 42, 14, 0, 0, 7); ctx.fill(); }
  // Header
  ctx.fillStyle = '#2e4a22'; ctx.fillRect(0, 0, 1024, 68);
  txt(ctx, '🌻 Gardenbloom', 20, 34, 26, '#fffde7', true);
  txt(ctx, '🪙 ' + g.coins + ' coins', 330, 34, 18, '#ffd54f', true);
  txt(ctx, s.name + ' · Day ' + ((g.dayCount % DAYS_PER_SEASON) + 1) + ' · ' + dateLabel(g.dayCount), 520, 34, 17, '#c5e1a5', true);
  ctx.fillStyle = '#ef6c00'; rr(ctx, UI.endDay.x, UI.endDay.y, UI.endDay.w, UI.endDay.h, 10); ctx.fill();
  txt(ctx, '🌙 End Day (Space)', UI.endDay.x + UI.endDay.w / 2, UI.endDay.y + 20, 14, '#fff', true, 'center');
  txt(ctx, 'Your garden beds — plant, water, harvest!', 28, 122, 16, '#1b3a12', true);
  for (let i = 0; i < g.beds.length; i++) drawBed(ctx, g, i);
  drawPanel(ctx, g);
  // Message + help bar
  ctx.fillStyle = 'rgba(27,58,18,.92)'; rr(ctx, 16, 584, 992, 46, 10); ctx.fill();
  txt(ctx, g.message, 28, 600, 13.5, '#fffde7', true);
  txt(ctx, '1-4 pick seed · click bed: plant / water / harvest · W watering can · Space end day', 28, 620, 11, '#aed581');
  // Watering can follows the mouse while held
  if (g.tool === 'water' && mouse) drawWateringCan(ctx, mouse.x + 18, mouse.y - 6, 0.9, -0.4);
  if (g.splash) { const r = bedRect(g.splash.i); ctx.fillStyle = '#4fc3f7'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(r.x + 16 + k * 13, r.y + 18 + (g.splash.t * 2 + k * 3) % 26, 2.6, 0, 7); ctx.fill(); } }
}
