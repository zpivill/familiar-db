# Devil's-advocate critique: Cities 1-4 (Route A v3)

2026-12-10. Cities 01-04, hand-offs checked against 05 (opening) and 08; settled facts from `compare/consistency.md`. No city file edited.
**high** = breaks a rule, settled fact, the twist, or continuity players will hit; **med** = costs fun, pace or build time; **low** = polish. Refs are `file:line` or the file's scene numbers.

---

## City 1: Prologue + Reykjavík

**Verdict.** The strongest of the four, with a disciplined opening and the best wordless clue (clean bind against wobbly bind). Problems: a seven-hour gap, a Sól-presence bug, a stale level scale, two engine/AI asks, and over-hit shelter and 23:07 clues.

**Keep (best 3)**
1. **P5, the bind as Hrafn.** It teaches the gesture at minute 5, and the same gesture returns as OPEN.
2. **P5 against T3: the clean bind, then the wobbly one.** Second reading: nothing was skimming yet. It costs no words.
3. **P4, patch day.** The 15 s of free camera, Embla's "HE'S REAL!", and Kári hauling you back by the collar.

**Fix (weakest 3):** the jump from P3b to P4 (issue 1.3), the R4 order bug (1.2), and the fetch-only quests Q2 and Q3 (1.13).

### Issues

**1.1 high: stale level scale.** At `01:516` the file says "14 / 23 / 32 / 41 / 50 / 59, the Circle at 62-68, Ari at 72". Replace that line with:
> **Level scale used:** Warden aces 14 / 22-23 / 33 / 42 / 51 / 58, the four 59-64, Ari 65-69, Knots 70-88 (consistency pass).

Sync the Knot entries to 08-postgame too. At `01:508`, Doma Lv 72 becomes **70**, and "Mythical/legendary odds are 0.05: a real fight" becomes "**Story bind** (post-game PG-10)". At `01:514`, Nessie Lv 70 becomes **65** (PG-9).

**1.2 high: Sól is in two places, then travels anyway.** R4 is open roam ("three small scenes trigger on arrival", `01:369`). R4c sends Sól home (`01:390`), but R4b needs Sól in the shelter (`01:381-384`). A player who reaches the arena door first loses the shelter lines. Then R8 says "Call me" (`01:459`), yet in Hawaii (H1-H14), Cape Town and Akihabara Sól walks beside you.
- **Fix:** R4c fires only after the `shelter_seen` flag. Change `01:459` to:
  > Sól (V): "Hawaii's next. I'm coming. Someone has to keep the map."
- Cut Hawaii H1 (see 2.4).

**1.3 med: a seven-hour hole.** P3 is "same afternoon" (about 16:00). P3b is a 60-second walk. P4 runs 23:00-23:08. Add a one-line card, "**That evening.**", on the cut from P3b to P4. Give Viti the line that pulls you up the hill:
> Viti (T): "Supper's done. Sun sets late tonight. Come sit."

**1.4 med: two abilities, and a scripted battle inside the engine.** The tutorial fires Kingdom of Science on entry *and* Revival Fluid at half HP (`01:221-224`). In characters.json, Revival Fluid is Senku's **hidden** ability and Kingdom of Science is a different ability, so one familiar can't have both. Fix: keep Kingdom of Science and cut the Revival Fluid heal. The script holds Senku above a quarter HP instead.
- "The script bends the damage" (`01:220`) and "the Fray takes it back" must not become a scripted mode inside `Engine.luau`. That would break parity with `sim/battle.js`. Run the three turns from a fixed seed and forced choices, or from the battle UI driven by the cutscene.

**1.5 med: the harbour-master's field gimmick is a new engine rule.** "+1 Guard to Water on every 4th turn" (`01:566`) needs `sim/battle.js` first, then `Engine.luau`, then parity. Hawaii and Cape Town kept their gimmicks cosmetic. Do the same here: the text "The lagoon creaks." with the ring pulse VFX, and no stat change.

**1.6 med: Kári's AI copies your move = an AI change.** "Kári's AI also picks the move you used most" (`01:532`) is a `sim/ai.js` change, which then needs `AI.luau` and the "AI battles" parity set. Keep "leads with the slot you led", because that is only team order and needs no AI change. Cut the move bias.

