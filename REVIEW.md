# Review and learning guide

Use this guide to review Chapter I and provide concrete user criteria for future updates.

## Suggested playtest

1. Open the game, follow the eastbound trail from Willowbrook with WASD or the arrow keys, and rotate the view with Q/E; on touch screens, try the on-screen controls.
2. Find Elder Rowan and interact with Space or Enter, or tap Interact on a touch device.
3. Walk around to encounter and defeat a Hollow Wolf; check that Ari's XP and the quest journal update.
4. Try each battle command: Fight, Magic, Item, and Run.
5. Use Guard, then verify the next enemy hit is reduced and a later hit returns to normal damage.
6. Try the ancient well before winning a battle, then return after victory and cast Lumen to awaken the runes before recovering the sigil.
7. Return the sigil to Rowan and verify the chapter-ending screen appears.
8. Explore Whisperwood, find Ranger Nemi, accept the beacon task, and use Lumen at the Runestone Beacon.
9. Save, refresh the page, choose Load Game, and check whether your progress is retained.

## Feedback template

- Browser/device:
- What I tried:
- Expected result:
- Actual result:
- Steps to reproduce (if reporting a bug):
- Priority: low / medium / high
- Suggested change or acceptance criteria:

## Learning prompts

- Find the canvas drawing function and identify how the player and village are rendered.
- Find the keyboard event handlers and trace how movement is applied.
- Follow a combat action through enemy damage, enemy turn, and battle completion.
- Find how game state is stored and restored from local storage.
- Suggest one change to the battle balance and describe how you would verify it.

## Initial review checklist

- [ ] Controls and objectives are understandable without outside instructions.
- [ ] Dialogue and menu text remain readable at browser zoom and on narrow screens.
- [ ] All battle actions produce clear feedback.
- [ ] HP/MP and inventory remain valid after victory, defeat, and reload.
- [ ] Quest progression can be completed in the intended order.
- [ ] The sigil stays guarded until Ari wins a Hollow Wolf battle, and quest XP can trigger a level-up.
- [ ] Returning the sigil to Rowan completes the chapter and the ending screen supports continue or restart.
- [ ] XP, HP, MP, and enemy difficulty scale correctly through level 5.
- [ ] Camera follows Ari through all four regions, and keyboard/touch rotation stays responsive.
- [ ] Regional enemies, Ranger Nemi, and the Lumen-powered beacon quest can be found and completed.
- [ ] The road visibly connects Willowbrook to the new regions and remains traversable after camera rotation.
- [ ] Load Game restores the saved checkpoint; New Journey clears it and resets the game.
- [ ] Player movement is blocked by house walls and tree trunks without blocking the roads or quest locations.
- [ ] Keyboard focus and button interaction are usable.
- [ ] Touch movement releases cleanly when a direction button is lifted or interrupted, and the touch Menu button opens the menu.
- [ ] The isometric world and battle scenes remain readable on desktop and touch screens.
- [ ] `node --test tests/game-smoke.test.js` passes before publishing.
- [ ] A tester's browser/device and reproduction steps are captured with each issue.
