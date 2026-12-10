# Route B production plan: independent critique (round 3)

Reviewed: `routes/B-villains-name.md` (v3) and `routes-detail/B-production.md` (v1), against `routes/A-canon.md` (v3), `compare/consistency.md`, `city-brief.md`, `lore/bible.md` and the A city files where the plan anchors to them. Scene ids are the plan's: city-delta ids like `CT9`, `Ky10` and `6.7`, ceremony shots `B15`-`B30`, and post-game scenes `69`-`100`.

**Verdict in one paragraph.** The plan is detailed, buildable and mostly internally tidy. Its best idea, the three-step motion (flick, draw, stitch / flick, draw, nothing / flick, draw, stitch), is the strongest piece of interactive storytelling across the routes. But B carries three logic faults that the production pass imported or created rather than fixed:
- Sól's settled line says tying the Knots settles the world. If that is true, B's whole rebuilt-core act is pointless.
- Ari reads the key off your screen, but Hrafn, who wrote the key, looked at the same gold in Prague and saw nothing.
- The catch breaks B's own "only if you let go" rule.

Each has a cheap fix. The deeper cost against A is a matter of taste, not logic. B trades A's most shareable hook ("the game where you die at the end, and your rival plays you") for a well-worn one ("someone died for me; I took the blame"). Players will call that "The Dark Knight". That is survivable, but r should choose it knowingly.

Severity: **Critical** = breaks the story's logic or a hard rule; **Major** = a player-visible hole or a beat that fails; **Moderate** = noticeable, cheap to fix; **Minor** = polish.

---

## 1. Logic: plot holes, motive holes, rule contradictions

**1. Critical: Sól's "pooled" line (scene 74) makes B's Act III pointless.**
The plan adds A's consistency line: "The Knots were where the pressure pooled. Tie them, it settles." In A, that line exists to explain why the world survives with *no* core. B imports it unchanged and then spends Acts III and IV rebuilding the core and making you hold it forever. A player who heard Sól asks the obvious question: if tying the Knots settles it, why does anyone need the core, and why am I chained to it? The line hands players the "Hrafn's rebuild is a pointless power grab" reading and undercuts the finale's sacrifice.
*Fix:* give B its own version. Sól (V): **"The Knots pooled the pressure. Tie them, and the holder can carry it."** (13 words). This now teaches Hrafn's later "We light it when the Knots won't crush the holder" (79b) and the post-finale HOLDER LOAD drop. Add a line to the route's rule box: "The core holds the vents; tied Knots lighten the holder." Note for r: this is a deliberate split from A's settled line, so the "Left for r" list in the consistency file needs a row.

