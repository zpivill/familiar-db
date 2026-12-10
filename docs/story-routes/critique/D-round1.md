# Route D critique, round 1 (hostile but fair)

Route under review: `routes/D-eyes-open.md`. Beat numbers are route D's own. Where D says "= A n", route A's beat is meant, and the matching problem from `critique/A-round1.md` is cited by its code (P1, T2 and so on).

Severity: **critical** = breaks a world rule, a hard rule, or the route's own premise; **major** = a Discord thread will take it apart, or it costs real build time; **minor** = polish.

Tag `[hole #n]` = the problem stems from r's plot-hole pick n (r asked to see what moves if a pick changes). Tag `[A-fix]` = the problem comes from a clash with a fix already proposed for route A.

---

## 0. Scorecard

| Area | Verdict |
|---|---|
| Logic inside D's own new rules (D9a/b/c, the Loom) | **Weak.** Two new rules make the person in the core unnecessary, which reopens the canon's hole N11 and makes the Ward look stupid. |
| Twist fairness | **Good for the Seam, weak for the Loom.** The Seam only confirms things the player has seen. The Loom's fix is printed at 55%. |
| Deviations worth their cost | D1 to D4 yes. D5 (two full endings) mostly no, as written. D6 (TIE), D7 (Loom), D8 (familiar-you variants) and D11 (global board) cost more than they give. |
| Motivation | Hrafn steps aside against their one stated want. Ari spots the gold when Hrafn didn't. Hrafn's "conclusion was wrong" relies on Hrafn not knowing things the player watched happen. |
| Pacing and feeling | The Seam is the best scene. HOLD dominates OPEN, so the "trolley problem" is lopsided. OPEN's post-game has no new information. HOLD turns "hold the world" into "fix the world". |
| Feasibility | The route's own cost table is honest, but it misses three things: scripting a draw into a parity-locked engine, "most-used moves" AI, and duplicate parties in HOLD. |
| Internal contradictions | 7 found, the worst in the HOLD box handover and the Loom timeline. |

---

## 1. Logic and plot holes

### L1. Critical. Rule D9a ("a bond belongs to the device") makes the Champion unnecessary (Ch 1 beat 5, D9, HOLD final) `[hole #2][hole #11][N11]`
- D9a says the core's load lives on the **device**, not the person. Then the Loom works by setting a device into the core with nobody holding it.
- A 14-year-old's first question: **"Why didn't Ari just put their phone in the core and walk away?"** Or hand it to a shelter, or bury it. If a device can hold the load without a hand, the Ward never needed a person. Canon's whole battery idea goes: the League farming Champions, the four as spares, Kári as the backup. Holes.md N11 exists to answer exactly this ("the core needs one bond strong enough to keep the nodes in tune; shelters can't keep tune"). D9a undoes that answer.
- It also breaks pick #2's tweak, "you can't hand it over, you can only lose it". With D9a, handing it over looks trivial.
- **Smallest fix:** drop D9a. The load moves only by defeat (canon) and **spreads across every bond on the winner's device** (fold this into D9b). A person always carries the share legends can't take. The Loom then means **Kári becomes the holder with seven legends carrying almost all of the load**, not an empty device in a socket. It costs one canon line, "Kári refuses to be the next Champion" (see L6 for why that's a gain). The minute-3 card can stay as flavour ("Bound to: Hrafn's prototype"), but it no longer decides the finale.

### L2. Critical. Plan B's blocker is false inside the story, so Hrafn either lies or is stupid (Ch 0, beats 39 and 96, D7, D10) `[hole #8][N5]`
- Hrafn's crossed-out note: "Plan B: weave the Knots. 7 legendaries, 1 uncapped device. No Keeper strong enough. No device uncapped once the core runs."
- But D keeps route A's world, where:
  - Hrafn holds an **uncapped prototype** (beat 5, `[H#8]` clue).
  - Wren stole **a crate** of them (Ch 0, `[N5]`).
  - Wren's people bind **Sukuna and Aizen**, legendaries, with those prototypes (= A47).
  - Ari has an uncapped legendary (Gojo). The four hold **Sailor Moon** (legendary) and **Kurumi** (mythical).
- So uncapped devices exist and legend-binding Keepers exist, on screen. D10's payoff, "Hrafn had only seen skimmed Threads", is false: Hrafn built the prototype and watched Wren's villains at the node. The mastermind written as Kyubey becomes an engineer who missed their own lab results. That breaks the "never make the mentor stupid" rule (research 5.2b).
- **Smallest fix: the blocker is Hrafn's secrecy, not physics.** Rewrite the note: "Plan B: weave the Knots. Needs the holder to lift the cap. Holder must know. **No.**" Hrafn crossed it out because a holder who knows the truth might turn the key or walk away. Plan B was always possible, and Hrafn's flaw ("decides for everyone else") is what blocked it. D10 then lands on character, not on ignorance: **Hrafn's conclusion was wrong because Hrafn never told anyone.**
- The cap-lift needs no new rule. Canon already has the Ward raise every device's Threads with a patch in Cape Town (the "first big device update: better Threads"). **That update is the seed: the cap is a dial at the core.** The holder can turn it.

### L3. Critical. The Loom depends on prototypes holding legends, and A's fix P2 says they can't `[A-fix][hole #8]`
- A-round1 P2 (critical) proposes: prototypes **can't** hold big data; the Unbound **herd** villain legendaries instead of binding them; Gojo, Homura, Sailor Moon and Kurumi move to the post-game. If r takes P2, D7 (the Loom on Hrafn's prototype) and D9b's main seed (Ari's Gojo carrying the load) are both gone.
- D and A's fixes can't both ship as written. D also inherits P2's problem in full: three ways around the cap. The Teo beat even leans on Kurumi.
- **Smallest fix:** make D compatible with P2.
  - The Loom uses **Kári's own device**, cap lifted by the hero from the throne (L2's fix). No prototype is needed.
  - D9b's seed moves from Gojo to Ari's real ace after the P2 swap. Lean: **give Ari a strong non-legendary ace, and make the "Legends don't run out. People do." line about the Knots**, not about Ari's team. In Cape Town, Ari looks toward Skypiea's Knot (Enel crackling) and says it. Same clue, no legendary on an NPC.
  - The four's aces swap as P2 says. Teo's crack (D2) keeps its line; the Kurumi rationale goes.