**1.7 med: the shelter clue is too loud, and one joke is too dark.** One 5-box scene carries the inward-only doors, the "No exit this way" sign, "Every one of them is still helping", Sól's "Nobody's ever seen one come out" and Kári's "Like a farm upstate?" (`01:378-384`). "Farm upstate" is a dead-pet euphemism. It points players at "they kill them", which is the wrong reading, and it is dark for a 9-15 audience.
- **Fix:** cut the sign, Kári's bark and Sól's last line. Keep the doors, Sól's "Where do they go?" and the clerk's answer. The scene drops to 3 boxes.

**1.8 med: 23:07 four times in City 1, and the telescope steals Skypiea's reveal.** The minute appears on Hrafn's alarm, the lighthouse switch, the coin telescope's clock (`01:313`) and the lighthouse log. The telescope gives away the readable frozen clock in the first 15 minutes. Cape Town scene 11 then stages "the first time the whole west is visible ... a clock tower frozen at 23:07" as the city's biggest reveal.
- **Fix `01:313`:**
  > Up close through the coin telescope: a tower on the horizon, its face too far to read. (T): "A clock tower. Too far to read."
- Keep the alarm (2 frames) and the log (optional quest).

**1.9 med: a Hrafn line is a promise that never comes true.** At `01:261`, Hrafn on the phone says "I'll explain when I can." Hrafn never explains; Route A's rule is "never lies, never tells". Replace it with:
> Hrafn (V): "I'm safe. Stay together. Don't come looking."

**1.10 low: P4, Sól's line is muddled** (`01:205`). Replace it with:
> Sól (V): "Viti's still up there. The light's still on."

**1.11 low:** seven badges on Ari's poster (`01:256`) imply a seventh trend-era Warden: use six plus an empty slot (the file's own lean). "The younger neighbour" (`01:621`) is an age marker: make it "The neighbour and rival".

**1.13 low: fetch quests.** Q2 (find three plaque pieces) and Q3 (collect three sightings) are walk-and-click.
- Q2: the third plaque piece is on the apprentice's canal boat, and the apprentice battles you for it.
- Q3: the fisherman's tale comes after a rematch, with Murata at Lv 10.

**1.14 low: a broken payoff promise.** Q1's Keeper's Lantern is "used again in Prague's maze". 06-prague doesn't use it, and its lantern keeper says "the lantern never lights ... your noise is enough". Either make the reward a device charm, or add one Prague text line:
> Lantern keeper (T): "Yours is lit. Huh. Keep it that way."

---

## City 2: Hawaii

**Verdict.** The best spectacle: Kári's face lit by *your* evolution, no line, is the emotional high of Cities 1-4. But H10 says the midpoint out loud, two settled facts break, the arena makes players wait, and a solo place costs two load screens.

**Keep (best 3)**
1. **H9b + H9d.** Hrafn's pick, Kári's silent face, then your starter evolving in that same light while Kári's starter looks up, "calm and ready".
2. **H10, Ari in front of the bright Kith poster.** Ari is colour-washed, the hand shakes, Goku faces outward, and your static flares as Ari walks past. All of it reads with the sound off.
3. **H14, the bench.** "'We.' Sure." / "Yeah. You always do." / "I do. I just wish they trusted me." Then Kári's starter looks back once.

**Fix (weakest 3):** H1 is redundant (2.4). H8 and H11 are talk walls (2.8). In H12 you wait on the breath (2.6).

### Issues

**2.1 high: H10 tips the midpoint at 20%.** In one scene, the officer says "Residents safe" and Sól adds "Safe. Because they cleared it first."; Sól says "The sirens went before the tear."; Sól says "You knew where it would open"; and Hrafn's new line "We chose an empty street over a full one." follows. Glyph 3, "NODE 2 VENTED: DISTRICT 4", sits on top. Together that is Hrafn confirming that the Ward picks where Frays open, which is Akihabara's reveal.
- **Fix:** cut "Safe. Because they cleared it first.", "And you just... let it?" and "We chose an empty street over a full one." (answer open Q7 with **no**). Keep the canon pair ("You knew where it would open." / "We knew where it could open. That's our job."), the sirens with their visual twin (risk 4) and the glyph. That's 3 fewer boxes.

