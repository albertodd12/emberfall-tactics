// shots.js — deterministic staged states for the four entry screenshots.
// Each stage is a real mid-game position reached through the game's own
// state: cover battle, ability blast, enemy phase, victory breakdown.
export const SHOT_NAMES = ['cover', 'ability', 'enemy', 'victory'];

function place(state, key, x, y, hp) {
  const u = state.units.find(v => v.key === key && v.alive) ?? state.units.find(v => v.key === key);
  if (u) { u.x = x; u.y = y; if (hp) u.hp = hp; u.alive = true; }
  return u;
}
function midBattle(state) {
  place(state, 'knight', 6, 3, 27);
  place(state, 'archer', 5, 5, 22);
  place(state, 'mage', 4, 4, 17);
  place(state, 'rogue', 6, 5, 24);
  place(state, 'cleric', 3, 4, 26);
  const foes = state.units.filter(u => u.team === 'enemy');
  const spots = [[9, 3, 12], [9, 5, 15], [9, 1, 18], [8, 2, 24], [10, 4, 9], [9, 6, 18], [10, 2, 38]];
  foes.forEach((u, i) => { const [x, y, hp] = spots[i]; u.x = x; u.y = y; u.hp = hp; u.alive = true; });
  state.turn = 3;
  state.stats = { dealt: 47, taken: 19, kills: 0, misses: 1 };
  state.log = [
    'Bram holds the bridge — Shield Wall ready.',
    'Syl missed the Husk: Ashwood Forest cover.',
    'Odile scorched the Kiln Brute for 12.',
  ];
}

export function stageShot(state, name, api) {
  midBattle(state);
  if (name === 'cover') {
    // The fun in one frame: Pip + Bram flank the Spitter on two sides.
    place(state, 'rogue', 8, 5, 24);
    place(state, 'knight', 9, 4, 27);
    const spitter = state.units.find(u => u.team === 'enemy' && u.x === 9 && u.y === 5);
    spitter.hp = 12;
    const pip = api.select('rogue');
    api.preview(pip, spitter);
    state.log = ['Bram pins the Spitter from above.', 'Pip slips in from the side — FLANKED!', 'Surround an enemy: +20% hit, +3 damage.'];
    state.cursor = { x: 9, y: 5 };
  } else if (name === 'ability') {
    place(state, 'mage', 7, 5, 17);
    place(state, 'rogue', 6, 6, 24);
    const odile = api.select('mage');
    state.mode = 'ability';
    state.rangeTiles = [];
    for (let y = 4; y <= 6; y++) for (let x = 6; x <= 8; x++) state.rangeTiles.push({ x, y });
    state.log.push('Odile channels NOVA — every adjacent enemy burns!');
    api.floater(odile, '✦ NOVA!', '#c792ff', 30);
    const brute = state.units.find(u => u.key === 'brute');
    api.floater(brute, '-9', '#ffb84d', 28);
    state.cursor = { x: 7, y: 5 };
  } else if (name === 'enemy') {
    state.phase = 'enemy';
    state.reach = null; state.rangeTiles = null; state.preview = null;
    const brute = state.units.find(u => u.key === 'brute');
    state.selected = brute;
    state.log.push('ENEMY PHASE — the Kiln Brute charges Bram!');
    api.projectile(brute, state.units.find(u => u.key === 'knight'), '#ff5a4e');
    api.floater(state.units.find(u => u.key === 'knight'), '-7', '#ff7a6b', 28);
  } else if (name === 'victory') {
    for (const u of state.units) if (u.team === 'enemy') { u.alive = false; u.hp = 0; }
    place(state, 'rogue', 11, 2, 19); // Pip rings the bell
    state.turn = 6;
    state.stats = { dealt: 132, taken: 41, kills: 7, misses: 3 };
    state.phase = 'won';
    state.log.push('Pip rings the Drowned Bell — the siege is won!');
  }
  api.snapPixels();
}