### L4. Major. The Loom is made of villains and fights at full force at the core `[hole #7]`
- Beats 93 to 99 list the seven to weave: Doma, Akainu, Enel, Adam Smasher, Sukuna, Aizen, Johan. **All seven are villains** (roster `V`).
- Hole #7's tweak: a bound villain is safe walking around, but its power used **at full force** tears the render, and a node grabs what tears it. The HOLD final puts seven villains at full force in a battle **at the core**. By the story's own rule, that's the Kyoto disaster times seven, at the one place that controls every node. Then the Loom is "set into the core" as its permanent power source: seven world-destroying data loads wired into the machine.
- Also, Plan B was written before the vents, so it can't have counted Sukuna and Aizen. Those two are Wren's bound villains, not Knot-born, and the count "7" only works by including them.
- **Smallest fix:** weave **non-villain** legends. With A's P2 these become post-game binds anyway: Gojo, Homura, Sailor Moon and Kurumi (the summit road and the dead city), plus Nessie (Loch Ness) and two more from the roster. The villain Knot legends are bound only to stop the pooling (as in A). Move the Loom battle off the core: hold it on the summit road, and change "set into the core" to "Kári's device stays docked at the summit, carried by legends" (see L1).

### L5. Major. The holder gains five new powers that no rule seeded (beats 87 to 99, HOLD and TIE) `[hole #8]`
From the throne, the hero: moves the whole box to Kári's device; thaws Sukuna and Aizen "one at a time"; opens Wren's cell in Kyoto; slows the drain by having Kári bind familiar-you ("the core can't take it twice"); and is implied to control the tithe. D's own self-critique 9 says "three rules is the most the route can carry. Don't add a fourth." These are a fourth to an eighth rule, unannounced.
- **Smallest fix:** **one** throne power, seeded by the Cape Town update: **the holder sets the core's dial** (cap and node grip). It lifts Kári's cap (L2), and the node grip lets go of Wren's cell and the frozen villains. Cut "the core can't take it twice" and the box transfer (see C1).