**2. Critical: Ari can read the key; Hrafn, the key's author, can't (Ci11 vs A's Prague 6.12).**
In the Prague file, Hrafn "glances at your device, at the gold-flecked static": "Strong reading. Good." So the gold *is* visible to anyone looking at your screen; only its meaning is hidden. In B's Champion battle, Ari "sees it on your screen" and knows at once it is the off switch. Ari has only a slot and a receipt. Hrafn is a founder who wrote the switch. Freeze-frame hunters will catch this within a week: "Hrafn literally looked at it."
*Fix:* Ari doesn't recognise the gold; Ari's kit does. The sealed slot is live only on the **holder's** device, so it is "built for the holder's last day". On Ari's third turn, with the key near the core, Ari's slot glyph lights through the casing. Shot: `{set: hall, who: [champion], close: true, fx: [gold], cap: "The slot on Ari's kit lights up."}`. Hrafn's own kit has a slot, but Hrafn isn't the holder, so it stays dark. This keeps seed 7, explains how Ari knows, and keeps Hrafn ignorant (`[H#1]`). Keep "Where did you get that?" mouthed. Make Ari look from the slot to *you*, not at your screen.

**3. Critical: the catch breaks B's own rule B1 (B20-B24).**
Rule B1, taught in R4b and repeated by a retriever in 71: "A held bond can't be pulled away. Only if you let go." At B23, Ari catches the thread while it is still running from your chest, and it "leaves you". You never let go. The rule the plan calls "the rule your life hangs on" is broken in the exact shot that needs it.
*Fix (and a better beat):* at B20, as the thread pulls you up, your dead, black device slips from your dissolving hand. **You let go**, with no choice and no line. The thread loosens off you, and Ari's lit kit catches the loose end. This pays off R4b literally. It also inverts the aristocrat's "They didn't let go." (6.7): the rival held on and was taken, and you let go and were saved, but only because someone was there. One extra 1-second shot: `{set: hall, who: [you], close: true, fx: [thread], cap: "Your hand opens."}`.

**4. Major: Ward devices can't work after the ceremony under rule B2 (B30, post-game system 2).**
B2 says Ward devices run through their node to the core and go black when it goes dark. In Kyoto (Ky10) they come back when the node does. At the ceremony the core and every node stay dead until scene 89. Yet your device reboots at B30, and every Keeper binds uncapped for two hours. Main B makes this worse: D1 says *Kith* runs the device network from its tower, which gives the devices a second network.
*Fix:* one sentence in the rules and one UI beat. A blacked-out Ward device reboots into **local mode** (the post-game "Network unavailable." pop-up already exists). Show it at B30: "LOCAL MODE" under the reboot. In Kyoto, the reboot then lands just after the node returns, by coincidence. In main B, state that Kith's tower is the *account* network and the core is the *anchor* network, or drop "Kith runs the network" (B-lite does that for free).

**5. Major: why Kári holds the core at all (79b, 89, 92). Hrafn's plan has a motive hole.**
Hrafn needs the key tied "by whoever holds the core", and the key is in your device. So Hrafn needs *you* on the core. Why light it around Kári first and drain a second child? The plan says Hrafn "decides for two children at once". It never shows the reason, so it reads as cruelty for drama.
*Fix:* the answer is in the world B built: the public would never accept the Unraveller as Champion, but they'll accept the Unraveller *seizing* it (Kári's teleprompter at 96 already says "seized"). Add one Hrafn line at 92: **"They'd never let me crown you. They'll let you take it."** (11 words). To stay inside the five-line budget, cut "Turn it again and you go with it. You know that." The player has known that since 69.

**6. Major: Kári's motive in the final battle is unreadable (93).**
"Kári fights to win", yet Kári says "Don't hold back... I mean it." A 12-year-old can't tell whether Kári is defending the core *from* you or handing it *to* you. The plan's own note says Kári doesn't know Hrafn's plan. So what does Kári think you'll do with the core: turn the key again?
*Fix:* make Kári's stake explicit and keep the rhyme with Ari. Before the battle, Kári (V): **"If you win, you carry it. If I win, I do."** (11 words, replacing "You came. Ari said you would."). Kári fights to keep it, as Ari did; "I mean it" then says *don't let me off*. That is Kári's own choice, which Act III promises.

**7. Moderate: the frozen lagoon contradicts B's own city clue (76).**
City 1's clue is "The lagoon has run colder since they built this place": the node chilled the vent. A's post-game makes the lagoon warm when the node dies, which pays that clue off. B freezes it "because a frozen lagoon reads as the node's hold gone wrong", which reverses the cause the player was taught. *Fix:* use A's warm lagoon and A's harbour-master line. This answers open question 5 and saves the part swap.

**8. Moderate: "only you, Sól and Kári saw" ignores the four (B22).**
The four stand on the dais with Kári. They saw the catch. *Fix:* admit it. Their scene-90 lines already imply they know ("It fell on Ari."). Add the four to B22's wide shot, and add to the "who saw what" note that the four saw it and said nothing, which is what spares do.

**9. Moderate: Goku fades, then turns up in the kit (B26 vs 69).**
B26 has Goku "fade too (Ari's familiars go with the bond)". Scene 69 has Kári "keep the kit, and Goku inside it". These contradict each other, and a familiar dissolving beside its dying partner is the closest the game comes to showing a familiar die. *Fix:* Goku returns to the kit with the standard recall flash, the one players see after every battle. That is one VFX reuse with no new meaning.

