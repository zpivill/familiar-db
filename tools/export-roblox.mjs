// Exports game data for the Roblox game (familiar-game repo) as JSON files.
// Rojo turns each .json file into a ModuleScript that returns the data, so the game reads it with require().
// Usage: node tools/export-roblox.mjs [outDir]   (default export/roblox; for the game: <game repo>/src/shared/Data)
// Hidden dev roles and balance notes are left out, and the script fails if any reach the output.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { prepare } from '../sim/battle.js';
import { TYPES, CHART, RULES, COMPETITIVE, TRAINING, STAT_KEYS, STAT_NAMES, ITEMS, ITEM_NUM } from '../sim/rules.js';
import { moveFlags } from '../sim/compile.js';
import { threadLearners } from '../sim/threads.js';

const root = new URL('..', import.meta.url).pathname;
const read = f => JSON.parse(readFileSync(join(root, 'data', f), 'utf8'));
const characters = read('characters.json');
const movesFile = read('moves.json');
const moveList = movesFile.moves;
const wiki = read('wiki.json');
const out = process.argv[2] || join(root, 'export/roblox');

// Keys that are for balancers or designers only. Checked recursively on everything written.
const DEV_KEYS = ['roles', 'roleNote', 'like', 'why', 'source', 'unsupported'];
// A Set (an ability's block list) becomes { key: true }: JSON has no sets, and Luau reads this as one.
const strip = o => JSON.parse(JSON.stringify(o, (k, v) => DEV_KEYS.includes(k) ? undefined : v instanceof Set ? Object.fromEntries([...v].map(x => [x, true])) : v));

// Compiled rules (fx / ab) go along with the text, so the Luau engine runs exactly what the JS sim runs.
const { moves, entrants } = prepare(characters, moveList);

// n keeps the moves.json order (Metronome picks by it); flags are the move's own, for a move used without a learnset entry.
const Moves = {};
let n = 0;
for (const m of moves.values()) {
  const { cat, ...rest } = m; // cat duplicates category
  Moves[m.id] = { ...rest, n: n++, flags: moveFlags(m, []) };
}

// Move Threads (the game's TMs): { no: { move, band, found } }, and each familiar's threads = the Move Thread numbers
// it can learn (later forms keep an earlier form's). Not level-up moves: they never go in learn.
const MoveThreads = {};
for (const d of movesFile.threads || []) MoveThreads[d.no] = { no: d.no, move: d.move, band: d.band, found: d.found };
const threads = threadLearners(characters, movesFile);

const Familiars = {};
for (const e of entrants) {
  const c = characters[e.ci];
  Familiars[e.key] = {
    key: e.key, id: e.cid, form: e.j + 1, final: e.final, evolvesAt: c.stages[e.j].level,
    name: e.name, charName: e.charName, anime: e.anime, rarity: e.rarity, villain: e.villain, gag: e.gag, early: !!c.early,
    types: e.types, stats: e.stats, signature: e.sig, learn: e.learn, abilities: e.abilities,
    threads: (threads.get(e.key) || []).map(t => t.no),
  };
}

const Rules = { TYPES, CHART, RULES, COMPETITIVE, TRAINING, STAT_KEYS, STAT_NAMES, ITEMS, ITEM_NUM };

