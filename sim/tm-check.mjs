// Checks the Move Threads (TMs) in the game data against the learnsets and the tier ranking. Nothing here changes data/.
// Who can learn each Move Thread lives in the data: data/moves.json `threads` and each character's `threads` list
// (read by sim/threads.js). docs/tm-hm-proposal.json keeps the notes: who can't and why, the demo moves, Field Skills.
//   node sim/tm-check.mjs                 check every character-move pair; exits non-zero on a failure
//   node sim/tm-check.mjs --pairs=f.txt   also write "key move" lines (one per form that learns it) [--demo adds the demo moves]
//   node sim/tm-check.mjs --patch=dir     also write characters.json with the Patterns added to learnsets into dir
//                                         (a scratch copy for sim tests; refuses to write into the repo's data/)
//   node sim/tm-check.mjs --md            print the compatibility tables as Markdown
// The pair test (test 1 in docs/TM-HM-details.md): the character must not already have the move in any form, and must not
// have a near-copy of it, in its learnsets or as a signature. A near-copy is:
//   attacks: same type and category, same role (single target / spread, priority, switches out) and power within 10 (a guaranteed stat drop counts as a different role);
//   status moves: the same job (raises the same stats, heals, the same status, the same screen or field, Protect...).
import fs from 'fs';
import path from 'path';
import { prepare } from './battle.js';

const here = new URL('..', import.meta.url);
const read = f => JSON.parse(fs.readFileSync(new URL(f, here)));
const movesFile = read('data/moves.json');
const chars = read('data/characters.json'), moves = movesFile.moves, P = read('docs/tm-hm-proposal.json');
const data = prepare(chars, moves);
const arg = n => { const a = process.argv.find(x => x === '--' + n || x.startsWith('--' + n + '=')); return a ? (a.split('=')[1] ?? true) : null; };

const byId = new Map(chars.map(c => [c.id, c]));
const keyOf = (c, i) => i ? `${c.id}/${i + 1}` : c.id;

// what job a move does, for the near-copy test
export function role(m) {
  const fx = m.fx || {};
  if (m.category !== 'Status') {
    // a guaranteed stat drop on the target (Rock Tomb's Speed drop) is a different job from a plain hit
    const sure = (fx.boosts || []).filter(b => b.who !== 'self' && b.p === 1).flatMap(b => Object.keys(b.stats)).sort().join('+');
    return ['atk', m.type, m.category, fx.spread ? 'spread' : 'single', (m.priority || 0) > 0 ? 'pri' : '', fx.switchOut ? 'pivot' : '', sure].join('|');
  }
  const self = (fx.boosts || []).filter(b => b.who === 'self').flatMap(b => Object.entries(b.stats).filter(([, v]) => v > 0).map(([k]) => k)).sort().join('+');
  const foe = (fx.boosts || []).filter(b => b.who !== 'self' && b.who !== 'ally' && b.who !== 'team').flatMap(b => Object.entries(b.stats).filter(([, v]) => v < 0).map(([k]) => k)).sort().join('+');
  if (self) return 'boost|' + self;
  if (foe) return 'drop|' + foe;
  if (fx.heal) return 'heal';
  if (fx.status) return 'status|' + fx.status.kind;
  if (fx.screen) return 'screen|' + fx.screen;
  if (fx.field) return 'field|' + Object.keys(fx.field).filter(k => k !== 'turns').sort().join('+');
  const keys = Object.keys(fx).filter(k => k !== 'unsupported').sort().join('+');
  return 'st|' + (keys || m.id);
}
export function nearCopy(a, b) {
  if (a.id === b.id) return true;
  if (role(a) !== role(b)) return false;
  if (a.category === 'Status') return true;
  return Math.abs((a.power || 0) - (b.power || 0)) <= 10;
}
// every move a character has in any form, signatures included
function known(c) {
  const out = new Map();
  c.stages.forEach((s, i) => {
    for (const l of s.learn || []) if (!out.has(l.move)) out.set(l.move, `form ${i + 1}`);
    if (s.signature) out.set(s.signature, `form ${i + 1} signature`);
  });
  return out;
}
export function pairProblem(c, moveId) {
  const m = data.moves.get(moveId);
  if (!m) return `no move ${moveId}`;
  for (const [id, where] of known(c)) {
    const k = data.moves.get(id);
    if (!k) continue;
    if (id === moveId) return `already has ${m.name} (${where})`;
    if (nearCopy(m, k)) return `near-copy of ${k.name} (${where}: ${k.type} ${k.category}${k.power ? ' ' + k.power : ''})`;
  }
  return null;
}

