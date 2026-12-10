# [Spoilers, route A] The definitive list of plot holes in Familiar

I finished route A last night, pressed OPEN, watched my kid dissolve into gold, did the whole post-game as Kári, and then opened every lore file I could find. I liked the game. That's why this list is long. Everything below has a file and line so nobody can say I made it up. Each item has a severity (FATAL = the ending stops making sense, SERIOUS = a smart player will notice and be annoyed, NITPICK = wiki-editor rage) and the smallest fix I think keeps every beat the writers clearly decided on (the core is the brake, OPEN is the only prompt, the hero dissolves, Kári ties the Knots after).

Files: `routes/A-canon.md` (A), `lore/bible.md` (bible), `lore/arcs.md` (arcs), `cities/01..08` (by city name), `compare/consistency.md`.

---

## FATAL

### F1. The key has no coherent purpose

The key is "the founders' off switch, usable only at the core, consumes the bond-holder", and it was "Built for the day a Champion is dying anyway" (A:61).

Think about that. An off switch whose only effect is: shut the brake, flood every vent, kill the person holding it. That's not an off switch. That's a self-destruct button for the planet. Nobody builds that "for the day a Champion is dying" unless pressing it also does something useful on that day, and the game never says what.

It gets worse with the spares. Rule 4: "only real defeat moves Champion bond." But Ari was seated without anyone being defeated, and Kári and the other kids are kept close "in case the top ever fell". If the holder dies, there's no defeat, so by the game's own rule a spare can't inherit. And if the founders have some other way to seat a spare (they obviously do, they seated Ari), then why didn't Hrafn reseat Kári, who was standing right there at the ceremony?

**Smallest fix.** Make the founders' original key do two things and Wren's copy do one. Add to Hrafn in PG-20 (voiced, 11 words):

> Hrafn (V): "Ours shuts it and reseats a spare. The copy only shut it."

And add one clause to rule 4 in A:60: "...only real defeat moves the Champion bond, *except that the founders can seat a bond while lighting the core.*" Now the key has a real use (swap a dying holder), Ari's seating is legal, and Wren's stolen copy being half a key explains why OPEN kills you.

### F2. Why build the core at all?

The post-game ends with Sól saying "The Knots were where the pressure pooled. Tie them, it settles." Kári ties them. The world settles. No core needed.

