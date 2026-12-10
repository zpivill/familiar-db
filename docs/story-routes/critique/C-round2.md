# Route C ("Release") v2: critique, round 2

Reviewer: a fresh story editor, hostile but fair. Beat numbers are C v2's own (79-98). `A#n` is a route A v2 beat that C keeps. `S#n` is a seed from C's seed table. `C#n` / `T#n` are round-1 findings. **Severity:** critical means it breaks a pillar, the twist, or the route's own core logic. Major means a sharp 14-year-old on Discord tears it apart, or it costs real build time. Minor means polish. `[hole #n]` means the problem stems from one of r's plot-hole picks, which r has not re-read. If that pick changes, the problem moves with it.

**Verdict up front.** v2 is a real revision, not a coat of paint. The order (C1), the shelters (C9), the key's location (C10) and the Akainu double-booking (C4) are fixed properly. The cinematic-vs-map clash (C6) is mostly fixed. But the most important round-1 fix, **don't demote canon's ending (C8), was moved, not made.** The epilogue's thesis, the Pattern page and Kith HQ all still play **before** A's post-game ending, so A's lighthouse shot is watched by someone holding a page that says "9/10". The fixes also created four new holes: person-copies are unbindable for two opposite reasons, Greenwich's townsfolk "wake up" (a quiet resurrection), the tail code is "cut", "locked" and "reinstalled" at once, and Ásdís wears the coat that the rule says keys the core. Finally, the epilogue asks the player to hold about 11 new rules on top of A's. It needs about five. **Not ready to show r yet. It needs one structural move (E1) and about a dozen single-line fixes, then it is.**

---

## 1. Did v2 fix round 1?

| R1 | Fixed? | Notes |
|---|---|---|
| C1 order | **Yes** | "Stop the core. Tie every knot. Unpick." works, and "And they did step one" is the route's best new line. It opened a moral hole about who knew the cost: see N4. |
| C2 unpick = deletion | **Mostly** | "Moved, not deleted" and "Switching off is a pull with every knot loose" save N3. The post-release state now needs a rule nobody states: see N9. |
| C3 who wrote the key | Yes | The dissent line is good. N4 asks whether Lóa knew what the switch costs. |
| C4 tails / Akainu / Sukuna-Aizen | **Yes** for Akainu and Sukuna-Aizen. **No** for the tail | The tail now has one meaning, but its **state** contradicts itself: see N3. |
| C5 Pattern oversold | **Yes** | 9 Knots plus "Spun here" is honest. The rewritten one-liner matches it. |
| C6 cinematic vs map | **Mostly** | The rims, the one-inch lift and Greenwich are consistent. It brings a new feel problem: the payoff is nearly invisible in the live world (F2). |
| C7 second-battery question | **Papered** | The rule exists, but the staging breaks it (Ásdís is wearing the coat), and the rule isn't needed at all: see N6. |
| C8 demotes canon | **Not fixed. Relocated** | The ping moved to the next login, but Kith HQ, the thesis and the Pattern page still come before A's ending: see E1. |
| C9 shelters | Yes | Clean. |
| C10 key location | Yes | It brings new questions about the key being reusable (N12, minor). |
| C11 patch note | Partly | The loud note is gone. The cut/locked/reinstall state is not consistent: see N3. |
| C12 Wren read one page | **Papered** | Wren now read everything, so Wren's node attacks and silence contradict the notebook: see N5. |
| C13 evacuation | **Yes, but a new hole** | Now Wren spends patch day afternoon in a vault while their family dies: see N5. |
| C14 nits | Yes | Done, except the loom now contradicts the summit: see N7. |
| C15 Kári's voice | Reasonable | Four voiced lines is a sane lean. It brings a new problem with familiar-you's speech rule: see N10. |
| C17 VS1 seeds | **Yes, with one leak** | The 19:07 wall clock is marked VS1-safe, but it depends on a canon change: see N11. |
| T1 / T2 | Yes | The "Locked: L" folder is a good fix. |
| Familiar-you's doubt line | Cut, as asked | Sól now tells it "You were wrong" to its face: see N10. |

---

## 2. Problems

