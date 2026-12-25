# Echoes of Eternity

**Version 1.1.0 — Chapter I: The First Awakening** expands the complete browser RPG chapter into an original, explorable isometric world with regional encounters and field-magic puzzles.

## Play

Play [Echoes of Eternity — Chapter I](https://vhisham-singh.github.io/echoes-of-eternity/) in a modern browser, or open [`index.html`](index.html) locally. The game is a single-player open-world browser RPG with an original isometric scene, roaming encounters, and no runtime dependencies.

## Controls

- **WASD / Arrow keys:** Explore the world
- **Q / E:** Rotate the isometric view
- **F:** Cast Lumen near a rune (4 MP); use Lumen in battle with the Magic command
- **Space / Enter:** Talk, examine, and advance dialogue
- **Touch controls:** Use the directional pad, Interact, Lumen, Rotate View, and Menu buttons
- **Esc:** Open or close the menu
- **Shift+S:** Save progress
- **Menu → Load Game:** Reload the most recently saved checkpoint
- **Battle buttons:** Fight, cast Lumen, use a Potion, Guard against the next hit, or attempt to run

Progress is stored locally in the browser. Use **Save Game** to save a checkpoint and **Load Game** to reload it. **New Journey** in the menu clears the save after confirmation; the ending screen also offers a restart.

## Chapter I objective

Meet Elder Rowan, win a battle against a Hollow Wolf, awaken the well runes with Lumen, recover the forest sigil, and return it to Rowan. Then roam Whisperwood, Runestone Reach, and Moonfall Highlands, find Ranger Nemi, and relight the Runestone Beacon. Follow the old road east between the regions. Encounters change with each region, and Ari grows through Level 5.

The world uses original isometric 3D-style geometry drawn in Canvas; rotate the view as you explore. The eastbound trail connects the village to new regions and landmarks. This is a local single-player game, not an online MMO.

## Development check

With Node.js installed, run `node --test tests/game-smoke.test.js` to check chapter progression, field magic, regional exploration, camera rotation, combat, save controls, and touch movement. No package install is required.

## Review and learning criteria

When reviewing the prototype, consider:

- **Playability:** Can a new player discover the controls, speak to Rowan, complete the objective, and understand when encounters begin and end?
- **Combat balance:** Are enemy damage, Ari's HP/MP, Lumen's cost, Potion healing, rewards, and escape chance fair?
- **Accessibility:** Is text readable, are controls explained, and can important actions be used without relying only on color or timing?
- **Reliability:** Does saving and reloading preserve progress? Do menu, dialogue, battle, victory, and defeat states behave consistently?
- **Mobile usability:** Do the layout and touch controls work on small screens?
- **Learning value:** Can a beginner follow the inline HTML, CSS, and JavaScript and identify where movement, rendering, quests, and combat are implemented?

Please share feedback with steps to reproduce, expected behavior, actual behavior, browser/device, and any suggested adjustment. User criteria should guide future changes; no user-specific criterion has been assumed in this prototype.

## Publishing

The playable site is deployed from the `main` branch with GitHub Pages. Find tagged builds and release notes on the [Releases page](https://github.com/vhisham-singh/echoes-of-eternity/releases).
