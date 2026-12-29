// Exports game data for the Roblox game (familiar-game repo) as JSON files.
// Rojo turns each .json file into a ModuleScript that returns the data, so the game reads it with require().
// Usage: node tools/export-roblox.mjs [outDir]   (default export/roblox; for the game: <game repo>/src/shared/Data)
// Hidden dev roles and balance notes are left out, and the script fails if any reach the output.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prepare } from '../sim/battle.js';
import { TYPES, CHART, RULES, COMPETITIVE, TRAINING, STAT_KEYS, STAT_NAMES, ITEMS, ITEM_NUM } from '../sim/rules.js';
import { moveFlags } from '../sim/compile.js';
import { threadLearners } from '../sim/threads.js';

const root = fileURLToPath(new URL('..', import.meta.url)); // a real path on Windows too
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

// A prepared entrant as the game's Familiars.json stores it.
const familiarOf = (e, c) => ({
  key: e.key, id: e.cid, form: e.j + 1, final: e.final, evolvesAt: c.stages[e.j].level,
  name: e.name, charName: e.charName, anime: e.anime, rarity: e.rarity, villain: e.villain, gag: e.gag, early: !!c.early,
  types: e.types, stats: e.stats, signature: e.sig, learn: e.learn, abilities: e.abilities,
  threads: (threads.get(e.key) || []).map(t => t.no),
});
const Familiars = {};
for (const e of entrants) Familiars[e.key] = familiarOf(e, characters[e.ci]);

const Rules = { TYPES, CHART, RULES, COMPETITIVE, TRAINING, STAT_KEYS, STAT_NAMES, ITEMS, ITEM_NUM };

