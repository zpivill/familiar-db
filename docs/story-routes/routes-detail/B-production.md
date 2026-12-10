# Route B: The Villain's Name. Production plan (v2, 2026-12-10)

Draft for r. Nothing here is final. This plan expands `/tmp/story/routes/B-villains-name.md` (route v3, which already applies the round-2 critique `/tmp/story/critique/B-round2.md`) to the depth of the route A city files in `/tmp/story/cities/01..08`. v2 applies the round-3 critique (`/tmp/story/critique/B-round3.md`); see "Changes in v2" at the end. It plans **main B**, but the lean is now to ship **B-lite** (open question 1). Every piece that **B-lite** changes or drops carries a **`[lite: ...]`** mark.

**Tags.** `[C]` canon. `[P]` proposal. `[D#n]` route B's deviation (route file's deviation table). `[H#n]` stems from plot-hole pick n (r hasn't re-read them; B stands hardest on #1, #2, #3, #6, #8). `[N#n]` fixes new hole n. `[K#n]` A's small change, inherited. `[A:id]` the scene in the A city file this anchors to (for example `[A:R4b]` is City 1 scene R4b, `[A:Ky10]` Kyoto scene 10, `[A:Pr6.7]` Prague 6.7, `[A:Ci11]` Circle scene 11, `[A:PG-13]` post-game scene PG-13). **(solo)** = client-side or story-instance scene. **(V)** voiced, **(T)** text only. Voiced cast is only Sól, Kári, Hrafn, Ari, Wren; everyone else is text.

**Shot format** (the Story page's style): `{set, who, say, cap, fx, close}`. Sets that board.js doesn't have yet are marked `(new)`. Who ids: `you, sol, kari, mentor, champion, unbound, staff, fam:<id>`; new: `ugla (new)`, `retriever (new)`, `fam:ari-copy (new)`, `fam:unraveller (new)`.

---

## 0. Contradictions fixed in this plan

From the judge (`compare/judge.md` 3a and 3b), the consistency pass, and new ones I found when lining B up against the A city files.

| # | Source | Conflict | Fix here |
|---|---|---|---|
| 1 | Judge 3a-1 | B cites A's v2 post-game numbers ("A beat 71", "A's beat 75, moved here"). | Every A anchor is cited by city-file scene id (`[A:PG-13]` etc.), never by number. Sól's 40% is A's PG-13 (A v3 beat 76). |
| 2 | Judge 3a-8 | Tutorial order ambiguous. | = the City 1 file's P5: bind Senku first, then battle Murata with Senku. B adds only the slot decal. |
| 3 | Judge 3a-9 | A says the gold is gone after OPEN; B keeps the key. | Labelled `[D#12]`. Ceremony shot B19 below replaces A's shot 19 (grey bar): in B the device goes black, reboots, and the gold is still in it. |
| 4 | Judge 3a-15 | Hrafn's device: "League kit" (B v1) vs "old Kith prototype" (A) vs "test unit" (E). | One prop: A's white prototype with taped hinge and amber screen, from the League's first run. B adds one decal (the gold-glyph sealed slot). v2 drops the word "kit" everywhere: it sounds like "Kith" (critique 19). Dialogue says "prototype". The Unbound's amber devices in `[A:R7]` are the same run. |
| 5 | Judge 3b B-1 | "You hold the core forever and live, when Ari burned out": stated, never shown. | Shown: the **HOLDER LOAD** glyph line (A's static line 7, "HOLDER LOAD 94%" in the Prague maze) comes back on your device after the finale and visibly drops with each Knot anchored and as the region binds (section 3, After the finale). Ari's number was high because no one could anchor the Knots while the core skimmed. |
| 6 | Judge 3b B-2 | Hrafn's endgame bet looks reckless. | Hrafn's bet is made rational on screen: you now know turning the key as holder means you go with it, and nobody is left to catch it. One added Hrafn line at scene 92 (11 words). Kári gave Hrafn Ari's message ("I know. I read it."), so Hrafn knows you read it too. |
| 7 | Judge 3b B-3 | Why the public blame holds when Wren confesses live. | Shown: the Ward's broadcast shows your device's log as proof; Wren has no proof (Wren's device was seized in Kyoto) and is the Unbound leader the region blames for Hawaii. Crowd barks say so (scene 79). |
| 8 | Route vs voice rule | Route v3 voices Ugla, the lieutenant ("Yours. Hold tighter."), the shelter clerk ("Only if you let go."), the four, the Wardens, the streamer, retrievers. | All text only. Voice estimate redone in section 7. |
| 9 | Route vs `[A:Ci5]`, `[A:PG-2]` | Route B says the hallway circle is "the school's tradition, the same teacher" and Ari's hallway hook ends empty. A's lodge cork board shows five circled class photos in five schools (Hrafn's recruiting mark), and Ari's note is on the **cork-board copy**, not the hallway original. | Keep A's meaning of the circle and A's photo source. B keeps only the **brass plates** (the school's tradition: "OUR CHAMPION" under Ari; a blank plate under yours). The hallway keeps Ari's photo. |
| 10 | Route vs `[A:Pr6.7]` | A's aristocrat says "Their old Kith device couldn't hold it", and A proposes a rule-6 extension (a person's copy needs an un-skimmed thread). B cut "kits can't hold big data" (critique P1), and in B Kári binds familiar-Unraveller after the core is relit. | B's lines: "The Knot surged mid-stitch. Their thread snapped." / "They didn't let go. Neither did I." (T; v2 takes the softer confession, critique 26). B **does not take** A's rule-6 extension; the aristocrat's nightly tries fail on A rule 6 alone ("They never let anyone close."). The Revenant is never bound in B. |
| 11 | Route internal | Kith tower "fully lit" at beat 80 (before the core relights at 89), but the world-state table ties "fully lit" to relit. | World swaps key off the **quest step**, which the save already has. The tower lights at 80 and stays lit. No new world flag. |
| 12 | Route vs `[A:Ky15]`, `[A:Ci11]` notes | A's notes say Ari never learns about the key. | Labelled `[D#3]`: B's Ari learns a copy is loose (Kyoto) and that you carry it (Champion battle). |
| 13 | Consistency pass | B beat 60 lacks Hrafn's "Strong reading. Good."; B 74 lacks Sól's "pooled" line. | Hrafn's line kept (= A). Sól's line is **B's own** in v2: "The Knots pooled the pressure. Tie them, and the holder can carry it." A's "Tie them, it settles" would make B's rebuilt core pointless (critique 1). Deliberate split from A's settled line: needs a "Left for r" row in the consistency file. |
| 14 | `[A:Ci-shot 14]` | A's 60-second OPEN-wait line "...after the ceremony." means Ari will tell you later; B's Ari has decided not to. | B's wait line: Ari (V): "Go on." |
| 15 | `[A:Ky10]` | A: during the four seconds "only your static plays". B rule 5: Ward devices go black. | B v2: every Ward device's **UI** goes black for 4.0 s (yours too) while the festival audio keeps running, so it reads as "the surge fried the screens". The Unbound's prototypes stay lit. v1's total silence made the rehearsal the loudest beat in Kyoto and gave away "node off = dark + tear" (critique 26). |
| 16 | Round-3 critique 3 | v1's catch broke rule B1 ("Only if you let go."): Ari pulled the thread off you while you still held it. | B20b: your black device slips from your dissolving hand. **You let go**, without a choice, and Ari catches the loose end. |
| 17 | Round-3 critique 2, `[A:Pr6.12]` | v1's Ari read the key off your screen, but Hrafn looked at the same gold in Prague and saw nothing. | Ari never reads the gold. The sealed slot on Ari's prototype lights near the key, because only the **holder's** slot is live. Hrafn's slot stays dark. |
| 18 | Round-3 critique 4, rule B2 | Ward devices go black with the core, yet yours reboots at B30 and binds uncapped for two hours. | Rule: a blacked-out Ward device reboots into **LOCAL MODE** (no network, no skim). Shown at B30. Main B: Kith's tower is the *account* network, the core the *anchor* network. |
| 19 | Round-3 critique 9 | Goku "fades" at B26 but is in Ari's prototype at 69. | Goku goes back into the prototype with the standard recall flash. No familiar is ever shown dissolving. |
| 20 | Cross-route settled fact | v1 called the summit Knot "under the summit" and Act III "Kári's throne". | The Champion's chair is **the seat** everywhere: "under the seat", "Kári takes the seat". |
| 22 | Coherence check 1b, `[A:PG-21]`, A beat 79 | A: Gojo forms in the Knot under the seat. B puts Yhwach there with no label. | Labelled **`[D#15]`: the seat Knot's legendary is Yhwach; Gojo becomes a summit-road bind after the finale.** Scene 91, the after-finale binds and the 4.2 Yhwach row carry the tag. The D# table in `routes/B-villains-name.md` needs the same row. |
| 21 | City 1 clue C12 (`[A:R6]`), `[A:PG-10]` | v1 froze the lagoon post-game, reversing City 1's taught cause ("run colder since they built this place"). | A's warm lagoon and A's harbour-master line (critique 7). |

---

## 1. Summary

**What route B does to the player.** For six cities it is route A with about two dozen extra seeds, most of them a second long: a peeling sticker, a poster wall, a needle catching a released bond, a slot on the back of an old device, a screen that goes black for four seconds. At the ceremony the player turns the key exactly as in A and believes they won exactly as in A. Then the hall goes dark, the bond snaps, the player's hand opens, and Ari catches the loose thread with a device the player was shown seven times. The player survives, reads the truth secondhand through Kári's face, and is named on air, truthfully, as the one who shut the core down. The post-game is played as themselves, the most hated Keeper alive, anchoring Knots while the Ward rebuilds the core around Kári. It ends with the player beating Kári and tying the key shut inside their own bond: they hold the world, under the villain's name, and nobody thanks them. After the credits, the world's story about them becomes a familiar that only Kári can bind, and Kári gives it to them.

**Playtime vs route A.**

| Part | A | B | Delta |
|---|---|---|---|
| Prologue to Prague (cities 1-6) | as city files | + seeds | about +8.5 minutes (Ugla scene 3, Kyoto blackout and catch 1, Ari's page 0.5, Ari on the steps 0.5, shelter needle 1, sticker 0.5, Prague lines 1, small shots 1) `[lite: about +5.5]` |
| Circle and ceremony | about 6 min + OPEN wait | about 7 min + wait | +1 minute (the catch) |
| Post-game critical path | about 4.5 h (as Kári) | about 4 h (as you) | -0.5 h: four required Knots instead of six, no avatar swap. Act I 30 min (v2: two battles in it, the first about 8 minutes after the catch), Act II 2.5 h, Act III 30 min, Act IV 20 min. |
| Full post-game | 10-12 h | 10-12 h | 0: optional Knots, exhibition rematches, echoes |

**Mood curve (post-ceremony only; cities 1-6 = A).**

| Stretch | Mood | Why |
|---|---|---|
| Ceremony to the catch | Triumph, then terror, then a hole | The wrong fanfare; the dark; "Not this time." |
| Act I (69-75) | Numb, then shame, then one warm door | The broadcast, the closed doors, Viti's light. |
| Act II (76-82) | Hunted adventure, grief underneath | Legendaries finally hold; posters with your face in every city. |
| Kári accepts (79b) | Betrayed, then understanding | Kári knows the cost and takes it anyway. |
| The blank (80) | Cold | Your name was a clause. Sól signs under it. |
| Act III (89-92) | Dread | The core relights; Kári starts to look like Ari. |
| Act IV (93-100) | Grim resolve, then quiet | STITCH; "Nobody needs to climb anymore."; the gift on the hill. |

**B-lite in one line.** Drops the Kith/Ward split `[D#1]` and Ugla `[D#2]`: Sól's beat-7 line says "people", the Kith tower stays dark, no "U.", and the blank with your name sits in the Ward's own charter (scene 80-lite). Everything from the key turn on is the same.

---

## 2. Per-city delta tables (shared chapters)

Each row: the A scene it changes, what B adds, exact lines, shots, tags, and the B-lite mark. Anything not listed is A's city file unchanged.

### 2.1 Prologue and City 1, Reykjavík (`cities/01-prologue-reykjavik.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| P1 Class photo | A brass plate under Ari's circled photo: "OUR CHAMPION". (The circle is A's, unexplained.) | none | `{set: school, who: [], close: true, cap: "OUR CHAMPION."}` | `[P]` | same |
| P5 Tutorial | Hrafn's white prototype, from the League's first run. As Hrafn turns it to bind, the camera passes its back for 1 s: a sealed slot with a small gold glyph, **dark** (Hrafn isn't the holder; see Ci11). Bind order = A (Senku first, then Murata). **If prologue A stays:** as written. **If E's prologue is picked:** the same 1-s pass, on E's beat where Hrafn binds Senku before the nameless stray; nothing else changes. | none | `{set: hill, who: [mentor], close: true, fx: [thread], cap: "An old prototype. A sealed slot."}` | `[D#11][H#8][H#3]` | same |
| T1 Montage | Ticker: "KITH DEVICES BLAMED FOR TEARS. KITH SHUT DOWN BY EMERGENCY ORDER." A crowd tears a Kith sign off a shopfront (3 s). | ticker text only | `{set: montage, who: [], fx: [tear], cap: "KITH SHUT DOWN BY EMERGENCY ORDER."}` | `[D#1]` | same (in lite, Kith is already a shell) |
| T2 Breaking the promise | The free device's Ward sticker has a peeling corner. In the inventory's 3D view you can turn it: a Kith logo underneath. The first time you open the view, Sól leans in. | Sól (V): **"Same device. Same company. New logo."** (6) | `{set: booth, who: [sol, you], close: true, say: [[sol, "Same device. Same company. New logo."]]}` | `[D#1][P]` step 1 of r's chain | **swap:** "Same device. Same people. New logo." Record both takes. |
| R4a Krusty Krab | The villain wall beside the shop: "KITH DID THIS", Kith's board of four faces; the fourth scratched but recognisable (round glasses, a pencil behind one ear: Ugla; v2 drops v1's grey streak, which is Ari's drain tell). | SpongeBob (T), sweeping: "Nobody's buying Kith Krabby Patties anymore." Starts SQ-B1. | `{set: krusty, who: [fam:spongebob], cap: "KITH DID THIS."}` | `[D#10]` | **swap:** fourth face fully scratched out |
| R4b Shelter | After the clerk's A lines, re-homing is shown as the bind played backwards: you press RELEASE, the gold bond line leaves your device and the clerk's Ward "needle" catches it mid-air. Then a reply prompt. | Prompt: "Can anyone take mine?" Clerk (T): "Only if you let go." Clerk (T): "Every one of them is still helping." (A line, kept last) | `{set: booth, who: [staff, you], fx: [thread], cap: "RELEASE. The needle catches it."}` | `[D#11][H#9]` rule 4 | same |
| R7 The glimpse | A's shot 4 (amber device) now also shows: no Ward sticker on any of the herders' devices. | none | (A's shot, one texture) | `[D#11]` | same |
| R8 Gatehouse | The quest log's past-tense voice (Sól's record) runs from here, no header. | none | none | `[P]` | same |

Voiced boxes added in City 1: **1** (Sól's sticker line).

### 2.2 City 2, Hawaii (`cities/02-hawaii.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| H10 The Ward blames the Unbound | Behind Ari at the photo op, locals paste a fresh "KITH DID THIS" poster. Ari glances at its **date line** ("patch day") for one beat, not the name: Ari is counting days on the core, not doubting Kith (critique 27; Ari never knew about the vents). A news caption under the feed. | Caption (T): "Champion: 'Rough week.'" | `{set: tv, who: [champion, fam:goku], cap: "Ari reads the date. One beat."}` | `[D#10][H#2]` | same |
| H10 | Ari's device on the lectern is the scuffed League prototype, no sticker. No line, no close-up. | none | in the wide | `[D#11]` | same |
| District 4 | One villain-wall poster on the market terrace (no new scene). | none | none | `[D#10]` | swap face |

Voiced boxes added: **0**.

### 2.3 City 3, Cape Town (`cities/03-cape-town.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| 5 The update | Patch notes' last line, small print: "build KTH-3.0". | (T) "build KTH-3.0" | (A's card) | `[D#1]` | same (read as "lazy rebrand") |
| 9 The Champion at night | Ari's device on the grass is a League prototype: scuffed, older, no sticker. In its corner, a thin steady **white line**. Its static still hisses (A, rule 8); the white line is the label. Optional prompt "Old device?" after A's tallied pick #3. | Ari (V): **"League prototype. First one they made. I never let them swap it."** (12) · Ari (V), before you can ask about the line: **"Don't worry about that one."** (5) · Ari (V), sitting down heavily: **"Somebody hit the node in Hawaii. I felt it."** (8) | `{set: yard, who: [champion], close: true, fx: [static], cap: "A white line in the corner."}` · `{set: yard, who: [champion], close: true, cap: "A sealed slot. The same glyph, dark."}` (as Ari pockets it) | `[D#11][D#13][H#2]` | same |
| 9 | A's line "Launch noise. You'll get used to it." is kept, after the white-line line. | | | | |
| 14 Arena | A villain-wall poster at the cableway base. | none | none | `[D#10]` | swap face |

Voiced boxes added: **3** (Ari).

### 2.4 City 4, Akihabara (`cities/04-akihabara.md`). Step 2 of r's chain

This is the one shared city with a new scene. `[lite: drop 4.5b entirely; 4.5 = A]`

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| 4.2 Arrival | Kith's tower is not quite dark: one lit window near the top, visible from the whole district, never commented on. | none | `{set: (new) skyline, who: [], cap: "One window still lit."}` | `[D#1]` | **drop** (tower dark = A) |
| 4.5 Kith HQ | A's lobby is kept whole (noticeboard, v1.0 PENDING, Sól's drawing). The service lift's night tech is still a Ward guard. **Before** the lift, the side door with a working light leads to **4.5b**. | | | | |
| **4.5b Ugla** (new, solo) | See full script below. | | | `[D#2]` | **drop.** Baymax becomes a wild stray in the dark server hall, bindable (Tech/Neutral, pre-mid), still dusting racks. |
| 4.8 The proof | v2: **no "U." on this page** (v1 put Kith's countersignature on the page that proves Kith was framed, which spoiled step 3 at 55%; critique 11). "U." now appears only on the forwarded alert at 4.11, where it reads as concealment, not co-authorship. No margin note change (A's "Centre first" kept). After A's "We were right. They opened them.", Sól says step 2. | Sól (V): **"Kith didn't do it. The Ward did, and played the hero."** (11) · Ugla (T), from the door, very quietly: "Now you know who the villain is." | `{set: vault, who: [sol], close: true, say: [[sol, "Kith didn't do it. The Ward did, and played the hero."]]}` | `[D#1][D#2]` step 2 | **swap:** no "U.", no Ugla. Sól (V): "Kith took the blame. Kith's own people did it." |
| 4.11 Hrafn deletes the alert | The pop-up's header reads "forwarded by: U. (KTH ops)". The only "U." before scene 80. | (T) header only | (A's shot) | `[D#2]` | **drop** (A's header) |
| 4.13 Ari's broadcast | The white line is visible on Ari's prototype for anyone who freezes the frame. Ari's off-mic "Five months. Feels like ten years." = A. | none new | (A's shots) | `[D#13]` | same |

#### 4.5b Ugla `[P][D#2]` (solo) `[lite: drop]`

- **When:** evening, after the lobby. **Where:** a side room off Kith HQ's lobby, behind a door with a working light: a small office and a server aisle. **Who:** you, Sól, Ugla, Ugla's Baymax.
- **What we see.**
  1. A tired engineer in a Kith hoodie, round glasses, a pencil behind one ear. Players who looked at the villain wall can match the face.
  2. Baymax dusting server racks with a cloth, slowly, rack by rack. He waves. Familiars are never shown scared; Baymax is pleased to see anyone.
  3. On Ugla's desk: a mug, a phone, a stack of Ward patch notes with "KTH" circled in pen.
  4. Ugla taps a terminal and the service lift light turns green.
- **Lines (all text; 4 boxes)**
  - Ugla (T): "Kith's closed. I'm the light someone forgot to switch off."
  - Sól (V): "Then why are you still here?"
  - Ugla (T): "We built toys. They opened the doors. Then they blamed us."
  - Ugla (T), at the lift: "They never even changed the passwords."
- **Shots**
  1. `{set: (new) kith-office, who: [ugla (new), fam:baymax], cap: "One lit room in a dark tower."}`
  2. `{set: kith-office, who: [ugla], close: true, cap: "\"We built toys. They opened the doors.\""}`
  3. `{set: kith-office, who: [sol, you], fx: [node], cap: "The lift light turns green."}`
- Voiced boxes: 1 (Sól).

Voiced boxes added in Akihabara: **2** `[lite: 1]`.

### 2.5 City 5, Kyoto (`cities/05-kyoto.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| 8 Lanterns | Kestrel is on the forecourt among the lure-carriers, a scuffed prototype on their belt. | none | in the wide | `[D#11]` | same |
| 10 The four seconds | Replaces A's sound rule. When the node dies: **every Ward device's UI goes black** for exactly 4.0 s, yours included (screen dead, static icon gone, static audio gone). **The festival audio keeps running** (drums, crowd, the tear's crackle), so the blackout reads as "the surge fried the screens", not as a set piece. The Unbound's prototypes stay lit. The tear stays in shot, never the focus (A's rule). Then the stitch beat (below). Then A's freeze. | none | see below | `[D#11][N#1][H#7]` rule 5 | same |
| 10 (added beat, 2 s slow motion) | Framed **away from the torn street** (the tear is behind the camera; v2, critique 26). A Seireitei Keeper is mid-bind on a stray at the forecourt's edge. Their device goes black mid-stitch; the half-tied gold thread whips free across the street. Kestrel catches it with a prototype, finishes the stitch, and as the node snaps back on, releases it; the Keeper's rebooted device catches it. | Kestrel (T): "Yours. Hold tighter." | `{set: (new) festival, who: [staff], fx: [thread, tear], cap: "A half-tied thread whips loose."}` · `{set: festival, who: [unbound], close: true, fx: [thread], say: [[unbound, "Yours. Hold tighter."]]}` | `[D#11][H#9]` rules 4, 5 | same |
| 11 The hand-off | Your device reboots with a chime one frame before "Takemichi used Handshake Leap!" (the key passes as data into a live Ward device). The node is back by then, so the reboot lands on the network, not in LOCAL MODE (rule B2, v2). | none | (A's) | `[H#1]` | same |
| 12 Wren taken | As the freeze closes on Wren, a folded page falls from Wren's coat and skids across the stones. | none | `{set: festival, who: [], close: true, cap: "A folded page skids across the stones."}` | `[D#3][H#3]` | same |
| **12b Ari's page** (new, 15 s, solo) | While the guard waves you out, across the floor Ari walks down from the dais, looks at the frozen villains, at the node, at you. Then bends, picks up Wren's page, unfolds it. Insert, Ari's view: the gold glyph from Ari's own slot, a serial, a stamp **"COPY TAKEN"**. Ari folds it and pockets it. | none | `{set: festival, who: [champion], cap: "Ari picks up Wren's page."}` · `{set: festival, who: [], close: true, fx: [thread], cap: "COPY TAKEN."}` | `[D#3][H#1][H#3]` seed 5 | same |
| **12c Ari on the steps** (new, 20 s, solo, no line) | As the guard walks you out, Ari passes you on the forecourt steps going the other way. Ari stops, bends, and hands back your badge case, which fell in the freeze. One look, held a beat too long. Ari walks on. Ari's only face-to-face beat between Cape Town and the Champion: it makes the catch grief, not surprise (critique 21). | none | `{set: festival, who: [champion, you], close: true, cap: "Ari hands back your badge case."}` | `[D#3][P]` | same |
| 15 "Held securely." | Ari's look into the lens = A. Added: Ari's free hand rests on the coat pocket where the page is. | none | (A's) | `[D#3]` | same |
| 17 The wrong theory (the gold toast, ex-14) | For one frame when the gold first shows in your static, the flecks gather into the glyph (Hrafn's prototype, Ari's slot, Wren's page). | none | `{set: ryokan, who: [], close: true, fx: [static, thread], cap: "(one frame) the glyph"}` | `[H#1]` | same |
| 17 The wrong theory | After Sól's A lines, your starter, beside you on the futon, says your top tallied pick back in a speech bubble (T): "We stop them." / "I'll win." / "Trust me." | starter bubble (T) | `{set: ryokan, who: [fam:starter], close: true, cap: "It says your words back."}` | `[P]` copy-rule seed | same |

Voiced boxes added: **0**.

### 2.6 City 6, Prague (`cities/06-prague.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| 6.1 The split | Sól's record changes voice from here: Prague entries are short and end "(You told me this later.)". | quest-log text | none | `[P]` | same |
| 6.6 Hellsing Manor | In the trophy case, a League prototype with an open, empty slot, label: "returned". | (T) label | `{set: (new) manor, who: [], close: true, cap: "\"Returned.\""}` | `[D#11]` | same |
| 6.7 Down into the castle | Replace A's line "Their old Kith device couldn't hold it. They didn't let go." with B's line. Cut A's rule-6 extension note. Add the aristocrat's lines after "They never let anyone close." | Aristocrat (T): "The Knot surged mid-stitch. Their thread snapped." · Aristocrat (T): **"They didn't let go. Neither did I."** (v2: the softer line from v1's open question 7; the aristocrat is still holding on to the rival, and the catch is no longer spelled out) · Aristocrat (T): "I let them swap mine." | `{set: (new) castle, who: [staff], close: true, cap: "\"Neither did I.\""}` | `[D#11][N#2]` seed 6 | same |
| 6.10 The arena | Prague's villain wall in the Old Town square on the way in: Kith's faces faded, older names under them, and one **blank slot**, scraped clean. | none | `{set: (new) oldtown, who: [], close: true, cap: "One slot scraped clean."}` | `[D#10]` | same (swap face) |
| 6.11 Charles Bridge | After Kári's A lines, as Kári turns away, a trend-era trading card falls from Kári's device case: Ari's rookie card. Kári snatches it back. Starts SQ-B4. | none | `{set: bridge, who: [kari], close: true, cap: "Ari's rookie card."}` | `[P]` | same |
| 6.12 The hug | = A, including Hrafn (V): "Strong reading. Good." | none new | (A's) | `[H#1]` | same |

Voiced boxes added: **0**.

### 2.7 The summit road and the Circle (`cities/07-circle-ending.md`), up to the ceremony

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| 3 The rim | = A ("Nothing answers." on the human-looking strays). | | | `[N#2]` | same |
| 5 The lodge | The cork board of five circled class photos = A (Hrafn's pattern). | | | | same |
| 10 Antechamber | = A: a white coat at your bag. (Ari leaves the cork-board photo with A's note.) | | | `[K7]` | same |
| 11 The Champion (before) | Shot 3 changes: Ari's prototype on their belt shows the white line as well as the hiss. | | `{set: (new) hall, who: [champion], close: true, fx: [static], cap: "The white line. Always there."}` | `[D#13]` | same |
| 11 (battle, Ari's third turn) | Your gold flecks flare (the key near the core). v2: **Ari never reads your screen** (Hrafn looked at the same gold in Prague and saw nothing; critique 2). Instead the sealed slot on Ari's prototype **lights gold through the casing**: the slot is live only on the **holder's** device, built for the holder's last day, and it wakes when the key comes near the core. Ari looks down at the slot, then up **at you**, not at your screen. Ari covers the mic with one hand and mouths the question: no audio, subtitle only. Then, hand off the mic, for the camera, voiced. Ari fights on at full strength (no forfeit, A's rule). Hrafn's prototype has the same slot, but Hrafn isn't the holder, so it stays dark (P5). **If pick #1 stays** (Hrafn never knows about the key): as written. **If pick #1 changes** (Hrafn knows): add one shot of Hrafn on the balcony seeing Ari's slot light and saying nothing; Prague's "Strong reading. Good." then reads as knowing, and is still true. | Subtitle only: *"Where did you get that?"* · Ari (V): **"Never mind. Keep going."** (4) | `{set: hall, who: [champion], close: true, fx: [gold], cap: "The slot on Ari's prototype lights up."}` · `{set: hall, who: [champion], close: true, cap: "*Where did you get that?*"}` | `[D#3][H#1][H#2]` seed 7 | same |
| 11 (after) | A's shots 2-3 become: Ari's static stops **and the white line goes out**; your static jumps **and the white line appears** on yours. Through the hall's glass, a thin tear opens on the summit road and scars over (no line). After A's "Not here.", one more line. Ari doesn't leave; while you heal, Ari types on the prototype and doesn't send it. | Ari (V): "Not here." (A) · Ari (V): **"After the ceremony. Please."** (4) | `{set: hall, who: [you], close: true, fx: [static, gold], cap: "The white line moves to you."}` · `{set: hall, who: [champion], close: true, cap: "Ari types. Doesn't send."}` | `[D#3][D#13][H#2]` | same |
| 12 The interval | = A. | | | | |

Voiced boxes added: **2**.

---

## 3. Full event scripts for the divergent chapters

### Chapter 10. The ceremony and the catch (solo place)

Built on the Circle file's section 6 shot list. **Part A** keeps A's timings, with four changes. **Part B** diverges after shot 15.

#### Scene 64. The ceremony `[C][P][D#3]` (changes to A's Part A)

- **Shot 1b (new, 3 s, after A's shot 1):** `{set: hall, who: [], fx: [core], cap: "The hall's lights hang from the core."}` The light rig's cables climb into the core's frame. Establishes that the hall's lights run on the core (critique P12).
- **Shot 3 changes:** Ari is not sitting on a step. Ari stands at the dais edge, coat over their shoulders, prototype in hand, Goku beside them facing out.
- **Shot 7b (new, 6 s, as Hrafn steps down):** Hrafn passes Ari, quietly. Off-mic.
  - Hrafn (V): **"Ari, you're done. Go and rest."** (6)
  - Ari (V): **"I'll stay for this one."** (5)
  - Hrafn lets it go (Hrafn knows nothing about the key `[H#1]`). Ari takes a place one step behind the dais.
  - `{set: hall, who: [mentor, champion], close: true, say: [[mentor, "Ari, you're done. Go and rest."], [champion, "I'll stay for this one."]]}`
- **Shot 11 changes:** when you step onto the dais, Ari steps up behind you, one step back.
- **The OPEN wait (A's table), 60 s line changes:** Ari, from one step behind, quietly (V): **"Go on."** (2) `[D#3]` (Ari decided for you.)
- Hrafn's three ceremony lines, Sól's point at the core, Kári's look: all = A.

#### Scene 65-68. OPEN, the dark, the catch, from outside (replaces A's Part B and Part C)

| # | Time | Len | Shot | Sound | Text / line | Tags |
|---|---|---|---|---|---|---|
| B15 | T+0:00 | 2 s | **The press.** `{set: hall, who: [you], fx: [thread]}` You flick the device open and draw the gold thread up like a sword. **The motion stops there.** No stitch. For the first time all game the third step doesn't come. | Fanfare swells to its peak; static screams under it. | none | `[C][P][N#7]` motion |
| B16 | T+0:02 | 3 s | `{set: hall, who: [], fx: [thread, node]}` The thread runs into the core like a seam; gold lines race round the ring. | Fanfare peak. | none | `[C]` |
| B17 | T+0:05 | 2 s | **The core goes dark.** The light simply stops. The light rig dies with it: **the hall goes black**. Every Ward device in the hall goes black at once, yours too: the screen you've watched for twenty hours is glass. The broadcast cameras' red lights go out. | **Hard cut to silence.** | none | `[C][D#11]` rule 5 |
| B18 | T+0:07 | 4 s | `{set: hall, who: [you], close: true}` Your face, lit only by the dying gold in the core. Relief. Your hero smiles, small. **Canon's ignorance, at full strength.** | Silence. | none | `[C]` |
| B19 | T+0:11 | 2 s | UI: your device is **black**. No meter, no bar. (Replaces A's grey bar.) | Silence. | none | `[D#12]` |
| B20 | T+0:13 | 4 s | **The snap.** `{set: hall, who: [you], fx: [thread, shake]}` A gold thread whips from your chest toward the dead core and pulls. Your hero lifts off the glass, dissolving at the edges into thread and light (A's dissolve, Mild/Moderate). | Silence; one low tone under it. | none | `[H#3]` rule 3 |
| B20b | T+0:17 | 1 s | **Your hand opens.** `{set: hall, who: [you], close: true, fx: [thread], cap: "Your hand opens."}` Your dead, black device slips from your dissolving fingers. No choice, no prompt, no line. **You let go.** The thread loosens off you: still running from your chest, but nobody is holding it now. Pays off R4b's rule ("Only if you let go.") literally, and inverts the aristocrat's "They didn't let go." (6.7). | Silence; the device's clack on the glass. | none | `[D#3][H#9]` rule 4 (B1) |
| B21 | T+0:18 | 1 s | `{set: hall, who: [you], fx: [thread]}` **A few gold threads tear off you** and fly up into the dead core. No line. | Silence. | none | `[N#2]` seeds 99 |
| B22 | T+0:19 | 2 s | `{set: hall, who: [champion, sol, kari], fx: [thread]}` One screen in the hall is still lit: **Ari's prototype** (off the network, so the dead core can't black it out). Its glow and the whipping thread are the only light. Wide enough to show who is close enough to see: Sól (front row), Kári (fifth place) and **the four** on the dais. The crowd beyond is dark. | Silence. | none | `[D#11]` rule 5 |
| B23 | T+0:21 | 3 s | `{set: hall, who: [champion, you], fx: [thread], close: true}` Ari steps in and catches **the loose end** with the prototype: **flick, draw, stitch**, the bind the player has done hundreds of times, played once more by someone else. | Silence. A single soft chime, the bind chime. | none | `[D#3][H#9]` rule 4 |
| B24 | T+0:24 | 2 s | `{set: hall, who: [you]}` With nobody holding your end, the thread leaves you for the one who is. Your hero drops to the glass, whole. | Silence. | none | `[D#3]` |
| B25 | T+0:26 | 3 s | `{set: hall, who: [champion], close: true, say: [[champion, "Not this time."]]}` Ari, to you. | **The only sound in the scene.** | Ari (V): **"Not this time."** (3) | `[D#3]` |
| B26 | T+0:29 | 5 s | `{set: hall, who: [champion, fam:goku], fx: [thread]}` Ari dissolves into gold thread and light, no body, no pain. Goku stands guard over the place where Ari was, facing out. Then the falling prototype recalls Goku with the **standard recall flash** players see after every battle (v2; no familiar is ever shown dissolving, critique 9). The prototype skids across the stage with Goku inside it; Kári picks it up at 69. | Silence. | none | `[D#3]` rating |
| B27 | T+0:34 | 3 s | `{set: hall, who: [fam:starter, you]}` Your starter stands over you, facing out, the way Goku stood over Ari. Never scared. | Silence. | none | `[C]` |
| B28 | T+0:37 | 2 s | Black. | Silence 2 s. | none | |
| B29 | T+0:39 | 8 s | `{set: (new) map, fx: [thread]}` Sól's map, full frame (= A's shot 29): the six arena dots go dark in a ring, Fray marks bleed out from each line; the lighthouse dot stays lit. | Paper, wind, a low note. | none | `[C][N#8]` |
| B30 | T+0:47 | 5 s | `{set: hall, who: [you], fx: [static, thread], cap: "LOCAL MODE"}` Back on you, on the glass. Your device, where it fell, **reboots**; you pick it up. Under the boot logo: **LOCAL MODE** (no network to come back to; rule B2). The static **roars**, gold flecks still inside it. **No white line.** | Static roar returns: the first sound since Ari's line. | none | `[D#12][D#13]` |

- **No credits here** (credits come at 98). No title drop (FAMILIAR is the last card's job).
- **Who saw what** (critique P12, round 3 #8): the League saw a gold flash in a dark hall, then the Champion gone. You, Sól, Kári and the four saw the catch. The four say nothing, which is what spares do (their scene-90 lines show they know).
- **Ari dies by rule 3 alone** (critique P1): a snapped bond has nothing on the other end, so its catcher carries all of it. Ari thought the switch was good and only the cost was wrong. Ari could catch only because you let go (rule B1).
- **Boxes in the whole ceremony:** Hrafn 3 + 1, Ari 1 + "Go on." (if the player waits) + "Not this time." = **6-7** (A: 3-4).

---

### Chapter 11. Post-game, as you

**Post-game systems (B's versions of A's section-1 systems).**

1. **You keep your own box.** No avatar swap, no second tab. Kári's post-game team lives in Kári's NPC data, not the save.
2. **The static roars** (vents uncontrolled), gold flecks still in it `[D#12]`. Works as A's compass in Knots. **LOCAL MODE** (v2, rule B2, critique 4): a Ward device blacked out by a dead core reboots off the network. It keeps its box, binds and battles; it has no skim and no network. Boot line "LOCAL MODE" and the app pop-up "Network unavailable." until 89. **If pick #8 stays** (the core skims every bond): LOCAL MODE is why Threads are uncapped until 89. **If pick #8 changes** (the cap is a Ward policy, not a skim): LOCAL MODE still explains the reboot; the uncapped Threads then come from the policy server being dark. Main B only: Kith's tower runs the **account** network (logins, the dex sync); the core is the **anchor** network. The lit tower at 80 brings accounts back, not the skim. `[lite: no tower network; nothing to explain]` Boot screen: "Familiar v0.9.1" until the core relights (89), then **"Familiar v1.0"** after the stitch (94). (A sets v1.0 at the start of the post-game; B moves it to the end, because the device only becomes "finished" when the key is tied.)
3. **Story binds** = A's (`[A]` section 1 system 3): legendaries unravel at 0 HP and you stitch. Before 89 the core is dead, so Threads are uncapped `[H#8]`. Between 89 and 94 the cap is back (Yhwach "Not yet."). After 94 your binds are clean `[D#14]`.
4. **The map is the quest log** = A, plus Sól's notebook pages from 74.
5. **Hostility, rated Mild.** Posters, closed doors, glares, text barks. Shops always serve you. No mob, no thrown objects, no hiding. In-game text says "lost" and "gone", never "killed". Barks quote your **public** words (your tallied pick, as reported); Sól quotes your real ones. **On-screen documents: 3 lines max** (v2, critique 17); longer pages are optional reads (sit to read).
6. **Retrievers** (Ward Keepers with needles): v2 keeps only the **two scripted retriever fights** (71, and the ambush at your third Knot). No patrols in every city (critique 36). They appear on posters and in barks until 89.
7. **Levels** match A's Knot curve (section 4).
8. **Route rule box** (v2, critique 1 and 10): **"The core holds the vents. Tied Knots lighten the holder."** Binds pay the core its share (the skim); anchored Knots are what make the load bearable. Sól teaches it at 74; HOLDER LOAD shows it after 94.
9. **Knot count** (settled, matches A's `cities/08-postgame.md`): **seven Knots**: six city Knots (Kyoto's holds two legendaries, Sukuna and Aizen) plus the Knot **under the seat**. The map shows six red tangles until 89, then the seventh under the seat. B requires four city Knots before the finale; any number shown to players counts out of these seven.

#### Act I: The name (about 30 minutes)

##### Scene 69. Two notes `[P][K7][D#7]` (solo)

- **When:** straight after B30. **Where:** the ceremony hall under emergency lights, then the antechamber. **Who:** you, Kári, Sól (at the hall's edge), the four (silent, at the dais), Hrafn (on stage, back turned, on a phone).
- **Shots**
  1. `{set: hall, who: [you, fam:starter], fx: [static], cap: "Emergency lights. The hall is half empty."}`
  2. `{set: (new) lodge, who: [you], close: true, cap: "A photo you never saw go in."}` The antechamber bench: in your bag, the cork-board copy of the old class photo, Ari circled, one corner torn (= `[A:PG-2]`).
  3. `{set: lodge, who: [], close: true, cap: "Ari's handwriting."}` The back of the photo.
  4. `{set: hall, who: [kari], fx: [thread], cap: "Kári kneels where Ari stood."}` Kári holds the prototype. Its screen is lit: an unsent message.
  5. `{set: hall, who: [kari, you], close: true, cap: "You read it over Kári's shoulder."}`
  6. `{set: hall, who: [kari], close: true, cap: "\"The holder goes with the bond.\""}` Kári thumbs the slot open; the engraving.
  7. `{set: hall, who: [kari], cap: "Kári keeps the prototype. Walks away."}`
- **Lines**
  - v2 swaps which note is voiced (critique 16): the route's moral core is heard, and A's photo note becomes text the player can reread in the bag.
  - Ari's photo note (**text**, = A's PG-2 three lines): "The title is the core. It drains whoever holds it." / "When you beat me, it moves to you." / "I'll tell you everything after the ceremony."
  - The prototype's unsent message, **voice-over** as Kári reads it, Ari (V): **"I had the lock. Never the key."** (7) / Ari (V): **"If I told you, you'd stop."** (6) / Ari (V): **"So I'll be one step behind you."** (7)
  - The rest of the message (on-screen text, 3-line cap): "My slot lit. You carry their off switch." / "It takes whoever holds the title." / "Don't let them give it to anyone else."
  - Engraving (T): "For the holder's last day. The holder goes with the bond."
  - The prototype's last log line, under the message in shot 5 (T) `[P]`: "BIND: [your name]. RELEASED." Nobody comments (theory hook, section 9.2 #12).
  - Kári: no line. Not angry yet; empty. Kári keeps the prototype, and Goku inside it.
- **Boxes:** 3 voiced (Ari VO, new), 8 text (v1: 8).

##### Scene 70. The broadcast `[P][D#8]` (solo: plays on your device and the summit screens)

- **When:** within the hour (the Ward helicopter has flown Hrafn down from the summit), as you reach the summit gatehouse. **Where:** a generator-lit room in Akihabara (Akihabara is dark), on every screen. **Who:** Hrafn on air; you watching.
- **Shots**
  1. `{set: tv, who: [mentor], cap: "The Ward, live. One lamp."}`
  2. `{set: tv, who: [you], close: true, cap: "Your class-photo face."}`
  3. `{set: tv, who: [], cap: "Device log: KEY SOURCE. Your device's serial."}` The proof card. `[judge B-3]`
  4. `{set: tv, who: [mentor], close: true, say: [[mentor, "Ari is gone."]]}`
  5. `{set: tv, who: [you], cap: "THE UNRAVELLER"}` the ticker, within the hour.
- **Lines**
  - Hrafn (V): "The core held the vents. Tonight it was shut down." (10)
  - Hrafn (V): "Our new Champion shut it down." (6)
  - Hrafn (V): **"Ari is gone."** (3)
  - Hrafn (V): "We can't undo it. We can still hold the world. Keep binding." (12)
  - Ticker (T): "THE UNRAVELLER: NEW CHAMPION SHUT DOWN CORE".
- Every word is true. It omits the drain, the key's origin and the catch.
- **Boxes:** 4 voiced.

##### Scene 71. Escape from the summit `[P]` (solo instance)

- **When:** straight after. **Where:** the summit road, crossing 6. **Who:** you, two retrievers, Sól.
- The first real fight after the catch, about 8 minutes after it (critique 15). It is lose-proof, so the next one (75) is the first that can be lost.
- **Shots**
  1. `{set: (new) summit-road, who: [retriever (new), retriever], cap: "Ward retrievers. Needles out."}`
  2. Battle (section 4).
  3. `{set: summit-road, who: [sol], cap: "Sól, with the paper map."}`
- **Lines**
  - Retriever (T): "Hand over the device. It goes in a vault."
  - Retriever (T), after losing: "Can't pull your familiars. Only if you let go." (the shelter's rule, from the other side)
  - Sól (V): "I gave you the map." (5)
  - Sól (V): **"We did this. Not you. We."** (6)
  - **Tallied pick** (text reactions; each is now a little wrong):
    - "We stop them." → Sól (T): "We did. That's the problem."
    - "I'll win." → Sól (T): "You did. Look down there."
    - "Trust me." → Sól (T): "I do. They won't."
- **Boxes:** 2 voiced.

##### Scene 72. The seventh city, seen with the truth `[H#10][N#1]` (solo, **playable walk**, about 2 minutes)

- v2 (critique 15): not a 20-second hold. You **walk** the summit road down with Sól beside you, free camera. At the rim bend the dead city is in view; further down, Reykjavík shows a ring of new Fray glow around its dark arena. Strays from the summit road's table stay away (static roar), so the walk can't stall. No one speaks.
- `{set: (new) rim, who: [you, sol], fx: [tear], cap: "Site 7. Six times over."}` (the one framed shot, at the bend; the camera returns to you after 3 s)
- **Boxes:** 0.

##### Scene 73. Home `[P][N#8]` (per-player overlay)

- **When:** night. **Where:** hometown square, school hallway, lighthouse. **Who:** you, your starter, neighbours (no lines), Viti.
- **Shots**
  1. `{set: school, who: [], close: true, cap: "A blank brass plate."}` Your class photo is up beside Ari's, **not circled** (v2: nobody in your school would draw Hrafn's recruiting mark; critique 13). Under Ari's: "OUR CHAMPION". Under yours: a new brass plate, **blank**.
  2. `{set: yard, who: [you, fam:starter], cap: "Doors close as you pass."}` Your starter walks half a step ahead, calm.
  3. `{set: house, who: [], cap: "UNRAVELLER"}` the hometown villain wall: **your** face pasted over Kith's, and the header swapped too: "KITH DID THIS" becomes **"UNRAVELLER"** (v2, critique 30: kids would read "you are Kith").
  4. `{set: (new) lighthouse, who: [], cap: "One door open."}`
- **Lines**
  - Hostile barks (T, two shown at random): "That's them." / "Said 'We stop them.' Look what stopped." (tally variant) / "Don't."
  - Viti (T): **"Light's on. Come in."**
  - Familiar-Ari, once it exists (75), waves at Viti every time you pass the lighthouse (warm idle, critique 32).
- **Boxes:** 0 voiced.

##### Scene 74. Sól's record begins `[P][N#6][H#3][H#8][K2]` (solo; = `[A:PG-13]` moved here and changed)

- **When:** that night. **Where:** the lighthouse kitchen. **Who:** you, Sól, Viti (background, kettle).
- **What we see.** Sól opens a notebook, and the quest-log UI turns into a page in Sól's handwriting for the first time. The scrambled 40% from Akihabara has unlocked on Sól's device: the dead nodes killed the Ward's locks (the same rule that opened Wren's cell `[N#6]`). Three files decode in stitch glyphs: CORE, FAILSAFE, HOLDER (= A).
- **Pages:** v2 moves the pages out of the cutscene (critique 15). In the kitchen they lie on the table; the player can **sit** to read them (optional). The same three pages are **pinned at the Knot 1 dungeon's entrance** as Sól's notebook, so everyone passes them. 3-line cap each (T): the key's cost page: "the bond-holder goes with it." / the founders' note: "Keep the League running. We need a holder." / the skim table (one table, three rows).
- **Shots**
  1. `{set: lighthouse, who: [sol], close: true, cap: "The quest log is a notebook."}`
  2. `{set: lighthouse, who: [], fx: [static], cap: "CORE. FAILSAFE. HOLDER."}`
  3. `{set: lighthouse, who: [sol, you], say: [[sol, "I told you where to open it."]]}`
- **Lines**
  - Sól (V): **"Every bind paid the core a share. That's why Threads were weak."** (11)
  - Sól (T), half to themselves: "Nothing's bound clean since the night they left."
  - Sól (V): **"The Knots pooled the pressure. Tie them, and the holder can carry it."** (13) v2, B's own line (critique 1). It teaches Hrafn's "We light it when the Knots won't crush the holder" (79b) and HOLDER LOAD after 94. A's "Tie them, it settles" would make B's rebuilt core pointless. Needs a "Left for r" row in the consistency file. **If pick #2 stays** (the core drains its holder): as written. **If pick #2 changes** (no drain): the line and HOLDER LOAD go; Act III needs a new reason for Kári's tell.
  - Sól (V): "I was right about the vents. I never asked what they held back." (13)
  - Sól (V): "I told you where to open it." (7)
  - Sól (V): "If they're telling it, I'm telling it too." (8)
- **Boxes:** 5 voiced.

##### Scene 75. Familiar-Ari `[P][D#6]` (solo; first quest)

- **When:** dawn. **Where:** the lighthouse hill, where Hrafn bound Senku. **Who:** you, Sól, familiar-Ari.
- **What we see.** The hometown Fray stirs. A stray forms: Ari's face, Ari's campaign jacket, Ari's broadcast smile. It thinks it is still Champion and squares up to you as its challenger. v2: **it battles** (critique 15): an echo of Ari's broadcast team, three familiars at Lv 66 (section 4), the first post-game battle you can lose (retry at the hill, no penalty). Then the bind: same camera, music and three-step motion as the patch-day tutorial. Familiar-Ari stays a **follower** after the bind (open question 8).
- **Shots**
  1. `{set: hill, who: [fam:ari-copy (new)], cap: "It has Ari's smile. The poster's."}`
  2. `{set: hill, who: [you, fam:ari-copy], fx: [thread], cap: "Flick. Draw. Stitch."}`
  3. `{set: hill, who: [sol], close: true, say: [[sol, "Ari held your thread. That counts."]]}`
- **Lines**
  - Familiar-Ari (bubble, T; reuses broadcast audio): "The League is back, and now it matters."
  - Familiar-Ari (bubble, T): "Own a familiar. Help hold the world."
  - Sól (V): **"Ari held your thread. That counts."** (6) A rule 6: a person's copy answers someone they bonded with; Ari's prototype held your bond for a second in the dark.
- It never mentions the ceremony. It follows you from now on, owner-only. Warm idles: it waves at Viti, it sits with your starter.
- **Boxes:** 1 voiced.

##### Scene 75b. A customer `[P]` (Reykjavík harbour, on the path to Knot 1; 1 minute)

- v2 moves SQ-B1 part 2 here from Act II, so Act I ends on a warm reward (critique 29).
- SpongeBob, sweeping under your poster (T): **"You're paying, aren't you? Then you're a customer."**
- Reward: the **"Customer"** title card (visible only to you) and 3 Krabby Patties. If you skipped SQ-B1 part 1, it still fires.
- `{set: krusty, who: [fam:spongebob, you], cap: "Then you're a customer."}`
- **Boxes:** 0 voiced.

#### Act II: Holding (the Knots, hunted; about 2.5 hours)

**Structure.** Four required Knots: **Reykjavík first**, then **Kyoto** and **one of Hawaii, Cape Town or Akihabara** in either order, then **Prague last** (the aristocrat's gate: "Come back when you've held three." (T)). The other two Knots are optional and stay open. Each Knot uses A's dungeon (one hazard, one puzzle, pressure pockets, heart, story bind) with B's three beats: the Warden's reaction, the bind, one second-reading scene. **Knot 1 only** opens with one shot of a Ward team falling back as you arrive (v2: used once, not per Knot; critique 18). The ambush with Gold Ship (78) plays at **your third Knot, whichever city it is**, so Knot 3 always has its gag battle.

- Ward team lead (T): "Too strong. Leave it for the four." `{set: forest, who: [staff, staff], cap: "The Ward falls back. You walk past."}` (Knot 1 only)

##### Scene 76. Reykjavík, Knot 1 (required) `[C][H#8]` (= `[A:PG-10]`, `[A:PG-4]` changed)

- **Changed look** = A: **the lagoon is warm** (the node chilled the vent; City 1's clue pays off). v2 drops v1's frozen lagoon, which reversed the cause City 1 taught (critique 7).
- Sól's three pages are pinned at the Knot's entrance (from 74).
- **Lines (all T)**
  - Harbour-master (= A): "The lagoon's warm again. First time since they built this place."
  - Shelter clerk (doors open outward; re-homed familiars loose): "Every one of them is still helping."
- **Bind:** Doma, Emilia's frozen forest, Lv 70, story bind.
- **Second reading:** you can rebind any familiar you re-homed (A's PG-4 mechanic).
- `{set: forest, who: [you, fam:doma], fx: [thread], cap: "Doma holds."}`
- **Boxes:** 0 voiced.

##### Scene 77. Hawaii, Knot 2 (optional or your choice) `[C][H#7][H#8]` (= `[A:PG-11]`)

- The volcano breathes when it likes. The forge master tests you once (one battle, section 4) and lets you pass **in silence**.
- Kestrel (T) at the Knot mouth: "We herded it. You're binding it. Wren would laugh."
- Bind **Akainu** Lv 72 in a duo with the Swordsmith Keeper (A's Noe), who says nothing about the posters.
- **Boxes:** 0 voiced.

##### Scene 78. Cape Town, Knot 3 (optional or your choice) `[C][H#8]` (= `[A:PG-12]`)

- From the Skypiea ledge where Swift showed you the dead city, you look back at your region starting to look like it. No line.
- **Retriever ambush** on the Tracen racecourse: the retriever rides in on Gold Ship (gag battle, section 4). v2: the ambush plays at whichever Knot is your **third**; outside Cape Town it uses that city's arena forecourt. Retriever (T): "Gold Ship insisted." Gold Ship (bubble, T): "Who are you again?"
- Bind **Enel** on the Upper Yard, Lv 74.
- **Boxes:** 0 voiced.

##### Scene 79. Kyoto, Knot (required): Wren `[C][N#6][H#7]` (= `[A:PG-15]`, `[A:PG-16]` changed)

- **When:** on arrival. **Where:** the open cells under the dead arena; then the forecourt; then under the Well. **Who:** you, Wren, crowd.
- **Shots**
  1. `{set: (new) festival, who: [unbound], cap: "The cells opened when the node died."}`
  2. `{set: tv, who: [unbound], cap: "Wren, live on the streamer's channel."}`
  3. `{set: festival, who: [], cap: "People walk past it. Your poster stays up."}`
- **Lines**
  - Wren (V): **"I gave you the key. They should be saying my name."** (10)
  - Wren's confession on the big screen (V, reuses the scene's recording): "I copied their switch. I passed it on. That's on me." (11)
  - Crowd barks (T) `[judge B-3]`: "Wren? The one who burned Hawaii?" / "Where's the proof? The Ward showed the log." / "Nice try."
  - Wren (V), after: **"You get used to the posters. Not the rest."** (9)
- **Bind:** Sukuna and Aizen, Lv 78 each, duo with Wren (section 4). Wren joins as guest ally for Kyoto onward.
- **Boxes:** 3 voiced.

##### Scene 79b. Kári accepts (after the second Knot, whichever it is) `[P][D#7][H#8]` (solo: big screen in the city square you're in)

- **When:** on leaving the second Knot. **Where:** any city square's big screen (client-side). **Who:** Hrafn, Kári on air; Keepers watching.
- **Shots**
  1. `{set: tv, who: [mentor, kari], cap: "The Ward offers Kári the title."}`
  1b. `{set: tv, who: [], cap: "(Ward logo) STAND BY"}` (on Hrafn's off-mic line)
  2. `{set: tv, who: [kari], close: true, cap: "Ari's jacket. A size too big."}`
  3. `{set: tv, who: [kari], close: true, say: [[kari, "Ari carried it alone. Someone has to fix what you did."]]}`
- **Lines**
  - Hrafn (V), leaning away from the mic: "It will cost you what it cost Ari." (8) v2: on this line the feed cuts to the Ward logo, the way the stream caught Ari's off-mic line in Akihabara. Players hear it; the region doesn't (critique 12).
  - Kári (V): **"I know. I read it."** (5)
  - Kári (V), to the camera: **"Ari carried it alone. Someone has to fix what you did."** (11)
  - Hrafn (V): "We light it when the Knots won't crush the holder." (10)
  - Hrafn (V), to the Keepers watching: **"Bind what you can before it lights. After that, nobody can."** (11)
- Kári has just done the one thing Ari's last line asked nobody to do.
- **Boxes:** 5 voiced.

##### Scene 80. Akihabara: the blank (after the third Knot; required scene) `[P][D#1][D#2]` (solo)

`[lite: replace with 80-lite below]`

- **When:** v2 (critique 14): on your **first Akihabara visit after Knot 2**, wherever your third Knot is. If Akihabara is your third Knot, it fires on arrival, before the Knot. **Where:** Kith HQ, fully lit; Ugla's office. **Who:** you, Sól, Ugla, Baymax.
- **What we see.** The tower is fully lit. A giant screen: "KITH RETURNS TO HELP THE WARD REBUILD." Hrafn and Ugla shake hands on screen. Behind them on the office wall, a framed photo of the same handshake, dated before patch day. Ugla asked for you through Sól's notebook app; Sól comes with you.
- **Shots**
  1. `{set: (new) skyline, who: [mentor, ugla], cap: "KITH RETURNS TO HELP THE WARD REBUILD."}`
  2. `{set: kith-office, who: [], close: true, cap: "A handshake, dated before patch day."}`
  3. `{set: kith-office, who: [], close: true, cap: "\"The Ward opens the vents and holds them.\""}` (one line per beat, the camera reads with you)
  4. `{set: kith-office, who: [], close: true, cap: "Your name. Filed the night of the ceremony."}`
  5. `{set: kith-office, who: [ugla], close: true, cap: "\"We held the name. It's yours now.\""}`
  6. `{set: kith-office, who: [sol], close: true, say: [[sol, "No. It's ours."]]}`
  7. `{set: kith-office, who: [sol, you], fx: [thread], cap: "Two names on the page. One on the posters."}`
- **The agreement (on-screen text, 3-line cap; v2 cuts "Kith takes the public fault", which the KITH RETURNS screen already shows):** "The Ward opens the vents and holds them." / "If the core is lost, the fault passes to the holder at that time." / a line for a name: **your name, typed in, filed the night of the ceremony.** Signed for the Ward by its founders (Hrafn among them); countersigned for Kith: "U."
- **Lines**
  - Ugla (T): "I wanted one person to know it wasn't us. Then I did my job."
  - Ugla (T): **"We held the name. It's yours now."**
  - Sól (V), before a reply can be offered: **"No. It's ours."** (3) Sól takes the pen from the desk and writes their own name under yours. Ugla doesn't stop them. **Camera rule (critique 22):** from Sól's line on, the camera stays on Sól's hand and the pen. The clause text is never on screen again.
  - Ugla offers Baymax's tea and means it. No line.
- **Optional:** Adam Smasher in the GeoFront Knot, Lv 76. The streamer (T), live: "Chat, they shut down a battery that ate people. I'm just saying." The Ward cuts the feed.
- **Boxes:** 1 voiced.

##### Scene 80-lite. The charter (B-lite only) `[lite]`

- **When:** as main 80 (first Akihabara visit after Knot 2). **Where:** the Ward's generator-lit Akihabara room from scene 70, empty now. The tower outside stays dark.
- On the desk, Hrafn's printed broadcast script. Stapled to the front, one page of the Ward's founding charter, dated before patch day, Hrafn's signature. On-screen text: "The Ward opens the vents and holds them." / "If the core is lost, the fault passes to the holder at that time." / **your name, typed in, filed the night of the ceremony.**
- Sól (V): **"It's not yours. It's ours."** (5) Sól writes their name under yours; the camera stays on the hand and the pen. Stronger than main 80 (critique 22): the clause is stapled to the script the player heard on air.
- Shots: `{set: tv, who: [], close: true, cap: "Stapled to the script: the charter."}` · `{set: tv, who: [sol], close: true, say: [[sol, "It's not yours. It's ours."]]}`
- **Boxes:** 1 voiced.

##### Scene 81. Prague, Knot 4 (required): the duo with Kári `[P][D#7]` (solo)

- **When:** last required Knot. **Where:** Kinderheim 511, the unnumbered door. **Who:** you, Kári, the aristocrat (on the bridge, silent).
- **What we see.** Kári reaches the door when you do. Both want the Knots anchored before the core lights (route rule box: tied Knots lighten the holder, and Kári will be the holder). The Revenant in the number-2 jacket stands at Johan's door.
- **Shots**
  1. `{set: (new) castle, who: [kari, you], cap: "Kári got here when you did."}`
  2. `{set: castle, who: [kari, you, fam:johan], fx: [shake], cap: "Duo: you and Kári. First time since the bridge."}`
  3. `{set: castle, who: [kari], close: true, say: [[kari, "Your box. Your name's on everything else."]]}`
  4. `{set: bridge, who: [], close: true, cap: "The aristocrat's bare wrist."}`
- **Lines**
  - Kári (V), before: "Don't talk. Just hold the left." (6)
  - Battle (section 4). The Revenant faints, reforms, can't be bound: "Nothing answers." (T)
  - Kári (V), stepping back from the weakened Johan: **"Your box. Your name's on everything else."** (7) You bind Johan.
  - Kári (V), walking off, nodding at a poster without turning: **"They've got a name for you now. I won't use it."** (10) v2 (critique 23): v1's "Good." read as gloating. Kári never says the name itself, and now says so.
- **Boxes:** 3 voiced.

##### Scene 82. Loch Ness (optional) `[C]`

- Nessie surfaces, looks at the "UNRAVELLER" poster on the lake sign, then at you, blows a bubble, and **stays** (v2: never a familiar retreating from you). Bind on the second visit, Lv 65. Later visits: a wet hand-print on the poster. No lines.

(Scene numbers 83-88 are free for optional Knot scenes.)

#### Act III: Kári takes the seat (about 30 minutes)

**Five rules for Kári.** Kári accepted knowingly; Kári anchors Knots too and fights beside you; Kári never insults you on air and never leads retrievers; Kári shows the **tell** only from 89 (white line, tired eyes, Ari's jacket too big), never wasting, never swaying, no close-ups on broadcasts; Kári never apologises and never begs.

##### Scene 89. The core lights `[H#8][H#2]` (solo broadcast, then a cutaway)

- **When:** after Prague. **Where:** summit stage (broadcast), then the Ward control room. **Who:** Kári in the seat, Hrafn, an aide.
- **Shots**
  1. `{set: tv, who: [kari], fx: [node], cap: "The rebuilt core comes online."}`
  2. `{set: (new) map, fx: [node], cap: "The ring of arena lights comes back on."}` (reverse of B29)
  3. `{set: tv, who: [kari], close: true, cap: "A white line on Kári's prototype."}` Kári blinks against the stage lights and stands very straight.
  4. `{set: (new) control, who: [mentor], fx: [thread], cap: "Every Knot you held, in gold. The key, never used."}`
  5. `{set: control, who: [mentor], close: true, fx: [thread], cap: "Hrafn lowers a hand. The retriever icons fade."}` v2, wordless (critique 24): Hrafn looks at the anchor view and lowers a hand; on the map, the retriever icons fade out one by one.
- Everyone's static drops from a roar to a hiss, and LOCAL MODE ends: devices rejoin the anchor network. (Unsaid: the cap is back.)
- **Lines:** none.
- **Boxes:** 0 voiced.

##### Scene 90. The four, one more time (optional) `[P]`

The summit road is quiet; the four stand at their old posts. Walk past (their lines show as text), or challenge one for a rematch (section 4). All text:

- Ásdís: "You carried it for one minute. Ari carried it since the arenas opened."
- Lio: "Champions don't step down. Now you know why."
- Mara: "We were kept in case the top fell. It fell on Ari."
- Teo: "It all makes sense at the ceremony. I'm sorry it did."

##### Scene 91. The last Knot, under the seat (Yhwach) `[P][H#8][D#15]`

- Beneath the seat and the new core, the dead core's pooled pressure has formed **Yhwach** (Soul King Yhwach, Dark/Time, legendary, villain). THREAD slides off: "Your Threads can't hold that much data yet." (T). Then one more device line: "Not yet." (T). Yhwach is the stitch's first reward, not a reason to climb.
- `{set: (new) seat-knot, who: [fam:yhwach], fx: [tear], cap: "Not yet."}`

##### Scene 92. Hrafn at the core's door `[P][H#2][H#6]` (solo)

- **When:** at the top of the summit road. **Where:** the core's door above the hall. **Who:** you, Sól, Hrafn. No battle; Hrafn doesn't block you.
- **Shots**
  1. `{set: (new) hall, who: [mentor], cap: "Hrafn at the door. Not blocking it."}`
  2. `{set: hall, who: [mentor], close: true, say: [[mentor, "Every bond took weight off the top. We were nearly there."]]}`
  2b. `{set: hall, who: [mentor], close: true, say: [[mentor, "They'd never let me crown you. They'll let you take it."]]}`
  3. `{set: hall, who: [sol, you], close: true, say: [[sol, "You don't have to go up."]]}`
- **Lines**
  - Hrafn (V): **"Every bond took weight off the top. We were nearly there."** (11)
  - Hrafn (V): **"They'd never let me crown you. They'll let you take it."** (11) v2 (critique 5): the motive for lighting the core around Kári first. The region would never accept the Unraveller as Champion; it will accept the Unraveller *seizing* the seat (Kári's teleprompter at 96 says "seized"). It also implies "Beat them, and it's yours."
  - v2 cuts "It can't be deleted. Only tied, by whoever holds the core." (moved to Sól's pages at the Knot 1 entrance), "Turn it again and you go with it." (known since 69) and "Beat them, and it's yours." (critique 24). Two Hrafn lines, both true.
  - Sól says nothing to their parent. Then, to you, Sól (V): **"You don't have to go up."** (6)
  - No reply option. You go. (The walk is the choice: you could leave Kári carrying it and the key loose.)
- Hrafn has decided for two children at once, and now the player knows why: Kári was put on the core to hold it until you came and took it. Kári doesn't know. **If pick #2 stays** (the bond moves only to whoever beats the holder): as written. **If pick #2 changes**: the crown line goes and Hrafn needs another reason; flag before Act III is scripted.
- **Boxes:** 3 voiced (v1: 5).

#### Act IV: The Villain's Name (about 20 minutes)

##### Scene 93. The final battle: Kári `[P][D#9][H#2]` (solo)

- **Where:** the summit stage, where you fought Ari; Kári rises from the seat. **Who:** you, Kári, Goku.
- **Shots**
  1. `{set: hall, who: [kari, fam:goku], cap: "Your party. Plus Ari's Goku."}`
  1b. `{set: hall, who: [kari], close: true, say: [[kari, "If you win, you carry it. If I win, I do."]]}`
  2. `{set: hall, who: [kari], close: true, say: [[kari, "Don't hold back."]]}`
  3. `{set: hall, who: [kari], fx: [thread, tear], cap: "The white line moves to you."}`
  4. `{set: hall, who: [kari], cap: "Kári sits where Ari sat."}`
- **Lines**
  - Kári (V), before: **"If you win, you carry it. If I win, I do."** (11) v2 (critique 6): Kári fights to keep the core, as Ari did. "I mean it" then says *don't let me off*. Kári doesn't know Hrafn's plan and doesn't think you'll turn the key again; Kári just won't hand the weight over. (Replaces "You came. Ari said you would.")
  - Kári (V), mid-battle, the rhyme with Ari: **"Don't hold back."** A beat. **"...I mean it."** (2 boxes)
  - Mid-battle bark (T), first time Kári uses your most-used move: "Still yours. I know."
  - After: no line. Kári's white line goes out; yours appears. Through the glass a thin tear opens on the summit road and scars over.
- **Boxes:** 3 voiced.

##### Scene 94. STITCH `[P][D#9][D#12][D#14][H#6][H#8]` (solo)

- **What we see.** The new core hums above you. Your gold flecks grow: the key in range of a core again. On your screen they don't show as a key; they show as a **glitch seam**, the same seams you've stitched all game. No menu. One prompt: **STITCH**.
- **The motion:** flick, draw, **stitch**: the tutorial's motion, whole for the first time since minute 4. At OPEN you drew the thread to cut; here you draw it to tie.
- **Shots**
  1. `{set: hall, who: [you], fx: [node, static], cap: "The gold shows as a seam."}`
  2. `{set: hall, who: [you], fx: [thread], cap: "STITCH."}`
  3. `{set: hall, who: [], close: true, fx: [thread], cap: "Kintsugi, in your own bond."}`
  4. `{set: hall, who: [you], close: true, fx: [static], cap: "The gold goes out. The white line stays."}` Your device now looks exactly like Ari's did in Cape Town. Boot line: "Familiar v1.0".
- **Reward (shown, not said):** a device toast (T): **"Bind: clean. Anchor: held."** (v2, critique 10: both facts at once. Clean = your binds pay no share; held = your Knots still lighten the load.) The first time "clean" appears since Hrafn's bind on patch day. The key was written before the core existed, so it never pays a share `[D#14]`.
- **Boxes:** 0.

##### Scene 96. One broadcast: Kári, then Hrafn `[P][D#7][D#9]` (solo)

- **Shots**
  1. `{set: (new) backstage, who: [kari, fam:ari-copy], cap: "Kári puts Ari's jacket on the copy."}`
  2. `{set: tv, who: [kari], close: true, cap: "Teleprompter: THE UNRAVELLER HAS SEIZED THE CORE."}`
  3. `{set: tv, who: [kari], close: true, say: [[kari, "The core is held. Nobody needs to climb anymore."]]}`
  4. `{set: tv, who: [mentor, kari], say: [[mentor, "The League is suspended."]]}`
  5. `{set: hall, who: [mentor, you], cap: "Hrafn passes you. Says nothing."}`
- **Lines**
  - Kári (V): **"The core is held. Nobody needs to climb anymore."** (9) The first time all game Kári doesn't copy someone's words.
  - Hrafn (V): **"The League is suspended."** (4)
  - Off air, Hrafn passes you at the door in silence. No adult thanks you.
- **Boxes:** 2 voiced.

##### Scene 98. Credits

Over the ring of arena lights, steady. Wordless. Credits pan across the class photo from P1: you, Sól, Kári; Ari's older photo beside it. Skippable after the first watch.

##### Scene 99. After the credits: familiar-Unraveller `[P][D#6][N#2]` (solo)

- **When:** dawn. **Where:** the lighthouse hill. **Who:** you, Kári, familiar-Ari, familiar-Unraveller.
- **What we see.** The hometown Fray stirs; a stray forms: **you, as the poster**. Your class-photo face, the villain-wall pose, a ticker-tape scarf. Rebuilt from the threads the core tore off you at B21, filled in with what exists about you, which is now mostly the poster.
- **Shots**
  1. `{set: hill, who: [fam:unraveller (new)], cap: "You, as the poster."}`
  2. `{set: hill, who: [you, fam:unraveller], fx: [thread], cap: "Nothing answers."}`
  3. `{set: hill, who: [kari, fam:unraveller], fx: [thread], cap: "It answers Kári."}`
  4. `{set: hill, who: [kari, you], fx: [thread], cap: "RELEASE. Your device catches it."}`
  5. `{set: hill, who: [fam:ari-copy, fam:unraveller], cap: "The campaign and the blame."}`
- **Lines**
  - Familiar-Unraveller (bubble, T; reuses Hrafn's broadcast audio): "Our new Champion shut it down."
  - Your clean Thread slides off. Device (T): **"Nothing answers."** No explanation on screen. **If prologue A stays:** the build note is "you can't be bonded with yourself". **If E's prologue is picked** (the hero may already be a copy): same shot, same text; it then also reads as "a copy can't hold a copy of itself", which E's fans will take as proof. Nothing else changes.
  - Kári walks up the hill, no jacket now. It answers Kári. Kári binds it: flick, draw, stitch. Kári looks at it. Then Kári presses **RELEASE**; the bond flies across the hill (the shelter needle, one last time) and your device catches it. Nobody goes with it. Kári says nothing and walks back down.
  - Familiar-Ari, which has said only slogans all post-game, turns to it (bubble, T, Ari's recorded line from Cape Town): **"I was like you once."** v2 drops the "your device logged it" explanation (critique 25). "Is familiar-Ari really Ari?" is the point.
- **Dex entry** (T, the Ward's voice; last line by your top tallied pick):
  - Resolve: "Said 'We stop them.' Stopped everything."
  - Pride: "Said 'I'll win.' Won. Everyone else lost."
  - Bond: "Said 'Trust me.' Everyone did."
- **Boxes:** 0 voiced (Ari's line is reused audio).

##### Scene 100. Final card `[P]`

- The quest log's last page, Sól's handwriting, the only entry in the present tense (T): "Everyone knows their face. Nobody knows them. They're still holding it."
- Then the notebook's cover, never seen before: **FAMILIAR**.
- Spoiler card (T): "Your story's yours now. Let your friends find theirs."
- `{set: lighthouse, who: [], close: true, cap: "FAMILIAR"}`

#### After the finale (endgame play)

- You keep playing as you. The hiss and the white line stay.
- **The holder's load, shown** `[judge B-1][H#2]`. From scene 94, frame-steppers see A's static glyph line **HOLDER LOAD**, now on your own device every 20 s: it reads **94%** (Ari's number in the Prague maze) the moment you stitch. v2 (critique 35, solo-progression rule): **Knots only, no server counter.** Three Knots are left after the finale (the two city Knots you skipped, and the Knot under the seat), out of the seven on the map. Each one you anchor drops it 8 points: 94, 86, 78, **70** with all seven held, where it stays. A text toast the first time it drops below 80% (T): "Holder load falling." The static line shows the count too: "KNOTS HELD 4/7" up to "7/7". Ari's load stayed high because nobody could anchor a Knot while the core skimmed; yours falls because you can.
- **Clean binds** `[D#14][D#15]`: first reward **Yhwach** (Lv 88, the Knot under the seat). Then any Knot you skipped, then Gojo, Homura, Sailor Moon and Kurumi on the summit road and rim (= A).
- **Exhibition rematches** ("not for the title"): the six Wardens and the four, section 4.
- Retrievers gone. Hostile barks cool to whispers. Posters stay up forever.
- From the lighthouse hill you can see two lights: Viti's and the core.

---

## 4. Battles, Fray and Knot changes, trainers

**Level frame** (consistency pass): Warden aces 14 / 23 / 33 / 42 / 51 / 58, the four 59-64, Ari 65-69, Knots 70-88. Cities 1-6 and the Circle are unchanged from the A city files.

### 4.1 Main game

No new battles in cities 1-6. `[lite]` adds one bindable wild Baymax in Akihabara's dark server hall: `baymax`, pre-mid, Tech/Neutral, Lv 36, static encounter, once.

### 4.2 Post-game story battles

| Battle | Where | Team (id, form, level) | Gimmick | Tag |
|---|---|---|---|---|
| Retrievers (escape) | Summit road, 71 | Duo vs you: `todoroki` 66, `misaka` 67 / `rem` (Oni Rem) 67, `kirito` (Black Swordsman) 68 | Lose-proof: if you lose, Sól's map distracts them and the scene plays the same. | `[P]` |
| Familiar-Ari's echo | Lighthouse hill, 75 | Echo of Ari's broadcast team: `all-might` 66, `rengoku` 66, `nanami` 66 (no Goku: Goku is in Ari's prototype) | v2 (critique 15). The first post-game battle you can lose; retry at the hill. Then the bind. | `[P][D#6]` |
| Retriever, Gold Ship gag | Your third Knot's city (Tracen racecourse if Cape Town), 78 | `gold-ship` 74, `toriko` 74, `inosuke` 75 (v2: levels sit between the second and third Knot) | Gold Ship forgets whose side it's on: the AI picks a random target every third turn (existing AI randomness, no engine change). | `[P]` gag |
| Forge master (silent test) | Swordsmith Village, 77 | Forge master's Hawaii Warden team, fully evolved, 72-74 | No lines. | `[P]` |
| Doma | Reykjavík Knot | `doma` 70 | Story bind | `[C][H#8]` |
| Akainu (duo with the Swordsmith Keeper) | Hawaii Knot | `akainu` 72. Partner: Noe's `nezuko` (Awakened) 70, `tanjiro` (Sun Breathing) 70 | Story bind | `[C][H#7]` |
| Enel | Cape Town Knot | `enel` 74 | Story bind | `[C]` |
| Adam Smasher | Akihabara Knot | `adam-smasher` 76 | Story bind | `[C]` |
| Sukuna + Aizen (duo with Wren) | Kyoto Knot | `sukuna` 78, `aizen` 78. Wren: `takemichi` 76, `jotaro` 75 | Below half HP each tears the room's edges (VFX). | `[C][H#7]` |
| Johan + the Revenant (duo with Kári) | Prague Knot | `johan` 80; Revenant 78 (League-jacket skin on `guts`, Berserker Armour). Kári: `goku` (Ultra Instinct) 80, `all-might` 78, plus mirrors of your two most-used familiars at 78 | The Revenant reforms once at 0 HP; Threads slide off ("Nothing answers."). Kári weakens Johan, you bind. | `[P][D#7][N#2]` |
| Kári (final) | Summit stage, 93 | Your five most-used familiars, mirrored, each at max(your level + 1, 82); `goku` (Ultra Instinct) 86 as ace | No forfeit (A's rule). Kári fights to win (best AI setting). Kári's mirror rule, last time: it **is** your team plus Ari's ace. | `[P][D#9]` |
| Yhwach | Under the seat (after 94) | `yhwach` 88 | Story bind, clean only after the stitch. AI opens with a stat-lowering move each turn for three turns (existing moves; "absorbs everything"). | `[P][D#14][D#15]` |
| Gojo, Homura, Sailor Moon, Kurumi | Summit road, rim | = A: 88, 80, 82, 80 | Clean binds | `[C]` |

**Knot level order.** A's levels are fixed per Knot, and B lets the player choose the second and third. If Kyoto (78) comes straight after Reykjavík (70), the step is 8 levels; the Kyoto Knot's strays (70-74) bridge it. Open question 4 offers slot-scaling instead.

### 4.3 Fray and Knot tables

- **Knot tables 1-6, the summit road and rim, sealed places:** = A's post-game section 4, unchanged. Knots 1-6 keep their legendaries and levels.
- **City Fray overlays:** = A's (55-70).
- **The seat Knot changes:** A's Knot **under the seat** (Gojo 88 plus echoes) keeps its name and place; in B, Yhwach (88, story bind after 94) is its legendary, Gojo moves to the summit road after the finale (Lv 88, story bind). Remove `yhwach` from A's seat echo list so it isn't double-booked.
- **Encounter tables never change by world state** (critique F-1): legendaries are new spawn points that exist only for post-game clients.

### 4.4 Trainers

**Route trainers, post-game** (= A's table with these swaps; one text line each)

| Trainer | Where | Personality | Team | Line (T) |
|---|---|---|---|---|
| **Ugla** (replaces A's "former Kith engineer") `[lite: keep A's engineer]` | Kith HQ, Akihabara (after 80) | Relieved, which is worse | `baymax` (Armored Baymax) 70, `misaka` 69, `zero-two` 70, `lucy` 71 | "Baymax likes you. He doesn't read the news." |
| Ward Keeper with no Ward | Northern Plateau gatehouse | In uniform out of habit | `todoroki` 64, `rem` 64, `emilia` 65 | "Orders say bring you in. Orders say a lot." |
| Revenant hunter | Charles Bridge | Grim joker | `yor` 72, `kaneki` 73, `guts` 74 | "The poster doesn't do you justice. Fight me." |
| A Ward medic who stayed | Summit gatehouse | Heals anyone | (heal only) | "Sit. I patch up villains too." |

**Exhibition rematches** (A's Warden table, levels 72-80; the four 82-86). Lines are text. B swaps the four's lines for scene 90's. Warden lines after 94 (T):
- Harbour-master: "Lagoon's still warm. Not for the title, then."
- Forge master: (silent) a nod.
- Head keeper: "The herds walk the line again. Strange, who brought them back."
- Streamer: "Chat's split fifty-fifty on you. Best ratings I've had."
- Shrine priestess: "The held breath is back. Hold it well."
- Aristocrat: (silent) taps the "returned" prototype in the case.

**No Ari rematch** (Ari is gone). **No Hrafn battle** (B's Hrafn never fights you). **Wren** at the rim after 94: = A's Wren rematch (Takemichi-led, 80-82), line (T): "Still here. Still the wrong name on the posters."

---

## 5. Side quests unique to route B

### SQ-B1. Kith Krabby Patties (Reykjavík, gag) `[P]`

- **Start:** City 1, R4a. SpongeBob can't sell "Kith Krabby Patties": nobody will buy anything with the old name.
- **Steps:** find three things around the harbour: a Ward sticker (the booth), a marker (the arena lobby), a fresh menu board (Water 7). SpongeBob covers "Kith" with the sticker.
- **Lines (T):** SpongeBob: "Same patty. New name. Sales up four hundred percent!" (a gag rhyme of Sól's sticker line)
- **Part 2 (post-game, 75b, end of Act I; v2 moved it from 76):** SpongeBob serves you under your own poster: "You're paying, aren't you? Then you're a customer." Fires even if part 1 was skipped.
- **Reward:** City 1: 3 Krabby Patties (heal items). Post-game (Act I): the "Customer" title card for your profile, visible only to you.

### SQ-B2. Old Names (Prague villain wall) `[P][D#10]`

- **Start:** post-game, after 80. Prague's wall now has your face in the once-blank slot.
- **Steps:** at the Prague wall, scrape three layers (three interactions). Under Kith: a faded trend-era tabloid board ("LEAGUE RIGGED?"), and under that, a name nobody remembers, scratched over many times. At the hometown school, the blank brass plate under your photo. Sól's notebook links the three blanks on one page.
- **Lines (T):** Sól (note): "Somebody always gets the wall. This time it's you."
- **Reward:** the notebook page "Three blanks" (lore page) and a Silk Thread x5.
- `[lite]`: the wall's Kith layer shows four strangers; the quest is the same.

### SQ-B3. You Told Me This Later (Sól's record) `[P]`

- **Start:** after 74. Sól's Prague entries are short and end "(You told me this later.)". Sól asks you to fill them in.
- **Steps:** visit six Prague places from `cities/06` (the gatehouse bench, the Bohemian road, the old seat, the unnumbered door, the maze's node room, Charles Bridge). At each, Sól finishes the entry in the notebook as you stand there (text, 3-line cap; v2 cuts v1's six restaged replays, critique 34). The entry becomes full length.
- **Lines (T):** Sól, at the last one: "You never told me Kári said that." (the "backup" line)
- **Reward:** the Prague chapter of the notebook, complete; Sól's map gains your sixth line in Sól's handwriting.

### SQ-B4. Rookie Card (Kári and Ari's cards) `[P]`

- **Start:** Prague 6.11, Ari's rookie card falls from Kári's case. Post-game: six more trend-era Ari cards are in the world (one per city: a Krusty Krab tip jar, Hidden Stone market, Biotope 1 feed bin, Ping's merch shelf, the ryokan TV, Anteiku's corner booth).
- **Steps:** collect the six. You can't give them to Kári (Kári won't take anything from you before 96).
- **Payoff (after 99):** on the lighthouse bench, the seventh card, Ari's rookie card, left there by Kári. No line. No note.
- **Reward:** a seven-card frame for your room (cosmetic); familiar-Ari's follower gains one idle animation (looks at the frame).

---

## 6. Clues and easter eggs unique to route B

| # | What players see | Where | What it means | Lite |
|---|---|---|---|---|
| 1 | **The glyph** on Hrafn's prototype (1 s), Ari's slot, Wren's page, your flecks (one frame) | P5, CT9, Ky12b, Ky14 | One family of objects: the off switch and the slots built for it. Freeze-frame hunters can predict the catch. | same |
| 2 | **"Same device. Same company. New logo."** | T2, 4.8, 80 | Right, wrong, right too late: r's chain on one line. | "people" |
| 3 | **KTH build tags** in every patch note; "KTH+WRD" after 94 | CT5 on | Kith still writes the code. | same |
| 4 | **"U."** on Hrafn's forwarded alert (v2: only there before 80), then on the agreement | 4.11, 80 | Ugla let you in, then did their job. | drop |
| 5 | **The lit window** in the dark Kith tower | 4.2 | Someone never left. | drop |
| 6 | **Ugla's face** on every villain wall from City 1 | R4a on | Matches the engineer in Akihabara. | drop |
| 7 | **The three blanks**: Prague's scraped slot, the blank brass plate, the contract's name line | 6.10, 73, 80 | The game told you at Prague you'd be the villain. | same |
| 8 | **The white line** on Ari's prototype (CT9, 4.13 freeze frame, Ci11), then yours, Kári's, yours | throughout | Who holds the core. | same |
| 9 | **The motion**: flick, draw, stitch (P5); flick, draw, nothing (B15); flick, draw, stitch (94) | | "The game told you you were wrong with your own hands." | same |
| 10 | **The three "Yours."**: Kestrel's "Yours. Hold tighter.", Kári's "Your box.", the silent release on the hill | Ky10, 81, 99 | Three hand-overs of a bond, the last with no words. | same |
| 11 | **"returned"** prototype in the Prague trophy case | 6.6 | The aristocrat's swapped prototype; their choice to live. | same |
| 12 | **HOLDER LOAD** falling after 94 | post-game | Hrafn's "nearly there" coming true, under your name. | same |
| 13 | **Familiar-Ari's one real line** "I was like you once." | 99 | Some of Ari survived because you remembered. | same |
| 14 | **The slot lights** only on the holder's prototype: dark on Hrafn's (P5), dark on Ari's in Cape Town, gold in the Champion battle | P5, CT9, Ci11 | The slot is the holder's last-day switch; Hrafn was never the holder. | same |
| 15 | **"Your hand opens."** | B20b | Rule B1 from the shelter, paid off: you let go, so someone could catch. | same |
| 16 | **The badge case** Ari hands back on the Kyoto steps | Ky12c | The only time Ari touches something of yours before the catch. | same |
| 17 | **"KNOTS HELD 4/7"** in the static after 94 | post-game | The count matches A's seven Knots; the load falls with it. | same |

---

## 7. Build notes

### 7.1 Voiced boxes over route A (only Sól, Kári, Hrafn, Ari, Wren)

| Where | Sól | Kári | Hrafn | Ari | Wren | Total |
|---|---|---|---|---|---|---|
| Cities 1-6 (sticker, Ugla scene, step 2, Cape Town) | 3 | 0 | 0 | 3 | 0 | 6 `[lite: 5]` |
| Champion and ceremony (incl. "Go on.") | 0 | 0 | 1 | 5 | 0 | 6 |
| Act I (69-75b) | 8 | 0 | 4 | 3 (v2: the prototype message, new; A's photo note is now text) | 0 | 15 |
| Act II (79-81) | 1 | 5 | 3 | 0 | 3 | 12 |
| Act III (89-92) | 1 | 0 | 2 (v2: 89 wordless, 92 two lines) | 0 | 0 | 3 |
| Act IV (93-96) | 0 | 4 | 1 | 0 | 0 | 5 |
| **Total new** | 13 | 9 | 11 | 11 | 3 | **about 47** (v1: 47) |

**Reused audio (list it in the casting contracts; critique rule-break 5):** familiar-Ari's bubbles reuse Ari's broadcast lines (75, 99) and Ari's Cape Town line "I was like you once."; familiar-Unraveller reuses Hrafn's "Our new Champion shut it down." (99); Wren's on-screen confession reuses the 79 recording. All inside the five-voice rule.

Route A's post-game recordings for Kári-as-protagonist and Ari-in-person (PG-8) and the Hrafn battle are **not** needed in B, which saves about 20 boxes against A. Net: about **+30 boxes over A**, far below the route file's +90 (which voiced Ugla, the four, Wardens, the streamer and retrievers; all of those are text here). Text-only additions: about 60 hostile barks, Ugla 7, the four 4, Warden rematch lines 6, retrievers 4 (v2: two fights only), the agreement and message pages (3-line cap per document on screen, v2). Viti stays text only.

### 7.2 New sets and props

- **Sets** `(new)` beyond the city files: `kith-office` `[lite: drop]`, `lighthouse` interior (if A's isn't built), `seat-knot` (under the seat), `control` (A's Akihabara control room, reused). All other scenes reuse city-file sets.
- **Props:** sticker-over-logo device texture; villain-wall SurfaceGui with four face slots and a **swappable header** ("KITH DID THIS" / "UNRAVELLER"; one texture per city, the Prague one with older layers and the blank slot); the slot decal on the League prototype; Wren's page (glyph, serial, COPY TAKEN); the contract page; brass plates (one filled, one blank); Ari's rookie card; the "returned" prototype.
- **VFX:** device blackout (UI state; v2 in Kyoto the festival audio keeps running); LOCAL MODE boot line (UI); the slot lighting gold through the prototype's casing (one decal state); the hand opening and the device dropping (one 1-s animation); the white holder line (UI); the catch (reuses the bind stitch, played by an NPC); Ari's dissolve (reuses A's hero dissolve); Goku's recall flash (the standard one); threads tearing off you (thread emitter); the thin tear when the bond moves (A's tear, small); the ring of arena lights off and on.
- **Follower models:** familiar-Ari (Ari's model, campaign jacket); familiar-Unraveller (your avatar with a poster filter and ticker scarf).

### 7.3 Per-player world states (client-side only)

Every post-ending change is a client-side lighting profile, decal or part swap keyed off the **quest step already in the save**. The server never changes a map for anyone.

| What changes | How | Pre-ending | After 66 | After 80 | After 89 |
|---|---|---|---|---|---|
| Arena lights, the map ring | Lighting profile + light parts | on | off | off | on |
| Fray glow ring around dark arenas | VFX emitters only | none | on | on | calmer |
| Reykjavík lagoon | Part swap (= A) | frozen ring | warm | warm | warm |
| Kith tower | Window decals + light part | one window `[lite: dark]` | dark | lit + screen `[lite: dark]` | lit `[lite: dark]` |
| Villain walls | Decal swap (face + header) | Kith's board, "KITH DID THIS" | your face, "UNRAVELLER" | same | same |
| School plates | Decal swap | "OUR CHAMPION" | + your photo (not circled) and a blank plate | same | same |
| Shelter doors | Part swap | inward | outward | outward | outward |
| Hostile barks, Kári billboards | Client-only NPCs and SurfaceGuis | none | on | on | barks cool |
| Device boot line | UI | v0.9.1 | LOCAL MODE | LOCAL MODE | v0.9.1, then v1.0 after 94 |

- Players still in the main story see Kith's faces and only Ari's circle. No nameplate, title or chat tag ever shows "Unraveller" or "Champion".
- Familiar-Ari and familiar-Unraveller: owner-only followers, never tradeable, never in PvP or battle previews against unfinished players.
- Post-game scripts stay on the server until unlocked. Asset names avoid "Unraveller", "catch", "Ari_death" (datamining).

### 7.4 Save fields

`src/shared/Save.luau`: bump `VERSION`, add one migration (never edit a shipped one). New fields:
- `avatarSnapshot`: the outfit IDs at character creation (store IDs, not an image), for the poster decals and familiar-Unraveller. Migration default: current outfit.
- `requiredKnotOrder`: array of Knot ids in the order done (drives 79b "after the second Knot", 80 "first Akihabara visit after Knot 2", the Gold Ship ambush at the third Knot, and "KNOTS HELD n/7").
- `cardsFound`: set of SQ-B4 card ids.
- Everything else (post-ceremony, relit, stitched, clean binds) derives from the existing quest step. The tally table is A's.

### 7.5 Engine and data

- No `sim/battle.js` or `Engine.luau` change. Duos already run. The Revenant's reform, the Kári final's "no forfeit" and the clean-bind toast are game-side hooks (A already needs the story-bind hook).
- Familiar-Ari and familiar-Unraveller are followers, not roster entries, so `characters.json` and the export are untouched. If r wants them as battle familiars (open question 8), they start in familiar-db and need r's approval like any new character.
- Remove `yhwach` from A's seat echoes if B ships.

### 7.6 Risks

1. **Tone on Roblox.** Mitigated: no mob, shops serve you, "gone" never "killed", Kári's tell not wasting. Target Mild.
2. **The catch reads as a rescue.** Paid for by seven seeds and Ari's dark choice ("If I told you, you'd stop."). Playtest: ask "who decided?" after the ceremony.
3. **Rule load.** Nine rules plus the contract (main B). B-lite removes the contract layer.
4. **Predictability.** v2 softens it: Kyoto's blackout keeps its audio, the catch there is framed away from the tear, and the aristocrat says "Neither did I." instead of confessing the catch. Sharp players may still call it at Ci11, which is fine.
5. **Plot-hole picks #2, #3, #8 (and #1, #6).** The catch, the stitch and the finale all stand on them. If r changes one, re-check scenes B15-B30, 74, 79b, 92, 94 first. v2 writes both versions where a fix hangs on a pick: Ci11 (#1), 74 and 92 (#2), LOCAL MODE (#8), P5 and 99 (A vs E's prologue).
6. **Shared servers.** Many per-player swaps; all client-side, but QA must test two players in one city at different quest steps.
7. **VS1.** City 1 needs only: the sticker texture and Sól's line (both takes recorded), the ticker, the villain wall (fourth face per r's main/lite pick; header swappable), the shelter needle, the slot decal (dark), Sól's past-tense quest log. All read as flavour if r later picks A. The word for the old device is settled as **"prototype"** (A's), so CT9 can record.
8. **"This is just The Dark Knight."** See Player perception, backfire risks.

---

## 8. Open questions for r

1. **Main B or B-lite?** Blocks one City 1 line ("company" or "people") and one poster face. Lean (critique and judge): B-lite as default, main B if r's double reversal is the point.
2. **Your title:** "the Unraveller" (lean), "the Unbound Champion" or "the Loose Thread"? And the spelling: "Unraveller" (British, matches the game's other text) or "Unraveler" (one L, how most players will type it; safer for search and wiki pages). Lean: one L if the title stays, because search splits otherwise (critique 31).
3. **Ari knows and stays silent** and says "Go on." at the OPEN wait. Too dark, or right?
4. **Knot levels:** fixed per Knot (lean, 8-level step possible) or scaled by the order you clear them (slot 2 = 74, slot 3 = 77)?
5. ~~The frozen lagoon~~ Settled in v2: A's warm lagoon (it was reversing City 1's clue).
6. **Device version:** v1.0 only after the stitch in B (A sets it at the start of the post-game). OK?
7. ~~Predictability of the catch~~ Settled in v2: "They didn't let go. Neither did I." Re-open if playtests say the catch comes from nowhere.
8. **Familiar-Ari and familiar-Unraveller:** followers only (lean) or battle familiars (new characters, r's approval, familiar-db first)? v2's echo battle at 75 uses Ari's existing roster familiars, so it needs no new character either way.
9. ~~HOLDER LOAD counter~~ Settled in v2: Knots only (solo progression). 94 to 70 over the three Knots left, "KNOTS HELD n/7".
10. **Hrafn's door scene** is now two lines, the second new: "They'd never let me crown you. They'll let you take it." OK as Hrafn's motive?
11. **Ugla** (main B only): text-only engineer with two scenes, a rematch, and a Baymax. OK as text, or does r want a sixth voiced role (breaks the five-voice rule)?
12. **A's rule-6 extension** (a person's copy needs an un-skimmed thread): B can't take it (Kári binds familiar-Unraveller with the core running). If r accepts it for A, B needs another way for Kári's bind to hold.
13. **Ari's rookie-card quest (SQ-B4):** Kári leaves the seventh card with no line. Enough, or one text note?
14. **Quest log as Sól's book**, titled FAMILIAR: needs a decision before City 1's text is final (shared with A's module M7).
15. **Sól's line in B** is "The Knots pooled the pressure. Tie them, and the holder can carry it." That splits B from A's settled "Tie them, it settles." OK to add as a "Left for r" row in the consistency file?
16. **Kári's final stake** "If you win, you carry it. If I win, I do." OK for Kári, or too plain?

---

## 9. Player perception

How route B reads to a 9-15 player on Roblox, what it seeds, and what can go wrong. Everything here uses only content already in this plan, unless it is tagged `[P]` as a small new text or decal.

### 9.1 Each big beat: first read, and what a rewatch shows

| Beat | First-time player reads it as | A rewatch shows |
|---|---|---|
| P5, the slot on Hrafn's prototype | A cool old device. | The slot is **dark**: Hrafn was never the holder. |
| T2, the peeling sticker | A joke about a lazy rebrand. | Step 1 of the chain: same people, a new logo. |
| R4b, "Only if you let go." | Shelter tutorial flavour. | The rule that saves your life at B20b. |
| CT9, Ari's white line, "Don't worry about that one." | Ari is tired and kind. | The holder's mark, and Ari already hiding it. |
| 4.8, "Kith didn't do it." | The Ward are the bad guys. | Only half true. The blame was a deal (80). |
| Ky10, the blackout and Kestrel's catch | The surge fried the screens; a cool save. | A full rehearsal of the ceremony, in 4 seconds. |
| Ky12b-12c, Ari's page and the badge case | Ari is curious; a nice moment. | Ari learns a copy is loose. The only time Ari touches something of yours. |
| 6.7, "They didn't let go. Neither did I." | The aristocrat is grieving. | The catch, described in advance: someone has to be close enough. |
| Ci11, the slot lights, "Where did you get that?" | Ari is shocked by how strong you are. | Ari learns you carry the key, and decides. |
| The OPEN wait, "Go on." | Encouragement. | Permission to take your place. |
| B15-B25, the catch | Shock, then "Ari saved me." | Your hand opened. Ari decided for you. |
| 70, the broadcast | Hrafn is lying about you. | Every word is true. It only leaves things out. |
| 79b, Kári accepts | Betrayal. | Kári took the weight knowingly, the one thing Ari asked nobody to do. |
| 80, the blank | A company did evil paperwork. | Your name was filed the night of the ceremony. Sól signs under it. |
| 92, Hrafn at the door | Hrafn is manipulating you. | Hrafn needs you to *take* the seat, because nobody would crown you. |
| 93-94, Kári and STITCH | The final battle; you won. | The tutorial's motion, finished. You tied the key and kept the weight. |
| 99, familiar-Unraveller | A creepy copy of you. | A gift: only Kári can bind it, and Kári gives it to you. |
| 100, the FAMILIAR cover | The title card. | The whole quest log was Sól's book, and it has the game's name. |

### 9.2 Community theories it seeds

| # | What players see | The theory | The truth | Content that proves it |
|---|---|---|---|---|
| 1 | "forwarded by: U." on Hrafn's alert; a scratched fourth face on the walls (main B) | "Who is U.?" | Ugla, Kith's engineer, who let you in and then did their job. | 4.11, 4.5b, R4a wall, the agreement at 80. `[lite: no theory]` |
| 2 | A scraped slot in Prague, a blank brass plate at school, a name line on a contract | "The three blanks": the game told you at Prague you'd be the villain. | True. | 6.10, 73, 80; SQ-B2's "Three blanks" page. |
| 3 | HOLDER LOAD falling after 94, "KNOTS HELD 7/7" | "Hrafn won." | Both are true: Hrafn's "nearly there" comes true, under your name. | 92, the After-the-finale load line. |
| 4 | Ari's voice: "If I told you, you'd stop." | "Ari is the real villain." | Ari decided for you, out of love and with the wrong cost. Evidence on both sides, by design. | 69 VO, the OPEN wait's "Go on." |
| 5 | Kári's Prague "backup" line, Kári in the seat | "Kári knew the whole plan." | Kári knew the cost (read Ari's message), not Hrafn's plan. | 79b "I know. I read it.", 92 (Kári doesn't know), 93's stake line. |
| 6 | "I was like you once." | "Familiar-Ari is really Ari." | Left open on purpose. Sól's "Ari held your thread. That counts." is the only hint. | 75, 99. |
| 7 | Hrafn's prototype has the same slot | "Hrafn could have turned it off any time." | Only the holder's slot is live; Hrafn was never the holder. | P5 (dark slot), CT9 (dark), Ci11 (lit). |
| 8 | Black device, dissolving hero, LOCAL MODE | "You died, and the post-game is a dream." | You let go and were caught. | B20b, B30; at 99 your own Thread finds "Nothing answers." on your copy and Kári's works. |
| 9 | Your starter stands over you at B27 | "Your starter knew what Ari would do." | Familiars always guard facing out (Goku's pose at the Hawaii photo op). | H10, Ci11, B26-B27. |
| 10 | "KNOTS HELD 4/7" | "The seventh Knot is the dead city." | The seventh is under the seat. The dead city stays a Fray. | The map at 89; Yhwach at 91. |
| 11 | The "returned" prototype in the Prague case | "The aristocrat could have saved their rival." | They could have, and chose to swap the prototype and live. | 6.6, 6.7 "I let them swap mine." |
| 12 | The prototype's log at 69 `[P]`: last line "BIND: [your name]. RELEASED." | "For three seconds you were Ari's familiar." | Ari's catch was a bind of your thread; the log can't tell a thread from a familiar. | 69 (one text line on the prototype's screen, in shot 5). |

### 9.3 Talking points built on the word "Familiar"

1. **The notebook cover (100).** The quest log was Sól's book all along, and its cover says FAMILIAR. "The title was the twist" videos say the name in every sentence.
2. **The boot line moves with the story.** "Familiar v0.9.1" until the core relights, then "Familiar v1.0" only after you STITCH. "The game only finishes updating when you tie the key."
3. **"Familiar v0.9.1 / LOCAL MODE"** at B30 `[P]` (the two boot lines shown together). "The game goes offline from its own name the moment you win."
4. **"Your Familiar is a gift from the person who copied you."** At 99, only Kári can bind familiar-Unraveller, and Kári releases it to you. This is the sentence players will quote.
5. **Familiar-Ari's dex line** `[P]` (T): "Looks familiar. Is one." Short, shareable, spoiler-light.
6. **Familiar-Unraveller's dex** (Ward's voice): "Said 'Trust me.' Everyone did." Personal by tallied pick, which suits screenshots.
7. **"For three seconds you were a familiar."** The catch is a bind played by someone else (B23), and the prototype's log says so (9.2 #12).
8. **The credits** `[P]`: the cast list's last line reads "and the Unraveller, as a familiar". One text line, after the voiced cast.
9. **Kári won't say your title** ("I won't use it.", 81), and the game never shows it on a nameplate. The only names you carry on screen are your own and "familiar".

### 9.4 Easter eggs unique to route B

| # | Where | What | Nods to |
|---|---|---|---|
| 1 | Krusty Krab, R4a and 75b | "Kith Krabby Patties", then "Same patty. New name.", then the Customer title | SpongeBob's Krusty Krab and real-world rebrands |
| 2 | Every patch note from CT5 | "build KTH-3.0", then "KTH+WRD" after 94 | Build tags in real patch notes |
| 3 | Akihabara server aisle, 4.5b | Baymax dusting server racks, one by one | Big Hero 6's carer robot |
| 4 | Your third Knot, 78 | Gold Ship forgets whose side it's on: "Who are you again?" | Uma Musume's chaotic Gold Ship |
| 5 | Loch Ness, 82 | A wet hand-print on your poster on later visits | Loch Ness hoax photos |
| 6 | STITCH, 94 | The caption "Kintsugi, in your own bond." and gold seams on the core | Kintsugi, gold repair of broken pottery |
| 7 | The six Ari cards, SQ-B4 | Seven cards in all, one per city plus the rookie card | The trend-era League's seven badges (A's jacket with seven patches) |
| 8 | 94's toast `[P]` | The toast's timestamp reads 23:07 | Patch day's minute, the game's number thread |
| 9 | Akihabara skyline, 4.2 (main B) | One lit window in the dark Kith tower | Ugla: "the light someone forgot to switch off" `[lite: drop]` |
| 10 | 99 | Familiar-Unraveller's ticker-tape scarf scrolls your tallied pick | TV news tickers; the broadcast at 70 |
| 11 | 96 | The teleprompter says "SEIZED"; Kári says "held" | Teleprompter gaffes on live news |
| 12 | Prague trophy case, 6.6 | The "returned" prototype; the aristocrat taps it after 94 | The swap that saved the aristocrat's life |

### 9.5 Backfire risks and fixes

| Risk | How it shows up | Fix |
|---|---|---|
| **"This is just The Dark Knight."** Also "Ari is Itachi", "Hrafn is Gendo". | The top comment on every ending video. | Lead trailers and store text with the **motion** (flick, draw, stitch / nothing / stitch) and the **title** (FAMILIAR, the copy only your rival can catch). Never market "you become the villain". These are the parts Dark Knight doesn't have. |
| **"The game punished me for winning."** | 1-star "game hates me" reviews; "the ending is depressing". | Act I ends warm: Viti's door (73), familiar-Ari's warm idles (75), the Customer title (75b). Shops always serve you. Kári's 96 line ends on relief. |
| **Rating.** Ari dissolving; your hero dissolving. | Reports to Roblox; parents. | Light and thread only, no body, no pain. Text says "gone", never "killed". Goku is recalled, never dissolved. Target Mild. |
| **"You are Kith."** | Kids read the poster header, not the face. | The header swaps to "UNRAVELLER" (73). |
| **Players use "Unraveller" as an insult.** | Chat bullying between players in shared servers. | The title never appears on any nameplate, chat tag or other player's screen. Posters with your face are client-side and only you see them. Barks come from NPCs only. |
| **Your face on posters.** | A player worries other people see their avatar as "the villain". | Only you see your face on walls; others see their own state. Say so once, in the 73 tooltip `[P]`: "Only you see this." |
| **"Hrafn lied."** | Players call Hrafn a liar, then feel cheated when the dex proves the opposite. | Every Hrafn line is true. Sól's notebook page after 70 says it (T): "Every word was true. That's what makes it work." |
| **"Kári is a traitor."** | Hate for Kári after 79b. | Kári never insults you on air and never leads retrievers. 81's "I won't use it." and 93's stake line show Kári's side before the finale. |
| **"Ari is a creepy ghost pet."** | Familiar-Ari called creepy. | Owner-only, warm idles, waves at Viti. Its one real line is kind. |
| **Spelling splits search.** | "Unraveller" vs "Unraveler" in wiki and hashtags. | Pick one before release (open question 2; lean one L). |
| **Spoiler thumbnails.** | "ARI DIES" thumbnails ruin the catch for new players. | Post-game scripts stay on the server until unlocked. Asset names avoid "Unraveller", "catch", "Ari_death". The 100 spoiler card asks players to let friends find theirs. |
| **Datamined legendaries.** | A legendary spotted before the post-game. | No legendary appears before the ceremony, not even one frame. B does not take D's one-frame Saitama module. Under the seat, the echo list (including Saitama) is post-game only. |

---

## Changes in v2

- Version header v2; lean set to ship B-lite; B-lite marks kept everywhere.
- "Kit" replaced by "prototype" everywhere (it sounded like "Kith"; critique 19).
- Contradictions table: rows 4, 10, 13, 15 updated; rows 16-21 added (catch vs rule B1, slot vs screen, LOCAL MODE, Goku recall, "the seat", warm lagoon).
- Summary: the catch now includes your hand opening; playtime deltas updated.
- P5: the slot shown dark; both versions for A vs E's prologue.
- R4a and 4.5b: Ugla's grey streak replaced by a pencil (the streak is Ari's drain tell).
- H10: Ari looks at the poster's date, not the name.
- CT9: the slot shown dark.
- 4.8: "U." removed from the proof page; 4.11 is the only "U." before 80.
- Ky10: blackout of the device UI only, festival audio kept; the catch framed away from the tear.
- Ky11: the reboot lands on the network.
- Ky12c (new): Ari hands back your badge case on the steps, no line.
- 6.7: the aristocrat says "They didn't let go. Neither did I."
- Ci11: Ari's slot lights; Ari looks at you, not your screen; both versions for pick #1.
- Ceremony: B20b "Your hand opens." added (you let go); B22 shows the four; B23 catches the loose end; B26 Goku recalled with the standard flash; B30 reboots into LOCAL MODE.
- Who saw the catch: now includes the four.
- Post-game systems: LOCAL MODE rule (both versions for pick #8); Kith = account network in main B; retrievers cut to two scripted fights; route rule box added; Knot count fixed at seven.
- 69: Ari's prototype message voiced (3 lines); A's photo note is now text; message text capped at 3 lines.
- 70: Hrafn flown to Akihabara by helicopter (fixes being in two places).
- 72: a playable walk, not a 20-second hold.
- 73: no circle on your photo; villain-wall header swapped to "UNRAVELLER"; familiar-Ari waves at Viti.
- 74: Sól's B-only line "The Knots pooled the pressure. Tie them, and the holder can carry it."; pages optional in the kitchen and pinned at Knot 1; both versions for pick #2.
- 75: familiar-Ari battles (3-familiar echo, Lv 66) before the bind.
- 75b (new): SpongeBob's Customer title moved into Act I.
- Act II: the "Ward falls back" shot used once; the Gold Ship ambush at your third Knot, whichever city.
- 76: A's warm lagoon and harbour-master line.
- 79b: the feed cuts to the Ward logo on "It will cost you what it cost Ari."
- 80: fires on the first Akihabara visit after Knot 2; agreement cut to 3 lines; camera stays on Sól's hand and pen.
- 80-lite: same trigger; camera on the pen.
- 81: Kári: "They've got a name for you now. I won't use it."
- 82: Nessie stays and blows a bubble.
- Act III renamed "Kári takes the seat"; 89 made wordless (Hrafn lowers a hand; retriever icons fade).
- 91: "under the seat" replaces "under the summit"; set renamed `seat-knot`.
- 92: Hrafn down to two lines, with the new crown line; both versions for pick #2.
- 93: Kári's stake line "If you win, you carry it. If I win, I do."
- 94: toast "Bind: clean. Anchor: held."
- 99: no explanation for "Nothing answers." or "I was like you once."; both versions for A vs E's prologue.
- HOLDER LOAD: Knots only, 94 to 70 over the three Knots left, "KNOTS HELD n/7"; server counter cut.
- Battles: familiar-Ari echo added; Gold Ship moved and re-levelled to 74-75; retriever patrols cut; Yhwach under the seat.
- Fray and Knots: the seat Knot keeps A's name.
- Side quests: SQ-B1 part 2 moved to 75b; SQ-B3 replays replaced by text entries.
- Clues: "U." row updated; rows 14-17 added.
- Build notes: voice table redone (still about 47), reused-audio list added, 3-line document cap, new VFX and props, world-state table (warm lagoon, header swap, no circle, boot line), save field uses, risks updated, VS1 word settled as "prototype".
- Open questions: 5, 7, 9 settled; 2 adds the spelling; 10 reworded; 15 and 16 added.
- New section 9, Player perception.

## Changes in v3
- Scene 90, Ásdís: "since patch day" became "since the arenas opened" (A rule 2: nothing skimmed on patch-day night).
- New `[D#15]`: Yhwach is the seat Knot's legendary; Gojo moves to the summit road. Added as fix row 22; scene 91, the after-finale binds and the Yhwach battle row are tagged.
- Kyoto scene 9, Ari: "hit a Knot in Hawaii" became "hit the node in Hawaii" (8 words; Hawaii H9: Akainu struck the node).
- Person-copy references cite "A rule 6" (fix row 10, scene 75), not B's "rule 8".
- Kyoto anchor "14 Gold (the toast)" became "17 The wrong theory (the gold toast, ex-14)" (05-kyoto merged 14 into 17).
- Sól's "holder can carry it" split from A is now a "Left for r" row in compare/consistency.md.
