G.onStart.push(() => { G.state.mode = 'title'; });
const baseControl = G.control;
G.control = () => {
  const p = G.input.pressed, s = G.state;
  if (s.mode === 'title') { if (p.Enter || p.Click) s.mode = 'play'; return; }
  if (p.KeyP && (s.mode === 'play' || s.mode === 'paused')) s.mode = s.mode === 'play' ? 'paused' : 'play';
  baseControl();
};
G.layers.push((ctx, s) => {
  if (!s || s.mode === 'play') return;
  const text = {
    title: ['COMPASS POLARISCOPE', 'Survey every glass bridge, then reach the harbor before the storm.',
      'Move WASD/Arrows   Rotate Q/E or wheel   Dash Shift/Space   Swap cells X', 'Press Enter or click to start'],
    paused: ['PAUSED', '', '', 'Press P to resume'],
    won: ['VOYAGE CLEAR', s.message, '', 'Enter / click: next level    R: replay'],
    lost: ['SURVEY LOST', s.message, '', 'Enter / click / R: restart'],
  }[s.mode];
  ctx.fillStyle = 'rgba(7, 20, 31, 0.86)'; ctx.fillRect(130, 200, 700, 220);
  ctx.textAlign = 'center';
  text.forEach((line, i) => {
    ctx.fillStyle = i === 0 ? '#ffd166' : '#f4f1de';
    ctx.font = i === 0 ? 'bold 30px sans-serif' : '15px sans-serif';
    ctx.fillText(line, 480, 250 + i * 46);
  });
});
