// Checks of single rules: node sim/test/mechanics.mjs  (exits non-zero on a failure)
import fs from 'fs';
import { prepare, runBattle, rng } from '../battle.js';
import { options, chooseAction, beliefsFor } from '../ai.js';
import { typeEff, RULES, battleStat, natureMult } from '../rules.js';
import { trainTeam, cleanStat } from '../builds.js';
import { makeBuild, runBatch, watchBattle, ladderTeams, teamKey, mergeStats, emptyStats } from '../batch.js';
import { searchTeams, metaChain, nashMix, populationMeta } from '../search.js';
import { playSearch, replay } from '../mcts.js';
import { BOTS } from '../bots/baselines.js';
import { draftSide, guessBuilds } from '../draft.js';
import { metaSummary } from '../meta.js';
import { ARCHETYPES, archetypeById, roster, fits, forced, BRING } from '../archetypes.js';

const root = new URL('../../', import.meta.url);
const data = prepare(JSON.parse(fs.readFileSync(new URL('data/characters.json', root))), JSON.parse(fs.readFileSync(new URL('data/moves.json', root))).moves);
let fails = 0;
const ok = (cond, what, extra = '') => { if (!cond) { fails++; console.log('FAIL', what, extra); } else console.log('ok  ', what); };
const ent = key => data.entrants.find(e => e.key === key);
// A build with exactly these moves (by id) and this ability name.
const build = (key, moveIds, ability) => {
  const e = ent(key);
  const ab = e.abilities.find(a => a.name === ability) || { name: 'None', ab: e.abilities[0].ab, none: true };
  const learn = moveIds.map(id => e.learn.find(l => l.id === id) || { id, as: data.moves.get(id).name, flags: { contact: data.moves.get(id).category === 'Physical' } });
  return { e, moves: learn, ability: ab.none ? { name: 'None', ab: { ...ab.ab, atk: [], def: [], immune: [], entry: [], hitBy: [], dealHit: [], endTurn: [], threshold: [], ko: [], allyFaint: [], faint: [], block: new Set(), unsupported: [] } } : ab };
};
const battle = (a, b, seed = 1, extra = {}) => runBattle(data, [a, b], { rng: rng(seed), log: true, ...extra });
const logHas = (B, re) => B.log.some(l => re.test(l));

ok(typeEff('Lightning', ['Earth']) === 0, 'Earth is immune to Lightning');
ok(typeEff('Neutral', ['Spirit']) === 0, 'Spirit is immune to Neutral');
ok(typeEff('Water', ['Fire', 'Earth']) === 4, 'Water does 4x to Fire/Earth');
ok(typeEff('Fire', ['Water']) === 0.5, 'Water resists Fire');

// Flash Fire style immunity: Natsu's Fire Dragon Slayer heals instead of taking Fire damage.
{
  const natsu = data.entrants.find(e => e.cid === 'natsu' && e.final);
  const fireUser = data.entrants.find(e => e.final && e.types.includes('Fire') && e.cid !== 'natsu');
  const fireMove = fireUser.learn.find(l => data.moves.get(l.id).type === 'Fire' && data.moves.get(l.id).category !== 'Status');
  const B = battle([build(fireUser.key, [fireMove.id])], [build(natsu.key, ['protect'], 'Fire Dragon Slayer')], 3);
  ok(logHas(B, /is immune/), 'Fire Dragon Slayer absorbs Fire moves');
}

// Sturdy: a full-Vitality character survives a one-hit KO.
{
  const sturdy = data.entrants.find(e => e.final && !e.types.includes('Spirit') && e.abilities.some(a => a.ab.sturdy));
  const a = sturdy.abilities.find(x => x.ab.sturdy).name;
  const hitter = ent('saitama');
  const B = battle([build(hitter.key, ['serious-punch'])], [build(sturdy.key, ['splash'], a)], 5);
  ok(logHas(B, /hangs on/), `Sturdy (${a}) leaves its holder at 1`, B.log.slice(0, 8).join(' / '));
}

// Protect blocks a hit.
{
  const u = data.entrants.find(e => e.final && e.learn.some(l => l.id === 'protect'));
  const B = battle([build('saitama', ['mega-punch'])], [build(u.key, ['protect'])], 2);
  ok(logHas(B, /protects itself/), 'Protect blocks a move');
}

// Burn halves Physical damage: compare the same hit with and without a burn.
{
  const u = build('saitama', ['mega-punch']), t = build('saitama', ['splash']);
  const B = runBattle(data, [[u], [t]], { rng: rng(1) });
  const api = B.api, [m] = B.sides[0].mons, [d] = B.sides[1].mons;
  d.hp = d.maxhp; m.status = null;
  const plain = api.calc(m, d, m.moves[0], { est: true });
  m.status = 'burn';
  const burned = api.calc(m, d, m.moves[0], { est: true });
  ok(Math.abs(burned / plain - RULES.burn.physical) < 0.02, 'Burn halves Physical damage', `${plain} -> ${burned}`);
}

// Stealth Rock style hazards hurt on switching in.
{
  const setter = data.entrants.find(e => e.final && e.learn.some(l => l.id === 'stealth-rock'));
  const B = battle([build(setter.key, ['stealth-rock']), build('saitama', ['splash'])], [build('tanjiro/3', ['splash']), build('gojo', ['splash']), build('dio', ['splash'])], 4, { log: true });
  ok(B.sides[1].hazards.rocks === 1, 'Stealth Rock lands on the foe side');
}