### L6. Major. HOLD becomes "fix the world", which canon rules out (HOLD final) `[hole #9]`
- Canon's post-game row: "Hold the world, **not fix it**." The HOLD/TIE finale ends with the core needing no person, every shelter door open, the hero alive and the machine kept. That is a fix, and the happiest possible one. It isn't in the deviation table.
- Research 13 warns against FFX-2: "never resurrect the hero; familiar-you must stay clearly not the same person". In HOLD the hero never dies, and **the hero and familiar-you walk down the hill together**. Two of you are alive, so the familiar's meaning thins to a pet.
- **Smallest fix:** log it as D12 ("HOLD's post-game fixes the machine") so r sees it. Then make the fix cost something lasting. With L1's fix, **Kári ends up holding the throne for good**, carried by legends, never drained but never free to leave. Kári gets what Kári always wanted (to be on the screens, like Ari) and pays for it. Canon's "Kári refuses the next Championship" becomes "Kári refuses **Hrafn's** version of it and takes their own". That is a stronger end to Kári's "copies instead of choosing" flaw than the Loom handing the job to a phone.

### L7. Major. In HOLD, what you'd be holding has already moved (beats 70 to 71, 78, 82) `[hole #2]`
- Beat 71 and Ari (beat 72): "When you beat me, it moved to you. You felt it." So by the time you reach the core you're already the holder.
- Then HOLD = "lay your palm on the core" and "every arena light in the region steadies at once". But they were already steady: the load moved at the battle. HOLD is the same as doing nothing.
- Teo's "Before. Not after." implies the ceremony is a point of no return, and in D nothing irreversible happens at the ceremony except the key.
- **Smallest fix:** make HOLD **"close the device"**: refuse the key, nothing more. It's a decline, not a new act. The lights don't change; **your static settles into the pulse you'll keep** (A-round1 P1's single meaning: pressure near you). Teo's line becomes "Ask Ari what the title costs. Before the ceremony." That's what it means anyway.

### L8. Major. "Hrafn steps aside": nothing stops Hrafn stopping you (beat 75) `[hole #1][hole #3]`
- Hrafn's want is "hold the world together at any price". Hrafn now knows the key is loaded and that OPEN makes "all six become site 7", and Hrafn just... steps aside, while guards, the four and a broadcast crew stand ten metres away.
- The "Stop me" answer ("Only the holder can use it") isn't enough. Taking the device, cancelling the ceremony or keeping you out of the hall would all work.
- **Smallest fix:** give Hrafn a reason they **can't** act, using A-round1 P3's split (whoever holds the bond pays): the key now sits **inside the bond** that moved to you at the battle. "If I take it, the bond snaps. Same as turning it." That's one line in the "Stop me" branch, also said in the other two. Then Hrafn's only real choice is whether to **plead**, and not pleading is the small change D wants. It also explains why Hrafn's restraint is still read as manipulation (Player perception): Hrafn has nothing left but restraint.

### L9. Major. Ari spots the gold that Hrafn missed in a hug (beats 66, 72, 49) `[hole #1]` `[A-fix]`
- Beat 66 (= A61): the gold flares against Hrafn's chest, and Hrafn reads it as launch noise. Beat 72: Ari glances at you and says "That gold. That's not core static." The engineer who designed the core misses what the Champion catches at a glance. Beat 49 has Kári see it too.
- A-round1 P13 already proposed: the **gold shows only on your screen**, and the hug loses the flare.
- **Smallest fix:** keep P13. Ari doesn't **see** the key; Ari **feels** it, because the bond passed through your device when the load moved: "Something else was in there. Where the load sits." That's in-world: only the person whose bond just moved can feel the slot, and nobody else ever stands where Ari stands. Kári's beat 49 line becomes "You're holding something. You keep checking your device." That's behaviour, not visible gold.

### L10. Major. Ari still knowingly drains a child, and only apologises (beats 70, 72) `[hole #2]`
- A-round1 P8: why didn't Ari lose on purpose, or say it sooner? D makes it worse. Ari now says it to your face: "When you beat me, it moved to you." And it lands right after Ari's "I need you to win." Playing it straight, Ari won the argument against their own conscience.
- **Smallest fix:** bring in P8's line in the Seam: "I'd have taken it back once I'd rested." The load moves by defeat, so Ari planned to beat you back. Champions could have taken turns, and the Ward never allowed it. In D this also matters for TIE: sharing is what Ari wanted and never got.

