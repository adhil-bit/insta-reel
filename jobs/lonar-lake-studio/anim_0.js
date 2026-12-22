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
  const pk = 4.05, sh = S.shake(t, pk, 20), p = io(seg(t, pk, pk + .75)), cam = { x: 540 + sh[0], y: 1000 + sh[1], z: 1.02 + io(seg(t, 0, pk)) * .05 + out(seg(t, pk, pk + .4)) * .06 };
  S.layer(g, cam, .25, () => { S.sky(g, ['#3aa9d0', '#93dcea', '#fff0c4']); S.ell(g, 830, 760, 80, 80, '#fff6c8', 0); for (let i = 0; i < 3; i++) S.cloud(g, 120 + i * 400 + t * 10, 740 + (i % 2) * 70, .48, '#fff', 0); });
  S.layer(g, cam, .7, () => lake(t, p, { y: 1030 }));
  if (p > 0) S.glow(g, 540, 1130, 700, 'rgba(255,150,200,.8)', 1 - seg(t, pk, pk + 1.4));
  S.layer(g, cam, 1, () => {
    S.shape(g, () => { g.moveTo(-300, 1600); g.quadraticCurveTo(300, 1520, 640, 1590); g.quadraticCurveTo(1000, 1650, 1500, 1560); g.lineTo(1500, 2600); g.lineTo(-300, 2600); }, '#8a6a45', 10);
    const e = t < pk ? S.mix('happy', 'calm', .4) : S.mix('shock', 'wideawake', seg(t, pk + 1, pk + 1.6)), j = t > pk ? Math.max(0, Math.sin((t - pk) * 9)) * Math.exp(-(t - pk) * 2.4) * 80 : 0;
    S.person(g, 270, 1370 - j, 1.02, 'maya', { t, seed: 3, ...TR, exp: e, look: [.7, -.5], L: t > pk ? [-190, -90] : [-120, 260], R: t > pk ? [190, -90] : [120, 260], legs: 'stand' });
    S.person(g, 830, 1385 - j * .8, 1.0, 'boy', { t, seed: 5, exp: e, look: [-.7, -.5], L: t > pk ? [-190, -90] : [-120, 260], R: t > pk ? [190, -90] : [120, 260], legs: 'stand' });
  });
  S.tag(g, 'ജൂൺ 2020', 540, 760, seg(t, 2, 2.3), { size: 72, bg: '#fff', rot: -.03 });
  S.finish(g, t, { vig: .24 });
};