So on patch-day night, why did the founders build a machine that eats a person every few months instead of just tying the Knots? Worse, on patch-day night nothing was being skimmed yet (rule 2: the core "went live weeks after patch day", and Hrafn's Senku bind is instant because nothing was skimming). Ward had *weeks* uncapped and the world didn't end.

Related contradictions:
- Prague, Dalibor's Kith device takes no skim and still fails (prague:186). Fine, but the bible says off-network prototypes *still skimmed* (bible:270). Which is it?
- Why must the holder be human? The shelters run on familiars. Familiars hold nodes. If a familiar can hold a node, why does the core need a person, apart from the writers needing a tragedy?

**Smallest fix.** Two voiced Hrafn lines in PG-20:

> Hrafn (V): "Nothing had pooled to tie back then. The core bought the time." (12)

> Hrafn (V): "Familiars hold nodes. Only a person can hold the core." (10)

That keeps the core as a stopgap, makes the post-game the cure, and answers the "why a kid" question in-world. Then change bible:270 to "off-network prototypes did not skim, and failed."

### F3. Ward's blind spot for the key is broken by Ward's own systems

The whole twist rests on Ward not seeing the key. Rule 8: gold flecks = "key on your screen only" (A:64). But:

- kyoto:535, the glyph on the node wall literally reads **"KEY PRESENT. NETWORK: NOISE."** Ward's own firmware is printing "key present". That's not a blind spot, that's a log entry.
- kyoto:260, the morning after the hug, Ward pushes a pop-up to *your* device: "Signal: pressure spike near node". Ward is watching your device specifically. Why not the next line?
- kyoto:218 / A:231 explain the gold as a "spike near a node". But the Prague hug happens at a gatehouse, not near a node (prague:271), and the reading is "Strong reading. Good." (prague:277).
- prague:271: "Hrafn glances... at the gold-flecked static". Rule 8 says only *you* see the gold. Hrafn is staring at it.

**Smallest fix.**
- kyoto:535 glyph → **"SPIKE: KEEPER. NETWORK: NOISE."**
- Kyoto scene 17, add Sól (V): "Mine got it too. Whole city did." (7) So the pop-up is a broadcast, not a target lock.
- A:231 / kyoto:218, reword "near a node" → "on a strong Keeper".
- prague:271 → "Hrafn glances at your static (grey to anyone else)".

---

## SERIOUS

### S1. The truth bell, the most useful object in the game, is never used

Cape Town, the elder: "Our bell rings when something true is said up here." (cape-town:281)

Sól spends three cities building a theory that the core is a cage. Sól has access to a literal lie detector on a hill and never walks up and says "the core is a lid." Also, in arcs SS4, the familiar version of you says "I won", which is literally true, and the bell stays silent. So the bell is broken too.

**Fix.** Elder line → "Our bell rings when something true is said *about what's already happened.*" It can't test predictions or theories, and "I won" in SS4 happens before the win registers. One line, two holes closed.

### S2. Sól ignores the four-second blackout

In Kyoto the whole city goes dark, the screen says SIGNAL LOST, and the priestess says "It let go for four seconds." (kyoto:340). In those four seconds two villains get caught. That's the single biggest piece of evidence for Sól's theory, and Sól, the team's investigator, says nothing.

**Fix.** Add to Kyoto scene 17, Sól (V): "Four seconds off, and it caught two villains. It's a cage, not a lid." (14)

### S3. Wren shouts the twist in front of the guards

At the summit Wren is grabbed by node guards and shouts: "It shuts the core. Only at the top. Open it!" Guards are holding Wren. They hear the whole plan. Nobody stops you.

**Fix.** One shot caption on the gallery: "Node guards wear ear defenders on the gallery." It's a vent-pressure room, so it even makes sense.

### S4. Hrafn stands still while you decide to end the world

circle:529-537. The OPEN prompt waits forever. Hrafn, who has spent the entire game controlling you, is standing on the dais doing nothing. Any player who idles here for a minute will laugh.

**Fix.** Add a 30-second idle beat, Hrafn (V): "Take your time. Everyone freezes here." (6) Now his stillness is arrogance: he thinks you're a frozen spare, like the others before you.

### S5. Ari says nothing at the Cape Town night meeting

Ari wants to warn you (that's the whole Akihabara arc). At the Cape Town night meeting Ari has you alone and just... doesn't.

**Fix.** A wordless shot: Ari taps the hissing device, touches an ear, shakes their head. Ward is listening. No dialogue needed, and it plants the Akihabara reveal.

### S6. Wren's year of inaction, and the stolen key

Three problems with Wren:
1. Wren knew site 7 was going to vent and never warned anyone in a year.
2. Wren repeats the Hawaii plan at Kyoto even though Hawaii proved that nodes grab whatever tears them.
3. How did a surveyor get a copy of the founders' key?

**Fix.** Three short voiced lines:
- Kyoto 7, Wren (V): "I warned them. Nobody leaves a city for a surveyor's hunch." (11)
- Kyoto 6, Wren (V): "Hawaii, we pulled back too soon. Two at once, it can't grab both." (13)
- Kyoto, cell, Wren (V): "I copied a founder's drive the night I ran. They never checked." (12)

That last one also pairs with F1's fix: a drive copy is why it's only half a key.

### S7. Hrafn leaves Sól alone near a planned vent, then for three months

Hrafn knows where the vents will be. On patch day Hrafn leaves Sól near one, and then Sól is on their own for three months. For a character the game wants us to read as "cold but caring", that's just neglect.

**Fix.** Two shots, no dialogue:
- Prologue P3b: "Hrafn's car outside Sól's dark house, door open." He came looking.
- Montage caption: "Sól's coat on Viti's hook." Sól was being looked after.

### S8. Rule 3 defines seams by things that didn't exist yet

A:59: seams are "spokes node→core". On patch day there were no nodes and no core. So what were the Frays on patch day following?

**Fix.** Rule 3 → "The founders drew each vent's seam to the summit before patch day; nodes went on them after."

### S9. Are bonds in your device or in you?

postgame:32: "Every familiar you bound is bound to your device, not your body." But rule 6 (A:62) says a person's copy answers only someone bonded, which is the whole reason Kári can carry on after you dissolve. If bonds are in the device, anyone could pick it up.

**Fix.** postgame:32 → "Every familiar you bound is bound to you; the device carries the threads, and they answer Kári because you bonded."

### S10. The lanterns mourn people the rules say weren't taken

kyoto:132, Wren: lanterns "for everyone patch day took". kyoto:168, Ari says the same. But rule 6: "Ordinary Frays take buildings, not people." Only the deep places take people.

**Fix.** Both lines → "for every home patch day took." Still sad. Now true.

### S11. Hrafn deletes the alert and lets Wren walk (Akihabara 4.11)

Hrafn deletes a camera alert, which lets the Unbound leader walk out. Hrafn wants Wren caught. Why?

**Fix.** Wren never shows on camera. Caption: "Wren knows where the cameras are." Hrafn deletes the alert because it's empty, not because he's helping.

### S12. Sól has the cipher and never reads the files

Sól owns the maintenance manual cipher. At akihabara:194 and :210 the file names CORE, FAILSAFE and HOLDER are on screen. Sól is the one person who would decode them on the spot.

**Fix.** The file names appear only in your device's static (the same "your screen only" rule as the gold flecks). Sól can't decode what Sól can't see.

### S13. "Ward never lies" vs "launch noise"

K5 says Ward never lies. bible:439 (D1): "Every answer is true." But Ward's pop-ups call patch-day damage "launch noise", and postgame:733 says "There never was any noise." So Ward lied.

**Fix.** postgame:733 → "The 'launch' was patch day. The noise was true." Ward chose its words; it didn't lie.

---

## Twist fairness

Short version: fair. Possibly too fair.

Things a careful player can derive before the summit:
- A seventh city that's never on the map.
- The four seconds in Kyoto (S2 above), when the lid lifts and villains get caught.
- Dalibor in Prague: "didn't let go".
- The TRUTH/RUTH puppet show.
- "Don't hold anything you can't put down."

Put those together and you know OPEN kills you and saves everyone else. Nothing is cheated: every rule the ending uses is on screen before it fires (once F1-F3 are fixed; right now F1 is the one cheat, since the key's purpose is never fully stated).

The real fairness problem is the opposite: players who solve it still have to press OPEN, because OPEN is the only prompt. Solvers will feel railroaded, not fooled.

**Fix (keeps the beat).** A Roblox badge, "You knew.", for waiting 120 seconds or more at OPEN before pressing it. Combined with S4's Hrafn line, the wait becomes the player's way to say "I saw it coming", and the game says "yes, you did".

---

## Rule check

Project style rules, checked against every file:

| Rule | Result |
|---|---|
| They/them for humans | Pass. Gendered words only for familiars and the volcano ("She pleased herself", hawaii:191). |
| Voiced lines at most 15 words | Pass. |
| Voiced lines only Sól, Kári, Hrafn, Ari, Wren | **Fail, four places.** |
| Familiars never scared | Pass. Only humans are afraid. |
| Legendaries post-game only | Pass. Every main-game trainer team (the four's aces, Ari, Hrafn) is non-legendary. |
| Silent protagonist | Pass. |
| No ages | Pass. No numbers anywhere. |

The four voiced-greeting breaks:
- akihabara:305, Ping (greeting voiced): "New challenger! Chat, say hi."
- circle:211, Lio (voiced greeting): "There they are!"
- circle:233, Mara (voiced): "Sit a second."
- circle:257, Teo (voiced): "Sit."

**Fix.** Greetings for anyone outside the five are wordless sounds (a laugh, a whistle, a grunt). Ping's line moves to text.

---

## NITPICKS (contradictions between files)

1. **How long Ari was holder.** A:39 "drained in three months"; bible:77 Ari: "Three months. Feels like ten years."; bible:146 "holder for three months". But A:205 and Akihabara say **five months**. Pick five, change the three lines.
2. **Hrafn's Senku stage.** bible:140 "Older Senku (Earth/Tech, from C3)" vs cape-town:200, where it stays stage 1 until post-game. Fix bible:140.
3. **How many recruits.** A:38 "Recruits three children" (arcs:116 same) vs bible:177 "All earlier Hrafn recruits, each circled", and five photos in the circle lodge. Make it five everywhere.
4. **Does Ari learn about the key?** kyoto:273: "Ari doesn't know about the key and never learns it." postgame:223, Ari: "I didn't know about any key. I'm sorry." You can't apologise for something you never learn about. Fix kyoto:273 → "...and learns it only after."
5. **Ari's badges.** prologue:257 poster "six badges and an empty seventh slot" vs bible:43 and :445 "seven patches", postgame:673 and :749. Pick one (the empty seventh slot is the better clue, keep it).
6. **Kári's badges.** postgame:32 "Kári earned none of their own" vs hawaii:174, Kári holding a badge, and hawaii:332, Kári's badge case. Fix postgame:32 → "Kári earned one, and gave it back."... or just cut the hawaii shot.
7. **Wren's cell.** kyoto:54 and :223 say the white tower; postgame:94 and :330 say "cells under the arena". Pick one.
8. **Viti's light.** prologue:195 lights at sunset; postgame:85 and :457 light at 23:07 at "dusk" in winter Iceland. 23:07 isn't winter dusk. Change to "at dark".
9. **Johan the unherded.** prague:207: "Johan is the only Knot villain nobody has ever herded." But Enel and Smasher are never herded either. Fix → "the only Knot villain who herds back."
10. **Who signed.** postgame:652 engineer: "We all signed the plans" vs five founder signatures and bible:256 "nobody below founders knows". Fix → "We all built to the plans."
11. **Ásdís's room.** circle:189 Ásdís "held this room since the trend era", but the core and summit were built after Day 0. Fix → "held this hill since the trend era."
12. **Senku bind time.** A:91 and :105 put it at about minute 4; prologue:127 says 5:10. Change A to "about minute 5".
13. **Leftover note.** bible:230 still says "Hrafn just stayed", which was settled differently elsewhere. Delete it.

---

## Ranked summary

1. F1, key purpose and spares (fatal)
2. F2, why build the core if tying Knots works (fatal)
3. F3, Ward's own glyph says "KEY PRESENT" (fatal)
4. S1, truth bell never used
5. S2, Sól ignores the four seconds
6. S3, Wren's callout in front of guards
7. S4, Hrafn idle at OPEN
8. S10, lanterns mourn people the rules say weren't taken
9. Rule break: four non-five voiced greetings
10. Everything else above, in order

None of these fixes moves a decided beat. Most of them are one line.
