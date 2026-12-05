G.input = { keys: {}, pressed: {}, wheel: 0, click: null };
G.onStart.push((canvas) => {
  const block = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'];
  window.addEventListener('keydown', (e) => {
    if (block.includes(e.code)) e.preventDefault();
    if (!e.repeat) G.input.pressed[e.code] = true;
    G.input.keys[e.code] = true;
  });
  window.addEventListener('keyup', (e) => { G.input.keys[e.code] = false; });
  window.addEventListener('blur', () => { G.input.keys = {}; });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    G.input.wheel += Math.sign(e.deltaY);
  }, { passive: false });
  canvas.addEventListener('mousedown', () => { canvas.focus(); G.input.pressed.Click = true; });
});
