G.inits.push((s) => {
  s.reefs = s.def.reefs.map((r) => ({ ...r }));
  s.buoys = s.def.buoys.map((b) => ({ ...b, taken: false }));
});
G.systems.push((s) => {
  const rig = s.rig, R = G.CFG.rigRadius;
  for (const reef of s.reefs) {
    const d = G.dist(rig, reef), min = R + reef.r;
    if (d < min && d > 0) { // push the rig back out of the reef
      rig.x = reef.x + (rig.x - reef.x) / d * min;
      rig.y = reef.y + (rig.y - reef.y) / d * min;
    }
  }
  for (const buoy of s.buoys) {
    if (!buoy.taken && G.dist(rig, buoy) < R + 10) {
      buoy.taken = true;
      const low = s.cells[0] <= s.cells[1] ? 0 : 1;
      s.cells[low] = Math.min(100, s.cells[low] + 40);
    }
  }
});
G.layers.push((ctx, s) => {
  if (!s) return;
  ctx.fillStyle = '#7f5539';
  for (const r of s.reefs) { ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 7); ctx.fill(); }
  ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
  for (const b of s.buoys.filter((x) => !x.taken)) {
    ctx.fillStyle = '#80ed99'; ctx.beginPath(); ctx.arc(b.x, b.y, 10, 0, 7); ctx.fill();
    ctx.fillStyle = '#07141f'; ctx.fillText('+', b.x, b.y + 4);
  }
});
