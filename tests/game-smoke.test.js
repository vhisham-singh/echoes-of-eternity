const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function createGame(initialState = {}, randomValues = [0], rawSave) {
  const nodes = new Map();
  const events = {};
  const rectangles = [];
  const polygons = [];
  const battleMessages = [];
  let frame;
  let reloads = 0;

  function node(id) {
    if (!nodes.has(id)) {
      nodes.set(id, {
        id,
        style: {},
        dataset: {},
        textContent: '',
        innerHTML: '',
        listeners: {},
        addEventListener(type, callback) {
          (this.listeners[type] ||= []).push(callback);
        },
        setPointerCapture() {},
        getContext() {},
        emit(type, event = {}) {
          for (const callback of this.listeners[type] || []) callback(event);
          if (type === 'click' && this.onclick) this.onclick(event);
        },
      });
    }
    return nodes.get(id);
  }

  const directions = ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'].map((key) =>
    Object.assign(node(`move-${key}`), { dataset: { move: key } }),
  );
  const commands = ['attack', 'magic', 'item', 'guard', 'run'].map((key) =>
    Object.assign(node(`command-${key}`), { dataset: { command: key } }),
  );
  node('canvas').getContext = () => ({
    fillStyle: '',
    beginPath() {},
    moveTo() {},
    lineTo() {},
    closePath() {},
    fill() {
      polygons.push(this.fillStyle);
    },
    stroke() {},
    get fillStyle() {
      return this._fillStyle;
    },
    set fillStyle(value) {
      this._fillStyle = value;
    },
    get strokeStyle() {
      return this._strokeStyle;
    },
    set strokeStyle(value) {
      this._strokeStyle = value;
    },
    get lineWidth() {
      return this._lineWidth;
    },
    set lineWidth(value) {
      this._lineWidth = value;
    },
    fillRect(x, y, width, height) {
      rectangles.push({ x, y, width, height, color: this.fillStyle });
    },
  });

  const storage = {
    value: rawSave === undefined ? (Object.keys(initialState).length ? JSON.stringify(initialState) : null) : rawSave,
    getItem() {
      return this.value;
    },
    setItem(key, value) {
      this.value = value;
    },
    removeItem() {
      this.value = null;
    },
  };
  const deterministicMath = Object.create(Math);
  deterministicMath.random = () => randomValues.length ? randomValues.shift() : 0;

  vm.runInNewContext(script, {
    document: {
      getElementById: node,
      querySelectorAll(selector) {
        if (selector === '[data-move]') return directions;
        if (selector === '[data-command]') return commands;
        return [];
      },
    },
    localStorage: storage,
    location: { reload() { reloads++; } },
    addEventListener(type, callback) {
      (events[type] ||= []).push(callback);
    },
    requestAnimationFrame(callback) {
      frame = callback;
    },
    Math: deterministicMath,
    JSON,
    console: { error() {} },
    confirm: () => true,
    setTimeout(callback) {
      const message = nodes.get('battleText')?.textContent || '';
      if (message.includes('attacks for')) battleMessages.push(message);
      callback();
      return 1;
    },
    clearTimeout() {},
  });

  return {
    commands,
    battleMessages,
    events,
    node,
    polygons,
    rectangles,
    storage,
    tick() {
      frame();
    },
    get reloads() {
      return reloads;
    },
  };
}

function key(game, type, value) {
  for (const callback of game.events[type]) {
    callback({
      key: value,
      repeat: false,
      shiftKey: false,
      preventDefault() {},
    });
  }
}