// Who can learn each Move Thread comes from the data; the proposal file adds the notes (who can't, and why).
{
  const defs = movesFile.threads || [];
  const notes = new Map(P.patterns.map(p => [p.move, p]));
  for (const p of P.patterns) if (!defs.some(d => d.move === p.move)) { console.log(`FAIL notes for ${p.move}, which is not a Move Thread in data/moves.json`); process.exitCode = 1; }
  P.patterns = defs.map(d => {
    const p = { ...(notes.get(d.move) || { cannot: {} }), no: d.no, move: d.move, band: d.band, source: d.found };
    delete p.rule; p.can = {};
    for (const c of chars) for (const t of c.threads || []) if (t.move === d.move) p.can[t.from > 1 ? `${c.id}/${t.from}` : c.id] = t.why || '';
    // Protect (r, 2026-12-09): the data must give it to exactly every character except legendaries and
    // mythicals, minus those that already have it or a near-copy (listed in this file's cannot)
    if (d.move === 'protect') { p.rule = 'non-legendary'; p.dataCan = p.can; }
    return p;
  });
  for (const c of chars) for (const t of c.threads || []) if (!defs.some(d => d.move === t.move)) { console.log(`FAIL ${c.id}: "${t.move}" is not a Move Thread`); process.exitCode = 1; }
}

// the pairs of a Move Thread: [{ c, from, why }]
function learners(p) {
  if (p.rule === 'all' || p.rule === 'non-legendary') {
    // 'non-legendary': everyone except legendaries and mythicals (r, 2026-12-09)
    const ok = c => p.rule === 'all' || !['legendary', 'mythical'].includes(c.rarity);
    return chars.filter(c => ok(c) && !(p.cannot || {})[c.id] && !pairProblem(c, p.move)).map(c => ({ c, from: 0, why: 'by rule' }));
  }
  return Object.entries(p.can || {}).map(([k, why]) => { const [id, f] = k.split('/'); return { c: byId.get(id), id, from: f ? +f - 1 : 0, why }; });
}

let bad = 0, pairs = 0;
const fail = s => { bad++; console.log('FAIL ' + s); };
const all = [];   // { key, move }
const table = [];
for (const p of P.patterns) {
  const m = data.moves.get(p.move);
  if (!m) { fail(`P${p.no}: no move ${p.move}`); continue; }
  const L = learners(p);
  for (const l of L) {
    if (!l.c) { fail(`P${p.no} ${m.name}: no character ${l.id}`); continue; }
    if (l.from >= l.c.stages.length) { fail(`P${p.no} ${m.name}: ${l.c.id} has no form ${l.from + 1}`); continue; }
    const why = pairProblem(l.c, p.move);
    if (why) { fail(`P${p.no} ${m.name} on ${l.c.id}: ${why}`); continue; }
    pairs++;
    l.c.stages.forEach((s, i) => { if (i >= l.from) all.push({ key: keyOf(l.c, i), move: p.move, c: l.c, i }); });
  }
  for (const id of Object.keys(p.cannot || {})) {
    if (!byId.has(id.split('/')[0])) fail(`P${p.no} ${m.name}: cannot-list has no character ${id}`);
    if ((p.can || {})[id]) fail(`P${p.no} ${m.name}: ${id} is on both lists`);
  }
  if (p.dataCan) {
    const want = new Set(L.map(l => l.c.id)), have = new Set(Object.keys(p.dataCan));
    for (const id of want) if (!have.has(id)) fail(`P${p.no} ${m.name}: ${id} should have it in its threads list (every character except legendaries and mythicals)`);
    for (const id of have) if (!want.has(id)) fail(`P${p.no} ${m.name}: ${id} has it in its threads list but should not (legendary, mythical, or already has it)`);
  }
  table.push({ p, m, L });
}
const demo = [];
for (const d of P.demo || []) for (const k of d.on) {
  const [id, f] = k.split('/'); const c = byId.get(id);
  if (!c || !data.moves.get(d.move)) { fail(`demo ${d.move} on ${k}`); continue; }
  if (known(c).has(d.move)) { fail(`demo ${d.move} on ${k}: already has it`); continue; }
  const i = f ? +f - 1 : c.stages.length - 1;
  demo.push({ key: keyOf(c, i), move: d.move, c, i, from: i });
}
for (const f of P.field || []) for (const id of Object.keys(f.cannot || {})) if (!byId.has(id.split('/')[0])) fail(`field ${f.name}: no character ${id}`);

console.log(`${P.patterns.length} Move Threads (Patterns), ${pairs} character-move pairs (${all.length} with forms), ${(P.field || []).length} Field Skills`);

