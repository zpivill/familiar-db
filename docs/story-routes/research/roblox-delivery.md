# Delivering Familiar's story in Roblox shared worlds

Research for: Familiar (solo story inside shared servers, a fixed story after release, a silent protagonist, a tiny voice team, young players on short sessions who skim text, a dark ending where the hero dies and the player goes on as Kári).

Every claim below has a source. A line marked **[inference]** is my reading, not a sourced fact. Research note: the web-fetch budget ran out near the end. Points I could not check are marked **[unverified]**.

---

## 1. Per-player world state in shared spaces

### What the big games did

- **WoW phasing.** Quest status decides which NPCs and buildings a player sees. Players at different story stages see different versions of the same place, with no loading screen. https://www.engadget.com/2008-08-25-phasing-is-the-new-instancing.html , https://warcraft.wiki.gg/wiki/Phase
- **Cost of phasing.** Players in different phases cannot see each other, unless they are in the same party with party sync on. Phases also leak at their edges: just outside the Wrathgate area, phased players can see one another again. https://warcraft.wiki.gg/wiki/Phase
- **Shared events stop being shared.** In the beta, a Sylvanas song was heard only by players who had finished the relevant quest. That left players feeling cut off from each other's world events. https://www.engadget.com/2008-08-25-phasing-is-the-new-instancing.html
- **Phases lock you out of your own past.** You cannot go back to a changed area "unless you visit with another character that hasn't yet triggered the event." https://www.engadget.com/2009-02-23-mmogology-phasing-phwns-the-phuture.html
- **Destiny 2 tells story while you play.** Its "Scene Editor" drives NPC movement and dialogue during co-op play. This keeps players "in the heart of the action" rather than pulling them into cutscenes. https://gdcvault.com/play/1025526/Walking-Talking-and-Projectiles-Storytelling
- **FFXIV leans on systems and rewards.** It pairs veterans with newcomers through systems and rewards. A green sprout icon marks new players so others go easy on them. It does not force players into old content. https://www.pcgamer.com/uk/how-final-fantasy-14-brings-veterans-and-newbies-together

### The Roblox toolkit