// Death Note: knocks out at the end of the third turn.
{
  const light = data.entrants.find(e => e.cid === 'light-yagami' && e.final);
  const B = battle([build(light.key, ['death-note', 'protect'])], [build('tanjiro/3', ['splash'])], 7);
  ok(logHas(B, /countdown ends/), 'Death Note countdown knocks out');
}

// A spread move in duos hits both foes.
{
  const u = data.entrants.find(e => e.final && e.learn.some(l => l.id === 'earthquake'));
  const B = runBattle(data, [[build(u.key, ['earthquake']), build('saitama', ['splash'])], [build('tanjiro/3', ['splash']), build('gojo', ['splash'])]], { rng: rng(9), log: true, format: 'duos' });
  const t1 = B.log.findIndex(l => /uses .*/.test(l) && l.includes(u.name));
  const after = B.log.slice(t1, t1 + 8).filter(l => / takes /.test(l)).length;
  ok(after >= 2, 'Spread move hits more than one target in duos', B.log.slice(t1, t1 + 8).join(' / '));
}

// Wide Guard: blocks a spread move for the whole side that turn, but not single-target moves.
{
  const u = data.entrants.find(e => e.final && e.learn.some(l => l.id === 'earthquake'));
  const B = runBattle(data, [[build(u.key, ['earthquake']), build('saitama', ['splash'])], [build('giyu', ['wide-guard']), build('gojo', ['splash'])]], { rng: rng(9), log: true, format: 'duos', turnCap: 1 });
  ok(logHas(B, /the guard blocks it/) && !B.log.some(l => /(Giyu|Gojo).* takes /.test(l)), 'Wide Guard blocks a spread move for both allies', B.log.join(' / '));
}

// Kaido's Strongest Creature: 0.75x damage only while at full Vitality.
{
  const k = data.entrants.find(e => e.cid === 'kaido').abilities.find(a => a.name === 'Strongest Creature').ab;
  ok(k.def.some(w => w.mult === 0.75 && w.fullHp) && k.sturdy, 'Strongest Creature takes 0.75x only at full Vitality and keeps the Sturdy part');
}

// Trick Room: the slower side moves first while it is up.
{
  const tr = data.entrants.find(e => e.final && e.learn.some(l => l.id === 'trick-room'));
  const B = battle([build(tr.key, ['trick-room', 'tackle'])], [build('tanjiro/3', ['tackle'])], 11);
  ok(logHas(B, /Field set by .*trickRoom/), 'Trick Room sets the field');
}

// Every move and every ability is understood by the effect reader, apart from the listed ones.
{
  const un = [...data.moves.values()].filter(m => m.fx.unsupported.length).map(m => m.id);
  ok(un.length <= 3, 'Unsupported move effects stay at 3 or fewer', un.join(', '));
  const ua = data.entrants.flatMap(e => e.abilities.filter(a => a.ab.unsupported.length).map(a => a.name));
  ok(ua.length === 0, 'Every ability has rules', ua.join(', '));
}

// "The first time he enters battle" abilities fire once per battle, not on every switch-in.
{
  const aizen = data.entrants.find(e => e.final && e.abilities.some(a => a.name === 'Kyoka Suigetsu'));
  const op = aizen.abilities.find(a => a.name === 'Kyoka Suigetsu').ab.entry[0];
  ok(op && op.op === 'confuse' && op.once, 'Kyoka Suigetsu confuses foes only the first time Aizen enters');
}

