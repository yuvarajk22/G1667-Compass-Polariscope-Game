G.layers.push((ctx, s) => {
  if (!s) return;
  ctx.fillStyle = '#07141f'; ctx.fillRect(0, 0, G.W, G.TOP);
  ctx.textAlign = 'left'; ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#d6be8c';
  ctx.fillText(s.def.name, 16, 26);
  ctx.font = '13px sans-serif'; ctx.fillStyle = '#f4f1de';
  const done = s.bridges.filter((b) => b.done).length;
  ctx.fillText('Bridges ' + done + '/' + s.bridges.length + '   Azimuth ' + Math.round(s.azimuth) + '°', 16, 50);
  s.cells.forEach((charge, i) => {
    const x = 340 + i * 190;
    ctx.fillStyle = '#f4f1de';
    ctx.fillText('Cell ' + 'AB'[i] + (i === s.active ? ' : DASH' : ' : SCOPE'), x, 26);
    ctx.strokeStyle = i === s.active ? '#ffd166' : '#8ecae6'; ctx.lineWidth = 2;
    ctx.strokeRect(x, 36, 160, 16);
    ctx.fillStyle = charge < 25 ? '#ef476f' : '#80ed99';
    ctx.fillRect(x + 2, 38, 156 * charge / 100, 12);
  });
  const next = s.bridges.filter((b) => !b.done).map((b) => b.x);
  const edge = Math.min(s.rig.x, ...next);
  const eta = Math.max(0, (edge - s.stormX) / s.def.storm.speed);
  ctx.fillStyle = eta < 10 ? '#ef476f' : '#c77dff';
  ctx.fillText('Storm hits in ' + Math.ceil(eta) + ' s', 750, 26);
  ctx.fillStyle = '#8ecae6';
  ctx.fillText('R restart   1/2 level', 750, 50);
});
