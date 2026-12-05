G.load = function (index) {
  G.state = { level: index, def: G.levels[index], mode: 'play', time: 0, message: '' };
  G.inits.forEach((init) => init(G.state));
};
G.step = function (dt, input) {
  const s = G.state;
  if (!s || s.mode !== 'play') return;
  s.time += dt;
  for (const system of G.systems) {
    system(s, dt, input);
    if (s.mode !== 'play') break;
  }
};
G.start = function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  G.onStart.forEach((fn) => fn(canvas));
  canvas.focus();
  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (G.control) G.control();
    G.step(dt, G.input || { keys: {} });
    ctx.clearRect(0, 0, G.W, G.H);
    G.layers.forEach((draw) => draw(ctx, G.state));
    if (G.input) G.input.pressed = {};
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
if (typeof document !== 'undefined') window.addEventListener('load', () => G.start());