function triggerBattle(game) {
  key(game, 'keydown', 'ArrowUp');
  for (let frame = 0; frame < 11; frame++) game.tick();
  key(game, 'keyup', 'ArrowUp');
  key(game, 'keydown', 'ArrowRight');
  for (let frame = 0; frame < 200; frame++) game.tick();
  key(game, 'keyup', 'ArrowRight');
  key(game, 'keydown', 'ArrowLeft');
  for (let frame = 0; frame < 174; frame++) game.tick();
  key(game, 'keyup', 'ArrowLeft');
  key(game, 'keydown', 'ArrowRight');
  for (let frame = 0; frame < 100 && game.node('battle').style.display !== 'block'; frame++) game.tick();
  key(game, 'keyup', 'ArrowRight');
  assert.equal(game.node('battle').style.display, 'block');
}

function winBattleWithAttacks(game) {
  for (let turn = 0; turn < 4 && game.node('battle').style.display === 'block'; turn++) {
    game.commands.find((button) => button.dataset.command === 'attack').emit('click');
  }
  assert.equal(game.node('battle').style.display, 'none');
}

test('completes Chapter I only after a Hollow Wolf victory and Rowan epilogue', () => {
  const blocked = createGame({ px: 375, py: 330, talked: true, quest: 'sigil', battles: 0 });
  blocked.node('touchInteract').emit('click');
  assert.match(blocked.node('dialogue').innerHTML, /Defeat a Hollow Wolf/);

  const game = createGame({
    px: 170, py: 380, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'sigil', talked: true, battles: 0, sigil: false,
  });
  triggerBattle(game);
  winBattleWithAttacks(game);
  assert.match(game.node('quest').textContent, /Return to the ancient well/);

  key(game, 'keydown', 'ArrowRight');
  for (let frame = 0; frame < 47; frame++) game.tick();
  key(game, 'keyup', 'ArrowRight');
  key(game, 'keydown', 'ArrowUp');
  for (let frame = 0; frame < 6; frame++) game.tick();
  key(game, 'keyup', 'ArrowUp');
  game.node('touchInteract').emit('click');
  assert.match(game.node('dialogue').innerHTML, /cast Lumen/);
  key(game, 'keydown', 'Enter');
  game.node('touchLumen').emit('click');
  assert.equal(game.node('mp').textContent, 8);
  game.node('touchInteract').emit('click');
  assert.match(game.node('dialogue').innerHTML, /lift it from the well/);
  key(game, 'keydown', 'Enter');
  assert.equal(game.node('quest').textContent, 'Return to Elder Rowan with the forest sigil.');

  key(game, 'keydown', 'ArrowRight');
  for (let frame = 0; frame < 46; frame++) game.tick();
  key(game, 'keyup', 'ArrowRight');
  key(game, 'keydown', 'ArrowUp');
  for (let frame = 0; frame < 40; frame++) game.tick();
  key(game, 'keyup', 'ArrowUp');
  game.node('touchInteract').emit('click');
  assert.match(game.node('dialogue').innerHTML, /first step of your journey/);
  key(game, 'keydown', 'Enter');

  const saved = JSON.parse(game.storage.value);
  assert.equal(saved.quest, 'complete');
  assert.equal(saved.sigil, true);
  assert.equal(saved.level, 2);
  assert.equal(saved.xp, 10);
  assert.equal(game.node('ending').style.display, 'grid');
});

test('supports scaled leveling, saved-game loading, restart, and old save positions', () => {
  const game = createGame({
    px: 170, py: 380, hp: 50, mp: 21, xp: 50, gold: 25, level: 4,
    potions: 3, quest: 'sigil', talked: true, battles: 1, sigil: false,
  });
  triggerBattle(game);
  winBattleWithAttacks(game);
  assert.equal(game.node('level').textContent, 5);
  assert.equal(game.node('maxhp').textContent, 56);
  assert.equal(game.node('maxmp').textContent, 24);
  assert.equal(game.node('hp').textContent, 56);
  assert.equal(game.node('mp').textContent, 24);

  game.node('load').emit('click');
  assert.equal(game.reloads, 1);

  const completed = createGame({ quest: 'complete', level: 5, battles: 4, gold: 90 });
  assert.equal(completed.node('ending').style.display, 'grid');
  completed.node('newGame').emit('click');
  assert.equal(completed.storage.value, null);
  assert.equal(completed.node('level').textContent, 1);
  assert.match(completed.node('quest').textContent, /Find Elder Rowan/);
  assert.equal(completed.node('ending').style.display, 'none');

  const legacy = createGame({ px: 688, py: 612 });
  assert.equal(legacy.node('canvas').dataset.playerY, 612);
});