**10. Moderate: clean binds and HOLDER LOAD pull against each other (94, After the finale).**
Rule 6 says every bind pays the core a share. Hrafn says every bond takes weight off the top. Players will join these up: the share *is* the relief. Then D14 (your binds are clean, so they pay nothing) means your own Knots stop lightening the load, yet the plan drops HOLDER LOAD by 4 per Knot. *Fix:* Sól's new line from issue 1 ("Tie them, and the holder can carry it") ties relief to the *anchor*, not the share. Also make the toast after the stitch read "Bind: clean. Anchor: held." so both facts are visible at once.

**11. Minor: Kith's countersignature sits on the page that proves Kith was framed (4.8).** Sól reads "Kith didn't do it" off a page signed "for Kith: U." Pausers will think Sól is careless, and step 3 is spoiled at 55%. *Fix:* move "U." to the forwarded alert only (4.11), where it is concealment, not co-authorship.

**12. Minor: Hrafn's "It will cost you what it cost Ari." is said on air (79b).** The plan says the drain is kept off camera, but the line is in the broadcast shot. *Fix:* have the feed drop to the Ward logo, the way the stream catches Ari's off-mic line in Akihabara, so players hear it and the region doesn't.

**13. Minor: the circled photo in scene 73 has no author.** The plan rightly drops the route's "school tradition" for the circle (contradiction 9), but scene 73 still circles your face "in the same marker". In A that marker is Hrafn's recruiting mark, so who circled you, after the ceremony, in your school? *Fix:* no circle; keep the blank brass plate only. It is the stronger of the "three blanks" anyway.

**14. Minor: 79b triggers before Akihabara can be unlocked (80).** If the player picks Akihabara as the "choice" Knot, they visit it second and must come back after Knot 3 for scene 80. *Fix:* fire 80 on the *first* Akihabara visit after Knot 2, wherever the player's third Knot is.

---

## 2. Player experience (9-15 on Roblox)

**15. Major: about 25 minutes from the Champion battle to the next real fight.**
The sequence runs: Champion battle, ceremony (about 7 minutes including the wait), 69 (two notes, 11 boxes), 70 (broadcast), 71 (one lose-proof battle), 72, 73, 74 (six Sól lines plus pages), 75 (bind with no battle), then travel to Doma. The only battle in that stretch can't be lost. This is the point where Roblox players alt-tab, and they do it right after the biggest moment, when they most want to *do* something.
*Fixes:*
- Make 75 a real battle. Familiar-Ari "squares up as its challenger", so let it: a 3-familiar echo of Ari's broadcast team at Lv 66, then the bind.
- Make 72 playable as the walk down the summit road, not a 20-second hold.
- Move 74's pages into the Knot 1 dungeon's entrance, so they are read in Viti's kitchen only if the player sits.