// ---- training and held items ----
{
  ok(battleStat(100, 50, false, 32, 31, natureMult('pow-spe', 'pow')) === 167, 'Lv50: base 100 with 32 EV points and a +10% nature is 167');
  ok(battleStat(100, 50, false, 0, 0, 1) < battleStat(100, 50, false, 0, 31, 1), 'A 0 IV gives a lower stat than 31');
  ok(battleStat(100, 50, true, 32, 31) === battleStat(100, 50, true, 0, 31) + 32, 'Each Vitality EV point is +1 at Lv50');
  const ev = cleanStat('evs', { vit: 40, pow: 32, spe: 32 });
  ok(ev.vit === 32 && ev.pow === 32 && ev.spe === 2, 'EV overrides are capped at 32 a stat and 66 in all', JSON.stringify(ev));
}
const target = () => data.entrants.find(e => e.final && !e.types.includes('Spirit') && e.stats.vit < 80 && !e.abilities.some(a => a.ab.sturdy));
{
  const t = target();
  const B = battle([build('saitama', ['serious-punch'])], [{ ...build(t.key, ['splash']), item: 'last-thread' }], 5, { level: 50 });
  ok(logHas(B, /hangs on by its Last Thread/), 'Last Thread survives a one-hit knockout at full Vitality');
}
{
  const t = target();
  const B = battle([{ ...build('saitama', ['serious-punch', 'splash']), item: 'iron-gauntlet' }], [build(t.key, ['splash'])], 6, { level: 50 });
  ok(!logHas(B, /\(A\) uses Splash/), 'Iron Gauntlet locks the user into its first move');
}
{
  const wall = data.entrants.find(e => e.final && e.learn.some(l => l.id === 'protect'));
  const B = battle([{ ...build(wall.key, ['protect']), item: 'bento-box' }], [build('saitama', ['serious-punch'])], 7, { level: 50, format: 'singles' });
  ok(B.sides[0].mons[0].item?.id === 'bento-box', 'Held items reach the battler');
}
{
  // Ward Charm halves the first super effective hit of its type
  const t = data.entrants.find(e => e.final && e.types.length === 1 && e.types[0] === 'Fire' && !e.abilities.some(a => a.ab.sturdy));
  const atk = data.entrants.find(e => e.final && e.learn.some(l => { const m = data.moves.get(l.id); return m.type === 'Water' && m.category !== 'Status' && m.power >= 60 && !m.fx.hits; }));
  const mv = atk.learn.find(l => { const m = data.moves.get(l.id); return m.type === 'Water' && m.category !== 'Status' && m.power >= 60 && !m.fx.hits; });
  const first = B => +(B.log.find(l => /\(B\) takes/.test(l))?.match(/takes (\d+)/)?.[1] || 0);
  const plain = battle([build(atk.key, [mv.id])], [build(t.key, ['splash'])], 9, { level: 50 });
  const warded = battle([build(atk.key, [mv.id])], [{ ...build(t.key, ['splash']), item: 'ward-charm:Water' }], 9, { level: 50 });
  ok(logHas(warded, /Ward Charm/) && first(warded) < first(plain) * 0.6, 'Water Ward Charm halves a super effective Water hit', `${first(plain)} vs ${first(warded)}`);
}
{
  // AI-trained teams: everyone gets a nature and 66 EV points, and no item repeats on a team
  const r = rng(11);
  const team = data.entrants.filter(e => e.final && e.sig).slice(0, 10).map(e => makeBuild(data, e, r, { level: 50 }));
  trainTeam(data, team, r, { training: 'ai', items: 'ai' });
  ok(team.every(b => b.nature && Object.values(b.evs).reduce((a, x) => a + x, 0) === 66), 'AI training gives every build a nature and 66 EV points');
  ok(new Set(team.map(b => b.item)).size === team.length && team.every(b => b.item), 'AI items: one each, no repeats on a team', team.map(b => b.item).join(', '));
  const ov = trainTeam(data, [makeBuild(data, team[0].e, r, { level: 50 })], r, { training: 'ai', items: 'ai', overrides: { [team[0].e.key]: { nature: 'grd-spe', item: 'bento-box' } } });
  ok(ov[0].nature === 'grd-spe' && ov[0].item === 'bento-box', 'Page overrides replace the AI pick');
}

// ---- competitive doubles ----
{
  const w = watchBattle(data, { format: 'comp', seed: 21 });
  const legends = seed => watchBattle(data, { format: 'comp', seed }).teams.map(t => t.filter(m => ['legendary', 'mythical'].includes(data.entrants.find(e => e.key === m.key).rarity)).length);
  ok([21, 22, 23, 24, 25].every(sd => legends(sd).every(n => n <= 1)), 'Competitive teams have at most 1 legendary or mythical');
  ok(w.teams.every(t => t.length === 6 && t.every(m => m.item && m.nature)), 'Competitive doubles: 6 a side, every character trained and holding an item');
  ok(w.turns <= 51, 'Competitive doubles ends by turn 50', String(w.turns));
  const S = runBatch(data, { format: 'comp', count: 30, seed: 4 });
  const games = Object.values(S.ent).reduce((n, e) => n + e.g, 0), wins = Object.values(S.ent).reduce((n, e) => n + e.w, 0);
  ok(games === S.battles * 12 && Math.abs(wins - (S.battles - S.draws) * 6) < 1e-9, 'A competitive draw counts as a non-win for both sides');
  const late = data.entrants.find(e => e.final && e.sig && e.learn.some(l => l.lv > 50));
  const lateIds = new Set(late.learn.filter(l => l.lv > 50).map(l => l.id)), r2 = rng(3);
  const picked = Array.from({ length: 60 }, () => makeBuild(data, late, r2, { level: 50, learnLevel: 100, movesets: 'random' })).some(b => b.moves.some(l => lateIds.has(l.id)));
  ok(picked, 'Builds scaled to Lv50 still pick moves learned after Lv50');
  const cap = runBattle(data, [[build('saitama', ['splash'])], [build('saitama', ['splash'])]], { rng: rng(1), turnCap: 50 });
  ok(cap.winner === -1 && cap.turn === 51, 'A battle still going at the turn limit is a draw', String(cap.turn));
}

