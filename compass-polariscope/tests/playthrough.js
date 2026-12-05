// Headless test: an autopilot plays both levels using only game inputs.
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
const ctx = vm.createContext({});
vm.runInContext(files.map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + '\nthis.G = G;', ctx);
const G = ctx.G, DT = 1 / 60;

const routes = [
  [0, 1, 2, 'harbor'],
  [0, [200, 270], [200, 400], 1, [430, 410], [430, 250], 2, [430, 250], [430, 410], 3,
    [675, 410], [675, 250], 4, [675, 250], [675, 410], 5, [900, 420], 'harbor'],
];
function play(level) {
  G.load(level);
  const s = G.state;
  for (const step of routes[level]) {
    for (let i = 0; i < 60 * 60 && s.mode === 'play'; i++) {
      const bridge = typeof step === 'number' ? s.bridges[step] : null;
      if (bridge && bridge.done) break;
      const t = bridge || (step === 'harbor' ? s.harbor : { x: step[0], y: step[1] });
      const keys = {};
      if (!bridge || G.dist(s.rig, t) > 55) {
        if (t.x - s.rig.x > 3) keys.KeyD = true; else if (s.rig.x - t.x > 3) keys.KeyA = true;
        if (t.y - s.rig.y > 3) keys.KeyS = true; else if (s.rig.y - t.y > 3) keys.KeyW = true;
        if (!bridge && step !== 'harbor' && !keys.KeyA && !keys.KeyD && !keys.KeyW && !keys.KeyS) break;
      } else if (bridge.intensity < 0.97) keys.KeyE = true;
      G.step(DT, { keys, pressed: {}, wheel: 0 });
    }
  }
  return s;
}
assert.ok(Math.abs(G.intensity(45, 0) - 1) < 1e-9 && G.intensity(0, 0) === 0, 'optics');
for (const level of [0, 1]) {
  const s = play(level);
  console.log(s.def.name, '->', s.mode, s.message, 'cells', s.cells.map(Math.round));
  assert.strictEqual(s.mode, 'won');
}
G.load(0);
for (let i = 0; i < 60 * 300; i++) G.step(DT, { keys: {}, pressed: {} });
assert.strictEqual(G.state.mode, 'lost', 'idle player must lose');
G.load(0);
assert.strictEqual(G.state.mode, 'play', 'restart');
console.log('All checks passed');