- **Hiding other players for one client.** Each client can hide the others by setting their parts' transparency, or by reparenting their characters out of `workspace`. This only works on that client, so it fits lobbies and cutscenes. One user saw accessories stay visible. https://devforum.roblox.com/t/hiding-players-on-the-client-side/4210674
- **The Duvall Drive pattern (Roblox's own sample).** Lore pop-ups and the character's thought bubbles are private: "only visible to the player that clicked/tapped the object". Announcements are shared and can move every player in a room to the "corrupted" state. https://create.roblox.com/docs/resources/the-mystery-of-duvall-drive/immersive-narrative
- **Streaming and client-only props.** With streaming on, instances a client creates are not streamed out, unless they sit under a server-created instance. Local property changes can be lost when an instance streams out and back in. `PersistentPerPlayer` models plus `AddPersistentPlayer` keep a model loaded for chosen players only. https://create.roblox.com/docs/workspace/streaming
- **The unsolved design problem.** The DevForum thread on multiplayer cutscenes names it: one player triggering a cutscene only makes sense to that player. Nobody in the thread answered it. https://devforum.roblox.com/t/best-way-to-incorporate-cutscenes-into-a-multiplayer-game/1885678

### Immersion breakers and fixes

| Breaker | Fix |
|---|---|
| Other players walk through your cutscene (the Lighthouse hill, the backstage scene) | Hide other characters on your client for the whole scene, then fade them back in. Stage scenes in places other players can't reach, or in a solo place. (hiding: devforum 4210674 above) |
| Other players' familiars in the prologue, when "you can't see the characters" is the point | The prologue cannot be shared. Phasing shows that rule-breaking world states must be split off (warcraft.wiki.gg/wiki/Phase). **[inference]** Run the prologue (scenes 1–10) in its own solo place. |
| Per-player NPCs leave friends out of sync (the Sylvanas problem) | Accept it: progression is solo by design. Show a small "this happened in your story" marker, and keep shared spaces (Krusty Krab, canals) in a neutral state. (engadget 2008) |
| Phase edges leak (Wrathgate) | Keep story-state set pieces inside walls or behind doors. Don't place them on open ground that others can see from outside. (warcraft.wiki.gg/wiki/Phase) |
| Players further ahead spoil the story | Spoilers can't be stopped (see below). Remove the in-game channels that carry them: nameplates, titles, visible followers, trades. |

### Spoiler culture is a given

- **Even big studios can only ask.** For Dawntrail, Square Enix asked early players to "be considerate" about spoilers. It was a request, with "no restrictions" on streaming. https://pcgamer.com/games/final-fantasy/please-be-nice-about-ff14-dawntrail-spoilers-if-you-re-in-early-access-says-square-enix-as-some-players-will-start-at-the-official-launch-or-play-at-their-own-pace
- **Leaks come from odd places.** Toby Fox warned that Deltarune's song titles spoil the story, and that feed algorithms push spoilers to fans. https://www.gamesradar.com/games/rpg/if-you-want-to-avoid-deltarune-chapter-3-and-4-spoilers-developer-toby-fox-warns-you-to-stay-off-social-media-dont-look-up-the-soundtrack-titles-and-steer-clear-of-anyone-from-new-zealand-for-a-few-hours
- **Roblox lore spreads through YouTube.** Pressure's lore reached a mass audience through a Game Theory video. https://dev.to/gg_news/the-game-theorists-game-theory-the-lore-of-roblox-pressure-explained-yes-finally-243k
- **Brick Bronze grew the same way.** Its popularity spread by word of mouth, YouTube, Twitch and fan theories. https://iota.msp.org/brick-bronze-a-look-back-at-the-beloved-lost-pokemon-game
- **Spoilers may not hurt a twist.** In Leavitt & Christenfeld (2011), readers preferred *spoiled* versions of ironic-twist stories. Caveats: the spoiler sat in a paragraph before the story, the study had 12 stories, and it tested prose, not games. https://www.psychologicalscience.org/news/releases/spoiler-alert-stories-are-not-spoiled-byspoilers.html
- **Most players never reach the ending.** On Steam, good games see 30–39% of players clear them. 50% is "fantastic". Hollow Knight is about 18%, and some games are under 5%. https://www.gamedeveloper.com/design/how-to-judge-game-design-with-achievement-analytics
- **What that means for Familiar.** **[inference]** Most players will meet the twist on YouTube, or never. The ending has to be worth knowing in advance. The spine's "built to read differently the second time" is the right defence. Secrecy is not.

---

## 2. Cutscene length and dialogue budgets

- **Players judge a game fast.** "New players typically decide their interest in a game within minutes." Roblox suggests ending onboarding with "an intentionally designed moment of joy". https://create.roblox.com/docs/production/game-design/onboarding
- **Roblox sessions are short.** The platform-wide median is about 6.6 minutes; the top 25% is about 14.5 minutes. https://www.gameanalytics.com/cn/reports/2025-roblox-report
- **Longer sessions go with better D1.** Games averaging 19–24 minute sessions have a median D1 of 11.5%. Games averaging 4–6 minutes have 6.2%. https://www.gameanalytics.com/cn/reports/2025-roblox-report
- **Watch the 5-minute mark.** In Roblox's example chart, the share of new users still playing at 5 minutes fell from 56% to 42%. A Roblox staff member said a 30-second shift in new-user session time can be an early sign of a D1 change. https://devforum.roblox.com/t/analytics-new-user-first-session-retention-new-and-returning-users/2890832
- **The audience is young.** Among age-checked daily users: 35% are under 13, 38% are 13–17, and 27% are 18+. Only about 45% of users had age-checked when this was measured. https://about.roblox.com/newsroom/2026/02/moving-beyond-self-reported-age
- **Young readers are slow.** Median spring reading speeds, in words correct per minute: grade 3 is 112, grade 4 is 133, grade 5 is 146. These are oral reading rates. https://www.readingrockets.org/topics/fluency/articles/fluency-norms-chart-2017-update
- **What that means for text boxes.** **[inference]** A 9-year-old needs about 7–8 seconds for a 15-word box, before the decision to skip it. Five boxes is about 40 seconds of reading.
- **Why players skip.** Repetition, wordy or looping lines, slow delivery, and wanting to get back to playing. Skip penalties (forced watch, renaming Skip to "fast forward") treat the symptom. The fix is shorter, more interactive scenes. https://fredzed.substack.com/p/why-do-players-skip
- **Scene lengths in a dialogue-heavy game.** Baldur's Gate 3's passive segments in one key scene ran 10–58 seconds each. https://fredzed.substack.com/p/why-do-players-skip
- **Tutorials frustrate even the main series.** Long forced tutorials are a standing complaint about Pokémon (Legends Z-A), from a 25-year fan. https://www.gamesradar.com/games/pokemon/ive-been-playing-pokemon-for-nearly-25-years-and-after-pokemon-legends-z-a-i-need-game-freak-to-let-me-start-skipping-tutorials
- **Sword & Shield made the catch tutorial skippable.** https://www.gamespot.com/articles/pokemon-sword-and-shield-you-can-skip-the-pokemon-/1100-6470622/ **[unverified: from the search result title only]**
- **Use real text, not images.** Duvall Drive uses `TextLabel`s rather than images, so Roblox can translate the text automatically. https://create.roblox.com/docs/resources/the-mystery-of-duvall-drive/immersive-narrative

**Working budget [inference, built from the above]:**

| | First session (0–10 min) | After that |
|---|---|---|
| Cutscene length | 30–45 s | up to 90 s, only for a big beat |
| Text boxes per scene | 6 or fewer | 10 or fewer |
| Words per box | 15 or fewer | 15 or fewer |
| Skip | allowed | allowed |
| After a skip | a one-line recap card | a one-line recap card |

A scene that cannot be skipped must make the player act within 20 seconds.

---

## 3. Environmental storytelling and clue-planting for skimmers

- **Pull, not push.** Smith & Worch ("What happened here?") split narrative into *push*, where it is told, and *pull*, where players infer it from staged props. Example: a body, mining gear, rocks and a hole in the ceiling. https://niemanstoryboard.org/2011/01/14/harvey-smith-on-environmental-storytelling-and-embedding-narrative/
- **Accept misses.** Players will walk past clues. Ambiguity is deliberate. Designers must allow missed details, or discovery stops mattering. https://niemanstoryboard.org/2011/01/14/harvey-smith-on-environmental-storytelling-and-embedding-narrative/
- **Clues must echo the premise.** A single prop "can transform the scene". Details that don't support the core idea are wasted. https://niemanstoryboard.org/2011/01/14/harvey-smith-on-environmental-storytelling-and-embedding-narrative/
- **Roblox's own rules (Duvall Drive).**
  1. A visual cue must "have a reason to exist even if players aren't present".
  2. Lore on everything confused players. They "weren't sure what information was important". The team cut much of it.
  3. Highlight only what matters.
  https://create.roblox.com/docs/resources/the-mystery-of-duvall-drive/immersive-narrative
- **Mechanical foreshadowing.** Show the obstacle before the tool. Foreshadowing that runs too long or is too obvious frustrates players. A "removal" version also works: a spell that sometimes fails, then always fails. https://gamedeveloper.com/design/mechanical-foreshadowing
- **The removal version fits Familiar's device static.** **[inference]** The static is a sign that grows each city until it means something.
- **Key places must be easy to find.** "Key locations should all be within sight and walking distance", and players who can't find things leave (Melon, Roblox Connect 2022). https://gamedeveloper.com/design/what-one-developer-learned-about-creating-immersive-environments-from-roblox
- **Hidden lore feeds Roblox's theory culture.** Hidden lore drives YouTube theory videos (Pressure, above). **[inference]** For Familiar this is a bonus, not a delivery channel. The main plot must still read without it.

---

## 4. Roblox content maturity: what a dark ending can carry

### The labels (Roblox help)

| Label | Violence | Blood | Fear | Other |
|---|---|---|---|---|
| Minimal | occasional mild | light unrealistic | occasional mild | |
| Mild | repeated mild | heavy unrealistic | repeated mild | mild crude humour |
| Moderate | moderate | light realistic | moderate | |
| Restricted | strong | heavy realistic | | 18+ only |

https://en.help.roblox.com/hc/articles/8862768451604

### Who can reach the game (new since 2026)

- **Account types by age.** Roblox Kids (5–8) sees only Minimal or Mild games that pass selection. Roblox Select (9–15) sees games up to Moderate that pass. Sensitive-issue games are excluded by default. https://about.roblox.com/newsroom/2026/04/introducing-roblox-kids-and-select-accounts , https://create.roblox.com/docs/production/publishing/kids-and-select
- **New games start 16+ only.** A new game must reach "100 unique plays by highly engaged age-checked users within a 60-day window". It also needs a safety review before under-16s can see it. https://create.roblox.com/docs/production/publishing/kids-and-select
- **Creator requirements.** An age-checked, verified account, 2-Step Verification, and either a fee or 2+ months of Premium/Plus. https://create.roblox.com/docs/production/publishing/kids-and-select
- **IARC deadline.** Kids and Select games without IARC ratings by 26 Jan 2027 may be removed from the Australian catalogue. https://create.roblox.com/docs/production/promotion/content-maturity
- **Labels are enforced.** A mislabeled game can lose its label, which cuts out under-13s. Repeat offences can cut visibility or suspend the account. https://devforum.roblox.com/t/updates-to-content-maturity-and-compliance-moderation-policies/3709028
- **Moderators read it inconsistently.** Developers there say blood or dead bodies pushed games from 9+ to 13+. Those are user reports, not policy. https://devforum.roblox.com/t/updates-to-content-maturity-and-compliance-moderation-policies/3709028

### How violence, fear and death are defined

- **Violence.** "Unrealistic" examples: characters poofing into smoke. "Realistic" examples: characters reacting to pain, realistic blood and wounds. https://create.roblox.com/docs/en-us/production/promotion/experience-guidelines
- **Fear.** "Scary" means non-realistic monsters, mild tension, ominous music. "Horrifying" means jumpscares, sustained tension, open wounds. Frequent fear pushes the rating up. https://create.roblox.com/docs/en-us/production/promotion/experience-guidelines
- **Death.** Death is not its own category. It shows up as an example of implied content: "characters talking about violent conflict or death". https://create.roblox.com/docs/en-us/production/promotion/experience-guidelines
- **Sensitive issues.** Games whose *primary* theme is a sensitive issue are 16+. https://create.roblox.com/docs/en-us/production/promotion/experience-guidelines
- **"Sensitive issues" means polarised social topics.** It covers social topics with a polarised viewpoint, not fictional death. https://massivelyop.com/2025/08/08/roblox-unveils-a-sensitive-issues-tag-that-lets-users-self-identify-games-with-a-polarized-viewpoint-on-social-topics/ **[unverified: from the search result title only]**
- **A precedent.** Piggy, with infection, death, jumpscares and weapons, is described as rated 9+. That is a third-party parent guide, not Roblox. https://screenwiseapp.com/guides/the-ultimate-guide-to-roblox-piggy-age-ratings

**Reading for Familiar [inference]:**

- The hero "consumed in a flash", seen as light and dissolution with no body, wound or pain reaction, fits **unrealistic violence plus mild/moderate fear**. A Mild or Moderate label is plausible.
- Risks that push the rating up:
  - Prague's **Dark + Blood** theme (Hellsing, Tokyo Ghoul, Infinity Castle) if blood looks realistic.
  - Revenants used as jumpscares.
  - The ending's tearing shown as people in pain.
- **Aim for Mild. Accept Moderate** (it keeps ages 9–15 and loses only Kids, 5–8).
- The bigger practical gate is the **16+-only launch window**. Familiar's first audience will be older players and the 100 engaged age-checked plays. Plan a 16+ playtest push before counting on kids.

---

## 5. First-session hook and time to first catch

- **Roblox's own guidance.** Interest is decided "within minutes". Teach both what to do and *why*. Keep early level thresholds low, and end onboarding with "a moment of joy". https://create.roblox.com/docs/production/game-design/onboarding
- **Points of interest go near spawn.** Players who are "stuck in the middle of nowhere" leave. https://gamedeveloper.com/design/what-one-developer-learned-about-creating-immersive-environments-from-roblox
- **New-user session length is the early warning.** Seconds of new-user session time predict D1. https://devforum.roblox.com/t/analytics-new-user-first-session-retention-new-and-returning-users/2890832
- **Familiar's opening is long.** The current City 1 script has **9 scenes before the first bind** (class photo, invisible trend, gate, the parent's house, patch day, the tutorial battle as the parent, the havoc montage, the broadcast, the booth). The bind comes at scene 10. Character creation asks for **three** characters. (canon: /tmp/story/canon.md, "City 1 event script")
- **[inference]** At a 6.6-minute median session, many players will leave before scene 10. The canon already parks "opening length (time to first bind)" for review. This research says to review it now.
- **No public time-to-first-catch number.** I found no published figure for Roblox monster-catchers. **[gap]** Loomian Legacy and Brick Bronze are the obvious places to measure it by hand.
- **Loomian Legacy's opening.** It starts with a mystery: a rainstorm, and a rock whose text rearranges, then shatters. The player gets the first Loomian to go after the pieces. https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/LoomianLegacy
- **Gaps in that source.** The page does not say how many minutes this takes, and it describes no dark turns or deaths. https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/LoomianLegacy

