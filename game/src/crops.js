// Gardenbloom crop rules: growth stages, planting, watering, harvesting, end of day.
import { CROPS, SEASON_BONUS, seasonOf } from './config.js';
import { emptyBed } from './state.js';

export const cropById = (id) => CROPS.find((c) => c.id === id);
// Stage 0 seed, 1 sprout, 2 young, 3 mature.
export function stageOf(bed) {
  if (!bed.crop) return -1;
  const c = cropById(bed.crop);
  if (bed.age >= c.days) return 3;
  if (bed.age === 0) return 0;
  return bed.age >= Math.ceil(c.days / 2) ? 2 : 1;
}
export function harvestValue(cropId, dayCount) {
  const c = cropById(cropId);
  return Math.round(c.price * (seasonOf(dayCount).name === c.favSeason ? SEASON_BONUS : 1));
}
export function plantSeed(g, i) {
  const c = cropById(g.selected);
  if (g.beds[i].crop) return;
  if (g.seeds[c.id] <= 0) {
    if (g.coins >= c.seedCost) { g.coins -= c.seedCost; g.seeds[c.id]++; g.message = 'Bought 1 ' + c.name + ' seed for ' + c.seedCost + ' coins.'; }
    else { g.message = 'No ' + c.name + ' seeds and not enough coins!'; return; }
  }
  g.seeds[c.id]--; g.beds[i] = { crop: c.id, age: 0, watered: false };
  g.message = c.name + ' planted. Water it (W) so it grows tonight.';
}
export function waterBed(g, i) {
  if (!g.beds[i].watered) { g.beds[i].watered = true; g.splash = { i, t: 0 }; g.message = 'Watered! This bed will grow tonight.'; }
}
export function harvestBed(g, i) {
  const bed = g.beds[i], val = harvestValue(bed.crop, g.dayCount);
  g.harvest[bed.crop]++; g.coins += val;
  g.message = 'Harvested ' + cropById(bed.crop).name + ' for ' + val + ' coins!';
  g.beds[i] = emptyBed();
}
export function clickBed(g, i) {
  const bed = g.beds[i];
  if (bed.crop && stageOf(bed) === 3) return harvestBed(g, i);
  if (g.tool === 'water') return waterBed(g, i);
  if (!bed.crop) return plantSeed(g, i);
  g.message = cropById(bed.crop).name + ' is still growing (' + bed.age + '/' + cropById(bed.crop).days + ' days).';
}
export function endDay(g) {
  let grew = 0;
  for (const bed of g.beds) {
    if (bed.crop && bed.watered && bed.age < cropById(bed.crop).days) { bed.age++; grew++; }
    bed.watered = false;
  }
  g.dayCount++;
  const s = seasonOf(g.dayCount);
  g.message = 'A new day in ' + s.name + '! ' + grew + ' watered crops grew. Soil is dry again.';
}
