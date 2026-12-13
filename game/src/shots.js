// shots.js — deterministic staged states for the four entry screenshots.
// v4 staging proves the new map: river split, 2 bridges, boat flanking
// from below, support Stone Wall, and the 7-hero lineup.
export const SHOT_NAMES = ['cover', 'ability', 'enemy', 'victory'];

function place(state, key, x, y, hp) {
  const u = state.units.find(v => v.key === key && v.alive) ?? state.units.find(v => v.key === key);
  if (u) { u.x = x; u.y = y; if (hp) u.hp = hp; u.alive = true; u.aboard = false; }
  return u;
}
function midBattle(state) {
  place(state, 'defender', 4, 4, 34);
  place(state, 'mage', 2, 3, 17);
  place(state, 'support', 3, 5, 26);
  place(state, 'archer', 1, 2, 22);
  place(state, 'fighter', 1, 6, 28);
  place(state, 'spear2', 4, 7, 27);
  const kai = place(state, 'spear', 6, 7, 27);
  kai.aboard = true;
  state.boat.x = 6; state.boat.y = 7; state.boat.passenger = kai; state.boat.ap = 0;
  const foes = state.units.filter(u => u.team === 'enemy');
  const spots = [[9, 1, 18], [10, 4, 15], [9, 6, 18], [8, 4, 12], [10, 7, 15], [8, 0, 18], [10, 2, 38]];
  foes.forEach((u, i) => { const [x, y, hp] = spots[i]; u.x = x; u.y = y; u.hp = hp; u.alive = true; });
  state.turn = 3;
  state.stats = { dealt: 47, taken: 19, kills: 0, misses: 1 };
  state.log = [
    'Bram the Defender holds the middle bridge.',
    'Kai sails the boat below — flanking route!',
    'Two bridges up top, one boat below. Choose!',
  ];
}

export function stageShot(state, name, api) {
  midBattle(state);
  if (name === 'cover') {
    place(state, 'fighter', 8, 5, 28);
    place(state, 'spear2', 7, 4, 27);
    const brute = state.units.find(u => u.key === 'brute');
    brute.x = 8; brute.y = 4; brute.hp = 12;
    const pip = api.select('fighter');
    api.preview(pip, brute);
    state.log = ['Rin pins the Brute from the bridge.', 'Pip slips in from below — FLANKED!', 'Kai waits on the boat for the next flank.'];
    state.cursor = { x: 8, y: 4 };
  } else if (name === 'ability') {
    const maren = api.select('support');
    state.walls = new Set(['2,6', '3,6', '4,6']);
    state.log.push('Maren raises STONE WALL below her — no flanking!');
    api.floater(maren, '🧱 STONE WALL', '#ffe9a8', 26);
    state.cursor = { x: 3, y: 6 };
  } else if (name === 'enemy') {
    state.phase = 'enemy';
    state.reach = null; state.rangeTiles = null; state.preview = null;
    const brute = state.units.find(u => u.key === 'brute');
    brute.x = 6; brute.y = 4;
    state.selected = brute;
    state.log.push('ENEMY PHASE — the Brute crosses the middle bridge!');
    api.projectile(brute, state.units.find(u => u.key === 'defender'), '#ff5a4e');
    api.floater(state.units.find(u => u.key === 'defender'), '-7', '#ff7a6b', 28);
  } else if (name === 'victory') {
    for (const u of state.units) if (u.team === 'enemy') { u.alive = false; u.hp = 0; }
    const kai = state.units.find(u => u.key === 'spear');
    kai.aboard = false; state.boat.passenger = null;
    place(state, 'fighter', 10, 1, 19);
    place(state, 'spear', 7, 7, 27);
    state.turn = 7;
    state.stats = { dealt: 148, taken: 41, kills: 7, misses: 3 };
    state.phase = 'won';
    state.log.push('Pip rings the Bell — bridges held, boat flank won it!');
  }
  api.snapPixels();
}
