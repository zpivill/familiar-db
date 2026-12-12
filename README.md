# Familiar DB

Team wiki for Familiar. The home page links to the Roster (every character, their types, evolutions, villains, gags and encounter tier, with Types, Anime, Rarity and Stats tabs) and to text pages: Story (the story board), Gameplay, World, Glossary, Art & style and Roadmap.

Every form has its own dex number, Pokémon-style: a base form is #001 and its evolutions are #002, #003, and the next character carries on from there. Numbers go tier by tier (Starters first, Legendaries last, characters with no tier yet at the end), in roster order within a tier, so changing a tier or adding or removing a form shifts the numbers after it.

Live site: https://zpivill.github.io/familiar-db/

## Editing online

1. Ask the repo owner to add you as a collaborator on this repo, then accept the invite from your email or GitHub notifications.
2. Make a token: open https://github.com/settings/tokens/new?scopes=public_repo&description=Familiar%20DB, set Expiration to what you like, and click **Generate token**. Copy it.
3. On the live site, click **Sign in to edit** and paste the token. Your browser remembers it, so you only do this once per browser.

Then:

- Click a picture slot and press Ctrl+V to paste a picture, or drag a picture file onto it.
- Click a character to edit its name, anime, villain or gag tag, encounter tier, its forms and their types.
- Every change saves to this repo as a commit under your name. Pictures show up straight away; other changes reach the live site for everyone within about a minute.

Keep your token private. If it leaks, delete it at https://github.com/settings/tokens.

## Editing on your own computer