---

## Implications for Familiar (recommendations)

1. **Make the prologue (scenes 1–10) a solo place.** Teleport each new player into it alone, then into the shared Reykjavík server after the starter bind. "You can't see the characters" cannot hold in a server full of other players' familiars. Phasing shows that rule-breaking world states must be split off.

2. **Hit three checkpoints.**
   - A player-controlled action within 60 seconds.
   - The tutorial battle (as the parent) by about 3 minutes.
   - The first bind by about 7–8 minutes, before the 6.6-minute median session runs out.

   To get there:
   - Cut scenes 3–4 into one beat at the school gate.
   - Make scenes 7–9 a single skippable montage of 30 seconds or less, with the Champion's broadcast line as a voice-over.
   - Give the player something to do in scene 2, such as dodging scorch marks from the invisible battle.

3. **Let players keep the default friends.** Character creation stays the class photo, but designing Sól and Kári gets a "keep defaults / randomise" button. Kári's default already copies your look, so the defaults lose nothing. Three full editors in minute 1 is the worst place for friction.

4. **Close every in-game spoiler channel.** Kári is player-designed, so to other players a post-game Kári is just another custom avatar. The ending leaks only through what the game shows about them:
   - Nameplates and titles show no story state (no "Champion", no "post-game").
   - The **familiar-you** follower is visible only to its owner.
   - Familiar-you cannot be traded, cannot be sent into PvP, and cannot appear in battle previews against players who haven't finished.
   - Post-game-only areas (Loch Ness) are per-player, hidden from those who haven't unlocked them.