### E1. Critical. The epilogue still lands before A's ending, so canon's ending is still the "bad ending" (beats 79-84, A#75, A#77, A#78, 85)
- The route says "the epilogue unlocks on the next login" and "nothing names a fix before the ceremony". Both are true of the main game. Neither is true of A's post-game.
- What the player actually does: after the **third** Knot, Sól opens Kith HQ (A#75). Kith HQ (79-82) then delivers all of these **before A's ending**:
  - the Pattern page;
  - "Stop the core. Tie every knot. Unpick.";
  - "You were wrong. And now we can do it.";
  - the loom being strung.
- After that, every Knot beat (83) is framed as a step toward going home. Wren's notebook (84) adds "one thread that stays". When the player reaches A#78 and sees Viti's light and hears "We stopped them.", the Pattern page in their pocket reads **9/10. One Knot left**. The "no card" fix is cosmetic. Players will skip A's lighthouse as an interlude, because they already know it is one.
- It is also a structural mess: Knot beats have two presentation modes ("shown only for Knots bound after Kith HQ"; the others get "a text line from Sól"), and two entry paths into the epilogue (85: "A player who never opened Kith HQ gets Sól's text"). That doubles the QA work.
- **Fix (one move; it also cuts cost):** Lóa's inner door is the lock round 1 proposed (T2): **it opens only when every Knot is tied.** That can only happen at or after A#78. So:
  - Inside A's post-game, C keeps only the **wordless** hooks:
    - S9: the tail and the gold fleck on familiar-you.
    - Sól's question at A#75: "Every stitch can be unpicked. Who writes that in a manual?" Drop "Kith's door is open now".
    - Hrafn's "That's Lóa's. Whatever's in it, don't." at A#77.
    - The Kith HQ outer door hangs open because the power is dead. The inner plover door shows "Locked: every knot." The player has seen a locked "L" door before, so this reads as a callback, not an answer.
  - On the **next login** after A's ending, the inner door opens. The Pattern page opens for the first time with **eight Knots lit at once**, plus your name. That's the third reading landing in one hit: "you already did step two without knowing." It is much stronger than lighting the slots one by one.
  - Cut beat 83's per-Knot beats. Keep only the harbour-master's chart, moved to one text exchange at the "Later." setup. Move Wren's notebook (84) to after Kith HQ, as a short scene before Greenwich.
  - Result: A's ending plays clean, the epilogue really starts on the next login, there is one entry path, and about 6 scenes are cut.

### N1. Critical. Person-copies are unbindable for two opposite reasons, and Lóa is offered a bind anyway (A#56, 88, 91, 96)
- **A#56** (kept): the aristocrat's Revenant can't be bound because "Your Threads can't hold that much data yet". That means **too much** data, capped. In the post-game the cap is dead, so by A's own logic it should now be bindable.
- **88**: the townsfolk can't be bound because there is "too little data about ordinary people". That means **too little**.
- **96**: the Revenant still can't be bound, "person-copy, A rule 6". But A rule 6 is about where people are taken, not about binding.
- **91**: Kári *offers to bind Lóa*, as a pick. So Lóa is bindable?
- **A#72**: you bind familiar-you, a person-copy.
- A 14-year-old's post: "I can bind myself but not Lóa, not the Revenant, not the townsfolk, and the game gives three different reasons." `[hole #6]`: this comes from the person-copy rules built on the #6 fix.
- **Fix: one rule that replaces all three: "Only someone who held a bond with a person can bind their copy."**
  - Kári binds you: rivals, neighbours, and Kári holds your device.
  - Nobody alive held the townsfolk's bonds, so Threads slide off.
  - The aristocrat *could* bind their rival's Revenant, and in 96 chooses to take its arm instead. That's a better beat.
  - Wren could bind Lóa, and Lóa declines. Make 91 Wren's offer, not Kári's.
  - It reuses A's own "They didn't let go" seed, so it's derivable, not late. Say it once, in A#56: the aristocrat says "Only someone who knew them could hold them." This needs a matching fix in route A, which has the same A#56 vs A#72 problem.

### N2. Major. Greenwich's townsfolk "wake up" and then live there: a quiet resurrection, and a tone risk (90, 95, Ch 15)
- At 19:08 "the silhouettes look up, as if waking". Ch 15: "The townsfolk live there quietly, as gold-edged guests who stay." "Wren lives in the house with the blue door."
- So copies of the dead now live in the town, Wren's family is implied among them, and they are faceless gold figures. The self-critique promises "the hero never comes back" while an entire town of the dead does. For a 10-year-old, faceless dead people who wake up is the creepiest image in the game. It is not Mild.
- It also breaks the route's own mechanism. The unpick sends guest data *away*. Greenwich is "spun here" (rule 5), so the release has nothing to send it to. Why is the one place fully *restored* the one place the release can't act on?
- **Fix (two lines, and it pays off A):**
  - The restoration is not the unpick. Binding Pucci starts time again, and A's own seed ("Everything that fell in is still falling", A#31) pays off: **the city stops falling and lands.** Lóa, at 90: "It was never gone. It was still falling." One rule, already seeded.
  - The silhouettes don't wake. At 19:08 they **sit down**, like people at the end of a long day, and stay as a quiet gold memorial. Who repopulates the hub? **The survivors Lóa got up the ridge road** ("most of the town"), coming home. They are real people, not copies. Wren's blue door stays Wren alone on the step.

### N3. Major. The tail is cut, locked and reinstalled, all at once (S4, system 6, 80, S9)
- S4's second reading says "the Ward quietly **cut** Kith's return code out of every device".
- System 6 and S9 say post-game tails return "because the network **lock** died".
- 80 says Lóa's terminal "**reinstalls** the return function".
- If the code was cut, the tail can't return at A#72. If it was only locked, there is nothing to reinstall. Players *will* compare clips, which is the seed's whole point, so the state has to be exact.
- **Fix:** it's a **lock**, everywhere. The Cape Town update locks the return code through the network, and the tail goes. The core dies, the lock dies, and the tail returns. Lóa's terminal doesn't reinstall anything: it **unhides the Pattern page**, which was Lóa's own UI. Change S4's second reading and 80. That's 2 lines.

### N4. Major. Who knew the key kills? Either Lóa armed Wren without the cost, or Lóa wrote a switch without knowing what it does (Ch 0, 81, 84) `[hole #3]`
- Ch 0: the board "adds its cost page in the vault". 84: Wren says the cost "wasn't in here. It was on the switch."
- But at 81, Sól reads "Step one costs whoever holds the bond" from **the notebook page pinned to Lóa's loom**. So Lóa knew. Lóa then told Wren to copy the switch and take a notebook with the cost left out. That makes the route's saint as guilty as Hrafn, and the route never notices.
- **Fix:** one line in Ch 0. **Lóa wrote the off switch for a core with no holder. The board keyed the core to the Champion afterwards, and that made the switch lethal.** The cost page is the board's, written after Lóa's switch.
  - At 81, Sól doesn't read the cost from Lóa's page. Sól already knows it from A#75's decrypted 40%. The line becomes "And we know what step one costs."
  - This is also the strongest new material for Hrafn: at 86 Hrafn can say the true, crushing line the route is missing: **"Lóa's plan ate your friend too. Once."** Wren: "Once." That's the real argument (one life, one time, against one life every few months), and it's made in true lines on both sides. Right now the moral contest is lopsided because nobody says it.

### N5. Major. Wren now knows the whole plan, and that breaks Wren in three places (Ch 0 15:14, A#38, A#46-47, 84)
- **The vault errand.** At 15:14 on patch day, Lóa tells Wren that the board picked Wren's city, and Wren's next move is to go to the vault, copy a switch and fetch a notebook, instead of running for their family. Then "Wren can't reach their own city in time". That reads as Wren choosing a USB stick over their family. Lóa asking for it is worse.
- **It contradicts A's kept line.** C's Ch 0 says Wren saw "no node" months earlier "and didn't know what it meant". But A#38, kept as written, has Wren say: "I saw my city marked 'no node'. So I ran." C changes how Wren got the key (patch day, at Lóa's request, instead of on the way out in A). That's a deviation from A v2 that isn't in the D table.
- **The method contradicts the notebook.** Wren read all of a plan whose first rule is "Never cut", then spent the game herding villain legendaries into nodes to tear cities open. And Wren never once mentions steps two and three to you, across Akihabara, the well plan and the duo. "Wren was mid-sentence when the freeze took them" doesn't cover two whole chapters of silence.
- **Fixes:**
  1. Keep A's Wren timeline exactly: Wren copied the key on the way out, months before. Lóa's notebook was **left on Wren's desk** with a note, "in case I don't come back". Wren found it after patch day. The 15:14 call becomes Lóa calling Wren to get their family out. Wren got there too late. Cut "copy the off switch from the vault".
  2. In 84, Wren owns both failures in true lines: "Step one was the only step I could take. So I took it." and "Lóa said never cut. I cut anyway." Wren's flaw, "acts on the half that can be done now", is then shown, not asserted. Keep "I gave the switch to a kid. I didn't know."

### N6. Major. Ásdís is wearing the coat that, by Hrafn's rule, keys the core (86, 92-93, D8) `[hole #2]`
- Hrafn: "It keys when the coat's on. Not before." At 86 and 92, Ásdís stands "in the Champion's coat". A clip of 86 refutes the rule in the same shot.
- Also, the rule isn't needed. A rule 4 already says only beating a **Champion** moves the bond. If Ásdís isn't crowned yet, she isn't Champion, so beating her moves nothing. A player can derive that with zero new rules. The "dead metal" paragraph is a new late rule bolted on to answer a question the existing rules already answer.
- **Fix:** Ásdís carries the coat folded over an arm in 86 and 92. At 93 she hangs it on the chain, unworn. Cut "It keys when the coat's on" and the "rule, said once and plain" paragraph. Keep "The crowning is when the core's hung." That's one fewer rule. **Also:** "her Circle team" (lines 110, 359) breaks the they/them rule. Use "their".

### N7. Major. "The loom can pull from anywhere", so why stand at the summit? And the best Sól scene is on a video call (82, 92-94)
- 82 says the loom pulls from anywhere. But 55 says the unpick snags on a live core at the convergence, and the rebuilt core is dead until it's crowned. So Kári could unpick from Akihabara tonight, before the crowning, and skip the whole ceremony. The second ceremony exists for the staging only.
- And Sól, the route's emotional winner, gives "Go home, Hrafn. Stay together." **through Kári's phone screen**. That's the most important Sól line in the route, flattened into a picture-in-picture.
- **Fix:** one Sól line at 82: **"The loom pulls. Someone has to start it where the lines meet."** That's A's own phrase from hole #1's tweak, and it pays off the map again. The loom at Kith HQ is set to run on a timer. Sól is **in the hall** in person, with no cart and no tunnel. Kári must stand on your spot, which is the mirror the route wants, and the Ward holds the hall, so the fight is necessary.

### N8. Major. Hrafn is fought twice in one post-game, and the second time is the weaker reason (A#77, 93)
- A#77, kept: Kári battles Hrafn on the summit. 93: Kári battles Hrafn again, with a new team, at the summit. That's the same opponent, the same place, the same argument ("the world needs a holder"), twice.
- **Fix:** in route C, A#77 stays as talk and pick only: Hrafn's offer, Kári's refusal, the manual seen. The one Hrafn battle is 93, with the higher stakes. It's one battle fewer, and Hrafn's epilogue team (which is good) debuts once. Label it as a small change to A's post-game, which C currently claims to "keep whole". It already isn't whole: C also renames A's summit Knot and changes "stops" to "slows" at A#78. List those three in a "changes to A's post-game" line.

### N9. Major. After the release, what stops Hems from building pressure? This is a rule needed at the very end and never stated (D5, 95, Ch 15)
- Canon: anything unanchored builds pressure toward the merge. After the release, strays "still come through" Hems, and updates add new characters "through Hems as visitors". Why don't they start the merge again? Hrafn's "One loose legendary and it starts again" is about exactly this. The route answers him with "None are", which holds today but not next update.
- **Fix:** say it once, at Greenwich, before the release, in Lóa's voice: **"A guest who can leave doesn't pull."** Pressure was always a world pulling its copy home. Once a hem is open, the copy goes home instead of the world coming here. This one line also explains *why* Lóa designed for guests, what a Hem is, and why the post-game catching loop is safe. Put it in rule 4's neighbourhood, not in Ch 15's live-ops note.

### N10. Major. "Familiar-you never learns it was wrong", but Sól tells it to its face, and its speech rule is broken (81, 83, 89, 94, 96-98; A#72)
- At 81, "You were wrong. And now we can do it." is **said to familiar-you**. At 96: "It never learns it was wrong." A player will say: "It was told. Is it just dumb?" The intended reading (a copy built from certainty can't be argued out of it) is fine. Shown this way, it reads as a deaf NPC.
- A#72, which C keeps, says familiar-you "speaks **only** your top tallied pick". C gives it "Same as me." (83), "You copied me again." (94), "Same again next time?" (97) and "I know." (98).
- **Fix:**
  - Sól says the thesis line **to Kári**, looking at familiar-you, who answers with its tally line, unprompted. Same effect, and it's never contradicted.
  - Either loosen A#72 to canon's own wording ("speaks a little, like the starter": a tally line plus a few fixed lines), or keep the strict rule and cut 83's and 94's extra lines. Lean: loosen it. 97 and 98 are two of the route's best lines.

### N11. Major. The "VS1-safe" 19:07 clock depends on a canon change shown as an open question (Ch 1 A#4, VS1 table, open question 9)
- 19:07 only works with a late-September sunset. Canon City 1 event 1 is **"Last day of school"**. In Iceland that's early June, with sunset near midnight. Open question 9 calls the change "start of the school year", but the decided event title says the opposite.
- That's a change to a decided City 1 event, so it needs a `[K#]`-style label, and it can't be "VS1-safe" until r answers.
- **Fix:** move the 19:07 wall clock to the C-only table, or label it "VS1-safe once r picks the season". Also: 7 minutes past 7 doesn't need sunset at all if the far glow happens after dark. The cheapest fix is "patch day: the evening after the last day of school, the glow at 19:07, before sunset", which works in June. Offer that as the zero-cost option.

### N12. Minor. Smaller nits
- **The reusable key (79, 92).** Familiar-you carries a working key. "Why not turn it on the rebuilt core?" One exchange at 86 answers it: Wren: "We could turn it again." Sól: "And lose Ásdís." It's cheap, and it makes the crowning a real deadline.
- **"The crowning is in three days" (86).** That's a real-time deadline in an open post-game, and players will take weeks. Use "when the core's hung".
- **"It holds by eating people." (86).** For a 9-15 audience, "eating" reads literally. Use "It runs on people."
- **Lóa holds the clock against Pucci (89-90).** Make sure it reads as **Greenwich's** clock only, not the merge itself. Otherwise a copy holding some gears outranks the core, which is a much bigger power claim. One word fixes it: "The one below wants to run **this town** fast."
- **The shelter cinematic (95):** "Some go." Promise in text that nothing leaves the player's box or Kári's rebind list. Players will panic about missing re-homed familiars.
- **Kurumi** is listed among "optional post-game legendaries" (system 8). Kurumi is **mythical** in characters.json. The route's own rule says don't call them all legendaries.
- **The "Later." card is labelled with a lowercase dictionary caption.** Good. But Viti, your grandparent, meeting your copy gets two words ("You look just like them."), and nothing before it acknowledges Viti's grief. Either earn it with one A-post-game beat (Viti at the lighthouse, keeping the light on, A's existing beat) or accept it as the one sting. Lean: it works. Keep it.
- **Hrafn's "Don't make me stop you."** Hrafn then never tries to stop Kári reaching Greenwich. Fine: Hrafn bets the knot can't be tied. Make that explicit in the line: "You won't tie the last one. Nobody can."

---

## 3. The feel, read as a player

**Boring.**
- The Kith HQ logs: four aphorisms in a row on desk terminals, plus a sticky note. Keep two: "Switching off is a pull with every knot loose." (rule-bearing) and "A brake is just a slower way to stay." (the best line). Cut the rest.
- Beat 83's six Knot beats are a "Warden says a nice line" loop. E1 cuts them.
- The double Hrafn battle (N8).

**Confusing.**
- The tail's state (N3).
- The person-copy rules (N1).
- Why stand at the summit (N7).
- A player who missed the S-seeds gets the whole rule bend in one dungeon. E1 lets the eight-lit Pattern page carry it visually instead.

**Preachy.**
- Beat 81 still stacks three rule lines and a thesis line, then Hrafn's case is seven true lines, then the ceremony is another Sól/Hrafn exchange. That's three debate scenes in one chapter. With N4's "Lóa's plan ate your friend too", 86 becomes a real argument, and you can cut "Holding isn't safe" or "Lóa's plan needs every knot tied" (they say the same thing as "If one knot is loose").

**Too dark.**
- The faceless waking townsfolk (N2).
- "Eating people" (N12).
- Otherwise the route is gentler than A, and that's fine for an epilogue.

**Emotionally flat.**
- Sól's big answer on a video call (N7).
- The cinematic's payoff in the live world is a gold outline and a one-inch hop (F2 below).

**F2. Major (feel). The reward for the "true" route is almost invisible.**
- The player has done ten Knots, a dungeon, a city and a double battle. The live world then gets rims, Hems and one sign. Kids judge by what changed on screen.
- Keep C6's logic, but give each city **one** permanent, cheap, real change for finishers: a single merged prop that is actually gone or swapped.
  - Krusty Krab: already planned.
  - Reykjavík: one Water 7 canal drained to the old harbour stones the harbour-master talked about. That pays off their line.
  - Hawaii: Fire Mountain's peak glows calm.
- Each one is a per-player prop swap with the same tech as the Hems. Six props. "Go look what changed in your town" becomes its own Discord thread.

**The 3 moments players will remember.**
1. **"Welcome to Kith! Every guest gets home." … "Ow."** Lóa in the clock. The most clipped and quoted scene in the route.
2. **Opening the Pattern page and finding your own name already lit.** With E1, eight Knots light at once with it, which makes it the route's real twist moment. Without E1 it trickles in and is half wasted.
3. **"GONE HOME. BACK SOON."** on the Krusty Krab, the meme. A close fourth: Sól handing Hrafn's own line back, "Go home, Hrafn. Stay together." It gets bigger if it's in person (N7).

**Is the ending satisfying?**
- Mostly yes, emotionally. "Stay with me." to a copy who has to stay anyway is a nice turn: Kári makes an obligation into a welcome.
- Structurally it still has **four codas**: the release cinematic, then "the ones spun here", then the pier, then the card. Merge 96 into 95: the three "source is here" entries become the cinematic's last 10 seconds, ending on the one steady thread with your name. That leaves three endings: the cinematic, the pier, the card. Two would be better, but three is acceptable.

---

## 4. Complexity budget

These are the rules a player must hold for the **epilogue** to make sense, on top of A's ending (A itself is about 8: copies, anchoring, pressure/merge, vents, nodes, the core and the Champion drain, the key consumes the holder, and the skim/cap).

| # | C's new rule | Keep? |
|---|---|---|
| 1 | Unpick moves, never deletes | **Keep** |
| 2 | A loose Knot catches when you pull, so every Knot must be tied | **Keep** |
| 3 | The order: stop the core, tie every knot, unpick (your death was step one) | **Keep** (the thesis) |
| 4 | Spun-here things have nowhere to go; familiar-you stays | **Keep** |
| 5 | A guest who can leave doesn't pull (Hems) | **Add** (N9); it replaces "Hems" and "the long tide" as separate ideas |
| 6 | Tails mean the return code; the Ward locked it | Visual only. Players never need it to follow the ending. Don't explain it in dialogue. |
| 7 | The key went with the bond into familiar-you | **Cut** with E1: the inner door opens on "every knot", not a key scan. Keep the gold fleck as a wordless visual. |
| 8 | The rebuilt core keys only on crowning | **Cut** (N6): A rule 4 already covers it |
| 9 | The loom pulls from anywhere / start where the lines meet | Fold into one Sól line (N7) |
| 10 | Person-copies bind only by someone who held a bond | Replaces 3 contradictory reasons (N1). Belongs to A. |
| 11 | The long tide: worlds leave slowly | Keep as the card's caption only, not a rule |
| 12 | Lóa holds the clock against Pucci | Local flavour. Keep it town-only (N12). |

As written: **about 11 new rules, about 19 in total.** That's well over the budget. After the cuts: **5 new rules** (1-5), with 6, 7, 11 and 12 carried by visuals. **About 13 in total.** That's still over 8, but A carries most of them and the player learns A's across 60 hours. The epilogue's own load drops to five, which is fine for a 3-4 hour chapter.

---

## 5. Feasibility (tiny team, VS1)

- **It's a second post-game.** It adds about +30-35% to A's post-game: two new places (Kith HQ, Greenwich), a ridge route, about 8 cutscenes and 55-70 voice boxes. E1 cuts about 6 scene beats (83's Knot beats and the two-path entry). N8 cuts one battle. N7 cuts the video-call compositing. A realistic total after the cuts: **about 6 cutscenes, about 45-55 boxes.**
- **The freeze trap.** The story freezes at release. If C-only seeds ship (City 1's footer, City 3's tail lock) and the epilogue content slips past launch, those seeds dangle. A dangling seed is permitted only if the epilogue is *written and frozen* before release and ships later as content. Say that rule out loud in the build notes, so r can decide "write now, build later".
- **QA branches.** Today: HQ opened or not before A's ending, Knots bound before or after HQ, and a tally with four buckets. With E1, the entry is one path.
- **Shared servers.** Fine as designed (per-player layers, an instanced Greenwich, a guest mode). One note: Greenwich guest mode lets a non-finisher walk a restored town. That's the epilogue's spoiler in itself. Make sure guests see the town **frozen at 19:07** (the pre-epilogue state), not restored.
- **VS1 impact.** It's right that nothing C-only should ship. The VS1-safe list is good, **minus the 19:07 clock** until the season is picked (N11). The tail on City 1 binds is the only VS1 change with any risk, and it's one VFX end frame.

---

## 6. Protect (5)

1. **"Stop the core. Tie every knot. Unpick." / "And they did step one."** The fix of round 1's worst bug turned into the route's thesis. Your death as step one is the best answer any route gives to "was the ending pointless?"
2. **Lóa in the clock tower** ("Welcome to Kith! Every guest gets home." / "Ow." / "Oh. You're spun here too."). The best new character and image in the set. Keep Lóa text-only everywhere except here.
3. **The "Spun here" slot lit with your name, and the odd-coloured thread in the City 1 sketch.** A seed with a 60-hour fuse. With E1, it is the epilogue's single most powerful screen.
4. **The tail that the update takes away** (with N3's lock fix). A player-discovered clip comparison, which is the best kind of Discord proof. It costs one VFX frame.
5. **Sól handing Hrafn's own line back** ("Go home, Hrafn. Stay together."), and Hrafn leaving the pin with no forgiveness. The right mirror of A#51. Put it in the room (N7).

Also keep: "GONE HOME. BACK SOON.", "Source: local", the three readings of *Familiar* and "Kith = home ground" (strong title talking points that tie the game name to every ending discussion), and the bird names.

---

## 7. Verdict

**Not ready for r as is. Close.** v2 fixed the logic that round 1 called critical, and the route now has the most coherent "why the hero's death mattered" of any option. But it still lets the epilogue leak into A's post-game (E1), and that undercuts the one thing route C must never do: make r's canon ending a waiting room. Before showing r:

1. **E1.** Lóa's inner door opens only on every Knot tied, so the epilogue truly starts after A's ending. Cut 83.
2. **N1.** One person-copy binding rule (shared with route A).
3. **N2.** Greenwich lands instead of resurrecting. The survivors return; the silhouettes stay a memorial.
4. **N4.** Lóa wrote the switch before it was keyed to a person. Add Hrafn's "Lóa's plan ate your friend too. Once."
5. **N5.** Wren's patch day and kept A#38 line made consistent. Wren owns "Lóa said never cut. I cut anyway."
6. **N6 and N7.** The coat off Ásdís's shoulders and the crowning rule cut. Sól in the hall. One "start it where the lines meet" line.
7. **N3, N9, N10, N11.** One line each.

All of that is about 20 changed lines plus one structural move, and the result is **cheaper** than v2. Then offer it to r exactly as the route frames itself: A, then an optional epilogue, decided any time before release, with the C-only seeds held until then.
