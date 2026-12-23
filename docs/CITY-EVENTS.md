# City event fields

The fields a city event in `data/wiki.json` can hold. Read this before you edit events.

Events may carry `when`, `where`, `who` and `lines` ([speaker, line]). City 1 events also carry the game's story fields: `id` (flag + scene id), `needs` (flags first), `goal` (quest tracker line), `target` (Studio part name), `mark` (another Studio part the marker points at instead; the scene still starts at `target`), `sets` (extra flags), `steps` ([{goal, target}] before the target), `battle` ({trainer, at}: a trainer battle after line `at`, the rest plays after a win), `pick` ({at, level}: starter pick after line `at`), `tutorial` ({at, party, foe}: a battle with a set party vs a story-only foe), `gives` ({item: count} on finish), `ice` (arena slide rooms as rows of `# . S E`), `cut` (cutscene steps: camera, actor moves, effects keyed to line counts; format in the game repo's `src/shared/Cutscene.luau`); tools/export-roblox.mjs checks them.