if (arg('pairs')) {
  const list = arg('demo') ? [...all, ...demo] : all;
  fs.writeFileSync(arg('pairs'), list.map(x => `${x.key} ${x.move}`).join('\n') + '\n');
  console.log(`wrote ${list.length} pairs to ${arg('pairs')}`);
}
if (arg('patch')) {
  const dir = path.resolve(arg('patch'));
  if (dir === path.resolve(new URL('data', here).pathname)) { console.error('refusing to write into the repo data/ folder'); process.exit(2); }
  const only = arg('only') ? new Set(String(arg('only')).split(',')) : null;   // --only=move,move
  const out = JSON.parse(JSON.stringify(chars));
  const idx = new Map(out.map(c => [c.id, c]));
  let n = 0;
  for (const x of [...all, ...(arg('demo') ? demo : [])]) {
    if (only && !only.has(x.move)) continue;
    const s = idx.get(x.c.id).stages[x.i];
    // a demo move goes on later forms too, so the form tested keeps it
    if (!s.learn.some(l => l.move === x.move)) { s.learn.push({ lv: 1, move: x.move }); n++; }
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'characters.json'), JSON.stringify(out, null, 2));
  console.log(`wrote ${n} learnset entries to ${path.join(dir, 'characters.json')}`);
}
if (arg('md')) {
  const nm = c => c.name;
  for (const { p, m, L } of table) {
    console.log(`\n#### P${String(p.no).padStart(2, '0')} ${m.name} (${m.type}${m.power ? ', ' + m.category.toLowerCase() + ' ' + m.power : ', status'}), band ${p.band}\n`);
    console.log(`${p.why} *Source:* ${p.source}\n`);
    if (p.rule) console.log(`**Can:** ${p.rule === 'all' ? 'everyone who does not already have it' : 'every character except legendaries and mythicals, unless it already has Protect or a near-copy'} (${L.length} characters).${p.decided ? ` **Decided by r, ${p.decided}.**` : ''}\n`);
    else { console.log('| Can | Why |\n|---|---|'); for (const l of L) console.log(`| ${nm(l.c)}${l.from ? ` (from form ${l.from + 1})` : ''} | ${l.why} |`); console.log(''); }
    const cn = Object.entries(p.cannot || {});
    if (cn.length) { console.log('| Cannot | Why |\n|---|---|'); for (const [id, why] of cn) console.log(`| ${nm(byId.get(id.split('/')[0]))} | ${why} |`); }
  }
}
// --ranks=docs/tm-hm-ranks.json: test 3 against a rank snapshot (picked win rate per form). A Pattern other than
// Protect must not go to a character with a learning form in the top quarter of its tier, and a "Balance:" reason
// on a cannot-list should name a character that is still above its tier's median. Prints a report, never fails.
if (arg('ranks')) {
  const R = JSON.parse(fs.readFileSync(path.resolve(String(arg('ranks'))))).forms;
  const byTier = {};
  for (const [k, v] of Object.entries(R)) (byTier[v.tier] = byTier[v.tier] || []).push(v.picked);
  const cut = {};
  for (const [t, a] of Object.entries(byTier)) { a.sort((x, y) => y - x); cut[t] = { quarter: a[Math.max(0, Math.floor(a.length / 4) - 1)], median: a[Math.floor(a.length / 2)] }; }
  console.log('\nTier cut-offs (picked win rate): ' + Object.entries(cut).map(([t, c]) => `${t} top quarter >= ${c.quarter}, median ${c.median}`).join('; '));
  const best = (c, from = 0) => c.stages.map((s, i) => keyOf(c, i)).filter((k, i) => i >= from && R[k]).sort((a, b) => R[b].picked - R[a].picked)[0];
  let n = 0;
  for (const { p, m, L } of table) {
    if (p.move === 'protect') continue;
    for (const l of L) {
      const k = best(l.c, l.from); if (!k) continue;
      if (R[k].picked >= cut[R[k].tier].quarter) { n++; console.log(`TOP QUARTER  P${p.no} ${m.name} on ${k}: ${R[k].picked} (${R[k].tier}, rank ${R[k].rank})`); }
    }
    for (const [id, why] of Object.entries(p.cannot || {})) {
      if (!/^Balance/.test(why)) continue;
      const k = best(byId.get(id.split('/')[0])); if (!k) continue;
      if (R[k].picked < cut[R[k].tier].median) { n++; console.log(`NOW WEAK     P${p.no} ${m.name}: ${k} is ${R[k].picked} (${R[k].tier} median ${cut[R[k].tier].median}); its "Balance" reason may be stale`); }
    }
  }
  console.log(n ? `${n} pairs to revisit` : 'every pair fits the rank rule');
}
if (bad) { console.log(`${bad} failed`); process.exit(1); }
console.log('all pairs passed the learnset and near-copy check');