// ---- the draft ----
{
  const LEG = e => ['legendary', 'mythical'].includes(e.rarity);
  const fin = data.entrants.filter(e => e.final && e.sig);
  const legs = fin.filter(LEG), regs = fin.filter(e => !LEG(e));
  const r = rng(31);
  const bring = ents => trainTeam(data, ents.map(e => makeBuild(data, e, r, { level: 50, learnLevel: 100 })), r, { training: 'ai', items: 'ai' });
  const mine = bring([...legs.slice(0, 2), ...regs.slice(0, 8)]);
  const fiveLeg = [...legs.slice(2, 7), ...regs.slice(8, 13)];
  const theirs = guessBuilds(data, fiveLeg, makeBuild, { level: 50, learnLevel: 100 });
  const d = draftSide(data, mine, theirs, { level: 50, pickLegendCap: 1 }, rng(2));
  ok(d.order.length === 6 && new Set(d.order).size === 6 && d.order.every(i => i >= 0 && i < 10), 'The draft picks 6 different characters from the 10');
  ok(d.order.filter(i => LEG(mine[i].e)).length <= 1, 'The draft picks at most 1 legendary or mythical');
  ok(d.predicted.length && d.predicted.every(x => [5, 6, 7, 8, 9].every(i => x.team.includes(i))), 'Against 5 legendaries, every predicted 6 holds all 5 of their others');
  ok(['Reading their 10', 'Prediction', 'My 6'].every(h => d.log.some(l => l.includes(h))) && d.log.some(l => /certain picks/.test(l)), 'The reasoning log explains the read, the prediction and the picks', d.log[0]);
  const S = runBatch(data, { format: 'comp', draft: true, bring: 10, count: 12, seed: 8 });
  ok(S.draft.g === S.battles * 2 && Object.values(S.bring).reduce((n, b) => n + b.b, 0) === S.battles * 20, 'Draft runs record every brought character and both predictions');
  ok(Object.values(S.turnHist).reduce((n, x) => n + x, 0) === S.battles, 'Every battle adds its length to the turn counts');
  const Lt = ladderTeams(data, { format: 'comp', draft: true, ladder: { fresh: 4, seed: 4 } });
  const SL = runBatch(data, { format: 'comp', draft: true, count: 8, seed: 9, ladder: { top: Lt.map(t => t.map(e => e.key)), seed: 4 } });
  const P = Object.values(SL.teamPick);
  ok(P.length && P.every(x => Object.values(x.pick).reduce((n, v) => n + v, 0) === x.g * 6 && Object.values(x.lead).reduce((n, v) => n + v, 0) === x.g * 2), 'Team runs record which 6 of each brought 10 were picked and which 2 opened');
  // a member the draft never picks is the one swapped out
  const base = Lt[0], k = teamKey(base), never = base[3].key;
  const picks = { [k]: Object.fromEntries(base.map(e => [e.key, e.key === never ? 0 : 1])) };
  const V = ladderTeams(data, { format: 'comp', draft: true, ladder: { top: [base.map(e => e.key)], variants: 6, picks, seed: 11 } }).slice(1);
  ok(V.filter(t => !t.some(e => e.key === never)).length >= 4, 'Search swaps out the members a team never picks first', V.length);
  const w8 = watchBattle(data, { format: 'comp', draft: true, seed: 3 });
  ok(w8.drafts.every(x => x.bring.length === 8 && x.bring.filter(b => LEG(b)).length <= 3) && w8.teams.every(t => t.length === 6), 'Bring 8, pick 6 is the default, with at most 3 legendaries or mythicals brought');
  // bring 8 with too many legendaries left no legal 6 and crashed the draft: every battle must now run
  const S8 = runBatch(data, { format: 'comp', draft: true, count: 60, seed: 21, tiers: ['legendary', 'mythical', 'pseudo'] });
  ok(S8.battles === 60 && S8.draft.g === 120, 'Bring 8 drafts run even from a legendary-heavy pool', S8.battles);
  const w = watchBattle(data, { format: 'comp', draft: true, bring: 10, seed: 5 });
  ok(w.drafts.every(x => x.bring.length === 10 && x.bring.filter(b => LEG(b)).length <= 5), 'A brought 10 holds at most 5 legendaries or mythicals');
  ok(Object.keys(S.leadPair).length && Object.values(S.leadPair).reduce((n, v) => n + v.g, 0) === S.battles * 2, 'Draft runs record both opening pairs of every battle');
  ok(Object.keys(S.core).every(k => /^[^|]+([>+])[^|]+\|\w+$/.test(k)), 'Cores are recorded as enabler>partner or a+b with their kind', Object.keys(S.core)[0]);
}

