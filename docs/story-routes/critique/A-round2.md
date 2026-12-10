# Route A critique, round 2 (v2 under review)

Beats are numbered as in `routes/A-canon.md` v2. Severity: **critical** breaks a world rule, a canon pillar or the twist. **Major** means a Discord thread will tear it apart, or it costs real build time. **Minor** is polish.
Tags: `[hole #n]` = comes from r's 2026-12-09 plot-hole picks, which r has not re-read. `[data]` = checked against familiar-db `data/characters.json`.

**Short verdict.** v2 fixed most of round 1 properly, not just on the surface. The static has one meaning, the NPC legendaries are gone, the key splits access from cost, Wren is honestly half right, and the map works with a ruler. But three fixes made new holes: Ari's note quotes a key Ari never knew about, Sól "decrypts" data that was never downloaded, and the Prague seed has a trend-era battler holding a bond that rule 2 says nobody can hold. The deeper problem is one round 1 missed. **The route never says out loud what the hero and Sól think turning off the core will do**, right after showing a node switching off and a street tearing. Pillar 2 needs a wrong conclusion on screen. Here there is only an implied one. Every fix below is one line or a deletion.

---

## 1. Did v2 fix round 1?

| R1 | Fixed? | Notes |
|---|---|---|
| P1 static, one meaning | **Mostly** | Rule 8 says "pressure near you", but beat 63 makes the static follow the **bond** ("yours jumps: you now hold the core's bond"). Ari is in Cape Town, nowhere near the core, and has constant static (beat 30). That is a second meaning in disguise. See N3. Also, beat 66 says the device "dies" with the hero, and beat 69 has the same device screaming on the floor. See N9. |
| P2 cap vs NPC legendaries | **Yes** `[data]` | Goku (pseudo, Cosmic at stage 3), Takemichi (mid), Jotaro, Minato, Shinra (Fire/Time at stage 3) and Lelouch (Dark/Spirit at stage 3) all check out. Herding replaces binding. One leftover: prototypes now carry a special case ("bind clean, no skim, but small"). See C2. |
| P3 key access vs cost | **Yes** | Rule 5 reads cleanly. Small leftover: the ceremony's purpose. See N8. |
| P4 Wren too informed | **Yes** | Surveyor plus a copy of the key works. |
| P5 hero not told the key's purpose | **Half** | The hero now knows what the key does ("It shuts the core"). Nobody says why shutting the core is good. See N1. |
| P6 Ward doesn't search you | **Yes** | The copy in the vault covers it. A new small leak: a moving "pressure spike" (N10). |
| P7 map geometry | **Yes** | Spokes work. K3 is flagged to r. |
| P8 Champion silent | **Yes, but it made N2** | "Not here." and "Ari thinks you have months" work. The note breaks itself (N2). |
| P9 why not post | **Yes** | "Post it. They'll thank us." is the best line in the route. |
| P10 why Kith kept selling | **Yes** | It is in Sól's layer 2. |
| P11 where are the human copies | **Yes** | "Only the deep places take people." |
| P12 double-booked villains | **Yes** | |
| P13 hug flare | **Yes** | |
| P14 nits | **Mostly** | Hrafn now picks the duo slot, but Hrafn is then at the Fire Mountain strike before "turning up" afterwards (N11). |
| T1 holder goes with the bond | **Fixed, but it made N4** | |
| T2 answer printed at midpoint | **Fixed, but it made N5** | The 60% download can't be decrypted later. Also, beat 51 now carries some of the giveaway (N1). |
| P20 post-game new facts | **Mostly** | Layer 3's "Kári was always the planned holder" isn't new. Kári said it in Prague (beat 59). See N12. |
| S1-S5 shared servers, monetisation | **Yes** | All are in the build notes. |
| K-table honesty | **Incomplete** | Several canon changes are not in the K table (N13). |

---

## 2. New problems

### N1. Critical. Nobody states the wrong conclusion (beats 47, 51, 52, 60)
- Pillar 2 is "every clue is true, the conclusion is wrong". The route plants true clues well, but **never puts the wrong conclusion into a character's mouth**. After Kyoto the player has just seen this:
  - Beat 47: the node switches **off**, a street tears, strays pour out. It switches back on, and the tearing stops.
  - Beat 51: Hrafn says opening the vents saved lives: "More would have. All of them would have."