### L11. Minor. The four's teams are copies of Ari's, so D9c would already apply to them (Ch 9, D9c) `[hole #11]`
- Route A's beat 65 note: "Each of the four's teams is built like Kári's: copied from Ari's trend-era team." With D9c ("a mirror bond reads as one bond"), the Ward could have split Ari's load four ways years ago.
- **Smallest fix:** D9c needs consent, not just sameness: **a mirror bond reads as one only when both tie it** (the knots). Kári's knots are the consent, and that's why it never happened with the four (nobody tied anything). Write it into beat 85's line: "It only works if we both pull."

### L12. Minor. "Shut the core and every city becomes the seventh city" is written as a system fact, then OPEN disproves it (beat 73 recap card, OPEN final)
- The recap card speaks in the game's own UI voice. OPEN's ending then says the merge stops speeding up and the world holds. A UI card that lies breaks pillar 2 (every clue is true).
- **Fix:** attribute it: *Hrafn's note: "If the core fails, all six become site 7."* The note is true as a projection Hrafn made with skimmed Threads in mind. The card no longer claims it.

---

## 2. Twist fairness

| Reveal | Derivable before? | Verdict |
|---|---|---|
| The title drains the holder (Seam stop 1) | Yes: Ari thinner each time, Ari's static, "I need you to win", Kári's "backup" line, the four's lines | Fair, close to obvious (A-round1 T3 calls it the decoy). Fine, because D *wants* the hero to learn it. |
| Shutting the core speeds the merge (stop 2) | Yes: seventh city, the Kyoto rehearsal, the margin note | Fair. **D partly fixes A's critical T2**: the player who solved it at 55% now gets to act on it. Protect this. |
| Hrafn knows and lets you choose (stop 4) | 9b's "Ask me the right question" | Fair and elegant. |
| TIE exists | Knots visible, Kári's bridge and door lines, the C3 "sees double" frame | Fair as a *hidden* ending, but see T1. |
| The Loom works (HOLD final) | Plan B note at 55%, the D9a card, Gojo's line | **Too obvious and late-ruled at once.** See T2. |
| D10: Hrafn's conclusion was wrong | Only through L2's broken logic | Unfair as written. Fixed by L2. |

### T1. Major. TIE turns the tally into a "right answer" `[D6]`
- Global system 2 (from route A, via research) says tallied picks **never branch**: they're self-expression, and familiar-you speaks them back to you. D hangs a hidden ending on "Trust me" ×3. The first wiki page will read "always pick Trust me with Kári". The pick stops being who your hero is and becomes a loot key. Familiar-you's lines, the best payoff of the tally, are then built from guide-driven picks.
- The telegraph (beat 65) comes **after** the last knot chance, so players learn the gate exists only when they can no longer act on it. Research says few Roblox players replay six cities, so TIE is effectively YouTube-only.
- **Smallest fix:** split the two systems. Knots come from **separate, Kári-only moments** that aren't tallied picks: optional acts like sharing a heal item at the gatehouse, or picking Kári as your duo partner when offered in Kyoto. The tally stays pure. Add **one last knot chance in the Seam** (stop 3, a direct "Trust me" to Kári with the stakes now known), so a player with 2 knots can earn the 3rd knowingly. Fair, and it rewards attention.