**2.2 high: the Vi/Jinx egg contradicts Akihabara.** Hawaii E7 (`02:503`) puts Vi and Jinx on the same Unbound side. Akihabara battle 2 (`04:421`) says "Jinx is Unbound and Vi is Ward: the Arcane sisters on opposite sides". Akihabara's version is the better egg, because it mirrors Sól and Hrafn.
- **Fix `02:496`:** the Unbound member's team becomes Soma 15, Mineta 15. Delete E7.

**2.3 high: Akainu's level.** Lv 60 (`02:441`) breaks the settled "Knots 70-88". Post-game PG-11 has Lv 72. Use 72.

**2.4 med: H1 repeats City 1 R8.** Both are a gatehouse, the map and "Probably nothing". Cut H1. Its one beat (Sól keeps the map) moves to the fixed R8 line in 1.2.

**2.5 med: the evolution gate will read as a bug.** A starter held at Lv 18 that won't evolve looks broken, and Kári's "Fifteen. One more and you're glowing, right?" (`02:188`) tells players the number.
- Change the line to:
  > Kári (V): "One more push and you're glowing, right?"
- On the party screen, a held starter shows: "Its bond is close. Something big will push it over." (T). The Lv-16 floor stays (open Q3: yes).

**2.6 med: H12 is dead time.** A 40 s inhale plus a 40 s exhale means up to 80 s of waiting per jump. Phone players will quit there.
- **Fix:** each section has two routes, one open on the inhale and one on the exhale, so nothing waits more than about 20 s.
- Put the two arena trainers on the waiting ledges, so a wait becomes a battle. The 90 s clock stays intact for the clue.

**2.7 med: H9 doesn't need its own place.** A separate solo place means two teleports (load screens) around a 4-minute scene, and Route A's solo list doesn't include it. Run it client-side in the arena-gate courtyard with others hidden, the way Cape Town stages scenes 7, 9, 11 and 12. If a story place is built later, share the one "story instance" place City 1 proposes (`01:713`).

**2.8 med: talk walls that explain what the player can see.**
- **H8:** cut Pua's "see you in three breaths" line and Sól's "Mountains don't keep time." The chiming wall of watches already says it. The scene drops to 3 boxes.
- **H11:** make it a toy. The player drags Sól's ruler across the map (reusing the bind's **draw** motion). When the ruler crosses the Crater Road Fray, the pencil snaps the line in, and Sól says only:
  > Sól (V): "Three points. That's a line."
  > Sól (V): "Don't tell my parent. Please."

  The note "Still probably nothing." stays as handwriting.

**2.9 med: the node grabs in the wrong colour.** In H9e, gold threads lash up from the glass (`02:248`). Gold is the colour of your bind and, from Kyoto, of the key, "only on your screen". Make the node's threads its own colour, the pale blue of City 1's node ring.

**2.10 med: the siren timing makes the Ward complicit in the attack.** Sirens "in the opening second of 9a" (`02:220`) start before Akainu even appears. That implies the Ward knew the strike was coming and let it happen, which is a new plot hole. Start the sirens when the magma silhouette rises. That is still before the tear, so the clue survives.

**2.11 low: the duo risk is overstated** (`02:731`). Both `sim/battle.js` and `Engine.luau` already run duos. The scene only needs per-slot control (`opts.decide` for you, AI for Noe). The lose-proof override is game-side.

**2.12 low: Kári's mirror repeats across cities.** Hawaii's rule (`02:456`) is Cape Town's (most-used), so both show the same species. Hawaii takes your **most recently bound** non-starter instead. Kári's variant line becomes:
> Kári (V): "Saw you catch it. Figured it works."

**2.13 low:** in Q3, each gear is held by a wild stray you must beat, not "beside" one.

---

## City 3: Cape Town

**Verdict.** The most atmospheric city. Problems: a 19:07 break, Ari's loose jacket (A v3), a bell that judges picks against the ending, Kári's evolution with no scene, and four talk scenes before the first battle.

**Keep (best 3)**
1. **Scene 9, Ari at night.** "Who taught you to lead with that one?", Goku facing the dark, and the device that never stops hissing.
2. **Scene 11, the Skypiea edge.** Debris falling forever, held 4 s too long, and Sól: "What city? There's nothing on the map there." / "There was."
3. **Scene 13, the migration.** The herd walks through a shed, in one door and out the other: readable with the sound off, and the player walks with it.