// meta summary: categories from hand-made totals
{
  const byKey = new Map([['a', { name: 'A' }], ['b', { name: 'B' }], ['c', { name: 'C' }], ['d', { name: 'D' }], ['l', { name: 'L', rarity: 'legendary' }]]);
  const S = {
    bring: { a: { b: 40, p: 40, pw: 22, lead: 10 }, b: { b: 40, p: 30, pw: 12, lead: 5 }, c: { b: 40, p: 10, pw: 4, lead: 1 }, d: { b: 40, p: 35, pw: 20, lead: 5 }, l: { b: 30, p: 20, pw: 12, lead: 4 } },
    core: { 'a>b|tailwind': { g: 12, w: 9 }, 'a>d|tailwind': { g: 10, w: 6 }, 'a>l|tailwind': { g: 8, w: 5 }, 'c>b|redirect': { g: 8, w: 7 }, 'b+d|cover': { g: 10, w: 5 } },
    leadPair: { 'a+b': { g: 12, w: 8 } },
    vsChar: { 'c>d': { g: 10, w: 9 }, 'b>a': { g: 10, w: 5 } },
    item: { 'a|calm-incense': { g: 30, w: 16 } }, nature: { 'a|spe-pow|support': { g: 30, w: 16 } },
  };
  const m = metaSummary(S, { byKey, minGames: 8 });
  ok(m.cores.find(c => c.keys.join('+') === 'a+b')?.label === 'Tailwind' && m.cores.every((c, i) => !i || m.cores[i - 1].sure >= c.sure), 'Cores carry their kind, surest first', m.cores);
  ok(m.general.length === 1 && m.general[0].key === 'a' && m.general[0].partners === 3, 'A support with 3 partners that wins is a general support', m.general);
  ok(m.specific.some(x => x.key === 'c' && x.top.key === 'b'), 'A support that wins far more with one partner is a specific support', m.specific);
  ok(m.answers.length === 1 && m.answers[0].key === 'c' && m.answers[0].vs === 'd', 'A rarely picked character that beats a popular one is an answer', m.answers);
  ok(m.legends[0].key === 'l' && m.legends[0].core?.with === 'a', 'Legendaries show their pick rate and core', m.legends);
  ok(m.builds[0].item.id === 'calm-incense' && m.builds[0].nature.id.preset === 'support', 'Common builds show the most used item and nature');
  ok(!m.hasTeams && /## Cores/.test(m.markdown) && /\| A \+ B \| Tailwind \|/.test(m.markdown), 'The summary renders as Markdown');
  const t = metaSummary(S, { byKey, minGames: 8, teams: [{ keys: ['a', 'b', 'd'], wr: 0.6, g: 20 }] });
  ok(t.best[0].cores.some(c => c.keys.join('+') === 'a+b'), 'Best teams list the cores inside them');
  const pk = metaSummary(S, { byKey, minGames: 8, teams: [{ keys: ['b', 'c', 'd'], wr: 0.6, g: 20, pick: { g: 20, pick: { b: 20, c: 2, d: 18 }, lead: {}, pickW: {} } }] });
  ok(pk.cores[0].keys.join('+') === 'b+d' && pk.cores[0].inTeam?.team === 0 && pk.best[0].bench.join() === 'c', 'Cores a top team actually picks come first, and its rarely picked members are set apart', pk.cores[0]);
}

// Forced archetypes: every team a search builds brings the plan, its draft picks it and the setter opens.
{
  const bad = ARCHETYPES.filter(a => {
    const R = roster(data, a, data.entrants), T = ladderTeams(data, { format: 'comp', draft: true, ladder: { archetype: a.id, fresh: 6, seed: 5 } });
    return !T.length || !T.every(t => fits(t.map(e => e.key), R, BRING));
  });
  ok(!bad.length, 'Every archetype builds teams that bring its setter and abusers', bad.map(a => a.id));
  const TR = roster(data, archetypeById('trickRoom'), data.entrants);
  const f = forced(TR, 'doraemon'), b = makeBuild(data, ent('doraemon'), rng(3), { format: 'comp', movesets: 'smart', force: f });
  ok(f.moves.includes('trick-room') && b.moves.some(l => l.id === 'trick-room'), 'A forced Trick Room setter always carries Trick Room', b.moves.map(l => l.id));
  const S = runBatch(data, { format: 'comp', draft: true, count: 16, seed: 6, ladder: { archetype: 'trickRoom', fresh: 4, seed: 6 } });
  const P = Object.entries(S.teamPick);
  const sum = (o, keys) => keys.reduce((n, k) => n + (o[k] || 0), 0);
  ok(P.length && P.every(([k, p]) => { const sk = k.split('+').filter(x => TR.setters.has(x)); return sum(p.pick, sk) >= p.g && sum(p.lead, sk) >= p.g; }), 'A forced team picks its setter and opens with it every game');
  ok(P.every(([k, p]) => k.split('+').filter(x => TR.abusers.has(x)).reduce((n, x) => n + (p.pick[x] || 0), 0) >= 2 * p.g), 'A forced team picks at least 2 of its abusers every game');
  ok(S.move['trick-room']?.uses > 0, 'Forced Trick Room teams set Trick Room up');
}

// Team search (sim/search.js) runs without the page: a small strongest-teams search and meta chain, battles in-process.
{
  const ctx = { stats: emptyStats(), done: 0, target: 3000, jobId: 1, random: rng(4), lastOpts: { format: 'duos' }, meta: { archetypes: [] },
    chain: { teams: [], detail: {}, h2h: {}, round: 0, rounds: 0 },
    send: async (total, ladder) => {
      const S = runBatch(data, { format: 'duos', teamSize: 2, count: total, seed: 9, ladder });
      mergeStats(ctx.stats, S); ctx.done += S.battles;
      return { full: S.full, h2h: S.h2h, detail: S.detail, pick: S.teamPick };
    } };
  const res = await searchTeams(ctx, 3000);
  ok(res.rows.length > 0 && res.rows.every((r, i) => !i || res.rows[i - 1].sure >= r.sure), 'Team search ranks teams by sure win rate');
  ctx.done = 0;
  await metaChain(ctx, 3000);
  ok(ctx.chain.teams.length >= 3 && Object.keys(ctx.chain.h2h).length > 0, 'Meta chain finds counter teams and plays them against each other', ctx.chain.teams.length);
  ctx.done = 0;
  await populationMeta(ctx, 4000);
  const wsum = ctx.pop.teams.reduce((a, t) => a + t.weight, 0);
  ok(ctx.pop.teams.length >= 4 && Math.abs(wsum - 1) < 1e-6, 'Population meta builds a pool with Nash weights adding to 1', `${ctx.pop.teams.length} teams, ${wsum}`);
}
{
  const x = nashMix([[0, 1, -1], [-1, 0, 1], [1, -1, 0]]);
  ok(x.every(v => Math.abs(v - 1 / 3) < 0.02), 'Nash mix of rock-paper-scissors is a third each', x.map(v => v.toFixed(3)));
  const y = nashMix([[0, 0.4, 0.6], [-0.4, 0, 0.2], [-0.6, -0.2, 0]]);
  ok(y[0] > 0.98, 'Nash mix puts everything on a team that beats all the others', y.map(v => v.toFixed(3)));
}

// Joint side actions: two Tailwind users on one side never both use it on the same turn.
{
  let doubled = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const B = runBattle(data, [[build('gojo', ['tailwind', 'tackle']), build('saitama', ['tailwind', 'tackle'])], [build('tanjiro/3', ['tackle']), build('giyu', ['tackle'])]], { rng: rng(seed), log: true, format: 'duos', turnCap: 3 });
    for (let t = 1; t <= 3; t++) if (B.log.filter(l => l.startsWith(`[${t}]`) && /\(A\) uses Tailwind/.test(l)).length > 1) doubled++;
  }
  ok(!doubled, 'A side plans together: no doubled Tailwind', doubled);
}