test('recovers from a corrupt local save through the New Journey menu action', () => {
  const game = createGame({}, [0], '{not-json');
  assert.match(game.node('toast').textContent, /could not be loaded/);
  key(game, 'keydown', 'Escape');
  game.node('restart').emit('click');
  assert.equal(game.storage.value, null);
  assert.equal(game.node('level').textContent, 1);
  assert.match(game.node('quest').textContent, /Find Elder Rowan/);
});

test('touch movement stops on release and the touch menu remains usable', () => {
  const game = createGame();
  const right = game.node('move-ArrowRight');
  const playerX = () => Number(game.node('canvas').dataset.playerX);
  const initialX = playerX();

  let prevented = false;
  right.emit('pointerdown', { preventDefault() { prevented = true; }, pointerId: 1 });
  game.tick();
  const movedX = playerX();
  right.emit('pointerup');
  game.tick();

  assert.equal(prevented, true);
  assert.equal(movedX, initialX + 3);
  assert.equal(playerX(), movedX);
  game.node('touchMenu').emit('click');
  assert.equal(game.node('menu').style.display, 'grid');
});

test('player movement is blocked by house walls and tree trunks', () => {
  const treeGame = createGame({ px: 170, py: 370 });
  const playerX = (game) => Number(game.node('canvas').dataset.playerX);
  const treeStart = playerX(treeGame);
  key(treeGame, 'keydown', 'ArrowRight');
  for (let frame = 0; frame < 20; frame++) treeGame.tick();
  key(treeGame, 'keyup', 'ArrowRight');
  assert.ok(playerX(treeGame) > treeStart);
  assert.ok(playerX(treeGame) <= treeStart + 13);

  const houseGame = createGame({ px: 500, py: 370 });
  const houseStart = playerX(houseGame);
  key(houseGame, 'keydown', 'ArrowRight');
  for (let frame = 0; frame < 30; frame++) houseGame.tick();
  key(houseGame, 'keyup', 'ArrowRight');
  assert.ok(playerX(houseGame) > houseStart);
  assert.ok(playerX(houseGame) <= houseStart + 60);
});

test('magic, Potions, and escape preserve battle resource rules', () => {
  const mage = createGame({
    px: 170, py: 380, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'sigil', talked: true, battles: 0,
  });
  triggerBattle(mage);
  mage.commands.find((button) => button.dataset.command === 'magic').emit('click');
  assert.equal(mage.node('mp').textContent, 6);
  mage.commands.find((button) => button.dataset.command === 'magic').emit('click');
  assert.equal(mage.node('mp').textContent, 0);
  assert.equal(mage.node('battle').style.display, 'none');

  const healer = createGame({
    px: 170, py: 380, hp: 30, mp: 12, xp: 0, gold: 25, level: 2,
    potions: 1, quest: 'sigil', talked: true, battles: 0,
  });
  triggerBattle(healer);
  healer.commands.find((button) => button.dataset.command === 'item').emit('click');
  assert.equal(healer.node('potions').textContent, 0);
  assert.equal(healer.node('maxhp').textContent, 38);
  assert.equal(healer.node('hp').textContent, 31);

  const runner = createGame({
    px: 170, py: 380, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'sigil', talked: true, battles: 0,
  }, [0, 0.25]);
  triggerBattle(runner);
  runner.commands.find((button) => button.dataset.command === 'run').emit('click');
  assert.equal(runner.node('battle').style.display, 'none');
  assert.equal(runner.node('gold').textContent, 25);
});