5. **Keep each player's own look on other screens.** **[inference]** Other players always see your avatar as your class-photo self. The post-game switch to Kári then happens only on your own client, and nobody nearby sees "that player became their rival".

6. **Design for being spoiled, because you will be.** Most players won't reach the ending, and the twist will be on YouTube in days. Twist stories even tested better spoiled. Put the effort into a second reading: the true lines and clues in plain sight (the static, the shelter, the lagoon). Players who already know should enjoy spotting them. Don't build secrecy systems.

7. **Treat song titles and asset names as spoilers.** Name nothing "Shutdown", "Your Death" or "Familiar You" in the soundtrack or anything the client can read. Players will datamine. Store post-game scripts on the server and send them only to the client that unlocks them.

8. **Run every story scene as a client-side scene.**
   - Hide other characters for the scene's length.
   - Lock the camera.
   - Stage it inside walls or behind doors, so others outside don't see your NPCs talking to empty air.

   This is the Wrathgate edge leak and the unanswered DevForum question, solved by hiding.

9. **Dialogue budget.**
   - Box length: 15 words or fewer.
   - First-hour scenes: 6 boxes or fewer.
   - Big beats: 10 boxes or fewer.
   - Every scene skippable, followed by a one-line recap card ("Kári took the next starter.").
   - Never block skipping.
   - Plain `TextLabel`s for auto-translation.

