G.inits.push((s) => { s.stormX = s.def.storm.start; });
G.systems.push((s, dt) => {
  s.stormX += s.def.storm.speed * dt;
  if (s.stormX >= s.rig.x) G.lose(s, 'The declination storm swallowed your rig.');
  else if (s.bridges.some((b) => !b.done && s.stormX >= b.x)) {
    G.lose(s, 'The storm blocked an unsurveyed bridge.');
  }
});
G.layers.push((ctx, s) => {
  if (!s || s.stormX <= 0) return;
  ctx.fillStyle = 'rgba(90, 60, 130, 0.55)';
  ctx.fillRect(0, G.TOP, s.stormX, G.H - G.TOP);
  ctx.strokeStyle = '#c77dff'; ctx.lineWidth = 3; ctx.beginPath();
  for (let y = G.TOP; y <= G.H; y += 10) ctx.lineTo(s.stormX + Math.sin(y / 18 + s.time * 5) * 6, y);
  ctx.stroke();
});
G.lose = (s, why) => { s.mode = 'lost'; s.message = why; };
