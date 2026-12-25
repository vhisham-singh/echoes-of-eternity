# Echoes of Eternity

**Chapter I: The First Awakening** is a small, original browser RPG prototype with a classic handheld-inspired presentation and turn-based battles.

## Play

Play [Echoes of Eternity — Chapter I](https://vhisham-singh.github.io/echoes-of-eternity/) in a modern browser, or open [`index.html`](index.html) locally. The game uses Canvas and browser local storage; no build tools or runtime dependencies are required.

## Controls

- **WASD / Arrow keys:** Move around Willowbrook
- **Space / Enter:** Talk, examine, and advance dialogue
- **Touch controls:** Use the on-screen directional pad to move, Interact to talk or examine, and Menu to open the menu
- **Esc:** Open or close the menu
- **Shift+S:** Save progress
- **Battle buttons:** Fight, cast Lumen, use a Potion, or attempt to run

Progress is stored locally in the browser. The Save Game menu action stores your current progress on that device.

## Chapter I objective

Meet Elder Rowan, win a battle against a Hollow Wolf, then return to the ancient well to recover the lost forest sigil. Hollow Wolf encounters can occur while exploring after speaking with Rowan.

The village and battle scenes use original pixel art drawn by Canvas and CSS in a 3:2 handheld-game frame.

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