**Fix (weakest 3):** the pre-battle stack (3.5), scene 8's monologue (3.9), and SQ1's grind (3.13).

### Issues

**3.1 high: a settled-fact break.** At `03:598`, Sól says "Nineteen-oh-seven. Same as that clock." Replace it with:
> Sól (V): "Twenty-three oh-seven. Same as that clock."

**3.2 high: the bell passes judgement on picks, and one ring contradicts the ending.** The bell "rings for true statements". It rings for "We stop them." and "I'll win.", but not for "Trust me." (`03:313-315`, E2). That breaks three things:
- the tally is meant to be neutral, and a silent bell reads as "wrong answer";
- "We stop them." is false on the real reading (you open the vents);
- the post-game already pays the bell off well: it stays **silent** for familiar-you's certain lines (PG-12). That payoff only lands if the bell never rang for your picks.

**Fix:** the bell rings only for NPC statements: the scout's "They're grooming you." and the head keeper's "Your beasts trust you." It is silent for all three picks. Delete the three "(bell rings)" notes. The talking point becomes "The bell never rings for me", which is true on a replay and cruel in the right way.

**3.3 high: Ari's drain shown as weight.** These lines break A v3 ("colour loss + grey streak, never weight"):
- "jacket a size too loose" (`03:253`);
- "Champion's coat a size too loose" (`03:629`);
- "ties into hook 9 (Ari thinner every time)" (`03:278`).

Replace each with: "Champion's coat buttoned one hole off, colour washed out, the first grey streak at the temple." In 04-akihabara the same fix applies (see 4.13).

**3.4 high: Kári's evolution never lands.** Hawaii built Kári's wound: their starter is stuck at 15 while yours evolves, and Hawaii asked Cape Town to evolve it "during Hrafn's private lessons" (`02:466`). Cape Town only lists "stage 2 ... Evolved at 16" in a table (`03:507`).
- **Fix, in scene 7 before the battle:** Kári's starter stands at heel, newly evolved, and Kári shows it off.
  > Kári (V): "Look! It finally evolved. Hrafn knew how."
- Camera: Hrafn's hand on Kári's shoulder, then Hrafn looks at you. This is K1's warmth, and the mentor giving Kári what you got. It replaces "Like that? That's how they do it, right?" (`03:216`), so the box count doesn't change.

**3.5 med: four talk or tutorial scenes before the city's first battle.** In order: scene 1 (Kári didn't wait), scene 4 (the tablecloth), scene 5 (update and patch notes), scene 6 (6 boxes plus a 2-minute tutorial).
- Cut scene 1. Hawaii H14 already ended on the empty bench. The sticker moves to scene 5: the clerk hands Sól an Attunement sticker.
- Scene 4 becomes a walk-through line with no camera lock.
- The Attunement tutorial is optional: a "Try it" button, with the menu unlocked either way.
- Put the racecourse trainers before the city, so the city opens on battles, not on talk.

**3.6 med: Sól reads the skim out loud.** "Bond network share: unchanged." is a fine pause-and-read clue. Sól reading it aloud twice (`03:171-172`) makes it a main-path clue at 35%. Replace Sól's two lines with:
> Sól (V): "Patch notes. Nobody ever reads these."

That also nudges the pausers.

**3.7 med: two tallied picks in one city, ten minutes apart** (3 and 3b, open Q1). Keep **Ari's as #3**, because its reactions are the richer ones. At the scout, show your silence instead: the camera holds on you, no box, and the scout answers:
> Scout (T): "Quiet. Good. Keep listening."

It still isn't a scripted scoff (Route A beat 31), and it plays the silent protagonist as a strength.

**3.8 med: an anonymous scout, then a nodding extra.** Akihabara brings "the member from Skypiea" back only to nod (`04:151`). Make the scout **Kestrel**: same scarf and goggles, with Tatsumaki added to Kestrel's team. That gives one recurring Unbound face for skimmers (Hawaii enemy, Skypiea warning, Akihabara truce, post-game ally) and cuts a figure. First line:
> Kestrel (T): "Poster kid. Still climbing? Look west."

**3.9 med: scene 8 is a monologue.** Four Sól boxes, and the last one ("Same logo as the bench. They planned this.") jumps from a sticker to a conspiracy. Cut it to two:
> Sól (V): "They never trained me." / Sól (V): "Not once. I asked."

