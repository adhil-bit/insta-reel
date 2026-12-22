const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const TR = { wear: { hs: 'pony', top: '#e8d9a8', top2: '#c9b67c', legs: '#8a6a45' }, hat: 'sun' }, GRN = '#3fa86c', PNK = '#ff7fb0';
// crater lake seen from the rim. pk 0..1 spread of pink from the left shore; lv water level 0..1
const lake = (t, pk, o = {}) => { const lv = o.lv ?? 1, y = o.y ?? 1130;
  S.shape(g, () => { g.moveTo(-300, y - 130); g.bezierCurveTo(-60, y - 260, 120, y - 190, 260, y - 230); g.bezierCurveTo(420, y - 280, 640, y - 180, 800, y - 240); g.bezierCurveTo(960, y - 290, 1200, y - 190, 1400, y - 160); g.lineTo(1400, 2400); g.lineTo(-300, 2400); g.closePath(); }, '#6f9a58', 10);
  for (let i = 0; i < 16; i++) { const x = -40 + i * 78, yy = y - 150 + Math.sin(i * 2.1) * 24; S.ell(g, x, yy, 44, 36, i % 2 ? '#4f8a4c' : '#3f7a48', 7); }
  S.ell(g, 540, y + 100, 640, 232, '#d9b98a', 10); S.ell(g, 540, y + 100, 560 * (.8 + .2 * lv), 192 * (.76 + .24 * lv), GRN, 9);
  g.save(); g.beginPath(); g.ellipse(540, y + 100, 560 * (.8 + .2 * lv) - 5, 192 * (.76 + .24 * lv) - 5, 0, 0, 7); g.clip(); g.fillStyle = GRN; g.fillRect(-200, y - 200, 1500, 700); if (pk > 0) { g.fillStyle = PNK; g.beginPath(); const e = L(-120, 1240, pk); g.moveTo(-200, y - 200); for (let q = 0; q <= 20; q++) g.lineTo(e + Math.sin(q * 1.3 + t * 2) * 46, y - 200 + q * 35); g.lineTo(-200, y + 600); g.fill(); }
  for (let i = 0; i < 12; i++) { const x = 60 + (i * 173 + t * 22) % 980, yy = y - 30 + (i * 61) % 260; S.curve(g, [x, yy, x + 36, yy - 11, x + 74, yy], 'rgba(255,255,255,.6)', 7); } g.restore(); };
window.renderFrame = t => {
  const cam = { x: 540, y: 1000, z: 1 + io(seg(t, 0, D)) * .08 };
  S.layer(g, cam, .2, () => { S.sky(g, ['#7a4ab0', '#ff8fa8', '#ffe0a8']); S.ell(g, 540, 830, 110, 110, '#fff3c0', 0); S.glow(g, 540, 830, 420, 'rgba(255,240,180,.8)'); });
  S.layer(g, cam, .7, () => lake(t, 1.05, { y: 1040 }));
  S.layer(g, cam, 1, () => { S.shape(g, () => { g.moveTo(-300, 1590); g.quadraticCurveTo(300, 1530, 640, 1590); g.quadraticCurveTo(1000, 1640, 1500, 1560); g.lineTo(1500, 2600); g.lineTo(-300, 2600); }, '#8a6a45', 10);
    S.person(g, 300, 1330, 1.05, 'maya', { t, seed: 3, ...TR, exp: 'happy', look: [.4, 0], L: [-200, -100 + Math.sin(t * 7) * 24], R: [120, 260], legs: 'stand' });
    S.person(g, 780, 1340, 1.05, 'boy', { t, seed: 5, exp: S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 5)), look: [-.4, 0], R: [130, 250], L: [-80, 170], legs: 'stand', prop: h => { for (const d of [-1, 1]) S.line(h, [[d * 60, 26], [d * 72, 200]], '#e5383b', 24); } }); });
  S.bubble(g, 'പോകുമോ?', 540, 780 + Math.sin(t * 3) * 8, seg(t, .4, .75), { size: 100, bg: '#ffd23f', tx: 120, ty: 170 });
  S.finish(g, t, { vig: .22 });
};
