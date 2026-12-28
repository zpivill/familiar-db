# Balance history

What has been tried and found so far, oldest first, so nobody redoes it. How the system works is in [BALANCE.md](BALANCE.md). Add new runs at the end.

Remember the rule from the sim checks below: **trust only results that repeat across 2 or more runs**, and treat archetype gaps under about 15 points as noise. Several single-run results here (especially which exact characters made the meta teams) did not repeat.

## Singles era (2026-10-28)

Format: team singles, 6v6, Lv100, Vitality x2, every form, smart movesets, 100k battles. This was before the competitive format existed; it's here for context.

- **First findings (PR #11):** one on one fights lasted about 1.7 turns (47% ended on turn 1), signature moves dealt about 45% of all damage, the faster side won 66% of 1v1s, and dual types beat mono types.
- **Aizen (PR #14, r approved):** Kyoka Suigetsu now confuses foes only on Aizen's first entry, not every switch-in.
- **Sailor Moon and Alucard (PR #15, r approved):** Moon Healing Escalation heals 1/4 of the damage (was 1/2) and Sailor Moon's Energy went 140 to 120 (r's pick). Alucard's Undead keeps its 1/8 heal a turn and lost the survive-with-1. Sailor Moon went 66.9% to about 62% one-by-one (next: Aizen 58%, Pain and Sukuna 58%). Making "In the Name of the Moon" trigger only on first entry did nothing (63.3%), so it isn't what makes her strong. **Still open:** dropping Moon Healing Escalation power 120 to 100 (trial 59.1%); r never answered.
- **Bans in counter rounds** were added to the meta chain so niche counters get a chance.
- Top singles teams were built around legendaries: Sailor Moon, Aizen, Pain, Alucard, Saitama, Six Paths Madara, with Hero of Hell Chainsaw Man and Adult Gon the top pseudos.

## Competitive doubles built (2026-10-29, PRs #17-#20)

Builds (EVs, natures, IVs, items), the `comp` format, the draft AI and the meta summary. See BALANCE.md sections 4, 7, 8.

## Run 1: the doubles AI only attacked (2026-10-29)

Bring 10, 200k battles, Vitality x2, meta chain.

- Battles were a narrow 6-9 turn damage race: mean 7.4 turns, std 1.9, about 1.25 knockouts a turn.
- **99.8% of moves used were attacks.** Per carrier per battle: Protect 0.01, Tailwind 0.03, Helping Hand 0.06, Trick Room 0.06, Swords Dance / Bulk Up 0.003. Support moves scored 6-38 while an attack scored "share of Vitality x100, +55 for a knockout".
- Trials: AI support value x3 and Vitality x3 together gave 11.3 ± 6.2 turns and real support use.
- Spread moves were only 11% of damage and 7% of KOs, so spread wasn't what dominated.
- **Kaido was real:** in 56% of all 6s, 56% win rate, from Strongest Creature (0.75x damage taken *and* survives any hit at full Vitality) on 150/140/120 stats. His KOs came from single-target Ragnaraku (Outrage) and Flame Clouds (Flare Blitz).
- **Whitebeard was overrated by the draft:** picked 77% when brought, 27% win rate when picked.
- Devil Union Asta (Black Divider: 140 power, ignores Protect) was in all 6 meta teams.
- The meta summary's top cores were tiny lucky samples from the random early generations, not cores the meta teams played.
- Each meta 10 had 2-4 members almost never picked: they never fight, so the search never replaces them.

## PR #21: AI values support moves (2026-10-29)

`duosSupportValue` in ai.js, turn histogram, brought-vs-picked table, Vitality x3 option, a games floor on meta-summary cores, and a swap rule that replaces rarely-picked members first.

Run 2, same settings:

| | Mean turns | Std | Protect | Tailwind | Helping Hand | Trick Room | Follow Me |
|---|---|---|---|---|---|---|---|
| Run 1 (old AI, x2) | 7.4 | 1.9 | 0.01 | 0.03 | 0.06 | 0.05 | 0.15 |
| New AI, x2 | 7.7 | 2.7 | 0.44 | 0.52 | 1.07 | 0.19 | 0.37 |
| New AI, x3 | 10.3 | 3.6 | 0.64 | 0.74 | 1.29 | 0.82 | 0.73 |

- Meta teams still spent 96% of turns attacking, and **setup moves were almost never used (0.6% of turns)**.
- At x3 the pick spread widened: Tsuna in 48% of 6s, Kaido 34% (58% when picked), Naruto 33%. Whitebeard went from 27% to 51% when picked.
- Top core became Founding Titan Eren + Bankai Rukia (Screens + setup, 3,406 games, 58%), a core the meta teams really played.

**From here on, competitive runs use Vitality x3.**

## Variety analysis (2026-10-29)

Why no setup, and why legendaries, mythicals and mids don't get picked (x3 run after PR #21).

- Setup was scored +16 per stage with a one-turn view, so Swords Dance scored 8-19 against 30-90 for attacking. Fix: score it over the turns the user will survive (done in PR #22).
- Tier picture (final forms):

| Tier | Median stat total | Picked when brought | Win % when picked | In 2%+ of 6s |
|---|---|---|---|---|
| Legendary | 660 | 63% | 52% | 5 of 28 |
| Mythical | 600 | 18% | 33% | 0 of 16 |
| Pseudo | 600 | 89% | 54% | 10 of 16 |
| Post-mid | 550 | 73% | 51% | 9 of 34 |
| Starter | 535 | 52% | 49% | 1 of 3 |
| Mid | 505 | 60% | 41% | 4 of 33 |
| Pre-mid | 410 | 23% | 33% | 0 of 27 |
| First route | 325 | 22% | 30% | 0 of 18 |

- At Lv50 stat totals decide most of it. Mythicals (~600) cost the slot a 660 legendary could fill. Kaido (34% of 6s) and Six Paths Madara (23%) take most of the legendary slot; Saitama and Black Frieza are picked a lot but win 37-41%.
- Options given to r: trim the top legendaries, a separate mythical slot (r: not yet), lift weak legendaries by their canon gimmick, give selected mids canon team tools (done in PR #22), a tier points budget (bigger change, less VGC-like), or raise mid stats (blunt).

## PR #22: setup scoring, Kaido trim, Wide Guard, mid team tools (2026-10-29)

- Setup scored over expected turns (`setupTurns`).
- **Kaido:** Strongest Creature's 0.75x now only at full Vitality.
- **New move Wide Guard.** Canon team tools for mids: Todoroki, Giyu and Mob get Wide Guard; Takemichi and Sanemi get Follow Me; Kazuma gets Fake Out.

Run 3 (200k, x3):

- Mean 11.0 turns, std 4.4. Meta teams: 93.9% attacks, setup 1.4%, heal 1.8%, Protect 1.0%.
- Per carrier: Protect 0.68, Tailwind 0.81, Helping Hand 1.20, Trick Room 0.62, Follow Me 0.43, Wide Guard 0.16, Fake Out 0.46, Swords Dance 0.20, Nasty Plot 0.25.
- Kaido fell to 55% when picked but rose to 43% of all 6s: **the draft's quick matchup ignores abilities**, so the trim changed how well he does, not how often he's picked.
- Mids with new tools get picked more (Todoroki 82%, Sanemi 86%, Mob 89% when brought) but still lose (24-41% when picked). Mids as a tier: 39% when picked. Tools gave them a job, not enough to win the race at ~505 stats.
- Top core: Final Arc Gintoki + Vongola X Tsuna (Redirection + setup, 4,388 games, 59%).
- Top picks: Six Paths Sage Naruto 51% of 6s, Ultra Instinct Goku 46%, Hero of Hell Chainsaw Man 43%, Kaido 43%, Devil Union Asta 43%, Lightning Flame Natsu 36%.

## PR #23: bring 8 default (2026-10-29)

Bring 8 is the default; the bring legendary cap is `min(5, bring - 5)` (3 for bring 8). Fixed bring-8 drafts crashing.

## Archetypes (PR #24, 2026-10-29)

Why archetypes: Trick Room never appeared because its 6 setters are all fast (Dio 120, Homura 140, Shinra 150, Ainz 90, Conan 80, Ten-Tails Obito 95; four are legendary/mythical) and almost no strong character is slow (slowest 480+ totals: Bankai Yamamoto and Gyomei 60; Hashirama, Hanami, Jiraiya 65; Founding Titan Eren, Whitebeard, Makima 70). So 11 archetypes can now be forced in a meta chain (r: "Build with all 11").

Archetype run 1 (200k, x3, bring 8, archetype rounds). Mean 10.1 turns. Plan moves per carrier: Helping Hand 1.21, Follow Me 1.17, Tailwind 0.91, Trick Room 0.55, Reflect 0.52, Fake Out 0.41.

- Devil Union Asta in all 6 meta teams, Tsuna in 5 (this did **not** repeat in run 2, below).
- Archetypes vs meta: Balance 53%, Snow 41%, Screens 37%, Water 33%, Redirection 31%, Gravity 30%, Spread 28%, Trick Room 26%, Fire 25%, Tailwind 23%, Lightning 19%.
- Read: fields lose because 1.3x on one type doesn't repay the setup turn; Trick Room can't fill a full slow six.

## Sim checks (2026-10-29)

Checks of the tool, not the characters. Competitive doubles, x3, bring 8, every form.

1. **Side bias:** 1,000 mirror matches, side 1 47.7%, side 2 47.3%, draws 5%. None.
2. **AI strength** (1,000 battles each, same team both sides):

| Opponent | AI wins | Opponent wins | Draws |
|---|---|---|---|
| Random moves | 92.8% | 5.3% | 1.9% |
| Greedy bot (hardest hit into best target) | 59.6% | 38.6% | 1.8% |

   Most of the AI's edge is targeting and support, not planning. A good human would likely beat it. The sim shows what's strong when played simply; combo plans suffer most.

3. **Do two runs agree?** Same 200k meta chain with archetype rounds, twice. Meta-team spots out of 6 (run 1 / run 2): Devil Union Asta 6/1, Tsuna 5/1, Denji 1/6, Toshiro 0/4, Pain 1/4, Levi 3/5, Naruto 2/3, Goku 1/3, Gon / Escanor / Itadori / Jin-woo 3/0.

| Archetype vs meta | Run 1 | Run 2 |
|---|---|---|
| Intimidate + Fake Out balance | 53% | 56% |
| Snow | 41% | 53% |
| Trick Room | 26% | 42% |
| Spread | 28% | 40% |
| Fire field | 25% | 36% |
| Redirection + setup | 31% | 36% |
| Lightning field | 19% | 35% |
| Tailwind | 23% | 29% |
| Screens + setup | 37% | 22% |
| Water field | 33% | 21% |
| Gravity | 30% | 17% |

   **They don't agree.** A meta chain follows whichever team its first search finds. What repeats: Balance and Snow are the best archetypes; Levi, Denji, Tsuna, Asta and Pain keep appearing.

4. **Battle log:** a Trick Room team vs meta team 1. Asta's Black Divider (140, ignores Protect) knocked Shinra out from full on turn 1, before Trick Room went up. A balance point, not a bug.

Conclusion: the engine isn't broken; results need repeating. **r paused balancing here (2026-10-29).** Suggested next steps: repeat each setting 2-3 times and compare; look at Protect-ignoring signatures that one-shot setters; hand-play Trick Room and setup teams on `#play`.

## PR #25: competitive doubles on Battle vs AI (2026-10-29)

`#play` can now play Competitive doubles with editable brings (presets: random, random archetype, any of the 11), per-character builds and team preview against the draft AI. Use it to hand-test combo plans.

## AI research and step 1: test bench (2026-10-29)

Research on making the AI stronger and faster: [doc](https://claude.ai/artifact/4F8hsLn4janqXy3a7fVdFv). A rough Monte Carlo search prototype (4 playouts per option, replaying from the seed) beat the current AI 131 of 160 (82%, every seed 77-85%), but the greedy bot only 67% (the current AI gets 58%): most of its edge came from knowing how its opponent plays. The plan: (1) test bench, (2) joint side actions + automatic weight tuning, (3) a search AI, (4) distil it into the fast AI, (5) find the meta as a population of teams.

Step 1 (this PR): team search moved to sim/search.js, meta chains from the terminal on every core, `sim/bench.mjs`, frozen `sim/bots/ai-v1.js`, and caches that make a drafted battle 1.5x faster with the same results for the same seed (12.6 to 8.4 ms single-core). A 200k meta chain at Vitality x3 now takes about 10 minutes on 4 cores.

**Baseline strength** (`bench.mjs strength 1000`, seeds 1 / 2), the numbers the next AI has to beat:

| Opponent | AI won | AI lost | Drew |
|---|---|---|---|
| Random | 92.0% / 90.9% | 6.9% / 7.7% | 1.1% / 1.4% |
| Greedy hardest-hit bot | 60.3% / 54.9% | 37.2% / 41.8% | 2.5% / 3.3% |
| Frozen v1 (same AI) | 48.2% / 46.4% | 48.2% / 46.4% | 3.6% / 7.2% |

**Baseline stability** (`bench.mjs stability`, three 200k meta chains with archetype rounds, seeds 1-3, Vitality x3, bring 8, every form):

- Top-12 meta characters shared between two runs: 4.3 of 12 on average.
- Rank correlation of win rate when picked (characters with 200+ picks): 0.48.
- Archetype win rate across the three runs. Only Snow (46 / 46 / 49%), Screens + setup (51 / 52 / 54%) and Spread (40 / 39 / 35%) held within 6 points. Trick Room (26 / 54 / 35%), Redirection + setup (47 / 21 / 39%), Fire field (32 / 56 / 40%) and Tailwind (43 / 28 / 49%) swung 20+ points. Largest spread 28 points.
- What repeated in all three: Devil Union Asta was in 16 of the 18 meta teams and Six Paths Sage Naruto in 15. Next came Final Arc Gintoki (11), Hero of Hell Chainsaw Man (9, none in run 1) and Pain (8, 6 of them in run 3).

Targets for later steps: overlap 9 of 12, correlation 0.8, archetype spread under 6 points.

## AI step 2: joint side actions and tuned weights (2026-10-29)

The AI now plans both characters on a side together in doubles, and its 29 scoring weights (`W` in ai.js) were tuned by `sim/tune.mjs` (80 generations against frozen v1 + greedy, seeds 1000+ only). A second tuning round gave no further gain and drifted toward almost never switching, so the round-1 weights were kept.

**Strength** (`bench.mjs strength 1000`, seeds 1 / 2, unseen by the tuner):

| Opponent | Step 1 AI won | Step 2 AI won | Step 2 AI lost |
|---|---|---|---|
| Random | 92.0% / 90.9% | 94.0% / 94.4% | 4.4% / 4.4% |
| Greedy hardest-hit bot | 60.3% / 54.9% | 64.7% / 67.0% | 32.0% / 29.7% |
| Frozen v1 | 48.2% / 46.4% | 55.7% / 54.8% | 38.3% / 40.4% |

Joint actions alone made no measurable difference (46-48% vs v1); the gain came from the weights. The tuned AI uses status moves much more (12% to 22% of moves in a 6k drafted batch): Protect 0.7 to 1.3 uses a battle, Swords Dance 0.21 to 0.77.

**Stability** (three 200k meta chains, seeds 1-3, same settings as step 1): top-12 overlap 4.7 of 12 (was 4.3), rank correlation 0.49 (was 0.48), largest archetype spread 31 points (was 28). **A stronger AI didn't make runs agree**, as expected: that is step 5's job (population meta).

**Archetypes vs meta, step 1 AI → step 2 AI** (average of 3 runs, each run's value in brackets):

| Archetype | Step 1 | Step 2 |
|---|---|---|
| Intimidate + Fake Out balance | 48% | 61% (55 / 56 / 71) |
| Redirection + setup | 36% | 54% (53 / 54 / 56) |
| Screens + setup | 52% | 54% (59 / 54 / 50) |
| Snow | 47% | 48% (59 / 39 / 45) |
| Gravity | 54% | 45% (27 / 57 / 51) |
| Trick Room | 38% | 42% (42 / 48 / 35) |
| Tailwind offense | 40% | 41% (30 / 44 / 50) |
| Fire field | 43% | 39% (46 / 29 / 43) |
| Water field | 26% | 37% (40 / 47 / 23) |
| Lightning field | 31% | 37% (37 / 38 / 35) |
| Spread offense | 38% | 32% (25 / 39 / 33) |

Redirection + setup rose 18 points and now holds steady across runs (53-56%), so it was under-rated by the simpler AI, as suspected. Balance rose too. Most other gaps are within the noise. Devil Union Asta was in 17 of the 18 meta teams, the most repeated result so far.

## AI step 3: the search AI (2026-10-30)

`sim/mcts.js` is a slow, strong second AI for measuring and (in step 4) teaching the fast one. Each turn it takes each character's 4 best options from the fast AI (plus a switch), plays the rest of the battle out for each pair with new luck, picks which pair to try next by UCB1, and keeps the pair it tried most. Opponents in its playouts are a random mix of the current AI, frozen v1 and greedy. Each playout replays the battle from its seed (a new check confirms replays are exact).

`bench.mjs search`, mirror matches with paired seeds, against each opponent:

| Playouts a turn | Seed (battles) | vs current AI | vs frozen v1 | vs greedy | Seconds a battle per core |
|---|---|---|---|---|---|
| 16 | 3 (80) | 61% | 60% | 58% | 1.5 |
| 48 | 1 (100) | 74% | 83% | 89% | 3-4 |
| 48 | 2 (100) | 80% | 80% | 88% | 3 |
| 128 | 3 (80) | 90% | 90% | 90% | 5.5 |
| 128 | 4 (60) | 85% | 92% | 90% | 6-7 |

Margins are about ±7-10 points at these sample sizes. 128 playouts is now the default. Caveat: greedy and v1 are among the styles the search assumes for its foe, so part of its edge against them is knowing how they play; the current AI is the fairest test, and it still wins 85-90% at 128 playouts.

At 5-7 seconds a battle, the search AI is for benches and spot checks of top teams (a few hundred battles), not for meta chains. Step 4 is to teach the fast AI to choose like it.

## AI step 4: teaching the fast AI from the search AI (2026-10-30) — no gain yet

Tried to make the fast AI choose like the search AI by tuning its weights to agree with the search's recorded choices. **It didn't work, and the reason is measured:**

- Recorded 300 search battles at 128 playouts a turn (seed 21; the search won 85-90%), 4,033 turns. The fast AI picks the search's top pair on 21% of turns.
- Weights tuned for agreement (`tune.mjs --distill`, 60 generations) only cut the average regret from 0.165 to 0.159, and **lost to the step-2 AI 42.5% to 50.8%** (600 battles). Not adopted.
- Why: each turn the search splits 128 playouts over about 16 pairs, so its best pair beats its second best by 0.03 of a win on average while the noise on that gap is 0.19. Its pick is never clearly best on a single turn (0% of turns past 2 standard errors). The search wins by being slightly better on average across many turns, so its single-turn picks are mostly noise as labels.
- The biggest disagreement looked like the fast AI spending its signature too readily (fast picks the signature in 34% of the different-attack cases, the search in 20%), but a cost for spending scarce moves made the fast AI worse against v2 (0: 47/47, 10: 47.5/47, 25: 43/51, 60: 39/54). Dropped.

Kept as tools: `bench.mjs search ... --record=file` (record the search's choices), `judge()` in mcts.js (how far the fast AI is from them), `tune.mjs --distill=file`, and `bots/ai-v2.js` (the step-2 AI frozen; bench now includes it). Clean labels would need about 2,000 playouts per turn (16x), roughly an hour of compute per 500 turns here.

### Re-checking a meta with the search AI (2026-10-30)

r's pick after step 4: re-check finished metas with the search AI instead. `cli.mjs --recheck=meta.json` replays a saved meta chain's final round robin with the search AI on **both** sides. Run 1 of the step-2 stability runs (6 meta teams + 11 archetype teams) was replayed for 800 battles at 64 playouts a turn (21 minutes on 4 cores, about 90 games per team, ±10 points):

| Team | Fast AI | Search AI |
|---|---|---|
| Meta 1-6 | 64 / 56 / 62 / 66 / 61 / 63% | 67 / 55 / 65 / 61 / 62 / 66% |
| Snow | 59% | 66% |
| Screens + setup | 59% | 62% |
| Intimidate + Fake Out balance | 55% | 50% |
| Redirection + setup | 53% | 49% |
| Fire field | 46% | 43% |
| Trick Room | 42% | 40% |
| Water field | 40% | 38% |
| Lightning field | 37% | 44% |
| Tailwind offense | 30% | 21% |
| Gravity | 27% | 38% |
| Spread offense | 25% | 22% |

**Under strong play the ranking holds:** rank correlation 0.89, average change 4 points, largest 11 (Gravity up, Tailwind down), all within the margins. So with the step-2 AI, one run's results are close to what good play gives. The open problem is that different runs land in different metas, which is step 5's job.

### Step 5: population meta (2026-10-30)

`cli.mjs --search=pop` replaces the chain of counters with a double oracle: start a pool from the 4 best teams of a 40k search, play every pair, find the pool's Nash mix (the mix no pool team beats; regret matching, averaged over 40 resamples of the win table so a few points of noise don't swing it), search for the best counter to the mix, add it if it beats the mix, repeat. Archetype teams are then searched against the mix and scored against it. `--pool=a.json,...` starts the pool from earlier runs' teams instead. About 8 minutes per 200k run on 4 cores.

Stability, Competitive doubles, bring 8, Vitality x3, every form, archetype rounds, 200k battles per run:

| | Top-12 characters shared | Meta share overlap | Picked win rate rank corr. | Largest archetype spread |
|---|---|---|---|---|
| Meta chain, seeds 1-3 (step 2 baseline) | 4.7 / 12 | 46% | 0.49 | 31 |
| Population meta, seeds 1-3 | 2.0 / 12 | 24% | 0.33 | 42 |
| Population meta, seeds 4-6 | 1.7 / 12 | 28% | 0.35 | n/a |
| Merged pools: seeds 1-3 vs seeds 4-6 (100k each on top) | 3.0 / 12 | 34% | 0.37 | 27 |

(Meta share overlap: how much of two runs' character shares match, each meta team counting equally in a chain and by Nash weight in a population meta.)

**It did not make runs agree.** What it showed instead:

- The counter search almost never beats the mix: all 8 runs stopped after 1 or 2 rounds (best counters 29-52% against the mix). Within a run the mix is clear: pool teams outside it lose to it by 4-16 points.
- So the disagreement isn't in judging teams but in finding them: each seed's search lands on a different handful of strong 8s, and the strongest found team takes most of the mix. Merging three runs' pools helps a little (34% overlap) but stays below the chain, whose 6 equal teams spread the shares wider.
- What repeats: Devil Union Asta is in the mix of 6 of 8 runs (100% share in four, 87% and 98% in the merged runs), Ultra Instinct Goku in 7 of 8, Six Paths Sage Naruto often. Matches the earlier Asta findings (Black Divider ignores Protect).
- Archetype scores against the mix still swing 10-42 points between runs; no archetype is clearly above the others.

A first version (Nash on the raw table, archetype teams inside the pool, stop when the counter's 95% lower bound passed 50%) was worse: 2.0 / 12, 26% overlap, and two runs collapsed onto one team. Kept as a CLI tool, not on the page and not the default for balance runs.

## Rust sim (2026-10-30)

**Bigger single runs don't make results agree.** Two meta chains of 400k each (seeds 1 and 2, same setting as step 5) shared 47% of their character shares and 5 of 12 top characters, the same as pairs of 200k runs (39-53%). So the noise is in which teams the search finds, not in too few battles per team. What helps is aggregating characters over several seeds, which needs speed.

**Port:** `engine/` is a Rust port of the whole fast sim (engine, battle AI, builds, draft, batch, team search, meta chain, cli). It matches the JS sim exactly: every format battle by battle (duel, team, duos, comp with and without draft, bring 10, Vitality x3, every form, trained), and full meta chains with archetype rounds and bans on one worker, compared field by field. Speed on 4 cores:

| Run | JS | Rust |
|---|---|---|
| One comp draft battle, one core | ~13 ms | ~1.4 ms |
| 20k meta chain + archetypes, 4 workers | 67 s | 4.5 s |
| 200k meta chain + archetypes, 4 workers | ~11 min | 39 s |

No balance or AI changes: results are the same as the JS sim's for the same seed.

### Search AI in Rust (2026-10-30)

`engine/src/mcts.rs` ports the search AI and its playout opponents (the v1 bot as the current AI's scoring with v1's numbers, and greedy). It matches the JS search AI exactly (parity.mjs with `--ai=search`, and `--recheck` output identical). Speed at 128 playouts a turn, competitive doubles with draft:

| | JS | Rust |
|---|---|---|
| One battle, one core | ~5.6 s | ~0.43 s |
| Per battle on 4 cores | ~1.5 s | ~0.11 s |
| 200k battles on 4 cores | ~3.5 days | ~6 hours |
| Re-check of a 17-team round robin, 2,000 battles | ~50 min | ~4 min |

Every playout still replays the battle from turn 1 (the JS design, kept for exact parity); branching from a copy of the battle instead would roughly halve the time.


## Noise floor before build optimization: 16 worlds (2026-10-30)

Step 1 of the [simulated-meta plan](https://claude.ai/artifact/3B6snowJaAmGMfy82N5SdR): 16 Rust meta chains, seeds 1-16, 200k each, comp, bring 8, Vitality x3, every form, archetype rounds (about 1 minute each on 4 cores). `bench.mjs stability` now also pools the runs: it splits them into two disjoint groups of m runs, averages each group, and checks how far the two groups agree. This is the "before builds" baseline; rerun it the same way once build optimization lands.

**Metric fix:** "meta share overlap" divided by 6 although bring-8 meta teams have 8 members, so every overlap quoted above is 4/3 too high (46% is really about 35%, 47% about 35%). Comparisons between those numbers still hold. Rank correlations now give tied values their average rank, which matters for pooled shares with many zeros.

| Runs pooled per group (m) | Top-12 shared | Share overlap | Share rank corr., top 40 | Picked win rate rank corr. |
|---|---|---|---|---|
| 1 | 5.2 / 12 | 41% | -0.14 | 0.43 |
| 2 | 6.7 / 12 | 47% | -0.06 | 0.54 |
| 4 | 7.7 / 12 | 59% | 0.21 | 0.66 |
| 8 | 8.2 / 12 | 67% | 0.42 | 0.75 |

(30 random splits each.) Pooling helps steadily: two groups of 8 runs agree on 8 of their top 12 characters and on win rate when picked (0.75), where single runs agree on 5. Ranks below the top ~12 are still mostly noise (top-40 share 0.42), so 16 worlds is not enough for a full usage ladder; win rate when picked looks reachable at 0.8 with about 16 runs per group.

Pooled over all 16 runs, share of meta team slots (±95% across runs, runs it appears in): Devil Union Asta 11.6% ±0.7 (16/16), Six Paths Sage Naruto 8.7% ±2.2 (14/16), Ultra Instinct Goku 7.6% ±1.9 (16/16), Tsuna (form 3) 6.1% ±2.0 (14/16), Denji (form 3) 5.3% ±2.4 (10/16), Levi 4.7% ±2.3, Kaido 4.4% ±2.1, Poseidon 3.6% ±1.8; everyone else under 2.5%.

Archetype win rate in the final round robin, mean of 16 runs (±95% across runs): Intimidate + Fake Out balance 55% ±3, Screens + setup 51% ±3, Snow 50% ±4, Redirection + setup 45% ±3, Tailwind offense 41% ±5, Fire field 41% ±4, Spread offense 39% ±4, Water field 38% ±4, Trick Room 38% ±4, Gravity 37% ±4, Lightning field 33% ±4. A single run swings each by 18-44 points, but pooled over 16 the error bars are 3-5 points, so the order Balance > Screens/Snow > Redirection > the rest is a real result under the current AI and rule-based builds.

## Build search (2026-10-30)

`familiar-sim --optimize` (see BALANCE.md section 8). Competitive doubles, bring 8, Vitality x3, every form, 2,000 battles per option with successive halving, about 32 minutes per roster on 4 cores. "Win rate" below is from 300k random-team battles, two seeds averaged (the two seeds agree on every change, corr 0.94-0.97).

- **Picks repeat only with enough battles.** At 400 battles per option, two seeds chose different builds for the same character. At 2,000, the gains repeat (corr 0.83 over the roster, +3.6 points on average over the plain build). Exact picks repeat less (ability 71%, preset 38%, item 42%), because many options are within a point of each other.
- **Builds matter a lot for some characters.** Round 1 (fitted to one meta chain): Demon Emperor Lelouch 61% to 84%, Zero 51% to 68%, Pain 69% to 84%, Ainz 53% to 64%. Some fall as everyone else improves: Sin Devil Trigger Vergil 60% to 46%, Hybrid Kaido 57% to 47%.
- **Fitting to one meta doesn't settle.** Rounds 2 and 3 (each re-fitted to the meta the last builds produced) moved win rates again: mean change 1.9 and 2.2 points, up to 11 and 21 (Pain 84%, then 77%, then 56%).
- **Fitting to 3 metas at once, from a mix of all earlier builds, twice independently (P and Q):** P and Q differ by 2.0 points on average, up to 13 (21 characters by more than 5). Better than single-meta rounds, but not settled.
- **What holds in every round:** Demon Emperor Lelouch (Zero Requiem, fast, Flash Cannon / Dark Pulse / Light Screen / Hex), Hogyoku Aizen and Pain stay the top 3, at 73-84% with their best builds. The character ranking with best builds correlates 0.91-0.94 with the plain-build ranking.

Books P and Q and a readable table are in the project files (`familiar/builds/`). Bulk spreads, averaged fits and a search-AI check follow below.


### Noise floor with build books (2026-10-30)

The 16-seed baseline above, rerun with books (same setting, seeds 1-16), once with `--builds=book-P,book-Q` and once with book P only. Pooled stability from `bench.mjs stability`:

| | top-12 shared | share overlap | picked-wr rank corr |
|---|---|---|---|
| groups of 8, before builds | 8.2 | 67% | 0.75 |
| groups of 8, P+Q | 8.0 | 59% | 0.60 |
| groups of 8, P only | 7.0 | 58% | 0.49 |
| groups of 8, fits 1-4 (with bulk spreads) | 8.3 | 60% | 0.56 |
| single runs, before builds | 5.2 | 41% | 0.43 |
| single runs, P+Q | 3.4 | 30% | 0.32 |
| single runs, P only | 3.4 | 30% | 0.30 |
| single runs, fits 1-4 | 3.7 | 31% | 0.31 |

- **Runs agree less with builds**, and mixing two books isn't the cause (P alone is no better). Likely cause: builds flatten the top. The gap between 1st and 10th character by pooled picked win rate is 6.3 points before and 3.9 with P+Q, so there are more near-equal teams. That guess doesn't hold for fits 1-4: their gap is 6.6 points, as before builds, so the cause is open.
- **Meta shares, pooled:** Demon Emperor Lelouch 12.0% ±0.6, in 16 of 16 runs. Asta was 11.6% in 16 of 16 before and is now outside the top 20. Next are Pain 5.1% and Poseidon 4.8%.
- **Archetypes, pooled (±3-6):** Balance 58%, Tailwind 46%, Redirection 41%, Trick Room 40%, Screens 40%, Snow 39%, the rest 29-38%.
- **With fits 1-4:** Lelouch 12.1% ±0.4 (16 of 16), Pain 5.7% (16 of 16). Archetypes (±3-5): Balance 58%, Tailwind 46%, Screens 40%, Water 39%, Snow 38%, Redirection 37%, the rest 31-34%.

### Bulk spreads, 4 averaged fits and a search-AI check (2026-10-30)

Build search now also tries "survives X" bulk spreads (BALANCE.md section 8). Four independent fits, each against 3 different meta chains (200k, meta + archetype rounds, from the mixed book), seeds 31-34, `--per=2000`, about 42 minutes each. Each book then played 300k random-team battles on 2 seeds. Books and the table are in the project files (`familiar/builds/book-fit1..4.json`, `best-builds-avg.md`).

- **Fits agree about as well as P and Q did.** Pairwise corr 0.93-0.95, mean difference 1.7-1.9 points, max 12-19, 12-19 characters more than 5 points apart. A character's range over the 4 fits: median 2.7 points, 90th percentile 6.3. So one fit's number for a typical character moves about 3 points from fit to fit (6 for the worst tenth), and the mean of 4 fits is about twice as tight.
- **Bulk spreads are mostly near-ties.** 143-155 of 257 characters pick a bulk spread, but the median margin over keeping the spread is 0.25 points, and only 39 characters pick one in all 4 fits (about 27 would by chance). Small real effect at most, with Vitality x3 few hits KO from full.
- **Picks:** the same ability in all 4 fits for 91 characters, the same moves for 29, the same item for only 5. Items stay near-ties.
- **Top of the averaged table:** Demon Emperor Lelouch 85.7% (82.5-87.0), Pain 80.4%, Hogyoku Aizen 76.4%, Zero 69.4%, Ultra Instinct Goku 68.7%, Shinfuku Gojo 66.6%, Final Arc Gintoki 66.2%.
- **Search-AI check:** 8,000 draft battles, both sides fast AI or both search AI, with all 4 books or plain builds, seeds 7 and 8 (about 30 minutes per seed for the two search runs). The win-rate ranking with books holds under the search AI: corr 0.91 fast vs search, while the two seeds agree 0.88-0.91 with each other, so the stronger AI changes nothing beyond noise. The biggest build gains hold or grow (Demon Emperor Lelouch +26 fast, +23 search; Zero +20, +23; Pain +7, +15; Hogyoku Aizen +6, +13). The top 20 fast-AI gains average +8.9 fast and +6.3 search; part of that drop is regression to the mean, since per-character gains at 8,000 battles only repeat across seeds at corr 0.43-0.46.

## Character options tested (2026-10-30), nothing changed in data

Each option was applied to a copy of the data, the changed character re-fitted (2 fits against 3 meta chains each, `--per=2000`), everyone else on the 4 averaged books, then 300k random-team draft battles on 2 seeds. Base: Demon Emperor Lelouch 85.8%, Pain 80.2%, Hogyoku Aizen 76.9%. Re-fitting alone moves a character about 3 points, so smaller changes are noise. Options doc for r: https://claude.ai/artifact/YSWfFQyc2yj3cruogWtddL

| Option | Result |
|---|---|
| Zero Requiem: foes' drop only | Demon Emperor Lelouch 64.6%, Zero 49.9% |
| Zero Requiem: allies' rise only | 80.0%, 61.4% |
| Zero Requiem: only allies on the field rise | 72.7%, 57.7% |
| Pain without Calm Mind / Spacial Rend / Recover | 64.5% / 65.0% / 78.1% |
| Pain Energy 135 to 120 | 78.0% |
| Preta Path half Energy damage / no heal | 78.9% / 79.2% |
| Aizen without Calm Mind / Spacial Rend / Recover | 63.4% / 77.0% / 76.5% |
| Aizen Energy 130 to 115 | 78.6% |
| All According to Plan 1.3x / 1.2x | 76.8% / 77.7% |
| Pucci: Confusion to Psychic | 39.0% to 40.3% |
| Homura: Leer to Iron Head | 39.3% to 40.8% |

- Zero Requiem drives both Lelouch forms, mostly through the team-wide +1 to all stats.
- Pain and Aizen are Calm Mind + Recover walls: their abilities are near-ties, and only removing Calm Mind (or Spacial Rend for Pain) moves them.
- Weak legendaries (Pucci, Homura, Blackbeard, about 39%) gain only 1-2 points from one better move.
- The Zero Requiem variants used a throwaway engine switch that is not in the repo.

## AI gap check #1: does the draft guess foe builds from the book? (2026-10-31)

Gap #1 of the [AI gap list](https://claude.ai/artifact/5uwDQKZMqXFJ3aX8xqh9ut) said the draft AI guesses foe builds from the rule-based builds even with `--builds`. It does not: `guess_builds` calls `make_build`, which returns the book build when one is loaded (checked directly: 7 of 8 guesses equal the book build; the 8th differs only in item, because the item handout dedupes a repeated item). With several books, the guess is one of the character's book builds, the same one every time, while the real team picks one at random. Only the Rust sim reads books, so the JS side has nothing to change.

Prediction hit (`predictionHit`: share of the foe's picked 6 the draft predicted / exact 6), 20k draft battles, comp, bring 8, Vitality x3, every form:

| Builds | overlap, seed 1 / 2 | exact 6, seed 1 / 2 |
|---|---|---|
| rule-based | 91.2% / 91.3% | 51.9% / 52.4% |
| book P only | 96.1% / 96.0% | 77.1% / 76.6% |
| 4 averaged books | 93.6% / 93.5% | 63.5% / 63.3% |

So the draft predicts better with books, not worse; #1's "done when" already holds and no code changed. The 16-seed numbers above therefore stand as they are (rerunning without a change gives the same runs). It also rules #1 out as the cause of #12 (runs agree less with books): book P alone, where the guess is nearly exact, agrees least (0.49). With books the draft effectively sees the foe's exact builds, which belongs to the hidden-information gaps #2 and #3.

## AI gap check #6: scenario tests (2026-10-31)

`node sim/test/scenarios.mjs` sets up 10 doubles positions where one answer is known to be right (comp level 50, Vitality x3, 'None' abilities so only the named moves matter) and asks the AI under test for its choice. Each position's premise (who outspeeds, what KOs, which foe is immune) is checked in code before the AI chooses. The fast AI gives the same answer on every seed; the search AI varies.

| Position (right answer) | Fast AI | Search, 128 playouts (8 seeds) | Search, 1,024 playouts (4 seeds) |
|---|---|---|---|
| Fake Out on turn 1 | right | 8/8 | 4/4 |
| KO with priority when slower (Bullet Punch the 5% foe that would KO either of ours) | **Protect** | 1/8 (Protect) | 4/4 |
| Set Trick Room when much slower | right | 4/8 | 3/4 |
| Don't undo our own Trick Room | right | 5/8 | 4/4 |
| Don't double Tailwind | right | 8/8 | 4/4 |
| Don't Protect twice in a row when an attack KOs | right | 8/8 | 4/4 |
| Take the KO on the 5% threat | right | 7/8 | 4/4 |
| Don't hit an immune foe | right | 8/8 | 4/4 |
| Don't Thunder Wave stunned foes | right | 8/8 | 4/4 |
| Switch out of a lost matchup | **Protect** | 6/8 | 4/4 |
| **Total** | **80%** (bar 90%) | **79%** (bar 95%) | **98%** |

- **Fast AI fails 2 of 10.** In both it Protects when the right move is to act: a priority KO, or a switch to a character that resists both foes. Both are the duos Protect bonus winning over a better option.
- **The search AI at its real setting (128 playouts) is noisier than the fast AI on simple positions**: it undoes its own Trick Room 3 times in 8 and skips setting it 4 times in 8. With 1,024 playouts it gets 98%, so the misses are too few playouts, not a wrong idea. The Rust search AI plays the same way (parity), so this also holds for `--ai=search` and `--recheck` results.
- Dropped from the gap list's examples: "don't attack into Wide Guard" and "Protect when both foes target you" have no known right answer without predicting the foe (forcing an answer turned out wrong in testing: a Protect at 12% and a Fake Out with Helping Hand available were both not clearly best).

## Fixes from the scenario tests (2026-10-31)

**Answers checked by play.** `scenarios.mjs --verify` forces each turn-1 choice of our lead and plays the battle out (fast AI both sides, 400 seeds, score = win rate + 0.1 x Vitality lead). Two scenarios above were wrong: re-using Trick Room here refreshes it rather than ending it (so "don't undo our own Trick Room" was no rule), and the "set Trick Room" position was lost whatever we chose (Close Combat can't touch the Spirit foe). Both replaced: "set Trick Room when slower" with a winnable team, and "don't Trick Room when faster". All 10 now pass `--verify`, several by small margins (priority KO -2.9 vs Protect -3.3; switch 106.6 vs 106.2).

**Fast AI** (`ai.js`, `ai.rs`):
- Protect's "it would be knocked out" bonus (310, the largest weight) no longer counts a foe the user can knock out before that foe moves (priority, or faster; Trick Room reverses Speed).
- New switch rule, "lost matchup": the foes knock it out this turn, its matchup is below the switch threshold and a bench character's matchup is positive. Before, a switch needed a matchup gain of 1.43, which almost never happens.
- Scenarios: 80% to 100%. Strength against the old AI (frozen v2 = the AI before this change), 4,000 mirror battles x 2 seeds: won 46.5% / 46.8%, lost 47.6% / 47.3%, the same as mirror against itself (46.9% / 46.9%). So it fixes the two mistakes without changing overall strength.
- Rust's v1 opponent reuses `options()` with the v1 weights, so the new rules are switched off there (ai-v1.js doesn't have them). The search parity check caught this.

**Search AI** (`mcts.js`, `mcts.rs`): its playouts no longer play 1 in 3 foes as greedy (now the current AI 2 in 3, frozen v1 1 in 3). In "set Trick Room", Protect + Swords Dance wins 100% against greedy and 3% against the current AI, so greedy playouts pulled the search to plays that only beat a foe who never protects or sets up.
- Search vs the fast AI, 240 mirror battles (4 seeds x 60, same battles): 86.7% to 90.4% (±4).
- Scenarios at 128 playouts (12 seeds each, corrected set): 88% to 91%; 1,024 playouts 95%. The rest of the misses are "set Trick Room" (5/12), where Trick Room beats Earth Power by 12.8 to 10.8 in play: too close for 128 playouts to separate. Tried and dropped: common random numbers across pairs (no change in scenarios) and mirror-only playouts (85%).

## AI gaps #2 and #3: hidden builds (2026-10-31)

`--hidden` (CLI and Rust; batch `opts.hidden`): each side's battle AI sees the foes' builds only as its draft guessed them (the same `guessBuilds`; with `--builds`, the book build), not their real moves, stats, item and ability. A move a foe has been seen using replaces a guessed one, and an item it has used up shows as it is. Abilities stay hidden even after they show (shortcut). The search AI's playouts then also play the future out against the guessed builds (`opts.assume`), the usual trick for hidden-information games. Off by default, so earlier numbers are unchanged; JS and Rust identical with and without it (batch, no draft, search).

- **Fast AI, hidden vs full info** (`bench.mjs hidden`, 4,000 mirror battles x 2 seeds, rule-based builds): won 44.6% / 44.3%, lost 49.6% / 50.1%, against an even 46.9 / 46.9. Knowing the foes' exact builds is worth about 5 points to the fast AI.
- **Search AI, hidden vs full info** (both sides search, 128 playouts, 200 mirror battles, rule-based builds): won 32%, lost 66%. Knowing exact builds is worth about 34 points to the search: much of its strength came from playing the future out against the true builds. Check: given the true builds as its "guess", the hidden search plays even (44 won, 54 lost of 100), so the gap is the information, not a bug.
- **Meta with the 4 averaged books, hidden vs full** (Rust, 200k draft battles x 2 seeds): picked win rate rank corr 0.993 (the same as two seeds of either), mean change 0.6 points, same top 10 (Demon Emperor Lelouch, Pain, Hogyoku Aizen, Lelouch, Ultra Instinct Goku first). Biggest moves: Doma +4.8, Makima +3.9, Kizaru +2.9; Gojo -2.1, Meliodas -2.0. Seed-to-seed median difference 0.5.
- **Why the meta barely moves:** with books every character always plays its book build, so the guess is right (exactly with one book, nearly with 4 near-identical fits). Hidden builds will matter where builds vary: in the build search, a candidate build is still fully known to the foes (`--optimize` doesn't use `--hidden`), so surprise builds (Choice items, speed and counter spreads) are still under-rated there. Not checked: the search AI with books under `--hidden`.

## Hidden builds, the two leftovers (2026-10-31)

**Abilities show once they act.** Under `--hidden` a foe's guessed ability is replaced by its real one once it shows: an entry effect, an immunity or absorb, a reaction to a hit (on either side), an end-of-turn, knockout or low-Vitality effect. Silent damage multipliers still don't show. JS and Rust identical (300 draft + 300 no-draft hidden batches, 200 draft, search with hidden). New mechanics test: a Fire absorber is seen as "None" until it absorbs a Fire hit.

**Build search with `--hidden`** (`--optimize ... --hidden`): the foes see each candidate build as the build they'd expect (the book's, or the plain one), so a surprise build can win battles by surprise. 12 top characters, 800 battles per option, 2 passes, 4 books, against the 100k meta field, seeds 5 and 6:

| same pick in both runs (of 12) | ability | training | item |
|---|---|---|---|
| full info, seed 5 vs seed 6 | 8 | 5 | 4 |
| hidden, seed 5 vs seed 6 | 8 | 3 | 3 |
| full vs hidden, same seed | 6 / 9 | 6 / 5 | 3 / 3 |

Full vs hidden differ no more than two seeds of the same mode, so at this size the build search's item and training picks are mostly noise and the hidden-build effect is too small to see. Average gain 6.3 / 5.0 full, 5.6 / 3.6 hidden. Picks that agreed in all 4 runs: Lelouch Zero Requiem + Focus Seal, Pain Preta Path + wallPhys + Clear Amulet. Fixed on the way: the build search crashed in its second pass when the first pass picked a tuned "speed" spread (that spread was then retrained under a preset name that doesn't exist); it now keeps the tuned spread when trying movesets.

## AI gap #4: the draft counts abilities (2026-10-31)

The draft's quick matchups (`draft.js matchups`, `draft.rs`) now count entry stat changes (Intimidate and the like: the user's own entry boosts and the foe's entry drops, as stages) and flat stat multipliers, on top of type immunities. Damage multipliers are still ignored, because they showed no gap (below).

Measure: 100k comp draft battles with the 4 books (so each character has a fixed ability), 2 seeds. For each character, pick rate (made the 6 when brought) against picked win rate; the residual is how much more a character wins when picked than a straight-line fit on its pick rate predicts. A positive residual = under-picked for how well it does.

| group (book-fit1 ability) | before, seeds 1 / 2 | after, seeds 1 / 2 |
|---|---|---|
| Intimidate users (5) | +9.6 / +10.0, picked 79% | +8.5 / +7.9, picked 86% |
| other entry stat changes or stat multipliers (15) | -0.2 / -0.3 | -0.6 / -0.1 |
| context-free damage multipliers (23) | +0.4 / +0.4 | +0.6 / +0.5 |
| no such ability (214) | -0.3 / -0.3 | -0.2 / -0.2 |

- Ainz 60% to 82% picked, Sailor Moon 74% to 82%, Gilgamesh 62% to 67%, on both seeds; their picked win rates held (56-57%, 65-67%, 51-53%), so the extra picks were deserved. All Might and Gear 5 Luffy were already picked about 100%. Overall rank corr of pick rate vs picked win rate unchanged (0.645 / 0.641).
- The Intimidate residual stays positive, but with only 5 characters (2 at a 100% pick rate) the fit can't say how much of it is still the draft.
- Damage multipliers (Kaido's kind) show no gap, so they're left out. Not checked: rule-based builds (without books), where abilities are random per build.

## AI gap #5: item audit (2026-10-31)

What each of the 18 items does in battle, and whether the fast AI (`ai.js` / `ai.rs`) accounted for it before and after. The search AI plays its playouts in the real engine, so it always felt every item (it already got the Last Thread scenario 12/12).

| Item | In battle | Fast AI before | Fast AI now |
|---|---|---|---|
| Last Thread | survives one hit at full Vitality | **counted a KO through it** | KO checks see it hang on (single hits; multi-hit gets through). Sturdy too, same rule |
| Iron Gauntlet, Focus Seal, Swift Sandals | stat x1.5, locked into one move | in damage and Speed; lock respected; switches out of a weak lock | same |
| Overdrive Core | attacks x1.3, 1/10 Vitality per hit | damage only, **cost ignored** | cost counted like recoil |
| Bento Box | heals 1/16 a turn | not scored | not scored (small, steady) |
| Rice Ball | heals 1/4 once below half | not scored | not scored |
| Battle Coat | Will x1.5, no status moves | in damage; status moves blocked | same |
| Ward Charm | halves one super effective hit | in damage | same |
| Type Emblem | its type x1.2 | in damage | same |
| Hooded Cloak | blocks chance effects of foes' moves | **still valued status, flinch, drops into it** | worth nothing into it |
| Clear Amulet | foes can't lower its stats | **still valued drops into it** | worth nothing (attacks and status moves) |
| Calm Incense | cures Taunt or Encore once | **still valued Taunt/Encore into it** | worth the small floor |
| Panacea Leaf | cures a status once | **still valued status into it** | worth nothing until used |
| Counterstrike Policy | +2 Power and Energy when hit super effectively | **ignored** | a super effective hit that doesn't KO costs 16 (the AI's value of giving a foe +4 stages) |
| Spiked Armor | contact attackers lose 1/6 | **ignored** | contact into it costs like recoil |
| Escape Scroll | switches out after a hit | not scored | not scored (rare, needs a guess of who comes in) |
| Field Anchor | own fields and screens last 8 | not scored | not scored (small) |

Hidden builds: with `--hidden` all of this uses the item the side believes the foe holds (the guess, until used up).

Tests:
- New scenario "KO the foe without a Last Thread" (two equal foes, either KO'd by Fire Punch, one holds a Last Thread; `--verify`: Fire Punch the other 28.7 vs 9.2). Fast AI 11/20 before, 20/20 after; search 12/12. All 11 scenarios: fast 100%, search 92% at 128 playouts (misses are the known Trick Room and Protect ones).
- Strength, 4,000 mirror battles x 2 seeds against frozen v2 (the AI before the scenario fixes; run before the small Calm Incense / Encore line was added): won 47.0% / 47.3%, lost 47.2% / 47.1% (before the item changes 46.5 / 46.8 won, 47.6 / 47.3 lost). Mirror 47.1 / 46.9 each way. So no measurable change in overall strength: these are rare situations, fixed one by one.
- JS and Rust identical (200 comp draft; 300 comp with AI-trained items and draft; 300 comp hidden; 6 search battles). The Rust v1 bot keeps the old rules, as ai-v1.js does.

## AI gap #7: the fast AI predicts the foe (2026-10-31)

Each side now works out what each foe will most likely do before scoring its own options (`predict` in ai.js / ai.rs: the foe's best option by the same scoring, without noise or switching, once per side per turn; doubles only). Two uses: an attack into a foe expected to Protect keeps 20% of its score (`W.predictProtect` 0.8, unless the move gets through Protect), and Protect's "would be knocked out" bonus only counts foes expected to attack. The AI before this is frozen as `bots/ai-v3.js`.

**Strength** (`bench.mjs strength`-style mirror matches, 4,000 battles a seed for the weight, 2,000 for the rest):

| new AI vs | seed 1 won / lost | seed 2 won / lost | before (current AI then) |
|---|---|---|---|
| v3 (the AI before), `predictProtect` 0 | 46.8 / 47.5 | 46.8 / 47.2 | (even) |
| v3, 0.5 | 51.2 / 43.2 | 50.5 / 43.5 | |
| v3, **0.8 (kept)** | 53.4 / 41.4 | 52.7 / 41.3 | |
| v3, 1.0 | 53.3 / 41.3 | 53.0 / 41.0 | |
| v3, 0.8 without the Protect-bonus part | 52.9 / 41.8 | 52.2 / 42.1 | |
| v2 | 52.5 / 42.1 | 52.4 / 41.6 | 47.0 / 47.2 |
| greedy | 61.3 / 35.5 | 62.3 / 34.5 | 63.4 / 33.5, 65.3 / 31.6 |

So it beats the AI-like opponents (v2, v3) by about 11 points net on both seeds, and loses about 2.5 points against greedy, which never protects (predicting a Protect that never comes costs a little). Scenarios: new "Hit the foe that won't Protect" (the weak foe at 15% has Protect and is threatened, the healthy one has none; `--verify` ok at 1,600 playouts: Fire Punch the healthy foe 107.1 vs the weak one 102.6): fast 0/20 before, 17/20 after; the other 11 stay 20/20. Search AI (4 seeds, 128 playouts) 4/4 on it, 92% overall (the known Trick Room miss).

**Fast vs search agreement** (the gap's test: archetype results under both AIs within about 8 points). Two 200k meta chains (seeds 1, 2, comp, bring 8, Vitality x3, every form, archetype rounds), each final round robin replayed by the fast AI (40k battles, new `--recheck ... --ai=fast`) and by the search AI (4k battles, 128 playouts, about 450 games a team, so ±5 points per team):

| | archetype mean gap | largest | within 8 of 11 | meta teams mean gap |
|---|---|---|---|---|
| seed 1, before | 6.5 | 18 (Fire field) | 9 | 4.2 |
| seed 1, after | 5.9 | 21 (Fire field) | 10 | 3.8 |
| seed 2, before | 6.5 | 20 (Water field) | 8 | 5.2 |
| seed 2, after | 7.6 | 16 (Snow) | 7 | 6.3 |

**Not passed:** prediction makes the fast AI stronger but doesn't bring it closer to the search AI on archetypes. The big gaps are field teams (Fire field 18-21 points better under search on seed 1, Water field 8-20 worse on both), so the remaining gap looks like how the fast AI plays fields, not Protect.

## AI gap #8: switching scored like a move (2026-10-31)

The fast AI's switch is now one more option on the moves' scale instead of a rule of thumb (BALANCE.md section 6: the damage the incoming character takes instead, a knockout avoided or walked into at 73.7, 100 x its better next-turn hit, minus a cost of 40). It goes through noise and the joint side plan like a move, and the search AI no longer adds a second copy of it. The replacement after a faint is unchanged. JS and Rust identical.

**What tuning showed** (mirror matches against v3, the AI before #7; #7 alone was 53.4 / 41.4 won / lost):

| switching | won / lost, seed 1 | seed 2 |
|---|---|---|
| old rule (#7 alone) | 53.4 / 41.4 | 52.7 / 41.3 |
| scored, Protect-sized knockout save (455), cost 15 | 46.7 / 48.0 | 47.5 / 48.0 |
| scored, knockout save 73.7, cost 40 (**kept**) | 55.0 / 39.1 | 54.7 / 39.7 |
| scored, cost 70 | 55.3 / 38.3 | 54.0 / 40.6 |
| **never switch** | 55.9 / 38.1 | |

So the old rule was costing about 3 points, and the kept version is about as good as never switching. It switches about as often as v3 (6.3 character entries a battle, counting replacements). Against v2 it gets 53.9 / 40.1 and 54.0 / 40.5 (with #7 alone, 52.5 / 42.1). Against greedy it gets 62.6 / 34.5 and 62.0 / 34.5 (with #7 alone, 61.3 / 35.5).

**Scenarios:** "Switch out of a lost matchup" now fails (0/20, it Protects). `--verify` rates switch vs Protect there as a near tie (107.8 vs 107.2 at 1,600 playouts), so the old forced switch wasn't clearly right either. Overall the fast AI gets 11/12.

**Fast vs search** (same two meta round robins as #7): the archetype mean gap is 6.9 on seed 1 and 6.5 on seed 2 (#7: 5.9 and 7.6; before: 6.5 and 6.5). The largest gap is still Fire field (21) on seed 1 and Snow (15) on seed 2. **Not passed:** switching isn't what separates the two AIs. The persistent gap is on field teams (Fire field 18-21 points better under search on seed 1 in all three versions).

## Where the fast and search AIs differ: move usage (2026-10-31)

Since #7 and #8 didn't close the archetype gap, I compared how often each character uses each move under the two AIs in the same round robins (`stats.moveBy` from `--recheck ... --json`, fast vs search). The Fire field team had the biggest gap. Under the fast AI, Bankai Yamamoto used Ennetsu Jigoku 7% of the time (search: 39%), Protect 23% (11%) and Will-o-Wisp 22% (8%). Komatsu used Helping Hand 59% and Protect 26%, and Gourmet Cooking 12% (search: 30%).

That pointed to three kinds of moves the fast AI scored wrongly (JS and Rust; the v1 bot keeps the old scoring):
- **Bind attacks** (Ennetsu Jigoku, Whirlpool, Blackwhip): the 1/8-a-turn damage for 4-5 turns wasn't counted at all. It now adds that damage, of what the hit leaves, x `W.bind` 0.5.
- **Ally and team heals** (Gourmet Cooking, Flower Field): these were scored by the user's own missing Vitality. They now use the ally's or the team's.
- **Ally and team boosts** (Howl, Shikanoko Dance, Gourmet Cooking, Zero's Orders): these were scored on the user's stats only. They now count for each character that gets them, with the setup formula on that character's main attacking stat.

| | archetype mean gap, seed 1 / seed 2 | largest | Fire field fast / search, seed 1 |
|---|---|---|---|
| before #7 | 6.5 / 6.5 | 18 / 20 | 27 / 45 |
| after #8 | 6.9 / 6.5 | 21 / 15 | 25 / 46 |
| after these fixes | **5.0 / 6.6** | 14 / 15 | 34 / 48 |

The meta teams' mean gap on seed 1 went from 4.2 to 2.8. Strength against v3 is 55.1 / 39.5 and 55.6 / 38.9, about the same as after #8: these moves are rare. JS and Rust identical (1,500 comp draft battles plus the usual set).

The pooled move-usage table also shows what's left. The fast AI uses **Helping Hand** (Hanataro 77% vs 39%, Escanor 48% vs 22%, Shirou, Komatsu, Kita, Baymax) and **setup moves** (Swords Dance, Nasty Plot, Dead Calm) about twice as often as the search AI. It also uses Trick Room and Tailwind more and attacks less. These are weights (`W.setup`, Helping Hand's value, `W.statusScale`) rather than missing effects, so they belong to gap #9 (tuning against the search AI).

## AI gap #9: tuning the weights against the search AI (2026-10-31)

I tried fitting the fast AI's weights to the search AI's choices instead of to wins against fixed bots. The loss was the per-character move-usage difference (total variation, characters with 150+ search uses) plus the archetype gap, on the two round robins above. Each candidate played 20k fast battles a seed, with the weights set through the new `FAMILIAR_W` override. The search reference was the 4k search runs after the move fixes. I ran a coordinate search over 10 weights (setup, statusScale, a new `helpingHand` multiplier, Tailwind, Trick Room, protectSave, speedFlip, heal, protect, threat), each tried at x0.5, x0.75, x1.33 and x2, in 2 passes.

| | usage difference | archetype gap | loss |
|---|---|---|---|
| current weights | 17.3% | 5.8 | 23.1 |
| best found (setup 1.18, statusScale 1.10, Tailwind 42) | 16.3% | 5.5 | 21.8 |

**Result: no real gain.** The best set is about 1 point better, which is within the run-to-run noise: Helping Hand at x0.75 "won" and then lost again in the same pass, and the second pass found nothing. The Helping Hand and setup overuse doesn't go away by turning global weights, so it's in the situations, not the overall weight. **No weights changed.** I didn't run the gap's own test (gains hold against an opponent not used in tuning), because there was no gain to test. Kept as tools: `FAMILIAR_W`, and `W.helpingHand` (1, so no change in play).

## AI gap #10: team-aware builds (2026-10-31)

`familiar-sim --optimize=meta.json --builds=... --teams=N` (Rust only, like the build search). It searches every member of the first N meta teams inside its own team, next to its teammates' current builds (the book's to start). Members go one after another, so the team never ends up with a doubled item: items a teammate holds aren't offered. Each run does 2 rounds, and a round's builds are kept only if the team does better with them on fresh battles. The team's win rate before (book builds) and after is measured on another 8,000 fresh battles, against the same field the search used: the meta chain's teams with book builds. One team per thread, about 20 minutes for 3 teams at `--per=2000`.

A first version optimized all members at once against the previous round's teammates. It gave +6 / +8.5 / +6 on one seed but -0.4 / -5.2 / +9 on the other, because two members could pick the same item and one of them then lost it. Fixed as above.

Meta chain: 200k, seed 1, the 4 averaged books (fits 1-4). Its top 3 meta teams, 2 fits (seeds 3 and 4):

| team | book builds | team-aware, fit 1 | fit 2 |
|---|---|---|---|
| Ayanokoji, Hanataro, Lelouch, Pucci, Shanks, Shawn Frost, Jin-woo, Zero Two | 66 / 65% | 84.1% (+17.8) | 81.0% (+15.6) |
| All Might, Denji, Killua, Lelouch, Levi, Naruto, Tatsumaki, Tsuna | 65% | 75.7% (+10.4) | 73.9% (+8.7) |
| Ayanokoji, David Martinez, Guts, Lelouch, Pain, Shanks, Whitebeard, Zebra | 65% | 78.6% (+13.2) | 89.9% (+24.6) |

**Passed: top teams rise with team-aware builds, and that repeats across both fits** (+9 to +25 points). Some picks repeat in both fits: Hanataro with Fourth Division + Last Thread, Jin-woo with Counterstrike Policy, All Might with Counterstrike Policy, Shanks with Spiked Armor + Quick Attack, Denji with Swords Dance + Gunk Shot. Most item and spread picks differ between fits, as with the per-character search.

Caveats:
- The field doesn't adapt. These are gains against a fixed meta field that plays per-character book builds, so they show how much team-specific builds are worth, not what the meta would settle on.
- Team books aren't played by batches or meta chains yet. The result is a JSON per team (`--json`).
- "Joint search over moves, ability and item" (the gap's second idea) isn't done; this is still one choice at a time.

What it means for the data: per-character books under-rate teams whose members need each other's builds, by about 10-20 points for the top teams here.

## AI gap #11: both skill levels in every report (2026-10-31)

`--search=meta ... --check=N` (Rust) runs the chain, then plays its final round robin again with the search AI on both sides for N battles. It prints both win rates per team and saves them in the JSON (`recheck`). On the Simulator page, **Load results** of such a file adds "All, fast AI" and "All, search AI" columns to the Meta chain table. The Windows `run-sim.bat` default now adds `--check=2000` (a few more minutes on 4 cores).

## AI gap #12: why runs agree less with books (2026-10-31)

Rerun on the current AI (after #7-#9): 16 meta chains without books and 16 with the 4 averaged books (seeds 1-16, 200k, comp, bring 8, Vitality x3, every form, archetype rounds). `bench.mjs stability`, picked win rate rank correlation between groups:

| runs per group | 1 | 2 | 4 | 8 |
|---|---|---|---|---|
| no books | 0.44 | 0.59 | 0.70 | 0.79 |
| books | 0.33 | 0.42 | 0.52 | 0.58 |

So the gap is still there with the new AI. **The cause** is in each character's picked win rate across the 16 runs (characters with 200+ picks in a run), split into the real differences between characters and the run-to-run noise:

| | true spread between characters (sd) | run-to-run noise of one character (sd) | of which binomial | reliability, 1 run / 8 runs |
|---|---|---|---|---|
| no books | 8.3 pts | 8.3 pts | 0.9 | 0.50 / 0.89 |
| books | 7.8 pts | 10.7 pts | 0.8 | 0.35 / 0.81 |

- **Characters differ about as much with books as without.** The top isn't flatter. That rules out the earlier "builds flatten the top" guess, as fits 1-4 already suggested.
- **The noise is not sample size.** The binomial part is under 1 point. It comes from which meta a run lands in, and that matters more with books (8.3 to 10.7 points).
- **Why the meta matters more: matchups are sharper with books.** Within a run, a character's win rate against different opponents (pairs with 300+ games, minus binomial noise) spreads by 8.1 points without books and 10.0 with them. Optimized builds win more one-sidedly against some teams and lose more to others, so the meta a run happens to find moves everyone's numbers more.
- **It isn't the counter spreads.** The extra noise is the same for characters whose books use "outspeeds X" or "survives X" spreads and for those that don't (8.2 to 10.6 vs 8.3 to 10.6).

**What to do with it:** books aren't adding noise to the truth. They make the game more matchup-driven, and a single meta is a smaller sample of it. Pooling still converges, just more slowly: about 1.6x the runs for the same agreement (8 runs with books ≈ 5 without). For a 0.8 picked win rate correlation with books, pool about 16 runs per group, 32 in all.

## AI check after the gap fixes, fresh seeds (2026-11-01)

An independent check of the AI after gaps #2-#12, on seeds not used in any tuning or gap work. No code changed.

**Scenarios** (`scenarios.mjs 20 8 128`): fast AI 90% (bar 90%, passes); its misses are "switch out of a lost matchup" (0/20, Protects; `--verify` rates it a near tie) and "hit the foe that won't Protect" (17/20). Search AI at 128 playouts 92% (bar 95%, fails narrowly): "set Trick Room when slower" 1/8 (a close call, 12.8 vs 10.8 in `--verify`) and one double Protect.

**Strength** (`bench.mjs strength 2000 9`, mirror matches): won / lost vs random 94.5 / 4.8, greedy 61.7 / 36.4, v1 59.1 / 35.8, v2 52.3 / 42.0, v3 53.3 / 40.9, mirror 47.1 / 47.1. Each frozen version beats the one before; greedy is still the hardest fixed bot (prediction costs a little against a foe that never protects).

**Hidden builds** (`bench.mjs hidden 2000 9`): the hidden-info AI won 43.4%, lost 51.3% against the full-info one, about 8 points net (5 before #7: prediction makes exact builds worth more). With books the meta barely moves under `--hidden` (gap #2/#3 check, corr 0.993).

**Fast vs search AI on fresh meta chains** (Rust, 200k, comp, bring 8, Vitality x3, every form, archetype rounds, 4 averaged books, `--check=2000`, seeds 21 and 22; about 235 search games a team, so ±6.5 points per team):

| | rank corr, 17 teams | meta teams mean gap | archetype mean gap | largest | archetypes over 8 points |
|---|---|---|---|---|---|
| seed 21 | 0.96 | 7.2 | 4.4 | 14 (Gravity, search higher) | 2 of 11 |
| seed 22 | 0.91 | 3.7 | 5.5 | 14 (Intimidate + Fake Out, search higher) | 3 of 11 (also Trick Room -13, Snow +9) |

So the fast AI ranks teams almost as the search AI does, and most per-team gaps are within the sampling margin. The exceptions are combo archetypes (Gravity, Intimidate balance, Trick Room, Snow), where a single team can move 9-14 points. For archetype verdicts, read the search AI column from `--check`.

## Core census: which pairs work together (2026-11-01)

Step 3 of the [simulated-meta plan](https://claude.ai/artifact/3B6snowJaAmGMfy82N5SdR). Two plain batches of random teams, 5M battles each (seeds 1 and 2; comp, bring 8, Vitality x3, every form, draft, the 4 averaged books; about 20 minutes each in Rust). The sim already counts every pair on a battling side (`stats.pairs`). New `node sim/bench.mjs cores c1.json c2.json [--json=cores.json]` fits logit(pair win rate) = mu + u_i + u_j + lift by weighted least squares over all pairs. A pair's lift is how much better it does together than its two members do with anyone else. The pair list is saved in the project files under `familiar/cores/`.

- **29,509 pairs** played together 1,500+ times in both batches. Lifts agree between batches at 0.50, because the real differences between pairs are small: their true spread is about 1.0 point, the same size as one batch's noise (1.0). The plan's gate (rank corr 0.8 on the top 100 pairs) fails for that reason. Ranking pairs that closely would need about 4x the battles.
- **What does repeat:** 1,490 pairs are better together past 2 standard errors in both batches, and 1,413 are worse together (about 15 of each would happen by chance). These are the usable cores.
- Best together, lift in seed 1 / seed 2: Lelouch (form 2) + Nezuko 8.2 / 7.7, Lelouch (form 2) + Shawn Frost 6.4 / 7.8, All Might + Dio 6.9 / 6.9, Lelouch (form 2) + Yuno 6.2 / 7.0, Homura + Misaka 6.2 / 4.9, Eren (form 3) + Frieza 5.3 / 5.0, All Might + Madara 5.1 / 5.1, and Homura with Jin-woo (form 3), Tatsumaki and All Might. Lelouch (form 2) appears in many of the top pairs.
- Worst together: Dio with Komatsu (-13 / -9), with Lelouch (base form), Escanor, Tsuna and Jin-woo; Whitebeard with Escanor, Lelouch and Tsuna; Sukuna with Mumen Rider and Mr. Satan. Whitebeard's book moves are Earthquake and Bulldoze, which in doubles also hit the partner; that is the likely reason for his, not checked.
- Caveats: pairs are counted only when the draft picked both, so the lift is "when this draft picks them together". The lift comes from per-character books; team-aware builds (gap #10) would raise some pairs further.

## Balance pass: Zebra, All Might, Water field (2026-11-07), nothing changed in data

Rust sim, comp, bring 8, Vitality x3, every form, archetype rounds, the 4 averaged books. **Baseline:** 12 meta chains (200k; seeds 31-34 with `--check=2000`, seeds 35-42 with the final round robin replayed by the fast AI, `--recheck --ai=fast`, 40k) and plain 300k batches on seeds 1-2. **Options** were applied to a scratch copy of the data (and, for the field multiplier, `FIELD_BOOST` in a scratch build of engine/), then the same 8 chains (35-42) and 2 plain batches. The books were not re-fitted, except All Might for the option that moved him. "Picked" = win rate when the draft picked him, pooled over the 2 plain seeds (about 35k picks, ±0.5). Meta teams are the 6 non-archetype teams each chain ends with.

**Baseline**

- **All Might** (post-mid, 560 total): picked 62.0%, rank 15 of 257, the best post-mid (post-mid median rank 82). He's on 16 of 72 meta teams, 7th overall (Demon Emperor Lelouch 70, Jin-woo 29, Ayanokoji 27, Pain 27, Goku 24, Poseidon 23), and the draft picks him about 100% of the time when he's brought. Books always choose I Am Here! (Intimidate plus ally Power +1). Time Limit and Last Embers are almost never played (never in plain batches with books, about 5% of his games in a meta chain), so his "real drawback" (roleNote) almost never happens in the competitive format.
- **Zebra** (post-mid, 560): picked 55.3%, rank 48; 7 of 72 meta teams. About 70% of his actions are Voice Missile (priority, never misses, boosted 1.3x by Sound Knocking).
- **Water field:** final round robin 39.9% under the fast AI on seeds 35-42 (all archetypes 38.0), and on seeds 31-34 32.8% fast / **25.0% search** (all archetypes 39.7 / 38.7). Under the search AI it ties Redirection for last, which repeats the gap #7 note (8-20 points worse under search on seeds 1-2). It has one setter, Juvia (pre-mid, 430 total), and all 4 of her book fits choose Gray-sama! over Rain Woman (seed 31: Rain Woman games won 16.5%, Gray-sama! 26.9%). Its attackers are weak apart from Poseidon, who has his own 1.3x and shares the legendary slot with Hanako-kun and Nessie: Giyu, Oni Rem, Rudeus, Fern rank 150-240 by picked win rate.

**Options tested**

| option | picked (rank) | meta teams of 48 | median rank in chains | Water field round robin, fast |
|---|---|---|---|---|
| baseline | All Might 62.0% (15), Zebra 55.3% (48) | 9, 4 | 18.5, 32 | 39.9 |
| I Am Here! without the ally boost (plain Intimidate) | All Might 58.6% (25) | 2 | 55.5 | |
| same, All Might re-fitted (2 fits, 3 chains each) | 58.7% (23), vs 63.1% (14) for a control re-fit on current data | | | |
| Time Limit folded into I Am Here! (always on) | 61.7% (15) | 6 | 28.5 | |
| All Might Power 140 to 130 | 61.9% (16) | 12 | 33 | |
| Thunder Noise counts as a sound move | Zebra 55.0% (48) | 6 | 20 | |
| every field 1.3x to 1.5x | | | | 39.4 (Fire 34 to 41, Lightning 29 to 38) |
| second Water setter: Rudeus (form 2) learns Cumulonimbus (Rain Dance) | | | | 38.4 |
| both | | | | 36.8; search, seeds 31-34: **23.8** (base 25.0); Fire field 28 to 48 under search |

What it shows:

- **All Might's edge is the ally boost on I Am Here!**, not his Power. Removing it costs about 3.5-4.5 points and most of his meta share (9 to 2 of 48); he stays top 25. Power 130 and an always-on Time Limit change nothing: he rarely reaches his sixth turn, and United States of Smash plus Brave Bird do the damage either way.
- **Zebra is a healthy upper-middle pick.** Thunder Noise isn't flagged as a sound move because the name rule in `compile.js` (`FLAG_WORDS.sound`) has no "noise"; adding it doubles his Hurricane use and raises its damage per use about 30% (69 to 91) but doesn't move his win rate, since Voice Missile does most of his work. "noise" matches only Thunder Noise in the current data.
- **Water field's limit is its attackers, not the setter or the multiplier.** A second setter and 1.5x fields together move it nowhere under either AI, while the same 1.5x lifts Fire field by about 19 points under the search AI. Not tested yet: a stronger non-legendary Water attacker (Giyu or Oni Rem).
- Single-chain numbers (meta teams, median rank, Water field round robin) swing a lot: the Water field round robin has sd 8-12 across seeds, so only the plain picked rates and the 1.5x Fire field jump are past the noise.

**Decided by r (2026-11-09):** fix Thunder Noise (done: `noise` added to the sound name rule in `sim/compile.js`, with a mechanics check; effect on results as measured above, Zebra 55.3% to 55.0%, within noise), leave All Might as he is, and test a Giyu buff for Water field (below).

### Giyu options for Water field (2026-11-09), nothing changed in data

Same setup as above, on data with the Thunder Noise fix. Giyu was re-fitted for each option (2 fits, `--only=giyu`, 3 chains each, `--per=2000`) and those books played the 8 fast chains (seeds 35-42), 2 plain batches and 4 search-checked chains (seeds 31-34). A control re-fit on unchanged data moved Giyu from 44.3% to 47.0%, so options are compared to 47.0%.

| option | Giyu picked (rank) | in the Water field team | Water field, fast | Water field, search |
|---|---|---|---|---|
| baseline (control re-fit) | 47.0% (133) | 0 of 8 | 37.4 (all 38.1) | 25.0 (all 38.7) |
| G1: Vitality 80 to 90, Power 110 to 125 | 50.0% (97) | 4 of 8 | 37.8 (all 38.5) | 24.5 (all 37.8) |
| G2: Water Hashira ("His Water moves do 1.2x.") replaces Calm Surface | 47.4% (128) | 1 of 8 | 34.5 (all 38.2) | 34.5 (all 36.9) |

- **G1 makes Giyu better (+3 points) but not Water field.** He joins half the Water teams, and the team does no better under either AI. Correction (2026-11-16): a re-fit alone moves a character 3-4 points, so the +3 is inside re-fit noise. G1 is not shown to help Giyu either.
- **G2 does little for Giyu:** only 1 of 2 fits picks Water Hashira (Demon Slayer Mark is about as good). The +9.5 under search is under the noise floor (one seed at 50, the others 25-35), the fast AI goes the other way, and Giyu was in only 1 of the 8 Water teams, so it isn't his doing.
- **Together with the first pass:** 1.5x fields, a second setter and a better Water attacker all leave Water field where it was. The one member every Water team must bring and pick is Juvia (430 total, the only setter, forced to Rain Woman), so a stronger setter is the lever left untested.

## Roster scan: strongest and weakest for tier (2026-11-15), nothing changed in data

Rust sim, comp, bring 8, Vitality x3, every form, the 4 averaged books (`engine/books/book-fit1..4.json`, not the refreshed ones). Zebra, All Might, Giyu, Juvia, Rudeus and Water field were left out of the options (handled in the passes above).

**Setup**

- **Baseline:** plain 300k batches on seeds 1-2 and 12 meta chains (200k, archetype rounds, seeds 31-42). Repeated on fresh seeds (plain 3-4, chains 51-54): every picked rate below came back within 0.5 points.
- **"Picked"** = win rate when the draft picked the character (`stats.bring`, pw / p), pooled over 2 plain seeds, about 20-36k picks each. **Meta teams** = the 6 non-archetype teams each chain ends with.
- **Options** were applied to a scratch copy (data/, sim/, the built binary). The changed character was re-fitted (2 fits, seeds 101 / 102, chains 31-33 / 34-36, `--per=2000`; fit A goes into books 1-2, fit B into 3-4), then 2 plain batches. Each option is compared with a **control re-fit on unchanged data done the same way** (same seeds, same characters taken out of the books first). Several characters' options shared one plain run ("round"), one option per character; two given characters meet in under 1% of battles. The leading options then ran alone on 8 chains (seeds 35-42) with the round's fits.
- Zero Requiem variants that the text patterns can't express used a throwaway engine switch (not in the repo), checked to give identical results to the repo binary when off. Homura's two options need `(?:his|her)` / `(?:he|she)` in two patterns of `sim/compile.js` (lines for "Once per battle, on his first turn" and "The first time he is knocked out"); done in the scratch copy only.

**How steady the numbers are**

- Picked rate across battle seeds: about ±0.5.
- **Re-fitting alone can move a character far more than the 3 points noted before.** Three control re-fits of Pain gave 71.2, 83.6 and 82.6 (books: 78.3). The difference is whether a fit takes Calm Mind (both fits with it: 83; one without: 71). Frieza went 42.6 (books), 50.9, 42.3 and is 51.9 with no books at all; Arima 40.5 (books), 42.9, 46.2, and 46.8 with no books. So Frieza's and part of Arima's weakness comes from their book builds, not the characters.
- **Meta-team counts are not steady, except Lelouch's.** With only other characters re-fitted, 8-chain counts moved Ayanokoji 20 to 2, Goku 28 to 14 to 11, All Might 9 to 23. On the same chain seeds as the 2026-11-07 pass All Might is on 7 of 72 teams here against 16 there (only the Thunder Noise fix differs). Read counts as always / often / rarely.

**Baseline by tier** (final forms, gags left out of the medians; rank of 257)

| tier | usual total | median picked | median rank |
|---|---|---|---|
| first-route | 320 | 38.6 | 235 |
| pre-mid | 430 | 44.2 | 158 |
| mid | 505 | 48.5 | 114 |
| post-mid | 550 | 53.5 | 53 |
| pseudo | 600 | 60.1 | 16 |
| mythical | 600 | 44.7 | 154 |
| legendary | 660 | 53.2 | 56 |

Tiers are in order except mythicals (below mid) and legendaries (level with post-mid, spread from 39 to 78).

**Strongest for tier**

| character | tier | picked (rank) | vs tier median | meta teams of 72 |
|---|---|---|---|---|
| Demon Emperor Lelouch | pseudo | 86.1 (1) | +26 | 71 (always) |
| Pain | legendary | 78.3 (2) | +25 | 40 (often) |
| Aizen | legendary | 74.3 (3) | +21 | 2 (Pain holds the legendary slot) |
| Ultra Instinct Goku | pseudo | 69.7 (4) | +10 | 41 (often) |
| Zero (Lelouch form 2, 435 total) | pseudo | 69.5 (5) | | 0 |
| Final Arc Gintoki | pseudo | 67.0 (6) | +7 | 0 |
| Shadow Monarch Jin-woo | pseudo | 63.6 (10) | +3.5 | 28 (often) |
| White Room Ayanokoji | starter | 57.9 (28) | +4 | 30 (often) |
| Mahito | mythical | 57.9 (27) | +13 | 0 |

- **Kaido: 53.6%, rank 56, exactly the legendary median, on 1 of 72 meta teams** (and 1 of 24 on fresh seeds). **Pain: rank 2, on 40 of 72.** So the sim agrees with r about Pain and disagrees about Kaido. Kaido wins 53.5% when he leads (95% of his games) and 63.5% when he doesn't, and the books give him Drunk or Thunder Bagua more than Strongest Creature, so the sim may simply not play him the way r does. Treat it as "sim and r disagree", not "Kaido is fine".
- Lelouch lasts 2.2 turns per game and faints in 85% of them: being knocked out is the plan. The "when an ally faints" abilities ride on him (Ayanokoji's Pawns, Mikasa's The Scarf: 30 and 15 of 72 teams).
- Cosmic characters sit +6.5 over their tier medians on average (n = 11), but only +2.0 once Pain, Aizen and Goku are left out, so this is not shown to be a type-chart effect. Time characters sit lowest (-2.7, n = 14).

**Weakest for tier**

| character | tier | picked (rank) | vs tier median | no books |
|---|---|---|---|---|
| Blackbeard | legendary | 38.9 (230) | -14 | 38.0 |
| Pucci | legendary | 39.0 (228) | -14 | 40.8 |
| Homura | legendary | 39.4 (226) | -14 | 37.6 |
| Arima | legendary | 40.5 (215) | -13 | 46.8 |
| Frieza | legendary | 42.6 (189) | -11 | 51.9 (book artifact) |
| Shinra, Bansho Man | pseudo | 51.7 (78) | -8.5 | 54.1 |
| Shinji | post-mid | 45.4 (150) | -8 | 46.6 |
| Toga / Hanako-kun | mythical | 37.8 / 39.1 | -7 / -6 | 40.3 / 42.0 |
| Takemichi / Nanami | mid | 40.8 / 42.5 | -8 / -6 | |

- **A draft effect sits under the weak legendaries.** Legendaries open 87% of their games. Blackbeard wins 35.1% when he leads and 49.7% when he doesn't; Pucci 36.8 / 48.9, Homura 34.7 / 49.0, Arima 37.1 / 47.9. Attackers in general do 10-15 points worse leading (All Might 61.6 / 70.1, Kaido 53.5 / 63.5); setup walls do better (Pain 78.3 / 74.3, Aizen 74.5 / 66.2). They last about 3 turns (Kaido 6.5, Pain 10.5). Part of this may be selection (a legendary stays back when the team has stronger openers), so it needs a draft test before any buff: see "Next".

**Options tested, strongest** (picked, 2 plain seeds; control = re-fit on unchanged data)

| option | canon | picked (rank) | 8 chains, alone |
|---|---|---|---|
| **Lelouch** control | | 85.7 (1); Zero 70.1 | on 46 of 48 teams |
| L1: Zero Requiem becomes "When he faints, the ally that replaces him gets +1 Power and +1 Energy." (Mumen Rider's existing text) | Suzaku takes up the mask of Zero | 58.4 (29); Zero 45.6 | 58.0, on 0 of 48. No character on more than 25 of 48 |
| L2: only the ally on the field gets +1 Power and Energy, only foes on the field get -1 Power and Energy; forms 1-2 lose Zero Requiem | the plan is the Emperor's, at the parade, in front of those present | 61.7 (15); Zero 44.9 | 61.6, on 11 of 48. Top: Dio 26 |
| ally on the field +1 all stats, no drop for foes | | 66.1 (7) | |
| every ally +1 Power and Energy, foes -1 Power and Energy | | 70.4 (3) | |
| ally on the field +1 all, foes on the field -1 all (as on 2026-10-30) | | 75.3 (1) | |
| **Pain** control | | 82.6 (2) | on 33 of 48 |
| no Human Path (Calm Mind) | Human Path reads and pulls out souls, it isn't a self-boost | 72.9 (2) | |
| Shinra Tensei: "The user must rest on the next turn." | the technique's recharge interval (5 seconds; much longer after the village-sized one) | 79.4 | |
| Shinra Tensei power 140 to 110 | | 80.1 | |
| P1: no Calm Mind + Shinra Tensei rests | | 69.7 (2) | 67.8 (5), on 22 of 48 |
| no Calm Mind + power 110 | | 71.3 | |
| **Aizen** control | | 80.6 (3) | on 2 of 48 |
| no Thinking Ahead (Calm Mind) | | 70.8 (4) | |
| Kurohitsugi charges a turn | the full incantation | 74.3 | |
| Kurohitsugi power 140 to 120 | | 79.5 | |
| both of the first two | | 65.6 (8) | |
| **Ultra Instinct Goku** control | | 69.9 (5) | on 11 of 48 |
| Silver Dragon Flash without priority | | 68.8 | |
| Silver Dragon Flash power 110 to 90 | | 70.9 | |
| no Weighted Training (Bulk Up) on form 3 | | 66.2 | |
| stats 620 to 600 (Power and Speed 125 to 115) | pseudos are 600 | 66.6 | |
| G1: no priority + no Bulk Up | | 61.9 (14) | 61.3 (16), on 5 of 48 |
| **Jin-woo** control | | 65.7 (7) | on 23 of 48 |
| no Shadow Army (entry decoy) | | 59.5 (20) | 57.8 (27), on 4 of 48 |
| decoy 1/4 to 1/8 of his Vitality | | 67.9 | |
| Arise: Shadow Army power 140 to 120 | | 64.5 | |
| no Level Up (Swords Dance) on form 3 | | 67.2 | |
| **All together:** L2 + P1 + Aizen without Calm Mind + G1 + Jin-woo without the decoy | | Lelouch 62.1 (14), Pain 68.7 (3), Aizen 72.3 (1), Goku 62.8 (13), Jin-woo 59.3 (26) | most common: Goku 28, Tsuna 28, All Might 22, Asta 22, Pain 18, Eren 17, Denji 15; Aizen 11, Kaido 6, Lelouch 0 |

**Options tested, weakest** (control re-fit: Blackbeard 38.0, Pucci 38.0, Homura 36.8, Arima 43.8, Shinra 51.6)

| option | canon | picked |
|---|---|---|
| Homura H1: Time Stop Shield becomes "Once per battle, on her first turn, foes can't move." (Dio's The World) | she stops time with her shield | 47.6; 48.7 in the chain run (rank 113) |
| Homura H2: Repeated Time becomes "The first time she is knocked out, she comes back with half her max Vitality." (Obito's Izanagi) | she rewinds the month every time she fails | 45.1 |
| Homura with both abilities available | | 46.5 |
| Pucci Pu1: Made in Heaven adds "His moves do 1.3x against a target that hasn't moved yet." | in accelerated time nobody else can react | 44.0 (forced; the fits didn't pick it over Whitesnake) |
| Pucci Pu2: the same at 1.5x | | 52.7; 52.4 in the chain run (rank 66) |
| Shinra S1: Speed 150 to 130, Vitality 80 to 90, Guard 75 to 85 | the Bansho Man is a god, not a glass sprinter | 53.0 |
| Shinra, Speed 150 to 120, Vitality 95, Guard 85, Will 85 | | 51.9 |
| Shinra S2: Universe Creation is Physical (he has Power 120, Energy 95) | | 56.5; 56.1 in the chain run (rank 37) |
| Arima: Undefeated also "His stats can't be lowered by others." | never put on the back foot | 44.8 (forced) |
| Arima: IXA Shield also "His physical moves do 1.2x and have a 10% chance to Stun." (Kaido's Thunder Bagua text) | Narukami | 47.8 (forced) |
| Blackbeard: Guard 90 to 105, Will 85 to 100 | "his body is atypical" | 38.9 |
| Blackbeard: Yami Yami also "His Earth moves hit all foes." | two Devil Fruits at once | 37.2 |
| Blackbeard: both / Speed 85 to 110 / no Kurouzu (Super Fang) | | 41.0 / 39.9 / 40.5 |

**What it shows**

- **Lelouch is the one clear outlier, and Zero Requiem is all of it.** The lever is who gets the boost: every living teammate including the bench, in all five stats. Any version that reaches only one ally lands him between rank 7 and 29. L1 takes him out of the meta and spreads it (the most common character drops from 46 of 48 teams to 25); L2 keeps him a top-15 pseudo. Either also fixes Zero (a 435-total form at rank 5). Ayanokoji and Mikasa keep the same picked rate either way (58-59, 53), so their meta share was Lelouch's, not their own.
- **Pain is a Calm Mind + Recover wall with one weakness.** Without Calm Mind he is about 70-73 in five separate runs (72.9, 69.7, 71.3, 67.8, 68.7; 64.5 on 2026-10-30) against 83 with it, which is also why control fits swing between 71 and 84. Nothing on Shinra Tensei moves him by itself. Even at 68 he keeps about half the legendary slots.
- **Aizen is the same shell** and waits behind Pain: when Pain is cut and Aizen isn't (the all-together run kept Aizen's Kurohitsugi), Aizen becomes rank 1 and takes 11 of 48 teams. Decide them together.
- **Goku's edge is priority on a 110-power signature plus Bulk Up, and needs both removed to move** (8 points; each alone 1-4).
- **Jin-woo's edge is the free decoy on entry**, whatever its size. He is only 3.5-5 points over the pseudo median.
- **After all five, nobody is on more than 28 of 48 teams** and Kaido appears on 6.
- **Homura and Pucci respond to one canon ability each** (+11 and +15, to about mid-pack for a legendary). Shinra gains about 5 from a physical signature.
- **Blackbeard doesn't respond to anything tried** (+30 bulk, +25 Speed, spread Earth moves, no Super Fang: all within 3 points), and **Arima** gains 1-4. With the lead split above, their problem looks like how the draft and AI use them rather than their sheets.

**What is noise**

- Any meta-team count difference under about 2x, and every single-run count for Ayanokoji, Mikasa, All Might, Goku and Jin-woo.
- Differences under about 3 points between options (Blackbeard's and Arima's whole tables; Shinra S1; Goku's and Jin-woo's single changes).
- Pain's and Aizen's single options were each run once against one control; what repeats is the Calm Mind split, not the exact size of each row.
- Options sharing a round were not isolated from each other; the strong rows with a chain column were (Homura H1, Pucci Pu2 and Shinra S2 shared one chain run), and agree within 1 point for Lelouch, Pucci, Shinra and Homura, 2 for Pain and Jin-woo.

**What Pokémon doubles balance suggests for Familiar** (from memory of VGC, not checked against current usage data; hypotheses only)

- **Restricted legendaries are strong through stats and one defining ability, not through setup + recovery + a near-unresisted spread nuke at once.** Calm Mind + Recover on a 660-total single-weakness body (Pain, Aizen) is the pattern VGC keeps in check with Taunt, Encore, Haze, phazing and critical hits, and by battles that end in about 8 turns. Familiar's Vitality x3 makes battles 11 turns, which pays setup and healing more than Pokémon does.
- **No Pokémon ability boosts a whole team on fainting.** The nearest are one-ally or copy effects (Receiver, Costar, a +1 to the partner). L1 and L2 are that size.
- **Priority is capped by power:** Extreme Speed is 80 at +2, most +1 moves are 40, Sucker Punch 70 with a condition. A 110-power +1 signature (Goku) or 120 that also goes through Protect (Homura) is far outside that; Homura only stays weak because the rest of her sheet is.
- **A free Substitute on entry** has no Pokémon equal either; Substitute costs a turn and 25% Vitality.
- **Weather teams work because the setter has real stats, the boost is 1.5x and it weakens the opposing type, and abusers double their Speed.** Familiar's fields are 1.3x, 5 turns, with no Speed ability that fires (Loch Dweller has no rain) and a 430-total Water setter. This matches the 2026-11-07 Water field finding.
- **Trick Room setters are slow and bulky** (Porygon2, Dusclops, Hatterene); Familiar's are fast (Shinra 150, Homura 140, Dio 120), as section 12 of BALANCE.md already notes.
- **Healthy usage:** in VGC the most used Pokémon sits on roughly 40-60% of teams and 2-3 restricteds share the slot. Lelouch on 71 of 72 is beyond anything a format keeps; Pain on about half the legendary slots is the top of the normal range.

**Next (tooling, no character change)**

- Test the opener rule: let the draft choose openers by matchup without preferring the legendary, and see whether Blackbeard, Pucci, Homura and Arima recover toward 45-49% with no data change. Needs the same change in `sim/draft.js` and `engine/src/draft.rs`, and parity.
- Re-check Lelouch, Pain and the weak legendaries once on the refreshed books.
- Not done here: search-AI checks of any option, and the other session's requests to re-test All Might's ally boost, fields at 1.5x and the Juvia options on fresh seeds.

## Roster scan re-checked on the refreshed books; Lelouch and Pain/Aizen options (2026-12-09), nothing changed in data

Same setup as the roster scan above, but on the **refreshed build books** (branch `claude/brave-hopper-8k4ufi`, commit 75edf16, "Build book refresh (2026-11-16)"), on the same data and sim code. New baseline: plain 300k on seeds 1-4, 12 meta chains (seeds 31-42). The re-fits for options used these new chains (31-33 for fit A, 34-36 for fit B). Each option: 2 fits of the changed characters, 2 plain batches (seeds 1-2) and 8 chains (35-42), compared with a control re-fit done the same way on unchanged data.

**1. Main claims on the new books** (picked; seeds 1-2 vs seeds 3-4, so each number is repeated)

| character | old books | new books, seeds 1-2 | seeds 3-4 | meta teams of 72 | claim |
|---|---|---|---|---|---|
| Demon Emperor Lelouch | 86.1 (1) | 83.8 (1) | 83.6 (1) | 72 (always) | **holds**: the one clear outlier |
| Aizen | 74.3 (3) | 77.5 (2) | 77.1 (2) | 1 (rarely) | holds; now rank 2 |
| Pain | 78.3 (2) | 73.0 (3) | 72.9 (3) | 36 (often) | holds, smaller; all 4 books now take Calm Mind |
| Ultra Instinct Goku | 69.7 (4) | 65.8 (7) | 66.1 (6) | 21 (often) | smaller lead (+6 over pseudo median 59.9) |
| Shadow Monarch Jin-woo | 63.6 (10) | 65.3 (8) | 65.5 (8) | 39 (often) | holds (+5.5) |
| Kaido | 53.6 (56) | 59.5 (22) | 59.3 (22) | 1 (rarely) | **changed**: now +5.4 over the legendary median (54.0), 8th of 28 legendaries, but still almost never on a meta team. Every book now takes Thunder Bagua. Sim and r still disagree on how often top teams use him |
| Black Frieza | 42.6 (189) | 53.2 (63) | 53.2 (61) | | was a book artifact, now at the median |
| Blackbeard / Pucci / Homura / Arima | 38.9 / 39.0 / 39.4 / 40.5 | 38.0 / 39.1 / 37.3 / 42.0 | 38.5 / 39.5 / 36.9 / 42.3 | 0 | still the 4 weakest legendaries (the opener-rule test is in the other session) |

Goku's and Jin-woo's options were not re-run on the new books.

**2. Lelouch: options for Zero Requiem** (canon: he plans his own death so the world unites behind Zero, and Suzaku takes up the mask)

| option | text | Demon Emperor picked (rank), seed 1 / seed 2 | Zero (form 2) | meta teams of 48 |
|---|---|---|---|---|
| control re-fit | "When he is knocked out, all allies' stats rise by 1 and all foes' stats drop by 1." | 84.6 (1): 84.4 / 84.9 | 69.0 (4) | 47 |
| **L1** | "When he faints, the ally that replaces him gets +1 Power and +1 Energy." (Mumen Rider's existing text; Suzaku steps in as Zero) | 56.0 (37): 56.1 / 55.8 | 44.9 | 0 |
| **L2** | only the ally on the field gets +1 Power and Energy and only foes on the field get -1 Power and Energy; forms 1 and 2 lose Zero Requiem (the plan is the Emperor's, at the parade, in front of those present) | 60.6 (19): 60.4 / 60.7 | 43.8 | 9 |
| **L3** | only the ally on the field gets +1 to all stats, no drop for foes; forms 1 and 2 lose it | 64.0 (10): 64.1 / 64.0 | 43.4 | 15 |

- All three end Lelouch's lock on the meta. With L1 the most common character is on 28 of 48 teams (Denji), with L2 31, with L3 39 (Jin-woo), against 47 for Lelouch now.
- Pseudo median is 59.9. **L2 lands him at the median, L3 a bit above, L1 a bit below.**
- Zero (435 total) drops to about 44% under every option; it was rank 4 only because of Zero Requiem.
- Ayanokoji keeps 60% picked under every option, Mikasa 54%. Their meta share moves (Ayanokoji 21 to 3-10 of 48) but that is inside chain noise.
- L2 and L3 need a new ability rule (only the field ally / field foes): today the text patterns can't express them. L1 works with existing text.

**3. Pain and Aizen: Calm Mind** (canon: Pain's Human Path reads and rips out souls, and Aizen's Thinking Ahead is a stand-in; neither is shown as a self-boost)

| option | Pain picked | Aizen picked | notes |
|---|---|---|---|
| control re-fit, fits 101/102 (all 4 fits take Calm Mind) | 74.9 (3): 75.0 / 74.8 | 78.3 (2): 78.1 / 78.5 | |
| control re-fit, fits 103/104 (one Pain fit drops Calm Mind) | 71.1 (3) | 77.3 (2) | the re-fit swing is the Calm Mind choice again |
| **P1**: Pain loses Human Path (Calm Mind) | 65.5 (8): 65.8 / 65.1 | 75.7 | |
| **P2**: Aizen loses Thinking Ahead (Calm Mind) | 74.6 | 70.1 (3): 70.2 / 69.9 | |
| **P3**: both lose Calm Mind | 65.4 (7) | 69.9 (2) | Aizen becomes the top legendary |
| P3 again, fits 103/104 | 67.5 (3) | 64.1 (10) | |
| **P4**: both lose Calm Mind, Kurohitsugi needs a charge turn (the full incantation) | 65.8 (6) | 59.1 (26) | |

- **Without Calm Mind Pain is 65-68% in 3 fits** (control 71-75): about 7-9 points, the same size as on the old books. He stays on 13-21 of 48 meta teams, the top legendary on meta teams.
- **Aizen loses 8-14 points without Calm Mind** (64-70%), but stays the highest-rated legendary by picked rate unless his signature is slowed too (P4: 59%, about Kaido's level).
- Cutting Pain alone hands nothing to Aizen (75.7 vs 78.3, inside the re-fit swing).
- Whitebeard, Poseidon and Kaido don't move under any of these (within 1 point).

**What is noise:** meta-team counts under about 2x; the 2-3 point differences between Pain rows P1, P3, P3b and P4; Aizen's 75.7 in P1.

## One-shot KOs: Poseidon and Gojo options (2026-12-09), nothing changed in data

Run on the other balance session's branch (`claude/brave-hopper-8k4ufi`, commit ff52492: Lelouch L3 in, the refreshed books with Lelouch's entries out). A scratch build of the Rust sim counts **one-shots**: a hit on a foe at full Vitality that knocks it out, credited to the attacker and its move (the same rule as "One-shot KOs and Vitality x3" there). Target from r: one-shots about 15% of first hits overall, no character above about 1 per battle. Each option: Poseidon and Gojo re-fitted (2 fits against chains 31-33 / 34-36 on this data), 2 plain 300k batches (seeds 1-2). Two controls re-fitted on unchanged data with different fit seeds. One Poseidon option and one Gojo option shared each run (they can't be on the same team, but they compete for the legendary slot).

**What drives the one-shots:** their +2 setup, not the signatures or stats. Every book build carries Silent Rage (Swords Dance) for Poseidon and Limitless Focus (Nasty Plot) for Gojo. Taking setup away cuts one-shots by 70-80%; a 15-20 point cut to the signature or the attack stat cuts them by 5-15%.

| option | Poseidon picked (seed 1 / 2) | Poseidon one-shots / battle | Gojo picked (seed 1 / 2) | Gojo one-shots / battle |
|---|---|---|---|---|
| control re-fit A | 71.1 (71.1 / 71.1) | 1.23 | 68.4 (68.6 / 68.3) | 1.36 |
| control re-fit B | 71.0 (70.8 / 71.2) | 1.16 | 63.8 (63.8 / 63.8) | 1.18 |
| **no setup** (Poseidon loses Swords Dance, Gojo loses Nasty Plot) | **55.8** (56.1 / 55.5) | **0.31** | 44.8 (44.4 / 45.2) | 0.22 |
| **setup +1 instead of +2** (both become Work Up, kept names) | 54.5 (54.8 / 54.2) | 0.61 | **49.3** (49.2 / 49.4) | **0.37** |
| Amphitrite: no high crit / Purple 140 to 120 | 71.2 | 1.27 | 67.3 | 1.27 |
| Amphitrite 140 to 120 / Gojo Energy 150 to 135 | 70.2 | 1.18 | 63.5 | 1.15 |
| Poseidon Power 140 to 125 / Purple needs a charge turn | 69.7 | 1.17 | 65.4 | 1.22 |
| both stat and signature cuts together | 67.1 | 1.11 | 63.7 | 1.10 |

Legendary median picked: 54.0%. Overall share of first hits that KO stays 14-15% in every run (the target is already met overall; only these two are above 1 per battle).

- **Poseidon:** without Swords Dance he drops to 0.31 one-shots and 55.8%, still just above the legendary median. With Work Up the books mostly don't take it, so it plays like no setup. Canon: Record of Ragnarok says Poseidon never trained or prepared, because a god is already perfect; a power-up move doesn't fit him anyway.
- **Gojo:** without Nasty Plot he falls to 44.8%, well under the median. The +1 version keeps him at 49.3% with 0.37 one-shots. Smaller cuts (Energy 135, Purple 120 or a charge turn) leave him at 1.1-1.3 one-shots.
- **Noise:** the two controls differ by 4.6 points for Gojo (68.4 vs 63.8: different fits), so Gojo's smaller options are inside that swing.
- Aizen was not re-checked: the other session is testing a Calm Mind nerf for all learners instead.

## Roster scan on today's data (2026-12-12), nothing changed in data

Data, sim and books from `claude/brave-hopper-8k4ufi` at 5d88e21 (Lelouch L3, Pain and Aizen's Calm Mind wearing off after 3 turns, Poseidon's +1 Swords Dance, Homura's buff, Move Threads and Field Skills merged; mechanics check passes there). Rust sim, comp, bring 8, Vitality x3, every form, the 4 books from that commit. Plain 300k on seeds 1-4, 12 meta chains (seeds 31-42). One-shots counted with the same scratch counter as the 2026-12-09 Poseidon/Gojo entry. Seeds 1-2 and 3-4 agree within 1.2 points for every character below.

**Tier medians (final forms, no gags):** first-route 38.5, pre-mid 45.0, mid 49.4, post-mid 53.9, pseudo 61.2, mythical 44.1, legendary 54.6. One-shots: 13.9% of first hits on a full-Vitality foe KO it (target about 15%).

**Strongest** (picked, rank of 257, over tier median, meta teams of 72)

| character | tier | 9 Dec | today | over tier | meta teams | one-shots / battle |
|---|---|---|---|---|---|---|
| Aizen | legendary | 77.3 (2) | 71.2 (1) | +16.6 | 12 | 0.31 |
| Pain | legendary | 72.9 (3) | 67.3 (2) | +12.7 | 20 | 0.22 |
| Ultra Instinct Goku | pseudo | 65.9 (6) | 67.1 (3) | +5.9 | 17 | |
| Shadow Monarch Jin-woo | pseudo | 65.4 (8) | 66.9 (4) | +5.7 | **48** (most) | |
| Chainsaw Man Denji | pseudo | 65.7 (7) | 66.7 (5) | +5.5 | 40 | 0.50 |
| Whitebeard | legendary | 64.6 (10) | 66.0 (6) | +11.4 | 3 | 0.70 |
| Escanor, The One | post-mid | 62.8 (11) | 63.8 (8) | +9.9 | 7 | |
| Demon Emperor Lelouch | pseudo | 83.7 (1) | 63.6 (9) | +2.4 | 14 | |
| Gojo | legendary | 61.8 (14) | 63.0 (12) | +8.4 | 2 | **1.09** (only one above 1) |
| Kaido | legendary | 59.4 (22) | 60.1 (20) | +5.5 | **27** (was 1) | 0.95 |
| Poseidon | legendary | 68.0 (5) | 58.9 (25) | +4.3 | 1 (was 26) | 0.69 (was 1.21) |
| Darkness | **first-route** | 58.2 (28) | 58.7 (26) | **+20.3** | 1 | 0 |
| Mahito | mythical | 58.4 (27) | 58.4 (28) | +14.3 | 0 | |

**Weakest for tier**

| character | tier | 9 Dec | today | under tier |
|---|---|---|---|---|
| Blackbeard | legendary | 38.2 | 37.9 (240) | -16.7 |
| Pucci | legendary | 39.3 | 38.5 (232) | -16.1 |
| Arima | legendary | 42.1 | 42.1 (195) | -12.5 |
| Shinra, Bansho Man | pseudo | 51.0 | 51.3 (82) | -9.9 |
| Takemichi | mid | | 40.0 (216) | -9.4 |
| Megumin | post-mid | | 44.6 (166) | -9.3 |
| Toga | mythical | 36.3 | 36.0 (254) | -8.0 |
| Homura | legendary | 37.1 | 48.4 (121) | -6.2 (buff worked: +11) |

**What it shows**

- **Today's decisions did what they were meant to.** Lelouch is no longer on every top team (72 to 14 of 72; 63.6%, near the pseudo median). Poseidon's one-shots fell from 1.21 to 0.69 a battle and he is now at the legendary median. Pain and Aizen lost 5-6 points and their one-shots fell to 0.2-0.3. Homura rose 11 points.
- **Aizen and Pain are still the top two by picked rate** (+17 and +13 over the legendary median), but no longer dominate meta teams (12 and 20 of 72).
- **The meta now spreads across pseudos:** Jin-woo (48), Denji (40), Naruto (38). Meta counts swing a lot between runs, but these three repeat on both seed halves (Jin-woo 24 and 24 of 36, Denji 22 and 18, Naruto 20 and 18).
- **Kaido is now often on top teams (27 of 72), which matches r's play.** He was on 1 of 72 before today's changes, so the shift comes from the meta around him (Lelouch and Poseidon nerfed), not from his own data.
- **Gojo is the only character above 1 one-shot per battle** (1.09), just over the line, as r decided to leave him.
- **Darkness (first-route, 340 total) wins 58.7% when picked, rank 26.** She was the same on 9 Dec (58.2), so not new, but the earlier scans missed her. She does almost no damage (0.04 of a foe's Vitality a turn); her book build is a Masochist wall with Decoy (redirection, priority 2) and Shore Up, so her partners do the winning. The rules say first-routers can't be overpowered; worth a look.
- **Still weak:** Blackbeard, Pucci, Arima (legendary, 38-42%) and Shinra's last form. Toga is the weakest mythical.

### Juvia options for Water field (2026-11-15), nothing changed in data

Same setup, on data with the Thunder Noise fix: per option 8 fast chains (seeds 35-42, final round robin replayed by the fast AI), 2 plain batches and 4 search-checked chains (seeds 31-34), on the 4 averaged books with no re-fit. Juvia is id `cmvnn1tin`, the only Water field setter, so she is in every Water field team.

| option | Juvia picked (rank) | Water field, fast (8 seeds) | Water field, search (4 seeds) |
|---|---|---|---|
| baseline | 50.2% (97) | 37.4 | 25.0 [31, 26, 28, 15] |
| J1: Vitality 65 to 80, Energy 90 to 105, Speed 70 to 80 (430 to 470) | 52.8% (66) | 42.8 | 35.8 [38, 23, 44, 38] |
| J2: Rain Woman also halves physical damage to her (Water Body folded in) | 50.2% (97) | 38.4 | 42.2 [35, 57, 58, 19] |
| J3: J1 + J2 | 52.8% (66) | 43.8 | 39.2 [36, 41, 48, 32] |
| J4: J3 + Giyu stats (G1) + Rudeus's Cumulonimbus + fields 1.5x | 52.8% (63) | 39.2 | 34.8 [35, 43, 38, 23] |

All archetypes average about 38.5 in every row.

- **Juvia is the first lever that moves Water field.** All four options lift it 10-17 points under the search AI, to about the archetype average, where 1.5x fields, a second setter and a Giyu buff moved nothing. Each single result is near the 15-point noise line (4 seeds, sd up to 16), so the claim rests on four options agreeing, and it needs fresh seeds before it counts as proven.
- **Under the fast AI only the stat buff helps** (about +6, inside the noise); the ability change alone does nothing there.
- **J2 is targeted:** her books pick Gray-sama!, so it changes her only as the forced field setter and her own win rate stays 50.2%. J1 lifts her to rank 66, which would make her the best pre-mid character (pre-mid median rank 175).
- **J4's extras add nothing** over J3, in line with the earlier results for each of them.

## Build book refresh (2026-11-16)

The 4 books (engine/books/book-fit1..4.json, best-builds-avg.md) were re-fitted on current data (with the Thunder Noise fix). Each fit is against 3 new meta chains (200k, meta + archetype rounds, seeds 35-46) with `--per=2000`, and takes about 100 minutes on 4 cores. The average gain of the best build over a plain build per fit was +2.6, +2.3, +2.1 and +2.5.

- **Fits agree with each other as well as before:** fit-vs-fit correlation is 0.91-0.95 (old 0.93-0.95) and the median range over 4 fits is 2.8 points (old 2.7). All 4 fits pick the same ability for 87 of 257 characters (old 91), the same item for 6 (old 5) and the same moves for 18 (old 29).
- **Kept old entries for 3 characters.** The new fits gave Ainz Ooal Gown, Cosmic Boros and Adam Smasher builds that won fewer random games: 44.1 vs 54.0, 48.8 vs 55.7 and 47.4 vs 52.2 over 4 seeds. With their old entries back they score 53.0, 52.7 and 51.1, so the installed books keep them. The fit scores builds against meta teams, so it can pick a build that is worse in random teams. Check this after every refresh.
- **Win rates, old vs installed books** (picked win rate, 300k random-team draft battles × 4 seeds). The changes repeat across seed pairs (correlation 0.95 between seeds 1-2 and 3-4, against 0.37 points of seed noise), so they come from the books. The mean change is 1.3 points, and 21 characters moved more than 3. Tier medians stay in order and move under 1.5 points.

| character | old | new | why |
|---|---|---|---|
| Black Frieza | 42.4% (193) | 53.2% (62) | Ruthless + Nasty Plot (old book was the artifact the roster check flagged) |
| Unlimited Blade Works Shirou | 43.1% (181) | 49.8% (96) | Hero of Justice, Swift + Steel Beam |
| Sin Devil Trigger Vergil | 48.1% (120) | 54.0% (53) | Swords Dance |
| Hybrid Kaido | 53.6% (55) | 59.4% (22) | Thunder Bagua + Bulk Up |
| Soul King Yhwach | 50.1% (98) | 54.8% (39) | Psychic + Foul Play, Last Thread |
| Heian Sukuna | 51.9% (72) | 56.5% (35) | Reverse Cursed Technique, Swords Dance |
| Pain | 78.5% (2) | 72.9% (3) | same build; field got stronger |
| Sailor Moon | 65.1% (7) | 59.7% (21) | Crybaby |
| Kurumi | 48.8% (112) | 44.2% (169) | City of Devouring Time |
| Ultra Instinct Goku | 69.8% (5) | 65.9% (6) | same build |

Top 3 now: Demon Emperor Lelouch 84.4%, Hogyoku Aizen 77.1%, Pain 73.1% (best-builds-avg). Lelouch remains the outlier, and Kaido's sim-vs-r gap shrinks (59.4%, rank 22).

## Draft opener rule test (2026-12-09): no change

Question from the roster pass: the draft leads legendaries 77-95% of the time, and weak ones (Blackbeard, Pucci, Homura) win about 35% leading vs 46-48% not. Is the draft's lead choice hurting them?

- **The lead-vs-not gap is a counting effect.** On the refreshed books (300k, seed 1), every tier shows it: legendary 55.6 leading vs 57.5 not, post-mid 48.9 vs 53.0, mid 42.4 vs 49.8. So it doesn't show the lead choice is wrong.
- **A/B test** (scratch build only): side A's draft takes a penalty per legendary/mythical in its lead pair and side B drafts as now. Side A win rate, 300k × 2 seeds, refreshed books:

| side A lead rule | seed 1 | seed 2 |
|---|---|---|
| as now (control) | 49.4 | 49.5 |
| penalty 0.15 | 49.3 | 49.5 |
| penalty 0.4 | 49.7 | 49.6 |
| never lead a legendary (penalty 2) | 48.9 | 48.9 |
| bonus 0.3 for legendary leads | 49.4 | 49.2 |

- **Conclusion:** no lead rule beats the current one by more than noise (±0.2), and banning legendary leads costs 0.5. The draft AI is left as is. Weak legendaries (Blackbeard, Pucci, Homura, Arima) are weak for their own reasons, so they go to r's queue as buff candidates.

### Juvia options re-checked on the refreshed books (2026-12-09): no change

Same options as 2026-11-15, on fresh seeds and the refreshed books (75edf16): per option 4 search-checked chains (seeds 61-64, `--check=2000`), 4 more fast chains (65-68) and 2 plain batches. Data patched in a scratch copy only.

| option | Juvia picked (rank) | Water field, fast (8 seeds) | Water field, search (4 seeds) |
|---|---|---|---|
| baseline | 50.6% (89) | 34.4 (all 36.8) | 33.8 [26, 37, 46, 26] (all 38.7) |
| J1: Vit 65→80, Ene 90→105, Spe 70→80 | 54.3% (49) | 32.2 (all 34.7) | 27.5 [16, 46, 17, 31] (all 37.8) |
| J2: Rain Woman also halves physical damage | 50.6% (89) | 32.4 (all 36.8) | 23.5 [20, 17, 29, 28] (all 37.4) |
| J3: J1 + J2 | 54.3% (49) | 32.9 (all 35.1) | 28.8 [36, 41, 26, 12] (all 38.5) |

- **The 2026-11-15 result doesn't repeat.** On the new books the baseline Water field is 33.8 under search (was 25.0), within 5 points of the archetype average, and no Juvia option lifts it. Water field is not clearly weak any more, so Juvia stays as she is.
- J1 still lifts Juvia herself by about 4 points (rank 89 to 49), but that is a Juvia buff, not a Water field fix.

## One-shot KOs and Vitality x3 (2026-12-09)

r: "in game play i dont want the character hit in one shot and die in same level ... one-shot can happen but not that much." Measured with a scratch build of the Rust sim that counts KOs from full Vitality in one hit (one attack on a foe at full Vitality that faints it). Refreshed books, all at level 50, 300k competitive draft battles, seed 1:

| Vitality | first hit on a full-Vitality foe KOs it | one-shots as a share of KOs | turns per battle |
|---|---|---|---|
| x1 | 43.6% | 44.0% | 6.3 |
| x2 (old Play default) | 24.3% | 25.2% | 8.3 |
| x3 | 15.1% | 16.4% | 10.5 |

At x3, per tier, the chance a full-Vitality character dies to the first hit is: legendary 5.5%, mythical 10.1%, pseudo 15.0%, post-mid 14.8%, mid 17.3%, pre-mid 17.9%, first-route 24.8%, starter 19.1%.

- **Most one-shots per battle:** Poseidon 1.21, Shinfuku Gojo 1.08, Hogyoku Aizen 1.04, Hybrid Kaido 0.93, Pain 0.81, Saitama 0.72, Whitebeard 0.67.
- **Easiest to one-shot** (share of first hits that KO): Yamcha 50%, Konohamaru 41%, Deku 39%, Kita 38%, Hanataro 37%, Kid Goku 37%, Mikasa 34%.

**Decided by r (2026-12-09):** the game uses Vitality x3. It is now `COMPETITIVE.hpScale` in sim/rules.js and the default on the Play and Simulator pages, and a Vitality saved in Play before this resets once to x3. The balance runs already used x3, so no results change. Target: one-shots about 15% overall and no character above about 1 per battle. Poseidon and Gojo are the outliers to look at, and Aizen is covered by the Calm Mind decision.

## Lelouch: Zero Requiem L3 (decided by r, 2026-12-09)

r chose option L3 from the roster scan (re-fit numbers: Demon Emperor Lelouch 84.6% to 64.0%, Zero 69.0% to 43.4%, meta teams 47 to 15 of 48). Zero Requiem now belongs to Demon Emperor Lelouch only, as a form-level ability (`stages[2].abilities`): "When he is knocked out, the ally beside him gets +1 to all stats." Lelouch and Zero keep Geass and Weak Body. The new op `requiemAlly` is in sim/compile.js, sim/battle.js and engine/src/battle.rs, with a mechanics check. Parity is identical. The 3 Lelouch entries were taken out of the 4 books until their re-fit is installed (the old entries name an ability Lelouch and Zero no longer have).

### Lelouch L3 re-fit installed (2026-12-09)

The 3 Lelouch forms were re-fitted on the L3 data (2 fits, `--only=lelouch,lelouch/2,lelouch/3`, 3 new meta chains each, seeds 71-76, `--per=2000`; fit A in books 1-2, fit B in books 3-4). Both fits give Demon Emperor Zero Requiem, Flash Cannon, Dark Pulse, Hex and Encore (Focus Seal / Type Emblem Dark). Plain 300k, seeds 1-2:

| | before | after L3 |
|---|---|---|
| Demon Emperor Lelouch | 83.8% (1) | 63.4% (10) |
| Zero | 68.8% (4) | 44.8% (164) |
| Lelouch | 44.9% (162) | 40.0% (218) |

This matches the roster scan's 64.0 / 43.4. No other character moved more than 2 points. Top now: Aizen 78.0, Pain 73.2, Poseidon 67.7, UI Goku 67.0. best-builds-avg.md was regenerated.

### Calm Mind: "Energy only" tested (2026-12-09), not adopted

r asked whether Calm Mind itself can be nerfed. CM1, Calm Mind raising Energy only (no Will), plain 300k on 2 seeds with no re-fit: Aizen 77.8 to 75.0 (one-shots per battle 1.05 to 0.86), **Pain 73.7 to 73.5**, Ten-Tails Obito 49.7 to 46.2, the other 19 learners within ±1.3. Pain gains nothing from Will (Preta Path already turns Energy hits into healing), so the move nerf misses him and hurts Obito. Lean stays: Pain and Aizen lose Calm Mind (about 65-70%), and the other 20 learners keep it.

## Pain and Aizen options, and setup moves at +1 (2026-12-09)

Data from 4ab1bc3 (Lelouch L3) in scratch copies. The scratch Rust sim adds a once-per-battle move flag, a "foe facing him is Confused" entry and the one-shot counter. Pain and Aizen were re-fitted for every option (2 fits, `--only=pain,aizen`, chains 81-86, `--per=2000`), then plain 300k on 4 seeds. In the control, Pain's ability is unchanged, yet he reads 79.6-82.2 across runs, so re-fit noise is about ±2-3.

| option | Pain picked | Aizen picked | one-shots per battle (Pain / Aizen) |
|---|---|---|---|
| control re-fit | 80.4 | 77.9 | 0.89 / 1.08 |
| A: both lose Calm Mind | 70.8 | 75.0 | 0.10 / 0.33 |
| A + H (Kyoka Suigetsu confuses only the foe facing him) | 74.2 | 70.4 | 0.15 / 0.36 |
| G: Preta Path is immunity without healing | 79.6 | (79.5) | 0.89 / - |
| E: Aizen's Calm Mind once per battle | (82.2) | 77.4 | - / 0.23 |
| H alone | (82.1) | 77.6 | - / 1.08 |
| G + E | 81.5 | 78.6 | 0.75 / 0.51 |

- Only losing Calm Mind lowers their win rates. G and H alone do nothing. E cuts Aizen's one-shots to a fifth but not his win rate.
- With A + H, both land at about 70-74% with low one-shot counts.

### Swords Dance and Nasty Plot at +1 for every learner (r's idea, 2026-12-09)

Both moves give +1 (1.5x) instead of +2 (2x). The 51 forms whose books use either were re-fitted (2 fits, chains 81-86, `--per=2000`) and compared with the control above, 4 seeds. Overall first-hit KO share went from 14.8% to 13.1%.

| | before | after | one-shots per battle |
|---|---|---|---|
| Poseidon | 67.8 | 59.9 | 1.21 → 0.69 |
| Shinfuku Gojo | 62.4 | 49.2 | 1.09 → 0.46 |
| Black Frieza | 53.3 | 43.2 | 0.59 → 0.07 |
| Ainz Ooal Gown | 53.1 | 41.8 | 0.54 → 0.03 |
| other 47 learners | | mean -0.6, median 0.0, all within ±4.3 | |

- It fixes Poseidon and Gojo's one-shots, but it also drops Black Frieza and Ainz, who were at the legendary median (54), 10-11 points below it. Tier medians stay within 0.7.
- Not adopted unless r chooses it. A per-character change (Poseidon only) avoids the side effects.

### Timed setup boosts: 2 turns vs 3 turns (2026-12-12)

r's idea: a setup move's boost lasts only N turns after use (used on turn 2 with 2 turns, it works on turns 3-4 and is gone at the start of turn 5). Tested in the scratch Rust sim only (`boostTurns`); the real sims don't have it. Control is the setup +1 table's control, 4 seeds of 300k after re-fit (2 fits, chains 81-86, `--per=2000`).

Three characters only (Pain, Aizen, Poseidon; Calm Mind / Swords Dance timed):

| | control | 2 turns | 3 turns |
|---|---|---|---|
| Pain | 80.4 (0.89) | 71.2 (0.10) | 67.6 (0.23) |
| Hogyoku Aizen | 77.9 (1.08) | 72.8 (0.24) | 71.4 (0.30) |
| Poseidon | 67.8 (1.21) | 53.1 (0.47) | 56.2 (0.88) |

At 2 turns no fit kept the setup move. At 3 turns Poseidon kept Swords Dance in both fits, Pain kept Calm Mind in 1 of 2, Aizen in none.

Global: all 8 attack setup moves (Swords Dance, Nasty Plot, Calm Mind, Bulk Up, Work Up, Shift Gear, Autotomize, Quiver Dance) timed, 108 learners re-fitted:

| | control | 2 turns | 3 turns |
|---|---|---|---|
| first hit on a full-HP foe KOs it | 14.8% | 10.3% | 11.3% |
| re-fitted forms still using a setup move (both fits / one / none) | | 25 / 27 / 56 | 30 / 40 / 38 |
| mean change of the 108 | | -0.9 | -0.5 |
| Pain | 80.4 | 75.1 | 77.3 |
| Hogyoku Aizen | 77.9 | 73.7 | 72.8 |
| Poseidon | 67.8 | 55.8 | 51.9 |
| Shinfuku Gojo | 62.4 | 45.3 | 53.8 (0.91 one-shots) |
| Ainz Ooal Gown | 53.1 | 37.2 | 39.6 |
| Black Frieza | 53.3 | 43.1 | 44.2 |
| Adam Smasher | 51.1 | 38.7 | 36.2 |
| Zebra | 58.0 | 65.9 | 66.5 |
| tier medians (legendary / mythical / pseudo / post-mid / mid / pre-mid) | 54.6 / 43.0 / 47.4 / 51.6 / 47.8 / 43.5 | 54.0 / 42.5 / 46.7 / 52.3 / 47.9 / 42.8 | 53.5 / 42.3 / 46.6 / 51.5 / 48.1 / 43.5 |

- Both cut one-shots. At 2 turns nobody is above 0.8 one-shots per battle; at 3 turns only Gojo (0.91).
- 2 turns makes half the learners drop their setup move. 3 turns keeps the moves in use (only 38 of 108 drop it).
- Both hit the same mid legendaries as setup +1 (Ainz, Black Frieza, Adam Smasher lose 10-15). Zebra gains about 8 because setup users fall.
- Not adopted; waiting for r.

**Adopted (r, 2026-12-12): 3-turn Calm Mind for Pain and Hogyoku Aizen only.** New move `calm-mind-t3` (same name and effect, plus "The boost wears off after 3 turns"), in the real JS and Rust sims. Their books use the T33 re-fit (fit A in books 1-2, fit B in books 3-4). Expected from the test above: Pain 67.6%, Aizen 71.4%, one-shots per battle 0.23 / 0.30. Checks: mechanics all passed, parity identical (200 and 1500 battles). The global timed boost is not adopted.

### Poseidon: Swords Dance at 1.75x (r, 2026-12-12)

A half-step Swords Dance for Poseidon only: one use gives 1.75x Power (two give 2.5x). Scratch Rust sim only (`halfStep`); the AI scores it as +1. Data from a1839c0 (Pain and Aizen on the 3-turn Calm Mind). Poseidon re-fitted in both rows (2 fits, chains 91-96, `--per=2000`), then 4 seeds of 300k.

| Poseidon | picked | one-shots per battle |
|---|---|---|
| control (Swords Dance +2, re-fit on today's data) | 69.3 | 1.28 |
| 1.75x, free re-fit | 54.2 | 0.49 |
| 1.75x, kept in his control builds | 64.0 | 0.97 |
| earlier: +1 for him only (roster session) | 54.5 | 0.61 |
| earlier: 3-turn boost (T33) | 56.2 | 0.88 |

- With 1.75x, both re-fits dropped Swords Dance, so the free re-fit row is really Poseidon without it. Kept in his builds, he lands at 64% and still about 1 one-shot per battle.
- Not adopted; waiting for r.

**Adopted (r, 2026-12-12): Poseidon's Swords Dance (Silent Rage) gives +1 Power, for him only** (`swords-dance-p1`). Re-fit on today's data (chains 91-96, fits 131/132), 4 seeds of 300k: **59.0%** (57.6-59.6), **0.69** one-shots per battle (control 69.3, 1.28). Both fits keep the move. Overall first hit on a full-HP foe KOs it: 13.9%.

**Decided (r, 2026-12-12): no change for Shinfuku Gojo.** About 62% picked; his one-shots (about 1.1 per battle) are accepted.

**Decided (r, 2026-12-12): no change for Ultra Instinct Goku and Shadow Monarch Jin-woo** (about 66% and 65% picked, under the 70% ceiling).

### Homura buff options (2026-12-12)

Homura (legendary) was 37.4% picked against a legendary median of 54.9. Her Power is 130, but her strong moves deal Energy damage. Four canon options, scratch data only. Homura re-fitted for each (2 fits, P1 chains 91-96, `--per=2000`), then 4 seeds of 300k. No TM moves.

| option | picked | one-shots per battle |
|---|---|---|
| control re-fit | 36.1 | 0.07 |
| A: Time Stop Shield also "Her quick (priority) moves do 1.5x" | **46.2** | 0.35 |
| B: Time Stop Barrage 3 → 8 uses | 40.6 | 0.15 |
| C: Rocket Launcher and Missile Truck physical (80 / 120) | 38.2 | 0.11 |
| D: Devil Homura +2 instead of +1 | 35.2 | 0.05 |

- Only A moves her much (+10). Fits kept Energy moves (Flash Cannon, Future Sight) even in C, so the Energy/Power mismatch is not her main problem.
- Not adopted; waiting for r.

Homura combinations (same method):

| option | picked | one-shots per battle | Time Stop Barrage uses per battle |
|---|---|---|---|
| control | 36.1 | 0.07 | 1.69 |
| A | 46.2 | 0.35 | 2.17 |
| A + Time Stop Barrage 4 uses | 48.4 | 0.35 | 2.58 |
| A + Time Stop Barrage 8 uses | 48.6 | 0.32 | 3.41 |

- 4 and 8 uses give the same win rate: she rarely lives long enough to use more than 3. Her short life (2.8 turns, KO'd in 90% of battles) is the limit.

**Adopted (r, 2026-12-12): Homura A + 4 uses.** Time Stop Shield: "Her first move each time she enters battle goes first. Her quick (priority) moves do 1.5x." Time Stop Barrage: 3 → 4 uses. Books use the HAB4 re-fit (fit A in books 1-2, fit B in books 3-4): 48.4% picked, 0.35 one-shots per battle.

### Real-game check after the 2026-12-12 changes

Real engine on the committed data and books (87f8e82), plain 300k on 4 seeds. Picked win rate, compared with the start of the day (control) and with the run before Homura's change (P1):

| | start of day | before Homura | now (real game) |
|---|---|---|---|
| Pain | 80.4 | 67.7 | 67.3 |
| Hogyoku Aizen | 77.9 | 71.4 | 71.2 |
| Poseidon | 67.8 | 59.0 | 58.9 |
| Homura | 36.4 | 37.4 | 48.4 (seeds 49.2 / 48.7 / 48.3 / 47.2) |
| Shinfuku Gojo | 62.4 | 63.1 | 63.0 |

- Matches the test results. Nobody else moved more than 3 points against the run before Homura's change. Tier medians moved at most 0.5.
- Top 5 now: Aizen 71.2, Pain 67.3, Ultra Instinct Goku 67.1, Jin-woo 66.9, Chainsaw Man 66.7.

## TM/HM proposal tests (2026-11-15), nothing changed in data

Full write-up, the move list and who can learn what: [TM-HM.md](TM-HM.md) (proposal; r decides). The lists are in `docs/tm-hm-proposal.json`, checked by `node sim/tm-check.mjs` (no pair may be a move the character already has in any form, or a near-copy of one).

Rust sim, comp, bring 8, Vitality x3, every form, the 4 averaged books (the old ones, before the 2026-11-15 refresh). Baseline: plain 300k batches on seeds 1-2 and six 200k meta chains with archetype rounds (seeds 51-56). All moves were added to a scratch copy of the data.

**Screen (the main evidence).** For each character-move pair, the book build against the same build with one move swapped for the new one (4 variants), on the same 1,000 battles each, the character joining the meta teams of 3 chains; reported as best variant minus unchanged build, in team win-rate points. 722 pairs, twice (seed 1 on chains 51-53, seed 2 on chains 54-56). The two runs agree at 0.81. The scale is small (one character in a team of 8): +1 on both runs is real but small, +2 is clear. A scratch-only engine mode, not in the repo.

- **Protect for everyone:** mean -0.1 over 189 forms. Only 8 gain +1 on both runs and 7 are legendaries (Ainz +2.9, Saitama +2.4, Whitebeard +2.4, Kaido +1.7, Vergil +1.6, Muzan +1.5, Yhwach +1.4). By tier: legendary +0.9, everyone else -0.3 to +0.4.
- **The 16 hand-made Pattern lists:** mean -0.4 over 149 forms. Gains on both runs: Shinji (Shadow Ball +2.2, Iron Head +2.1, Rest +1.5), Giyu (Flip Turn +1.9), Frieza (Taunt +1.7), Mob form 2 (Psychic +1.3), Nanami (Rest +1.3). No strong character gains.
- **Moves tested to show why they stay off:** Recover lifted all 9 testers (mean +1.7; Whitebeard +3.9, Madara +2.5, Kaido +2.1). Rest for everyone without a heal: mean +0.5, Whitebeard +3.2. Calm Mind: Frieza +1.4, Tatsumaki +1.1. Extreme Speed: Saitama +2.2. Earthquake: Saitama +2.1. Tailwind: All Might +1.7, the other six negative. Fake Out: at most +1.0. Follow Me and Helping Hand for everyone: negative (the fast AI plays them poorly, so this clears nothing).

**Re-fit against a control.** 49 characters re-fitted with the 17 Patterns available (2 fits, `--per=2000`, 3 chains each, book movesets and their one-swap variants added to the candidates) against a control re-fit of the same characters on unchanged data, then plain 300k batches on seeds 1-2.

- **Noise finding:** with 2 fits, a re-fitted character moves up to about 4 points with no change in its build (Vergil +4.2, Dio -4.3), and legendaries move 5-13 (the control alone took Ainz from 53.7 to 44.6 and Poseidon from 64.3 to 71.7). The two seeds agree almost exactly, but only because both replay the same two fits. Untouched characters moved 0.55 (rms). So a 2-fit re-fit can only confirm large effects; use 4 fits, or the paired screen above, for small ones.
- Large enough to read: Shirou form 2 +6.4 (47.6 to 54.0, Swords Dance in both fits), Arima +10.9 (40.3 to 51.2, Swords Dance in both fits). Protect was taken by both fits of Ainz (+13.0, or +3.9 against the 4-book baseline), Yhwach (+6.9), Boros (+5.7), Whitebeard (+2.3). Giyu +2.4 (Flip Turn), Nanami +2.9. Shinji -0.9: not confirmed.
- The same method on 8 characters given Recover, Calm Mind, Fake Out, Tailwind, Extreme Speed, Earthquake or Hyperspace Fury: 15 of 16 fits took the new move. Tatsumaki +4.4 and Frieza +5.7 (Calm Mind), Kaido +4.2 (Recover), All Might +1.6; Whitebeard -4.3 and Saitama -5.9 are inside the legendary noise.

**Not done:** universal Protect with every book re-fitted and meta chains under the search AI; any search-AI check (the fast AI under-rates pivots such as Flip Turn: a switch-out is worth +4, or +18 under threat); a re-check on the refreshed books.

### Re-check on the refreshed books (2026-11-16)

Same paired screen on the 4 refreshed books (commit 75edf16 on `claude/brave-hopper-8k4ufi`): plain 300k batches on seeds 1-2, six new chains (seeds 61-66), 193 pairs (every non-Protect pair; Protect on legendaries, mythicals and Juvia), two runs.

- The two runs agree at 0.78; old books against new agree at 0.86 over the same pairs.
- Still +1 or more on both runs, all weak for their tier: Nanami +2.5 (Rest), Arima +1.7 (Swords Dance), Vegeta form 3 +1.7 (Taunt), Shinji +1.6 (Iron Head) and +1.4 (Shadow Ball), Soma +1.6 and Natsu +1.1 (Will-O-Wisp), Hisoka +1.2 (Taunt). No longer repeating: Giyu's Flip Turn (+1.2 / +0.5), Frieza's Taunt, Shirou's Swords Dance.
- Protect on legendaries and mythicals: mean +0.2 over 44; Ainz +1.9 and Kaido +1.6 repeat, Whitebeard and Saitama do not. Juvia gains nothing.
- The ranking moved (Frieza 42.6 to 53.2, Kaido 53.6 to 59.5, Mob form 2 49.6 to 52.4, Rimuru form 2 51.5 to 53.7), so Mob came off three lists and Rimuru off Ice Beam, and Psychic, left with one learner, is no longer a Pattern: 16 Patterns, 109 pairs plus Protect. The re-fit, demo and archetype results above were not re-run on the new books.

### Protect options and the Trick Room Pattern (2026-12-09)

Refreshed books. The 151 forms that can gain Protect re-fitted with it available, against a control re-fit (fast: `--per=1000`, 1 pass, 2 fits on chains 61-63 / 64-66); plain 200k on seeds 1-2. Tier means: no option moves any tier by more than 0.5. Top 25 of the control: A (everyone) -1.3, B (no legendaries or mythicals) +0.1, C (4 canon guards) 0.0. The fits took Protect on 8-9 of 27 legendary and 5 of 15 mythical forms, 0-3 per other tier. Per-character changes in A (Vergil +12, Poseidon -17) are fit noise: no re-fitted build matched its control, and the non-legendaries who took Protect lost 1-4 points on fresh battles. Trick Room Pattern (5 learners re-fitted at per=2000): Trick Room archetype 28.3 without, 26.2 with (fast AI, 6 chains); search AI, 4 chains: 26.5 without, 24.6 with. **r chose B (2026-12-09).** Details in TM-HM-details.md 9.9.

### Pattern lists on their strongest learners (2026-12-09)

28 forms (the 3-5 strongest learners of Swords Dance, Substitute, Rest, Close Combat and Trick Room, plus the paired screen's gainers) re-fitted at `--per=2000`, 2 passes, 2 fits, with the Patterns available, against two independent control fits; refreshed books, plain 300k on seeds 1-2. The controls differ by 0.8 for the median form (max 4.3). Outside both controls: Arima +7.3 (Swords Dance; 43-45 to 52.5), Nanami +3.7 (Rest; to 50.8, just over the mid top quarter), Hisoka +2.6 (Taunt), Aqua +2.4 (since removed), Shinji +2.1; Adam Smasher +2.0 without taking any Pattern, so +2 is noise level. The strongest learners (Guts, Sanemi, Inuyasha, Yuta, Sanji, Yoruichi, David, Jiraiya, Minato, Makima) all stayed inside the controls; Demon Lord Rimuru +1.4 (Substitute). Takemichi -1.2 and Yhwach -2.4 with Trick Room, Giyu -2.4 with Flip Turn (fast AI; pivots are under-rated).

## AI difficulty levels, playing fair (2026-12-26)

Easy, Normal and Hard for trainers (`LEVELS` in sim/ai.js; what each does is in BALANCE.md section 6). Every level sees foe builds only as guessed until they show. `bench.mjs levels 600` on seeds 1-4, competitive doubles mirror matches at Vitality x3, on main's data. Average over the 4 seeds, won / lost %, 2,400 battles a cell (about ±2):

| level | random | greedy ("always hit hardest") | full AI that sees every build | Easy | Normal |
|---|---|---|---|---|---|
| Easy | 86.7 / 11.0 | 42.8 / 53.6 | 24.4 / 70.8 | | |
| Normal | 92.4 / 6.5 | 55.4 / 41.4 | 33.5 / 60.5 | 60.2 / 34.7 | |
| Hard | 94.7 / 4.9 | 61.9 / 34.9 | 41.6 / 53.2 | 67.5 / 27.8 | 55.7 / 39.3 |

- The order Easy < Normal < Hard holds on every seed against every opponent.
- Hard with full information plays move for move like the AI before this change (checked in mechanics.mjs), and JS / Rust parity is still identical, so no balance result moves.
- These are bots, not people. Whether Easy is easy enough for a new player needs r's own play.

### Looking 2 turns ahead: Expert (2026-12-26)

r asked for an AI that predicts 2 turns ahead without seeing the player's moves or items. Each good pair of options is played out for a few turns with the same luck for every pair, and judged by characters standing and Vitality left (sim/mcts.js, `turns`). Against Hard, both sides guessing builds, competitive doubles mirror matches at Vitality x3, win / loss %:

| looks ahead | tries a turn | seeds | battles | won / lost | ms a turn |
|---|---|---|---|---|---|
| 1 turn | 48 | 1 | 52 | 50 / 46 | 85 |
| 2 turns | 48 | 11, 12 | 396 | 57.6 / 40.4 | 100 |
| 3 turns | 48 | 11, 12 | 282 | 58.2 / 37.9 | 130 |
| **2 turns (used)** | **160** | 11-14 | 130 | **63.8 / 34.6** | 250 |

- 2 turns beats Hard on every seed. 3 turns is no better than 2 (margins about ±5-6).
- 160 tries looks better than 48, but the margin at 130 battles is ±8, so that gain is likely, not proven.
- Not used in balance runs. The mechanics check compares the AI's first turn with two different real builds on the player's side: it never changes when builds are hidden, and does when they are shown.

### What knowing the foe's build is worth (2026-12-26)

Hard that knows part of the foe's build against Hard that guesses all of it, competitive doubles mirror matches at Vitality x3, seeds 21-23:

| knows | battles | won / lost % | net |
|---|---|---|---|
| nothing (guesses all) | 5,834 | 47.4 / 47.4 | 0 |
| item | 8,906 | 48.5 / 46.6 | +1.8 |
| item, ability, stats | 9,338 | 50.3 / 45.1 | +5.2 |
| everything, moves too | 9,644 | 53.3 / 41.9 | +11.4 |

**Decided by r (2026-12-26):** Easy, Normal and Hard keep predicting everything; Expert knows the player's item, ability and stats, and still predicts the moves. Expert's own gain from it isn't measured well (24 of 28 won knowing them, 13 of 20 guessing: too few).

### The four levels against the older AIs (2026-12-26)

Competitive doubles mirror matches at Vitality x3, won / lost %. The levels know what they do on the Play page (Expert: item, ability and stats; the others guess); the older AIs see every build, as they always did. Easy to Hard: seeds 31-34, 1,682 battles a cell (±2.4). Expert: seeds 41-44, 102 battles a cell (±8-9).

| level | v1 (29 Oct) | v2 (29 Oct, tuned) | v3 (31 Oct) | full AI before the levels |
|---|---|---|---|---|
| Easy | 35.3 / 60.0 | 26.9 / 67.5 | 29.4 / 65.5 | 24.4 / 71.0 |
| Normal | 45.4 / 49.1 | 39.2 / 55.1 | 40.7 / 53.5 | 35.6 / 58.1 |
| Hard | 52.1 / 42.4 | 49.0 / 46.3 | 48.3 / 46.3 | 40.2 / 54.3 |
| Expert | 80.4 / 12.7 | 64.7 / 27.5 | 67.6 / 23.5 | 72.5 / 15.7 |

Expert beats every older AI without seeing the moves. Hard is about level with v2 and v3 and loses to the full AI, because it guesses builds the others see.

**Decided by r (2026-12-26):** Easy is removed and the levels start at Medium (the "Normal" in the tables above, renamed, same play): Medium, Hard, Expert.

### Hard looks 1 turn ahead (2026-12-26)

r asked for Hard to predict one turn. It now plays its best options out over the current turn, as Expert does over two. Competitive doubles mirror matches at Vitality x3, builds as the Play page gives them:

| test | seeds | battles | won / lost % |
|---|---|---|---|
| 1 turn, 48 tries, vs the old Hard (used) | 51, 52 | 288 | 52.1 / 44.4 |
| 1 turn, 160 tries, vs the old Hard | 51, 52 | 118 | 53.4 / 40.7 |
| new Hard vs Medium | 61-63 | 120 | 58.3 / 40.8 |
| new Hard vs greedy | 61-63 | 120 | 61.7 / 35.8 |
| new Hard vs the full AI seeing every build | 61-63 | 120 | 47.5 / 50.8 |
| Expert vs the new Hard | 71-74 | 102 | 60.8 / 35.3 |

- A small gain over the old Hard: within the margin (about ±6 at 288 battles), though ahead on both seeds. Medium < Hard < Expert still holds on every seed.
- The "Hard" rows in the tables above are the old Hard.

## Move Threads in the simulator (2026-12-12)

r asked to test characters with their Move Threads. `prepare(characters, moves, { threads: true })` now adds each form's Move Thread moves (its `threads` list in data/characters.json, Protect on every character except legendaries and mythicals) to its move pool, learnable from level 1. On by default in `sim/cli.mjs`, the Simulator page, Battle vs AI and `sim/export.mjs` (the Rust sim); `--no-threads` turns them off in the CLI, the export and `engine/tests/parity.mjs`. The game's own learnsets (Roblox export) and the rule tests are unchanged.

- Checks: mechanics all passed; parity identical with and without Move Threads; the Roblox export is byte-identical.
- They get used: in a 30k smart-moveset batch (comp, draft, Vitality x3, every form, no books, seed 1) Yuta carried Shadow Ball in 943 games, Arima Swords Dance in 578 (used 724 times), Shinji Iron Head in 958, Takemichi Trick Room in 420; Protect was used 94k times.
- **Every baseline before this date is without Move Threads.** Batches with build books only use a Move Thread move once the books are re-fitted (`--optimize`), so re-fit before comparing.

### Blackbeard buff options (2026-12-12)

Blackbeard (legendary) was 38% picked. Same method as Homura (re-fit 2 fits on P1 chains 91-96, 4 seeds of 300k, no Move Threads).

| option | picked | turns on the field | KO'd per battle |
|---|---|---|---|
| control re-fit | 38.4 | 3.0 | 0.89 |
| A: Darkness heals 1/2 (still takes 1.25x) | 37.5 | 3.4 | 0.86 |
| B: Darkness without the 1.25x damage taken | 39.3 | 3.0 | 0.88 |
| C: Gura Gura Earth moves also 1.3x | 35.8 | 2.5 | 0.87 |
| D: Black Hole 3 → 5 uses | 38.6 | 3.5 | 0.87 |

- None helps. The fits mostly keep Yami Yami, so ability buffs to Darkness or Gura Gura barely get used. His limit is staying alive (Guard 85, Will 85, Speed 85).
- Not adopted.

### Roster baseline with Move Threads (2026-12-26)

All decided changes in (Vitality x3, Lelouch L3, Pain, Aizen, Poseidon, Homura, Zebra) plus Move Threads. The 173 forms that can learn a Move Thread were re-fitted (2 fits, chains 161-163 / 164-166, `--per=2000`), then plain 300k on 4 seeds. No control re-fit was run, so a change under about 5 points can be re-fit noise. Homura, Yhwach and Light Yagami lost 4-9 points with their new builds and keep their old entries (plan step 1). Every form's picked win rate: `docs/picked-winrates-2026-12-26.json`.

| | old books | final |
|---|---|---|
| Arima | 42.1 | 51.0 (Swords Dance in both fits, 0.70 one-shots) |
| Black Frieza | 54.0 | 62.4 (no Move Thread used: Nasty Plot now in both fits, 0.91 one-shots) |
| Six Paths Sage Naruto | 61.2 | 66.9 (no Move Thread used) |
| Kurama Mode Naruto | 47.3 | 52.8 (no Move Thread used) |
| Homura | 48.4 | 48.3 |
| Hogyoku Aizen / Pain / Poseidon | 71.2 / 67.3 / 58.9 | 72.2 / 68.9 / 57.4 |

- Nobody else moved 5 or more. First hit on a full-HP foe KOs it: 13.4%. 10.6 turns per battle.
- Move Threads are used in 53 (fit A) and 39 (fit B) of the 173 fits' moves; Close Combat 11, Protect 7-8, Will-O-Wisp 4-6.
- Arima is the only big move that comes from a Move Thread. Frieza's and Naruto's come from better-fitted builds of their own moves.
- Weakest legendaries: Pucci 36.9, Blackbeard 37.4, Muzan 47.5, Homura 48.3.
- Tier medians: legendary 54.3, mythical 43.0, pseudo 46.7, post-mid 52.4, mid 47.6, pre-mid 43.2, starter 43.4, first-route 38.1.
- `engine/books/best-builds-avg.md` is not regenerated yet.

### Blackbeard S2 and Pucci's attacking signature (r, 2026-12-26)

In the game: Blackbeard Vitality 120 → 140, Guard 90 → 100, Will 85 → 95 (total 680). Pucci's Made in Heaven is Physical 120, 5 uses, Speed +1, ends all fields, can't be used twice in a row (was a status move, Speed +3, 2 uses). Both re-fitted (2 fits, chains 161-166, `--per=2000`), 4 seeds of 300k.

| | before | control re-fit, no change (1 seed) | now | turns alive | damage per battle | signature uses |
|---|---|---|---|---|---|---|
| Blackbeard | 37.4 | 37.0 | 39.8 | 3.05 → 4.18 | 0.82 → 0.91 | 0.87 |
| Pucci | 36.9 | 41.0 | 44.2 | 3.63 → 3.92 | 0.99 → 1.36 | 0.33 → 1.75 |

- A re-fit alone gave Pucci about 4 of his 7 points, so the new signature itself is worth roughly 3.
- Blackbeard lives a turn longer but still deals little damage: bulk alone is not his fix.
- Nobody else moved 2 or more. Legendary median 54.5. Books use the new fits.

**Tested, not adopted (r, 2026-12-26): Black Hole as a Physical move.** Uses Blackbeard's Power 140 instead of Energy 120 (it also becomes a contact move). Re-fitted (2 fits), 4 seeds of 300k: 39.8 → 44.2 picked, Black Hole used 0.87 → 1.77 times per battle, nobody else moved more than 1.1. r keeps Blackbeard (39.8) and Pucci (44.2) as they are.

### Darkness: Decoy (r, 2026-12-26)

Darkness (first-route) won 57.3% picked, against 38.3 for her tier's middle and 54.5 for legendaries: Decoy forces every foe's move onto her and raised Guard and Will by 1 each time, on top of Masochist and Shore Up. Re-fitted for each option (2 fits, chains 161-166, `--per=2000`), 300k on 2 seeds (4 for the adopted one).

| Decoy | picked | turns alive |
|---|---|---|
| before: +1 Guard and Will, 5 uses | 57.3 | 7.9 |
| no boost, 5 uses | 50.2 | 4.5 |
| +1 Guard and Will, 3 uses | 54.2 | 8.1 |
| no boost, 3 uses | 48.1 | 5.0 |
| **adopted by r: +1 Guard, 5 uses** | **52.6** | 5.2 |

Books use her new fit. Nobody else moved more than 2.

**Decoy can't be used twice in a row (r, 2026-12-26, in the game).** On top of +1 Guard and 5 uses. Re-fitted the same way, 4 seeds of 300k: 52.6 → **49.7** picked, Decoy used 2.0 times per battle, 5.8 turns alive.

**Darkness Vitality 80 → 70 (r, 2026-12-26, in the game).** Stat total 340 → 330. Re-fitted the same way, 4 seeds of 300k: 49.7 → **48.2** picked, 4.9 turns alive. 57.6 before all her changes.

### Ten picks at once, in doubles and solo (r's list, 2026-12-26; test copy only, not in the game)

All ten changes together, re-fitted (2 fits, chains 161-166, `--per=2000`), doubles 4 seeds of 300k. Solo = the same format (bring 8, pick 6, one legendary or mythical, x3) with one on the field, 2 seeds of 150k, with the doubles builds, so solo is a guide only. "Before" uses the current books, "after" the new fits, so part of any rise is the re-fit (±2-4).

| | change | doubles | solo |
|---|---|---|---|
| Toga | Power 120 → 100, Blood Syringe unchanged | 35.2 → 36.4 | 40.1 → 40.0 |
| Takemichi | Time Leap 1 → 3 uses, Vitality 80 → 100 | 39.6 → 37.9 | 40.5 → 42.4 |
| Muzan | Black Blood Whips 2 → 3 uses | 46.5 → 50.8 | 53.8 → 55.3 |
| Megumin | Vitality 70 → 85 | 46.4 → 47.1 | 42.3 → 43.7 |
| Shinra | kicks 1.3x → 1.5x | 53.0 → 52.8 | 49.3 → 51.1 |
| Aizen | Kurohitsugi 140 → 120 | 72.0 → 71.7 | 62.4 → 65.7 |
| Pain | Shinra Tensei 140 → 120, Preta Path heals 1/8 | 69.0 → 70.6 | 55.2 → 64.1 |
| Whitebeard | Pops +1, Power 150 → 140 | 65.4 → 60.4 | 47.8 → 47.1 |
| Mahito | Idle Transfiguration 110 → 95 | 56.5 → 60.2 | 58.2 → 60.8 |
| All Might | Swords Dance +1 | 63.5 → 63.5 | 53.3 → 54.2 |

- Only Whitebeard and Muzan clearly moved the right way. Pain, Aizen, Mahito and All Might re-fit around their nerfs (Pain and All Might drop the setup move). Nobody outside the list moved more than 1.0 in doubles.
- Earlier changes, before → now (doubles / solo; 2 seeds of 150k for "before", same books): Pain 71.9 → 69.0 / 58.2 → 55.2, Aizen 71.1 → 72.0 / 62.4 → 62.4, Poseidon 66.5 → 57.6 / 56.5 → 49.3, Homura 38.0 → 47.6 / 40.6 → 50.7, Demon Emperor Lelouch 82.9 → 63.5 / 74.7 → 52.9, Pucci 39.6 → 44.4 / 40.6 → 45.7, Blackbeard 37.3 → 40.1 / 41.7 → 44.6, Darkness 56.6 → 48.2 / 48.0 → 45.6.
- Toga's Blood Syringe at 120 power alone (Power 120): 38.9, against 37.6 for a re-fit with no change (2 seeds). Not adopted.

### Second set of picks, doubles and solo (r's list, 2026-12-26; test copy only, not in the game)

Same method as the ten picks above (new fits, doubles 4 x 300k, solo 2 x 150k with the doubles builds). The dropped picks from that list are not in this one.

| | change | doubles | solo |
|---|---|---|---|
| Aizen | Vitality 110 → 100, Will 130 → 115 | 72.0 → 65.2 | 62.4 → 56.3 |
| Whitebeard | Pops +1, Power 150 → 140 | 65.4 → 59.3 | 47.8 → 46.5 |
| Pain | Preta Path: half damage from Energy, no heal (was immune, heals 1/4) | 69.0 → 72.3 | 55.2 → 59.5 |
| Mahito | Power 120 → 105 | 56.5 → 57.6 | 58.2 → 61.4 |
| All Might | Power 140 → 125 | 63.5 → 62.1 | 53.3 → 52.9 |
| Muzan | Black Blood Whips 2 → 3 uses | 46.5 → 47.9 | 53.8 → 51.6 |
| Megumin | Speed 75 → 90 | 46.4 → 47.5 | 42.3 → 44.5 |
| Shinra | Vitality 80 → 100 | 53.0 → 54.6 | 49.3 → 52.9 |
| Toga | Power 120 → 110, Vitality 85 → 90 | 35.2 → 36.3 | 40.1 → 38.9 |

- Aizen and Whitebeard clearly move (Whitebeard twice now). Muzan's +4.3 from the first list did not repeat (+1.4). Pain is not held up by his Energy immunity.
- Pain, Aizen and Mahito use Recover in every new fit.

### Recover on Pain, Aizen and Mahito (r's ideas, 2026-12-26; test copy only, not in the game)

Their own copy of Recover, everyone else keeps 5 uses of 1/2. New fits, 4 x 300k doubles, 2 x 150k solo. Whitebeard (Pops +1, Power 140) and Shinra (Vitality 100) were in both copies.

| | now (doubles / solo) | 3 uses | heals 1/4 |
|---|---|---|---|
| Pain | 69.0 / 55.2 | 72.6 / 64.0 | 70.5 / 59.4 |
| Aizen | 72.0 / 62.4 | 70.2 / 65.6 | 68.0 / 58.9 |
| Mahito | 56.5 / 58.2 | 59.3 / 61.1 | 54.3 / 53.7 |
| Whitebeard | 65.4 / 47.8 | 61.5 / 46.6 | 57.2 / 45.9 |
| Shinra | 53.0 / 49.3 | 54.0 / 52.0 | 55.7 / 53.7 |

- Fewer uses do nothing (they heal less than once a battle). Healing 1/4 works on Mahito, partly on Aizen, barely on Pain.
- Pain's damage: Spacial Rend 38%, Shinra Tensei 32%, Psyshock 24%, all from Energy 135. Next idea: lower his Energy.

### Aizen, Whitebeard, Mahito and Shinra in the game; Pain with Energy 115 (2026-12-26)

New fits, doubles 4 x 300k, solo 2 x 150k. In the game: Aizen (Vitality 100, Will 115) 72.0 → 65.1 / solo 62.4 → 56.0, Whitebeard (Power 140, Pops +1) 65.4 → 61.9 / 47.8 → 46.4, Mahito (`recover-quarter`) 56.5 → 53.0 / 58.2 → 51.6, final Shinra (Vitality 100) 53.0 → 55.3 / 49.3 → 52.1. Nobody else moved more than 1.4. Pain with Energy 115 (test copy only): 71.1 / 61.8.

**Pain, same builds for every row (120k, 1 seed), so the change alone shows.** With his best new builds the current Pain wins 74.3, not 69: his committed book entry is weaker than the new fits, which hid what the nerfs did.

| Pain | picked |
|---|---|
| now | 74.3 |
| Energy 115 | 70.3 |
| Preta Path: half damage from Energy, no heal | 69.5 |
| Shinra Tensei 120 power | 70.5 |
| Shinra Tensei 1 use | 71.1 |
| Vitality -15, Guard -10, Will -15 | 69.2 |
| Energy 115 + Preta half | 65.2 |
| Energy 115 + the bulk cut | 65.9 |

**Pain in the game (r, 2026-12-26):** Energy 135 → 115 and Preta Path halves Energy damage (was immune, heals 1/4). New fits, doubles 4 x 300k: 69.0 (74.3 with his best builds) → **61.8**; solo 55.2 → 49.7. Books and `picked-winrates-2026-12-26.json` are up to date with every change above.

**Gojo, still no change (r, 2026-12-26).** Same builds for each row, 100k, 1 seed (picked win rate, one-shots per battle): now 61.5, 1.06; Nasty Plot +1 48.6, 0.47; Nasty Plot wears off after 3 turns 45.4, 0.65; Energy 135 61.6, 0.99; Hollow Purple 120 power 61.7, 0.99. He uses Nasty Plot about 3 times a battle, so only a change to it matters.

### Toga, Megumin, All Might and Muzan in the game (r, 2026-12-26)

Toga Power 120 → 110, Vitality 85 → 90. Megumin Speed 75 → 90. All Might Power 140 → 125. Muzan's Black Blood Whips 2 → 3 uses. New fits, doubles 4 x 300k, solo 2 x 150k, with every other change of the day in both columns.

| | doubles | solo |
|---|---|---|
| Toga | 35.7 → 35.1 | 41.0 → 39.1 |
| Megumin | 47.0 → 48.1 | 42.6 → 44.2 |
| All Might | 63.4 → 62.3 | 53.6 → 53.7 |
| Final Form Muzan | 47.2 → 43.4 | 54.1 → 50.0 |

Largest move by anyone else: Vergil chair -0.8. Books and `picked-winrates-2026-12-26.json` match the game.

Muzan's new fit was worse than his old one, so he keeps his old builds: **47.7** picked with 3 uses (2 x 150k; 47.2 before), and that is the number in the rates file. His row above is with the rejected fit. The other three keep the new fits (old fits: Toga 35.1, Megumin 47.3, All Might 61.9).

### The AI levels on the balance pass data (2026-12-26, after #91)

Same test with #91's characters and Move Threads on: Expert vs Hard 64.2 / 33.6 (seeds 81-91, 274 battles, ahead on 10 of 11 seeds), Hard vs Medium 55.6 / 42.1 (seed 81 only, 126 battles). The order Medium < Hard < Expert holds.

### Hard was weak in singles, fixed (2026-12-26)

All earlier level tests were doubles. In singles, Hard's 1-turn look-ahead made it no better than Medium. It judged only Vitality and knockouts after the turn, so it missed what a boost pays back later. Hard now also counts each option's score by the fast AI's own rules (`trust` 1/300 in `LEVELS`). 6 v 6, Vitality x3, #91's data with Move Threads, won / lost %:

| test | battles | before | with the fix |
|---|---|---|---|
| singles, Hard vs Medium | 350, 218 | 46.6 / 42.3 | 59.6 / 30.3 |
| singles, Hard without look-ahead vs Medium | 2,114 | 54.1 / 34.3 | |
| doubles, Hard vs the old Hard (no look-ahead) | 288, 350 | 52.1 / 44.4 | 55.7 / 39.4 |
| singles, Expert vs Hard | 28, 78 | 60.7 / 17.9 | 55.1 / 33.3 |
| doubles, Expert vs Hard | 274, 108 | 64.2 / 33.6 | 61.1 / 37.0 |

Expert doesn't use it: no gain there in either format. Expert's lead over Hard is smaller now because Hard is better.

### Would Expert miss the player's stats? (2026-12-26)

Knowing the item and ability but working the stats out from base stats, level and a usual training spread, against knowing nothing, with the fast AI (doubles, seed 111): 48.8 / 46.8 (3,180 battles), and with the stats known too 49.1 / 45.7 (3,786). So the real stats are worth about 1-2 points. Expert predicting stats against Expert knowing them: 15 won, 10 lost of 26, too few to separate. **Decided by r (2026-12-26):** Expert predicts the stats; it still knows the item and ability.

Expert vs Hard with Expert predicting stats, won / lost: doubles 29 / 9 of 40 (seeds 151-152), singles 80 / 63 of 178 (seeds 151-160, ahead on 7 of 10). In singles its lead is small and not certain; in doubles it is clear.

Hard vs the old Hard in doubles, re-run on new seeds (171-174, #91's data, main at 5d7e733): 56.1 / 40.6 of 460 battles, ahead on all 4. Matches the 55.7 / 39.4 above. `bench.mjs` had no Move Threads until now (the results from the #91 re-check on had them switched on by hand), so its older strength numbers were without them.

## The AI levels on City 1's real trainers (2026-12-28)

`node sim/city.mjs` plays the trainers in data/wiki.json against a likely player team (singles, Vitality x3, no items, no stat training, starter plus coast road catches one level lower). Data: main at 352d43f (#91 in, not #96). The levels and team sizes the player arrives with are guesses: the game's XP curve isn't in this repo. Player's win %, average of the three starters, a good player (the full AI); a beginner (always the hardest hit) is within about 10 points.

**By AI level, at a guessed player level** (medium 200 battles per starter, hard 100, expert 50)

| trainer | player | Medium | Hard | Expert |
|---|---|---|---|---|
| Mr. Satan kid, L4 | L5, alone | 92 | 88 | 89 |
| Shepherd, Mumen Rider L4 | L6, alone | 100 | 100 | 100 |
| Hiker, Koby L5 | L6, alone | 44 | 40 | 38 |
| Fisherman, Murata L6 | L7, alone | 99 | 98 | 97 |
| Kári, starter L7 + Shawn Frost L5 | L8, team of 2 | 64 | 57 | 41 |
| Krusty Krab cook, SpongeBob L9 | L9, team of 3 | 88 | 89 | 28 |
| Ice skater, Shawn Frost + Murata L10 | L10, team of 3 | 40 | 37 | 39 |
| Warden, Rudeus 11, Brook 12, Fern 14 | L12, team of 3 | 2 | 0 | 0 |

**By player level, against Medium** (100 battles per starter)

| trainer | win % |
|---|---|
| Hiker (alone) | L5 22, L6 49, L7 84, L8 100 |
| Kári (team of 2) | L7 56, L8 78, L9 97 |
| Ice skater (team of 3) | L9 12, L10 43, L11 78, L12 90 |
| Warden (team of 3) | L13 9, L14 24, L15 39, L16 74 (starters evolve), L18 81 |
| Warden (team of 6) | L13 75, L14 94, L15 98, L16 100 |

- **Level and team size decide these fights, not the AI.** Medium to Hard moves most of them by 0-7 points; one player level moves the close ones by 20-40. Against the Warden, Hard is about the same as Medium (team of 3 at L16: 75 vs 74; team of 6 at L14: 92 vs 94).
- **Medium is fair for the first fights.** The kid, the shepherd and the fisherman are close to sure wins, for a beginner too.
- **The hiker is the first wall:** Koby's Honesty Impact has 100 power at level 5. Ayanokoji, whose signature does no damage, wins 10% at L6 against 55-68% for the other two, and is also behind against the kid (75%).
- **Expert doesn't belong in City 1.** With SpongeBob it uses Bubble Beam more and times its heals better, and one familiar becomes a wall (88 to 28).
- Not covered: bag items, catching mid-route, Thread moves, the arena's slides, duo battles.
