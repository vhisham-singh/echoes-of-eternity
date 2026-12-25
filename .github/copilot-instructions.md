# Copilot coding instructions

## Project

- This is a static browser RPG prototype in `index.html`.
- The project has no build system, package manager, or runtime dependencies.
- The game uses the Canvas API, vanilla JavaScript, CSS, and browser local storage.
- Keep changes compatible with modern browsers and with opening `index.html` directly.

## Code layout

- Preserve the inline HTML, CSS, and JavaScript structure unless a change clearly requires splitting files.
- Keep game state centralized in the `s` object and persist it through `localStorage`.
- Preserve the existing UI element IDs and `data-command` battle-action pattern.
- Keep keyboard interactions separate from UI interactions where practical.

## Requirements

- Make surgical changes; do not introduce a framework or dependencies.
- Preserve existing controls: WASD/arrow keys for movement, Enter/Space for interaction, Escape for the menu, and Shift+S for saving.
- Preserve and validate quest, battle, inventory, HP/MP, save, load, victory, and defeat behavior.
- Keep the pixel-art visual style and the responsive layout.
- Keep text readable and important actions usable by keyboard and touch.
- Do not store API keys or secrets in this browser-only project.

## Validation

- Review changes against `README.md` and `REVIEW.md`.
- Use a local static server or open `index.html` directly for browser testing.
- Smoke-test movement, dialogue, battles, save/load, quest completion, menu controls, and narrow-screen layout.