test('Guard halves exactly the next enemy attack and does not persist between turns', () => {
  const guarded = createGame({
    px: 170, py: 380, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'sigil', talked: true, battles: 0,
  }, [0, 0.8, 0.8]);
  triggerBattle(guarded);
  guarded.commands.find((button) => button.dataset.command === 'guard').emit('click');
  assert.equal(guarded.node('hp').textContent, 27);
  assert.ok(guarded.battleMessages.some((message) => /Ari guards! Hollow Wolf attacks for 5 damage/.test(message)));
  guarded.commands.find((button) => button.dataset.command === 'attack').emit('click');
  assert.equal(guarded.node('hp').textContent, 18);
  assert.ok(guarded.battleMessages.some((message) => /Hollow Wolf attacks for 9 damage/.test(message)));
});

test('the open world follows Ari, changes regions, and allows camera rotation', () => {
  const game = createGame();
  assert.equal(game.node('canvas').dataset.zone, 'Willowbrook');
  assert.ok(game.polygons.filter((color) => color === '#ad9563').length >= 15);
  key(game, 'keydown', 'ArrowDown');
  for (let frame = 0; frame < 60; frame++) game.tick();
  key(game, 'keyup', 'ArrowDown');
  key(game, 'keydown', 'ArrowRight');
  for (let frame = 0; frame < 240; frame++) game.tick();
  key(game, 'keyup', 'ArrowRight');
  assert.ok(Number(game.node('canvas').dataset.playerX) > 760);
  assert.equal(game.node('canvas').dataset.zone, 'Whisperwood');
  key(game, 'keydown', 'e');
  game.tick();
  assert.equal(Number(game.node('canvas').dataset.cameraAngle), Math.PI / 2);
  game.node('rotateLeft').emit('click');
  game.tick();
  assert.equal(Number(game.node('canvas').dataset.cameraAngle), 0);
});

test('regional exploration introduces region-specific enemies', () => {
  const game = createGame({
    px: 1570, py: 760, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'sigil', talked: true, battles: 0,
  });
  assert.equal(game.node('canvas').dataset.zone, 'Runestone Reach');
  triggerBattle(game);
  assert.match(game.node('enemyName').textContent, /Stone Warden/);
});

test('Lumen awakens the sigil and the optional Runestone Beacon', () => {
  const well = createGame({
    px: 375, py: 330, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'sigil', talked: true, battles: 1, sigil: false,
  });
  well.node('touchLumen').emit('click');
  assert.equal(well.node('mp').textContent, 8);
  const savedWell = JSON.parse(well.storage.value);
  assert.equal(savedWell.sigilAwakened, true);
  well.node('touchInteract').emit('click');
  assert.match(well.node('dialogue').innerHTML, /lift it from the well/);

  const beacon = createGame({
    px: 1570, py: 760, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'elder', talked: false, battles: 0, sideQuest: 'beacon',
  });
  beacon.node('touchLumen').emit('click');
  assert.equal(beacon.node('mp').textContent, 8);
  assert.equal(beacon.node('gold').textContent, 45);
  assert.equal(beacon.node('xp').textContent, 10);
  assert.equal(JSON.parse(beacon.storage.value).beaconAwakened, true);
});

test('Ranger Nemi offers and records the optional beacon quest', () => {
  const ranger = createGame({
    px: 1080, py: 540, hp: 32, mp: 12, xp: 0, gold: 25, level: 1,
    potions: 3, quest: 'complete', talked: true, battles: 1, sigil: true,
  });
  ranger.node('touchInteract').emit('click');
  assert.match(ranger.node('dialogue').innerHTML, /Runestone Beacon/);
  key(ranger, 'keydown', 'Enter');
  assert.match(ranger.node('sideQuest').textContent, /Reach Runestone Reach/);
  assert.equal(JSON.parse(ranger.storage.value).sideQuest, 'beacon');
});