The sticker flattened on the door does the rest.

**3.10 med: the MATCH glyph spoils Prague.** "MATCH 71%: BACKUP" (`03:227`) names Kári's role three cities early. The cipher key ships in City 1, so it will be decoded in week one, and Prague's "They told me I'm the backup" is the beat. The glyph should read only **MATCH 71%**.

**3.11 low: Ari's "Harbour school jacket"** assumes clothing the player may not have designed. Replace it with:
> Ari (V), glancing at your device's registration: "Lighthouse town? ...Is the light still on?"

**3.12 low: Shawn Frost vanishes a city early.** Kári's Cape Town team has no Shawn Frost, so Akihabara's "re-homed it this morning" loses its weight. Add Shawn Frost Lv 25 to Kári's Cape Town team as slot 2 (four familiars).

**3.13 low: SQ1 is a grind.** Dessert needs Zebra, a post-mid rare at about 1-in-63, for a heal item. Make Zebra a fixed encounter in the dial gardens after scene 12, or accept any Wind-type.

**3.14 low:** Enel Lv 70 (`03:487`) becomes 74 (PG-12). "a younger, brighter Ari" (`03:593`) becomes "a brighter Ari" (no ages).

---

## City 4: Akihabara

**Verdict.** The best-built city: real play in the servers run, an earned triumph, and the game's best title hook ("Stay familiar, chat."). But one texture gives the ending away, Sól breaks their own paper rule, the broadcast breaks solo progression, Bocchi's quest is duplicated, and there are two AI/engine asks.

**Keep (best 3)**
1. **4.8, the proof.** Tiles load from the edges and the centre never arrives. The high-five. Wren touches "Bleed site 7" with their watch reading 23:07.
2. **4.11, Hrafn deletes the alert** and touches the rooftop monitor where Sól is laughing. "AUTH: H."
3. **4.14-4.15, the circuit arena and chat.** Static rises with each rig you light; lighthouse_keeper, ravenwatch and no_node are in chat; "Stay familiar."

**Fix (weakest 3):** the rooftop talk stack (4.9), the duplicated Bocchi quest (4.4), and waiting for night in 6.1 (4.14).

### Issues

**4.1 high: the margin note is the ending.** "If the core fails, all six become site 7." (`04:213`) can be read by pausing at the midpoint. Frame-steppers will post it in week one, and most players will then meet the ceremony already spoiled. "Sól never read it" doesn't matter, because the player did. Answer open Q5 with **no**.
- **Fix:** move the line into the scrambled 40% (post-game truth layer 2), or replace it with one that reads the wrong way first:
  > Margin note, Hrafn's hand: "Centre first. Always the centre. H."

  First reading: the Ward guards its machine. Second: the centre is what holds.

**4.2 high: Sól breaks their own paper rule.** Sól says "Paper. They can't read paper." (`04:219`), then "sends the photos to one person, Kári" (`04:229`) over the network the Ward reads. Replace the stage note and add:
> Sól (V): "I told Kári to come up. No photos. Paper only."

Kári still reads the printouts on the roof, so 4.10 is unchanged.

**4.3 high: the broadcast breaks solo progression.** At 4.13, "Others in the server see the same feed" (`04:274`). A player still before the servers gets a post-proof scene, and a player past it sees it again. Make it client-side only; the shared screens loop Ping's normal stream.

**4.4 med: Bocchi, one quest written twice, and a familiar shown hiding.** Cape Town SQ5 and Akihabara 6.3 both ask for Kita, Ryo and Nijika. "Lives in a box ... be gentle" (`03:615-616`) shows a familiar uneasy, which breaks r's rule.
- **Fix:** make it one quest across two cities. Cape Town SQ5 sets it up and gives only the guitar pick; Akihabara 6.3 pays it off.
- Reframe the box as Bocchi's practice booth:
  > STARRY manager (T): "She's mid-solo in there. She'll come out for a full band."
  > Busker (Cape Town) (T): "Our guitarist went east to practise. Loud ones do."
- The dependency note at `04:471` is stale. Ryo is already in Cape Town's Skypiea Fray, and Nijika is in Hawaii and Cape Town, so nothing is needed from Reykjavík.

