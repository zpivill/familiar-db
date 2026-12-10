# Route C ("Release") critique, round 1 (hostile but fair)

Reviewer brief: find what breaks. Beat numbers are route C's own (72-103), with `A#n` for route A beats that C keeps and `S#n` for C's seed table. Severity: **critical** = breaks a rule of the world, a canon pillar, the twist, or C's own core logic. **Major** = a Discord thread will tear it apart, or it costs real build time. **Minor** = polish. `[hole #n]` = the problem stems from one of r's plot-hole picks, which r has not re-read. If that pick changes, the problem moves with it.

**Verdict in one paragraph.** Route C is the most ambitious of the alternatives and the only one that brings back r's original Oct 2026 idea (send them home). Its seed design is excellent: the manual footer, tail vs knot, the reverse draw, the clock figure, "Source: local". But its core machine doesn't hold. **Its own three-step order is contradicted by its own solution** (C1). **The unpick is deletion under a nicer name, which reopens the N3 hole the route claims to respect** (C2). **The Pattern it presents as "catch them all" is really "bind 8 legendaries"** (C5). **Its release cinematic removes landmarks that are back on the map at the next login** (C6). It also inherits route A's pre-fix bugs and makes three of them worse (prototype tails, Akainu, Sukuna and Aizen). And it quietly moves canon's ending down to "the HOLD ending", which players will call the bad ending (C8). Every one of these is fixable in a few lines. With those fixes it is worth offering r, **as a post-game epilogue option, not as a replacement for A**. Its VS1 seeds should not ship until r chooses (C17).

---

## 1. Logic and plot holes

### C1. Critical. The order "tie every knot, stop the core, unpick" is broken by the route's own solution ("The rule bend", beats 82, 84-86, 97)
- The route states HOMESPUN needs three steps **in order**: tie, stop, unpick. Sól says it aloud at beat 82: "Tie every knot. Stop the core. Unpick. In that order."
- What actually happens: the hero stops the core (ending), **then** Kári ties the knots (84-93), **then** Kári unpicks (97). That is stop, tie, unpick. The route's own explanation even admits it: "The hero did step 2 without step 1". It then does step 1 and it works anyway. So the order didn't matter, and the line "in that order" is false.
- Worse, the route says Wren was "Right that the core must go. Wrong about the order." But the order that works is **core first**, which is exactly Wren's order. A sharp player will say Wren was right all along.
- The catch-22 ("the core skims every bond, so nobody can tie a knot") already proves the written order could never work while the core existed. So why did Lóa write it that way?
- **Fix (smallest):** rewrite the order as **"Stop the core. Tie every knot. Unpick."**
  - The board shelved the plan because **step 1 costs a life and starts the merge running wild**. Nobody believed step 2 could finish before the merge did.
  - Wren read page 1 ("The core must go") and stopped. Wren was right about step 1 and never read what it costs, or that two more steps follow. Wren is still "half right", and nothing contradicts it.
  - Beat 82 becomes: Sól: "Stop the core. Tie every knot. Unpick." Kári: "You did step one." That is cleaner and crueller: the hero's death **is** step 1, on paper, in Lóa's own hand.
  - It also answers "your death was necessary" honestly. HOMESPUN, after the core was built, always cost a Champion. The board refused to pay it. The hero paid it without knowing.

