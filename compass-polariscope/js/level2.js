const barrier = [230, 270, 310, 350, 510, 550, 590, 760, 800, 840].map((x) => ({ x, y: 330, r: 22 }));
G.levels[1] = {
  name: 'Level 2: Split Lanes',
  start: { x: 120, y: 330 },
  harbor: { x: 915, y: 330, r: 34 },
  bridges: [
    { x: 280, y: 200, axis: 30 }, { x: 300, y: 465, axis: 105 },
    { x: 540, y: 200, axis: 150 }, { x: 560, y: 465, axis: 60 },
    { x: 760, y: 200, axis: 10 }, { x: 790, y: 465, axis: 135 },
  ],
  storm: { start: -120, speed: 10 },
  reefs: barrier,
  buoys: [{ x: 430, y: 330 }, { x: 675, y: 330 }],
};
