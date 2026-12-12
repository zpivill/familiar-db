// Move Threads (the game's TMs): who can learn which, worked out from the data.
// data/moves.json `threads` lists the 16 Move Threads ({ no, move, band, found }); Protect's has
// learners: "non-legendary" (every character except legendaries and mythicals, r 2026-12-09) and `except`.
// Every other Move Thread goes to the characters whose `threads` list names it ({ move, from?, why }),
// from form `from` (1 = the first form) on. Later forms keep what an earlier form could learn.
// Nothing here changes battles: the sim does not draw Move Thread moves unless a caller adds them.

// threadLearners(characters, movesFile) -> Map(form key -> [{ no, move, why }]) in Move Thread order
export function threadLearners(characters, movesFile) {
  const defs = movesFile.threads || [];
  const no = new Map(defs.map(d => [d.move, d.no]));
  const out = new Map();
  const add = (k, x) => (out.get(k) || out.set(k, []).get(k)).push(x);
  for (const c of characters) {
    const knows = new Set(c.stages.flatMap(s => [...(s.learn || []).map(l => l.move), s.signature]));
    const keys = c.stages.map((s, i) => i ? `${c.id}/${i + 1}` : c.id);
    for (const d of defs) {
      if (d.learners !== 'non-legendary') continue;
      if (['legendary', 'mythical'].includes(c.rarity) || (d.except || []).includes(c.id) || knows.has(d.move)) continue;
      for (const k of keys) add(k, { no: d.no, move: d.move, why: 'Every character except legendaries and mythicals.' });
    }
    for (const t of c.threads || []) {
      if (!no.has(t.move)) throw new Error(`${c.id}: "${t.move}" is not a Move Thread`);
      keys.forEach((k, i) => { if (i + 1 >= (t.from || 1)) add(k, { no: no.get(t.move), move: t.move, why: t.why || '' }); });
    }
  }
  for (const v of out.values()) v.sort((a, b) => a.no - b.no);
  return out;
}