- Then Sól, broken by that very answer, points you at the core (beat 52), and the hero climbs two cities to switch it off. The first thing a sharp 14-year-old types: *"we literally watched a node go off and a city tore, why are we turning ALL of them off?"* With no stated theory, the hero looks stupid rather than certain. Sól also looks reckless: in the same scene Sól hears "all of them would have died" and then sends you to the core.
- **Fix (two lines, both true-feeling and wrong):**
  1. Kyoto staging: frame the tear on **Sukuna and Aizen**, not the node. The villains' attack peaks, the node flickers, and the street tears behind the villains. On a first watch it reads as "villains tear the render", which Hawaii already taught (beat 20). The node flicker is in the shot but not the focus (concealment).
  2. Give Sól the wrong theory in beat 52, over the map: **"The core keeps the vents open. Shut it, and they close."** (11 words, voiced.) Now the hero's certainty has content, the player can test it, and on a replay it is the line that dooms you. Hrafn's "All of them would have" then reads to Sól as "the Ward needed the vents *then*", which fits shutting them *now*.
- Optional: the hero's tallied pick right after it ("We stop them." / "I'll win." / "Trust me."). That turns the theory into your choice.

### N2. Major. Ari's note quotes a key Ari never knew about (beat 70)
- Ari writes the note **before** the battle and leaves it in your bag at the summit. It says: "I didn't know about any key." Ari can't know a key exists in order to deny knowing about it. This is the single most-screenshotted prop in the route (the back of the class photo), so the hole will be found.
- Second problem with the same beat: Ari is **alive and free** in the post-game, but never appears. The only character who can tell Kári what the title felt like is absent.
- **Fix:** split it.
  - Note (written before): "The title is the core. It drains whoever holds it." / "When you beat me, it moves to you." / "I'll tell you everything after the ceremony." (future tense).
  - One short post-game scene, Ari in person, text plus one voiced line, maybe at the hometown school by the hallway photo: **"I didn't know about any key. I'm sorry."** If familiar-you is in the party, it says its tally line ("We stopped them."), and Ari doesn't correct it either. That is a cheap scene and one of the most memorable in the post-game.
- Also cut "Champions could have taken turns. The Ward never allowed it." (see C3).

### N3. Major. The static follows the bond, not just pressure (beats 30, 63, Global 1, rule 8) `[hole #2]`
- Rule 8: static = pressure near you. But Ari's device hisses all the time in Cape Town, far from any node. Yours jumps the moment you win, and Ari's stops. On screen, the static tracks **who holds the bond**.
- This is actually a great clue ("winning made my device scream"). It only needs the rule written to cover it, so it isn't a hidden second meaning.
- **Fix:** amend rule 8 to **"pressure near you, and the core's pressure travels with whoever holds its bond."** That is one clause. It is also the fairest seed for the consumption: the bond is *full of pressure*, so the holder is in a "deep place" wherever they stand (rule 6). The ending then follows from rules already shown.

### N4. Major. The Prague seed breaks rule 2 (beat 56) `[hole #8][N2]`
- The aristocrat's rival "walked into Prague's Knot on patch day **while holding a bond to a Knot-born stray**." Rule 2 (and K2): nobody can hold a Knot-sized bond, and prototypes "can't hold big data either". So the seed for the ending breaks the rule that gates the post-game.
- **Fix:** they were **trying to bind** a Knot-born stray, the Threads couldn't hold it, and they didn't let go. Aristocrat: "They didn't let go." stays word for word. It reads better too. It quietly links "too much data to hold" with "a person gets pulled in", which is exactly what happens to you at the core. It also turns the line "Your Threads can't hold that much data yet" into a warning on a replay.

### N5. Major. Sól decrypts data that never arrived (beats 39, 41, 75)
- Beat 39: the download "cuts out at 60%". Beat 75: Sól "has decrypted the missing 40%". Missing data can't be decrypted.
- Second wrinkle: beat 41 has Hrafn "delete the alert" (letting Sól go) **and** cut the download. Both can be true, but the beat should show it as one choice: let the child go, keep the part that would stop them climbing.
- **Fix:** "the last 40% arrives **scrambled**, Ward-locked." In the post-game it opens because the Ward's locks ran on node power (the same rule as Wren's cells, N6). One rule now pays off twice: when the nodes die, the Ward's cells **and** its secrets open. That is good for players working the lore out.