**16. Major: the most important information in Act I is text read over a shoulder (69).**
Ari's unsent message (six lines) is the moral core of the route: "If I told you, you'd stop." It is on-screen text in a dim hall, read over Kári's shoulder, right after a long cutscene. Kids skip text. The voiced budget there goes to the *photo* note, which just repeats A.
*Fix:* swap the two. The photo note becomes text (it is A's, and the player can reread it in the bag). Voice three lines of the kit message as Ari's VO: **"I had the lock. Never the key."** / **"If I told you, you'd stop."** / **"So I'll be one step behind you."** That keeps the box count the same, and the route's question ("Ari decided for you") is actually heard.

**17. Moderate: on-screen reading piles up in post-game Act I and Act II.** The engraving, the six-line message, the broadcast ticker, three decoded files, the four-line agreement, the dex text and hostile barks all arrive in the first 2-3 hours. *Fix:* hard cap of 3 lines per document on screen. The agreement can lose "Kith takes the public fault", because the "KITH RETURNS" screen already shows it.

**18. Moderate: Act II is the same three beats four times (76-81).** Each Knot runs the Warden's reaction, then a bind, then a second-reading scene, plus the "Ward falls back" shot. By Knot 3 it is a checklist. *Fix:* Kári's acceptance (79b) and the blank (80) already break it up. Cut the repeated "Ward falls back" shot after its first use. Give Knot 3 its gag battle (Gold Ship, 78) whichever city it is in.

**19. Minor: "League kit" sounds like "League Kith" (CT9, many lines).** "Kith" and "kit" are near-homophones. Ari's voiced "League kit. First one they made." will be heard as "League Kith", in a route whose step 2 depends on telling Kith apart from things that aren't Kith. *Fix:* call it a **"League unit"**, or A's word, "prototype", which contradiction 4 has already made the same prop.

---

## 3. Emotional payoff

**20. Strong: the catch, once issue 3's fix is in.** The silent, black hall, one lit screen, a bind played by someone else, and "Not this time." That works for any age, with the sound on or off.

**21. Major: Ari has too little screen time for the catch to be grief rather than surprise.** Ari appears in about six short beats, mostly on screens: H10, CT9, 4.13, Ky12b, Ci11 and 64. Only CT9 is a conversation. Kári is who players love, and B kills Ari. *Fix:* give Ari one more face-to-face beat at no voice cost. In Kyoto, after Ky12b, Ari passes you on the shrine steps and hands back something you dropped (your badge case). No line, one look. Or move Ari's CT9 conversation later, so it comes after the Hawaii photo op the player has just seen.

**22. Moderate: step 3 (80) lands as paperwork.** A name typed into a private contract between two companies is abstract, and nobody in the world would ever read that clause. Sól writing their name under yours is the scene's whole value. *Fix:* the main-route version works only if the camera stays on Sól's hand and the pen, not on the clause text. In B-lite, 80-lite is stronger: the clause is *stapled to the script Hrafn read on air*, which ties the paper to the broadcast the player felt.

**23. Moderate: Kári's "They've got a name for you now. Good." (81) reads as gloating.** The plan means Kári deliberately not saying the name. A 10-year-old hears "good, you're the villain." *Fix:* Kári (V): **"They've got a name for you now. I won't use it."** (10 words). It makes the supercut talking point visible instead of hidden.

**24. Moderate: Hrafn's two late scenes are exposition (89, 92).** "Call the retrievers off. A vault didn't hold it last time." explains plot. The door scene is a four-line rule recap. *Fix:* 89 becomes wordless. Hrafn looks at the anchor view and lowers a hand; the retriever icons on the map fade. 92 keeps "Every bond took weight off the top. We were nearly there." and the crown line from issue 5, then Sól's "You don't have to go up." Hrafn says two lines, not four.

**25. Unearned: familiar-Ari's "I was like you once." (99).** "Your device logged the conversation" is a footnote posing as a rule. *Fix:* keep the line, drop the explanation; "Is familiar-Ari really Ari?" is the point.

---

## 4. Twist fairness and replay

**26. Moderate: the catch is over-seeded, and the core twist is now under-protected.** By Ci11, a player has seen a literal catch in slow motion (Ky10), heard an old Warden confess "I was close enough to catch it. I didn't." (6.7), and seen Ari stay "for this one". The catch is fair to the point of being called on Discord. The cost is that Ky10's 4.0 seconds of every Ward screen going black, in total silence, makes the four-second rehearsal the *loudest* moment in Kyoto, when A's whole design keeps it "in shot, never the focus". "Node off = darkness + tear" becomes derivable at 70%, which threatens the real twist, core = brake.
*Fix:* black out only the device UI and keep the festival audio running, so the blackout reads as "the surge fried the screens". Keep the slow-motion catch, but frame it *away* from the torn street. Take open question 7's softer aristocrat line: "They didn't let go. Neither did I." It is a better line anyway, because the aristocrat is still holding on to the rival.

**27. Replay value: strong.** A second playthrough reveals:
- the minute-4 glyph;
- "Only if you let go";
- Ari's "Don't worry about that one.";
- Ari's one-beat look at the KITH poster (H10);
- the "returned" unit in Prague;
- the scraped blank slot;
- "Go on." at the OPEN wait;
- Kári's "backup" line, now literally the plan.

The post-game's changed cities give a second reading without a replay, which matters more on Roblox than true replays. One fault: H10's look implies Ari knows Kith was framed, which means Ari knows the Ward opened the vents. That contradicts "Ari knew the slot and the price, not the vents" (B26 note). *Fix:* Ari looks at the poster's *date*, not the name. Or cut the look.

---

## 5. Player perception

**What will carry the name "Familiar":**
- The notebook cover, FAMILIAR (100). "The title was the twist" videos will say the name in every sentence.
- Dex screenshots: "my Unraveller's dex says 'Said Trust me. Everyone did.'" These are personal and spoiler-light, which suits TikTok.
- "Why does only Kári's bind work on you?" (99). The line *your Familiar is a gift from the person who copied you* is the best sentence any route has produced for the title.

**Theories it seeds:** "Who is U.?" (main B only); "the three blanks"; "Hrafn won" (HOLDER LOAD falling); "Was Ari right?"; "Ari is the real villain". All of these are good. They are arguments with evidence on both sides.

**What could backfire:**

**28. Major: "This is just The Dark Knight."** The hero takes the public blame for the greater good, an ally dies, and a broadcast names the hero falsely-but-truly. That comparison *will* be the top comment. Second will be "Itachi" (Ari) and "Gendo" (Hrafn). A, by contrast, owns a hook no big franchise has: you die believing you won, and your rival plays you. *Mitigation:* lean on what Dark Knight lacks, which is the bind motion and the copy that only your rival can catch. The plan's trailer-safe talking points should be the motion and the title, never "you become the villain".

**29. Moderate: "The game punished me for winning" reviews.** Younger players who don't follow the clues may feel the game called them a villain for doing what it told them to. This shows up as 1-star "game hates me" reviews and Discord complaints that "the ending is depressing". *Mitigation:* the shops-serve-you rule and Viti's open door are right. Add one visible, warm reward in Act I: familiar-Ari as a battle-capable follower, or the Customer title in Act I rather than Act II.

**30. Moderate: the villain wall still says "KITH DID THIS" under your face (73, 7.3 table).** A face-only decal swap leaves the header untouched. Kids will read "you are Kith". *Fix:* swap the header decal too ("UNRAVELLER"). That is one more texture per wall.

**31. Minor: "Unraveller" spelling.** The audience is mostly American and will write "Unraveler". Search, hashtags and wiki pages will split. Pick one spelling knowingly; the single-L spelling is safer for search.

**32. Minor: familiar-Ari as a "ghost pet".** A smiling copy of a dead person reciting slogans will be called creepy. Keep owner-only; give it warm idles (it waves at Viti).

---

## 6. Production cost vs value: what to cut

| # | Cut or change | Saves | Value lost |
|---|---|---|---|
| 33 | **Ship B-lite**, not main B (Major) | Ugla, the `kith-office` set, the lit-tower states, "U." props, 4.5b, and the dual-network logic of issue 4 | "Who is U.?", one of r's two company reversals. The homophone problem (19) is also worse in main B, where "Kith" is said more. |
| 34 | SQ-B3's six restaged Prague replays | Six re-shot scenes | Little: replace with text entries Sól finishes as you visit. |
| 35 | Server-wide bind counter for HOLDER LOAD (open question 9) | Cross-player state, QA, a solo-progression issue (see 7) | Nothing: Knots only. |
| 36 | Retriever patrols in every city (71-89) | Per-player NPC spawns across six cities | Little: keep only the two scripted retriever fights (71, 78). |
| 37 | The frozen lagoon | One part swap | None (issue 7). |
| 38 | The fourth "Ward falls back" shot onward | Small | None. |

**Keep despite the cost:** B15's missing stitch; the B17-B25 dark catch; the 94 STITCH; the 99 release on the hill; and the client-side world-state table. That table is the plan's best engineering decision: one map, keyed off the existing quest step, no new world flag.

**Voice math is sound.** About 47 new boxes, net about +30 over A, and every voiced line is 15 words or fewer (the longest is 13, Sól in 74). Moving Kestrel, the clerk, Ugla, the four, the Wardens and the retrievers to text is correct.

---

## 7. Rule breaks (all found)

No hard rule is broken outright in the plan's own text: they/them holds throughout, there are no ages, the voiced cast is five, legendaries appear only after the ceremony, and nothing is pay-to-win. The following are breaks or near-breaks:

1. **Solo progression (near-break).** HOLDER LOAD "every 50 binds by any Keeper in your server drops it 1". Progression-visible state then depends on who shares your server. Cut it (issue 35).
2. **Familiars uneasy (near-break), scene 82.** Nessie "looks at the UNRAVELLER poster, sinks again", which reads as a familiar retreating from you. *Fix:* Nessie looks at the poster, then at you, blows a bubble, and stays.
3. **Familiars shown dissolving (rating risk), B26.** Goku "fades too". See issue 9.
4. **Fixed city clue changed.** The Reykjavík lagoon's cause is reversed (issue 7).
5. **Voice budget leak.** Familiar-Unraveller and familiar-Ari speak in reused Hrafn and Ari broadcast audio. That is inside the five-voice rule, but it should be listed as a usage so casting contracts cover reuse.
6. **Pillars bent knowingly, not rule breaks.** Your hero learns the truth (D4), survives (D3), the post-game is not played as Kári (D5), and Kári accepts the throne (D7). All are labelled; r must sign off on each.

---

## 8. The 5 strongest and 5 weakest

**Keep (strongest):**
1. **B15 and 94, the motion.** Flick, draw, no stitch at OPEN; the stitch completed at the finale. "The game told you you were wrong with your own hands." Ship it as designed.
2. **B17-B25, the dark catch.** One lit screen, the bind played by someone else, "Not this time." (with issue 3's let-go shot).
3. **96, Kári's broadcast.** "The core is held. Nobody needs to climb anymore." Kári ignores the teleprompter: the first words Kári ever chooses. That is the best Kári line in any route.
4. **99, the release on the hill.** "Nothing answers." for you; it answers Kári; Kári presses RELEASE; your device catches it. It pays off R4b and the title in one wordless shot.
5. **73, home.** Doors close, your starter walks calm half a step ahead, and Viti says "Light's on. Come in." The rating-safe way to show being hated, and the warmest beat in the post-game.

**Fix (weakest), with replacements:**
1. **74, Sól's imported line.** Replace with Sól (V): **"The Knots pooled the pressure. Tie them, and the holder can carry it."** (issue 1)
2. **Ci11, Ari reads your screen.** Replace with Ari's slot lighting on the holder's kit: `cap: "The slot on Ari's kit lights up."`, with Ari looking from the slot to you. Keep the mouthed "Where did you get that?" (issue 2)
3. **69, the key message as text.** Voice it, Ari (V): **"I had the lock. Never the key."** / **"If I told you, you'd stop."** / **"So I'll be one step behind you."** The photo note becomes text. (issue 16)
4. **81, "They've got a name for you now. Good."** Replace with Kári (V): **"They've got a name for you now. I won't use it."** (issue 23)
5. **92, Hrafn's four-line door recap.** Replace with Hrafn (V): **"Every bond took weight off the top. We were nearly there."** then Hrafn (V): **"They'd never let me crown you. They'll let you take it."** Cut "Turn it again..." and "Beat them, and it's yours." (the crown line implies it). Sól's "You don't have to go up." stays. (issues 5, 24)

**Also fix before VS1 (City 1 only):** decide "kit" vs "unit" before CT9 records (19), and decide main vs lite before T2's line and R4a's poster face are final. Every other City 1 seed (the needle, the glyph decal, the ticker, the sticker) is safe under A or B.

---

## Summary of severities

Critical: 1, 2, 3. Major: 4, 5, 6, 15, 16, 21, 28, 33. The rest are moderate or minor. Every critical has a one-line or one-shot fix; none needs a new system, voiced role, or engine or data change.