10. **Put clues on screen, not in text.** Each city's planted clue must read with the sound off and no text:
    - The device's static grows each city (removal-style foreshadowing).
    - The lagoon visibly ices over near the arena.
    - Shelter doors only ever open inward.
    - Beasts walk a straight line across the map.
    - Fray seams on the world map point to the summit.

    Each must have "a reason to exist even if players aren't present". Highlight only a few, so players learn the highlight means it matters.

11. **Give each city one wordless beat with a 20-second limit.** The player is controlling the character or the camera while it plays. Examples: Kári turning cold shown as Kári mirroring your idle pose, then breaking it; the node humming under glass. This is the Destiny 2 approach, and it suits a team that can't voice much.

12. **Keep the ending inside Mild/Moderate.** The hero dissolves into light and threads, with no body, pain reaction or blood. The tearing is shown on the city, not on people in pain. Prague's Blood type is styled as dark-red mist and thread, never realistic blood. Revenants never jumpscare. Then answer the questionnaire honestly (fear: moderate; violence: unrealistic). A wrong label costs the under-13 audience.

13. **Plan launch around the 16+ evaluation window.** The first players will be age-checked 16+. Recruit the 100 engaged plays deliberately (DevForum, Discord) before expecting Select (9–15) traffic. Line up the IARC rating before the January 2027 deadline.

14. **Track funnel events per scene.** Use one event per prologue scene, plus "first bind", "first rival battle" and "badge 1". Watch new-user retention at 5 minutes. Cut whichever scene sees the biggest drop. This is the onboarding funnel Roblox recommends, not guesswork.

15. **Ask in-game, once, for spoiler politeness, and expect nothing from it.** Show a one-line card at the credits: "Kári's story is yours now. Let your friends find it themselves." Even Square Enix could only ask, so treat this as goodwill, not protection.

---

### Gaps and caveats

- I found no published time-to-first-catch or D1 figures for Roblox monster-catchers (Loomian Legacy, Brick Bronze). Measure them by hand.
- The Roblox maturity docs don't map death or character loss to a tier. The Mild/Moderate reading above is my inference from the violence and fear examples.
- The reading speeds are oral rates for US students. Silent reading on a phone, in a second language, will differ.
- The spoiler study tested short prose, not a 20-hour game.