### T2. Major. The Loom's answer is printed at 55%, so HOLD reads as the "true" ending `[D7]`
- Beat 39's third margin note ("Plan B: weave the Knots. 7 legendaries, 1 uncapped device.") tells lore hunters the post-game fix half a game early. Combined with HOLD's outcome (hero lives, shelters open, legends come back), YouTube will label HOLD "the good ending" within a week. That kills the dilemma D exists to create (see E1).
- **Fix:** keep **one** note at 55% (A-round1 T2's lean: only "Bleed site 7: no node"). Move the Plan B page to Sól's post-game decryption (A-round1 P20), as L2's reworded "Holder must know. No." That way it's a reveal about **Hrafn**, in the post-game, where D10 needs one.

---

## 3. Is each deviation worth its cost?

| D# | Worth it? | Why | Recommendation |
|---|---|---|---|
| D1 The Seam | **Yes** | The best new idea in any route so far: four battles of half-truths, then four stops of whole truths. Placed after the Champion, so the four's lines keep their first reading. | Keep. Trim to ~25 voiced boxes (P1 below). |
| D2 Teo cracks | Yes | One line, and it's the hinge. | Keep (L7 rewording). |
| D3 Ari tells you now | Yes, with L9/L10 | Without it the Seam has no trigger. | Keep with the "feels it" fix. |
| D4 Hrafn answers the exact question | Yes | Pays off 9b and the Kyubey rule. Bends pick #1 for 10 minutes only. | Keep with L8. |
| D5 Two full endings | **Mostly no**, as written | HOLD dominates OPEN (E1), doubles the late game, and its post-game fixes the world (L6). | Keep only if HOLD is made truly costly (L6 fix). Otherwise ship D-lite. |
| D6 TIE | **No**, as written | Corrupts the tally (T1), the QA matrix ×3 becomes ×3 with sub-variants, and its rule clashes with the four (L11). | Keep the knots as character detail. Cut the TIE ending, or rebuild per T1. |
| D7 The Loom | **No**, as written | Rules L1/L2/L3/L4 all break here. | Rebuild per L1 to L4 (Kári holds, carried by non-villain legends), or cut. |
| D8 Familiar-you variants | Partly | "Knows and chose" (OPEN) is a fair trade. HOLD's "the drained part" adds a rule (L5) and puts two of you on screen (L6). | OPEN variant only. |
| D9 Three new rules | a: **cut** (L1). b: keep, reworded (L1/L3). c: keep only with consent (L11) | | |
| D10 Truth layers move into the Seam | Yes, with L2 | It fixes research 5.12 (meaning behind grind) for free. | Keep. The post-game needs L2's Hrafn reveal, or OPEN's post-game is empty (P3). |
| D11 Boot screen and lighthouse board | Boot screen yes; board **no** | The board is meta in a game whose tone is a fixed, sincere story. It spoils TIE's existence. Its "50/50" hope fails if HOLD dominates. It's also a cross-server DataStore feature for a story beat. | Keep the boot-screen lines. Cut the board, or show it only with branches the player has seen. |

**Does D honour its premise?** The premise is "the hero chooses with the truth". The Seam and the core prompt honour it fully. The post-game waters it down: the HOLD branch removes the cost of the choice, and the "best" ending becomes "learn, then get the hero, the world and the pets all back". That's the cop-out the self-critique (item 3) says it avoids.

---

## 4. Character motivation

| Who | Problem | Beat | Fix |
|---|---|---|---|
| **Hrafn** | Lets you doom six cities without a word (L8). Missed the uncapped prototypes in their own hand (L2). Missed the gold in a hug (L9). Three "Hrafn didn't notice" moments in the last hour. | 66, 75, 96 | L2, L8, L9. |
| **Ari** | Hands over the drain knowingly, then says sorry (L10). | 70, 72 | P8's "I'd have taken it back once I'd rested." |
| **Sól** | "I read every note but one. I didn't want to." The investigator skipped the one note for two cities, while the player had it in the map menu the whole time. | 73 | Make it the missing 40% of the download (A-round1 T2): Sól decrypts the last page on the summit road and runs. Then "I only just finished it" is true and urgent. |
| **Kári** | In TIE, "For once I didn't copy you. I chose." But TIE only works *because* Kári is a perfect copy (D9c). Read straight, the line contradicts the mechanic. | 86 | "I copied you all the way here. This part I chose." |
| **Kári** | Sees your secret at the Kyoto shrine while fighting for the Ward, and tells nobody. Reasonable with 3 knots; the line plays at any count. | 49 | Gate the line on knots ≥ 2 (L9's wording). |
| **The hero (OPEN)** | With the Seam's framing ("every city becomes the seventh city"), an informed OPEN has no stated upside. A silent hero choosing it looks suicidal or malicious. | 73 to 78 | E1. |
| **Teo** | Fine. Best small character beat in the route. | 69 | Keep. |

---

## 5. Pacing and the player's emotional experience

### E1. Critical. The choice is lopsided, so the route's central idea doesn't fire (beats 72 to 78) `[hole #4]`
- What the Seam tells a player:
  - **OPEN:** you die, and every city becomes the dead seventh city (stop 2's card).
  - **HOLD:** you're drained slowly, and every city holds.
- Nothing in the Seam says what OPEN **gains**. A 12-year-old picks HOLD, and once the post-game is on YouTube, HOLD also gives the best rewards. The "trolley problem" has one track empty.
- **Smallest fix:** give OPEN its real case, in lines that already almost exist:
  - Stop 1 (Ari): "Three months. That's what I lasted." (The Ward burns a Champion in months, per hole #2's tweak.)
  - Stop 3 (Kári): "Then me. Then Teo. Forever." (The Seam currently says only "it's me next".)
  - Stop 2 card, attributed (L12): the cost is a projection, not a fact.
- Now OPEN = **end the machine that eats a child every season, and pay with speed-up**. HOLD = **keep the cities safe, and keep feeding it children, starting with you**. Both are defensible. The split will be close, and *that* is the talking point.

### E2. Major. The Seam is ~40 voiced boxes in a row, right before the biggest input (beats 72 to 75)
- Stop 1 alone has 9 Ari lines. Add Sól's 6, Kári's 3 to 4, Hrafn's 5 to 7, and the four optional faces at the core. Young players on short sessions skim. The recap cards are an admission of this.
- **Fix:** cap each stop at **5 voiced boxes**: about 20 total. Ari loses "Where did you get that?", "I felt the empty slot", and one of the "moved to you" pair. Sól loses one of the "I was right / never asked" pair. Put a **save checkpoint** at the Seam's entrance (Roblox sessions end mid-scene) and say so on screen: "Your choice at the core is permanent."

### E3. Major. OPEN's post-game has no new information (beats 87 to 99, OPEN column) `[hole #9]`
- D moves truth layers 1 to 3 into the Seam. OPEN's post-game then repeats what the player heard 10 minutes earlier, and the "new reveal" (D10) is one unexplained claim about uncapped Threads (L2).
- OPEN is the canon-nearest branch, and the one most players will take once E1 is fixed. It gets the thinnest post-game.
- **Fix:** L2's reveal (Plan B was blocked by Hrafn's secrecy) plays in **every** branch, through Sól's decryption, after the third Knot. A-round1 P20's other new facts (Ari's plan to take turns, "Keep the League running, we need a holder") go here too.

### E4. Minor. The emotional peak plays twice in HOLD/TIE
- The Champion battle, then the Seam, then the choice, then a mirror battle (TIE), then the post-game's final boss **is the hero again**. In TIE the player fights their own team twice in one arc. "You fight yourself" is strong once.
- **Fix:** if TIE survives, make its core sequence the scripted draw **without** a full battle: one exchange of the same move, then the double KO. Save the full mirror fight for the post-game.

### E5. Minor. Content tone: the prompt is a knowingly chosen death, put to a 9-to-15 audience
- Canon's hero dies unknowing, and the death is a twist. D asks the player to pick their own death with no timer and a held camera. That's still unrealistic violence (light, no body), but "choose to be consumed" is a heavier beat for Roblox Select players than the canon twist.
- **Fix:** keep the prompt language mechanical (OPEN / CLOSE, never "sacrifice"). Keep "takes the holder with it" as Ari's only line on it. Nobody says "die".

---

## 6. Feasibility (tiny team)

| Item | Problem | Fix |
|---|---|---|
| TIE's scripted double KO (beat 85) | The battle engine is a **parity-locked port** of `sim/battle.js`. A scripted outcome can't go in `Engine.luau` without a JS change and a parity run. | Do it outside the engine: the battle controller stops the battle when "both sides are on their last familiar" and plays a cutscene. No engine change. Write this in Build notes. |
| Loom boss "plays from your most-used moves" | The trainer AI is a port of `sim/ai.js`, so a move-usage weighting breaks AI parity. It also needs a new save field (move-use counts) that D doesn't list. | Use the standard AI with the save party. Drop "most-used". |
| HOLD's duplicate parties | Kári gets a mirror copy of your party **and** your box, while the hero keeps the party for the boss fight. If trading ever ships, HOLD doubles every party member, an economy exploit. | Decide now (C1). Mark mirror copies untradeable. |
| QA | The matrix is 3 endings × knot counts (0 to 2 vs 3+) × 3 tally voices for familiar-you × lines that change with Ari's give-Gojo choice. D's "×3" is low; it's nearer ×8 for the late game. | Cutting TIE and the Gojo gift brings it back to ×2. |
| Voice | +210 boxes is about right for the content as written. With E2's trim and TIE cut: about +120. | |
| Lighthouse board | A cross-server ending counter (DataStore), plus spoiler gating and moderation of a live number. Small, but it's new live-ops for a story beat. | Cut (D11 row). |
| Shared servers | Handled well (solo summit, per-player throne NPC). Missed: in HOLD, the **hero is alive** in the post-game. Other players see Kári plus familiar-you plus the hero NPC only in their own instance, so this is fine, but A-round1 S1's spoiler question (a person-shaped familiar following you) now has three branch versions. | Pick A's S1 lean (b) for all branches. |
| VS1 / City 1 | Truly small, as D says. Two catches: (1) the Gojo-close-behind-Ari art in the broadcast and ad loop dies if A's P2 is taken: don't build it into VS1 yet. (2) The "Bound to:" card string is free, but under L1 it no longer means anything, so skip it. | Ship only 9b's backstage lines and the strap slot in VS1. Both are safe under every fix here. |

---

## 7. Internal contradictions

| # | Beats | Contradiction | Fix |
|---|---|---|---|
| C1 | "Kári's party per branch", HOLD final | The hero "passes the box down to Kári's device", then fights the HOLD final boss with "your own main-game party". Who holds what? If the hero gave the box away, what's on the throne? If the hero kept the party, why does Kári also have a mirror copy? | The hero keeps the party (the boss). Kári gets the **box** (non-party catches) through the dial (L5) plus the mirror team. Write it once, in one sentence. |
| C2 | Beats 93 to 99 vs 96 | The HOLD Knots need the prototype (the Loom), but Kári only gets it at beat 96, numbered **inside** the Knot range 93 to 99. | Under L3's fix no prototype is needed. If it stays: Sól's reversed-prologue grab moves before the first Knot. |
| C3 | Global 3 vs the chapters | "Eight picks in total, five face Kári." The chapters list seven tallied picks (1, 2, 3, 4, 5, 6, 7). Also, D renumbers: A's pick 3 (to Ari in Cape Town) becomes untallied here, without saying so. | Count and list them in one table. |
| C4 | 9b, 49 | Cross-references point to the wrong beats: 9b says "payoff: beat 76" (the exact question is beat 75); 49 says "sets up beat 75" (Ari's gold is beat 72). Prague's beats skip 63 and 64. | Renumber. |
| C5 | D9b wording | "A legend can't be drained; it only slows the drain." If legends can't be drained, Gojo should carry it all; if they only slow it, the Loom is temporary. | L1: "The load spreads across every bond on the device. Legends hold their share forever. A person's share drains." |
| C6 | Global 1 vs A-round1 P1 | OPEN's static goes "silent forever". P1 (critical) shows that silence in the highest-pressure world breaks pillar 2. D adds a fifth meaning (HOLD's heartbeat = the load). | Take P1: static = pressure near you. HOLD's pulse = you're sitting on the core, which is the highest pressure there is, so it's the same meaning. |
| C7 | TIE | "The core reads two holders and does what it always does: makes them fight." Nothing before says the core makes anyone fight. The load moves *if* someone wins. | "The core can only hold one. So we give it one." Then the draw. No "makes them fight". |

---

## 8. Hard-rule checks

- **They/them:** D fixes A's two slips. It keeps **"Amma / Afi"** (cast bible): both gendered (A-round1 flagged it). Use **Viti** or a neutral title.
- **No ages:** Hrafn: "I've decided for everyone since before you were born." That gives a relative age, and it implies the Ward is older than the hero. Change to "I've decided for everyone for years."
- **Familiars never scared:** "Gojo pressed against Ari's shoulder" (beat 30), "your familiars step in close around you" (beat 71), "your familiars are pressed close around you" (beat 88). All three read as cowering. Use A-round1's staging: **guarding**, facing outward.
- **≤15 words per voiced box:** all quoted lines pass (checked).
- **Legendaries post-game only:** the player's side is fine. NPC legendaries (Gojo, the four's aces, Wren's villains) carry A's P2 problem, and D leans on it harder (L3).
- **Roster:** every named familiar exists. Types match the data (Senku Cosmic/Tech; Gojo Cosmic; Kurumi Time/Blood, mythical; Adam Smasher **Time/Tech**, as Akihabara's Knot it's off-type, as in A).
- **Fixed story:** satisfied. Every branch is written in full.
- **Solo in shared servers:** satisfied (solo summit).
- **No pay to win:** satisfied. Watch S5 from A (paid hero cosmetics): in HOLD the hero survives, which helps.

---

## 9. Plot-hole picks this route leans on (for r's re-read)

| Pick | How D depends on it | If r changes the pick |
|---|---|---|
| #1 mentor never knows | D4 bends it for 10 minutes; L9 relies on gold showing only on your screen | Low impact |
| #2 bond drains the holder | The whole Seam, HOLD, TIE, L1, L7, L10 | **High.** D is built on #2. |
| #3 the key is the founders' off switch | Hrafn's "for a Champion who died in the chair"; L8 | Medium |
| #4 merge speeds up | Stop 2's card (L12), E1 | Medium |
| #7 villains tear the render | L4 (the Loom made of villains) | Medium |
| #8 the core caps devices | Plan B, the Loom, D9b, L2, L3, L5 | **High.** D's post-game depends on which version of #8 r picks (A's P2/K4). |
| #9 shelters are batteries | HOLD's "doors open outward" | Low |
| #11 Kári as backup | TIE, Seam stop 3, L11 | Medium |

---

## 10. Protect these (the 5 best things in route D)

1. **The Seam, and where it sits** (beats 71 to 75, the placement table). After the Champion and before the core: the four's lines play straight, then get reread within 20 minutes in the same playthrough. Half-truths in four battles, whole truths in four stops. It's the strongest structural idea across the routes, and it works in a D-lite with no branches.
2. **Hrafn's "Ask me the right question and I'll answer it." / "It's a promise."** (beat 9b, paid off at beat 75). It costs three boxes in City 1, and it makes the Kyubey rule a visible promise. Worth taking into route A too, where Sól can ask the exact question in the post-game.
3. **The reversed prologue shot: Sól pulls the prototype from Hrafn's hands. "It's finished."** (beat 96). Cheap, visual, and the best line in the route. It works in any branch, and in A as well.
4. **Kári's knots as a wordless, UI-free tell on the model** (Global 3). Even with TIE cut, gold knots on Kári's strap are the best "players notice it themselves" detail in any route.
5. **D partly fixes A's critical T2.** The attentive player who solved the twist at 55% finally gets to act on it, and the key is still a player input with the bind motion. If r keeps A, this is the strongest argument for at least D-lite.

Also good, smaller: the per-ending boot-screen line under **Familiar**; Teo's crack; HOLD's ring of lights as the reverse of OPEN's; the honest cost table with a cuttable D-lite.

---

## Verdict (compared with route A)

Route D is worth offering r, but **as D-lite plus the Seam, not as the three-ending route it's written as.** The first 95% is route A with a few cheap seeds (9b, the knots, Teo), and the Seam is a real improvement: it keeps the four's lines, fixes A's critical "the attentive player is railroaded" problem (T2), and gives the death the chosen weight research says such endings need. Everything after the choice is where D breaks. Its three new rules make the person in the core unnecessary (L1), its post-game cure is blocked by a lie the mentor couldn't believe (L2) and collides with A's pending P2 fix (L3), the Loom is built from seven villains at the core (L4), and HOLD quietly turns "hold the world" into "fix the world, and keep your hero" (L6), which makes OPEN the bad ending and kills the dilemma (E1). The honest comparison with A: A's ending is braver ("your hero dies wrong"); D's Seam is better craft. The version I'd put in front of r is **"Half-open"**: the Seam happens, but only Ari and Kári reach you (the cost to **you**: the drain, Kári next). Sól is still decrypting the last page and arrives at the doors as they close. Your hero turns the key **knowing it kills them and believing it saves Kári and every Champion after**, and is still wrong about the world. That keeps canon's pillar ("every clue is true, the conclusion is wrong"), keeps familiar-you certain, gives the sacrifice a chosen weight, needs one ending, costs about A + 25 boxes, and turns Sól's "I was too late" into the post-game's strongest scene. If r wants real branches, ship OPEN and a HOLD rebuilt per L1 and L6 (Kári holds the throne, carried by legends), and cut TIE and the lighthouse board.