// The search AI replays battles exactly: replaying its recorded choices from the seed ends the same way,
// so every playout really starts from the position it is judging.
{
  const teams = [[build('gojo', ['tackle', 'protect']), build('saitama', ['tackle']), build('giyu', ['tackle'])], [build('tanjiro/3', ['tackle']), build('levi', ['tackle']), build('kaido', ['tackle'])]];
  const bo = { format: 'duos', rng: rng(3) };
  const B = playSearch(data, teams, bo, 0, BOTS.greedy, { iters: 6 });
  const R = replay(data, teams, { format: 'duos' }, B.replay);
  const B2 = playSearch(data, teams, { format: 'duos', rng: rng(4) }, [0, 1], null, { iters: 4 });
  const R2 = replay(data, teams, { format: 'duos' }, B2.replay);
  ok(B2.over && R2.winner === B2.winner && R2.turn === B2.turn, 'Search AI on both sides replays exactly too');
  ok(B.over && R.winner === B.winner && R.turn === B.turn && R.sides.every((s, i) => s.mons.every((m, j) => m.hp === B.sides[i].mons[j].hp)), 'Search AI battles replay exactly from their recorded choices', `${B.winner}/${B.turn} vs ${R.winner}/${R.turn}`);
}

// Hidden builds (opts.beliefs): while side 0 chooses, the foe shows the believed build's moves and stats, a move
// it has been seen using replaces a believed one, and its real build is back afterwards.
{
  const real = build('saitama', ['splash']), believed = { ...build('saitama', ['tackle']), evs: { pow: 252 } };
  const seen = [];
  const B = runBattle(data, [[build('saitama', ['splash'])], [real]], { rng: rng(1), turnCap: 2, beliefs: [[believed], null], decide: (kind, B, m) => {
    if (kind === 'action' && m.side.i === 0) { const f = B.sides[1].mons[0]; seen.push([f.moves.map(x => x.id).join(), f.raw.pow]); }
    return null;
  } });
  const f = B.sides[1].mons[0];
  ok(seen[0][0] === 'tackle' && seen[0][1] > f.raw.pow && seen[1][0] === 'splash' && f.moves[0].id === 'splash', 'Hidden builds: the AI sees the believed build, then the moves it saw', JSON.stringify(seen));
}

// Hidden builds: an ability stays hidden until it shows (here an immunity).
{
  const natsu = data.entrants.find(e => e.cid === 'natsu' && e.final);
  const fireUser = data.entrants.find(e => e.final && e.types.includes('Fire') && e.cid !== 'natsu');
  const fireMove = fireUser.learn.find(l => data.moves.get(l.id).type === 'Fire' && data.moves.get(l.id).category !== 'Status');
  const real = build(natsu.key, ['splash'], 'Fire Dragon Slayer'), seen = [];
  runBattle(data, [[build(fireUser.key, [fireMove.id])], [real]], { rng: rng(3), turnCap: 2, beliefs: [[build(natsu.key, ['splash'])], null], decide: (kind, B, m) => {
    if (kind === 'action' && m.side.i === 0) seen.push(B.sides[1].mons[0].abilityName);
    return null;
  } });
  ok(seen[0] === 'None' && seen[1] === 'Fire Dragon Slayer', 'Hidden builds: an ability shows once it absorbs a hit', seen.join(' > '));
}

