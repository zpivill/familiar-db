# Route A critique, round 1 (hostile but fair)

Reviewer brief: find what breaks. Beats are numbered as in `routes/A-canon.md`. Severity: **critical** = breaks a rule of the world, a canon pillar or the twist; **major** = a Discord thread will tear it apart, or it costs real build time; **minor** = polish.

Tags: `[hole #n]` = the problem comes from one of r's 2026-12-09 plot-hole picks or its holes.md tweak (r hasn't re-read these, so check these first). `[data]` = checked against familiar-db `data/characters.json`.

**Verdict in one paragraph.** Route A is a strong skeleton: the false-victory midpoint, the Kyoto rehearsal, the seventh city as the ending in miniature, and the mirror team are the right ideas. But it breaks itself in four places. (1) The static meter is given four meanings, and the ending makes it go silent when pressure is highest, which turns the game's one recurring clue into a lie. (2) The "core skims every bond, the Ward included" fix is contradicted by five legendaries/mythicals the route hands to Ward and Unbound NPCs before the post-game. (3) The key's logic doesn't hold: it's an emergency switch only the failing person can use, Wren knows too much to be "half right", and the hero is never told what the key does. (4) The route gives away the answer on screen in Akihabara, then forces the player to press OPEN anyway. Most fixes are one line or a deletion.

---

## 1. Plot holes and logic

### P1. Critical. The static goes silent when pressure is highest (Global system 1, beats 69, 72-79) `[hole #1][hole #8]`
- Canon: "the device reads the pressure of loose threads; the static was a warning all along." After the shutdown, canon says every vent runs wild and the merge speeds up. So the post-game is the highest-pressure moment in the game.
- Route A makes the static stop at the shutdown and "never come back" in the post-game, "the cap lifting". A replay player sees: the danger meter went quiet, so the danger meter lied. That breaks pillar 2 ("every clue is true").
- The route also gives the static four meanings: pressure (canon), the drain (Ari's static, beat 30, stops when Ari loses, beat 66), the key (gold flecks), and the core's cap (post-game silence). One signal with four meanings can't be read twice cleanly.
- **Fix (smallest):** lock the static to one meaning: **pressure near you**. Gold = the key, nothing else.
  - The silence at beat 69 is the hero's point of view only: the hero is dissolving, and the device in their hand goes dead with them. Cut to black.
  - The post-game opens with Kári picking the device off the floor (beat 72), and the static is the **loudest it has ever been**. That one sound tells the player "you were wrong" before any text does. The silence becomes the best replay clue: it was never safety, it was you.
  - Ari's static (beat 30) is constant because Ari is anchored to the core, so Ari is always "near" the core's pressure. When you win (beat 66), Ari's static stops and **yours jumps**. The player hears winning make their own device scream. Fair, felt, no new rule.
  - Delete "That silence is the cap lifting" from Global system 1. The cap lifting is told by the bind succeeding (beat 77), not by a sound.

### P2. Critical. The cap "for everyone, the Ward included" vs. five pre-post-game legendaries `[hole #8][data]`
- holes.md's #8 fix: the core skims every bond, so **nobody**, the Ward included, can bind a legendary. That fix exists to answer "why didn't the Ward bind the Knots?"
- But r's actual pick says "the core caps every device so **nobody outside the Ward** can bind a legendary", so canon lets the Ward bind them, which reopens N4. And Route A then hands out:
  - Ari's **Gojo** (legendary) "bound in the trend era, before the core".
  - Wren's **Homura** (legendary) plus **Sukuna** and **Aizen** (legendary villains), "bound with uncapped prototypes".
  - The four's **Sailor Moon** (legendary) and **Kurumi** (mythical) `[data]`. The route never explains these at all.
- So the cap has three bypasses (the trend era, prototypes, and being in the Circle). A sharp player's first question: "Hrafn has a prototype (beat 5). Wren stole a whole crate. Why did nobody with a prototype bind the Knot legendaries and stop the pooling?" N4 is back, worse.
- Also, the "legendaries post-game only" constraint is about the player, but Gojo as the Champion's ace teaches "the strong get legendaries", and the post-game reward feels like catching up.
- **Fix (smallest):**
  1. Prototypes were built for projections. They bind ordinary strays cleanly (keep the beat 5 Senku clue), but **can't hold big data either**. No new bypass.
  2. The Unbound **don't bind** villain legendaries. They **herd** them, unbound, out of the Knots into the nodes. Canon already says they "hunt" them and "attack the nodes with them", so this reads canon more literally. It's also scarier, and it explains why the node can grab them (an unbound villain is tearing at full force) `[hole #7]`.
  3. Swap the pre-post-game legendary/mythical aces for strong non-legendaries: Ari's ace, Wren's ace (Homura), Sailor Moon, Kurumi. Gojo, Homura, Sailor Moon and Kurumi become post-game Knot or summit-road binds. That's also a better post-game list (see P20).
  4. Pick one version of #8 and write it on the board: **the cap applies to everyone, including the Ward** (holes.md), which needs r to amend the pick's wording ("nobody outside the Ward" → "nobody"). Flag it to r as a change to a pick.

### P3. Critical. The key: an emergency switch only the failing person can use `[hole #3]`
- holes.md #3 tweak: the key was built for "the core itself failing (a drained Champion dying mid-term)", and it consumes the user "because only the Champion's bond can reach the core."
- So the founders built an emergency stop that only the dying Champion can operate. That's self-defeating, and it's the kind of thing a 14-year-old will screenshot.
- **Fix:** separate **who can reach it** from **who pays**.
  - Anyone holding the key can turn it **at the core**. The core sits in the ceremony hall, and the only outsider who ever stands at it is a new Champion, once, at the ceremony. That's why "the only way is to become Champion" (canon c5/you). It's access, not magic.
  - Whoever holds the **bond** when it snaps is consumed. In the founders' emergency, that's a Champion who is already dying, which is why they "accepted the cost on paper". At your ceremony, the bond is yours (it moved when you beat Ari), so it's you.
  - Same outcome, no contradiction, and it sets up P4.

### P4. Critical. Wren knows too much to be "half right", and knowingly sends a child to die (Ch 0 Wren beat, beats 31, 46-47) `[hole #3]`
- Canon: the leader "saw half the truth". Route A has Wren **work under Hrafn on the vent plans** and read the founders' notes. A vent designer knows what an uncapped vent does: Wren's own city is the demo. Wren can't then believe breaking the nodes frees the world.
- If Wren read the notes that say the bearer is consumed, Wren hands a death switch to a kid. Wren stops being a tragic half-right villain and becomes a murderer, and the post-game "I was wrong about this" (beat 78) rings hollow.
- **Fix:** make Wren a **Ward site surveyor**, not a vent designer. Wren picked city sites, saw their own city marked "no node", and ran. Wren took a **copy** of the key's code (it's data), not the cost pages. Wren believes the key just "turns the machine off". That's half the truth, honestly held.
  - Bonus: a copy, not a theft. The original still sits in the Ward vault, so the Ward never knows a key is loose. That closes "why didn't the Ward search the kid who fought beside Wren?" (P6).

