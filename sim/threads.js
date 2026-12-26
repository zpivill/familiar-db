// Move Threads (the game's TMs): who can learn which, from the data.
// data/moves.json `threads` lists the 16 Move Threads ({ no, move, band, found }). Each character's `threads`
// list names the Move Threads it can learn ({ move, from?, why }), from form `from` (1 = the first form) on;
// later forms keep what an earlier form could learn. Protect is on every character except legendaries and
// mythicals (r, 2026-12-09); sim/tm-check.mjs checks that and the rest.
//
// The game's level-up learnsets never include these. The simulator adds them to each form's move pool only
// when asked: prepare(characters, moves, { threads: true }).

// threadLearners(characters, movesFile) -> Map(form key -> [{ no, move, why }]) in Move Thread order
export function threadLearners(characters, movesFile) {
  const no = new Map((movesFile.threads || []).map(d => [d.move, d.no]));
  const out = new Map();
  for (const c of characters) {
    const keys = c.stages.map((s, i) => i ? `${c.id}/${i + 1}` : c.id);
    for (const t of c.threads || []) {
      if (!no.has(t.move)) throw new Error(`${c.id}: "${t.move}" is not a Move Thread`);
      keys.forEach((k, i) => { if (i + 1 >= (t.from || 1)) (out.get(k) || out.set(k, []).get(k)).push({ no: no.get(t.move), move: t.move, why: t.why || '' }); });
    }
  }
  for (const v of out.values()) v.sort((a, b) => a.no - b.no);
  return out;
}

// The Move Thread moves form `j` (0 = first form) of character `c` can learn: [move id].
export const formThreads = (c, j) => (c.threads || []).filter(t => (t.from || 1) <= j + 1).map(t => t.move);
