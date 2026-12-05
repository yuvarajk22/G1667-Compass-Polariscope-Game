// Crossed polarisers over a stressed solid: I = sin^2(2 * (filter - stressAxis)).
// Dark when aligned with the axis, brightest at 45 degrees to it.
G.intensity = (azimuth, axis) => Math.sin(2 * (azimuth - axis) * Math.PI / 180) ** 2;
G.inRange = (s, b) => G.dist(s.rig, b) <= G.CFG.scanRange;
G.systems.push((s) => {
  for (const b of s.bridges) b.intensity = G.inRange(s, b) ? G.intensity(s.azimuth, b.axis) : 0;
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const b of s.bridges) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.fillStyle = 'rgba(190, 230, 255, 0.16)';
    ctx.strokeStyle = b.done ? '#80ed99' : 'rgba(210, 240, 255, 0.7)';
    ctx.lineWidth = 2;
    ctx.fillRect(-26, -70, 52, 140); ctx.strokeRect(-26, -70, 52, 140);
    const glow = b.done ? 1 : b.intensity;
    if (glow > 0.02) {
      ctx.beginPath(); ctx.rect(-26, -70, 52, 140); ctx.clip();
      ctx.rotate(b.axis * Math.PI / 180);
      ctx.globalAlpha = glow; ctx.lineWidth = 3;
      const colors = ['#ffd166', '#ef476f', '#8338ec', '#3a86ff', '#06d6a0'];
      for (let i = -9; i <= 9; i++) {
        ctx.strokeStyle = colors[G.mod(i, 5)];
        ctx.beginPath(); ctx.moveTo(-90, i * 10);
        ctx.quadraticCurveTo(0, i * 10 + 14, 90, i * 10); ctx.stroke();
      }
    }
    ctx.restore();
  }
});
