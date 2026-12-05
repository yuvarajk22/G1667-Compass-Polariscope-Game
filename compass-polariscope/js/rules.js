G.systems.push((s) => {
  if (s.cells[0] <= 0 && s.cells[1] <= 0) return G.lose(s, 'Both battery cells are empty.');
  if (s.bridges.every((b) => b.done) && G.dist(s.rig, s.harbor) <= s.harbor.r) {
    s.mode = 'won';
    s.message = 'Survey complete in ' + s.time.toFixed(1) + ' s.';
  }
});
G.control = () => {
  const p = G.input.pressed, s = G.state;
  if (!s) return;
  if (p.KeyR) G.load(s.level);
  else if (p.Digit1) G.load(0);
  else if (p.Digit2 && G.levels[1]) G.load(1);
  else if ((p.Enter || p.Click) && s.mode === 'won') G.load((s.level + 1) % G.levels.length);
  else if ((p.Enter || p.Click) && s.mode === 'lost') G.load(s.level);
};
G.onStart.push(() => G.load(0));