Double-click `start.bat` (or run `py serve.py` and open http://localhost:8000). Changes save to `data/characters.json` and pictures to `images/`; commit and push them to publish.

## Character pages

Clicking a character opens its own page (for example `#c/tanjiro`, or `#c/tanjiro/2` for its second form), laid out like a pokemondb entry: picture, familiar data and hidden roles, abilities, base stats, evolution line and moves learned by level, with links to the previous and next dex number. Signed-in editors get an **Edit character** button that opens the editor.

Abilities, roles, stats and moves show as placeholders until they are added to `data/characters.json`. All of these fields are optional:

- On a character: `"abilities": [{ "name": "...", "text": "...", "like": "Intimidate" }, ..., { "name": "...", "text": "...", "hidden": true }]`, up to two plus a hidden one. `like` names the familiar effect it works like, for balancers. A form can have its own `abilities` to override the character's.
- On a character: `"roles": ["Support", "Gimmick"]` and `"roleNote": "..."`: one or two hidden roles saying how the team expects it to be played. Players never see these.
- On each form in `stages`: `"stats": { "vit": 50, "pow": 60, "grd": 50, "ene": 40, "wil": 50, "spe": 65 }` (Vitality, Power, Guard, Energy, Will, Speed), `"level": 16` (the level it evolves into this form), and `"evolve": "..."` for any other way of evolving.
- On each form: `"signature": "move-id"` and `"learn": [{ "lv": 1, "move": "razor-shell", "as": "Water Surface Slash" }, { "lv": "evo", "move": "...", "as": "..." }]`. `as` is the character's own name for a generic move; `"lv": "evo"` means learned on evolving into this form. An off-type move adds `"why"` with the reason from the anime.
- On the character: `"threads": [{ "move": "shadow-ball", "why": "..." }]`, the Move Threads (the game's TMs) it can learn, each with its reason from the anime; `"from": 2` when only form 2 and later can learn it. They are not level-up moves. The 16 Move Threads themselves are `threads` in `data/moves.json` (`no`, `move`, `band`, where it is `found`). Protect is listed on every character except legendaries and mythicals. Character pages list each form's Move Threads, and the simulator (CLI, Simulator page, Battle vs AI, Rust sim) can pick them as one of the four moves; `node sim/cli.mjs ... --no-threads` and the Simulator page's "Move Threads" checkbox run without them. `sim/threads.js` works them out and `node sim/tm-check.mjs` checks them. The plan is in [docs/TM-HM.md](docs/TM-HM.md).

## Moves

`data/moves.json` lists every move, shown on the Moves page (`#moves`). Generic moves have an `id`, plain `name`, `type`, `category` (Physical, Energy or Status), `size` (light, standard, heavy or status), `power`, `accuracy`, `pp`, optional `priority` and `effect`, and `basic: true` if any character can learn it without a new name. Signature moves add `signature: true`, `owner` (character id), `form` (0 for the first form) and `source` (where it comes from in the anime). The Moves page lists every character's name for each generic move, worked out from the learnsets.

## Editing the text pages

Story, Gameplay and the other text pages come from `data/wiki.json`. Each page has a title, a one-line blurb and sections of entries (`t` is the entry's name, `n` its text, `plan: true` marks it as a plan that may change). Only settled things go here, except Design and the Story board, which also track proposals and open plot holes. Edit the file on GitHub (the pencil icon) and the site updates within about a minute.

## Battle vs AI

The **Battle vs AI** page (`#play`) lets you fight the simulator's AI yourself, one turn at a time. Pick singles or duos, the team size, level and Vitality multiplier, then choose each character on your team and the AI's team (or leave a slot on Random), its ability and its four moves; the signature move is always on. In battle, each move shows its type, power, PP, effect, how effective it is against the foe and an estimate of the damage it would do. You can switch, pick a target in duos, undo your last choice, and rematch the same teams. It uses the same engine and AI as the simulator (`sim/play.js`), so every rule and balance change shows up here too.

**Competitive doubles** on the same page plays the competitive format: each side brings 8 (or 10), 6v6 doubles at Lv50 with moves learned up to Lv100, at most one legendary or mythical in the 6, and a draw after 50 turns that counts for nobody. Both brought teams are editable: a team preset (random, a random archetype, or one of the 11 archetypes, which builds 1 setter and 3 abusers carrying the moves the plan needs) and, per character, nature, held item (one of each per team), EVs (66 points, at most 32 per stat) and IVs (0 to 31). Each can stay on **AI pick** (the build the simulator's AI gives it on that team, shown in the boxes), be **Random** (rolled at the start), use a preset (the AI's EV spreads such as Fast attacker or Bulky attacker, or IV presets like 0 Speed for Trick Room), or be typed in. In team preview you pick your 6 in order (the first two open), or let the draft AI suggest a 6 with its reasons; the AI drafts its own 6 against the characters you brought without seeing your builds, and an archetype-built AI team drafts and plays its plan. After the battle starts, "How the AI drafted" shows its reasoning.

## Battle simulator

The **Battle simulator** page (`#sim`) runs AI against AI battles in batches of thousands and reports balance data: win rates per character, ability, move, type and teammate pair, head-to-head matchups, and what share of damage comes from signature moves. Pick one on one, team singles or duos, the number of battles, which tiers and forms take part, and press Run. Battles run in Web Workers in the background (a few thousand a second), and every table can be sorted and downloaded as CSV. **Watch a battle** plays one battle step by step, and **Rules** shows the damage formula, status effects and field effects, plus any move or ability text the simulator can't read yet.

**Team search** (team singles and duos) ranks full teams instead of characters. *Strongest teams* searches over several generations: random teams first, then each generation keeps the best fifth, tries swaps and mixes, and adds fresh teams, with new picks leaning toward characters who are winning. The last generation replays the best 32 teams against each other. *Meta chain* finds the strongest team, then the best counter to it, then the best counter to that one, and so on, and ends with every meta team playing every other one. With bans on, the characters the meta teams pick most sit out each counter round, so niche counters get a chance. Both show a playstyle line for each team, worked out from how it wins (who lands its knockouts, how long its wins take, what it spends its turns on, and what its members share), and the strongest-teams search also lists the most common members of the top teams.

Each character battles with four moves picked from its form's learnset plus its signature, and rolls one of its abilities. With **Training** and **Held items** set to "AI picks", the AI also gives every character EV points (66 in all, at most 32 a stat, +1 per point at level 50), a nature (+10% / −10%), IVs (0 to 31) and one of 18 held items, one of each per team; the **Builds** tab overrides any character's build and shows how each item and nature did. The **Competitive doubles** format puts these together: 6 a side in doubles at level 50 (moves learned up to level 100 kept), AI-trained builds with held items, at most 1 legendary or mythical per team, and a draw at 50 turns that counts as a non-win for both sides. With **Team preview** on (the default), each side brings 10 (or 8) with up to 5 legendaries or mythicals and sees only the other side's characters; its AI guesses their builds, predicts their 6 two levels deep, picks its own 6 (at most 1 legendary or mythical) and openers, and writes its reasoning, shown in Watch a battle. The **Draft** tab shows pick rates, opening rates, win rates when picked and how often the prediction was right. The **Meta** tab sums up how the meta is shaped: the strongest cores (Tailwind, Trick Room, redirection, screens, Helping Hand, fields, type cover), general supports that fit many partners, specific supports that shine with one, niche answers to the most popular characters, which legendary the draft trusts, the best openers, common builds, and with Team search the best and niche brought lists. It downloads as Markdown. Team search then searches over brought 10s. The code lives in `sim/`:

- `sim/rules.js`: the type chart and every number worth tuning (STAB, crit, status strength, battle level, Vitality multiplier), plus EV, nature and IV limits and the held item list.
- `sim/builds.js`: how the AI picks EV presets, natures, IVs and held items for a team.
- `sim/draft.js`: the bring-10 draft AI and its reasoning log.
- `sim/meta.js`: the meta summary on the Meta tab.
- `sim/compile.js`: reads the move effects in `data/moves.json` and the ability texts in `data/characters.json` into rules. A new ability or move written in the same style as the existing ones works without code changes; anything it can't read shows up under Rules.
- `sim/battle.js` (the engine), `sim/ai.js` (the battle AI), `sim/batch.js` (batches and totals), `sim/worker.js` (the Web Worker), `sim/search.js` (team search and meta chains), `sim/page.js` (the page).

From a terminal: `node sim/cli.mjs 5000 duel` runs 5,000 one on one battles (`team`, `duos` or `comp` for the other formats), `node sim/cli.mjs 1 team 7 watch` prints one battle's log (add `--trained --level=50 --size=6` for trained level 50 teams; `node sim/cli.mjs 1 comp 5 watch --draft` prints both sides' draft reasoning), `--search=meta --arch --hp=3` runs a meta chain from the terminal on every core, `node sim/bench.mjs strength` measures the AI, and `node sim/test/mechanics.mjs` checks single rules. See docs/BALANCE.md section 10.

Taking over balancing or AI work? Start with [docs/BALANCE.md](docs/BALANCE.md) (how the simulator, AI, draft and competitive format work, and the design rules for balance changes) and [docs/balance-history.md](docs/balance-history.md) (what has been tried and found).