**4.5 med: the device version goes backwards.** Cape Town updated you to v0.9.1 and hung a poster: "v0.9.2 coming soon to Akihabara". Akihabara's overload then reboots to "Familiar v0.9 (launch)" (`04:109`). Have the reboot install the promised update:
> Boot screen: "Familiar v0.9.2"

That pays off the Cape Town poster and keeps the count running to v1.0.

**4.6 med: Sól asks the same question twice.** Sól's "What city?" (`04:164`) repeats their Skypiea line, and Sól has seen the dead city since then. Replace it with:
> Sól (V): "The one we saw from Skypiea?"
> Wren (V): "The one nobody looks at."

**4.7 med: two AI asks in the Wren duo.**
- "The AI prefers hitting whoever hit your familiar last" (`04:422`) is a new `sim/ai.js` rule, which then needs `AI.luau` and parity. Use the standard AI.
- Time Leap is unsimulated (BALANCE.md). Leave it out of Wren's battle moveset now. Kyoto's hand-off is a cutscene and doesn't need it simulated.

**4.8 med: Re-threading needs fixed abilities.** "Switch its ability" means nothing while the sim rolls abilities per battle (`04:584`). This is a design call r has to make before VS4, not a story one. Lean: roll the ability once at bind, store it on the familiar like Fidelity, and pass it to the engine as an input. Check whether `prepare()` already accepts a fixed build before calling it a new rule.

**4.9 med: about three minutes of talk between two battles.** 4.8 has 8 boxes, 4.9 has 6 plus a pick and its reactions, and 4.10 has 6-8.
- Cut "Not posting yet. Sixty percent is a rumour. I want all of it." (Kyoto scene 1 restates the plan).
- Cut "So. What now?", because the pick prompt asks it.
- Keep Wren's "You've got their eyes when you're angry." / "Don't." It's the best character line in the city.
- In Kyoto scene 1, drop the second paper line's "The Ward reads devices." and keep "Nobody reads lanterns." so the joke builds instead of repeating.

**4.10 low: name the lieutenant.** They are unnamed in 4.6 and the people table; settled name: **Kestrel**. With 3.8 applied, 4.6 shows Kestrel alone and the nodding extra goes.

**4.11 low: too many logo variants.** There are four versions of the seven-dot logo:
- the Ward's, with the seventh dot scratched off;
- the Kith poster's, with all seven filled (Hawaii Q5);
- the scout's patch, with the seventh circled in red;
- Wren's "pre-launch" patch, with the seventh hollow.

Cut the fourth. Wren wears the same Unbound patch as Kestrel (the seventh redrawn in red).

**4.12 low: a wrong claim in the clue table.** It says the 19:00 home memo shows "the founders knew the minute" (`04:519`), but the memo shows the **day**. Rewrite the row: "The founders knew the day; they sent their own staff home."

**4.13 low: weight again.** Ari's "a looser jacket" (`04:277`) breaks A v3, same as 3.3. Cut "a looser jacket".

**4.14 low:** 6.1 waits for server night: dead time. Make the ridge top always night, or let the café offer "Rest till night". Also, the "wild form" engine flag (risk 4) is spawn-side, not engine work. And 05-kyoto enters from an "east exit" while Akihabara exits north-west: pick one.

---

## Cross-city

### A. Every rule break found

| # | Rule | Where | Fix |
|---|---|---|---|
| 1 | Settled 23:07 | `03:598` "Nineteen-oh-seven" | 3.1 |
| 2 | Ari's drain is colour, not weight (A v3) | `03:253`, `03:278`, `03:629`, `04:277` | 3.3, 4.13 |
| 3 | Never show familiars uneasy | Bocchi "lives in a box ... be gentle", `03:615-616`, `04:469` | 4.4 |
| 4 | Solo progression in shared servers | Akihabara broadcast shown server-wide, `04:274` | 4.3 |
| 5 | The mentor never lies | Hrafn "I'll explain when I can.", `01:261` | 1.9 |
| 6 | No ages | "younger neighbour" `01:621`; "younger ... Ari" `03:593` | 1.11, 3.14 |
| 7 | Settled levels | City 1 level scale; Doma 72, Nessie 70, Akainu 60, Enel 70 against post-game 70 / 65 / 72 / 74 | 1.1, 2.3, 3.14 |
| 8 | Twist protection (the clue must not be the conclusion) | Akihabara margin note; Hawaii "empty street" | 4.1, 2.1 |

