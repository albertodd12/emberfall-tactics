// units.js — hero classes, enemy kinds, abilities and unit construction.
// Every class has a distinct silhouette: shield, bow, staff-orb, hood-dagger, bell-mace.
export const HERO_CLASSES = [
  { key: 'knight', name: 'Bram', title: 'Shield Knight', hp: 34, move: 4, range: [1, 1], dmg: 11, speed: 6,
    color: '#4da3ff', cloak: '#2456a6', ability: { name: 'Shield Wall', key: '1', cd: 3, desc: 'Adjacent allies take half damage until your next turn.' } },
  { key: 'archer', name: 'Syl', title: 'Ember Archer', hp: 22, move: 5, range: [2, 4], dmg: 9, speed: 9,
    color: '#ffb84d', cloak: '#8a5a1d', ability: { name: 'Volley', key: '1', cd: 3, desc: 'Rain arrows on a 3x3 area at range 2-4 for 6 damage.' } },
  { key: 'mage', name: 'Odile', title: 'Cinder Mage', hp: 20, move: 4, range: [1, 3], dmg: 12, speed: 7,
    color: '#c792ff', cloak: '#5b2a86', ability: { name: 'Nova', key: '1', cd: 3, desc: 'Blast every enemy within 1 tile for 9 damage.' } },
  { key: 'rogue', name: 'Pip', title: 'Bell Rogue', hp: 24, move: 6, range: [1, 1], dmg: 10, speed: 11,
    color: '#5cffa6', cloak: '#14634a', ability: { name: 'Backstab', key: '1', cd: 2, desc: 'Strike a flanked enemy: +8 damage, always hits.' } },
  { key: 'cleric', name: 'Maren', title: 'Bell Cleric', hp: 26, move: 4, range: [1, 2], dmg: 7, speed: 8,
    color: '#ffe9a8', cloak: '#8a6d1f', ability: { name: 'Mend', key: '1', cd: 2, desc: 'Heal an ally within 3 tiles for 14 HP.' } },
];

export const ENEMY_KINDS = {
  husk: { title: 'Ash Husk', hp: 18, move: 4, range: [1, 1], dmg: 8, speed: 5, color: '#ff8a5c', cloak: '#6e2b1d' },
  spitter: { title: 'Cinder Spitter', hp: 15, move: 4, range: [2, 3], dmg: 8, speed: 7, color: '#ff5a7a', cloak: '#6e1d33' },
  brute: { title: 'Kiln Brute', hp: 32, move: 3, range: [1, 1], dmg: 13, speed: 4, color: '#e5484d', cloak: '#571d24' },
  warden: { title: 'BELL WARDEN', hp: 46, move: 3, range: [1, 2], dmg: 14, speed: 6, color: '#ffd24d', cloak: '#4a1440', boss: true },
};

let nextId = 1;
export function makeHero(cls, x, y) {
  return { id: nextId++, team: 'hero', key: cls.key, name: cls.name, title: cls.title,
    x, y, hp: cls.hp, maxHp: cls.hp, move: cls.move, range: cls.range, dmg: cls.dmg,
    speed: cls.speed, color: cls.color, cloak: cls.cloak, ability: cls.ability,
    ap: 2, cd: 0, alive: true, guarding: false, px: 0, py: 0, flash: 0 };
}
export function makeEnemy(kind, x, y) {
  const k = ENEMY_KINDS[kind];
  return { id: nextId++, team: 'enemy', key: kind, name: k.title, title: k.title,
    x, y, hp: k.hp, maxHp: k.hp, move: k.move, range: k.range, dmg: k.dmg,
    speed: k.speed, color: k.color, cloak: k.cloak, boss: !!k.boss,
    ap: 2, cd: 0, alive: true, guarding: false, px: 0, py: 0, flash: 0 };
}
export function turnOrder(units) {
  return units.filter(u => u.alive).slice().sort((a, b) => b.speed - a.speed || a.id - b.id);
}
export function resetIds() { nextId = 1; }