### N6. Major. The Ward's plan burns a Champion every few months, so it can't last (Ch 0, beats 6, 30, 77) `[hole #2][hole #11]`
- Ari went from star to "drained" in three months. There are four spares plus Kári. At that rate the Ward runs out of holders in about a year and a half. Hrafn, who "holds the world at any price", has a plan that visibly runs out. Discord will do the sum.
- **Fix (no new mechanism, uses K2):** the drain is heaviest just after patch day, and **every bond the public makes takes a little weight off the top** (the skim). That is what the "own a familiar" campaign is really for. Hrafn in layer 3: **"Every bond took weight off the top. We were nearly there."** (9 words.) It answers the maths, gives layer 3 a real new fact (N12), makes the spine's hook literal ("every catch quietly runs the machine"), and makes the ending crueller: the system was *working*.

### N7. Major. The skim is never said on screen (rule 2, beats 26, 32, 74)
- Rule 2 explains why the post-game unlocks legendaries, but no in-world line ever says it. Beat 74's "the skim is gone" is a designer note. A player who reaches the post-game sees legendaries suddenly bindable and is told nothing.
- **Fix:** put it in Sól's layer 2 with the 40%: **"Every bond paid the core a share. That's why our Threads were weak."** (12 words.) The beat 26 patch note ("improved anchoring efficiency") then pays off for players who noticed it.

### N8. Minor. Why stand at the core at all, if the bond moved during the battle? (beats 63-65)
- Beat 63: the bond jumps to you when Ari loses. So what does the ceremony do?
- **Fix:** one line, from Hrafn or the four: the ceremony **seats** the new holder at the core, to tune the six nodes to them (this is holes.md N11, "keep tune"). It is also why Teo says "It all makes sense at the ceremony." No new rule, just N11 said out loud.

### N9. Minor. The device "dies" and then screams (beats 66, 69)
- **Fix:** change beat 66 to "**the sound drops out** for your hero." It is the hero's point of view, not the device. Beat 69's roar then lands as written.

### N10. Minor. A pressure spike that follows one Keeper around for two cities (beat 52) `[hole #1]`
- The Ward's whole job is reading pressure. A spike that moves with one device is itself a pattern.
- **Fix (and a good replay line):** Hrafn *does* see your reading, and takes it for the strongest anchor they've ever measured. Prague gatehouse (beat 60), glancing at your device: **"Strong reading. Good."** That is true, chilling, and costs nothing.

### N11. Minor. Hrafn is at the Fire Mountain strike, then "turns up" (beats 20, 21)
- **Fix:** Hrafn assigns the duo slot over the device call ("Take that one."), then arrives in person in beat 21. Kári still sees who chose.

### N12. Minor. Layer 3's "new fact" isn't new (beats 59, 77)
- Kári already said "They told me I'm the backup" in Prague. Layer 3's new facts should be: the core can be rebuilt, and N6's "We were nearly there".

### N13. Minor. Canon changes that aren't in the K table
These are all fine, but each one is a change r should see:
- **#8 pick wording:** r's pick calls "can't hold that much yet" a **Ward lie**. Route A makes it true but incomplete (rule 2). That is better, because the mentor never lies, but it changes a pick.
- **#1 tweak:** "read as launch noise" became "read as a pressure spike".
- **c6/champion "Message: talk after the ceremony"** (a Prague card) is gone. The note replaces it.
- **c6/unbound "A member blames you"** is cut.
- **post/champion "unsent message"** became a handwritten note.
- **K1 also moves canon's c4/kari "first rift"** onto the same beat as Kári turning cold. Two canon beats are merged into one.

### N14. Minor. Familiar-you's last line vs "speaks only your top pick" (beats 72, 78)
- A "I'll win" or "Trust me" player still hears "We stopped them."
- **Fix:** make the last line follow the top pick, as text: "We stopped them." / "I won." / "We did it together." "I won." is the most haunting of the three; keep it. Or say plainly that the final line is fixed. Either way, decide.