// City 1: the event script, the Fray tables and the trainers. Places and people are prose on the site
// and get built in Studio by hand, so they are not exported.
const byName = new Map();
for (const e of entrants) { byName.set(e.name, e.key); if (!byName.has(e.charName)) byName.set(e.charName, e.key); }
const page = wiki.pages.find(p => p.id === 'city-reykjavik');
// Story fields (the game's StoryService): id = the event's flag and scene id, needs = flags that must be
// set first, goal = the quest tracker line, target = the Studio part the marker points at and that starts
// the scene, sets = extra flags it sets when done, steps = [{goal, target}] to reach before the target.
const events = page.sections.find(s => s.title === 'Event script').items.map(({ id, needs, goal, target, sets, steps, t, n, when, where, who, recap, lines }) =>
  ({ id, needs: needs || [], goal, target, sets: sets || [], steps: steps || [], title: t, text: n, when, where, who, recap, lines: lines || [] }));
{
  const flags = new Set();
  for (const e of events) {
    if (!/^[a-z0-9-]+$/.test(e.id || '')) throw new Error(`City 1 event "${e.title}" needs a kebab-case id`);
    for (const f of e.needs) if (!flags.has(f)) throw new Error(`event ${e.id} needs "${f}", which no earlier event sets`);
    if (e.target && !e.goal) throw new Error(`event ${e.id} has a target but no goal line`);
    for (const st of e.steps) if (!st.goal || !st.target) throw new Error(`event ${e.id}: every step needs a goal and a target`);
    if (flags.has(e.id)) throw new Error(`duplicate event id ${e.id}`);
    flags.add(e.id);
    for (const f of e.sets) flags.add(f);
  }
}
const frays = {};
for (const s of page.sections.filter(s => s.rows && s.cols.includes('Character'))) {
  const ci = s.cols.indexOf('Character'), ri = s.cols.indexOf('How often'), li = s.cols.indexOf('Levels'), wi = s.cols.indexOf('Weight');
  frays[s.title] = s.rows.map(r => {
    const key = byName.get(r[ci]);
    if (!key) throw new Error(`${s.title}: no familiar named "${r[ci]}"`);
    // Scripted rows ("-") never roll at random: no weight, no levels.
    if (r[wi] === '-') return { familiar: key, rate: r[ri] };
    const [min, max] = r[li].split('-').map(Number), weight = Number(r[wi]);
    if (!(min >= 1 && max >= min && max <= 100 && weight > 0)) throw new Error(`${s.title}: ${r[ci]} has bad levels "${r[li]}" or weight "${r[wi]}"`);
    if ((Familiars[key].evolvesAt || 1) > min) throw new Error(`${s.title}: ${key} is wild below its form's level`);
    // "Wild stats" (e.g. "80%"): the wild one's stats are multiplied by statScale in battle; once bound it has its full stats.
    const si = s.cols.indexOf('Wild stats'), statScale = si < 0 ? 1 : parseFloat(r[si]) / 100;
    if (!(statScale > 0 && statScale <= 1)) throw new Error(`${s.title}: ${r[ci]} has bad wild stats "${r[si]}"`);
    if (statScale < 1 && ['legendary', 'mythical'].includes(Familiars[key].rarity)) throw new Error(`${s.title}: ${r[ci]} is ${Familiars[key].rarity}, which keeps full wild stats`);
    return { familiar: key, rate: r[ri], weight, min, max, ...(statScale < 1 && { statScale }) };
  });
}
// Trainers: team is [familiar key, level] in send-out order. The rival's "starter" slot is filled from
// cycle (player's starter -> rival's starter).
const trainerItems = page.sections.find(s => s.title === 'Trainers and battles').items;
const trainers = trainerItems.flatMap(i => i.trainers || []).map(({ team, ...t }) => ({ ...t, team: team.map(([familiar, level]) => ({ familiar, level })) }));
const rivalStarter = trainerItems.find(i => i.cycle).cycle;
for (const t of trainers) for (const { familiar, level } of t.team) {
  if (familiar === 'starter') continue;
  const f = Familiars[familiar];
  if (!f) throw new Error(`trainer ${t.id}: no familiar "${familiar}"`);
  if (!(level >= 1 && level <= 100) || (f.evolvesAt || 1) > level) throw new Error(`trainer ${t.id}: ${familiar} at level ${level}`);
}
const starters = Object.keys(rivalStarter);
if (starters.some(k => !Familiars[k]) || [...new Set(Object.values(rivalStarter))].sort().join() !== starters.sort().join()) throw new Error('rival starter cycle must map the starters onto each other');
const City1 = { id: 'city-reykjavik', name: page.title, events, frays, trainers, rivalStarter };

// Checks: every learned move and signature exists, no dev keys reach the game.
for (const f of Object.values(Familiars)) {
  for (const l of f.learn) if (!Moves[l.id]) throw new Error(`${f.key} learns missing move ${l.id}`);
  if (f.signature && !Moves[f.signature.id]) throw new Error(`${f.key} has missing signature ${f.signature.id}`);
  for (const no of f.threads) if (!MoveThreads[no]) throw new Error(`${f.key} has missing Move Thread ${no}`);
}
for (const t of Object.values(MoveThreads)) if (!Moves[t.move]) throw new Error(`Move Thread ${t.no}: missing move ${t.move}`);
const files = { Moves, MoveThreads, Familiars, Rules, City1 };
mkdirSync(out, { recursive: true });
for (const [name, data] of Object.entries(files)) {
  const json = JSON.stringify(strip(data));
  for (const k of DEV_KEYS) if (json.includes(`"${k}":`)) throw new Error(`${name}: dev key "${k}" in output`);
  writeFileSync(join(out, name + '.json'), json + '\n');
  console.log(`${name}.json  ${(json.length / 1024).toFixed(0)} KB`);
}
console.log(`${Object.keys(Familiars).length} familiars, ${Object.keys(Moves).length} moves, ${Object.keys(MoveThreads).length} Move Threads, ${events.length} events, ${Object.keys(frays).length} Fray tables, ${trainers.length} trainers -> ${out}`);
