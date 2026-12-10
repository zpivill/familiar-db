# Route C production plan: independent critique, round 3

Reviewed: `routes/C-release.md` (v3) and `routes-detail/C-production.md` (v1), against `routes/A-canon.md` v3, `compare/consistency.md`, `city-brief.md`, and A's city files 07 and 08 where C anchors deltas to them. I did not read earlier critiques.

**Verdict.** This is the tidiest of the alt routes to build, because it leaves A's 60 hours almost untouched. The epilogue has three moments as good as anything in A: the Pattern page, Lóa in the clock, and the coat on the chain. It also has two real logic breaks against A's own files: the Knot count, and the 1.0 trigger. The mentor lies twice, against the plan's own "every Hrafn line is true". The thesis line is spoken in front of familiar-you. The first 45 minutes have no battle. All of these can be fixed with lines and flags, not new scope. Fix them and C is shippable as a post-1.0 chapter.

Severity: **Critical** (blocks build or breaks a hard rule) · **High** (players will notice and say so) · **Medium** · **Low**.

---

## 1. Logic

**1.1 Hrafn lies twice. Critical (pillar: the mentor never lies).**
- PG-20, kept in C: Hrafn (V): "The last Knot is under the seat. Bind it." In C, Hrafn knows a ninth exists. At EP-7 Hrafn says "You won't tie the last one." So the PG-20 line is false.
- EP-7 line 8: "You won't tie the last one. Nobody can." Three scenes later Kári ties it. The plan says "every Hrafn line is true", and this one is a prediction that turns out wrong.
- **Fix:**
  - PG-20: Hrafn (V): **"There's a Knot under the seat. Bind it."** This is true in both routes, so ship it in A too (VS1-safe).
  - EP-7 line 8: Hrafn (V): **"Nobody's crossed that ridge since patch day. Not even us."** This is true, and it makes EP-8 a first.

**1.2 The Knot count doesn't match A. Critical.**
- In A's 08 file there are six Knots plus the seat. The Kyoto Knot holds two legendaries (PG-16), the map shows "six Knots as red tangles", and PG-21 walks "six gold threads".
- C's Pattern page has nine legendary slots, "eight light at once", and EP-1 says "Gojo was the eighth". A player who spent 10 hours tying six Knots will open the page, count eight, and post "the game miscounted".
- C also says the UI calls them "Knots, never the legendaries" while it counts them per legendary.
- **Fix:** count places, not species. Use eight slots: six city Knots, the seat, and the seventh city. Kyoto's slot shows two twisted threads.
  - The first view is then **"seven lit, one held, your name"**. Update EP-1's "why last night", EP-3 shot 1, section 4.4, and EP-11's "10/10" (it becomes 9/9 with the Spun-here slot).
  - Drive the page from A's existing Knot-gold flags, not from box species. Box species break if a player releases or trades a Knot species. If species must be used, lock Knot species from release and trade.

**1.3 The entry trigger fires before the Knots exist. Critical (build).**
- A's 08 file, risk 1: **1.0 ships Knot 1 and the seat only**. PG-20 opens once Knot 1 is gold, and Knots 2-6 come in updates.
- C's single trigger is `pg22_done`, then the next login. A 1.0 player can finish PG-22 with five Knots untied. The trigger then sends them to a door that reads "Locked: every knot", which is wrong by C's own logic.
- **Fix:** EP-1 fires on the first login after **all six Knot flags, the seat flag and `pg22_done`** are all set. A player who finished PG-22 early gets EP-1 on the login after their last Knot. State in section 8 that the epilogue cannot ship before Knots 2-6. Then the open question becomes "after which update" rather than "before or after 1.0".

**1.4 The plan edits shipped A content. High.**
- D9a removes PG-20's battle, and F11 closes the Circle rematches until EP-17. Risk 5 allows the epilogue to ship after 1.0, as an update.
- In that case, players who already fought Hrafn at PG-20 fight Hrafn again. Players who were doing Circle rematches lose them ("The Circle is away") until they clear a 3-hour chapter. That reads as a regression, and the Discord will call it one.
- **Fix:** drop both bends. Keep PG-20's battle exactly as A has it. Frame the hall as the rematch: Hrafn (V), before the battle: **"Again, then. Show me it holds."** Keep the Circle rematches open on A's timing. Swap only Ásdís's rematch line after EP-14, because the plaque line in SQ-C5 already covers the payoff. This deletes two of C's labelled deviations, and that is a net win.

