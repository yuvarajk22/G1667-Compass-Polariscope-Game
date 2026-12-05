G.hint = (s) => {
  const near = s.bridges.find((b) => !b.done && G.inRange(s, b));
  if (near && s.cells[G.scopeCell(s)] <= 0) return 'Scope cell empty. Press X to swap cells.';
  if (near && near.intensity < G.CFG.scanThreshold) return 'Turn the filters (Q/E) until the stress lines are brightest.';
  if (near) return 'Hold steady. Scanning...';
  if (s.bridges.every((b) => b.done)) return 'All bridges surveyed. Sail to the harbor!';
  return 'Sail to the next glass bridge. Dash with Shift, but watch the active cell.';
};
G.layers.push((ctx, s) => {
  if (!s || s.level !== 0 || s.mode !== 'play') return;
  ctx.fillStyle = 'rgba(7, 20, 31, 0.8)'; ctx.fillRect(180, 552, 600, 34);
  ctx.fillStyle = '#f4f1de'; ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(G.hint(s), 480, 574);
});