Clean: no voiced line over 15 words (script-checked); only the five voiced; every human "they"; no legendary bindable before the post-game; nothing pay-to-win; the hero stays silent.

### B. Asks that need a new engine or AI rule (each needs `sim/` first, then the Luau port and parity)

| Ask | File | Recommendation |
|---|---|---|
| Harbour-master +1 Guard on the heartbeat | City 1 | Cosmetic only (1.5) |
| Kári picks your most-used move | City 1 | Cut; keep the lead-order copy (1.6) |
| Scripted tutorial damage, "Fray takes it back" | City 1 | Fixed seed or cutscene UI, outside the engine (1.4) |
| Wren's "protect your side" duo AI | City 4 | Standard AI (4.7) |
| Takemichi's Time Leap | City 4, then Kyoto | Leave it out of battle movesets; the hand-off is a cutscene (4.7) |
| Fixed ability per familiar (Re-threading) | City 4 | r's design call before VS4 (4.8) |

Not engine work, whatever the files say: duos, the evolution gate, wild forms, Silk Threads, MATCH %, the heartbeat.

### C. Hand-off checklist (after these fixes)

| Thread | 1 to 2 | 2 to 3 | 3 to 4 | 4 to 5 |
|---|---|---|---|---|
| Sól with you | fixed by 1.2 | OK | OK | OK |
| Map lines (1 / 2 / 3 / 4) | OK | OK | OK | Kyoto 5 (settled) |
| Kári's starter | Lv 7 | stuck at 15 | **evolves on screen (3.4)** | stage 3 |
| Shawn Frost on Kári's team | yes | yes | **add (3.12)** | re-homed (4.12 scene) |
| Kestrel | — | Hawaii | **scout = Kestrel (3.8)** | Kestrel |
| Device version | v0.9 | v0.9 | v0.9.1 | **v0.9.2 (4.5)** |
| Hrafn's Senku stage | 1 (tutorial) | 1 | 2, Older Senku | 2 |
| Warden aces | 14 | 23 | 33 | 42 (all match) |
| Arena glyph letters | GR | EE | N | W |

The glyph letters assume "Greenwich", and the name is still a lean. Ask r to **lock the seventh city's name before any arena glass is built**: four arenas hard-code it.

### D. Twist fairness, by layer

- **Real twist (core = brake):** protected everywhere except the margin note (4.1). The held debris shot, "The Champion holds the whole region together", Ari's static and "Holding. That's the job." are quiet and true. Keep them.
- **Midpoint (the Ward opened the Frays):** the alarm, the run to the seam, the sirens and the memo make a good ladder. Only Hrafn's H10 line says it outright (2.1); a half-guess is fine.
- **Too loud:** the City 1 shelter (1.7), the telescope 23:07 (1.8), Sól reading the skim aloud (3.6), MATCH: BACKUP (3.10). **Too hidden:** nothing critical. Ship the sirens' visual twin.

### E. Pacing for Roblox

- Cities 2-4 run 2.5-3 hours each, so players will split each one across 3+ sessions. Each city needs a checkpoint and a goal line every 15-20 minutes ("Next: get a watch."), plus a "Story so far" card on rejoin made from the last three recap cards.
- Locked-camera minutes are about 5 / 10 / 7 / 5. Fixes 2.4, 2.7 and 2.8 take about 2 minutes off Hawaii.
- Sól carries 21-28 voiced boxes per city: watch for monologues (2.8, 3.9). The slowest city open is Cape Town (3.5).

### F. One idea that makes the player do, not watch

**Let the player draw every map line.** Use the bind's **draw** motion to drag Sól's pencil through the arena and the new Fray (H11 in 2.8, plus City 1 R8, Cape Town 13 and Akihabara 4.16). One small minigame, used six times. The theory becomes the player's own hand; on a replay, the motion that drew it is the motion that kills you.

### G. Side quests worth the time

Keep: Hawaii Q2 and Q5, Cape Town SQ3 and SQ4, Akihabara 6.2. Turn fetch into battles: City 1 Q2 and Q3, Hawaii Q3. Merge Bocchi (4.4). Fix the lantern payoff (1.14).
