G.inits.push((s) => { s.rig = { ...s.def.start, dashing: false }; });
G.systems.push((s, dt, input) => {
  const k = input.keys;
  let dx = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);
  let dy = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0);
  const len = Math.hypot(dx, dy);
  const wantsDash = (k.ShiftLeft || k.ShiftRight || k.Space) && len > 0;
  s.rig.dashing = wantsDash && (!G.canDash || G.canDash(s));
  if (!len) return;
  const v = (s.rig.dashing ? G.CFG.dashSpeed : G.CFG.speed) * dt / len;
  const r = G.CFG.rigRadius;
  s.rig.x = G.clamp(s.rig.x + dx * v, r, G.W - r);
  s.rig.y = G.clamp(s.rig.y + dy * v, G.TOP + r, G.H - r);
});
G.layers.push((ctx, s) => {
  if (!s) return;
  const { x, y, dashing } = s.rig;
  ctx.fillStyle = dashing ? '#ffd166' : '#f4f1de';
  ctx.beginPath(); ctx.arc(x, y, G.CFG.rigRadius, 0, 7); ctx.fill();
  ctx.strokeStyle = '#e07a5f'; ctx.lineWidth = 3; ctx.stroke();
});