// Difficulty levels (ai.js LEVELS): Hard is the full AI, Medium sometimes misses its best move.
{
  const team = ids => ids.map(id => { const e = data.entrants.find(x => x.cid === id && x.final); return build(e.key, e.learn.slice(-4).map(l => l.id)); });
  const teams = () => [team(['natsu', 'zebra', 'kaido', 'todoroki']), team(['goku', 'giyu', 'levi', 'dio'])];
  const play = (skill, seed) => runBattle(data, teams(), { rng: rng(seed), format: 'duos', log: true, turnCap: 50, skill }).log.join('|');
  ok([1, 2, 3].every(s => play(undefined, s) === play(['hard', 'hard'], s)), 'Levels: without its look-ahead, Hard plays exactly like the full AI');
  const act = skill => { let miss = 0; for (let s = 1; s <= 60; s++) runBattle(data, teams(), { rng: rng(s), turnCap: 3, skill: [skill, null], decide: (kind, B, m) => {
    if (kind !== 'action' || m.side.i !== 0) return null;
    const best = options(B, m, B.api, true)[0], got = chooseAction(B, m, B.api);
    if (got.type !== 'switch' && best.slot !== got.slot) miss++;
    return got;
  } }); return miss; };
  const medium = act('medium'), hard = act('hard');
  ok(medium > hard * 1.2, 'Levels: Medium misses its best move more often than Hard', JSON.stringify({ medium, hard }));
}

// The AI only knows what the wiki shows until it sees more: with the same characters but other moves and items on your
// side, its first turn is the same, for Hard and for Expert (which plays the next turns out). Seeing them, it would differ.
{
  const opts = { level: 50, learnLevel: 100, format: 'comp', movesets: 'random' };
  const pool = data.entrants.filter(e => e.final && e.sig && !['legendary', 'mythical'].includes(e.rarity));
  const side = (es, r) => trainTeam(data, es.map(e => makeBuild(data, e, r, opts)), r, { training: 'ai', items: 'ai' });
  const first = (n, luck, expert, seen) => {
    const pick = rng(n), es = [];
    while (es.length < 8) { const e = pick.pick(pool); if (!es.some(x => x.cid === e.cid)) es.push(e); }
    const you = es.slice(0, 4), foes = side(es.slice(4), rng(n + 1)), ability = e => e.abilities[0];
    // your real builds change with luck; the abilities stay, since entry effects show at once
    const yours = side(you, rng(luck)).map(b => ({ ...b, ability: ability(b.e) })), known = side(you, rng(7)).map(b => ({ ...b, ability: ability(b.e) }));
    let got = '';
    const bo = { rng: rng(n + 2), format: 'duos', level: 50, turnCap: 1, ...(seen ? {} : { beliefs: [null, known] }) };
    if (expert) playSearch(data, [yours, foes], bo, 1, BOTS.greedy, { turns: 2, iters: 32, onPlan: (B, s, acts) => { got += JSON.stringify([...acts]); } });
    else runBattle(data, [yours, foes], { ...bo, decide: (kind, B, x) => {
      if (kind !== 'action') return null;
      if (x.side.i === 0) return { type: 'move', slot: 0, target: B.api.foesOf(x)[0] };
      const a = chooseAction(B, x, B.api); got += `${a.type} ${a.slot} ${a.target?.name || a.to?.name}; `; return a;
    } });
    return got;
  };
  // Hard is told a guess; Expert the real item and ability with guessed moves and stats
  {
    const es = pool.slice(0, 4), real = side(es, rng(101)), guess = side(es, rng(7));
    const x = beliefsFor('expert', real, guess);
    ok(['medium', 'hard'].every(l => beliefsFor(l, real, guess) === guess), 'Medium and Hard only get the guess');
    ok(x.every((b, i) => b.item === real[i].item && b.ability === real[i].ability && b.evs === guess[i].evs && b.nature === guess[i].nature && b.ivs === guess[i].ivs && b.moves === guess[i].moves), 'Expert knows the item and ability but guesses the moves and stats');
  }
  for (const expert of [false, true]) {
    const N = expert ? 6 : 20, differs = seen => Array.from({ length: N }, (_, n) => first(n + 1, 101, expert, seen) !== first(n + 1, 202, expert, seen)).filter(Boolean).length;
    const hidden = differs(false), open = differs(true);
    ok(hidden === 0 && open > 0, `The AI's first turn doesn't depend on your hidden moves and items (${expert ? '2-turn look-ahead' : 'Hard'}, builds guessed)`, `changed in ${hidden} of ${N}; seeing them, ${open} of ${N}`);
    if (process.env.V) console.log(hidden, open, N);
  }
}


