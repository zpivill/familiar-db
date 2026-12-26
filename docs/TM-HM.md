# TMs and HMs (Move Threads and Field Skills)

The TM/HM system for Familiar, with the parts r has decided marked. **The Move Threads are in the game data** (2026-12-12): `data/moves.json` `threads` and each character's `threads` list in `data/characters.json`; the Roblox export writes them (`MoveThreads.json`, and `threads` on each familiar). **The simulator uses them:** every character can pick its Move Thread moves as one of its four moves in test battles (turn off with `--no-threads` to compare). The game code that uses them (the item, the teach menu, Field Skills, the Move Reminder) is not built yet.

- Every detail (how Pokémon does it, each character's canon reason, all test numbers): [TM-HM-details.md](TM-HM-details.md)
- Who can learn what: the game data (see above), checked by `node sim/tm-check.mjs`. Notes on who can't and why: [tm-hm-proposal.json](tm-hm-proposal.json)

## 1. In short

- **Move Threads** are Familiar's TMs. Each one teaches a move. 16 of them.
- **Field Skills** are Familiar's HMs. You use them outside battle to explore. 6 of them, one per Warden badge.
- **In the story:** a Move Thread only works on a familiar whose anime already shows that move. So it never teaches anything new, it brings out something the character really did.
- **Balance:** characters that are strong for their tier get no Move Threads except Protect. In the battle simulator, Move Threads only made weak characters stronger.

## 2. Decided by r

| Date | Rule |
|---|---|
| 2026-12-09 | **Protect** can be learned by every character except legendaries and mythicals (91 characters). |
| 2026-12-12 | **Names:** Move Thread (TM) and Field Skill (HM). |
| 2026-12-12 | **Move Threads are reusable:** you find each one once and can teach it to any number of familiars. |
| 2026-12-12 | **Field Skills use no move slot.** Each familiar learns **one** Field Skill (one its type allows). Its status screen shows which one. It can be **swapped for free** from the device. |
| 2026-12-12 | **Relearning a forgotten level-up move** costs in-game money, at a person in town (a Move Reminder). Never real money. |

Also part of the plan (proposals, not asked yet): no single-use TMs (TRs), no breeding or egg moves, no move tutors at launch, and Move Threads are never sold for real money.

## 3. How a Move Thread works

Yuta learns the Shadow Ball Move Thread. His move list gains one move, shown under his own name with the general move in brackets:

**Rika's Blast (Shadow Ball)**: Spirit, Energy, 80 power. (Example name.)

Nothing else changes. In battle he still uses 4 moves plus his signature; Rika's Blast is one more move to pick from.

## 4. The 16 Move Threads

Moves get stronger as the story goes on: nothing above 60 power before City 3, and the 120-power move only on the summit road.

| # | Move Thread | Type | What it does | Found in | Who can learn |
|---|---|---|---|---|---|
| 1 | Protect | Neutral | Blocks every move aimed at the user this turn. Likely to fail if used twice in a row. | Hawaii | Everyone except legendaries and mythicals |
| 2 | Flip Turn | Water | Physical 60. The user switches out after hitting. | Reykjavík | Giyu, Murata, Catch the rainbow, SpongeBob, Nessie |
| 3 | Work Up | Neutral | Raises the user's Power and Energy by 1. | Reykjavík | Natsu, Bakugo, Konohamaru, Axel Blaze, Mark Evans |
| 4 | Will-O-Wisp | Fire | Burns the target. | Hawaii | Natsu, Todoroki, Akainu, Hanako-kun, Jiraiya, Soma |
| 5 | Rock Tomb | Earth | Physical 60. Lowers the target's Speed by 1. | Hawaii | Hashirama, Patrick, Onoki, Gilgamesh, Rudo |
| 6 | Helping Hand | Neutral | Duos: the ally's move this turn does 1.5x damage. | Cape Town | Deku, Senku, Mark Evans, Axel Blaze, Shawn Frost, Cole Palmer, Emilia, Kazuma, Nanami, Jiraiya |
| 7 | Substitute | Neutral | Spends 1/4 of max Vitality on a decoy that takes hits for the user. | Akihabara | Minato, Jiraiya, Light Yagami, Johan, Conan, Doraemon, Rimuru |
| 8 | Iron Head | Tech | Physical 80. 30% chance to make the target flinch. | Akihabara | Homura, Shinji, Doraemon, Guts |
| 9 | Ice Beam | Ice | Energy 90. 10% chance to Freeze. | Reykjavík | Brook, Kazuma |
| 10 | Light Screen | Light | Halves Energy damage to the user's team for 5 turns. | Kyoto | Fern, Shinji, Doraemon, Homura |
| 11 | Shadow Ball | Spirit | Energy 80. 20% chance to lower the target's Will by 1. | Kyoto | Yuta, Shinji, Brook, Emilia |
| 12 | Swords Dance | Neutral | Raises the user's Power by 2. | Kyoto | Murata, Inosuke, Brook, Sunraku, Guts, Toga, Sanemi, Arima |
| 13 | Taunt | Dark | The target can only use attacking moves for 3 turns. | Prague | Bakugo, Inosuke, Hisoka, Vegeta, Jinx, Frieza, Gold Ship, Sukuna |
| 14 | Rest | Neutral | Fully heals the user and cures its status, then it Sleeps for 2 turns. | Prague | Ace, Sunthorn Phu, Shinji, Kazuma, Gold Ship, Nanami |
| 15 | Trick Room | Time | Field for 5 turns: slower characters move first. | The summit road | Takemichi, Jotaro, Kurumi, Adam Smasher, Yhwach |
| 16 | Close Combat | Neutral | Physical 120. Lowers the user's Guard and Will by 1. | The summit road | Vegeta, Yuta, Nezuko, Yoruichi, Natsu, David Martinez |

### Who can't learn them, and why

| Move Thread | Too strong | Has it already | Not in their anime |
|---|---|---|---|
| Protect | – | Giyu, Mark Evans | – |
| Flip Turn | Tanjiro | – | Poseidon, Patrick |
| Work Up | Mob, Yamcha, Koby, Mr. Satan | – | Megumin |
| Will-O-Wisp | Escanor, Tsuna | – | Tanjiro, Rengoku, Megumin |
| Rock Tomb | Gyomei | Hanami, Whitebeard, Nijika | – |
| Helping Hand | All Might, Lelouch, Tsuna, Sailor Moon, Tanjiro, Nami, Ryo Yamada, Koby, Hinata, Rengoku, Darkness, Mikasa, Kakashi, Asuna | – | Zenitsu, Megumin |
| Substitute | Sasuke, Goku, Lelouch, Aizen, Kon, Makima | Itachi, Kurumi | – |
| Iron Head | Luffy, Misaka | – | – |
| Ice Beam | Tsuna, Rimuru, Rudeus | – | Shawn Frost, Aqua, Juvia, Fern |
| Light Screen | Rukia, Itachi, Misaka, Mob, Aqua | Gojo, Tatsumaki | – |
| Shadow Ball | Yamamoto, Mahito | Ichigo | – |
| Swords Dance | Levi, Mikasa, Kizaru, Darkness, Dante, Shirou, Inuyasha | – | Rukia |
| Taunt | Dio, Mahito, Escanor, Kenpachi, Gintoki, Aqua, Kon | – | – |
| Rest | Whitebeard, Kaido, Frieren, Aqua | Nessie, Doraemon, Luffy | Megumin, Ainz Ooal Gown |
| Trick Room | – | – | Pucci, Minato, David Martinez |
| Close Combat | All Might, Toriko, Sanji | Seiya, Mr. Satan | Killua |

- **Too strong:** the character is in the top quarter of its tier, so no Move Thread except Protect.
- **Has it already:** the character already has this move, or one that does the same job.
- **Not in their anime:** nothing in their anime fits the move.

## 5. The 6 Field Skills

| Field Skill | Badge | Who can learn it | What it does | What it opens | Who can't |
|---|---|---|---|---|---|
| Crossing | Reykjavík | Water or Ice | Carries you over water, or freezes a path | Water 7's canals, the lagoon, the far side of the Northern Plateau | Hanako-kun, Patrick, Catch the Rainbow |
| Smelt | Hawaii | Fire or Earth | Melts cooled lava, or breaks big rocks | Fire Mountain's upper paths, the sealed forges, crater shortcuts | Megumin, Sun Breathing Tanjiro, Rengoku, Darkness |
| Updraft | Cape Town | Wind familiars that fly in their anime, or Beasts big enough to ride | Flies you between cities you've beaten | Skypiea, fast travel | Recruit Deku (Dark Deku can), Kita, Sunthorn Phu, Konohamaru, Nami (Zeus Nami can), Levi, Mikasa, Usagi, Kon |
| Jack-in | Akihabara | Lightning or Tech | Powers dead doors, lifts and computers | Kith's old server floors, the GeoFront, powered doors in earlier cities | Zenitsu, Melting Bocchi |
| Lantern | Kyoto | Light or Spirit | Lights dark places and shows hidden paths | The Bone-Eater's Well, hidden shrine paths, dark caves | Darkness, Light Yagami |
| Slip | Prague | Dark or Blood | Passes through shadows and red mist | The Infinity Castle, the way down to each city's Knot (sealed until the post-game) | Hinata, Soma |

- Each city's wild areas have that city's types, so you can always catch someone who can learn its Field Skill.
- "Who can't" is from their anime: Patrick won't move, Hanako-kun is stuck to his toilet, Levi and Mikasa need something to hook onto, Rengoku's flames don't really burn. Reasons for each are in the details file.
- **In the story:** each badge looks like a helpful device update from the Ward. The truth: each one opens the next part of the map right when the Ward needs Keepers there.

## 6. What the tests showed

All tests ran in the battle simulator (competitive doubles), on a copy of the data, on 2+ seeds.

- **Move Threads help weak characters only.** Biggest lifts: Arima +7 (Swords Dance), Nanami +4 (Rest), Hisoka +3 (Taunt), Shinji +2 (Iron Head, Shadow Ball). The strongest characters on each list did not get stronger.
- **Protect for everyone** changed no tier's average. The legendaries were the ones that used it most, which is why r left them out.
- **Kept off Move Threads for good:** Recover and other healing, Calm Mind, priority moves, Tailwind, Fake Out, Follow Me, strong spread moves. They made top characters stronger.
- **Trick Room** as a Move Thread does not help Trick Room teams (26.5% without, 24.6% with). It stays only as a move that fits five characters' anime.
- **Flip Turn** needs one more check: the simple battle AI undervalues switching out.
- **Nanami** ends just inside the top quarter of his tier with Rest (within noise). Recheck after the next balance change.

## 7. Still open

- **Where each Move Thread is found:** a first idea is in the table above. It gets decided on each city's page when that city is built.
- **The Move Reminder:** who it is and the price, when the city pages and the money system are designed.
- **After every balance change:** rerun `node sim/tm-check.mjs --ranks=docs/tm-hm-ranks.json` with a new rank snapshot. Characters near the top-quarter line may move on or off the lists.
