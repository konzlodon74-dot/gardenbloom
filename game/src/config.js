// Gardenbloom crop catalogue, seasons and board layout constants.
export const CROPS = [
  { id: 'carrot',     name: 'Carrot',     key: '1', days: 2, seedCost: 4,  price: 12, favSeason: 'Spring', leaf: '#3f9e4d', fruit: '#f08a24' },
  { id: 'tomato',     name: 'Tomato',     key: '2', days: 3, seedCost: 8,  price: 24, favSeason: 'Summer', leaf: '#2e7d32', fruit: '#e53935' },
  { id: 'strawberry', name: 'Strawberry', key: '3', days: 4, seedCost: 12, price: 38, favSeason: 'Winter', leaf: '#43a047', fruit: '#ec407a' },
  { id: 'pumpkin',    name: 'Pumpkin',    key: '4', days: 5, seedCost: 16, price: 55, favSeason: 'Autumn', leaf: '#558b2f', fruit: '#fb8c00' },
];
export const SEASONS = [
  { name: 'Spring', months: ['Mar', 'Apr', 'May'], sky: '#bfe8ff', grass: '#7ec850', accent: '#ff8fab' },
  { name: 'Summer', months: ['Jun', 'Jul', 'Aug'], sky: '#aee3ff', grass: '#63b83e', accent: '#ffd54f' },
  { name: 'Autumn', months: ['Sep', 'Oct', 'Nov'], sky: '#ffd9a0', grass: '#a8a04a', accent: '#ef6c00' },
  { name: 'Winter', months: ['Dec', 'Jan', 'Feb'], sky: '#dfeaf5', grass: '#cfd8c8', accent: '#4fc3f7' },
];
export const DAYS_PER_SEASON = 7;
export const SEASON_BONUS = 1.5;
export const COLS = 6, ROWS = 4;
export const BED = { x: 28, y: 150, w: 104, h: 96, gap: 12 };
export const PANEL = { x: 740, y: 96, w: 256, h: 470 };
export function bedRect(i) {
  const c = i % COLS, r = Math.floor(i / COLS);
  return { x: BED.x + c * (BED.w + BED.gap), y: BED.y + r * (BED.h + BED.gap), w: BED.w, h: BED.h };
}
export function seasonOf(dayCount) { return SEASONS[Math.floor(dayCount / DAYS_PER_SEASON) % 4]; }
export function dateLabel(dayCount) {
  const s = seasonOf(dayCount), d = (dayCount % DAYS_PER_SEASON) + 1;
  return s.months[Math.min(2, Math.floor((d - 1) / 3))] + ' ' + d;
}