// City 1: the event script, the Fray tables, the trainers, the townsfolk talk and the shop. Places are prose
// on the site and get built in Studio by hand, so they are not exported.
const byName = new Map();
for (const e of entrants) { byName.set(e.name, e.key); if (!byName.has(e.charName)) byName.set(e.charName, e.key); }
const page = wiki.pages.find(p => p.id === 'city-reykjavik');
// Story fields (the game's StoryService): id = the event's flag and scene id, needs = flags that must be
// set first, goal = the quest tracker line, target = the Studio part the marker points at and that starts
// the scene, mark = another Studio part the marker points at instead (the scene still starts at target),
// sets = extra flags it sets when done, steps = [{goal, target}] to reach before the target,
// battle = {trainer, at}: a trainer battle after line `at`; the rest of the lines play only after a win.
// cut = cutscene steps [{at, cam, time, move, face, anim, fx, wait}], `at` = lines read so far; the game's
// src/shared/Cutscene.luau documents and checks the rest.
// pick = {at, level}: after line `at` the player picks a starter (the rival cycle's familiars) at that level.
// tutorial = {at, party: [[familiar, level]], foe: {name, level, types, stats, moves: [[move id, shown name]]}}:
// after line `at`, a battle fought with that party (not the save's) against a story-only foe; nothing is saved.
// gives = {item id: count} added to the bag when the event is done. ice = the arena's slide rooms, each a list
// of rows: # rock or wall, . ice, S start, E exit (S and E are plain floor; you slide until something stops you).
const events = page.sections.find(s => s.title === 'Event script').items.map(({ id, needs, goal, target, mark, battle, pick, tutorial, gives, ice, sets, steps, cut, t, n, when, where, who, recap, lines }) =>
  ({ id, needs: needs || [], goal, target, mark, battle, pick, tutorial, gives, ice, sets: sets || [], steps: steps || [], cut, title: t, text: n, when, where, who, recap, lines: lines || [] }));
{
  const flags = new Set();
  for (const e of events) {
    if (!/^[a-z0-9-]+$/.test(e.id || '')) throw new Error(`City 1 event "${e.title}" needs a kebab-case id`);
    for (const f of e.needs) if (!flags.has(f)) throw new Error(`event ${e.id} needs "${f}", which no earlier event sets`);
    if (e.target && !e.goal) throw new Error(`event ${e.id} has a target but no goal line`);
    if (e.mark && !e.target) throw new Error(`event ${e.id} has a mark but no target`);
    for (const st of e.steps) if (!st.goal || !st.target) throw new Error(`event ${e.id}: every step needs a goal and a target`);
    for (const c of e.cut || []) if (!(Number.isInteger(c.at) && c.at >= 0 && c.at <= e.lines.length)) throw new Error(`event ${e.id}: cut step at must be a line count (0-${e.lines.length})`);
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
    return { familiar: key, rate: r[ri], weight, min, max };
  });
}
// Trainers: team is [familiar key, level] in send-out order. The rival's "starter" slot is filled from
// cycle (player's starter -> rival's starter).
const trainerItems = page.sections.find(s => s.title === 'Trainers and battles').items;
const trainers = trainerItems.flatMap(i => i.trainers || []).map(({ team, ...t }) => ({ ...t, team: team.map(([familiar, level]) => ({ familiar, level })) }));
const rivalStarter = trainerItems.find(i => i.cycle).cycle;
for (const e of events) if (e.battle) {
  const { trainer, at } = e.battle;
  if (!trainers.some(t => t.id === trainer)) throw new Error(`event ${e.id} battles unknown trainer "${trainer}"`);
  if (!(Number.isInteger(at) && at >= 0 && at <= e.lines.length)) throw new Error(`event ${e.id}: battle.at must be a line count (0-${e.lines.length})`);
}
const atOk = (e, at) => Number.isInteger(at) && at >= 0 && at <= e.lines.length;
for (const e of events) {
  if ([e.battle, e.pick, e.tutorial].filter(Boolean).length > 1) throw new Error(`event ${e.id}: only one of battle, pick, tutorial`);
  if (e.pick && !(atOk(e, e.pick.at) && e.pick.level >= 1 && e.pick.level <= 100)) throw new Error(`event ${e.id}: bad pick`);
  for (const [item, count] of Object.entries(e.gives || {})) if (!/^[a-z0-9-]+$/.test(item) || !(Number.isInteger(count) && count > 0)) throw new Error(`event ${e.id}: bad gives ${item}`);
  for (const room of e.ice || []) {
    const cells = room.join('');
    if (room.some(r => r.length !== room[0].length) || /[^#.SE]/.test(cells) || cells.split('S').length !== 2 || !cells.includes('E')) throw new Error(`event ${e.id}: ice rooms need equal rows of # . S E, one S and an E`);
  }
  if (e.tutorial) {
    const { at, party, foe } = e.tutorial;
    if (!atOk(e, at)) throw new Error(`event ${e.id}: tutorial.at must be a line count`);
    for (const [familiar, level] of party) if (!Familiars[familiar] || !(level >= 1 && level <= 100)) throw new Error(`event ${e.id}: tutorial party ${familiar} ${level}`);
    // The story-only foe goes through the sim's own prepare(), so its moves compile like everyone else's.
    const [first, second] = foe.moves.map(([move, as]) => ({ lv: 1, move, as }));
    const char = { id: 'story-' + e.id, name: foe.name, anime: '', rarity: '', abilities: [{ name: 'Nameless', text: 'Nothing happens.' }],
      stages: [{ name: foe.name, types: foe.types, stats: foe.stats, signature: (second || first).move, learn: [first, second].filter(Boolean) }] };
    const [ent] = prepare([char], moveList).entrants;
    if (ent.learn.length !== foe.moves.length) throw new Error(`event ${e.id}: tutorial foe has a missing move`);
    const f = familiarOf(ent, char);
    f.signature = ent.learn[ent.learn.length - 1]; // shown under its story name, not the move's
    e.tutorial = { at, party: party.map(([familiar, level]) => ({ familiar, level })), foe: f, level: foe.level };
  }
}
for (const t of trainers) for (const { familiar, level } of t.team) {
  if (familiar === 'starter') continue;
  const f = Familiars[familiar];
  if (!f) throw new Error(`trainer ${t.id}: no familiar "${familiar}"`);
  if (!(level >= 1 && level <= 100) || (f.evolvesAt || 1) > level) throw new Error(`trainer ${t.id}: ${familiar} at level ${level}`);
}
const starters = Object.keys(rivalStarter);
if (starters.some(k => !Familiars[k]) || [...new Set(Object.values(rivalStarter))].sort().join() !== starters.sort().join()) throw new Error('rival starter cycle must map the starters onto each other');
// Townsfolk: talk-only people (client-side, no flags). needs = flags before they have this to say.
// Shop: the rest stop counter, stock = [item id, name, price in coins]. Prices are placeholders until balanced.
const allFlags = new Set(events.flatMap(e => [e.id, ...e.sets]));
const folk = page.sections.find(s => s.title === 'Townsfolk').items.map(({ id, needs, t, where, lines }) => ({ id, name: t, where, needs: needs || [], lines: lines || [] }));
for (const p of folk) {
  if (!/^[a-z0-9-]+$/.test(p.id || '')) throw new Error(`townsfolk "${p.name}" needs a kebab-case id`);
  if (folk.filter(q => q.id === p.id).length > 1) throw new Error(`duplicate townsfolk id ${p.id}`);
  if (!p.lines.length) throw new Error(`townsfolk ${p.id} has no lines`);
  for (const f of p.needs) if (!allFlags.has(f)) throw new Error(`townsfolk ${p.id} needs unknown flag "${f}"`);
}
const shopItem = page.sections.find(s => s.title === 'Threads in City 1').items.find(i => i.shop);
const shop = { id: shopItem.id, name: shopItem.where, greet: shopItem.lines || [], stock: shopItem.shop.map(([item, name, price]) => ({ item, name, price })) };
for (const s of shop.stock) if (!/^[a-z0-9-]+$/.test(s.item) || !s.name || !(Number.isInteger(s.price) && s.price > 0)) throw new Error(`shop: bad stock row ${JSON.stringify(s)}`);
// Guide boxes: Sól and Kári talk to you from afar on Route 1, each once. near = one of the road's JumpMarks (none: as soon as
// the rest fits), trainer = not once that trainer is beaten, caught = after your first own catch, skipped = only for a player
// who skipped a scene of the opening.
for (const t of trainers) allFlags.add('beat-' + t.id);
const guides = page.sections.find(s => s.title === 'Guide boxes on Route 1').items.map(({ id, needs, near, trainer, caught, skipped, lines }) => ({ id, needs: needs || [], near, trainer, caught, skipped, lines }));
for (const g of guides) {
  if (!/^[a-z0-9-]+$/.test(g.id || '') || guides.filter(q => q.id === g.id).length > 1) throw new Error(`guide box "${g.id}" needs a kebab-case id of its own`);
  if (!g.lines?.length) throw new Error(`guide box ${g.id} has no lines`);
  for (const f of g.needs) if (!allFlags.has(f)) throw new Error(`guide box ${g.id} needs unknown flag "${f}"`);
  if (g.trainer && !trainers.some(t => t.id === g.trainer)) throw new Error(`guide box ${g.id}: unknown trainer "${g.trainer}"`);
}
const City1 = { id: 'city-reykjavik', name: page.title, events, frays, trainers, rivalStarter, folk, guides, shop };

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
console.log(`${Object.keys(Familiars).length} familiars, ${Object.keys(Moves).length} moves, ${Object.keys(MoveThreads).length} Move Threads, ${events.length} events, ${Object.keys(frays).length} Fray tables, ${trainers.length} trainers, ${folk.length} townsfolk -> ${out}`);
