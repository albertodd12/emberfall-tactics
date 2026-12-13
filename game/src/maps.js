// maps.js — the three campaign maps: terrain grids, objectives and deployments.
// Terrain legend: . grass  F forest(cover)  H hill(high ground)  ~ water  = bridge
//                 R ruins(cover)  B drowned bell(objective)  S ember shrine(heals)
export const TERRAIN = {
  '.': { name: 'Embergrass', cost: 1, cover: 0, height: 0 },
  F: { name: 'Ashwood Forest', cost: 2, cover: 25, height: 0 },
  H: { name: 'Cinder Hill', cost: 2, cover: 10, height: 1 },
  '~': { name: 'Drowned Channel', cost: 99, cover: 0, height: 0 },
  '=': { name: 'Old Bridge', cost: 1, cover: 0, height: 0 },
  R: { name: 'Bell Ruins', cost: 2, cover: 20, height: 0 },
  B: { name: 'The Drowned Bell', cost: 1, cover: 15, height: 1 },
  S: { name: 'Ember Shrine', cost: 1, cover: 0, height: 0 },
};

export const MAPS = [
  {
    id: 'bell', title: 'I · Siege of the Drowned Bell',
    objective: 'Defeat the Bell Warden and ring the Drowned Bell',
    par: 7,
    grid: [
      '..F....~~..F',
      '.F..HH.~~.R.',
      '....HH.==..B',
      '..F....~~.RR',
      '.S..F..~~...',
      '....HH.==FFF',
      '..F.HH.~~...',
      '.F.....~~.R.',
      '...F...~~..F',
    ],
    heroes: [[1, 4], [1, 2], [0, 6], [2, 7], [0, 3]],
    enemies: [
      ['husk', 9, 1], ['spitter', 10, 4], ['husk', 9, 6], ['brute', 9, 3],
      ['spitter', 10, 7], ['husk', 9, 0], ['warden', 10, 2],
    ],
  },
  {
    id: 'causeway', title: 'II · The Burning Causeway',
    objective: 'Cross the causeway and rout the Ashen Guard',
    par: 8,
    grid: [
      '~~..F....F~~',
      '~~.HH..RR.~~',
      '..HH..F...F.',
      '====..HH====',
      '..F...BB..F.',
      '====..HH====',
      '.F....F...F.',
      '~~.RR..HH.~~',
      '~~..F.S..F~~',
    ],
    heroes: [[0, 2], [1, 4], [0, 6], [2, 3], [1, 6]],
    enemies: [
      ['husk', 9, 2], ['brute', 8, 4], ['spitter', 8, 1], ['husk', 9, 6],
      ['spitter', 11, 4], ['brute', 9, 7], ['warden', 9, 4],
    ],
  },
  {
    id: 'throne', title: 'III · Throne of Cinders',
    objective: 'Break the Cinder Court on its own high ground',
    par: 9,
    grid: [
      'F..HH..HH..F',
      '.R.HHBBHH.R.',
      '..F.HHHH.F..',
      '.S..F..F..S.',
      '..R......R..',
      '.F..HHHH..F.',
      '....H..H....',
      '.F...RR...F.',
      '..F......F..',
    ],
    heroes: [[1, 7], [2, 8], [0, 5], [3, 7], [1, 5]],
    enemies: [
      ['brute', 4, 2], ['spitter', 7, 2], ['husk', 3, 4], ['husk', 8, 4],
      ['spitter', 6, 0], ['brute', 5, 3], ['warden', 6, 1],
    ],
  },
];

export function terrainAt(map, x, y) {
  if (y < 0 || y >= map.grid.length || x < 0 || x >= map.grid[0].length) return null;
  return TERRAIN[map.grid[y][x]];
}
export function terrainChar(map, x, y) { return map.grid[y]?.[x] ?? '.'; }