**1.5 The off switch's innocence is never on screen. High.**
- D1's key nuance is that Lóa's switch "cost nobody until the board keyed the core". This lives only in Chapter 0 prose. No scene, log, page or line in the production script shows it.
- What players do see: Hrafn says "Lóa's plan took your friend too." Wren says "I gave the switch to a kid." Then a cheerful copy says "Welcome to Kith!"
- The read will be "Lóa built the thing that killed me and is chirpy about it". That is the exact outcome the critique N4 fix was meant to prevent.
- **Fix:** one text line and one prop.
  - EP-12, Lóa (T): **"My switch cost nobody. Then they gave the core a person."**
  - EP-4's pinned page gets a date stamp, earlier than the "HOLDER" folder date seen in Akihabara 4.8. That is readable on pause.

**1.6 Wren's family is a hole the kids will find. Medium.**
- Wren saw "no node" on their own city months before patch day and ran, yet didn't move their family. Lóa has to phone at 15:14: "Get your family out." Wren is "three hours away".
- The blue door is wordless, and "I'll come back. Every evening." follows it.
- Two questions go unanswered: did Wren's family die, and why didn't Wren act on what they knew?
- **Fix (lean: gentler, and it pays off the call):** "no node" never meant "bleed site" to Wren. That label first surfaces at Akihabara (A#39).
  - EP-8, Wren (V): **"'No node' meant no arena. I didn't know it meant this."**
  - The 15:14 call worked: Wren's family is in EP-16 shot 8's line of survivors, and Wren meets them at the blue door in SQ-C2's spot.
  - If r wants the loss instead, say it once on screen rather than leaving a hole.

**1.7 "Spun here" turns familiar-you into a part. Medium (logic and perception).**
- The notebook says "The frame needs one thread that stays." The shot 13 caption says "Familiar-you is the ground the whole unpick is pulled from." The slot carries your name.
- There are two problems:
  - Nessie (bound at PG-9, "Source: local.") and Lóa are spun here too, so why your name?
  - Making the hero's copy load-bearing invites the theory "the loom is a new core and familiar-you is the battery". The route works hard elsewhere to avoid that theory.
- **Fix:** describe, don't require.
  - Notebook: **"One thread always stays. Spun here."**
  - The slot is labelled "Stays" and lights for every spun-here bond in Kári's box: your name large, with Nessie small beside it if bound.
  - Cut the "ground the unpick is pulled from" caption. The image of the one steady thread does the work.

**1.8 The hall battle decides nothing. Medium.**
- Wren's own callout says nobody was crowned, so winning moves no bond. Ásdís then stops the crowning by choice.
- The last battle of the game is a gate.
- **Fix:** Hrafn sets the stakes before the fight: "Show me it holds" (1.4's line). After the win, "None are." is the proof Hrafn asked for, and Ásdís's coat follows from it. That gives the same lines in a cause-and-effect order.

**1.9 Small ones. Low.**
- The loom "on a timer" (EP-5, EP-12) clashes with Kári's manual RETURN. Change it to Sól (V): **"I'll finish the frame. You start it."** Cut "Timer's set".
- "RETURN: source is here." shows "three entries" (EP-16 shot 10), but the Revenant is the aristocrat's, not Kári's. Name the entries: familiar-you and Nessie.
- Lóa freezing the clock to stop it running *fast* needs half a line. Lóa (T): **"I can stop it. I can't slow it."**

## 2. Player experience (9-15, Roblox)

**2.1 No battle for the first ~45 minutes, and four talk scenes in a row. High.**
- EP-1 to EP-7 is Kith HQ (25 minutes, zero battles) followed by EP-4 (8 boxes), EP-5 (4), EP-6 (6) and EP-7 (10). That is 28 boxes back to back.
- The plan's own claim, "no three talky beats in a row", is false here.
- After that come Greenwich (15 minutes walk-and-look, no battles) and Lóa (7 boxes). The epilogue has **7 battles in about 3 hours**. For a creature-collector at the level cap, that is where players alt-tab.
- **Fix:**
  - Merge EP-5 into EP-4. Keep only "The loom pulls..." and "Who's holding the last one?"; Sól's map pointing at the smear makes "go and get Wren" redundant.
  - Put **two pressure pockets** in Lóa's office: Lightning/Tech strays drawn to the live panels, Lv 78-80, from Akihabara's table.
  - Move Ward Keeper 1 from the aisle to HQ's steps, between EP-6 and EP-7.
  - Cut HQ to about 15 minutes by merging the sketch hall into the desk room.
  - In Greenwich, add one optional pocket at the tram, so the walk can hold a fight without breaking the stillness of the main square.

**2.2 Four new rules in one chapter. Medium.**
- Rules 6, 7, 8 and 9 come on top of a new person, a new Knot and a new place. EP-2 makes rule 6 a forced read.
- **Fix:** keep only two forced reads, the patch-day log and the brass plate.
  - Rule 6 becomes an optional terminal for theorists.
  - Rule 7 is the pinned page.
  - Rule 8 is Lóa's "You're spun here too."
  - Rule 9 is shown by the Hem visual plus Lóa's one line.
- A kid who skims everything still follows "three steps, two done, finish it".

**2.3 "Next login" is odd on Roblox. Medium.**
- Players often keep free-roaming after credits, or rejoin within seconds. "Kith's inner door opened last night" then reads wrong.
- **Fix:** fire EP-1 on the next login **or** the next time Kári enters their room after 10 minutes of free roam, whichever comes first. Sól's text becomes: "Kith's inner door is open. Come to Akihabara."

**2.4 The word "Release". High (perception, see 5).**
- To this audience, "release" is the Pokémon button that deletes a mon. The cinematic shows strays walking away, and "Your box and your rebind list are unchanged." appears only *after* it.
- **Fix:**
  - The word never appears on screen. The dissent note becomes "I'm writing the way home."
  - Show **"Your team stays with you."** at the RETURN prompt, before the input.
  - In EP-16, move shot 7 (your party loosens into tails, looks at the hem, and stays) to shot 2.

**2.5 The slow-fall platforming (EP-8) is new tech. Low.** Make it no-fail: a miss respawns you on the last piece. Or cut it to a walk under hanging debris (see 6).

## 3. Emotional payoff

**3.1 The thesis line breaks the pillar and lands soft. High.**
- In EP-4, Sól says "They were wrong. And now we can do it." *to Kári, looking at familiar-you*, who is standing right there.
- Pillar: familiar-you "is never told it was wrong". Saying it in front of familiar-you, while looking at it, is telling it.
- With they/them for everyone, "They were wrong" also reads as the board or the Ward. Half the players will hear "the Ward was wrong", which flips the meaning.
- **Fix:** cut to familiar-you crossing to the loom (it studies its own slot, out of earshot), then Sól, low, to Kári: **"Wrong about the machine. Right to stop it. Now we finish."** That is 10 words and names no one.

**3.2 "Stay with me." is hollow once Lóa has spoken. Medium.**
- At EP-10 Lóa tells familiar-you it's spun here and stays. At EP-15 Kári asks it to stay.
- Attentive players will think: "it can't leave anyway." The line is about Kári, but familiar-you's reply should carry that knowledge, without anyone correcting it.
- **Fix:** after "Stay with me.", familiar-you (T, fixed): **"Where else?"** Then Kári (V): "Yeah."
  - It stays certain, it isn't corrected, and rule 8 lands lightly.
  - Add "Where else?" to D9b's fixed lines and drop "You copied me again.", which is the weaker of the three.

**3.3 Two Sól-Hrafn resolutions and three "I know."s. Medium.**
- Sól faces Hrafn in the hall, then hands Hrafn the manual on the hill an hour later.
- "I know." appears at PG-20 (Hrafn, text), EP-17 (Hrafn, voiced) and the card (familiar-you). The echo cheapens the card's line, which should be the last word.
- **Fix:** on the hill, Hrafn takes the manual, opens it to the back cover and reads. **No line.** The card's "I know." stands alone.

**3.4 Two lighthouse endings. Low.**
- PG-22, with the "…" prompt at 23:07, is the best silent ending in the game. EP-17 plus the card replays the lighthouse at evening with Viti.
- **Fix:** play EP-17 at the pier in daylight. Keep the light in the card only, so the two endings don't blur.

**What lands, as written:** the Pattern page hold (EP-3); Hrafn and Wren's "Once." exchange (EP-7); Lóa's "Oh. You're spun here too." and "Ow." (EP-10, EP-11); the town sitting down at 23:08; Ásdís's unworn coat; "Go home, Hrafn. Stay together."

## 4. Twist fairness and replay

**4.1 The return path is seeded well.** The stitch tail, then flat after the Cape Town update, then the tail back at PG-7, is the best fair-play clue in any route. It is found by comparing clips, and nobody points at it. HOMESPUN "Locked: L." and the clock's hands twitching in the ceremony wide shot are good rewatch finds, especially the twitch, which lives in a cutscene YouTubers will scrub.

**4.2 Pucci has no seed as a Knot. Medium.**
- A Knot in the seventh city appears only in the epilogue. The only pointer is the figure in the clock, which needs a photo-mode zoom at Cape Town and is C-only.
- "Who's holding the last one?" should be guessable.
- **Fix (A-compatible):**
  - In PG-21's six-thread walk, Sól's map shows a **seventh pencil line** to the dead city's smear that never turns gold. Sól (T) in PG-22's free roam: "Probably nothing." (the Reykjavík echo).
  - The post-game static compass flickers toward the rim once after Gojo is bound.
  - Both read as flavour in A.

**4.3 D1's chronology is not derivable.** See 1.5. Without the line or the date stamp, the replay reveals nothing about Lóa's innocence, because there is nothing to find.

**4.4 What a second playthrough reveals:**
- tails on your binds until the update;
- Swift's "Someone went back in for the rest." with the Golden Bell;
- the unsigned sixth sign-off (S6b);
- the plover everywhere;
- the ridge-road family;
- the 23:07 clock;
- the twitch.

Most 9-15 players will "replay" by watching a video, not by replaying 60 hours. So weight cutscene seeds (the twitch, the folder flash) over walk-up props (S6c).

## 5. Player perception

**Talking points that carry the name:**
- "Your death was step one."
- "Seven lit at once, and my name."
- "Who's in the clock?" (from Cape Town)
- "The update changed the stitch."
- "familiar (n.) one who belongs to the household": the best name payoff in any route, since it turns the title into the ending.
- "Kith means home."
- The secret chapter after the credits is free YouTube content: "FAMILIAR HAS A HIDDEN ENDING (next login)".

**Theories it seeds:**
- Lóa = L from Death Note (harmless misdirect).
- "Hrafn left the manual on purpose" (the deliberate open mystery, good).
- "Is Ásdís next / is Ari next?"
- 23:07, 23:08, 23:09 timestamps.
- "What did you pick at the loom?"

**What could backfire:**
1. **"A is the bad ending."** The plan can't control the "true ending" label. Mitigation: A's credits come first, and the epilogue never says "true". Accept the label.
2. **"Finishing Familiar releases your team."** See 2.4. This is the most likely TikTok rumour and the cheapest to prevent.
3. **"Familiar-you is the new battery."** See 1.7.
4. **The faceless gold townsfolk.**
   - Clips will be framed as "a Roblox game where you walk through a town of dead people".
   - The sitting-down beat helps.
   - Keep them out of thumbnail range: no close-ups, never centre-frame in the landing.
   - Make sure the survivors' homecoming (EP-16 shot 8) is in the same clip.
5. **Pucci's scan, "Reading: heaven."** That is a religion-adjacent word on a priest villain. It is fine canonically, but the scan could just say "PUCCI. Wants it all to run fast. Speed: rising." Cheap insurance for Roblox's content review.
6. **"This is just FFX-2 / Undertale True Pacifist / N in Pokémon Black."** The hero staying dead is the answer. Keep the risk-3 rule ("the hero never comes back") in writing for every future update.

## 6. Production cost versus value

| Item | Cost | Value | Call |
|---|---|---|---|
| Greenwich (own place) + clock tower | High | Highest in the route | **Keep** |
| Kith HQ office, 3 rooms | Med | Pattern page needs it | **Cut to 2 rooms** (merge sketch hall into the desk room) |
| Ridge road slow-fall platforming | Med (new tech) | Low | **Cut** to a walk under hanging debris; keep the battles and the jacket |
| Region-wide Hem swap | Med | High (the live world changes) | **Keep** |
| Gold rims on all merged landmarks (W4) | Med | Low (cinematic covers it) | **Cut** |
| Seven finisher props | Med | Mixed | **Keep 4**: canal, Krusty Krab, Kith HQ lights, the well |
| SQ-C3 chart map layer | Med (new UI layer) | Low | **Cut**; keep the harbour-master's stand-on-the-stones moment as a talk |
| SQ-C4 SpongeBob | Low | Gag | Keep only if free |
| SQ-C5 "Lóa's League" | Med | Duplicates A | **Fix** (see 8, weakest 5) |
| Seeds S6b, S6c | Low | Low, walk-up only | **Cut S6c**; keep S6b (readable on pause in a cutscene) |
| Cape Town clock figure (zoom) | Low, if photo mode exists | Medium | Keep **only if** A ships photo mode; otherwise move the figure into the ceremony twitch shot |
| Pucci clock-face animation | Low | High (battle feels like the story) | Keep |
| Voice: +49 boxes (Sól 18, Wren 14) | High (5 actors) | Mixed | **Trim to about 35**: EP-5 merge (-3 Sól), EP-2 (-1 Sól), EP-8 (-2 Wren), EP-12's "Every evening" (-1 Wren), the pier (-1 Hrafn) |

## 7. Rule breaks (all found)

1. **The mentor never lies:** PG-20 "The last Knot is under the seat." and EP-7 "Nobody can." (1.1). Critical.
2. **Familiar-you is never told it was wrong:** EP-4's thesis said in front of it (3.1). High.
3. **Silent protagonist, bent:** post-game Kári has 6 voiced lines, including a *player-chosen* voiced reply ("Stay with me."). It is labelled and asked of r (Q8). It is defensible because A already gives Kári two. Still, it is the first time the player picks words that are then spoken aloud. Flag it for r, and keep it to exactly these lines.
4. **Seventh city "seen, never entered" (main game):** section 7.3 lets a finisher bring *any* guest into Greenwich, including players still in the main game. That spoils and breaks the rule for them. **Fix:** guests need `pg22_done`; other players see the ridge gate closed.
5. **Voiced cast:** Ásdís's voiced "Hm." (inherited from A's 07). It is a non-cast voice, even if it is a grunt. Make it text "…" in both files.
6. **Landmarks fixed:** a drained Water 7 canal and a removed Skypiea island change decided landmarks. They are post-epilogue and per-player, and labelled (D5/system 11), so this is a soft break for r to confirm, not a hidden one.

**Checked and clean:**
- they/them for every human;
- every voiced line is 15 words or fewer (the longest is 13);
- no ages;
- no scared or uneasy familiars;
- solo instances are marked;
- legendaries appear only in the post-game;
- no pay to win: the pin, the scarf and the title are cosmetic, and the Krabby Patty is a quest reward.

## 8. Keep five, fix five

**Strongest (keep exactly):**
1. **EP-3, the Pattern page.** One screen, a three-second hold, no line: lit slots, one held, your name. This is the whole third reading in one image. (Recount the slots per 1.2.)
2. **EP-7, "Lóa's plan took your friend too. Once." / Wren: "Once."** Two true lines, one word thrown back. This is the best Hrafn writing in any route.
3. **EP-10 and EP-11, Lóa and the landing.** "Oh. You're spun here too." lets the fate be spoken kindly, by someone who shares it. Then come 23:08, the ball landing, the town settling an inch, and "Ow." Grief, wonder and a gag in 25 seconds.
4. **EP-14, the coat and "Go home, Hrafn. Stay together."** Ásdís chooses, unworn. Sól hands back the prologue line. It is a reversal of A#51 built from a line players heard in minute three.
5. **The stitch tail seed (S1, S1b, S4, S9).** It is free, wordless, found by players comparing clips, and it pays off three times. Plus the card caption **"familiar (n.) one who belongs to the household."**

**Weakest (replace):**
1. **EP-4 thesis.** "They were wrong. And now we can do it." becomes (familiar-you out of earshot) Sól (V): **"Wrong about the machine. Right to stop it. Now we finish."**
2. **EP-7 line 8.** "You won't tie the last one. Nobody can." becomes Hrafn (V): **"Nobody's crossed that ridge since patch day. Not even us."**
3. **PG-20 after-battle line, in both routes.** "The last Knot is under the seat. Bind it." becomes Hrafn (V): **"There's a Knot under the seat. Bind it."**
4. **EP-15 answer to "Stay with me."** The tally line becomes familiar-you (T, fixed): **"Where else?"**, then Kári (V): "Yeah."
5. **SQ-C5 payoff.**
   - "HOLDER: NONE" was already shown at PG-21, and Ari's "That's how it should have felt." is A's Ari rematch line, word for word.
   - **Replace:** Device (T): **"SEAT: EMPTY. NOTHING DRAINING."** Ari (V): **"Sit as long as you like. It's only a chair."**

**Also do:**
- Lóa (T) at EP-12: **"My switch cost nobody. Then they gave the core a person."** (1.5)
- Wren (V) at EP-8: **"'No node' meant no arena. I didn't know it meant this."** (1.6)
- Hrafn (V) before the hall battle: **"Again, then. Show me it holds."** (1.4, 1.8)

---

**Priority order for the next pass:**
1. Fix the Knot count and the trigger (1.2, 1.3).
2. Fix Hrafn's two lines (1.1).
3. Fix the thesis staging (3.1).
4. Fix the first-hour battle gap (2.1).
5. Make the "Release" wording safe (2.4).
6. Do the rest.
