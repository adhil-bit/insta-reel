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
  const jn = 2.2, p = io(seg(t, 3.4, 5.9)), cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .06 }, dn = t > jn ? (t - jn) * 1.6 : t * .5, day = .5 + .5 * Math.cos(dn * 3.14 * 1.2);
  S.layer(g, cam, .2, () => { S.sky(g, [S.mixCol('#2a2a6b', '#3aa9d0', day), S.mixCol('#7a5a9a', '#93dcea', day), S.mixCol('#f0a07a', '#fff0c4', day)]); const a = dn * 3.77; S.ell(g, 540 + Math.sin(a) * 480, 1000 - Math.cos(a) * 270, 70, 70, '#fff6c8', 0); });
  S.layer(g, cam, .8, () => lake(t, p, { y: 1060 }));
  S.layer(g, cam, 1, () => {
    S.shape(g, () => { g.moveTo(-300, 1590); g.quadraticCurveTo(300, 1530, 640, 1590); g.quadraticCurveTo(1000, 1640, 1500, 1560); g.lineTo(1500, 2600); g.lineTo(-300, 2600); }, '#8a6a45', 10);
    [['uncle', 150, 3], ['ammamma', 400, 5], ['man', 680, 4], ['kid', 920, 6]].forEach(([w, x, s2], i) => { const on = seg(t, 3.8 + i * .3, 4.1 + i * .3); S.person(g, x, 1440, .74, w, { t, seed: s2, exp: on > .5 ? S.mix('shock', 'happy', seg(t, 5, 6) * (w === 'kid' ? 1 : .3)) : 'calm', look: [(540 - x) / 500, -.5], legs: 'stand', R: on > 0 ? [i % 2 ? 180 : 200, L(260, -110, on)] : [120, 260], L: [-120, 260], wear: w === 'uncle' ? { top: '#ff8f2e', top2: '#d86d14' } : {} }); });
  });
  S.tag(g, 'ജൂൺ 2020', 540, 730, seg(t, jn, jn + .3), { size: 84, bg: '#fff', rot: -.03 });
  S.finish(g, t, { vig: .24 });
};
