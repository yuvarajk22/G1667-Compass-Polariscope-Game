G.levels[0] = {
  name: 'Level 1: Calm Soundings',
  start: { x: 100, y: 330 },
  harbor: { x: 900, y: 330, r: 34 },
  bridges: [
    { x: 270, y: 330, axis: 0 },
    { x: 500, y: 330, axis: 120 },
    { x: 730, y: 330, axis: 70 },
  ],
  storm: { start: -140, speed: 7 },
  reefs: [{ x: 385, y: 250, r: 24 }, { x: 615, y: 420, r: 28 }],
  buoys: [{ x: 615, y: 250 }],
};
G.inits.push((s) => {
  s.bridges = s.def.bridges.map((b) => ({ ...b, progress: 0, done: false, intensity: 0 }));
  s.harbor = s.def.harbor;
});
G.layers.push((ctx, s) => {
  if (!s) return;
  const h = s.harbor;
  ctx.fillStyle = '#d6be8c';
  ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, 7); ctx.fill();
  ctx.fillStyle = '#07141f'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('HARBOR', h.x, h.y + 4);
});