### P5. Major. The hero is never told what the key does (beats 47, 52, 60, 68) `[hole #1]`
- Route A gives the hero only "When you stand where the lines meet, open it", Sól's guess, and "Don't waste it." The hero then climbs two cities and beats the Champion to use an unknown thing at the most guarded spot in the region. That's acting on nothing, and canon c5/you ("the only way to stop the machine is to become Champion") needs the hero to know.
- **Fix:** Wren's callout carries the purpose, at 15 words or fewer, shouted as the node freezes them: **"It shuts the core. Only at the top. Open it!"** "Where the lines meet" moves to Sól (beat 52), who works out *where* from the map. Each friend gives one half, which is very on-theme.

### P6. Major. Why doesn't the Ward search you after Kyoto? (beats 47-48) `[hole #1]`
- If the Ward knows a key was stolen, then after capturing Wren and finding no key, the obvious suspect is the kid in the duo battle. "The mentor never saw the hand-off" doesn't cover the whole Ward.
- **Fix:** P4's copy fix (the Ward thinks the only key is in its vault). Also have Wren decide **mid-battle**, as the freeze takes them, not at the Well (beat 46). That explains why Wren didn't simply hand it over in private: Wren only gives it up when they're caught.

### P7. Critical. The map geometry doesn't work (Global system 4, beats 15, 22, 33, 52, 63; canon Frays row)
- Canon: "every Fray lies between two arenas", and "every line points" to the summit "at the dead centre". With six cities around a centre, a straight line between two **neighbouring** arenas runs along the edge of the ring, not through the centre. Only lines between opposite cities pass through the middle. Your route goes neighbour to neighbour, so Sól's lines form a hexagon, not a star. Someone will hold a ruler to the region map.
- Route A's first line (beat 15) also runs "hometown Fray to Reykjavík arena". The hometown has no arena, so it breaks the rule as stated.
- **Fix (lean):** seams are **spokes**: each node links to the core, so each arena has a line running to the summit, and Frays sit where routes **cross a spoke**. Sól draws a line from the arena through the newest Fray, and the extended lines meet at the summit. This fits "all linked to a core" better than the current wording. Change the canon row to "every Fray lies on a line from an arena to the centre" (r's call). Alternative: keep "between two arenas" and draw the region so the six line segments visibly bend toward the centre. Weaker.
- The beat 15 hometown line becomes "the coast-road Fray to Reykjavík arena, extended", which points inland. "Probably nothing."

### P8. Major. Why doesn't the Champion just lose on purpose? Why not say it now? (beats 30, 62, 66) `[hole #2]`
- Ari wants out and is drained in 3 months. Why not throw a match to one of the four? holes.md #2 says the bond "only moves to whoever beats you", but it doesn't say whether a thrown match counts.
- Worse, beat 66: Ari is face to face with you, says "I need you to win", then "After the ceremony. Please." Ari could say one sentence. This is the single most "why didn't X just Y" beat in the route.
- **Fix:**
  - Add the rule in one of the four's lines or Ari's: **only a real defeat moves the bond; a thrown fight doesn't count.** "Don't hold back. I can't either." That's why Ari fights at full strength (keeps the #2 tweak).
  - Ari can't talk at the summit: the hall is live on every arena screen, Hrafn is on stage, and Ari has seen their device messages being read (the core reaches into every device, `[hole #8]`). Show Ari glance at the broadcast camera: "Not here." (2 words.)
  - Ari **doesn't know about the key**, so Ari thinks you have months, and telling you privately after the ceremony is reasonable. It's tragic, not stupid. Make sure layer 1 (beat 72) says so.
  - The unsent message is a **handwritten note on the back of the old class photo** (beat 1's photo with Ari circled), left in your locker or bag at the summit. Kári finds it. It's unsent and never read in time, it's safe from the Ward reading devices, and it's a callback. Players screenshot the back of photos.

### P9. Major. "Why didn't Sól just post the schematics online?" (beats 39-41, 51)
- Sól has signed proof in Akihabara. A kid investigating a conspiracy posts it. The route never says why Sól doesn't.
- **Fix:** Sól holds it because it names Sól's parent, and Sól wants to hear it from Hrafn first (C5). In the confrontation (beat 51), after "Someone did. I'm sorry it was me.", add Hrafn: **"Post it. They'll thank us."** That's true and chilling: the public would. Sól doesn't post, because it would change nothing. It fits "the Ward never lies" and makes Hrafn win with truth (Kyubey-style, which the route wanted).

### P10. Major. Why did Kith keep selling the device after the flaw was known? (Ch 0, beat 3) `[hole #6]`
- holes.md #6 fix: every projection leaked pressure, and data can't be deleted. So every device sold made it worse. Sól even asks: "Then why does everyone have one?" The route leaves it unanswered, and N10 makes Kith and the Ward the same people.
- **Fix:** they needed the trend-era League to run long enough to find the strongest bond (Ari) before they opened the vents. Put it in the post-game's new information (P20): a founders' note: "Keep the League running. We need a holder before we need the vents." A replay of beat 3 ("Then why does everyone have one?") turns horrible. That's on-spine (the loop is the conspiracy).

### P11. Major. If people who fall into deep pressure become copies, where are they all? (beats 56, 64) `[N2]`
- The Revenant (a trend-era battler who walked into Prague's Knot) and the human strays from the seventh city are good seeds. But Reykjavík tore and Water 7 fell into the sky on patch day, and the havoc montage tore cities for three months. If that turns people into strays, the world should be crawling with human copies, including your hometown square.
- **Fix:** one line from the aristocrat: **"Only the deep places take people."** Only Knots, an uncapped vent and the core are strong enough. Ordinary Frays take buildings, not people. It also explains why the hero is safe in every Fray but not at the core.
- Make the human strays' failed bind show the same text as the Knot legendaries: "Your Threads can't hold that much data yet." The same line on both quietly links "person" with "too big to hold". Then in the post-game, binding familiar-you works because the cap is gone. Consistent.

### P12. Major. Akainu, Sukuna and Aizen are double-booked (beats 20, 47, 77)
- Beat 77 has Kári bind Akainu "from the Ward vault where the frozen one was kept", but beat 20 never freezes Akainu. And if Hawaii's node froze Akainu in C2, Kyoto's "villains freeze" (canon c5's big moment) is no longer new.
- Beat 47 has Sukuna and Aizen bound to Wren. Beat 77 has Kári bind them. You can't bind someone else's bound familiar without turning Kári into a thief and breaking "bound = anchored".
- **Fix:** with P2's herding, the lieutenant pulls Akainu back into Hawaii's Knot before the node can grab it (hit and run). Kári binds it there in the post-game. Sukuna and Aizen are unbound, frozen on the Kyoto node, and released wild when it dies (canon already says released villains add pressure). Kári binds them. No vault needed.

### P13. Minor. Hrafn hugs you while your device flares gold (beat 61) `[hole #1]`
- The engineer who built the device, who knows the static is pressure and not "launch noise", physically touches a gold anomaly and doesn't notice. holes.md #1 has the same weakness: "the network reads it as launch noise", but the Ward knows the static isn't noise.
- **Fix:** keep the hug, cut the flare. In holes.md #1, change "reads it as launch noise" to **"reads it as a pressure spike near a node"**: founders' code formatted like the device's own readings. Gold flecks show only on **your** screen, so the player sees them and the Ward's logs don't.

### P14. Minor. Smaller logic nits
- **Beat 20:** the Swordsmith Keeper picks you over Kári, who has the badge. Why? Make **Hrafn** assign the duo slot ("Take that one."). The wound then comes from the mentor's choice, Kári sees exactly who chose, and the C3 offer reads as Hrafn fixing a wound Hrafn made. That's Kieran logic, cleaner.
- **Beat 31:** Wren says "They left one vent open, and they picked mine" in Cape Town. That's the midpoint's proof, said aloud one city early. Change it to **"They let my city fall. Ask them why."** C4 stays the reveal.
- **Beat 54:** Sól "stays in Kyoto to wait for Wren's release". Wren's cell runs on node power, so there's no release coming, and the reason is weak. Better: Hrafn's "Yes" broke Sól, and Sól goes home to the lighthouse. "I'll be at the ceremony." This also sets up Sól's post-game scene at the lighthouse.
- **Beat 55:** "completing the trio in your box". You have one starter and Kári has another, so binding the third gives you two of the three. Reword: "the starter nobody took".
- **Global system 5 / beat 73:** Kári inherits your whole box through your device. Canon saves have "a slot per playable character", so where does Kári's own mirror team go? Decide: Kári has both (the mirror team in Kári's slot, plus your box via your device). It's fine, but write it down.
- **Shelters after the nodes die (unaddressed):** re-homed familiars were anchored to nodes `[hole #9]`. When the nodes die, their bonds go loose. That's a post-game quest the route is missing: **the shelters' doors finally open outward**, and Kári can rebind familiars you re-homed during the main game. It pays off "nobody sees one come out", and players will talk about getting their old familiars back.

---

## 2. Twist fairness

**The fair-play checklist for "shutting the core is wrong, and you are consumed":**

| Piece the player needs | Shown before the ending? | Verdict |
|---|---|---|
| An uncontrolled vent is a catastrophe | Seventh city (beat 31, 64), Kyoto 4-second rehearsal (beat 47) | Yes, good |
| The core controls the nodes | Map spokes (P7), "the Champion holds the region together" (beat 9) | Yes, once P7 is fixed |
| Snapping the bond consumes the holder | **Nothing.** The Revenant and human strays show "people become copies near deep pressure", but nothing shows the **bond-holder** going with it. | Gap |
| You'd be rebuilt as a familiar | Revenant, human strays, the game's title | Yes |

### T1. Major. Fill the one gap: the bond-holder goes with the bond
- Smallest seed: the Prague Revenant (beat 56) was **holding a bond to a Knot-born stray** when the Knot flared. "They didn't let go." That's one line from the aristocrat. It needs no new rule: P11's "only the deep places take people" covers it.

### T2. Critical. The answer is printed on screen at 55%, then the player is forced to press OPEN (beats 39, 68)
- Beat 39's margin note, "If the core fails, all six become site 7", is the ending in plain text. With the Kyoto rehearsal one city later, an attentive player **solves it**. Then beat 68 makes them press OPEN, with no other input. That's Spec Ops without Spec Ops' framing: the player who paid attention is punished and railroaded. That's the "cheated" feeling, aimed at your most engaged players, the ones who make lore videos.
- **Fix:** cut the margin note and keep only "Bleed site 7: no node", which is ambiguous and reads as "they murdered a city". Then:
  - The heist download **cuts out at 60%** (an alarm, then Hrafn deletes it, beat 41). The missing 40% is what Sól decrypts in the post-game (P20). Fair play by delay, without a giveaway.
  - At beat 68, make OPEN the **only** prompt: any button or tap turns the key. The hero's certainty moves the hand, not the player's. A player who has guessed the truth isn't asked to choose. They're watching someone they built be certain. Pillar kept: "your character never learns", while the player can.

### T3. Minor. The decoy twist is good. Keep it, but know it's a decoy
- By the Circle, the drain is close to stated: Ari keeps getting thinner, the four's lines, Kári's "they told me I'm the backup" (beat 59), Ari's "I need you to win". Players will think the secret is "being Champion drains you", and the key will look like the clever escape. That makes the real twist land harder. It works as long as P1, P2 and T2 are fixed. Don't add more drain clues.

### T4. Minor. The title is the spoiler, and that's fine
- "Familiar" + "the system rebuilds you as a familiar" = players will guess "we become a familiar" from the store page. Research says most players meet the twist on YouTube anyway. Lean in: the wrong part (the shutdown was a mistake) is what can't be guessed from the title. Protect that, not the "you become a familiar" part.

---

## 3. Character motivation

| Who | Holds from inside? | Problem | Fix |
|---|---|---|---|
| **Hrafn** | Mostly | Registers kids as batteries, which works as "at any price". But beat 41 (deleting the alert) plus beat 51 (admitting everything) plus beat 51's "lets you all go" means Hrafn takes huge risks for no stated reason. | One stated reason: Hrafn **needs you to climb more than they need the secret** (P9's "Post it. They'll thank us."). The secret was never what held the Ward up; the core was. |
| **Ari** | No (P8) | "Kind" Ari dumps a drain on a child and won't say one sentence. | P8. Add one line of Ari's plan to layer 1: **"I'd have taken it back once I'd rested."** The bond moves by defeat, so Ari meant to beat you back. That turns "Champions don't step down" into "Champions take turns", which the Ward never allowed. New information, and kind. |
| **Wren** | No (P4) | Too informed to be wrong, and too informed to be innocent. | P4 (surveyor, copy of the key, no cost pages). |
| **Kári** | Yes, best-written arc | Cold moved from C3 to C4, which deviates from canon (see section 7). "They told me I'm the backup" (beat 59): Kári knows they're a spare, then stands among the four at the ceremony without warning you. | Keep the beat 59 line; it *is* the warning, and you didn't hear it. At beat 67, give Kári one look at you across the hall, no line. |
| **Sól** | Partly | P9 (why not post?). Sól helps send you to the core ("Where the lines meet") and never owns it. | Post-game layer 2 (beat 74) needs: **"I told you where to open it."** That's Sól's real wound, more than "I never asked". |
| **The hero** | Yes after P5 | Certainty is the flaw, which works. | Tallied picks make it your certainty. Keep. |
| **The four** | Yes | Their aces break the cap (P2). | P2 swap. Also beat 65, "teams copied from Ari's trend-era team": nice, keep. |
| **Grandparent** | Fine | "Amma / Afi" are gendered (grandmother / grandfather), which breaks they/them for all humans. | A neutral title. Lean: **Viti** (Icelandic "lighthouse"), a nickname the whole town uses. Or let the player pick from neutral titles only. |

---

## 4. Pacing

| Chapter | Verdict | Problem | Fix |
|---|---|---|---|
| 1-2 Opening | Too optimistic | "5 min to tutorial + 3 to first bind = 8 min" doesn't survive Roblox kids in character creation for **three** characters (2-5 minutes alone), plus a tutorial battle (~2 min), plus the bind battle (~2 min). Realistic: 12-15 min. Also, the first battle is played as **someone else**. | The friends get "keep default" pre-selected, and full edit moves to a hometown mirror later. Cap the tutorial at 3 turns (scripted win). Measure in playtests; don't promise 8. |
| 3 Reykjavík | Good | Ends on a question; the loop is taught. | Keep. |
| 4 Hawaii | Good | Strongest early chapter: villain, blame that's true, Kári's wound. | Keep, with P14's Hrafn-assigns fix. |
| 5 Cape Town | **Overloaded** | 10 beats, at least 6 of them talky: update, attunement, Hrafn and Kári, Sól jealous, Ari, Wren, Knot, beasts, arena. Two big character introductions (Ari and Wren) in one city. | Move **Wren in person** to Akihabara's truce (beat 38), where canon already has the Unbound standoff. Cape Town keeps the "member warns you" (canon) and the dead-city view. Ari stays. |
| 6 Akihabara | Good | The midpoint works. The playable heist is the cost risk (section 5). | Keep; scale the heist (section 5). |
| 7 Kyoto | Good, dense | It earns its density: team-up, rehearsal, key, loss, confrontation. | Keep. |
| 8 Prague | **Overloaded** | 10 beats: Sól splits, the escaped-starter Revenant, the rival Revenant, Johan, the arena, the final rival battle, an Unbound member, Hrafn's hug, Ari's message, the map completes. Five of them are dialogue scenes at the end. | Cut the Unbound member (beat 60; P5 makes it unneeded). Merge the map completing into Hrafn's hug scene at the gatehouse (Sól's map in your hand as Hrafn hugs you, the lines visible over Hrafn's shoulder). With P8, Ari's message becomes the photo, so it isn't a Prague beat. |
| 9-10 Circle and ending | Good | | |
| 11 Post-game | **Thin on new information** | Layer 1 (drain) is already mostly known (T3). Layer 2 (Sól) is an apology with no new facts. Only layer 3 adds information (the core can be rebuilt). | See P20. |

### P20. Major. The post-game needs new facts, not just confessions
- **Layer 1 (Ari's photo note):** Ari didn't know about the key, plus Ari's plan to take the title back (section 3). New: Champions could have taken turns.
- **Layer 2 (Sól):** Sól finishes decrypting the missing 40% of the schematics (T2). New facts: (a) the key's cost page ("the bond-holder goes with it"), which Wren never had (P4); (b) "Keep the League running; we need a holder" (P10). Sól's line: "Wren never had this page. Neither did we."
- **Layer 3 (Hrafn):** as written. New: the core can be rebuilt, and Kári is the planned holder.
- **The legendary list:** with P2, the post-game also gets Gojo, Homura, Sailor Moon and Kurumi as summit-road and dead-city binds. That's a real "the world opened up" moment, not catching up to NPCs.

---

## 5. Feasibility (tiny team)

| Item | Cost | Risk | Recommendation |
|---|---|---|---|
| Tallied picks + reactions | Low code, **3x lines** per reaction | Voicing 3 variants per city | Reactions are text-only. Only the base line is voiced. |
| Kári's mirror team from your save | Medium | Edge cases: your party holds a starter or one-of-a-kind familiar; a very small party; an odd party at C2 | Copy from **species you've bound, minus starters**, falling back to a type-matched pool. Canon's "duplicates exist" covers the copies. Add a unit test per city. |
| Sól's map menu page | Low | | Do it, but it needs P7 first. |
| Static meter | Low | | Do it, but it needs P1 first. |
| Gold anchor view | Medium as a 2D map overlay; high as 3D threads across the world | | 2D overlay on Sól's map. |
| Playable heist (beat 38) | **High** (new level, stealth, duo battle) | Scope creep | A linear corridor with 2 trainer battles + 1 duo battle. No stealth system. |
| Patch-day sky tear, Water 7 falling | High VFX | Canon anyway | One skybox decal swap + one falling-chunk animation. |
| Kyoto 4-second rehearsal | Medium | | A client-side street-tear effect + a stray spawn burst. Reuse the Fray VFX. |
| Ending wide shot (a ring of arena lights going out) | Medium-high | Needs a region-scale model | Use Sól's 2D map with lights going out, animated. Cheaper, and it rhymes with the map. |
| Seventh city on the horizon | Low (skybox billboard + clock tower) | | Do it, and plant it from City 1 (see section 6). |
| Human-looking strays | Medium | Character rigs with the stray shader | 3-4 rigs, reused. |
| Familiar-you | Medium-high | Your avatar as a battle model, a moveset, voice | Build it from the class-photo character (the game's own creator, not the Roblox avatar). Text-only lines. The moveset comes from tallied picks (Resolve / Pride / Bond = 3 kits). |
| Post-game world state | **High** | Every city needs an "after" state | Client-side overlays (sky tear, lights off, Akihabara dark) + matchmaking by story flag. Don't build six new maps. |
| Named speaking cast | ~22 roles (Hrafn, Ari, Wren, the 4, 6 Wardens, grandparent, lieutenant, Unbound member, shelter clerk, Swordsmith Keeper, aristocrat's Revenant, Sól, Kári, familiar-you) | VO budget | Voice only Sól, Kári, Hrafn, Ari, Wren. Everyone else is text with a voiced grunt or greeting. |

### Shared-server breaks
- **S1. Major. The post-game avatar is a spoiler.** In the post-game the player *is Kári*, with **familiar-you** following them. Main-story players in the same server see it. Two options:
  - (a) Show Kári's look only to the owning client, and give others a generic Keeper look.
  - (b) **Lean into it:** canon says Kári's default look copies yours, so the avatar barely changes, and a human-looking familiar following a high-level player is the best word-of-mouth hook the game has ("why does that player have a person as a familiar?").
  - Lean: (b). It's on-brand with research that spoilers are a given, and it's a talking point. Hide familiar-you's **name**, though: show "???" to players who haven't finished.
- **S2. Major. Instanced scenes needed:** backstage (beat 9), the Kyoto rehearsal, the heist, the summit ceremony, Prague's maze Revenant. Each needs a solo place or hidden other players. The ceremony must be solo.
- **S3. Minor. The hometown exists twice:** in the solo prologue (before patch day) and in the shared world (heal point, post-game binding yourself, Sól's lighthouse scene). One map, two lighting and prop states. Plan it now.
- **S4. Minor. Datamining:** "OPEN", "familiar-you", "Viti keeps the light on" and similar must live on the server until unlocked (research already says this).

### Monetisation tone risk
- **S5. Major.** If you sell cosmetics for the hero, the hero dies and the player becomes Kári. Players who paid will feel robbed at the worst moment. Make cosmetics **account-wide**, applying to Kári and familiar-you's outfit. That's also a cute touch: familiar-you wears what you bought.

---

## 6. VS1 / City 1 impact

| Route A addition to City 1 | VS1? | Note |
|---|---|---|
| Class photo with Ari circled | Yes | A decal. Also the back of the photo (P8) needs no City 1 work. |
| Kári pulls you back on patch day | Yes | Camera + one animation. Good. |
| Grandparent lights the lighthouse | Yes | Rename (Viti); one NPC. |
| Tutorial as Hrafn with **Senku** | Yes, but fix the type | `[data]` Senku is **Earth**, not "Cosmic/Tech" (route's Cast bible). He's pre-mid with 3 stages, so the tutorial uses stage 1. |
| Ward app popup "launch noise, please ignore" | Yes | Cheap, great clue. |
| Tallied pick #1 at the booth | Yes | Needs the tally system in the save schema (a migration). Small. |
| Shelter clerk line, doors open inward | Yes | Cheap. |
| Ring of ice spreading on the lagoon each return | Defer | State per visit. Nice, not needed. |
| Doma glimpse in the frozen forest | Silhouette only | Don't build a legendary model for VS1. |
| Sól's map line at the gatehouse | Yes, **after P7** | The rule changes the first line. |
| Seventh city on the horizon | **Add** | Route A first shows it in Cape Town. It should be on the horizon from the City 1 coast road, with an NPC line: "Don't look at the edge." A billboard costs almost nothing and starts the talking point on day one. |

---

## 7. Proposals that clash (with each other or with canon)

The route says "everything already decided stays". These beats change canon and must be flagged to r as changes, not fills:

| # | Canon says | Route A does | Clash with |
|---|---|---|---|
| K1 | c3/main: "Kári turns cold" in Cape Town | Warm-secretive in C3, cold in C4 (beats 28, 40) | Canon card + region beat sheet. It's a good change (research-backed), but it's a **change**. |
| K2 | c3/unbound: "A member warns you" | Wren in person (beat 31) | The canon card; also overloads C3 (section 4) |
| K3 | "Your character never learns", familiar-you "joins still believing it was right" | Familiar-you doubts at the very end: "We were wrong, weren't we." (beat 79) | The pillar. The rebuilt you does learn. Also "Good. Then you get to be right." is confusing for young readers. **Fix:** keep familiar-you certain. Last line, at the lighthouse light: **"We stopped them."** (its tally line). Kári doesn't correct it. The player knows; the copy never does. More bittersweet, and canon. |
| K4 | #8 pick: "nobody outside the Ward" | holes.md: "the Ward included" | The four's aces (P2) |
| K5 | The device reads pressure | Silence in the post-game | P1 |
| K6 | Frays "between two arenas" | Line from the hometown Fray (beat 15) | P7 |
| K7 | holes #1: mentor never knows | Gold flare against Hrafn's chest | P13 |
| K8 | Sukuna and Aizen bound to Wren (beat 47) | Kári binds them (beat 77) | P12 |
| K9 | Wren "saw half" | Wren worked on the vent plans | P4 |
| K10 | Global 1: "never comes back" | Post-game Knot hunting wants a pressure signal | P1: the static should guide Kári to the Knots, like the Prague maze. |

### Rule checks
- **They/them for all humans (critical, easy):** beat 56, "**He** was a person. Then **he** was a story about a person." Beat 60, "**She** gave you something." "Amma / Afi" (section 3). Fix all three.
- **Voiced lines over 15 words** (split or make text-only):
  - Beat 40, Kári (20 words): "You just want them to be the bad guys. You always say you'll win…" → "You just want them to be villains. You always say you'll win."
  - Beat 56, aristocrat (19 words). Shorten, and fix the pronoun: "They were a person. Then a story about one. Hard to tell apart down here."
  - Beat 61, Hrafn (16 words) → "You'll be the strongest Keeper in the region. The world needs that."
  - Beat 74, Sól (17 words) → "I was right about the vents. I never asked what they held back."
  - Beat 72 is Ari's note (text, so fine).
- **Familiars never shown scared:** beats 21 and 30, "Gojo stands unusually close" / "familiars won't leave their side". This reads as cowering. Stage it as **guarding**: facing outward, between Ari and the crowd.
- **Data mismatches** `[data]`: Senku type (above). Gojo, Homura, Sailor Moon (legendary) and Kurumi (mythical) clash with P2. Adam Smasher is **Time/Tech** in the data; the route doesn't give its type, but it's Akihabara's Knot (a Lightning + Tech city), so check whether that's intended.

---

## 8. Testing holes.md's fixes

| Fix | Holds? | Problem found |
|---|---|---|
| #1 key hides in the static, read as launch noise | Weak | The Ward knows static isn't noise (P13). Change to "read as a pressure spike". |
| #1 second tweak (battle callout) | Weak | It says where, not what (P5). |
| #2 drain + visible tell | Holds | Add "only a real defeat moves it" (P8). The tell must look like guarding, not fear. |
| #3 emergency switch for a dying Champion | **Breaks** | Only the dying person can use it (P3). Split access from cost. |
| #4 wording | Holds | |
| #5 Kith's League | Holds | Raises P10 (why keep selling). |
| #6 "anchored, never deleted" | Holds | Good rule. Raises P10 and P11; both have one-line fixes. |
| #7 power tears, not presence | Holds | Herding (P2) uses it better than binding does. |
| #8 core skims every bond | Holds **only if** the NPC legendaries go (P2) and the pick's wording is amended (K4). Prototypes must not bypass it. |
| #9 shelters as batteries | Holds | Missing post-game payoff (P14: doors open outward). |
| #10 the uncapped seventh city | Holds, the best fix | Plant it from City 1, not Cape Town (section 6). The Greenwich lean is good: time is measured there, and the clock is frozen. |
| #11 Kári as near-copy | Holds | Mirror-team edge cases (section 5). |
| N1 rehearsal | Holds | |
| N2 people become copies | Holds + needs P11's "only the deep places" | |
| N6 cells on node power | Holds | And nice: everything on node power fails in the post-game. |
| N7 OPEN prompt | Holds | Make it the only prompt (T2). |
| N8 grandparent | Holds | Pronoun/title (section 3). |
| N9 post-game ending | Holds | The final line must stay canon (K3). |
| N10 Kith = Ward | Holds | Raises P10. |
| N12 solo prologue | Holds | Plus S2 and S3. |
| N13 compression | Optimistic | Section 4. |

---

## 9. Tone and player feeling

- **Cheated:** T2 (forced press after solving it) is the main one. Second is S5 (paid cosmetics on a dead hero). Third, smaller: losing the hero after 20 hours. Familiar-you plus the gold anchor view handle it well.
- **Lectured:** low risk. The Sól/Hrafn exchange (beat 51) is short and Hrafn wins. Watch the post-game: three "truth layers" in a row is three exposition scenes. Spread them across Knots: layer 1 at the start, layer 2 after the 3rd Knot, layer 3 before the summit Knot.
- **Bored:** Cape Town and Prague are talk-heavy (section 4). The opening estimate is off (section 4).
- **Nihilistic or bittersweet?** Bittersweet, **if** K3 keeps familiar-you certain and the gold anchor view lands. The current final line ("We were wrong… Good. Then you get to be right") tilts toward a neat moral. Ending on familiar-you's certain "We stopped them." as the lighthouse comes on is sadder and kinder at once, and it's the line players will quote.

---

## 10. Protect these (the 5 best things in Route A)

1. **The seventh city as the ending in miniature** (holes #10 tweak, beats 31 and 64): the answer in plain sight all game. It's the best fair-play device in the route. Start it in City 1.
2. **The Kyoto 4-second rehearsal** (beat 47): four seconds of the ending, read as "the Unbound are reckless". Cheap and perfect.
3. **Kári's mirror team built from your save** (Global 3), plus "They told me I'm the backup" (beat 59): the arc is felt in battles, and the warning is spoken while you don't hear it.
4. **Hrafn wins the argument with true statements** (beat 51: "Yes." / "Someone did. I'm sorry it was me."). With P9's "Post it. They'll thank us.", it's the scene players will clip.
5. **The gold anchor view** (Global 5, beat 73): the answer to "was everything I did wrong?" It keeps the ending bittersweet, not nihilistic, and makes the loop itself the redemption.

Talking-point extras worth keeping (for the "players discuss the lore" goal): "Ari" hidden inside "Kári"; Ari circled in the class photo, with the unsent note on its back (P8); the shelter doors opening outward in the post-game (P14); the device going silent only in the hero's last second (P1); the frozen clock tower's minute (pick one time and hide it elsewhere, such as the time on the patch-day broadcast clock); familiar-you following post-game players in shared servers (S1).
