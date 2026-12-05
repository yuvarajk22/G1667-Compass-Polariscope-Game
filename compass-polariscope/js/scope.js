G.inits.push((s) => { s.azimuth = 0; });
G.systems.push((s, dt, input) => {
  const k = input.keys;
  const turn = (k.KeyE ? 1 : 0) - (k.KeyQ ? 1 : 0);
  s.azimuth += turn * G.CFG.turnRate * dt + (input.wheel || 0) * 5;
  s.azimuth = G.mod(s.azimuth, 180);
  input.wheel = 0;
});
G.layers.push((ctx, s) => {
  if (!s) return;
  const { x, y } = s.rig, a = s.azimuth * Math.PI / 180;
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(244, 241, 222, 0.5)';
  ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.stroke();
  for (const [off, color] of [[0, '#ef476f'], [Math.PI / 2, '#8ecae6']]) { // crossed filters
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(a + off) * 30, y - Math.sin(a + off) * 30);
    ctx.lineTo(x + Math.cos(a + off) * 30, y + Math.sin(a + off) * 30);
    ctx.stroke();
  }
});
