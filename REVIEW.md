# Review and learning guide

Use this guide to review Chapter I and provide concrete user criteria for future updates.

## Suggested playtest

1. Open the game and move around with WASD or the arrow keys; on a touch device, try the on-screen directional pad.
2. Find Elder Rowan and interact with Space or Enter, or tap Interact on a touch device.
3. Walk around to encounter and defeat a Hollow Wolf; check that Ari's XP and the quest journal update.
4. Try each battle command: Fight, Magic, Item, and Run.
5. Try the ancient well before winning a battle, then return after victory to recover the sigil and confirm the level-up reward.
6. Save, refresh the page, and check whether your progress is retained.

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
- [ ] Keyboard focus and button interaction are usable.
- [ ] Touch movement releases cleanly when a direction button is lifted or interrupted, and the touch Menu button opens the menu.
- [ ] The world and battle scenes keep their 3:2 pixel-art framing on desktop and touch screens.
- [ ] A tester's browser/device and reproduction steps are captured with each issue.