### C2. Critical. The "unpick" is deletion with extra steps, and that reopens N3 ("why not just switch off the devices?") (The rule bend, D2, beat 98) `[hole #6]`
- holes.md's N3 fix exists to answer the first question a sharp player asks: "If projections caused the leak, why not just turn the devices off?" The answer was "data can be anchored, never deleted".
- Route C adds "every stitch can be unpicked: the thread goes back into the Weave". A 14-year-old's reply: "So Water 7 gets un-rendered. That's deleting it. If you could un-render things, why didn't Kith un-render the projections in the trend era?"
- The route half-answers this with rule 4 ("a knot that isn't tied off catches when you pull"), but it never connects rule 4 to the trend era. Chapter 0 gives the board's reason as **time** ("Lóa needed a year"), not knots. The same chapter also never says whether Knots, or legendary projections, even existed before patch day. Canon calls Knots "Frays", and Frays are vents opened **on** patch day. So Lóa's pre-patch-day plan is to tie knots that don't exist yet.
- **Fix (two lines in Chapter 0 and one in Lóa's memos):**
  - In the trend era, the legendaries were already projected and already the biggest leaks. Patch day turned their pull into the Knots. So "knots" existed before Knots had a name.
  - Lóa's memo, recorder line: **"Switching off is a pull with every knot loose."** That makes N3's answer "you can't pull yet", which survives route C, instead of "you can't ever", which C breaks.
  - Keep "anchored, never deleted" as the rule's first half. Have Lóa say outright that unpicking is **moving**: **"Nothing's deleted. It's put back where it was spun."** This sits better if the release visibly moves things *somewhere*, into the Frays/Hems, which the cinematic already does (98: the canals "slide into the coast-road Fray"). Keep that image and cut the "goes back into the story" abstraction in the rule section. "The Weave" is a new metaphysical place introduced in the last act, and research says late new rules read as a patch (twists §5 rule of thumb).

### C3. Major. Lóa wrote the off switch for a core Lóa opposed and that didn't exist yet (Chapter 0, beat A#47 reading, D1) `[hole #3]`
- Chapter 0: Lóa writes HOMESPUN "before any copy goes solid", **before** the board builds the core. Then the board overrules Lóa, builds the core, and "kept one piece of Lóa's code: the core off switch". Chapter 7 says the key "is Lóa's code (Lóa wrote the off switch as HOMESPUN's step 2)".
- Canon #3 says **the founders** built the key. C gives it to Lóa, who was outvoted by those founders. And with C1's fix, the off switch is HOMESPUN step 1, written for a core that didn't exist when HOMESPUN was written.
- **Fix:** Lóa wrote the off switch **after** being overruled, as a dissent. "If you build it, build a way out." The board kept it as their emergency stop (canon #3 and the holes.md tweak both survive). One line in a memo: **"Fine. Build your brake. I'm writing the release."** Tag this `[hole #3]`: if r changes #3, this moves with it.

### C4. Critical. Prototype tails make the cap leak again, and Akainu, Sukuna and Aizen are double-booked again (Global 6, Ch 4 A#20 addition, beats 76, 84, 85) `[hole #8]`
- A-round1 P2 and P12 fixed route A: prototypes **can't** hold big data either, the Unbound **herd** villain legendaries instead of binding them, and Kári binds Akainu, Sukuna and Aizen wild in the post-game.
- Route C was written against pre-fix A, and it adds to the problem:
  - **Ch 4 addition:** "the Unbound lieutenant's Akainu is bound with a prototype; when it's recalled, its tail flicks." That makes Akainu (mythical) bound mid-game, and then Kári binds it again at beat 84 "from the Ward vault". It's bound twice, and the vault is never set up.
  - **Beat 85:** "Sukuna and Aizen were Wren's, and broke loose when the Kyoto node died." Bound means anchored, so a bound copy can't "break loose" because a node died. The Pattern table even lists "Sukuna *or* Aizen" as one knot, while beat 85 binds both.
  - **Beat 76:** familiar-you's stitch ends in a tail "because the cap is gone". That ties **tail = uncapped**. Then every prototype bind (tail) is uncapped, and N4/N5 is back: "Hrafn has a prototype and Wren has a crate. Why didn't they bind the Knots?"
- One visual with two meanings (tail = Kith-made **and** tail = uncapped) is the same mistake as route A's static meter (A-round1 P1).
- **Fix:** take A-round1 P2 and P12 as written: delete the Ch 4 Akainu-tail addition, and make Sukuna and Aizen herded, unbound and frozen. Then give the tail **one** meaning: **the return function is present**, which has nothing to do with the cap.
  - Prototype binds have tails because prototypes carry Kith's return code. They are still capped and still can't hold legendaries.
  - Ward-device binds lose their tail **at the Cape Town update** (see C11). In the post-game the network lock is dead, so tails come back.
  - In the Pattern table, replace "Sukuna *or* Aizen" with both, and recount (C5).

### C5. Major. The Pattern isn't "catch them all": it's "bind 8 legendaries", and the type threads are decoration (Global 8, beats 81, 84, 86, 93; one-line premise)
- I checked the data (`familiar-db/data/characters.json`; 15 types). The 8 knots alone cover Ice, Blood (Doma), Fire, Earth (Akainu), Lightning, Light (Enel), Time, Tech (Adam Smasher), Dark, Fire (Sukuna), Spirit, Cosmic (Aizen), Neutral, Dark (Johan), Cosmic, Dark (Madara) and Time, Light (Pucci). That is **12 of 15 types**. The other three (Water, Wind, Beast) are City 1-3 staples every player has.
- So the "15 type threads" can never be the thing that stops anyone. The route's claims that Cosmic and Time are "rarest" and need "targeted catches" on the summit road (Global 8, beat 90) are false: Aizen, Madara, Adam Smasher and Pucci already fill them. The "10 to 15 hours" estimate has no basis.
- The premise sentence ("catch them all becomes the literal means of the release") is not true of the route as written. It's "beat the post-game bosses". The route then says "Full collection (175) gates nothing", which waters down its own headline.
- The Neutral thread "filled from the start by familiar-you" (Global 8, beat 99) breaks the slot's own rule ("any bound familiar of that type"). **Ayanokoji, one of the three starters, is Neutral.** A third of players will have had Neutral lit since minute 10, and Conan, Takemichi and Johan also fill it. The day-one question "Why is the Neutral slot already lit?" doesn't happen for them.
- **Fix (pick one, lean first):**
  1. **Lean: be honest and small.** The Pattern is **8 knots + 1 "Spun here" slot** (a 9th slot, not Neutral, always lit, labelled with your name). Drop the 15 type threads. The release is then "tie every knot", which is what the rule says anyway. Change the one-liner to "binding every Knot becomes the means of the release".
  2. **If r wants catch-them-all to matter:** each type thread needs **5 different species** of that type, any rarity. That is about 75 species, a real but non-cruel post-game target (175 is the full dex). Count it from the box, as already planned. It needs a playtest for hours.
  - Either way, familiar-you holds its own slot, so the "why is it lit" talking point survives for every starter.

### C6. Critical. The release cinematic and the live map contradict each other (beats 98, 100, 102, Chapter 15, D5)
- Beat 98 shows Water 7's canals lifting off and the Great Naruto Bridge "folds into a seam". Beat 100 is a **staged scene** on "the old Reykjavík pier under where [the bridge] stood. The Great Naruto Bridge is gone."
- Chapter 15 then says "the world stays in post-game state": the bridge and the canals are still there at the next login. A player watches the bridge leave, walks out of the cutscene, and stands on the bridge. That's the clip that gets posted with "lol".
- The "long tide" explanation is in the *text*, delivered by one Sól line, after the visuals already said the opposite. Research says the visual wins (r "isn't a novel reader"; neither are players).
- **Fix:** make the cinematic show **the start** of the tide, not the end:
  - The landmarks get the gold rim and **lift an inch**, then settle. The six gold threads run along the seam lines, the Frays hem, and the shelter doors open. **Only the seventh city is fully restored** (it's a separate place, so that's cheap and consistent).
  - Move beat 100 from the bridge to the **hometown pier** under the lighthouse (it exists in the shared map, A-round1 S3). Kári's callback to the bridge battle still works as a line.
  - The flash-forward card (102) keeps the "later" harbour. Now the card is the only place the full release appears, and it's labelled "Later." Visual and map agree.

### C7. Major. The second ceremony fight runs into canon #2 (the bond moves to whoever beats the Champion) (beats 87, 95-97, D8) `[hole #2]`
- Ásdís is introduced "in the Champion's coat" (87). At the ceremony Kári defeats Hrafn and Ásdís (96). Under canon #2, beating the Champion moves the core's bond **to the winner**. The ceremony is the exact same setup as the hero's death: beat the Champion, stand at the core, one input. The Discord question writes itself: "Why didn't Kári just become the new battery?"
- **Fix:** one rule line in Hrafn's case (88). **The new core keys to a holder only when it's crowned.** Ásdís isn't Champion until the crowning, so Kári's battle stops a crowning and beats no Champion. Hrafn: **"It keys when the coat's on. Not before."** Ásdís hanging up the coat (96) is now also the mechanical "no" that it looks like. Tag `[hole #2]`.

### C8. Major. The route quietly turns canon's ending into the "bad ending" (D4, beat 86 "HOLD" card, Player perception)
- The route says "the Hold ending stands as a complete ending". But it then puts a **HOLD** title card on it, immediately pings "22/23", and adds a second, brighter ending with a title card of its own. In every game community with two cards, the first one is called "the bad ending" within a week. r's canon ending (dark, Attack-on-Titan tone, "hold the world, not fix it") becomes the stepping stone.
- This also blunts the main-game ending for theorists. The minute-5 footer ("every stitch can be unpicked"), "RETURN: pattern incomplete" from Akihabara on, and the patch-note screenshot all tell the community **before the ceremony** that a fix exists. A player who reaches A#69 knowing "there's a true ending" feels the hero's death as a level transition. Research's "make the player believe" point (pacing §10) cuts against seeding this hard before the main ending.
- **Fix:**
  - No "HOLD" card. Keep A's final shot (the lighthouse). Let the 22/23 ping come **on the next login**, not over the lighthouse. The main ending then gets a night to land.
  - Hold back everything that names a *fix* until after the ceremony. Keep S1 (tail), S2 (footer) and S5 (the clock figure), which are ambiguous mysteries. Cut S6's "RETURN: pattern incomplete" text change and soften S4's patch note (see C11). The reverse draw stays "not available" all main game.
  - Call it what it is in all docs: **an epilogue**, not a "true ending". The save flag, the plover pin and all asset names already avoid the phrase; do the same in Player perception.

### C9. Major. Shelters stay shut after the nodes die (D7, beat 98) `[hole #9]`
- Canon #9: shelters pool re-homed familiars **next to the nodes** to power them. The nodes die at the ceremony. The route itself relies on everything node-powered failing: Wren's cells open (85), Akihabara's power and the Kith HQ Ward lock fail (80). But the shelter doors stay shut until the true ending, when **Hrafn** opens them. Hrafn is at the summit in beat 96 and at the Reykjavík shelter's control panel in the 60-second cinematic of beat 98, a teleport.
- A-round1 P14 already proposes "the shelter doors finally open outward" at the shutdown, for route A. So D7 isn't C's own idea any more.
- **Fix:** follow P14. The doors open at the shutdown, and Kári can rebind your re-homed familiars in the post-game. Route C keeps one thing for itself: after the release, re-homing at the open shelter becomes a true "they'll find their way home". Hrafn's concession becomes one wordless shot on the summit (Hrafn takes off the Ward pin and leaves it on the empty dais), not a teleport.

### C10. Major. Familiar-you "carries the key", but Kári is holding your device (beat 80) `[hole #1]`
- Beat 80: the inner door scans the party and reads the key in **familiar-you** because "you were holding the device when you were consumed, so the key's code was rebuilt into familiar-you". But A#72-73 (kept) has Kári pick **your device** up off the ceremony floor and use it. The key's data was in the device. The door could read the device. Familiar-you's role here is decoration with a hand-wave.
- Also: "rebuilt from everything that exists about you" doesn't obviously include a foreign data file in your device. That is a new rule.
- **Fix (lean):** the key **went with the bond**: the device was blank when Kári picked it up (that's why its static is pure pressure, A-round1 P1). Familiar-you was rebuilt holding it, because in your last second you were the key. That's one Sól line: **"The key didn't stay in the device. It stayed in you."** It makes familiar-you necessary, and it's a nice chill. Alternative: drop the key read and let Lóa's lock read the Kith code in your device. That's cheaper but loses the beat.

### C11. Major. The patch note "Removed legacy return function" has no motive and is contradicted by the tails (S3, S4, Global 6-7, beat 81)
- Ward devices knot flat **from the first bind** (Ch 2). So the return function was never in them. Then in Cape Town the Ward "removes" it. That's removing something that was never there, in a public patch note, from a Ward that never lies but always omits. Advertising the removal is the opposite of omitting.
- After the "removal", the reverse draw still answers, and from Kith HQ on it opens the Pattern page **on Kári's Ward device**. How does a removed function come back?
- **Fix (this also makes a better seed):**
  - Ward devices ship with Kith's code underneath (they're re-released Kith devices; canon calls it a "re-release"). From the coast road to Hawaii, **your binds end in a tiny tail too**.
  - The Cape Town update removes it **quietly**. The patch note says only "Improved anchoring efficiency" (true, and A's line). From then on, your stitches knot flat.
  - Players comparing their City 1 and City 3 bind clips will find it: "the update changed the stitch". That's a stronger Discord "proof" thread than a printed line, because players discover it themselves (perception §0.1, a real visible oddity).
  - After the core dies, the network lock is gone, so tails return (beat 76). At Kith HQ, Lóa's terminal reinstalls the Pattern page (one line in 81).

### C12. Major. Wren carried the founder's notebook all game and read one page (beats S5, 85)
- Wren is obsessed, ex-Ward, and was given the notebook by the founder who warned them. Wren then reads page 1 and "stopped there" for months. That's stupid-for-plot, and players will call it out.
- **Fix:** Wren read all of it. HOMESPUN's step 2 (tie every knot) was impossible while the core skimmed every bond (`[hole #8]` as fixed). So Wren judged the plan dead and kept only page 1. Beat 85 becomes: Wren: **"I read it all. It needed the cap gone. Now it is."** Wren's flaw stays the same (acts on the half that can be done now). With C1's order, Wren never saw the cost line because Lóa wrote it on the off-switch page that the board kept, not in the notebook. Wren is still not knowingly sending a child to die (A-round1 P4 survives).

### C13. Major. Lóa knew the bleed site and didn't evacuate it until the minute it opened (Chapter 0)
- Lóa warns Wren that "the board picked Wren's city", gives Wren the notebook "in case I don't come back", then goes in **on patch day** to get people out. A kid on Discord: "If the founder knew days before, why not evacuate it days before?"
- **Fix:** Lóa learned the site **that afternoon**. The board kept it from Lóa until the switch was set. Lóa's log (84, Adam Smasher beat) already exists. Add one earlier entry: **"15:10. They picked 7. Didn't tell me. Going."** The 18:51 "Back by 19:00" entry then reads as a race. Wren learned it from Lóa's call on the same day, which is why Wren couldn't save their own family (Wren's blue-door house, 91, lands harder).

### C14. Minor. Smaller logic nits
- **Beat 75:** Hrafn says "If you're thinking of Lóa's plan, don't" right after Sól told Kári about it (74). How does Hrafn know? Fix: Hrafn sees the manual sticking out of Sól's bag. One stage direction.
- **Beat 86:** after Madara the route says "the merge stops speeding up". But Pucci, "the merge made into a person", is still unbound and pulling at the clock. Fix: after Madara, "the merge **slows**". The Pattern ping says one knot is still pulling.
- **Beat 87:** if the region is holding and the merge has stopped speeding up, the Ward's reason to rebuild the core is weaker. Hrafn's true argument needs one line: **"Holding isn't safe. One loose legendary and it starts again."** (Strays keep forming in Knots, so that's true.)
- **Beat 95:** Sól wheels a car-sized loom frame into a service tunnel under a live-broadcast Ward ceremony. Fix: the frame stays at Kith HQ and Sól runs it **remotely**. The seams meet at the summit, but the loom can be anywhere. Sól is shown on Kári's device screen (video call). That's also cheaper (no tunnel set).
- **Beat 96:** Ásdís "I'm going home." In a route about sending guests home, that reads as Ásdís leaving the world. Fix: **"I'm done carrying it."** (Ásdís's own want, which the cast bible already gives.)
- **Beat 98:** "Hrafn opened them" (shelter doors) is covered in C9.
- **Beat 99:** the aristocrat's Revenant "walks out of Prague's hem" free and unbound. Fine, but say that Threads still slide off person-copies (A-round1 P11), so it can't be bound. It's a guest who stays.

---

## 2. Twist fairness

| Reveal | Derivable from shown clues? | Verdict |
|---|---|---|
| A way home exists (Kith HQ, 80-82) | Yes: S1-S3, S6, the footer from minute 5 | **Too derivable, too early** (C8): pre-dulls the main ending |
| Lóa exists and is in the clock (92) | Yes: "—L", the clock figure, the vendor, the plaque, the name drop at 75 | Fair. Good. |
| The hero's death made it possible (82) | **No** as written: C1's order contradicts it. With the C1 fix (stop first), yes. | Fix C1 |
| Familiar-you must stay (92, 99) | Partly: S8 Nessie "Source: local", Lóa's line at 92 | Fair, once the Neutral slot issue (C5) is fixed |
| The unpick is not deletion (D2) | No: "the Weave" is introduced in the post-game | New late rule: cut the term (C2) |
| The core keys on crowning (C7 fix) | Not yet shown | Add one line at 88 |

### T1. Major. Two seeds are too loud, one is too quiet
- **Too loud:** S6's "RETURN: pattern incomplete" (the device itself announces a Pattern mid-game) and S4's printed "Removed legacy return function". Both turn a pull clue into a push clue. Fix in C8 and C11.
- **Too quiet:** the one fact the epilogue hinges on, "someone has to stay as the ground thread", has only Nessie (post-game, optional) and Lóa (Greenwich, one beat before the ending). Add one main-game seed: on the City 1 coast-road manual page, under the footer, a small diagram of a loom with **one thread drawn in a different colour**, unlabelled. Cost: a texture. Players will spend the whole game asking what it is.

### T2. Minor. Sól skips the HOMESPUN folder (S6) because "Sól was looking for a villain"
- Sól is the investigator, and the folder is the founders' and says SHELVED. Skipping it is character-dumb.
- **Fix:** combine with A-round1 T2. The folder is **Lóa-locked** ("Needs every knot tied" is the lock prompt, not a label). Sól can't open it and the download cuts out at 60% anyway. In the post-game, Sól says: "It was locked. I thought it was junk." That's honest, not dumb.

---

## 3. Is each deviation worth its cost?

| D# | Worth it? | Why | Lean |
|---|---|---|---|
| D1 Lóa | **Yes** | It's the author the fix needs, it's well seeded, and the clock tower image is the route's best new picture. Cost: one voice (or text logs). | Keep. Fix C3 and C13. |
| D2 "unpicked" | Yes, **only with the C2 fix** | Without it, it's deletion and it reopens N3. | Keep, reworded as "moved, not deleted". Drop "the Weave". |
| D3 seeds | **Yes**, the best part | Cheap, discoverable, made for Discord. | Keep. Fix the tail's meaning (C4/C11). Don't ship until r picks C (C17). |
| D4 true ending | Yes, as an **epilogue** | It's r's first idea. Without C8 it demotes canon. | Keep, reframed. No HOLD card. |
| D5 Hems | **Yes** | It keeps "can't be closed" literally true and costs a VFX swap per player. | Keep. |
| D6 seventh city entered | **Yes** | It's the region's wound and a finisher hub. It's a separate place, so it can't spoil anyone. | Keep. Cut the townsfolk loop if the age rating is at risk. |
| D7 shelter doors | **Drop as a deviation** | Route A should take it anyway (A-round1 P14). Opening at the shutdown is more logical (C9). | Move to A. C keeps only the reworded re-homing text. |
| D8 second ceremony | **Partly** | The full-circle staging is strong. But it costs a double battle, a broadcast, a confrontation and Ásdís, and it trips canon #2 (C7). | Keep the ceremony and Hrafn. Cut beat 89 (Ásdís alone) and the second broadcast (87): Hrafn's case (88) can carry the announcement. That saves 2 scenes. |

**Does the route honour its premise?** Half. "Release" is honoured: the worlds start home, the shelters open, the seventh city returns. "Catch them all becomes the literal means" is not honoured (C5). Either do fix C5 option 2, or rewrite the one-liner.

**Does it water down canon?** It's at risk in two places:
1. **Pillar 2, "every clue is true, the conclusion is wrong".** C's thesis line, "You were wrong. And now we can do it." (82), is fine. But the third reading of the hook, "every catch was also weaving the way home", turns the spine's conspiracy ("the Pokémon loop is the machine") into something good, after the fact. The replay reading of A ("you were feeding a battery") is weakened if a replayer knows every catch was also building the escape.
   - Lean: keep the third reading **only for the Knots and Lóa's League charter**. Say ordinary catches fed the core (A's reading), and only the Knots and the Pattern weave the way home. That's one line changed in "Pillar added".
2. **Tone (bright, then dark).** C ends brighter than it began. That's OK as an epilogue (C8), and too much as "the" ending.

---

## 4. Character motivation

| Who | Holds? | Problem | Fix |
|---|---|---|---|
| **Lóa** | Mostly | Didn't evacuate early (C13). Wrote an off switch for a core Lóa opposed (C3). | C3, C13 |
| **Hrafn** | Yes | The best-argued Hrafn in any route: "One at a time, instead of all at once." But the teleport to the shelter (98) and a weak rebuild motive after the Hold (C14). | C9, C14 |
| **Wren** | No | The unread notebook (C12). | C12 |
| **Sól** | Mostly | Skips the folder (T2). The loom tunnel (C14). The payoff at 101 (manual handed back, no hug) is strong. | T2 |
| **Kári** | **Problem** | See C15: Kári talks a lot as the post-game protagonist. The fourth option "Go home." is **Hrafn's** prologue line, so Kári's "first own words" are copied from the mentor. That reads as Kári copying Hrafn now, the opposite of the beat's meaning. | Give Kári a line nobody has said: **"Stay with me."** It's Kári's own want (to be seen), it answers familiar-you, and it rhymes with "stay" in rule 5. Or own the irony on purpose and have familiar-you say "That's Hrafn's line." Lean: "Stay with me." |
| **Familiar-you** | **Contradiction** | Beat 86 keeps A's "We were wrong, weren't we." Then beat 99 gives "Told you we'd stop it." The copy doubts, then is certain again. A-round1 K3 already flagged the doubt line as a pillar break ("your character never learns"). | Delete the doubt line at 86 (K3). Familiar-you stays certain throughout, and 99's lines are then consistent and sadder. |
| **Ásdís** | Fine | "I'm going home" (C14). | C14 |
| **The forge master** | Good | Refusing to help, loyal to Hrafn, is a nice fair beat. | Keep. |

### C15. Major. Silent protagonist vs post-game Kári (beats 75, 80, 82, 88, 96, 97, 100)
- The hard rule is "silent protagonist". In the post-game the **player is Kári**, and route C gives Kári about 12 scripted spoken lines ("And you did step two", "It holds by eating people", "None are", "Last time", "Your turn to copy me") **and** a tallied pick with a fourth option. Kári can't be both a silent player avatar and a voiced speaker in the same scene. Route A has the same issue in one beat (75). Route C makes it central.
- This needs a ruling from r, not a fix by the route. Options:
  1. **Lean:** post-game Kári is a **voiced protagonist** (Kári was voiced cast all game; the switch to Kári is the point). Tallied picks become Kári's spoken lines. The rule becomes "the hero you design is silent". Put it on the open-questions list.
  2. Kári is silent: move Kári's lines to Sól, Wren and familiar-you. That costs the pier scene and the fourth option.

---

## 5. Pacing and the player's experience

| Section | Verdict | Problem | Fix |
|---|---|---|---|
| Main game (Ch 1-10) | Unchanged from A | Fine. +6 strings. | C8: hold back the loud seeds |
| Post-game, Hold (72-86) | **Overloaded** | A's three truth layers + Sól's HOMESPUN hook + Hrafn's name drop + bind yourself + Kith HQ (3 beats) + 7 Knot mini-beats + Wren's notebook + Madara, then the Hold. It's the densest stretch in the game, in the part most players never reach. | Spread it: Kith HQ (80-83) **after the 3rd Knot**, not before. Before that, the Knots are A's "hold" and the meaning is A's. The hook at 74 keeps the question open ("Who writes that in a manual?") without an answer for a few hours. That's still within research's "meaning in hour 1" rule, because the hook is in hour 1. |
| Second ceremony set-up (87-89) | Draggy | Three talking scenes in a row (broadcast, Hrafn, Ásdís). | Cut 87 and 89 (section 3, D8). |
| Greenwich (90-94) | **Strong** | The frozen town, the blue door, Lóa's "Ow." This is the emotional high of the route. | Keep. Watch the rating (townsfolk loop). |
| True ending (95-103) | Long | Battle + Sól/Hrafn + unpick + a 60-second cinematic + 3 entries + pier + lighthouse + card + title. That's 4 endings in a row. | Merge 100 and 101 into one lighthouse/hometown-pier scene (Kári and familiar-you on the pier, Sól and Hrafn on the hill above, in one shot). Cut the title-card definition if the flash-forward already lands. |

**Emotional read.**
- **Cheated?** Low, if C1, C6 and C8 are fixed. Without C6, high: the "they left" cinematic followed by the unchanged map is the single most cheated moment in the route.
- **Lectured?** Medium. Beat 82 is four lines of rule exposition, then a thesis line. Lóa's memos are more rule statements. Cut one memo ("A brake is just a slower way to stay" is the best line; keep that one and the "Never cut" line, cut the other two).
- **Bored?** The Knot mini-beats are good, but they are the same shape seven times (a Warden says a nice line). Two of them (Enel, Kyoto) are "strays drift outward". Merge those into one.
- **Cop-out?** The route works hard against the FFX-2 charge: the hero stays dead, and familiar-you stays a copy. That's correct and should be protected. The cop-out risk is now C8 (canon demoted), not the resurrection.

---

## 6. Feasibility for a tiny team

| Item | Route's estimate | Reality check | Recommendation |
|---|---|---|---|
| Main-game seeds | ~1% | True. Texture, one VFX frame, strings. | Fine, after C17. |
| Kith HQ dungeon | One interior | Medium-high: a new interior + circuit-puzzle reuse + recorders + loom prop. | OK. Make the memos **text logs**; no Lóa voice in HQ. |
| Pucci "clock meter" battle | "A visible meter, not a fail state" | If the meter changes anything in battle, it's a **battle-engine change**. Per CLAUDE.md, rule changes start in `familiar-db/sim/battle.js`, are ported to `Engine.luau`, and need parity. If it's purely cosmetic, say so. | Lean: **cosmetic only** (the clock animates per turn; Lóa's pose changes). Zero engine work. |
| Hrafn + Ásdís double battle | One new battle | Duo battles exist (canon, Hawaii). Fine. | Fine. |
| Release cinematic | "Biggest asset after the main ending; reuses every set" | High: 6 city shots + VFX for lifting landmarks + hems + shelters + party tails. With the C6 fix (lift an inch, rims, hems, the seventh city restored), it gets cheaper and stays consistent. | C6 |
| Hems (per-player VFX swap) | Low | True: client-side, keyed to a flag. | Fine. |
| Greenwich as a separate place | One district + tower | Medium. It's also the post-game hub, so it needs NPCs, a shop and the Time/Cosmic Hem table. | Fine. It's the best finisher reward in any route. |
| Voice | 90-110 boxes + one new voice | Realistic, **if** Kári is voiced (C15). If not, Kári's lines move to others, about the same count. | Make Lóa text-only except 92-94 (about 8 boxes). |
| Cutscenes | ~10 | After cutting 87, 89 and merging 100+101: about 8. | Section 5 cuts. |
| Save | 4 flags + 4th bucket + a migration | Small. Per CLAUDE.md: bump `VERSION`, add a migration, never edit a shipped one. | Fine. |

**Shared-server breaks.**
- **Krusty Krab "GONE HOME" sign (98, Ch 15):** it's a shared heal/shop point. Per-player sign and NPC swap is fine, but two players standing at the same counter see different NPCs. One sees SpongeBob, the other a self-service till. It's harmless and a little funny. Make the finisher's till fully functional. The route already says so.
- **Familiar-you in shared servers:** C adds a tail-stitched familiar-you and a Neutral/"Spun here" slot. Follow A-round1 S1 (show "???" for the name). No new break.
- **The plover pin:** good. It reveals "there's more" without content.
- **Greenwich gating:** a finishers-only place can split friend groups who play together. Let a finisher bring a non-finisher in as a **guest** who sees the town but not the clock-tower scene. That's cheap (instanced scene) and it's word of mouth.

---

## 7. Internal contradictions (route C against itself)

| # | Beat A | Beat B | Contradiction | Fix |
|---|---|---|---|---|
| X1 | Rule order "tie, stop, unpick" (82) | What happens: stop, tie, unpick | The order is false | C1 |
| X2 | Wren "wrong about the order" | Wren's order (core first) is the one that works | Wren was right | C1, C12 |
| X3 | Bridge gone (98, 100) | World unchanged (Ch 15) | Visuals vs map | C6 |
| X4 | Familiar-you doubts (86) | Familiar-you certain (99) | Arc reversal | Cut 86's line |
| X5 | Neutral slot = any Neutral familiar (Global 8) | Neutral lit "by familiar-you" (81, 99) | Ayanokoji, Conan and Johan fill it too | C5 |
| X6 | Pattern knot "Sukuna *or* Aizen" | Both bound (85) | Count | C4 |
| X7 | Return function "removed" (S4) | Ward binds knot flat from minute 10; the function works again on a Ward device (81) | No function to remove, and it comes back | C11 |
| X8 | Tail = Kith-made (Global 6) | Tail = cap gone (76) | Two meanings for one visual | C4 |
| X9 | Hrafn at the summit (96) | Hrafn at the Reykjavík shelter panel (98) | A teleport | C9 |
| X10 | Nodes dead: cells and locks open (80, 85) | Shelters (node-anchored) still shut until 98 | Inconsistent | C9 |
| X11 | Key in your device (A#47, A#72) | Key in familiar-you (80) | Where's the key? | C10 |
| X12 | "Lóa needed a year" (time) | "A knot that isn't tied catches" (knots) | Two different reasons the plan was shelved | C2: the knots are the reason, and the year is how long tying them takes |
| X13 | Akainu bound with a prototype (Ch 4) | Akainu bound by Kári "from the Ward vault" (84) | Bound twice | C4 |

### Rule checks
- **They/them for all humans (critical, easy):** "Amma/Afi" in the cast bible and **"Amma"** as the speaker in beat 102. These are gendered (grandmother/grandfather), already flagged in A-round1. Use A-round1's **Viti** (or a neutral title).
- **Voiced lines over 15 words:** beat 74, Sól (17, inherited from A): "I was right about the vents. I never asked what they held back." Everything else checked is at 15 or fewer. Lóa's "The board wants a brake. A brake is just a slower way to stay." is 14, fine.
- **Familiars never shown scared:** clean. The release's "each one looks at the nearest hem... stays" is framed as a choice. Good.
- **Legendaries post-game only:** clean for the player. NPC legendaries are inherited from pre-fix A (A-round1 P2): Ari's Gojo, Wren's Homura and the four's Sailor Moon and Kurumi. C doesn't add any, except the Ch 4 Akainu-tail line (C4).
- **Data check** (`familiar-db/data/characters.json`): Pucci Time/Light legendary V ✓. Madara Cosmic/Dark legendary V ✓. Nessie Water/Beast mythical gag ✓. Conan Time/Neutral ✓. Levi Wind/Tech ✓. Takemichi Time/Neutral ✓. Lelouch final stage Dark/Spirit ✓. Kazuma Cosmic ✓. Jotaro Time/Spirit ✓. **Senku is Earth at stage 1** (Cosmic/Tech only as the final "Senku's Rocket"). Fine for Hrafn's post-game ace if it's the final stage; say so. **Johan and Akainu are mythical, not legendary.** The Pattern calls all eight "knots", which is fine, but don't call them "the legendaries" in UI text.

---

## 8. VS1 / City 1 impact

### C17. Major. Don't ship C's seeds in VS1 until r chooses C (Build notes 1-6, Open question 9)
- The story is frozen at release. A seed that ships and is never paid off is a **permanent dangling clue**. If r picks A, then "RETURN: not available" and "Every stitch can be unpicked. —L" become the FNaF-style mysteries with no answer that the community layer research warns about (perception §0.2: "one unanswered mystery... worth more than ten", and only if it's chosen on purpose).
- The route frames the seeds as "cheap and they lock in route C's option". That's backwards: they lock in an obligation.
- **Safe for VS1 whatever r picks** (dual-use with route A):
  - **Tail vs knot on Hrafn's tutorial bind** (S1). In A it reads "prototype, not on the Ward network". Use C11's version: your City 1 binds also have a tiny tail, so it reads as a polish detail in A.
  - **The plover logo.** It's just a logo in A.
  - **The harbour-master's line** "Some mornings I still see the old harbour under the canals." It's good flavour in any route.
- **Wait for r's choice:** the manual footer, the reverse-draw handler, the greyed second glyph.

---

## 9. The 5 best things to protect

1. **The clock tower and Lóa holding the hands** (S5, 92-93). The best new image in any route. "There's someone in the clock" will circulate months before anyone reaches Greenwich. Lóa's launch-keynote voice ("Welcome to Kith! Every guest gets home." / "Ow.") is the most quotable character in the post-game.
2. **Tail vs knot** (Global 6, S1), with C11's change (your tails vanish at the Cape Town update). It's player-discovered, video-native, and costs one VFX frame. This is exactly the "real visible oddity" theories grow from.
3. **"Source: local" on Nessie** (S8, 84). A gag that teaches the saddest rule in the game before it lands on familiar-you. Perfect fair play.
4. **Familiar-you stays because a person has no other home** (rule 5, 92, 99). The route defends itself against FFX-2 correctly: the hero stays dead, and the copy stays a copy. Keep this as a rule for all future content.
5. **Hrafn's case with true lines** (88): "Yes. One at a time, instead of all at once." and "If one knot is loose, this hall goes first." The best Kyubey writing in any route. Sól winning the rematch with a true statement (96) is the right mirror of A#51.

Talking-point extras worth keeping: the three readings of the title, "Familiar" (with "Kith" = native land; a real etymology); 19:07; the bird names (Hrafn, Ari, Wren, Lóa, with the plover the bird that comes home); "GONE HOME. BACK SOON."; the plover pin; "Did Hrafn leave the manual on purpose?" (one deliberate unanswered mystery, which fits the "keep at most one" research).

---

## 10. Verdict against route A

Route A is the canon spine with the holes closed. Route C is **route A plus an epilogue**: it changes nothing before the credits except about 6 strings and one VFX frame. So the real question for r is not "A or C" but **"does A's post-game end at HOLD, or does it go on to RELEASE?"** Is it worth offering? **Yes.** It is r's own first idea. It gives the hero's death a meaning the world can see without undoing it, and its seed design and Greenwich are the strongest new material in the set. But as written it breaks its own central rule (C1), reopens the hole it claims to respect (C2), oversells its catch-them-all premise (C5), contradicts its cinematic with the live map (C6), and turns canon's ending into the "bad ending" (C8). Offer it to r **after** the C1, C2, C5, C6 and C8 fixes (each is a few lines), framed as "an epilogue after A". Keep its VS1 seeds to the dual-use three (C17) until r decides. The cost is real (about +35-45% post-game, one new character, one big cinematic), but it all lands after the credits. That makes it the safest deviation in the set to defer: r can build VS1 on A now and decide on C's epilogue at any point **before release** (the story freezes then). The only condition is that no C-only seed ships before that decision.
