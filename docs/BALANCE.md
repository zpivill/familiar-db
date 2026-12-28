# Balance and AI handoff

This is the guide for anyone (person or Claude) picking up **character balancing** and **battle AI work** on Familiar. Read it before you open the code. It explains how the simulator is put together, what each file is for, how to run batches, how the AI thinks, what has been tried so far, and the design rules that every balance change has to follow.

The results of earlier balance runs are in [balance-history.md](balance-history.md). The README covers the site itself (roster, wiki pages, editing).

## Contents

1. [Ground rules from r](#1-ground-rules-from-r)
2. [Data: characters, moves, abilities, stats](#2-data-characters-moves-abilities-stats)
3. [Battle rules](#3-battle-rules)
4. [The competitive format](#4-the-competitive-format)
5. [Simulator architecture (sim/)](#5-simulator-architecture-sim)
6. [How the battle AI chooses moves](#6-how-the-battle-ai-chooses-moves)
7. [How the draft AI picks its 6](#7-how-the-draft-ai-picks-its-6)
8. [Builds: EVs, natures, IVs, items](#8-builds-evs-natures-ivs-items)
9. [Archetypes](#9-archetypes)
10. [Running batches](#10-running-batches)
11. [Reading results: trust only what repeats](#11-reading-results-trust-only-what-repeats)
12. [Known weaknesses and open questions](#12-known-weaknesses-and-open-questions)
13. [Making a change, step by step](#13-making-a-change-step-by-step)

---

## 1. Ground rules from r

r owns the game design. These rules come from r and they are not up for change without asking r.

- **Decide balance changes together with r.** Don't change a character's stats, moves or abilities on your own. Run the numbers, then bring r two or three options with your lean and what each one does to the results. AI and tooling fixes (sim/ai.js, sim/draft.js, reports) can go ahead on their own, since they don't change the game, but say what they change in the results.
- **After every change, test it in the real game before moving on** (r, 2026-12-12). Once a change is in data/ and the books: export, then plain 300k on 4 seeds with the real engine (`cd engine && ./target/release/familiar-sim 300000 comp <seed> --draft --hp=3 --forms=all --builds=books/book-fit1.json,...,books/book-fit4.json`), and report the changed character's picked win rate and anyone else who moved more than about 5 points against the previous run.
- **Moves and abilities must fit canon.** A fan should recognise every signature move and ability as that character's, and you should be able to name the scene or trait it comes from. No generic filler. The only exception is a pure gag or a well-known funny trait (for example Kaido's Drunk ability). If a balance fix needs a new tool on a character (a barrier, redirection, speed control), only give it where the anime backs it.
- **Renamed moves keep their generic name.** Only very basic moves are reused without a rename. Every renamed move shows its generic move in brackets in the UI, for example "Water Wheel (Waterfall)", so the power level is obvious. In data that's `"move": "waterfall", "as": "Water Wheel"` in a learnset.
- **Hidden roles.** Each character has one or two dev roles (`roles` in characters.json: Attack, Support, Speed, Defence, Gimmick, Setter, Terrain, Buffer, Priority...). They describe intent for balancers and are never told to players in the game (they may show on the team site for now). Roles are intent, not locks: an attacking build of a support is fine.
- **The goal is many viable metas.** Balance for a VGC-like competitive doubles format where many cores and counter teams are viable and a creative build can beat a copied meta team. Not "make every character equal".
- **Tiers are progression, not power promises.** Each character has a hidden encounter tier (`rarity`): starter, first-route, pre-mid, mid, post-mid, pseudo, mythical, legendary. First-routers can't be overpowered, but a few may have niche builds. Mythicals are almost always weaker than legendaries. Villains default to legendary.
- **Mono-types vs dual types:** dual types have an edge. Some monos (not all) get about +25 stat total to make up for it; others make up for it through abilities and team fit. Decide case by case.
- **No copyright or takedown flags.** r has decided to remodel characters as needed. Don't raise copyright risk on picks unless r asks.
- **Gag characters are on purpose** (Cole Palmer, Sunthorn Phu, the Bocchi the Rock band, Inazuma Eleven players and others). They stay. Gags can be weak.

## 2. Data: characters, moves, abilities, stats

Everything the simulator knows comes from two files. A balance change is almost always an edit to one of them.

### data/characters.json

An array of 175 characters. Each has `id`, `name`, `anime`, `villain`, `gag`, `rarity` (tier, see above), optional `early: true`, `roles`, `roleNote`, `abilities`, and `stages` (one per form). Example, trimmed:

```json
{
  "id": "kaido", "name": "Kaido", "anime": "One Piece", "villain": true, "rarity": "legendary",
  "stages": [{
    "name": "Hybrid Kaido", "types": ["Beast", "Fire"],
    "stats": { "vit": 150, "pow": 140, "grd": 120, "ene": 100, "wil": 90, "spe": 80 },
    "signature": "boro-breath",
    "learn": [
      { "lv": 1, "move": "bite", "as": "Dragon Bite", "why": "Off-type (Dark): a dragon's jaws." },
      { "lv": 60, "move": "outrage", "as": "Ragnaraku" }
    ]
  }],
  "abilities": [
    { "name": "Strongest Creature", "text": "At full Vitality he takes 0.75x damage, and a hit that would knock him out leaves him at 1.", "like": "Multiscale + Sturdy" },
    { "name": "Thunder Bagua", "text": "His physical moves do 1.2x and have a 10% chance to Stun.", "like": "club boost", "hidden": true }
  ],
  "roles": ["Attack", "Defence"]
}
```

- **Stats** (per form): `vit` Vitality (HP), `pow` Power (physical attack), `grd` Guard (physical defence), `ene` Energy (energy attack), `wil` Will (energy defence), `spe` Speed. These replace the Pokémon names hp/atk/def/spa/spd/spe.
- **Forms:** each form in `stages` is its own entrant in the sim, keyed `id` for the first form and `id/2`, `id/3` for later ones (so `asta/3` is Devil Union Asta). `level` on a form is the level it evolves at; `"lv": "evo"` in a learnset means learned on evolving. Later forms keep earlier moves.
- **Abilities:** up to two plus one `hidden`. A form can override with its own `abilities`. Each battle rolls one. `like` names the Pokémon effect it works like, for balancers.
- **Learnsets:** `learn` is the per-form level-up list. `as` is the character's name for a generic move. An off-type move needs a `why` from the anime.
- **Move Threads (TMs):** `threads` on the character lists the Move Threads it can learn ({ move, from?, why }); `data/moves.json` `threads` defines the 16 (Protect: every character except legendaries and mythicals). **The sim uses them** (2026-12-12): `prepare(..., { threads: true })` adds each form's Move Thread moves to its move pool, learnable from level 1. On in `sim/cli.mjs`, the Simulator page, Battle vs AI and `sim/export.mjs` (so the Rust sim too); pass `--no-threads` to the CLI, to `sim/export.mjs` and to `engine/tests/parity.mjs` to compare without them. Off in the game's own learnsets (`tools/export-roblox.mjs`, `tools/roblox-parity.mjs`) and in the rule tests. Build books fix 4 moves, so a book only uses a Move Thread move after a re-fit (`--optimize`). `sim/threads.js` reads them; `node sim/tm-check.mjs --ranks=docs/tm-hm-ranks.json` checks them (no move a character already has, no near-copy, nobody in the top quarter of its tier except Protect). See [TM-HM.md](TM-HM.md).

### data/moves.json

`{ note, moves: [...] }`, 466 moves. Generic move:

```json
{ "id": "tackle", "name": "Tackle", "type": "Neutral", "category": "Physical", "size": "light", "power": 40, "accuracy": 100, "pp": 30, "basic": true }
```

Fields: `id`, `name`, `type`, `category` (Physical, Energy or Status), `size` (light 40-60 power / 20-30 PP, standard 70-90 / 10-15, heavy 100-120 / 5-8, status, signature), `power`, `accuracy`, `pp`, optional `priority` and `effect` (plain English), `basic: true` if anyone can learn it without a rename. Signature moves add `signature: true`, `owner` (character id), `form` (0 = first form) and `source` (the scene it comes from). Every character battles with 4 learnset moves plus its signature, which is always on.

### Effects are plain English, compiled by sim/compile.js

Move `effect` text and ability `text` are read sentence by sentence by regex patterns in `sim/compile.js` and turned into rule objects (`fx` for moves, `ab` for abilities). **If you write a new effect in the same style as existing ones, it works with no code change.** Any sentence that mentions a mechanic but matches no pattern goes into `unsupported` and is listed on the Simulator's **Rules** tab, so check there after editing text. Known unsimulated effects: Snatch, Time Leap, Mind Read.

## 3. Battle rules

All tunable numbers live in `sim/rules.js` (`RULES`, `COMPETITIVE`, `TRAINING`, `ITEMS`, `ITEM_NUM`), so most rule changes are one edit and a rerun.

- **Types:** 15 types (Fire, Water, Ice, Wind, Earth, Lightning, Light, Dark, Spirit, Cosmic, Time, Tech, Beast, Blood, Neutral). The chart is the draft chart from the game map, defined as SUPER / RESISTS / IMMUNE tables in rules.js.
- **Damage:** Pokémon-style formula (`calc` in sim/battle.js) with level, attack / defence stats, stage boosts, STAB 1.5x, crits 1.5x, random roll 0.85-1, spread 0.75x in doubles, screens 1/2 (singles) or 2/3 (doubles), fields 1.3x for their type.
- **Stats:** `battleStat` in rules.js, Pokémon style. Without training every copy has IV 31 and no EVs or natures.
- **Vitality multiplier (`hpScale`):** multiplies Vitality to make battles last longer. Page default is x1. Singles tests used x2. **Competitive balance runs use x3**, which gives about 10-11 turn battles and lets support moves matter (see history).
- **Status effects** (type-linked, one at a time; Confuse stacks): Burn (Fire: halves physical damage, 1/16 chip), Freeze (Ice: can't act, 25% thaw a turn, max 3 turns), Stun (Lightning: 25% lose a turn, half Speed), Bleed (Blood: 1/16, 2/16, 3/16... growing), Curse (Spirit/Dark: Energy x0.5, Will x0.75), Sleep (1-3 turns), Confuse (Time/Wind: 2-5 turns, 1/3 self-hit). Own-type status immunity is on (Fire can't be Burned, etc).
- **Stat stages:** +1 = 1.5x, +2 = 2x, up to ±6. Boosts last until the character switches out or is knocked out, except a move whose text says "The boost wears off after N turns" (`fx.boostTurns`): its gain is taken back at the end of turn (use turn + N), so it works for the N turns after use. Pain and Hogyoku Aizen's Calm Mind (`calm-mind-t3`) wears off after 3 turns (r, 2026-12-12).
- **Fields** last 5 turns (8 with Field Anchor). Turn cap 100 (a draw) outside the competitive format.
- **Choices Claude made that r hasn't confirmed:** the damage formula, IV 31, own-type status immunity, Curse strength, 5-turn fields. Ask r before treating them as final.

## 4. The competitive format

This is the format balance is aimed at. Defined by `COMPETITIVE` in rules.js and `withFormat` in sim/batch.js (format id `comp`).

- **Bring 8 (default) or 10, pick 6, doubles using all 6.** Open team sheets show characters only; builds are hidden and the AI has to guess them.
- **Legendary / mythical caps:** at most 1 in the picked 6 (0 is fine). In the bring, at most `min(5, bring - 5)`: 3 when bringing 8, 5 when bringing 10. Mythicals share the legendary slot (r ruled out a separate mythical slot, 2026-12-26).
- **Level 50,** with any move learned up to Lv100 allowed. Moves, abilities and forms are not changed by the scaling.
- **Builds:** 66 EV points, max 32 per stat, each point = +1 at Lv50. Natures +10% / -10% (never Vitality). IVs 0-31 per stat, default 31. One held item each, one of each item per team (a typed item of each type counts separately). One copy per character.
- **Order:** the 6 are picked at once in order; the first two open.
- **50-turn cap, then a draw that counts as a non-win for both sides** (`drawScore: 0`), so stalling gains nothing.
- **18 held items** in rules.js `ITEMS`, placeholder names with the Pokémon item in `like` (Last Thread = Focus Sash, Iron Gauntlet = Choice Band, etc).

## 5. Simulator architecture (sim/)

Plain ES modules, no build step, no dependencies. Everything except page.js and play.js runs in both Node and a browser Web Worker. Data flows like this:

```
data/*.json ─▶ battle.prepare() ─▶ entrants + compiled moves (compile.js)
                                     │
batch.runBatch(opts) ─ for each battle:
   pick teams (entrantPool / ladderTeams) ─▶ makeBuild() per character (moves + ability)
   ─▶ builds.trainTeam() (EVs, nature, IVs, item)        [comp / "AI-trained"]
   ─▶ draft.draftSide() for each side (pick 6, openers)  [comp with team preview]
   ─▶ battle.runBattle() ─ each turn ai.chooseAction() for each character
   ─▶ record() running totals into stats S
```

| File | What it does |
|---|---|
| `rules.js` | Type chart, every tunable number, competitive format constants, training limits, natures, the 18 items, `battleStat`. Start here for rule changes. |
| `compile.js` | Reads move `effect` and ability `text` sentences into rule objects. `compileMove`, `compileAbility`, `moveFlags` (contact, punch, slice, sound... worked out from names). Unread sentences go to `unsupported`. |
| `battle.js` | The engine. `rng(seed)` (seeded, so any battle can be replayed), `prepare(chars, moves)` (forms to entrants), `runBattle(data, teams, opts)` (one battle, turn by turn, with `calc`, speed, statuses, fields, items, ability hooks). Exposes an `api` object to the AI. `opts.decide` lets the Battle vs AI page inject player choices. |
| `ai.js` | The battle AI: `chooseAction` (pick a move/target or a switch each turn), `chooseReplacement` (who comes in after a faint), `estDamage`. See section 6. |
| `builds.js` | AI training and items: EV `PRESETS`, `kit` (what a moveset says about its job), `autoTraining`, `trainTeam` (greedy item handout, one of each per team), `cleanStat`. |
| `draft.js` | The draft AI for team preview: `guessBuilds`, quick damage-race `matchups`, `synergy`/cores, two-level prediction, `draftSide`, the readable `reasoning` log, `predictionHit`. See section 7. |
| `archetypes.js` | The 11 forced team archetypes (setters, abusers, plan moves) and helpers `roster`, `fits`, `forced`. See section 9. |
| `batch.js` | Runs many battles keeping only running totals. `makeBuild` (moveset picking, "smart" weighted by `rateMove` or random), `entrantPool` (tier / form / gag filters, bans), `ladderTeams` (team search generations: keep, swap, cross, fresh), `runBatch`, `watchBattle` (one battle with a full log), `withFormat`. |
| `meta.js` | `metaSummary`: the Meta tab and its Markdown download (cores by kind, general / specific supports, answers, legendaries, openers, builds). |
| `worker.js` | Web Worker wrapper: `init`, `run` (posts progress chunks), `watch`. |
| `search.js` | **Team search** (Strongest teams, Meta chain, bans, archetype rounds; population meta, CLI only), shared by the page and the CLI. Runs battles through a `ctx.send` it is given and keeps its progress on `ctx`. |
| `page.js` | The Simulator page `#sim` (classic script using app.js globals): settings, splitting runs across workers, all the report tabs. Loads search.js for team searches. |
| `play.js` | The Battle vs AI page `#play`: a human plays one side, including Competitive doubles with team preview. It replays the battle from its seed up to each player choice, using `runBattle`'s `opts.decide` hook. |
| `cli.mjs` | Terminal runner (see section 10): plain batches, team searches and meta chains, split across every core with `node-worker.mjs` (runs worker.js in a Node worker thread). |
| `city.mjs` | Plays City 1's real trainers (read from data/wiki.json) against a likely player team at a chosen level, team size and AI level. Re-run it after changing a trainer's team or an early character. |
| `bench.mjs` | AI test bench (see section 10): strength against fixed opponents, and how far saved meta chains agree. |
| `tune.mjs` | Searches for better AI weights (`W` in ai.js) on every core (see section 10). |
| `mcts.js` | The **search AI** (see section 6): slow but much stronger, for measuring and later teaching the fast AI, not for big batches. `playSearch` plays one battle, `replay` checks it. |
| `bots/baselines.js` | The fixed opponents (random, greedy, frozen v1, mirror = current AI) shared by the bench, the tuner and the search AI. |
| `bots/ai-v1.js` | Frozen copy of ai.js from 2026-10-29, a fixed opponent for the bench. Never edit it; freeze a new copy (ai-v2.js) when a version is worth keeping. ai-v2.js is the step-2 AI, ai-v3.js the AI after gaps #4-#6 (2026-10-31), before foe prediction. |
| `tm-check.mjs` | Checks the TM/HM proposal in `docs/tm-hm-proposal.json` (see [TM-HM.md](TM-HM.md)): no pair may be a move the character already has, or a near-copy of one. `--patch=dir` writes a scratch `characters.json` with the Patterns added, for sim tests. Reads data, changes nothing. |
| `test/mechanics.mjs` | 63 rule checks. Run after every engine, AI, draft or data change. |
| `test/scenarios.mjs` | 12 hand-made doubles positions with a known right answer; prints how often the fast and search AI pick it. A measuring stick for AI changes, not a pass/fail check. |

**engine/** is a Rust port of the sim (battle.js, ai.js, builds.js, draft.js, batch.js, search.js and the cli) for big runs, about 15x faster. It gives the same results as the JS sim for the same seed (checked battle by battle by `engine/tests/parity.mjs`, which CI runs on every change to `sim/`, `engine/` or `data/`). The JS sim stays the source of truth and the only one on the page: **a change to how the JS sim plays must be made in engine/ too**, or CI fails. Data changes need nothing: `node sim/export.mjs` writes `engine/data.json` (moves compiled, entrants, archetype rosters) from `data/`. The search AI (mcts.js) and `--recheck` are ported too (`--ai=search --iters=128` plays both sides with it). Not ported: `--search=pop`, `watch`, the bench and the tuner.


## 6. How the battle AI chooses moves

`sim/ai.js`. Both sides use the same AI. By default it sees both teams' exact builds; with `--hidden` (batch `opts.hidden`, battle `opts.beliefs`) each side sees the foes' builds only as its draft guessed them (the book build with `--builds`), except the moves a foe has been seen using, an item it has used up, and an ability once it has shown (an entry effect, an immunity, a reaction to a hit, an end-of-turn, knockout or low-Vitality effect; silent damage multipliers don't show). With `--optimize --hidden`, the foes see each candidate build as the build they'd expect (the book's, or the plain one), so surprise builds can pay off. The search AI then also plays its playouts out against those guessed builds (`opts.assume`).

Each turn the AI scores every usable move against every target and a switch to its best bench character, and adds a little noise (`W.noise`). Protect's big "would be knocked out" bonus ignores foes it can knock out first. In doubles the first character asked plans the whole side: it takes each character's 4 best options and picks the best pair, scored together by `pairValue` (no doubled Tailwind, field or screen, no Helping Hand next to a partner that isn't attacking, a small cut for two hits on a foe one of them already knocks out, a bonus for two hits that only knock out together).

**Every number below lives in `W` at the top of ai.js** and was tuned by `sim/tune.mjs` on 2026-10-29 (see section 10). The numbers quoted here are the original hand-set ones, which the frozen `sim/bots/ai-v1.js` still uses. Tuning raised Protect when the foes can knock the user out (40 to 310), setup (x0.8 to x1.78), Tailwind and Trick Room, and every status move's total (x1.47), and lowered noise (0.3 to 0.17).

- **Attacks** (`attackValue`): expected damage as a share of the target's max Vitality (`estDamage`: real `calc` with average roll, multi-hit average, accuracy, immunities), capped at what's left, x100. **+55 for a knockout**, +30 more if priority lets a slower user land it. Side effects add a bit (status chance x18, flinch if faster, boosts, a bind's damage over its turns x`W.bind` 0.5), drawbacks subtract (recoil, self damage, recharge, self-confuse). Charge moves x0.55-0.7, delayed x0.6, sucker-type x0.65. Spread moves in doubles: sum over foes x0.75, minus damage to an ally hit by an "all" move.
- **Items** (gap #5): damage and Speed items count through `calc` and `speed` (Choice x1.5, Battle Coat, Overdrive Core, Type Emblem, Ward Charm); Choice lock and Battle Coat limit the moves. Knockout checks (`hitDamage`) let a full-Vitality foe with an unused Last Thread (or Sturdy) hang on against a single hit. Side effects are worth nothing into a Hooded Cloak, status into a Panacea Leaf, stat drops into a Clear Amulet, Taunt or Encore into a Calm Incense. Contact into Spiked Armor and the user's own Overdrive Core cost like recoil; a super effective hit that doesn't KO a Counterstrike Policy holder costs 16. Not scored: Bento Box, Rice Ball, Escape Scroll, Field Anchor (the search AI plays them out).
- **Predicting the foe** (gap #7, doubles): before scoring, each side works out what each foe will most likely do (`predict`: the foe's best option by this same scoring, without noise or switching, once per side per turn). An attack into a foe expected to Protect keeps only 20% of its score (`W.predictProtect` 0.8), unless the move gets through Protect; Protect's "would be knocked out" bonus only counts foes expected to attack.
- **Doubles targeting** (`duosTargets`): bonus toward the foe that threatens this side most (up to +14) and +15 when the ally can finish a knockout this turn.
- **Status moves** (`statusValue`): a hand-tuned score per effect. Examples: sleep/freeze 45 per open foe, Burn 38 on a physical attacker, hazards 12 + 6 per foe left, screens 20, Tailwind up to 34 when slower, Trick Room up to 38 when slower (and negative when faster), Protect 6 plus situational bonuses, healing by missing Vitality.
- **Setup moves:** (team and ally boosts count for whoever gets them, since 2026-10-31) scored as the extra damage the boost adds over the turns the receiver is likely to survive (`setupTurns`: from the foes' best hits, capped at 3; +1 turn with a Follow Me ally or screens, +0.5 when faster than both foes). Secondary stats are scored per stage and cut when the user is under threat.
- **Doubles support** (`duosSupportValue`, added on top): Helping Hand (ally's extra damage, +45 if it turns a hit into a knockout), Tailwind / Trick Room (+18 per speed matchup they flip in our favour), Protect (+40 when the foes can knock it out this turn, more if the ally gets a free knockout), Wide Guard (half the spread damage it would stop), Follow Me (+35 if the ally can set up, +45 if the ally is in knockout range and the user isn't).
- **Archetype plan bonus** (`planBonus`): +45 for the move that puts a forced archetype's plan up (see section 9).
- **Switching** (gap #8, 2026-10-31): only after at least one turn in. A switch is one more option on the moves' scale, to the bench character it scores best (`slotParts`, `switchValue`): the damage the hits aimed at this slot do to the incoming character instead of the current one (each foe at `W.switchSpread` 0.6 in doubles, none from a foe expected not to attack; a knockout avoided or walked into is worth `W.switchKo` 73.7), plus 100 x how much more the incoming character's best usable hit takes from a foe next turn (`W.switchNext` 1), minus `W.switchCost` 40 (+200 if a countdown is about to knock the current one out). It goes through noise and joint side planning like any move. The frozen v1 still uses the old rule (bad matchup, a bench member 0.5 better, 70% of the time; Choice-locked into a weak move).
- **Replacement after a faint:** the bench member with the best worst-case matchup against the foes on the field.

**Difficulty levels** (`LEVELS` in ai.js, 2026-12-26; `runBattle` `opts.skill = [side 0, side 1]`): Medium and Hard for trainers, Expert for bosses, meant to be played fair (`opts.beliefs`). Medium misses its best option 1 time in 5, has some noise and doesn't expect Protect. **Hard** takes the full AI's best options and plays each out over this turn (`playSearch` in mcts.js with `turns: 1`, 48 playouts, about 0.05 s a turn), counting the fast score of each option beside the result (`trust`). A side with no level plays the full AI, so balance runs are unchanged. **Expert** does the same over this turn and the next (`turns: 2`, 160 playouts a turn, about 0.25 s a turn), keeping the pair with the best position after them. The Play page (`#play`) uses all three, and the AI never sees the player's moves until they show (r, 2026-12-26): it predicts them as a standard build from the character's own learnset and abilities, what the wiki shows (`guessBuilds`). Stats are predicted from base stats, level and a usual training spread. Medium and Hard predict the item and ability too; Expert knows those two (`beliefsFor` in ai.js). `node sim/bench.mjs levels 600 1` measures Medium, `levels 40 1 hard` or `expert` the slower ones. (An Easy level existed for a day; r removed it on 2026-12-26.) Not ported to the Rust sim (it never uses them) or yet to the game's AI.luau.

**The search AI** (`sim/mcts.js`) is a second, slow AI built on top of this one. Each turn it takes each of its characters' 4 best options from the scoring above (plus a switch) and, for each pair, plays the rest of the battle out with new luck, 128 times a turn in all, choosing which pair to try next by UCB1. It keeps the pair it tried most. In those playouts the opponent plays as the current AI (2 in 3) or the frozen v1, picked per playout, so the search doesn't count on the foe playing like itself (greedy was dropped 2026-10-31: it rewarded plays that only beat a foe who never protects). A battle can't be copied mid-way, so each playout replays the battle from its seed with every recorded choice (both sides' choices are made outside the engine, with their own random numbers, so the replay is exact). It takes a few seconds a battle, so it's for the bench and for checking top teams, not 200k meta chains. It can run both sides of a battle (`playSearch(..., [0, 1])`, or `opts.ai = 'search'` in a batch): `cli.mjs --recheck=meta.json` uses that to replay a saved meta chain's final round robin and print each team's win rate under the fast AI and under the search AI, so a meta can be checked under strong play.

**What the fast AI doesn't do:** it looks one turn ahead (with both characters planned together in doubles, and a one-step guess at each foe's action since gap #7). It doesn't plan multi-turn lines beyond the setup estimate, and, without `--hidden`, sees every foe build exactly. See the checks in section 11.

## 7. How the draft AI picks its 6

`sim/draft.js`, `draftSide(data, mine, theirSeen, opts, r)`. Used when Competitive doubles has team preview on (bring 8/10).

1. **Guess their builds.** It sees only their characters, so `guessBuilds` gives each one a standard "smart" build (same guess every time for the same character, seeded by its key), then AI training and items for the whole bring.
2. **Quick matchups.** `matchups` scores every one of mine against every one of theirs with a damage race: turns to knock out each way (from the best hit, with STAB, type, accuracy, items), plus Speed, squashed with tanh to -1..1. Of abilities it counts type immunities, entry stat changes (Intimidate, "Speed rises on entry"; own boosts and the foe's drops) and flat stat multipliers; **damage multipliers and everything else are ignored.** It does no battle.
3. **Cores.** `synergy` scores each pair: Tailwind + mid-speed attacker, Trick Room + slow attacker, redirection + setup, Helping Hand + attacker, field + same-type attacker, screens + setup, and type cover (each resists the other's weaknesses).
4. **Prediction, two levels.** Level 1: their best 6 against my whole bring. Level 2: their best 6 against my likely level-1 picks. Blended 40% / 60% (`softmax` with `TEMP = 0.06`, keeps 24 teams).
5. **Pick.** Every legal 6 (at most 1 legendary/mythical) scored by expected result across the predictions, minus `RISK = 0.35` x the worst of the likely ones. A random choice among picks within 0.03 of the best, so the same bring doesn't always draft the same 6. Team score = coverage (best answer per foe) + 0.4 x worst-case exposure + 0.4 x average strength + 0.12 x synergy.
6. **Openers.** The pair that fits the openers it expects from them, plus a lead bonus for Fake Out, Tailwind / Trick Room, Intimidate, redirection. A forced archetype opens with its setter.
7. **Reasoning log.** Written from the same numbers: reading their bring, prediction, my 6 with one reason each, who's left out and why, risk. Shown in Watch a battle and on `#play`.

## 8. Builds: EVs, natures, IVs, items

`sim/builds.js`. With Training / Held items on "AI picks" (always on in Competitive doubles):

- `kit` reads a moveset: physical vs energy attacker, status count, setup, heal, Protect, Tailwind, Trick Room, redirection, screens, fields, STAB types.
- `autoTraining` picks an EV preset: Support (2+ status moves with team tools, or 1 or fewer attacks), Physical / Energy wall, Trick Room attacker (Trick Room team and Speed ≤ 70: 0 Speed IV, -Speed nature), Bulky attacker (Tailwind team or Speed < 75), otherwise Fast attacker. Nature raises what the preset invests in and lowers the unused attack stat. IVs 31, except 0 Speed on Trick Room attackers and 0 in an unused attack stat.
- `trainTeam` hands out items greedily from per-build `itemScores` (Choice items for pure attackers, Last Thread for frail ones and setters, Bento Box for walls and supports, Ward Charm against the worst weakness...), with a little noise, one of each per team.
- The Simulator's **Builds** tab overrides any character's build and reports how each item and nature did.
- **Build search (Rust sim only):** `familiar-sim --optimize=meta.json` finds each character's best build against a saved meta chain's teams and writes a *build book*; `--builds=book.json` then makes every batch, search and meta chain play those builds instead of random movesets and abilities (archetype-forced moves and abilities still win). For each character it tries one choice at a time: ability, the 6 movesets makeBuild draws most, the 6 EV presets, "outspeeds X" Speed spreads (the fewest Speed EVs that beat each meta character's usual Speed, attack stat at the cap, the rest in Vitality), "survives X" bulk spreads (for the 15 most common field characters whose best hit KOs the build from full or in two hits, the fewest Vitality plus defence EVs that survive one hit or two, keeping the Speed EVs), then every item. The candidate joins each non-archetype meta team in turn (replacing a random member, or itself) and plays a random field team; every option of one character plays the same battles, and options are cut by successive halving so the leaders play all `--per` battles (default 200; use 2000, below that the picks are noise). Each entry in the book keeps the win rate of every option tried and `gain`, best minus plain build on fresh battles. Builds from the book keep their item unless a teammate's book build already holds it.

## 9. Archetypes

`sim/archetypes.js`. The search on its own mostly finds damage-race teams, so 11 team plans can be **forced** in a meta chain ("Archetype rounds" setting) to test whether they hold up:

Tailwind offense, Trick Room, Fire field, Water field, Lightning field, Snow, Redirection + setup, Screens + setup, Gravity, Intimidate + Fake Out balance, Spread offense.

- Each archetype has a `setter(data, e)` and `abuser(data, e)` test that works from the data, so new characters join the archetypes they fit, and a `plan(fx, B, side)` test for the move that sets it up.
- A forced team must **bring** at least 1 setter and 3 abusers (`BRING`), its draft must **pick** at least 1 setter and 2 abusers (`PICK`), the setter opens, and the battle AI gets +45 for the plan move.
- The setter always carries the move or ability that sets the plan up, and an abuser carries the move it abuses it with (`forced`).

## 10. Running batches

### On the site

`#sim` (open locally with `py serve.py` or `start.bat`, then http://localhost:8000/#sim). Pick format, battles, tiers, forms, movesets, level, Vitality multiplier, Training / Held items, Team preview (bring 8 / 10 / off), Team search (Off, Strongest teams, Meta chain), Bans in counter rounds, Archetype rounds. Runs in Web Workers, a few thousand battles a second; Competitive doubles with the draft is about 15-20 ms per battle. Every table sorts and downloads as CSV; the Meta tab downloads as Markdown. **Watch a battle** shows one battle with its draft reasoning.

Settings used for the competitive balance runs: Competitive doubles, bring 8, every form, smart movesets, Vitality x3, 200k battles, Meta chain, Archetype rounds on.

`#play` lets a person fight the AI, which is the only way to test whether a combo plan works when played well.

### From the terminal

Node 18+, no install needed.

```sh
node sim/test/mechanics.mjs                    # rule checks, exits non-zero on failure
node sim/test/scenarios.mjs 20 8 128          # AI scenario positions: fast AI seeds, search AI seeds, search playouts
node sim/cli.mjs 5000 duel                     # 5,000 one on one battles: top and bottom 12 by win rate
node sim/cli.mjs 5000 team --trained --level=50 --size=6
node sim/cli.mjs 20000 comp 1 --draft          # competitive doubles, bring 8, seed 1
node sim/cli.mjs 20000 comp 1 --draft --bring=10
node sim/cli.mjs 1 comp 5 watch --draft        # one battle's draft reasoning and full log
# the balance-run setting: a 200k meta chain with archetype rounds, Vitality x3, saved for the bench
node sim/cli.mjs 200000 comp 1 --draft --hp=3 --forms=all --search=meta --arch --json=run1.json
node sim/bench.mjs strength 1000               # the AI against random, greedy, frozen v1 and itself
node sim/bench.mjs search 100 1 128             # the search AI vs the current AI, v1 and greedy, on every core (about 20 min)
node sim/cli.mjs 800 comp 5 --draft --hp=3 --forms=all --recheck=run1.json --iters=64   # replay run1's final round robin with the search AI on both sides (about 40 min)
node sim/bench.mjs stability run1.json run2.json run3.json   # how far meta chains (or population metas) with different seeds agree
# population meta: a pool of teams, its Nash mix and the best counter each round (about 8 min); --pool merges saved runs' teams
node sim/cli.mjs 200000 comp 1 --draft --hp=3 --forms=all --search=pop --arch --json=pop1.json
node sim/cli.mjs 100000 comp 11 --draft --hp=3 --forms=all --search=pop --arch --pool=pop1.json,pop2.json,pop3.json
node sim/tune.mjs 80 300 1                     # tune the AI's weights (W) against v1 + greedy, about 15 minutes on 4 cores
```

Arguments are `count format seed [watch]`; formats are `duel`, `team`, `duos`, `comp`. Flags: `--hp=3` (Vitality multiplier), `--forms=all`, `--search=best|meta|pop` (Strongest teams / Meta chain, the same code as the page; pop = population meta), `--pool=a.json,b.json` (pop only), `--arch` (archetype rounds), `--ban=3`, `--json=file`, `--workers=N` (default: every core). Results repeat exactly for the same seed and worker count. A 200k meta chain takes about 13 minutes on 4 cores.

### Fast runs with the Rust sim (engine/)

Same arguments and flags as `cli.mjs` (except `--search=pop` and `watch`), same results, and the `--json` file opens on the Simulator page with **Load results**. A 200k meta chain with archetype rounds takes about 40 seconds on 4 cores (the JS sim: about 11 minutes), so 1M battles is about 3-4 minutes and several seeds are cheap. With several workers, Rust runs repeat exactly for the same seed and worker count; JS runs on several workers can differ slightly because worker results arrive in varying order (on `--workers=1` the two match exactly).

```sh
node sim/export.mjs                         # after any data change: writes engine/data.json
cd engine && cargo build --release          # needs Rust (rustup.rs)
./target/release/familiar-sim 200000 comp 1 --draft --hp=3 --forms=all --search=meta --arch --json=run1.json
./target/release/familiar-sim 2000 comp 5 --draft --hp=3 --forms=all --recheck=run1.json   # run1's final round robin with the search AI on both sides (about 4 min on 4 cores)
./target/release/familiar-sim 40000 comp 5 --draft --hp=3 --forms=all --recheck=run1.json --ai=fast   # the same round robin replayed by the current fast AI (after an AI change, the saved column is the old AI's)
./target/release/familiar-sim 200000 comp 1 --draft --hp=3 --forms=all --search=meta --arch --check=2000 --json=run1.json   # both skill levels in one report (gap #11): the chain, then its final round robin with the search AI (the Meta tab shows both)
./target/release/familiar-sim 1 comp 3 --draft --hp=3 --forms=all --optimize=meta.json --builds=book1.json,... --teams=3 --per=2000   # team-aware builds (gap #10): each member of the first 3 meta teams searched inside its team
./target/release/familiar-sim 0 comp 1 --draft --hp=3 --forms=all --optimize=run1.json --per=2000 --json=book1.json   # build book for the whole roster against run1's teams (about 32 min on 4 cores)
./target/release/familiar-sim 200000 comp 1 --draft --hp=3 --forms=all --search=meta --arch --builds=book1.json --json=run2.json   # a meta chain with those builds
node engine/tests/parity.mjs 200 comp 3 --draft --hp=3   # JS and Rust on the same single-thread batch: must say identical
```

**Windows, no install:** every push to main that touches `sim/`, `engine/` or `data/` publishes `familiar-sim-windows.zip` on the repo's [sim release](https://github.com/zpivill/familiar-db/releases/tag/sim) (familiar-sim.exe, data.json from that commit, run-sim.bat), plus the build books in `books/`. Unzip and double-click `run-sim.bat`: it asks for a seed and runs the 200k balance setting into `results-seedN.json`. Or pass arguments: `run-sim.bat 1000000 comp 2 --draft --hp=3 --forms=all --search=meta --arch --json=big.json`. Download a fresh zip after data changes, since data.json is baked in at build time.

**Rust weight overrides (tuning only):** `FAMILIAR_W='{"setup":1.2}' familiar-sim ...` swaps the named weights (snake_case, as in `W` in ai.rs) in for that run. JS parity doesn't hold while it's set.

**Tuning:** `tune.mjs` writes `sim/tuned-weights.json` (don't commit it). It only plays seeds 1000 and up, so check the result with `bench.mjs strength` on seeds 1 and 2 before copying the weights into `W`. If the tuned weights beat the current ones there, freeze the old ai.js as the next `bots/ai-vN.js` first.

**Before and after any AI change,** run `bench.mjs strength` on 2 seeds and 3 meta chains with `bench.mjs stability`, and add both to balance-history.md. The strength ladder plays mirror matches (the same 6 on both sides) in pairs with the same luck and sides swapped, so only the AI differs. For scripts, `runBatch` in batch.js does a plain batch in-process:

```js
import fs from 'fs';
import { prepare } from './sim/battle.js';
import { runBatch } from './sim/batch.js';
import { RULES } from './sim/rules.js';
RULES.hpScale = 3;
const data = prepare(JSON.parse(fs.readFileSync('data/characters.json')), JSON.parse(fs.readFileSync('data/moves.json')).moves);
const S = runBatch(data, { count: 20000, format: 'comp', seed: 1, draft: true, bring: 8, forms: 'all', movesets: 'smart' });
// S.ent[key] = { g, w } per character, S.bring[key] = { b, p, pw, lead } draft picks, S.move, S.abil, S.item, S.core ...
```

Keep one-off scripts out of the repo (or in a scratch folder) unless they're worth turning into a tool.

## 11. Reading results: trust only what repeats

Checks done on 2026-10-29 at Vitality x3, bring 8 (full numbers in [balance-history.md](balance-history.md#sim-checks-2026-10-29)):

**Always test on up to date data (r, 2026-12-26).** Before a run: `git fetch origin main`, merge it if it has anything new, and re-run `node sim/export.mjs` for the Rust sim. Say with the numbers which commit's data they come from. Older numbers in balance-history describe the data of their date.

- **No side bias:** mirror matches 47.7% / 47.3% / 5% draws.
- **The AI beats random play 93%, but beats a greedy "always hit hardest" bot only 60 / 39.** So the sim shows what's strong *when played simply*. Combo plans (Trick Room, setup, redirection) are probably under-rated.
- **Two identical 200k meta chains disagreed.** Devil Union Asta took 6/6 meta spots in one run and 1/6 in the other; Denji 1 vs 6. Archetype win rates swung by up to 16 points. A meta chain follows whichever team its first search happens to find.

So:

- **Trust only results that repeat across 2 or more runs** (different seeds). A single run's meta teams are one possible meta, not *the* meta.
- **Treat archetype gaps under about 15 points as noise.**
- Small samples are noisy: use 5k+ battles for character win rates, and check the ± margin shown next to win rates on the page.
- "Picked a lot" is not "good": the draft has overrated Whitebeard, Saitama and Black Frieza (picked often, low win rate when picked). Look at win rate **when picked**, not pick rate alone.
- Hand-play combo teams on `#play` before concluding a plan is weak.

What has repeated so far: Intimidate + Fake Out balance and Snow are the best archetypes; Levi, Denji, Tsuna, Asta and Pain keep appearing in meta teams.

## 12. Known weaknesses and open questions

AI and draft:

- **Battle AI is shallow** (one turn ahead, no prediction of the foe's move). Biggest lever for making combo plans testable.
- **Draft quick matchup ignores most abilities** (counts type immunities, entry stat changes and stat multipliers). It can't see damage multipliers such as Kaido's damage reduction; measured, those characters aren't under-picked (balance-history, 2026-10-31).
- **Benched members:** search 10s keep 1-3 members that are picked 0-14% of the time; the swap rule replaces them over generations, but short counter rounds leave a few.
- **Runs disagree on which teams are strongest** (step 5, 2026-10-30): with 8-of-~200 teams there are many near-equal strong teams, and a 200k search finds a different handful each seed. Within a run the result is clear (the population meta's Nash mix beats the rest of its pool by 4-16 points, and the search AI agrees with the fast AI's ranking), but neither the meta chain nor the population meta repeats across seeds at the team or character level. Read single characters that repeat (Devil Union Asta, Ultra Instinct Goku, Six Paths Sage Naruto) rather than whole teams.
- **Meta summary small samples:** best opening pair and specific supports can still come from small samples; a 1-in-1,000 floor like the cores would help.

Balance (bring these to r, don't fix alone):

- **Trick Room is structurally weak:** its setters are fast (Shinra 150, Homura 140, Dio 120...), four of six are legendary/mythical, and there are few strong slow characters.
- **Protect-ignoring signatures one-shot setters:** Devil Union Asta's Black Divider (140 power, ignores Protect) knocks setters out on turn 1.
- **Fields are weak:** 1.3x on one type doesn't pay for the turn spent setting it. Tested 2026-11-07 (balance-history): 1.5x lifts Fire field but not Water field, whose limit is its attackers.
- **Mythicals** (~600 stats) share the slot with 660 legendaries and almost never get picked. r ruled out a separate mythical slot (2026-12-26): the rule stays 1 legendary or mythical per team, so don't test it again.
- **Mid tier** (~505) loses the race to pseudos (~600) even with the new canon team tools.
- **Long tail of legendaries:** two or three take most of the legendary slot.
- **Open from singles balancing:** dropping Sailor Moon's Moon Healing Escalation power 120 to 100 was proposed (trial 59.1% one-by-one) and never answered.
- **Unconfirmed defaults** (section 3) and no Rain exists, so Loch Dweller never fires.

r paused balancing on 2026-10-29 after the sim checks. Suggested way back in: (1) run each setting 2-3 times and compare, (2) look at Protect-ignoring signatures that one-shot setters, (3) hand-play combo teams on `#play`.

### Status and handoff (2026-10-31, plan added 2026-11-15)

**r's stance:** no character changes until the simulated data is trustworthy. Character changes come last. A separate thread is working on trustworthy data. The options tested on 2026-10-30 (balance-history, "Character options tested") are on hold.

r is skeptical of them. In r's testing, Pain and Kaido are almost always on top teams, but the options named Lelouch, Aizen and weak legendaries instead. Those options were ranked by win rate on random teams, not by how often top teams pick a character, which is why Kaido didn't show up. Use meta-team share from the trustworthy-data work for those calls.

**What the AI handles today:**
- **Battle AI (fast and search):** its damage estimates use real stats (EVs, natures, IVs), abilities and damage-changing items (Overdrive Core, emblems, Ward Charm). It sees the foe's exact build (perfect information, unlike a human). It hasn't been checked to plan around every item's other effects (for example, Focus Seal surviving a hit).
- **Build search (`--optimize`, section 8):** the battle AI doesn't choose builds; the build search does. Its limits:
  - One build per character on every team, not tailored to teammates.
  - Only the 6 movesets makeBuild draws most.
  - One choice at a time, so combinations that only work together can be missed.
  - Counter spreads only target the 15 most common field characters (bulk) or meta Speeds.
  - Items are near-ties: all 4 fits agree on the item for only 5 of 257 characters.
- **Trust levels:**
  - Book win rates repeat across battle seeds (corr 1.00).
  - Four independent fits differ by about 1.8 points on average, and a typical character moves about 3 points between fits.
  - Under the search AI the ranking holds (corr 0.91).
  - Meta chains agree less with books than without (8.3 vs 8.2 of top 12 in groups of 8, but picked-wr corr 0.56 vs 0.75), and nobody knows why yet.

**Where things are:**
- Books: `engine/books/book-fit1..4.json` (also in the Windows zip and in `familiar/builds/` in the project files), plus the averaged table `engine/books/best-builds-avg.md`.
- Options doc for r: https://claude.ai/artifact/YSWfFQyc2yj3cruogWtddL
- Play the books with `familiar-sim ... --builds=books/book-fit1.json,books/book-fit2.json,books/book-fit3.json,books/book-fit4.json` (from engine/ or the unzipped folder). Re-fit with `--optimize` after character, move, ability or item changes.

**Balance pass 2026-11-07 to 2026-11-15:** results and options are in balance-history; the only game change is Zebra's Thunder Noise counting as a sound move (r, 2026-11-09). All Might's edge is the ally boost on I Am Here! (r chose to leave him). Zebra and Giyu need nothing. Water field is held back by its setter: a sturdier Juvia is the first option that lifts it (needs fresh seeds). Three sessions worked in parallel: this one (branch `claude/brave-hopper-8k4ufi`), a whole-roster scan (`claude/roster-balance-scan`) and a TM/HM design proposal (`claude/tm-hm-design`, `docs/TM-HM.md`). Their branches are not merged; r decides when.

**Plan for future balance** (written 2026-11-15; update it as steps finish):

1. **Refresh the build books first.** Done 2026-11-16 (balance-history, "Build book refresh"). Next: re-check the main claims once on the new books (Lelouch, Pain, Juvia/Water field). A fit takes about 100 minutes on 4 cores, so run one fit per background job. A fit can pick a build that wins fewer random games than the old one (3 did, by 4-9 points), so after a refresh compare each changed character against its old entry and keep the better one.
2. **Fix the tools before the characters.**
   - Opener rule: done 2026-12-09, no change. Leaders win less than back-liners in every tier, and in an A/B test no lead rule beat the current one (balance-history, "Draft opener rule test").
   - Pivot moves are under-valued by the fast AI (+4, or +18 under threat), so judge switch-out moves with the search AI.
   - Report meta-team share only as always / often / rarely: counts swing 2-4x between runs with nothing relevant changed. Picked win rate is the steady number (±0.5).
3. **Bring r the decisions one at a time, biggest first.** Each has tested options in balance-history:
   1. Demon Emperor Lelouch (86%): Zero Requiem. Option "replacement gets +1 Power and Energy" gives about 58%.
   2. Pain and Aizen: done 2026-12-12. Their Calm Mind wears off after 3 turns (Pain 80.4 → 67.6, Aizen 77.9 → 71.4). Poseidon: done 2026-12-12, his Swords Dance (Silent Rage) gives +1 Power instead of +2 (`swords-dance-p1`). Gojo: no change (r, 2026-12-12), about 62% picked with about 1.1 one-shots per battle.
   3. Ultra Instinct Goku and Jin-woo: no change (r, 2026-12-12), about 66% and 65%.
   4. Juvia's Rain Woman also halving physical damage (Water field), once it repeats on fresh seeds.
   5. Weak legendaries: Homura done 2026-12-12 (Time Stop Shield also gives her quick moves 1.5x, Time Stop Barrage 4 uses: 36 → 48%). Arima needs no buff: his Swords Dance Move Thread takes him 42 → 51% (2026-12-26). Blackbeard (+40 stats, 37 → 40%) and Pucci (attacking signature, 37 → 44%) were changed 2026-12-26 and are still under the legendary median (54.5). Darkness, Aizen, Whitebeard, Mahito, final Shinra, Pain, Toga, Megumin, All Might and Muzan were changed the same day (numbers in balance-history).
   6. Kaido: the sim says average (54%), r's play says top. r plays him on `#play`, or names the team he wins with, so the sim can be checked against it.
   7. The TM/HM proposal, after the items above, since strong characters get no TMs.
4. **One patch at a time.** Per decision: one PR, before and after numbers on 2+ seeds, the changed character re-fitted against a control re-fit (a re-fit alone moves a character about 3 points). After every 3-5 accepted changes: refresh the books, rerun the roster baseline (plain 300k on 2 seeds, 12 chains), and save the per-character picked win rate table in balance-history so each patch can be compared with the last. A change is only done when nobody new has jumped more than about 5 points for a reason nobody intended.
5. **Keep the two-agent check.** One session measures and proposes; a second tries to break each claim on seeds the first did not use, and runs archetype claims under the search AI (`--check=2000`, 4+ seeds). It already overturned two claims (meta-team counts as evidence, and "Cosmic is the best type"). Disagreements go to r with both sides.
6. **Targets to balance toward** (proposals until r confirms): no character above about 70% picked with its best build, or on nearly every meta team; each tier's median inside its expected band, with legendaries above pseudos above post-mid; every archetype between about 30% and 50% under the search AI; and weak-for-tier fixed by canon tools, not raw stats.
   - **One-shots (decided by r, 2026-12-09):** one-shots can happen, but not often. The game plays at Vitality x3 (`COMPETITIVE.hpScale`, Play page default), where about 15% of first hits on a full-Vitality character KO it (x2: 24%, x1: 44%). Targets: about 15% overall, and no character above about 1 one-shot per battle (now Poseidon 1.2, Gojo 1.1, Aizen 1.0). Method in balance-history, "One-shot KOs".
7. **What only r can do:** hand-play combo teams on `#play` (Water field, Trick Room, Kaido), and confirm the unconfirmed defaults in section 3.

**Roster scan 2026-11-15:** every entrant ranked by tier, with options for the 5 strongest and 5 weakest, in balance-history ("Roster scan"); nothing changed in data. Demon Emperor Lelouch is the one clear outlier (86% picked, on 71 of 72 meta teams) and Zero Requiem is all of it. Pain and Aizen are Calm Mind + Recover walls. Kaido is at the legendary median in the sim (rank 56, 1 of 72 teams), which disagrees with r's play. The weak legendaries (Blackbeard, Pucci, Homura, Arima) lose mostly when they lead, and legendaries lead 87% of games, so test the draft's opener rule before buffing them. Meta-team counts swing 2x or more from a re-fit alone; only Lelouch's is steady. All options wait on r.

**Re-check on the refreshed books 2026-12-09:** the roster scan's main claims hold on the new books (balance-history, "Roster scan re-checked"). Lelouch 84% (always on meta teams), Aizen 77%, Pain 73%; Kaido rose to 59% (rank 22) but is still almost never on a meta team. Options waiting on r: Zero Requiem L1 / L2 / L3 (Lelouch 56 / 61 / 64%), and Calm Mind off Pain (about 66%) and Aizen (about 67%), plus a charge turn on Kurohitsugi (Aizen 59%).

**Roster scan on today's data 2026-12-12** (balance-history): Aizen 71% and Pain 67% are still the top two by picked rate; Lelouch, Poseidon and Homura moved as intended; the meta spreads over Jin-woo, Denji and Naruto; Kaido is now often on top teams (27 of 72); Gojo is the only character above 1 one-shot a battle (1.09). New flag: Darkness (first-route) wins 58.7%, rank 26. Still weak: Blackbeard, Pucci, Arima.

**TM/HM proposal 2026-11-15:** [TM-HM.md](TM-HM.md) proposes 16 Move Threads (TMs) and 6 Field Skills (HMs), with who can learn what and sim tests. Proposal only, nothing changed in data; waits on r. `node sim/tm-check.mjs` checks the proposal against the learnsets, and with `--ranks=docs/tm-hm-ranks.json` against the tier ranking.

**Possible next tooling:**
- Opener rule test: openers by matchup, without preferring the legendary (see the roster scan).
- Team-aware builds: search a build per core or team, not per character.
- Joint search over moves, ability and item.
- Check how the AI uses non-damage items.

## 13. Making a change, step by step

1. **Find the lever.** Stats / moves / abilities are in `data/`. Rule numbers are in `sim/rules.js`. AI behaviour is `sim/ai.js` (battle) or `sim/draft.js` (draft). Builds are `sim/builds.js`.
2. **Measure before.** Run the same setting at least twice with different seeds and note what repeats.
3. **Make the change.** For data, write move / ability text in the same style as existing entries, then check the Rules tab (or `compileMove(m).unsupported`) for unread sentences. For a character change, have the canon source ready.
4. **Run the tests:** `node sim/test/mechanics.mjs`. Add a check for any new mechanic or AI rule.
5. **Measure after** with the same settings and seeds, again at least twice.
6. **Write it up** for r: what changed, before / after numbers, what repeated and what didn't, and the options with your lean. Keep game changes in one PR per decision so r can approve each.
7. **Add the result to [balance-history.md](balance-history.md)** so the next person doesn't redo it.
