const G = {
  W: 960, H: 600, TOP: 70,
  systems: [], layers: [], inits: [], onStart: [], levels: [],
  state: null,
};
G.CFG = {
  speed: 110, dashSpeed: 240, rigRadius: 14,
  turnRate: 70,          // degrees per second
  scanRange: 70, scanTime: 1.6, scanThreshold: 0.92,
  dashDrain: 28, scanDrain: 7,
};
G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
G.dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
G.mod = (v, m) => ((v % m) + m) % m;
