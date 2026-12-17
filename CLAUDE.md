# Familiar DB

Team wiki and battle simulator for Familiar, an anime creature-collector game designed by r (GitHub `zpivill`). Static site, no build step: `index.html` + `app.js` + `style.css`, data in `data/`, simulator in `sim/`. Run locally with `py serve.py` (http://localhost:8000). See README.md for the site.

## World, story and design work

**Read the Design page first:** the `design` entry at the top of [data/wiki.json](data/wiki.json) (shown at `#design`). It holds the spine (the big picture every idea is checked against), the two readings table (what each system seems to be vs what is true), the region beat sheet, a dated decision log and "Where we paused". It is the handoff: a new thread should not need to reread old threads.

- Plan in four steps: spine, two readings table, region beat sheet, then build one city fully and feed back before the next.
- Work with r in small pieces: options with a lean, one question at a time. r's ideas come first. Tag Claude's fill-ins as `proposal` until r accepts.
- When something is decided, in the same PR: update its item's tag (`s`: decided / proposal / open) or table cell, add a decision log line with the date, and rewrite "Where we paused".
- **The Story page is the story board** (`story` entry in data/wiki.json, field `board`, drawn by board.js): the one main copy of story and lore. Keep it in step with the Design page in the same PR. Plot holes are its `holes` (pinned on cards by number); after the plot-hole push, the story is frozen and new ideas go to its `later` lane. Use the cast's names (Sól, Kári, the mentor) everywhere. Its storyboard panels come from each city event's `shots` ({set, who, say, cap, fx, close}; sets and effects are listed in board.js): when a scene changes, update its shots too.
- Each city's places, event script (scenes + dialogue), Fray encounter tables, trainers and people live on its own page in data/wiki.json (id `city-<name>`, e.g. `#city-reykjavik`). Events may carry `when`, `where`, `who` and `lines` ([speaker, line]). City 1 events also carry the game's story fields: `id` (flag + scene id), `needs` (flags first), `goal` (quest tracker line), `target` (Studio part name), `sets` (extra flags), `steps` ([{goal, target}] before the target), `battle` ({trainer, at}: a trainer battle after line `at`, the rest plays after a win), `pick` ({at, level}: starter pick after line `at`), `tutorial` ({at, party, foe}: a battle with a set party vs a story-only foe), `gives` ({item: count} on finish), `ice` (arena slide rooms as rows of `# . S E`), `cut` (cutscene steps: camera, actor moves, effects keyed to line counts; format in the game repo's `src/shared/Cutscene.luau`); tools/export-roblox.mjs checks them.
- New ideas must fit the spine and touch a row of the two readings table; say which.

## Balance and AI work

**Read [docs/BALANCE.md](docs/BALANCE.md) first.** It explains the data shape, battle rules, the competitive format, every file in `sim/`, how the battle and draft AIs score things, how to run batches, and known weaknesses. Past runs and findings are in [docs/balance-history.md](docs/balance-history.md); add new results there.

Rules that always apply:

- Don't change characters' stats, moves or abilities without r. Bring options with a lean and numbers. AI and tooling fixes are fine to make, with their effect on results stated.
- Moves and abilities must fit the character's canon (name the scene or trait). Gags are the only exception.
- Trust only results that repeat across 2+ runs with different seeds; archetype gaps under ~15 points are noise.
- Don't flag copyright or takedown risk; r handles it.
- Hidden dev roles are for balancers, never told to players.

## Roblox export

`node tools/export-roblox.mjs <game repo>/src/shared/Data` writes the game data (familiars, moves with compiled effects, rules, City 1 events, Fray tables and trainers) as JSON modules for the familiar-game repo. It drops hidden dev roles and balance notes and fails if any reach the output. Re-run it after any data change the game needs.

The game's battle engine (`src/shared/Battle/Engine.luau` there) is a Luau port of `sim/battle.js`, like `engine/` is the Rust one. After any change to `sim/battle.js`, `sim/rules.js` or `sim/compile.js`: make the same change in Engine.luau, re-run the export, then `node tools/roblox-parity.mjs <game repo>/tests/parity-expected.json` and `lune run tests/run` in the game repo (must say the battles are identical).

The game's trainer AI (`src/shared/Battle/AI.luau`) is a Luau port of `sim/ai.js`. After any change to `sim/ai.js`, make the same change there and re-run the same parity steps (its "AI battles" set must say identical).

## Checks

```sh
node sim/test/mechanics.mjs        # must print "all passed"
node sim/cli.mjs 2000 comp 1 --draft
node engine/tests/parity.mjs 200 comp 3 --draft --hp=3   # after any sim/ change: the Rust sim (engine/) must still say identical
```
