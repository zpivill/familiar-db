# Coherence check: the five routes after the v2 production plans (2026-12-10)

**Read:** A-canon.md, compare/consistency.md, lore/bible.md, routes-detail/B-E-production.md (v2), the eight city files, panels/panels.json and compare/judge.md. I did not open critique/.

**Method:** I read A, consistency, judge and the cities' event scripts. I read each B-E plan's fixes table and its delta tables, plus the divergent scripts that touch A's rules. Every `say` line in panels.json was matched by script against its own route's files. Voiced lines (the five voiced cast and the `say` arrays) were word-counted by script. I grepped every file for pronouns, fear words, legendary ids before the post-game, clock times, map-line drawers, tallied-pick numbers and device versions.

**Overall:** The v2 plans are in good shape. Every `say` line in the panels exists in its route's files, and no voiced line is over 15 words. No human pronoun breaks the they/them rule, and no familiar is shown scared. No legendary is bound or battled before the post-game, and the time is 23:07 everywhere. Kestrel, "paler" and "Stay together." are used everywhere too. What's left is two real rule clashes, a few unlabelled small changes, three stale counts, and the judge, which is now out of date.

---

## Priority fixes (do these first)

1. **D's HOLD seat history breaks A rule 4** (finding 1d). It's the only plan line that breaks a numbered A rule without a label.
2. **B's "Ari carried it since patch day"** breaks A rule 2 (finding 1a).
3. **Who draws the map lines** (finding 3b). Four files disagree, and the Prague scene's line "Sól always drew the lines" is false against Cities 1-4.
4. **Tallied-pick count and numbering** (finding 3c). A, the Cape Town file, consistency.md and the bible all disagree.
5. **The judge's scores and recommendation text** (section 6). The recommendation still holds, but four items in it are now wrong.

---

## 1. Plan contradictions of A's rules or the settled facts with no [D#n] label

| # | Where (quote) | Conflicts with | Fix (exact text) |
|---|---|---|---|
| 1a | B-production.md:511, scene 90, Ásdís (T): "You carried it for one minute. Ari carried it since patch day." | A-canon.md:58 rule 2: "The core went live in the weeks after patch day … on patch day night nothing was skimming yet." D-production.md:191 also says Ari held it "since the arenas went live". | "You carried it for one minute. Ari carried it since the arenas opened." |
| 1b | B-production.md:516, "Scene 91. The last Knot, under the seat (Yhwach) `[P][H#8]`" | A-canon.md:307 beat 79 and 08-postgame PG-21: Gojo forms under the seat. B's route file lists this under "Not mirrored", but the scene carries no D# tag. | Add a row to B's deviation table: "D#15: the seat Knot's legendary is Yhwach; Gojo becomes a summit-road bind after the finale." Retag scene 91 as `[P][H#8][D#15]`, and tag B:618 and B:649 the same way. |
| 1c | B-production.md:344, Sól (V): "The Knots pooled the pressure. Tie them, and the holder can carry it." | consistency.md:21 settles "Tie them, it settles." B's own row 13 (B:29) says this "needs a 'Left for r' row in the consistency file". That row was never added. | Add this to consistency.md under "Left for r": "Route B splits from the settled 'pooled' line: 'Tie them, and the holder can carry it.' (B-production 74). Intended: B's rebuilt core needs a holder." |
| 1d | D-production.md:289, HOLD shot C4: "The arms are worn smooth: Hrafn sat there for the weeks the core came online." D:728 adds: "setting it by hand, before Ari held it". | A-canon.md:60 rule 4: "Only a real defeat moves the Champion's bond." If Hrafn held the seat first, the bond had to move to Ari without a defeat. It also contradicts A's cast line "The Champion is the mentor's earlier recruit". D:851 even asks for this in A's Chapter 0. | C4: "The arms are worn smooth: Ari sat there for half a year." D:728: "Ari held it from the day it went live; the scorch is Senku's flask, from Hrafn tuning it from the stage." Delete the Chapter 0 sync item at D:851. |
| 1e | C-production.md:191, Lóa's log: "15:10. They picked 7. Didn't tell me. Going." | A-canon.md:84 and bible §2.1: Wren saw their city marked "no node" while surveying and ran (T-1 y). Site 7 was picked long before patch day. | "15:10. It's tonight. They're bleeding it into 7. Going." |
| 1f | C-production.md:134: "Ásdís is not in the voiced cast. The greeting becomes text '…', no audio. **Change A's 07 file too.**" | This misreads A-canon.md:343: "Everyone else is text with a voiced greeting." A voiced greeting sound is allowed, so this edit to A shouldn't happen. | Delete the row. Keep 07-circle-ending.md:187 "(text, voiced greeting 'Hm.')". |
| 1g | C-production.md:149, PG-20: "One line reworded **in both routes** … 'There's a Knot under the seat. Bind it.' (was 'The last Knot is under the seat.')" | 08-postgame.md:431 still has the old line. A route plan can't edit A on its own. | Either change 08-postgame.md:431 to `Hrafn (V): "There's a Knot under the seat. Bind it."` and log it in consistency.md, or tag C's row `[C-only]`. Lean: change A, since the new line is true in both. |
| 1h | E-production.md:211, shot 26: "The only time Hrafn's face breaks." | A-canon.md:107 and 01:232 say the prologue is "the only time they look scared/afraid". E's own P7 (E:374) keeps that line. | "Hrafn looks at it, not at the core. Hrafn's face breaks." |
| 1i | B-production.md:104, Ari (V): "Somebody hit a Knot in Hawaii. I felt it." | 02-hawaii.md H9a-9e: Akainu was herded out of the Knot and struck the arena's node. The node and the bond are what Ari would feel (rule 8). | "Somebody hit the node in Hawaii. I felt it." (8 words) |
| 1j | E-production.md:6 (touch rule) and E:31/E:38 cite "rule 9" and "rule 8" for a device reading touch and for person-copies | A-canon has 8 rules, and person-copies are A **rule 6**. Rule 9 (the touch rule) is a new full-E rule with no D#. B (scene 75, "Rule 8") and C (2.6, "rule 5") also cite A's rule 6 under their own route numbers. | In all three plans, cite it as "A rule 6" when it's A's rule. Tag E's touch rule `[D#3]` (it only exists with the floor bar). |