### N15. Minor. Open slots players *will* ask about
- **What forms in the summit Knot** (beat 78) is left blank, and it is the post-game's climax. Lean: **Gojo** moves there from the summit road. "The strongest", sealed where the holder sat, is a thematic rhyme. Leave the other three on the rim.
- **Can Kári bind the human strays at the dead city's rim?** Binding yourself makes the question unavoidable. Lean: they stay out of reach ("seen, not entered" is canon). Decide before release, because the story is frozen after it.
- **Why does familiar-you form on the lighthouse hill?** One line from Sól: "It went home." That is enough.

---

## 3. The feel (played as a player)

**The 3 moments players will remember**
1. **OPEN** (beats 65-66): the victory theme over the loudest static, the same motion as every bind, gold thread, then silence. This is the clip.
2. **Binding yourself on the lighthouse hill** (beat 72), with patch day's camera and music, and familiar-you joining "still certain".
3. **Hrafn's "Yes."** (beat 51) and "Post it. They'll thank us." These are the lines that get quoted.
Runner-up: Kári picking your screaming device off the floor (beat 69).

**Where it sags**
- **The first 15 minutes are someone else's game.** First bind at 12-15 minutes, against a 6.6-minute median Roblox session, and the only battle is played as Hrafn. **Smallest fix (no story change):** the player *performs* Hrafn's bind of Senku in the tutorial: flick the device open, draw the thread, stitch. The first bind gesture moves to about minute 4, and the game's last action (OPEN) uses the motion learned in minute 4. That is the cheapest replay chill in the game.
- **Ari is a poster, not a person.** There is one real conversation (beat 30), then silence until the battle. The note and the ending only hurt if the player cares. Fix: Ari gets one line in beat 42 (the broadcast), off-mic and caught by the stream ("Three months. Feels like ten years."), plus the post-game scene (N2).
- **Prague to the Circle is a long sad stretch** (Sól gone, Wren gone, Kári walks off). That is fine for one city. Keep the Circle's four upbeat in delivery (pep talks), as written. Don't add more gloom there.
- **The post-game opens on three exposition beats close together** (69-71: device, note, anchor view). Put a battle or the shelter release between the note and the anchor view.

**Preachy?** Low risk. One line drifts into narration: beat 71's "Everything you caught is why anything is still standing." Let the gold threads say it with no text, or give it to Sól.

**Too dark for young Roblox players?** It holds, with two watch-points:
- The seventh city: "everything that fell in is still falling" plus "human-looking strays" is a dead city of people. Keep it abstract: no faces, no named victims, no screaming.
- The hero's death: gold thread and light, no body (as written). Good. Don't add any shot of Kári grieving over an empty jacket. The screaming device does the job.

**Is the ending satisfying?** For the main story: yes, if N1 is fixed. Without a stated wrong theory, the ending reads "the game made my character dumb". With it, it reads "I believed it too". For the post-game: the final shot ("We stopped them.", the lighthouse, Kári not correcting it) is right. Add Ari (N2) and fill the summit Knot (N15) and it lands.

**Talking points** (for the lore-discussion goal; none are new rules)
- Ari is hidden in "Kári". "Strong reading. Good." (N10). The frozen clock's minute. The back of the photo. "OPEN".
- Cheap easter egg: Ari's trend-era poster on Kári's wall shows **seven** badges. The Ward's League gives six. Players who notice will dig until they find the seventh city.
- The game's title: "Familiar" is what you become. Players will guess "we become a familiar" from the store page. The unguessable part is *why it was a mistake*. Protect that part, not the title.

---

## 4. Complexity budget

