// Two cells: the ACTIVE cell feeds the dash, the other one feeds the polariscope.
G.inits.push((s) => { s.cells = [100, 100]; s.active = 0; });
G.canDash = (s) => s.cells[s.active] > 0;
G.scopeCell = (s) => 1 - s.active;
G.drain = (s, i, amount) => { s.cells[i] = Math.max(0, s.cells[i] - amount); };
G.systems.push((s, dt, input) => {
  if (input.pressed && input.pressed.KeyX) s.active = 1 - s.active;
  if (s.rig.dashing) G.drain(s, s.active, G.CFG.dashDrain * dt);
});