// Zero Requiem (r, 2026-12-09, option L3): only Demon Emperor Lelouch has it, and it boosts only the ally beside him.
{
  const ab = k => data.entrants.find(e => e.key === k).abilities.map(a => a.name);
  ok(!ab('lelouch').includes('Zero Requiem') && !ab('lelouch/2').includes('Zero Requiem'), 'Lelouch and Zero have no Zero Requiem');
  const zr = data.entrants.find(e => e.key === 'lelouch/3').abilities.find(a => a.name === 'Zero Requiem');
  ok(zr && zr.ab.faint.some(o => o.op === 'requiemAlly') && !zr.ab.faint.some(o => o.op === 'requiem'), 'Demon Emperor Zero Requiem boosts the ally beside him');
}
// Sound moves are found by name: Zebra's Thunder Noise (Hurricane) is one, so Sound Knocking boosts it.
{
  const zebra = data.entrants.find(e => e.key === 'zebra');
  ok(zebra.learn.find(l => l.id === 'hurricane').flags.sound, 'Thunder Noise counts as a sound move');
}
// Timed Calm Mind (r, 2026-12-12): Pain and Aizen's boost wears off at the end of the 3rd turn after use.
{
  for (const k of ['pain', 'aizen']) {
    const l = ent(k).learn.find(l => l.id === 'calm-mind-t3');
    ok(l && data.moves.get('calm-mind-t3').fx.boostTurns === 3 && !ent(k).learn.some(l => l.id === 'calm-mind'), `${k} has the 3-turn Calm Mind`);
  }
  const B = battle([build('pain', ['calm-mind-t3', 'psyshock'], 'Preta Path')], [build('tanjiro', ['headbutt'], 'None')], 3);
  ok(logHas(B, /boost wears off/), 'the timed Calm Mind boost wears off');
}
// Poseidon's Swords Dance gives +1 Power (r, 2026-12-12); everyone else keeps +2.
{
  ok(ent('poseidon').learn.some(l => l.id === 'swords-dance-p1') && !ent('poseidon').learn.some(l => l.id === 'swords-dance'), 'Poseidon has the +1 Swords Dance');
  ok(data.moves.get('swords-dance-p1').fx.boosts[0].stats.pow === 1 && data.moves.get('swords-dance').fx.boosts[0].stats.pow === 2, 'his gives +1, the normal one +2');
}
// Homura (r, 2026-12-12): Time Stop Shield also makes her quick moves do 1.5x; Time Stop Barrage has 4 uses.
{
  const ts = ent('homura').abilities.find(a => a.name === 'Time Stop Shield').ab;
  ok(ts.quickDraw && ts.atk.some(w => w.priority && w.mult === 1.5), 'Time Stop Shield: first move goes first, quick moves do 1.5x');
  ok(data.moves.get('time-stop-barrage').pp === 4, 'Time Stop Barrage has 4 uses');
}
// Blackbeard S2 and Pucci's attacking signature (r, 2026-12-26).
{
  const b = ent('blackbeard').stats, m = data.moves.get('made-in-heaven');
  ok(b.vit === 140 && b.grd === 100 && b.wil === 95, 'Blackbeard has Vitality 140, Guard 100, Will 95');
  ok(m.cat === 'Physical' && m.power === 120 && m.pp === 5 && m.fx.clearField && m.fx.noRepeat && m.fx.boosts[0].stats.spe === 1, 'Made in Heaven hits for 120, raises Speed by 1, ends fields and can\'t repeat');
}
// Darkness's Decoy raises only Guard, 5 uses (r, 2026-12-26).
{
  const m = data.moves.get('decoy');
  ok(m.fx.followMe && m.fx.noRepeat && m.pp === 5 && JSON.stringify(m.fx.boosts.map(b => [b.who, b.stats])) === '[["self",{"grd":1}]]', 'Decoy draws every move, raises only Guard by 1 and can\'t repeat');
  ok(ent('darkness').stats.vit === 70, 'Darkness has Vitality 70');
}
// Aizen, Whitebeard, Mahito and Shinra (r, 2026-12-26).
{
  const z = ent('aizen').stats, w = ent('whitebeard'), h = ent('mahito'), pops = w.abilities.find(a => a.name === 'Pops').ab;
  ok(z.vit === 100 && z.wil === 115, 'Aizen has Vitality 100, Will 115');
  ok(w.stats.pow === 140 && pops.allyFaint[0].stats.pow === 1, 'Whitebeard has Power 140 and Pops gives +1');
  ok(h.learn.some(l => l.id === 'recover-quarter') && !h.learn.some(l => l.id === 'recover') && data.moves.get('recover-quarter').fx.heal === 0.25 && data.moves.get('recover').fx.heal === 0.5, 'only Mahito heals 1/4 with his Recover');
  ok(ent('shinra/3').stats.vit === 100, 'final Shinra has Vitality 100');
}
// Pain (r, 2026-12-26).
{
  const p = ent('pain'), ab = p.abilities.find(a => a.name === 'Preta Path').ab;
  ok(p.stats.ene === 115 && !ab.immune.length && ab.def.length === 1 && ab.def[0].mult === 0.5 && ab.def[0].cat === 'Energy', 'Pain has Energy 115 and Preta Path halves Energy damage');
}
// Toga, Megumin, All Might and Muzan (r, 2026-12-26).
{
  const t = ent('toga').stats;
  ok(t.pow === 110 && t.vit === 90, 'Toga has Power 110, Vitality 90');
  ok(ent('megumin').stats.spe === 90, 'Megumin has Speed 90');
  ok(ent('all-might').stats.pow === 125, 'All Might has Power 125');
  ok(data.moves.get('black-blood-whips').pp === 3, 'Black Blood Whips has 3 uses');
}

if (fails) { console.log(fails, 'failed'); process.exit(1); }
{ // A 'pass' choice spends the turn: the foe still acts, the passer does nothing.
  const tanjiro = build('tanjiro', ['constant-flux']), murata = build('murata', [ent('murata').learn[0].id]);
  const B = battle([tanjiro], [murata], 3, { decide: (kind, B, m) => kind === 'action' && m.side.i === 0 ? { type: 'pass' } : undefined });
  ok(B.winner === 1 && !logHas(B, /\(A\) uses/), 'pass: the passer never moves and loses', B.log.join(' | '));
}
console.log('all passed');