What a player must understand for the ending to make sense:
1. Characters are data copies, and binding anchors them.
2. Unanchored copies build pressure, and the static shows it (plus N3's clause).
3. Frays are vents, opened on purpose.
4. A node over each vent controls it. A vent with no node becomes the seventh city.
5. All the nodes hang on one core, which the Champion's bond holds, and the bond drains the holder.
6. The key shuts the core, and whoever holds the bond is consumed.
7. Deep pressure turns people into copies (familiar-you).
8. The core skimmed every bond, so legendaries are bindable once it's gone.

**That is 8, right at the limit.** Everything else must stay optional (codex, Discord fuel) or be cut.

| Extra rule | Verdict |
|---|---|
| Data can't be deleted (rule 1) | Keep **off the main path**. It answers only "why not switch the devices off". One NPC or codex line. |
| Only a real defeat moves the bond (rule 4) | Keep, as Ari's one line. Never explain it further. |
| Prototypes: no skim, but small (rule 2, beat 5 clue) | **Cut the "no skim" half.** Prototypes are just old, **off-network** devices. That is why the Unbound use them: the Ward can't track them. Beat 5's "instant, clean bind" clue then has no payoff to explain, so drop it (it also clashes with N-feel's "player performs the bind"). This removes one exception from the cap rule. |
| Champions could take turns (beat 70) | **Cut.** It opens "why didn't the four take turns with Ari?" and makes the Ward cruel for no reason. N6's "weight off the top" does the job better. |
| Herding villains, and "the node grabs what tears it" (rule 7) | Keep. It is shown, not explained. |
| Spokes (rule 3) | Keep. It is visual only (the map). |
| Gold flecks = the key | Keep. It is visual only. |
| Shelters are batteries | Keep. The payoff is the shelter doors opening outward (beat 73). |
| The ceremony seats the holder (N8) | One line. It is canon N11 said aloud. |

---

## 5. Feasibility (tiny team)

| Item | Count / cost | Smallest plan |
|---|---|---|
| Cutscenes | About 35 scripted scenes | Tier them. **6 hero scenes** get custom animation: patch day, the Kyoto rehearsal, the proof, OPEN, the device on the floor, binding yourself. The rest are in-engine dialogue with 2-3 camera cuts. |
| Solo instances | 7 (prologue, backstage, servers run, Kyoto rehearsal, Prague maze, ceremony, post-game opener) | **One "story instance" place** with swappable sets, teleported to by story flag. It is cheaper than 7 places and needs one code path. |
| Voice | 5 voiced roles (good). The new voiced lines here are Sól's N1 and N7 lines and Hrafn's N6 and N10 lines, all 12 words or fewer. | Ari's post-game line can be voiced (Ari is already a voiced role). |
| Branches | None (tally is reaction-only). N14 adds 3 text variants of the final line. | Text only. |
| Mirror team | Medium. Unit-test the fallbacks per city (already planned). | Also test a speedrunner save: an 8-species box at City 6. |
| Post-game world state | **High.** It is the biggest cost in the route. | Client overlays per city (already planned). Decide **release scope** now: the story is frozen at release, and a main ending without at least the device-on-the-floor scene, binding yourself and one Knot would ship "your hero dies, the end". The minimum post-game must ship with 1.0. |
| Post-game volume | 11 legendary binds, 3 truth layers, the shelters, Wren, the Hrafn battle, the summit Knot, plus N2's Ari scene | It can be released in patches **only if** the text for every layer is written and frozen before 1.0. Only the content unlocks later. |
| VS1 / City 1 | Unchanged from v2's build notes, plus: tutorial bind gesture as Hrafn (reuses the bind minigame, low cost), and Ari's seven-badge poster (a texture). | Both are cheap. |

---

## 6. Protect these (5)

1. **The Kyoto 4-second rehearsal** (beat 47), now with the tear framed on the villains (N1). It is fair play by concealment, done properly.
2. **Hrafn wins with true statements** (beat 51: "Yes." / "Someone did. I'm sorry it was me." / "Post it. They'll thank us.").
3. **The static's arc**: "launch noise", louder each city, the jump when you win, silence only for the hero, the roar when Kári picks it up. With N3 it is one rule all the way through.
4. **Kári's mirror team plus "They told me I'm the backup."** (beat 59). The arc is felt in battles, and the warning is said and missed.
5. **The seventh city on the horizon from the coast road** (beat 8 onward), with "Don't look at the edge." It is the ending in miniature from minute 20.

---

## 7. Verdict

**Close, but not ready to show r yet.** v2 is a real improvement. Round 1's critical holes are closed, and the route now honours every pillar. Before r sees it, fix these four. They are all one or two lines:
- **N1:** Sól says the wrong theory, and the Kyoto tear is framed on the villains.
- **N2:** Ari's note in future tense, plus an Ari post-game scene.
- **N4:** "trying to bind" in Prague.
- **N5:** the last 40% "scrambled", opened by the dead nodes.

Then add N3's clause to rule 8 and N6's "weight off the top", and make the C2/C3 cuts to stay at 8 rules. List N13's unlisted canon changes in the K table so r sees every change to a decided thing. Mark the N4, N6 and N7 fixes `[hole #8]` / `[hole #2]`, since they stem from picks r hasn't re-read.
