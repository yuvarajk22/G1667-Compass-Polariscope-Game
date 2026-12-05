// Level 2: magnetic declination shifts every few seconds and rotates unsurveyed stress axes.
G.levels[1].shift = { every: 12, degrees: 25 };
G.inits.push((s) => { s.nextShift = s.def.shift ? s.def.shift.every : Infinity; s.flash = 0; });
G.systems.push((s, dt) => {
  s.flash = Math.max(0, s.flash - dt);
  if (s.time < s.nextShift) return;
  s.nextShift += s.def.shift.every;
  s.flash = 0.8;
  for (const b of s.bridges) if (!b.done) b.axis = G.mod(b.axis + s.def.shift.degrees, 180);
});
G.layers.push((ctx, s) => {
  if (!s || !s.def.shift || s.mode !== 'play') return;
  ctx.textAlign = 'center'; ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = '#c77dff';
  ctx.fillText('Declination shift in ' + Math.max(0, Math.ceil(s.nextShift - s.time)) + ' s', 480, 92);
  if (s.flash > 0) {
    ctx.fillStyle = 'rgba(199, 125, 255, ' + s.flash * 0.3 + ')';
    ctx.fillRect(0, G.TOP, G.W, G.H - G.TOP);
  }
});