Labelled changes I checked and passed: B's D#1-D#14 (including D#12 "the gold stays" and D#3 "Ari learns of the key"), C's D1-D9 (the unpick bend, Lóa, the seventh city), D's D1-D13 (the Seam, HOLD, D13 manual decoding), and E's D1-D8 (the white cut, the surge minute that bends rule 6, layer 3 moved to the hill).

---

## 2. Anchors: do B-E's A scene ids mean what they say?

I sampled at least 15 per route against the city files.

| Route | Sampled | Wrong | Detail |
|---|---|---|---|
| B | 21: R4b, R6, R7 shot 4, P5, T1, T2, H10, CT5, CT9, AK4.2/4.5/4.8/4.11/4.13, Ky8/10/11/12/15/17, Pr6.7/6.12, Ci3/5/10/11, shot list 3/19/29, PG-2/4/10-16 | 1 | **B:156 anchors "14 Gold (the toast)"**, but 05-kyoto.md:258 says "Scene 14. Gold (merged into scene 17)". Fix: "17 The wrong theory (the gold toast, ex-14)". Everything else matches, e.g. Pr6.7's "Their old Kith device couldn't hold it" (06:186), "HOLDER LOAD 94%" (06:227) and the cork board (07:83). |
| C | 22: P4-P6, T3, T4, R2 ("Didn't sink a single boat."), R4b, R7, CT5, CT11 ("There was." 03:308), AK4.2/4.5/4.8 ("Five signatures; the third is Hrafn's" 04:189)/4.8b, Ky11/16/17, Pr6.7/6.10, Ci3, Part C shot 28, PG-1/4/7/9/13 (7 boxes, correct)/14/20/21/22, 08's Hrafn team, `pucci` in Kyoto's echoes (08:610) | 0 wrong ids | The 1f misreading is about meaning, not the id. |
| D | 22: P1, P3, P4, P5, R3, H14 ("Kári stands and leaves first" 02:342), CT5 ("Bond network share: unchanged." 03:158), CT7, CT9, CT12, AK4.8b/4.10/4.13/4.16, Ky10/13 ("Fine. You won. Again." 05:242)/17, Pr6.9-6.12, Ci1 (clerk 07:126), Ci5/9/10/11 ("HOLDER: CHANGED" 07:308), Ci12 ("19:00." 07:313), shots 4/14/18/25/26, PG-8, PG-13 (6 V, correct), PG-20 lines 1 and 5 | 1 | **D:85 "After Sól draws line 4"**, but 04-akihabara.md:324 says "**You draw line 4** with the ruler toy". Fix: "After you draw line 4". |
| E | 20: P1-P6, T1 shots 1/2/4, T2, T4, R3 (9 boxes, correct), R4c, R8, H9b/H9f (02 9b/9f), CT9, CT13 ("sees double" 03:205), AK4.7 ("Not bad, poster Keeper." 04:177), AK4.8, Ky16 line 5, Pr6.7 ("No bond found." 06:177), Pr6.11, Pr6.12 ("So will I." 06:278), Ci3/11, shots 15/19/20/26/32, PG-8 | 1 | **E:182 "4.8 box count: A's 7 + 2 = 9 (cap 10)"**, but 04-akihabara.md:564 says "big beats are 4.8 (8 boxes)". So it's 8 + 2 = 10, right at the cap. Fix: "A's 8 + 2 = 10 (at the cap; trim Sól's 'Later. The vents first.' to text if any box is added)". |

A-beat numbers: all four plans now cite A v3 numbers (69-79), and B cites city-file ids only. Judge 3a #1 is closed.

---

## 3. Names, levels, places, items and counts that differ between files

| # | Item | Files and quotes | Fix |
|---|---|---|---|
| 3a | Ari's off-mic count | bible.md:77: "Ari: 'Three months. Feels like ten years.'" Against this: A-canon.md:205, 04-akihabara.md:287, bible.md:540 and all four plans say "Five months." | bible.md:77: "Ari: 'Five months. Feels like ten years.'" |
| 3b | **Who draws the map lines** | A-canon.md:141: "Sól pins a paper map … and draws a line". consistency.md:9: "4 Akihabara (Sól), 5 Kyoto (Sól), 6 Prague (**you**)". The city files say otherwise: 01:454 "**You draw the first line**", 02:706 "line 2, drawn by the player", 03:748 "line 3 drawn by the player", 04:324 "**You draw line 4**", 05:300 "Sól draws the fifth", and 06:264 "Sól always drew the lines. Now you do." | Settle it as the city files have it: **you draw lines 1-4 and 6 with the ruler toy; Sól draws line 5 alone (Kyoto, after Hrafn's "Yes.")**. consistency.md:9 → "1-4 and 6 drawn by you (ruler toy), 5 by Sól". A-canon.md:141 → "Sól pins a paper map … and hands you the pencil: you draw a line". 06-prague.md:264 → "Sól drew Kyoto's line alone. This one is yours again." |
| 3c | **Tallied picks** | A-canon.md:180 (Cape Town warning): "You answer with a tallied pick". 03-cape-town.md:774/795: the pick at the scout is removed ("Quiet. Good. Keep listening."). consistency.md:29: "Cape Town has two tallied picks (#3 and #3b)" is stale. Akihabara 4.9 adds an unnumbered pick (04:224), Prague calls its pick "#6" (06:80), and the Circle adds one more (07:290). bible.md:516-521 is also stale. | One list: **#1 T2 booth, #2 H14 bench, #3 CT9 Ari, #4 AK4.9 rooftop, #5 Ky6 Well, #6 Ky17 map, #7 Pr6.1 Sól's goodbye, #8 Ci11 Champion. That's 8 picks.** A-canon.md:180 → "You say nothing. Member: 'Quiet. Good. Keep listening.'" 06-prague.md:80 → "Tallied pick #7". 05-kyoto.md:139/306 → "#5"/"#6". consistency.md:29 → "Eight tallied picks, numbered above; r to confirm." |
| 3d | Post-game level notes | 08-postgame.md:44: "Written assuming … Ari about 72" (it does note the correction after). 08-postgame.md:50: "Loch Ness (PG-10)", but Loch Ness is PG-9 (08:231). | 08:44 → "Ari 65-69 (consistency pass)". 08:50 → "Loch Ness (PG-9)". |
| 3e | Saitama's rarity | 08-postgame.md:42: "the gag mythicals (Hanako-kun, Doraemon, Metro Man, Saitama)". characters.json has `saitama` as **legendary**. D (D:456-489) makes Saitama a fixed post-game legendary bind. | "the gag legendaries and mythicals (Hanako-kun, Doraemon, Metro Man, Saitama)". |
| 3f | Ásdís's ace on Wren | 08-postgame.md:636 (copied at B:645): "Wren: `takemichi` 76, `jotaro` 75". Jotaro is Ásdís's ace (A-canon.md:48). Wren's partners in the cities are Nanami (04:422) and Brook (05:427). | Wren: `takemichi` 76, `nanami` 75 (keeps Akihabara's pairing). |
| 3g | Knot count | A's 08, B system 9 (B:250), D §3.5 (D:303) and E (E:20) all agree on **seven Knots**: six city Knots plus the seat, with Kyoto holding two. C counts **eight places** (adding the seventh city), labelled R3-1 (C:58). | Consistent. No change. |
| 3h | Device versions, Thread tiers, Kestrel, 23:07, Hrafn's prototype | v0.9 → v0.9.1 (Cape Town) → v1.0 (post-game), Silk Threads, Kestrel, 23:07 and the white prototype with a taped hinge are the same in every file. D's HOLD keeps v0.9.1 inside a labelled ending (D:293). | None. |
| 3i | Map-line count at Kyoto | A-canon.md:231 "five lines now", 05:300 and 06:70 all agree. | None. |

---

## 4. panels.json

- **Lines:** all 132 `say` lines match a line in their own route's files (scripted check, normalised text). No caption quote is missing.
- **Event placement (one error):** panels.json:383-387, A-03 shot 4, `set: house`, cap "Hrafn leaves that night. The manual stays." This shot carries `say: [mentor, "Look after each other."]`, but that line is said on the **hill**, kneeling (01:232, A-canon.md:107). P6 has no lines (01:236-241). Fix: move the line to shot 2, or replace shot 4's say with nothing. Exact replacement for shot 4: `{"set": "house", "who": ["mentor"], "cap": "Hrafn leaves that night. The manual stays.", "close": true}`. Add to shot 3's say: `["mentor", "Look after each other."]`.
- **The hero never speaks:** no `say` has the speaker `you`. Familiar-you (`famyou`), familiar-Ari and familiar-Unraveller speak, which their routes allow.
- **Non-voiced speakers in `say`:** `hooded`, `w6`, `asdis`, `teo`, `ugla`, `staff`, `loa`, `viti`, `fam:spongebob`. All are text speakers in the source files, so this is fine as long as board.js shows `say` as text bubbles. No non-voiced speaker is tagged as voice.
- **Legendaries:** they appear only in post-game or epilogue scenes: A-18 (Doma, Akainu, Enel, Gojo), C-08 (Pucci, epilogue) and D-09 (Saitama, Sailor Moon, Homura, Poseidon, HOLD post-game). A-06 Fire Mountain shows no legendary id. Pass.
- **Familiars shown scared:** none. The two hits on fear words are A-06 ("Ari's hand shakes", which is a human) and D-04 ("Hrafn's note fears…"). Pass.
- **Word counts:** the longest panel line is D-05's at 11 words. Pass.

---

## 5. Rule breaks anywhere

| Rule | Result |
|---|---|
| They/them for humans | **Pass.** I grepped every file. The only he/she hits are familiars, plus 02-hawaii.md:588 "She pleased herself. Now she keeps time." (the volcano, personified; OK). C's Ásdís is now they/them (C:45). |
| Voiced lines ≤15 words, five voiced cast only | **Pass.** No voiced line is over 15 words (scripted check over every `Name (V)` / `Name:` line and `say` array). Ugla, Kestrel, the retrievers, Lóa, Viti, Teo and the four are all text (B:32, C:46, D:136, E:38). B:414 reuses Wren's own recording. Its scene label "(V)" is correct. |
| Familiars never scared | **Pass.** Every staging note keeps them facing out or calm (01:211, 03:331, 07 shot 22, 08:151, B:27, D C4, E P6 "It isn't scared"). |
| Legendaries post-game only | **Pass** for binding and battling. Main-game legendaries appear only herded or as silhouettes (Doma R7, Akainu H9, Enel CT12 fails, Sukuna/Aizen Ky10), as A allows. D v2 explicitly keeps Saitama out of patch day (D:42). |
| No ages | Pass. ("ten-year-old" at D:208 is a design note about the audience.) |

---

## 6. Is judge.md stale? Yes, in four places, plus every cost row

**Text that is now wrong:**
- judge.md:171 (3a #5) "Lean 23:51". judge.md:248 "take 23:51". judge.md:280 "(23:51 lean …)". judge.md:138 "23:51 on the Greenwich gate clock". **Settled: 23:07** (consistency.md:7). Replace each with "23:07 (settled)".
- judge.md:244 **M14 "Saitama in the patch-day Fray"**. D v2 (D:42) and the cross-route rule now forbid even one frame. Fix: "M14 (withdrawn): a still townsperson silhouette in the patch-day square; Saitama is bound only in the post-game square (D OP-20b)."
- judge.md:96-108 call D's prompt **CLOSE**. D v2 renames it **HOLD** (D:7). Find "CLOSE" and replace with "HOLD".
- judge.md:28 and :141 score only **E-lite**. E v2 adds a third version, **E-lite + Act 3**, which is now E's lean (E:5-8). It needs its own scorecard (below).
- The 3a and 3b items now closed by v2 or the consistency pass: 3a #1-#13 and #15, A holes 1-2, B hole 1 (HOLDER LOAD shown, B:21), D hole 1 (seeded by "Pick your lead. I won't pick it for you.", D:73), D hole 2 (Hrafn now tells unasked, D:232), HO hole 3 (manual decoding and the dropped-call seeds, D:87-91 and D:104), and C hole 1 (the manual's back-cover fallback, C:47). Mark them "closed in v2".

**Updated scores** (only the rows that move are shown; one-line reason each):

| Route | Old | New | Changed rows and why |
|---|---|---|---|
| A | 40 | **40** | No change. The pooled line and "Strong reading. Good." close holes 1-2, but A's fairness was already 4. |
| B main | 28 | **29** | Production cost 1→2: about +30 net voiced boxes over A (B:757), not +90. Ugla, the retrievers and the four are all text. |
| B-lite | 31 | **33** | Production cost 2→3: the same voice cut, minus Ugla. Shared-server safety 3→4: retrievers are down to two scripted fights (B:247), and the tower state keys off the quest step (B:27). |
| C | 35 | **38** | Twist fairness 3→4: the retcon trap is fixed by the back-cover footer, read at PG-13 (C:48). Pillars 4→5: Ásdís is they/them, and A's post-game is untouched. VS1 4→5: every City 1 seed is optional or `[VS1-safe]`. |
| D main | 36 | **37** | Twist fairness 4→4. Emotional payoff 4→5: Hrafn tells unasked ("I've chosen for everyone for years. You choose this one.") and both choices cost someone you love. Production cost holds at 2 (+65 heard, +81 recordings, D:754). |
| D Half-open | 37 | **38** | Player agency 1→2: v2 makes HO's railroad "= A's" (D:841), and the swallowed call is seeded twice (4.13, 6.10). |
| E full | 37 | **38** | VS1 2→3: City 1 now ships as E-lite, and the floor bar and Patrick are an optional later layer (E:5-8, E:20). |
| E-lite | 39 | **39** | No change. It gains S13 and S14 (the T0 line), which keeps fairness at 4. |
| **E-lite + Act 3** (new) | — | **40** | Fairness 4, emotional 5 ("What was left.", "Twice now."), pillars 4 (layer 3 moves to the hill, D6), agency 2, young fit 3, shared-server 4, cost 4 (about +18 V net, about 6 min, E:722), VS1 3 (same prologue as E-lite), replay 5, talking points 5. |

**New totals:** A 40 · E-lite + Act 3 40 · E-lite 39 · C 38 · Full E 38 · Half-open 38 · D main 37 · B-lite 33 · B 29.

**Recommendation:** it still holds: A v3 plus M3-M8 and M10, with M1 only if r accepts the private truth. Change three things in its text:
1. Offer **E-lite + Act 3** as M1's natural extension. It costs nothing more at VS1, and the Act 3 decision can wait until the post-game is built (E:20). This removes the judge's main E-lite risk, "a mystery that's never answered" (judge 3b E-lite #1).
2. Drop M14 (Saitama).
3. Move C's epilogue (M15) up from "park" to "write now". v2 fixed its fairness hole, and it now sits tied with full E and Half-open.

Decision list item 6 (judge.md:280) loses its clock question, which is settled.

---

## Not checked
I didn't fully read the B-E post-game scripts beyond the scenes that touch A's rules. I didn't check roster ids and levels line by line, or B-E's own route files (`routes/*.md`) against their v2 plans.
