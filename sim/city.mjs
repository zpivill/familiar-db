// Plays City 1's real trainers (data/wiki.json) against a player's likely team, to see how fair each fight is.
//   node sim/city.mjs [trainer id | all] [starter level] [team size] [ai = medium] [battles = 60]
//   node sim/city.mjs harbour-master 14 6 hard
// Singles at Vitality x3, no held items, stat training or Move Threads. The player has a starter (each of the three in
// turn) and coast road catches one level lower, picked by the Fray table's weights, and plays as a beginner (always the
// hardest hit) or as a good player (the full AI). No bag items and no healing in battle beyond moves.
import fs from 'fs';
import { prepare, runBattle, rng } from './battle.js';
import { makeBuild } from './batch.js';
import { playSearch } from './mcts.js';
import { LEVELS, beliefsFor } from './ai.js';
import { BOTS } from './bots/baselines.js';
import { RULES } from './rules.js';

RULES.hpScale = 3;
const read = f => JSON.parse(fs.readFileSync(new URL('../data/' + f, import.meta.url)));
const chars = read('characters.json'), data = prepare(chars, read('moves.json').moves);
const city = read('wiki.json').pages.find(p => p.id === 'city-reykjavik');
const items = city.sections.find(s => s.title === 'Trainers and battles').items;
const trainers = items.flatMap(i => i.trainers || []), cycle = items.find(i => i.cycle).cycle;
const fray = city.sections.find(s => /Coast road/.test(s.title) && s.cols?.includes('Weight'));
const col = c => fray.cols.indexOf(c);
const wild = fray.rows.filter(r => +r[col('Weight')] > 0).map(r => [chars.find(c => c.name === r[col('Character')]).id, +r[col('Weight')]]);

const STARTERS = Object.keys(cycle);
const formAt = (id, lv) => { let key = id; chars.find(c => c.id === id).stages.forEach((s, i) => { if (i && s.level <= lv) key = `${id}/${i + 1}`; }); return key; };
const mon = ([id, lv], r) => ({ ...makeBuild(data, data.entrants.find(e => e.key === formAt(id, lv)), r, { level: lv, movesets: 'smart', format: 'singles' }), level: lv });
function catches(r, n) {
  const got = [];
  while (got.length < Math.min(n, wild.length)) {
    let x = r() * wild.reduce((s, [, w]) => s + w, 0);
    const id = wild.find(([, w]) => (x -= w) < 0)[0];
    if (!got.includes(id)) got.push(id);
  }
  return got;
}
function fight(trainer, starter, level, size, ai, player, seed) {
  const r = rng(seed), you = [[starter, level], ...catches(r, size - 1).map(id => [id, Math.max(1, level - 1)])];
  const mine = you.map(x => mon(x, r)), foes = trainer.team.map(([id, lv]) => mon([id === 'starter' ? cycle[starter] : id, lv], r));
  const guess = you.map(x => mon(x, rng([...x[0]].reduce((h, c) => h * 31 + c.charCodeAt(0) >>> 0, 7))));
  const bot = player === 'beginner' ? BOTS.greedy : BOTS.mirror, L = LEVELS[ai];
  const bo = { rng: rng(seed + 7e6), format: 'singles', beliefs: [null, beliefsFor(ai, mine, guess)] };
  return L.turns ? playSearch(data, [mine, foes], bo, 1, bot, { turns: L.turns, iters: L.iters, trust: L.trust })
    : runBattle(data, [mine, foes], { ...bo, skill: [null, ai], decide: (kind, B, x) => kind === 'action' && x.side.i === 0 ? bot.action(B, x) : null });
}

const [who = 'all', level = 8, size = 2, ai = 'medium', n = 60] = process.argv.slice(2);
if (!LEVELS[ai]) throw new Error(`no AI level "${ai}": ${Object.keys(LEVELS).join(', ')}`);
const list = trainers.filter(t => who === 'all' || t.id === who);
if (!list.length) throw new Error(`no trainer "${who}": ${trainers.map(t => t.id).join(', ')}`);
console.log(`Player's win % with a level ${level} starter and a team of ${size}, against ${ai} (${n} battles a cell): ${STARTERS.join(' / ')}`);
for (const t of list) for (const player of ['beginner', 'good']) {
  const wins = STARTERS.map(s => { let w = 0; for (let i = 0; i < +n; i++) if (fight(t, s, +level, +size, ai, player, 1000 + i * 13).winner === 0) w++; return Math.round(100 * w / +n); });
  console.log(`${t.id.padEnd(17)} ${t.team.map(([id, lv]) => `${id} ${lv}`).join(', ').padEnd(34)} ${player.padEnd(9)} ${wins.join(' / ')}`);
}
