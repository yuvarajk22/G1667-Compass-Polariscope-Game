G.layers.push((ctx) => {
  ctx.fillStyle = '#0d2b3e';
  ctx.fillRect(0, 0, G.W, G.H);
  ctx.strokeStyle = 'rgba(214, 190, 140, 0.13)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= G.W; x += 60) { ctx.beginPath(); ctx.moveTo(x, G.TOP); ctx.lineTo(x, G.H); ctx.stroke(); }
  for (let y = G.TOP; y <= G.H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(G.W, y); ctx.stroke(); }
  // compass rose rhumb lines
  for (let a = 0; a < 16; a++) {
    ctx.beginPath(); ctx.moveTo(880, 520);
    ctx.lineTo(880 + Math.cos(a * Math.PI / 8) * 900, 520 + Math.sin(a * Math.PI / 8) * 900);
    ctx.stroke();
  }
});
