# Route B: The Villain's Name. Production plan (v1, 2026-12-10)

Draft for r. Nothing here is final. This plan expands `/tmp/story/routes/B-villains-name.md` (route v3, which already applies the round-2 critique `/tmp/story/critique/B-round2.md`) to the depth of the route A city files in `/tmp/story/cities/01..08`. It plans **main B**. Every piece that **B-lite** changes or drops carries a **`[lite: ...]`** mark.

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
| 4 | Judge 3a-15 | Hrafn's device: "League kit" (B) vs "old Kith prototype" (A) vs "test unit" (E). | One prop: A's white prototype with taped hinge and amber screen **is** a League kit. B adds one decal (the gold-glyph sealed slot) and the word "kit" in dialogue. The Unbound's amber devices in `[A:R7]` are the same run. |
| 5 | Judge 3b B-1 | "You hold the core forever and live, when Ari burned out": stated, never shown. | Shown: the **HOLDER LOAD** glyph line (A's static line 7, "HOLDER LOAD 94%" in the Prague maze) comes back on your device after the finale and visibly drops with each Knot anchored and as the region binds (section 3, After the finale). Ari's number was high because no one could anchor the Knots while the core skimmed. |
| 6 | Judge 3b B-2 | Hrafn's endgame bet looks reckless. | Hrafn's bet is made rational on screen: you now know turning the key as holder means you go with it, and nobody is left to catch it. One added Hrafn line at scene 92 (11 words). Kári gave Hrafn Ari's message ("I know. I read it."), so Hrafn knows you read it too. |
| 7 | Judge 3b B-3 | Why the public blame holds when Wren confesses live. | Shown: the Ward's broadcast shows your device's log as proof; Wren has no proof (Wren's device was seized in Kyoto) and is the Unbound leader the region blames for Hawaii. Crowd barks say so (scene 79). |
| 8 | Route vs voice rule | Route v3 voices Ugla, the lieutenant ("Yours. Hold tighter."), the shelter clerk ("Only if you let go."), the four, the Wardens, the streamer, retrievers. | All text only. Voice estimate redone in section 7. |
| 9 | Route vs `[A:Ci5]`, `[A:PG-2]` | Route B says the hallway circle is "the school's tradition, the same teacher" and Ari's hallway hook ends empty. A's lodge cork board shows five circled class photos in five schools (Hrafn's recruiting mark), and Ari's note is on the **cork-board copy**, not the hallway original. | Keep A's meaning of the circle and A's photo source. B keeps only the **brass plates** (the school's tradition: "OUR CHAMPION" under Ari; a blank plate under yours). The hallway keeps Ari's photo. |
| 10 | Route vs `[A:Pr6.7]` | A's aristocrat says "Their old Kith device couldn't hold it", and A proposes a rule-6 extension (a person's copy needs an un-skimmed thread). B cut "kits can't hold big data" (critique P1), and in B Kári binds familiar-Unraveller after the core is relit. | B's line: "The Knot surged mid-stitch. Their thread snapped. They didn't let go." (T). B **does not take** A's rule-6 extension; the aristocrat's nightly tries fail on rule 8 alone ("They never let anyone close."). The Revenant is never bound in B. |
| 11 | Route internal | Kith tower "fully lit" at beat 80 (before the core relights at 89), but the world-state table ties "fully lit" to relit. | World swaps key off the **quest step**, which the save already has. The tower lights at 80 and stays lit. No new world flag. |
| 12 | Route vs `[A:Ky15]`, `[A:Ci11]` notes | A's notes say Ari never learns about the key. | Labelled `[D#3]`: B's Ari learns a copy is loose (Kyoto) and that you carry it (Champion battle). |
| 13 | Consistency pass | B beat 60 lacks Hrafn's "Strong reading. Good."; B 74 lacks Sól's "pooled" line. | Both kept (= A). |
| 14 | `[A:Ci-shot 14]` | A's 60-second OPEN-wait line "...after the ceremony." means Ari will tell you later; B's Ari has decided not to. | B's wait line: Ari (V): "Go on." |
| 15 | `[A:Ky10]` | A: during the four seconds "only your static plays". B rule 5: Ward devices go black. | B: total silence for 4.0 s, every Ward screen black (yours too), the Unbound's kits stay lit. It rehearses the ceremony's dark exactly. |

---

## 1. Summary

**What route B does to the player.** For six cities it is route A with about two dozen extra seeds, most of them a second long: a peeling sticker, a poster wall, a needle catching a released bond, a slot on the back of an old device, a screen that goes black for four seconds. At the ceremony the player turns the key exactly as in A and believes they won exactly as in A. Then the hall goes dark, the bond snaps, and Ari catches it with a device the player was shown seven times. The player survives, reads the truth secondhand through Kári's face, and is named on air, truthfully, as the one who shut the core down. The post-game is played as themselves, the most hated Keeper alive, anchoring Knots while the Ward rebuilds the core around Kári. It ends with the player beating Kári and tying the key shut inside their own bond: they hold the world, under the villain's name, and nobody thanks them. After the credits, the world's story about them becomes a familiar that only Kári can bind, and Kári gives it to them.

**Playtime vs route A.**

| Part | A | B | Delta |
|---|---|---|---|
| Prologue to Prague (cities 1-6) | as city files | + seeds | about +8 minutes (Ugla scene 3, Kyoto blackout and catch 1, Ari's page 0.5, shelter needle 1, sticker 0.5, Prague lines 1, small shots 1) `[lite: about +5]` |
| Circle and ceremony | about 6 min + OPEN wait | about 7 min + wait | +1 minute (the catch) |
| Post-game critical path | about 4.5 h (as Kári) | about 4 h (as you) | -0.5 h: four required Knots instead of six, no avatar swap. Act I 30 min, Act II 2.5 h, Act III 30 min, Act IV 20 min. |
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
| P5 Tutorial | Hrafn's white prototype is a League kit. As Hrafn turns it to bind, the camera passes its back for 1 s: a sealed slot with a small gold glyph. Bind order = A (Senku first, then Murata). | none | `{set: hill, who: [mentor], close: true, fx: [thread], cap: "An old kit. A sealed slot."}` | `[D#11][H#8][H#3]` | same |
| T1 Montage | Ticker: "KITH DEVICES BLAMED FOR TEARS. KITH SHUT DOWN BY EMERGENCY ORDER." A crowd tears a Kith sign off a shopfront (3 s). | ticker text only | `{set: montage, who: [], fx: [tear], cap: "KITH SHUT DOWN BY EMERGENCY ORDER."}` | `[D#1]` | same (in lite, Kith is already a shell) |
| T2 Breaking the promise | The free device's Ward sticker has a peeling corner. In the inventory's 3D view you can turn it: a Kith logo underneath. The first time you open the view, Sól leans in. | Sól (V): **"Same device. Same company. New logo."** (6) | `{set: booth, who: [sol, you], close: true, say: [[sol, "Same device. Same company. New logo."]]}` | `[D#1][P]` step 1 of r's chain | **swap:** "Same device. Same people. New logo." Record both takes. |
| R4a Krusty Krab | The villain wall beside the shop: "KITH DID THIS", Kith's board of four faces; the fourth scratched but recognisable (round glasses, grey streak: Ugla). | SpongeBob (T), sweeping: "Nobody's buying Kith Krabby Patties anymore." Starts SQ-B1. | `{set: krusty, who: [fam:spongebob], cap: "KITH DID THIS."}` | `[D#10]` | **swap:** fourth face fully scratched out |
| R4b Shelter | After the clerk's A lines, re-homing is shown as the bind played backwards: you press RELEASE, the gold bond line leaves your device and the clerk's Ward "needle" catches it mid-air. Then a reply prompt. | Prompt: "Can anyone take mine?" Clerk (T): "Only if you let go." Clerk (T): "Every one of them is still helping." (A line, kept last) | `{set: booth, who: [staff, you], fx: [thread], cap: "RELEASE. The needle catches it."}` | `[D#11][H#9]` rule 4 | same |
| R7 The glimpse | A's shot 4 (amber device) now also shows: no Ward sticker on any of the herders' devices. | none | (A's shot, one texture) | `[D#11]` | same |
| R8 Gatehouse | The quest log's past-tense voice (Sól's record) runs from here, no header. | none | none | `[P]` | same |

Voiced boxes added in City 1: **1** (Sól's sticker line).

### 2.2 City 2, Hawaii (`cities/02-hawaii.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| H10 The Ward blames the Unbound | Behind Ari at the photo op, locals paste a fresh "KITH DID THIS" poster. Ari glances at it for one beat. A news caption under the feed. | Caption (T): "Champion: 'Rough week.'" | `{set: tv, who: [champion, fam:goku], cap: "Ari looks at the poster. One beat."}` | `[D#10][H#2]` | same |
| H10 | Ari's device on the lectern is the scuffed League kit, no sticker. No line, no close-up. | none | in the wide | `[D#11]` | same |
| District 4 | One villain-wall poster on the market terrace (no new scene). | none | none | `[D#10]` | swap face |

Voiced boxes added: **0**.

### 2.3 City 3, Cape Town (`cities/03-cape-town.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| 5 The update | Patch notes' last line, small print: "build KTH-3.0". | (T) "build KTH-3.0" | (A's card) | `[D#1]` | same (read as "lazy rebrand") |
| 9 The Champion at night | Ari's device on the grass is a League kit: scuffed, older, no sticker. In its corner, a thin steady **white line**. Its static still hisses (A, rule 8); the white line is the label. Optional prompt "Old device?" after A's tallied pick #3. | Ari (V): **"League kit. First one they made. I never let them swap it."** (12) · Ari (V), before you can ask about the line: **"Don't worry about that one."** (5) · Ari (V), sitting down heavily: **"Somebody hit a Knot in Hawaii. I felt it."** (9) | `{set: yard, who: [champion], close: true, fx: [static], cap: "A white line in the corner."}` · `{set: yard, who: [champion], close: true, cap: "A sealed slot. The same glyph."}` (as Ari pockets it) | `[D#11][D#13][H#2]` | same |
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
| 4.8 The proof | At the bottom of the founders' sign-off page, a second signature block, half cut off by the scroll: "Countersigned for Kith: U." Readable only on pause. No margin note change (A's "Centre first" kept). After A's "We were right. They opened them.", Sól says step 2. | Sól (V): **"Kith didn't do it. The Ward did, and played the hero."** (11) · Ugla (T), from the door, very quietly: "Now you know who the villain is." | `{set: vault, who: [], close: true, cap: "Countersigned for Kith: U."}` · `{set: vault, who: [sol], close: true, say: [[sol, "Kith didn't do it. The Ward did, and played the hero."]]}` | `[D#1][D#2]` step 2 | **swap:** no "U.", no Ugla. Sól (V): "Kith took the blame. Kith's own people did it." |
| 4.11 Hrafn deletes the alert | The pop-up's header reads "forwarded by: U. (KTH ops)". | (T) header only | (A's shot) | `[D#2]` | **drop** (A's header) |
| 4.13 Ari's broadcast | The white line is visible on Ari's kit for anyone who freezes the frame. Ari's off-mic "Five months. Feels like ten years." = A. | none new | (A's shots) | `[D#13]` | same |

#### 4.5b Ugla `[P][D#2]` (solo) `[lite: drop]`

- **When:** evening, after the lobby. **Where:** a side room off Kith HQ's lobby, behind a door with a working light: a small office and a server aisle. **Who:** you, Sól, Ugla, Ugla's Baymax.
- **What we see.**
  1. A tired engineer in a Kith hoodie, round glasses, a grey streak in their hair. Players who looked at the villain wall can match the face.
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
| 8 Lanterns | Kestrel is on the forecourt among the lure-carriers, a scuffed kit on their belt. | none | in the wide | `[D#11]` | same |
| 10 The four seconds | Replaces A's sound rule. When the node dies: **every Ward device goes black** for exactly 4.0 s, yours included (screen dead, static icon gone, no static audio: total silence). The Unbound's kits stay lit, the only light on the forecourt besides the tear. Then the stitch beat (below). Then A's freeze. | none | see below | `[D#11][N#1][H#7]` rule 5 | same |
| 10 (added beat, 2 s slow motion) | A Seireitei Keeper is mid-bind on a stray pouring out of the torn street. Their device goes black mid-stitch; the half-tied gold thread whips free across the street. Kestrel catches it with a kit, finishes the stitch, and as the node snaps back on, releases it; the Keeper's rebooted device catches it. | Kestrel (T): "Yours. Hold tighter." | `{set: (new) festival, who: [staff], fx: [thread, tear], cap: "A half-tied thread whips loose."}` · `{set: festival, who: [unbound], close: true, fx: [thread], say: [[unbound, "Yours. Hold tighter."]]}` | `[D#11][H#9]` rules 4, 5 | same |
| 11 The hand-off | Your device reboots with a chime one frame before "Takemichi used Handshake Leap!" (the key passes as data into a live Ward device). | none | (A's) | `[H#1]` | same |
| 12 Wren taken | As the freeze closes on Wren, a folded page falls from Wren's coat and skids across the stones. | none | `{set: festival, who: [], close: true, cap: "A folded page skids across the stones."}` | `[D#3][H#3]` | same |
| **12b Ari's page** (new, 15 s, solo) | While the guard waves you out, across the floor Ari walks down from the dais, looks at the frozen villains, at the node, at you. Then bends, picks up Wren's page, unfolds it. Insert, Ari's view: the gold glyph from Ari's own slot, a serial, a stamp **"COPY TAKEN"**. Ari folds it and pockets it. | none | `{set: festival, who: [champion], cap: "Ari picks up Wren's page."}` · `{set: festival, who: [], close: true, fx: [thread], cap: "COPY TAKEN."}` | `[D#3][H#1][H#3]` seed 5 | same |
| 15 "Held securely." | Ari's look into the lens = A. Added: Ari's free hand rests on the coat pocket where the page is. | none | (A's) | `[D#3]` | same |
| 14 Gold (the toast) | For one frame when the gold first shows in your static, the flecks gather into the glyph (Hrafn's kit, Ari's slot, Wren's page). | none | `{set: ryokan, who: [], close: true, fx: [static, thread], cap: "(one frame) the glyph"}` | `[H#1]` | same |
| 17 The wrong theory | After Sól's A lines, your starter, beside you on the futon, says your top tallied pick back in a speech bubble (T): "We stop them." / "I'll win." / "Trust me." | starter bubble (T) | `{set: ryokan, who: [fam:starter], close: true, cap: "It says your words back."}` | `[P]` copy-rule seed | same |

Voiced boxes added: **0**.

### 2.6 City 6, Prague (`cities/06-prague.md`)

| A scene | B adds or changes | Exact lines | Shots | Tags | Lite |
|---|---|---|---|---|---|
| 6.1 The split | Sól's record changes voice from here: Prague entries are short and end "(You told me this later.)". | quest-log text | none | `[P]` | same |
| 6.6 Hellsing Manor | In the trophy case, a League kit with an open, empty slot, label: "returned". | (T) label | `{set: (new) manor, who: [], close: true, cap: "\"Returned.\""}` | `[D#11]` | same |
| 6.7 Down into the castle | Replace A's line "Their old Kith device couldn't hold it. They didn't let go." with B's line. Cut A's rule-6 extension note. Add the aristocrat's two-line confession after "They never let anyone close." | Aristocrat (T): "The Knot surged mid-stitch. Their thread snapped. They didn't let go." · Aristocrat (T): "When their thread snapped, I was close enough to catch it. I didn't." · Aristocrat (T): "I let them swap mine." | `{set: (new) castle, who: [staff], close: true, cap: "\"I was close enough to catch it.\""}` | `[D#11][N#2]` seed 6 | same |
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
| 11 The Champion (before) | Shot 3 changes: Ari's kit on their belt shows the white line as well as the hiss. | | `{set: (new) hall, who: [champion], close: true, fx: [static], cap: "The white line. Always there."}` | `[D#13]` | same |
| 11 (battle, Ari's third turn) | Your gold flecks flare (the key near the core). Ari is close enough to read your screen. Ari covers the mic with one hand and mouths the question: no audio, subtitle only. Then, hand off the mic, for the camera, voiced. Ari fights on at full strength (no forfeit, A's rule). | Subtitle only: *"Where did you get that?"* · Ari (V): **"Never mind. Keep going."** (4) | `{set: hall, who: [champion], close: true, cap: "*Where did you get that?*"}` | `[D#3][H#2]` seed 7 | same |
| 11 (after) | A's shots 2-3 become: Ari's static stops **and the white line goes out**; your static jumps **and the white line appears** on yours. Through the hall's glass, a thin tear opens on the summit road and scars over (no line). After A's "Not here.", one more line. Ari doesn't leave; while you heal, Ari types on the kit and doesn't send it. | Ari (V): "Not here." (A) · Ari (V): **"After the ceremony. Please."** (4) | `{set: hall, who: [you], close: true, fx: [static, gold], cap: "The white line moves to you."}` · `{set: hall, who: [champion], close: true, cap: "Ari types. Doesn't send."}` | `[D#3][D#13][H#2]` | same |
| 12 The interval | = A. | | | | |

Voiced boxes added: **2**.

---

## 3. Full event scripts for the divergent chapters

### Chapter 10. The ceremony and the catch (solo place)

Built on the Circle file's section 6 shot list. **Part A** keeps A's timings, with three changes. **Part B** diverges after shot 15.

#### Scene 64. The ceremony `[C][P][D#3]` (changes to A's Part A)

- **Shot 1b (new, 3 s, after A's shot 1):** `{set: hall, who: [], fx: [core], cap: "The hall's lights hang from the core."}` The light rig's cables climb into the core's frame. Establishes that the hall's lights run on the core (critique P12).
- **Shot 3 changes:** Ari is not sitting on a step. Ari stands at the dais edge, coat over their shoulders, kit in hand, Goku beside them facing out.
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
| B21 | T+0:17 | 2 s | `{set: hall, who: [you], fx: [thread]}` **A few gold threads tear off you** and fly up into the dead core. No line. | Silence. | none | `[N#2]` seeds 99 |
| B22 | T+0:19 | 2 s | `{set: hall, who: [champion], fx: [thread]}` One screen in the hall is still lit: **Ari's kit**. Its glow and the whipping thread are the only light. Wide enough to show Sól (front row) and Kári (fifth place) are the only faces close enough to see. The crowd beyond is dark. | Silence. | none | `[D#11]` rule 5 |
| B23 | T+0:21 | 3 s | `{set: hall, who: [champion, you], fx: [thread], close: true}` Ari steps in and catches the whipping thread with the kit: **flick, draw, stitch**, the bind the player has done hundreds of times, played once more by someone else. | Silence. A single soft chime, the bind chime. | none | `[D#3][H#9]` rule 4 |
| B24 | T+0:24 | 2 s | `{set: hall, who: [you]}` The thread leaves you. Your hero drops to the glass, whole. | Silence. | none | `[D#3]` |
| B25 | T+0:26 | 3 s | `{set: hall, who: [champion], close: true, say: [[champion, "Not this time."]]}` Ari, to you. | **The only sound in the scene.** | Ari (V): **"Not this time."** (3) | `[D#3]` |
| B26 | T+0:29 | 5 s | `{set: hall, who: [champion, fam:goku], fx: [thread]}` Ari dissolves into gold thread and light, no body, no pain. Goku stands guard over the place where Ari was, facing out, then fades too (Ari's familiars go with the bond; Kári finds Goku in the kit at 69). The kit falls and skids across the stage. | Silence. | none | `[D#3]` rating |
| B27 | T+0:34 | 3 s | `{set: hall, who: [fam:starter, you]}` Your starter stands over you, facing out, the way Goku stood over Ari. Never scared. | Silence. | none | `[C]` |
| B28 | T+0:37 | 2 s | Black. | Silence 2 s. | none | |
| B29 | T+0:39 | 8 s | `{set: (new) map, fx: [thread]}` Sól's map, full frame (= A's shot 29): the six arena dots go dark in a ring, Fray marks bleed out from each line; the lighthouse dot stays lit. | Paper, wind, a low note. | none | `[C][N#8]` |
| B30 | T+0:47 | 5 s | `{set: hall, who: [you], fx: [static, thread]}` Back on you, on the glass. Your device **reboots** in your hand: the static **roars**, gold flecks still inside it. **No white line.** | Static roar returns: the first sound since Ari's line. | none | `[D#12][D#13]` |

- **No credits here** (credits come at 98). No title drop (FAMILIAR is the last card's job).
- **Who saw what** (critique P12): the League saw a gold flash in a dark hall, then the Champion gone. Only you, Sól and Kári saw the catch.
- **Ari dies by rule 3 alone** (critique P1): a snapped bond has nothing on the other end, so its catcher carries all of it. Ari thought the switch was good and only the cost was wrong.
- **Boxes in the whole ceremony:** Hrafn 3 + 1, Ari 1 + "Go on." (if the player waits) + "Not this time." = **6-7** (A: 3-4).

---

### Chapter 11. Post-game, as you

**Post-game systems (B's versions of A's section-1 systems).**

1. **You keep your own box.** No avatar swap, no second tab. Kári's post-game team lives in Kári's NPC data, not the save.
2. **The static roars** (vents uncontrolled), gold flecks still in it `[D#12]`. Works as A's compass in Knots. App pop-up: "Network unavailable." Boot screen: "Familiar v0.9.1" until the core relights (89), then **"Familiar v1.0"** after the stitch (94). (A sets v1.0 at the start of the post-game; B moves it to the end, because the device only becomes "finished" when the key is tied.)
3. **Story binds** = A's (`[A]` section 1 system 3): legendaries unravel at 0 HP and you stitch. Before 89 the core is dead, so Threads are uncapped `[H#8]`. Between 89 and 94 the cap is back (Yhwach "Not yet."). After 94 your binds are clean `[D#14]`.
4. **The map is the quest log** = A, plus Sól's notebook pages from 74.
5. **Hostility, rated Mild.** Posters, closed doors, glares, text barks. Shops always serve you. No mob, no thrown objects, no hiding. In-game text says "lost" and "gone", never "killed". Barks quote your **public** words (your tallied pick, as reported); Sól quotes your real ones.
6. **Retrievers** (Ward Keepers with needles) appear as per-player trainer NPCs from 71 to 89 and are gone after.
7. **Levels** match A's Knot curve (section 4).

#### Act I: The name (about 30 minutes)

##### Scene 69. Two notes `[P][K7][D#7]` (solo)

- **When:** straight after B30. **Where:** the ceremony hall under emergency lights, then the antechamber. **Who:** you, Kári, Sól (at the hall's edge), the four (silent, at the dais), Hrafn (on stage, back turned, on a phone).
- **Shots**
  1. `{set: hall, who: [you, fam:starter], fx: [static], cap: "Emergency lights. The hall is half empty."}`
  2. `{set: (new) lodge, who: [you], close: true, cap: "A photo you never saw go in."}` The antechamber bench: in your bag, the cork-board copy of the old class photo, Ari circled, one corner torn (= `[A:PG-2]`).
  3. `{set: lodge, who: [], close: true, cap: "Ari's handwriting."}` The back of the photo.
  4. `{set: hall, who: [kari], fx: [thread], cap: "Kári kneels where Ari stood."}` Kári holds the kit. Its screen is lit: an unsent message.
  5. `{set: hall, who: [kari, you], close: true, cap: "You read it over Kári's shoulder."}`
  6. `{set: hall, who: [kari], close: true, cap: "\"The holder goes with the bond.\""}` Kári thumbs the slot open; the engraving.
  7. `{set: hall, who: [kari], cap: "Kári keeps the kit. Walks away."}`
- **Lines**
  - Ari's note, voice-over (V, = A's PG-2 three lines): "The title is the core. It drains whoever holds it." / "When you beat me, it moves to you." / "I'll tell you everything after the ceremony."
  - The kit's unsent message (on-screen text, one line per beat, not voiced): "I saw the gold. It's their off switch." / "It takes whoever holds the title." / **"I had the lock. Never the key."** / "If I told you, you'd stop. Someone has to finish it." / "So I'll be one step behind you." / "Don't let them give it to anyone else."
  - Engraving (T): "For the holder's last day. The holder goes with the bond."
  - Kári: no line. Not angry yet; empty. Kári keeps the kit, and Goku inside it.
- **Boxes:** 3 voiced (Ari VO), 8 text.

##### Scene 70. The broadcast `[P][D#8]` (solo: plays on your device and the summit screens)

- **When:** minutes later, as you reach the summit gatehouse. **Where:** a generator-lit room in Akihabara (Akihabara is dark), on every screen. **Who:** Hrafn on air; you watching.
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

##### Scene 72. The seventh city, seen with the truth `[H#10][N#1]` (solo, wordless, 20 s)

- `{set: (new) rim, who: [you, sol], fx: [tear], cap: "Site 7. Six times over."}` The camera holds on the dead city, pans to Reykjavík: a ring of new Fray glow around the dark arena. No one speaks.
- **Boxes:** 0.

##### Scene 73. Home `[P][N#8]` (per-player overlay)

- **When:** night. **Where:** hometown square, school hallway, lighthouse. **Who:** you, your starter, neighbours (no lines), Viti.
- **Shots**
  1. `{set: school, who: [], close: true, cap: "Your photo. Circled now."}` Your class photo is up beside Ari's, your face circled in the same marker (= A's hook 11). Under Ari's: "OUR CHAMPION". Under yours: a new brass plate, **blank**.
  2. `{set: yard, who: [you, fam:starter], cap: "Doors close as you pass."}` Your starter walks half a step ahead, calm.
  3. `{set: house, who: [], cap: "KITH DID THIS"}` the hometown villain wall: **your** face pasted over Kith's.
  4. `{set: (new) lighthouse, who: [], cap: "One door open."}`
- **Lines**
  - Hostile barks (T, two shown at random): "That's them." / "Said 'We stop them.' Look what stopped." (tally variant) / "Don't."
  - Viti (T): **"Light's on. Come in."**
- **Boxes:** 0 voiced.

##### Scene 74. Sól's record begins `[P][N#6][H#3][H#8][K2]` (solo; = `[A:PG-13]` moved here and changed)

- **When:** that night. **Where:** the lighthouse kitchen. **Who:** you, Sól, Viti (background, kettle).
- **What we see.** Sól opens a notebook, and the quest-log UI turns into a page in Sól's handwriting for the first time. The scrambled 40% from Akihabara has unlocked on Sól's device: the dead nodes killed the Ward's locks (the same rule that opened Wren's cell `[N#6]`). Three files decode in stitch glyphs: CORE, FAILSAFE, HOLDER (= A).
- **Pages shown (T):** the key's cost page: "the bond-holder goes with it." / the founders' note: "Keep the League running. We need a holder." / the skim tables.
- **Shots**
  1. `{set: lighthouse, who: [sol], close: true, cap: "The quest log is a notebook."}`
  2. `{set: lighthouse, who: [], fx: [static], cap: "CORE. FAILSAFE. HOLDER."}`
  3. `{set: lighthouse, who: [sol, you], say: [[sol, "I told you where to open it."]]}`
- **Lines**
  - Sól (V): **"Every bind paid the core a share. That's why Threads were weak."** (11)
  - Sól (T), half to themselves: "Nothing's bound clean since the night they left."
  - Sól (V): "The Knots were where the pressure pooled. Tie them, it settles." (11; consistency line)
  - Sól (V): "I was right about the vents. I never asked what they held back." (13)
  - Sól (V): "I told you where to open it." (7)
  - Sól (V): "If they're telling it, I'm telling it too." (8)
- **Boxes:** 5 voiced.

##### Scene 75. Familiar-Ari `[P][D#6]` (solo; first quest)

- **When:** dawn. **Where:** the lighthouse hill, where Hrafn bound Senku. **Who:** you, Sól, familiar-Ari.
- **What we see.** The hometown Fray stirs. A stray forms: Ari's face, Ari's campaign jacket, Ari's broadcast smile. It thinks it is still Champion and squares up to you as its challenger. **No battle** (followers-only lean, open question 8): the challenge is the bind itself. Same camera, music and three-step motion as the patch-day tutorial.
- **Shots**
  1. `{set: hill, who: [fam:ari-copy (new)], cap: "It has Ari's smile. The poster's."}`
  2. `{set: hill, who: [you, fam:ari-copy], fx: [thread], cap: "Flick. Draw. Stitch."}`
  3. `{set: hill, who: [sol], close: true, say: [[sol, "Ari held your thread. That counts."]]}`
- **Lines**
  - Familiar-Ari (bubble, T; reuses broadcast audio): "The League is back, and now it matters."
  - Familiar-Ari (bubble, T): "Own a familiar. Help hold the world."
  - Sól (V): **"Ari held your thread. That counts."** (6) Rule 8: a person's copy answers someone they bonded with; Ari's kit held your bond for a second in the dark.
- It never mentions the ceremony. It follows you from now on, owner-only.
- **Boxes:** 1 voiced.

#### Act II: Holding (the Knots, hunted; about 2.5 hours)

**Structure.** Four required Knots: **Reykjavík first**, then **Kyoto** and **one of Hawaii, Cape Town or Akihabara** in either order, then **Prague last** (the aristocrat's gate: "Come back when you've held three." (T)). The other two Knots are optional and stay open. Each Knot uses A's dungeon (one hazard, one puzzle, pressure pockets, heart, story bind) with B's three beats: the Warden's reaction, the bind, one second-reading scene. Every Knot opens with one shot: a Ward team falling back as you arrive.

- Ward team lead (T): "Too strong. Leave it for the four." `{set: forest, who: [staff, staff], cap: "The Ward falls back. You walk past."}` (reused per Knot with the city's set)

##### Scene 76. Reykjavík, Knot 1 (required) `[C][H#8]` (= `[A:PG-10]`, `[A:PG-4]` changed)

- **Changed look** `[P]`: the lagoon is **frozen** in a ring around the dead arena (A has it warm; labelled B change, chosen because a frozen lagoon reads as "the node's hold, gone wrong" and is one part swap).
- **Lines (all T)**
  - Harbour-master: "I set my watch by that lagoon. Now it doesn't move."
  - Shelter clerk (doors open outward; re-homed familiars loose): "Every one of them is still helping."
  - SpongeBob, at your face on the wall: "You're paying, aren't you? Then you're a customer." (SQ-B1 part 2)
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
- **Retriever ambush** on the Tracen racecourse: the retriever rides in on Gold Ship (gag battle, section 4). Retriever (T): "Gold Ship insisted." Gold Ship (bubble, T): "Who are you again?"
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
  2. `{set: tv, who: [kari], close: true, cap: "Ari's jacket. A size too big."}`
  3. `{set: tv, who: [kari], close: true, say: [[kari, "Ari carried it alone. Someone has to fix what you did."]]}`
- **Lines**
  - Hrafn (V): "It will cost you what it cost Ari." (8)
  - Kári (V): **"I know. I read it."** (5)
  - Kári (V), to the camera: **"Ari carried it alone. Someone has to fix what you did."** (11)
  - Hrafn (V): "We light it when the Knots won't crush the holder." (10)
  - Hrafn (V), to the Keepers watching: **"Bind what you can before it lights. After that, nobody can."** (11)
- Kári has just done the one thing Ari's last line asked nobody to do.
- **Boxes:** 5 voiced.

##### Scene 80. Akihabara: the blank (after the third Knot; required scene) `[P][D#1][D#2]` (solo)

`[lite: replace with 80-lite below]`

- **When:** after the third Knot, when you enter Akihabara. **Where:** Kith HQ, fully lit; Ugla's office. **Who:** you, Sól, Ugla, Baymax.
- **What we see.** The tower is fully lit. A giant screen: "KITH RETURNS TO HELP THE WARD REBUILD." Hrafn and Ugla shake hands on screen. Behind them on the office wall, a framed photo of the same handshake, dated before patch day. Ugla asked for you through Sól's notebook app; Sól comes with you.
- **Shots**
  1. `{set: (new) skyline, who: [mentor, ugla], cap: "KITH RETURNS TO HELP THE WARD REBUILD."}`
  2. `{set: kith-office, who: [], close: true, cap: "A handshake, dated before patch day."}`
  3. `{set: kith-office, who: [], close: true, cap: "\"The Ward opens the vents and holds them.\""}` (one line per beat, the camera reads with you)
  4. `{set: kith-office, who: [], close: true, cap: "Your name. Filed the night of the ceremony."}`
  5. `{set: kith-office, who: [ugla], close: true, cap: "\"We held the name. It's yours now.\""}`
  6. `{set: kith-office, who: [sol], close: true, say: [[sol, "No. It's ours."]]}`
  7. `{set: kith-office, who: [sol, you], fx: [thread], cap: "Two names on the page. One on the posters."}`
- **The agreement (on-screen text):** "The Ward opens the vents and holds them." / "Kith takes the public fault." / "If the core is lost, the fault passes to the holder at that time." / a line for a name: **your name, typed in, filed the night of the ceremony.** Signed for the Ward by its founders (Hrafn among them); countersigned for Kith: "U."
- **Lines**
  - Ugla (T): "I wanted one person to know it wasn't us. Then I did my job."
  - Ugla (T): **"We held the name. It's yours now."**
  - Sól (V), before a reply can be offered: **"No. It's ours."** (3) Sól takes the pen from the desk and writes their own name under yours. Ugla doesn't stop them.
  - Ugla offers Baymax's tea and means it. No line.
- **Optional:** Adam Smasher in the GeoFront Knot, Lv 76. The streamer (T), live: "Chat, they shut down a battery that ate people. I'm just saying." The Ward cuts the feed.
- **Boxes:** 1 voiced.

##### Scene 80-lite. The charter (B-lite only) `[lite]`

- **Where:** the Ward's generator-lit Akihabara room from scene 70, empty now. The tower outside stays dark.
- On the desk, Hrafn's printed broadcast script. Stapled to the front, one page of the Ward's founding charter, dated before patch day, Hrafn's signature. On-screen text: "The Ward opens the vents and holds them." / "If the core is lost, the fault passes to the holder at that time." / **your name, typed in, filed the night of the ceremony.**
- Sól (V): **"It's not yours. It's ours."** (5) Sól writes their name under yours.
- Shots: `{set: tv, who: [], close: true, cap: "Stapled to the script: the charter."}` · `{set: tv, who: [sol], close: true, say: [[sol, "It's not yours. It's ours."]]}`
- **Boxes:** 1 voiced.

##### Scene 81. Prague, Knot 4 (required): the duo with Kári `[P][D#7]` (solo)

- **When:** last required Knot. **Where:** Kinderheim 511, the unnumbered door. **Who:** you, Kári, the aristocrat (on the bridge, silent).
- **What we see.** Kári reaches the door when you do. Both want the Knots anchored before the core lights (rule 1: every bond takes weight off the top). The Revenant in the number-2 jacket stands at Johan's door.
- **Shots**
  1. `{set: (new) castle, who: [kari, you], cap: "Kári got here when you did."}`
  2. `{set: castle, who: [kari, you, fam:johan], fx: [shake], cap: "Duo: you and Kári. First time since the bridge."}`
  3. `{set: castle, who: [kari], close: true, say: [[kari, "Your box. Your name's on everything else."]]}`
  4. `{set: bridge, who: [], close: true, cap: "The aristocrat's bare wrist."}`
- **Lines**
  - Kári (V), before: "Don't talk. Just hold the left." (6)
  - Battle (section 4). The Revenant faints, reforms, can't be bound: "Nothing answers." (T)
  - Kári (V), stepping back from the weakened Johan: **"Your box. Your name's on everything else."** (7) You bind Johan.
  - Kári (V), walking off, nodding at a poster without turning: **"They've got a name for you now. Good."** (8) Kári never says the name itself.
- **Boxes:** 3 voiced.

##### Scene 82. Loch Ness (optional) `[C]`

- Nessie surfaces, looks at the "UNRAVELLER" poster on the lake sign, sinks again. Bind on the second visit, Lv 65. Later visits: a wet hand-print on the poster. No lines.

(Scene numbers 83-88 are free for optional Knot scenes.)

#### Act III: Kári's throne (about 30 minutes)

**Five rules for Kári.** Kári accepted knowingly; Kári anchors Knots too and fights beside you; Kári never insults you on air and never leads retrievers; Kári shows the **tell** only from 89 (white line, tired eyes, Ari's jacket too big), never wasting, never swaying, no close-ups on broadcasts; Kári never apologises and never begs.

##### Scene 89. The core lights `[H#8][H#2]` (solo broadcast, then a cutaway)

- **When:** after Prague. **Where:** summit stage (broadcast), then the Ward control room. **Who:** Kári, Hrafn, an aide.
- **Shots**
  1. `{set: tv, who: [kari], fx: [node], cap: "The rebuilt core comes online."}`
  2. `{set: (new) map, fx: [node], cap: "The ring of arena lights comes back on."}` (reverse of B29)
  3. `{set: tv, who: [kari], close: true, cap: "A white line on Kári's kit."}` Kári blinks against the stage lights and stands very straight.
  4. `{set: (new) control, who: [mentor], fx: [thread], cap: "Every Knot you held, in gold. The key, never used."}`
  5. `{set: control, who: [mentor], close: true, say: [[mentor, "Call the retrievers off. A vault didn't hold it last time."]]}`
- Everyone's static drops from a roar to a hiss. (Unsaid: the cap is back.)
- **Lines**
  - Hrafn (V), to an aide: **"Call the retrievers off. A vault didn't hold it last time."** (11)
- **Boxes:** 1 voiced.

##### Scene 90. The four, one more time (optional) `[P]`

The summit road is quiet; the four stand at their old posts. Walk past (their lines show as text), or challenge one for a rematch (section 4). All text:

- Ásdís: "You carried it for one minute. Ari carried it since patch day."
- Lio: "Champions don't step down. Now you know why."
- Mara: "We were kept in case the top fell. It fell on Ari."
- Teo: "It all makes sense at the ceremony. I'm sorry it did."

##### Scene 91. The last Knot, under the summit (Yhwach) `[P][H#8]`

- Beneath the new core, the dead core's pooled pressure has formed **Yhwach** (Soul King Yhwach, Dark/Time, legendary, villain). THREAD slides off: "Your Threads can't hold that much data yet." (T). Then one more device line: "Not yet." (T). Yhwach is the stitch's first reward, not a reason to climb.
- `{set: (new) summit-knot, who: [fam:yhwach], fx: [tear], cap: "Not yet."}`

##### Scene 92. Hrafn at the core's door `[P][H#2][H#6]` (solo)

- **When:** at the top of the summit road. **Where:** the core's door above the hall. **Who:** you, Sól, Hrafn. No battle; Hrafn doesn't block you.
- **Shots**
  1. `{set: (new) hall, who: [mentor], cap: "Hrafn at the door. Not blocking it."}`
  2. `{set: hall, who: [mentor], close: true, say: [[mentor, "Every bond took weight off the top. We were nearly there."]]}`
  3. `{set: hall, who: [sol, you], close: true, say: [[sol, "You don't have to go up."]]}`
- **Lines**
  - Hrafn (V): **"Every bond took weight off the top. We were nearly there."** (11)
  - Hrafn (V): **"It can't be deleted. Only tied, by whoever holds the core."** (11)
  - Hrafn (V): "Turn it again and you go with it. You know that." (11) `[judge B-2]`
  - Hrafn (V): **"Beat them, and it's yours."** (5)
  - Sól says nothing to their parent. Then, to you, Sól (V): **"You don't have to go up."** (6)
  - No reply option. You go. (The walk is the choice: you could leave Kári carrying it and the key loose.)
- Hrafn has decided for two children at once, on screen: Kári was put on the core to hold it until you came. Kári doesn't know.
- **Boxes:** 5 voiced.

#### Act IV: The Villain's Name (about 20 minutes)

##### Scene 93. The final battle: Kári `[P][D#9][H#2]` (solo)

- **Where:** the summit stage, where you fought Ari. **Who:** you, Kári, Goku.
- **Shots**
  1. `{set: hall, who: [kari, fam:goku], cap: "Your party. Plus Ari's Goku."}`
  2. `{set: hall, who: [kari], close: true, say: [[kari, "Don't hold back."]]}`
  3. `{set: hall, who: [kari], fx: [thread, tear], cap: "The white line moves to you."}`
  4. `{set: hall, who: [kari], cap: "Kári sits where Ari sat."}`
- **Lines**
  - Kári (V), before: "You came. Ari said you would." (6) (Kári read it in the message.)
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
- **Reward (shown, not said):** a device toast (T): "Bind: clean." The first time the word appears since Hrafn's bind on patch day. The key was written before the core existed, so it never pays a share `[D#14]`.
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
  - Your clean Thread slides off. Device (T): **"Nothing answers."** (You can't be bonded with yourself.)
  - Kári walks up the hill, no jacket now. It answers Kári. Kári binds it: flick, draw, stitch. Kári looks at it. Then Kári presses **RELEASE**; the bond flies across the hill (the shelter needle, one last time) and your device catches it. Nobody goes with it. Kári says nothing and walks back down.
  - Familiar-Ari, which has said only slogans all post-game, turns to it (bubble, T, Ari's recorded line from Cape Town): **"I was like you once."**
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
- **The holder's load, shown** `[judge B-1][H#2]`. From scene 94, frame-steppers see A's static glyph line **HOLDER LOAD**, now on your own device every 20 s: it reads **94%** (Ari's number in the Prague maze) the moment you stitch. Each Knot you anchor after the finale drops it 4 points; every 50 binds by any Keeper in your server drops it 1 (a server-wide counter, display only). It floors at 40%. A text toast the first time it drops below 80% (T): "Holder load falling." Ari's load stayed high because nobody could anchor a Knot while the core skimmed; yours falls because you can.
- **Clean binds** `[D#14]`: first reward **Yhwach** (Lv 88). Then any Knot you skipped, then Gojo, Homura, Sailor Moon and Kurumi on the summit road and rim (= A).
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
| Retriever, Gold Ship gag | Tracen racecourse, 78 | `gold-ship` 70, `toriko` 70, `inosuke` 71 | Gold Ship forgets whose side it's on: the AI picks a random target every third turn (existing AI randomness, no engine change). | `[P]` gag |
| Retriever patrols | Any city, 71-89 | 3 familiars from that city's post-game Fray overlay, at its top level +2 | Per-player trainer NPCs; gone after 89. | `[P]` |
| Forge master (silent test) | Swordsmith Village, 77 | Forge master's Hawaii Warden team, fully evolved, 72-74 | No lines. | `[P]` |
| Doma | Reykjavík Knot | `doma` 70 | Story bind | `[C][H#8]` |
| Akainu (duo with the Swordsmith Keeper) | Hawaii Knot | `akainu` 72. Partner: Noe's `nezuko` (Awakened) 70, `tanjiro` (Sun Breathing) 70 | Story bind | `[C][H#7]` |
| Enel | Cape Town Knot | `enel` 74 | Story bind | `[C]` |
| Adam Smasher | Akihabara Knot | `adam-smasher` 76 | Story bind | `[C]` |
| Sukuna + Aizen (duo with Wren) | Kyoto Knot | `sukuna` 78, `aizen` 78. Wren: `takemichi` 76, `jotaro` 75 | Below half HP each tears the room's edges (VFX). | `[C][H#7]` |
| Johan + the Revenant (duo with Kári) | Prague Knot | `johan` 80; Revenant 78 (League-jacket skin on `guts`, Berserker Armour). Kári: `goku` (Ultra Instinct) 80, `all-might` 78, plus mirrors of your two most-used familiars at 78 | The Revenant reforms once at 0 HP; Threads slide off ("Nothing answers."). Kári weakens Johan, you bind. | `[P][D#7][N#2]` |
| Kári (final) | Summit stage, 93 | Your five most-used familiars, mirrored, each at max(your level + 1, 82); `goku` (Ultra Instinct) 86 as ace | No forfeit (A's rule). Kári fights to win (best AI setting). Kári's mirror rule, last time: it **is** your team plus Ari's ace. | `[P][D#9]` |
| Yhwach | Under the summit (after 94) | `yhwach` 88 | Story bind, clean only after the stitch. AI opens with a stat-lowering move each turn for three turns (existing moves; "absorbs everything"). | `[P][D#14]` |
| Gojo, Homura, Sailor Moon, Kurumi | Summit road, rim | = A: 88, 80, 82, 80 | Clean binds | `[C]` |

**Knot level order.** A's levels are fixed per Knot, and B lets the player choose the second and third. If Kyoto (78) comes straight after Reykjavík (70), the step is 8 levels; the Kyoto Knot's strays (70-74) bridge it. Open question 4 offers slot-scaling instead.

### 4.3 Fray and Knot tables

- **Knot tables 1-6, the summit road and rim, sealed places:** = A's post-game section 4, unchanged. Knots 1-6 keep their legendaries and levels.
- **City Fray overlays:** = A's (55-70).
- **The summit Knot changes:** A's "seat" Knot (Gojo 88 plus echoes) becomes **under the summit**: Yhwach (88, story bind after 94) is its legendary, Gojo moves to the summit road after the finale (Lv 88, story bind). Remove `yhwach` from A's seat echo list so it isn't double-booked.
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
- Harbour-master: "Lagoon's moving again. Not for the title, then."
- Forge master: (silent) a nod.
- Head keeper: "The herds walk the line again. Strange, who brought them back."
- Streamer: "Chat's split fifty-fifty on you. Best ratings I've had."
- Shrine priestess: "The held breath is back. Hold it well."
- Aristocrat: (silent) taps the "returned" kit in the case.

**No Ari rematch** (Ari is gone). **No Hrafn battle** (B's Hrafn never fights you). **Wren** at the rim after 94: = A's Wren rematch (Takemichi-led, 80-82), line (T): "Still here. Still the wrong name on the posters."

---

## 5. Side quests unique to route B

### SQ-B1. Kith Krabby Patties (Reykjavík, gag) `[P]`

- **Start:** City 1, R4a. SpongeBob can't sell "Kith Krabby Patties": nobody will buy anything with the old name.
- **Steps:** find three things around the harbour: a Ward sticker (the booth), a marker (the arena lobby), a fresh menu board (Water 7). SpongeBob covers "Kith" with the sticker.
- **Lines (T):** SpongeBob: "Same patty. New name. Sales up four hundred percent!" (a gag rhyme of Sól's sticker line)
- **Part 2 (post-game, 76):** SpongeBob serves you under your own poster: "You're paying, aren't you? Then you're a customer."
- **Reward:** City 1: 3 Krabby Patties (heal items). Post-game: the "Customer" title card for your profile, visible only to you.

### SQ-B2. Old Names (Prague villain wall) `[P][D#10]`

- **Start:** post-game, after 80. Prague's wall now has your face in the once-blank slot.
- **Steps:** at the Prague wall, scrape three layers (three interactions). Under Kith: a faded trend-era tabloid board ("LEAGUE RIGGED?"), and under that, a name nobody remembers, scratched over many times. At the hometown school, the blank brass plate under your photo. Sól's notebook links the three blanks on one page.
- **Lines (T):** Sól (note): "Somebody always gets the wall. This time it's you."
- **Reward:** the notebook page "Three blanks" (lore page) and a Silk Thread x5.
- `[lite]`: the wall's Kith layer shows four strangers; the quest is the same.

### SQ-B3. You Told Me This Later (Sól's record) `[P]`

- **Start:** after 74. Sól's Prague entries are short and end "(You told me this later.)". Sól asks you to fill them in.
- **Steps:** visit six Prague places from `cities/06` (the gatehouse bench, the Bohemian road, the old seat, the unnumbered door, the maze's node room, Charles Bridge). At each, your device plays back its log of that moment (a 5-second replay using the original scene's camera). The entry becomes full length.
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
| 1 | **The glyph** on Hrafn's kit (1 s), Ari's slot, Wren's page, your flecks (one frame) | P5, CT9, Ky12b, Ky14 | One family of objects: the off switch and the slots built for it. Freeze-frame hunters can predict the catch. | same |
| 2 | **"Same device. Same company. New logo."** | T2, 4.8, 80 | Right, wrong, right too late: r's chain on one line. | "people" |
| 3 | **KTH build tags** in every patch note; "KTH+WRD" after 94 | CT5 on | Kith still writes the code. | same |
| 4 | **"U."** on the sign-off and "forwarded by: U." on Hrafn's alert | 4.8, 4.11 | Ugla let you in, then did their job. | drop |
| 5 | **The lit window** in the dark Kith tower | 4.2 | Someone never left. | drop |
| 6 | **Ugla's face** on every villain wall from City 1 | R4a on | Matches the engineer in Akihabara. | drop |
| 7 | **The three blanks**: Prague's scraped slot, the blank brass plate, the contract's name line | 6.10, 73, 80 | The game told you at Prague you'd be the villain. | same |
| 8 | **The white line** on Ari's kit (CT9, 4.13 freeze frame, Ci11), then yours, Kári's, yours | throughout | Who holds the core. | same |
| 9 | **The motion**: flick, draw, stitch (P5); flick, draw, nothing (B15); flick, draw, stitch (94) | | "The game told you you were wrong with your own hands." | same |
| 10 | **The three "Yours."**: Kestrel's "Yours. Hold tighter.", Kári's "Your box.", the silent release on the hill | Ky10, 81, 99 | Three hand-overs of a bond, the last with no words. | same |
| 11 | **"returned"** kit in the Prague trophy case | 6.6 | The aristocrat's swapped kit; their choice to live. | same |
| 12 | **HOLDER LOAD** falling after 94 | post-game | Hrafn's "nearly there" coming true, under your name. | same |
| 13 | **Familiar-Ari's one real line** "I was like you once." | 99 | Some of Ari survived because you remembered. | same |

---

## 7. Build notes

### 7.1 Voiced boxes over route A (only Sól, Kári, Hrafn, Ari, Wren)

| Where | Sól | Kári | Hrafn | Ari | Wren | Total |
|---|---|---|---|---|---|---|
| Cities 1-6 (sticker, Ugla scene, step 2, Cape Town) | 3 | 0 | 0 | 3 | 0 | 6 `[lite: 5]` |
| Champion and ceremony (incl. "Go on.") | 0 | 0 | 1 | 5 | 0 | 6 |
| Act I (69-75) | 8 | 0 | 4 | 3 (note VO = A's, reused) | 0 | 12 new |
| Act II (79-81) | 1 | 5 | 3 | 0 | 3 | 12 |
| Act III (89-92) | 1 | 0 | 5 | 0 | 0 | 6 |
| Act IV (93-96) | 0 | 4 | 1 | 0 | 0 | 5 |
| **Total new** | 13 | 9 | 14 | 8 | 3 | **about 47** |

Route A's post-game recordings for Kári-as-protagonist and Ari-in-person (PG-8) and the Hrafn battle are **not** needed in B, which saves about 20 boxes against A. Net: about **+30 boxes over A**, far below the route file's +90 (which voiced Ugla, the four, Wardens, the streamer and retrievers; all of those are text here). Text-only additions: about 60 hostile barks, Ugla 7, the four 4, Warden rematch lines 6, retrievers 6, the agreement and message pages.

### 7.2 New sets and props

- **Sets** `(new)` beyond the city files: `kith-office` `[lite: drop]`, `lighthouse` interior (if A's isn't built), `summit-knot` (under the summit), `control` (A's Akihabara control room, reused). All other scenes reuse city-file sets.
- **Props:** sticker-over-logo device texture; villain-wall SurfaceGui with four face slots (one texture per city, the Prague one with older layers and the blank slot); the slot decal on the League kit; Wren's page (glyph, serial, COPY TAKEN); the contract page; brass plates (one filled, one blank); Ari's rookie card; the "returned" kit.
- **VFX:** device blackout (UI state); the white holder line (UI); the catch (reuses the bind stitch, played by an NPC); Ari's dissolve (reuses A's hero dissolve); threads tearing off you (thread emitter); the thin tear when the bond moves (A's tear, small); the ring of arena lights off and on.
- **Follower models:** familiar-Ari (Ari's model, campaign jacket); familiar-Unraveller (your avatar with a poster filter and ticker scarf).

### 7.3 Per-player world states (client-side only)

Every post-ending change is a client-side lighting profile, decal or part swap keyed off the **quest step already in the save**. The server never changes a map for anyone.

| What changes | How | Pre-ending | After 66 | After 80 | After 89 |
|---|---|---|---|---|---|
| Arena lights, the map ring | Lighting profile + light parts | on | off | off | on |
| Fray glow ring around dark arenas | VFX emitters only | none | on | on | calmer |
| Reykjavík lagoon | Part swap | water | frozen | frozen | frozen |
| Kith tower | Window decals + light part | one window `[lite: dark]` | dark | lit + screen `[lite: dark]` | lit `[lite: dark]` |
| Villain walls | Decal swap | Kith's board | your face | your face | your face |
| School plates | Decal swap | "OUR CHAMPION" | + your circled photo and blank plate | same | same |
| Shelter doors | Part swap | inward | outward | outward | outward |
| Retrievers, hostile barks, Kári billboards | Client-only NPCs and SurfaceGuis | none | on | on | barks cool; retrievers gone |

- Players still in the main story see Kith's faces and only Ari's circle. No nameplate, title or chat tag ever shows "Unraveller" or "Champion".
- Familiar-Ari and familiar-Unraveller: owner-only followers, never tradeable, never in PvP or battle previews against unfinished players.
- Post-game scripts stay on the server until unlocked. Asset names avoid "Unraveller", "catch", "Ari_death" (datamining).

### 7.4 Save fields

`src/shared/Save.luau`: bump `VERSION`, add one migration (never edit a shipped one). New fields:
- `avatarSnapshot`: the outfit IDs at character creation (store IDs, not an image), for the poster decals and familiar-Unraveller. Migration default: current outfit.
- `requiredKnotOrder`: array of Knot ids in the order done (drives "after the second Knot" and "after the third Knot").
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
4. **Predictability.** Kyoto's catch plus the aristocrat's confession lets sharp players call it at the Champion battle (open question 7).
5. **Plot-hole picks #2, #3, #8 (and #1, #6).** The catch, the stitch and the finale all stand on them. If r changes one, re-check scenes B15-B30, 74, 79b, 92, 94 first.
6. **Shared servers.** Many per-player swaps; all client-side, but QA must test two players in one city at different quest steps.
7. **VS1.** City 1 needs only: the sticker texture and Sól's line (both takes recorded), the ticker, the villain wall (fourth face per r's main/lite pick), the shelter needle, the slot decal, Sól's past-tense quest log. All read as flavour if r later picks A.

---

## 8. Open questions for r

1. **Main B or B-lite?** Blocks one City 1 line ("company" or "people") and one poster face. Lean (critique and judge): B-lite as default, main B if r's double reversal is the point.
2. **Your title:** "the Unraveller" (lean), "the Unbound Champion" or "the Loose Thread"?
3. **Ari knows and stays silent** and says "Go on." at the OPEN wait. Too dark, or right?
4. **Knot levels:** fixed per Knot (lean, 8-level step possible) or scaled by the order you clear them (slot 2 = 74, slot 3 = 77)?
5. **The frozen lagoon** in B vs A's warm one. Keep the B change, or match A?
6. **Device version:** v1.0 only after the stitch in B (A sets it at the start of the post-game). OK?
7. **Predictability of the catch:** keep the aristocrat's "I was close enough to catch it. I didn't." (lean) or blur it to "They didn't let go. Neither did I."?
8. **Familiar-Ari and familiar-Unraveller:** followers only (lean) or battle familiars (new characters, r's approval, familiar-db first)?
9. **HOLDER LOAD counter** after the finale: a server-wide bind counter on display, or only Knots you anchor (simpler, no server state)?
10. **Hrafn's added door line** "Turn it again and you go with it. You know that." Keep (fixes the judge's "Hrafn's bet") or leave Hrafn at three lines?
11. **Ugla** (main B only): text-only engineer with two scenes, a rematch, and a Baymax. OK as text, or does r want a sixth voiced role (breaks the five-voice rule)?
12. **A's rule-6 extension** (a person's copy needs an un-skimmed thread): B can't take it (Kári binds familiar-Unraveller with the core running). If r accepts it for A, B needs another way for Kári's bind to hold.
13. **Ari's rookie-card quest (SQ-B4):** Kári leaves the seventh card with no line. Enough, or one text note?
14. **Quest log as Sól's book**, titled FAMILIAR: needs a decision before City 1's text is final (shared with A's module M7).
