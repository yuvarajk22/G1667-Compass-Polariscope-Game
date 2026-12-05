G.systems.push((s, dt) => {
  for (const b of s.bridges) {
    if (b.done) continue;
    const cell = G.scopeCell(s);
    if (b.intensity >= G.CFG.scanThreshold && s.cells[cell] > 0) {
      b.progress = Math.min(1, b.progress + dt / G.CFG.scanTime);
      G.drain(s, cell, G.CFG.scanDrain * dt);
      if (b.progress >= 1) b.done = true;
    } else {
      b.progress = Math.max(0, b.progress - dt * 0.4);
    }
  }
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const b of s.bridges) {
    ctx.fillStyle = '#07141f'; ctx.fillRect(b.x - 30, b.y + 78, 60, 8);
    ctx.fillStyle = '#80ed99'; ctx.fillRect(b.x - 30, b.y + 78, 60 * (b.done ? 1 : b.progress), 8);
    if (!b.done && b.intensity > 0) {
      ctx.fillStyle = '#f4f1de'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(Math.round(b.intensity * 100) + '% light', b.x, b.y - 78);
    }
  }
});
