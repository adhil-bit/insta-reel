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
  const f0 = 1.7, hit = 3.35, fill = 5.1, sh = S.shake(t, hit, 40, .8), k = seg(t, f0, hit), w = io(seg(t, fill, fill + 1.3)), cam = { x: 540 + sh[0], y: 1000 + sh[1], z: 1.06 - io(seg(t, hit, hit + 1)) * .04 };
  S.layer(g, cam, .2, () => { S.sky(g, ['#120f38', '#2f2466', '#8a4a7c']); S.stars(g, t, 60, 5, -100, 150, 1300, 1100); });
  S.layer(g, cam, .8, () => {
    S.shape(g, () => { g.moveTo(-300, 1300); g.quadraticCurveTo(200, 1230, 540, 1270); g.quadraticCurveTo(900, 1310, 1400, 1240); g.lineTo(1400, 2600); g.lineTo(-300, 2600); }, '#5a4a4a', 10);
    if (t > hit) { const c2 = out(seg(t, hit, hit + .5)); S.ell(g, 540, 1350, 470 * c2, 150 * c2, '#8a6a58', 11); S.ell(g, 540, 1366, 390 * c2, 112 * c2, '#3a2a3c', 9); if (w > 0) { g.save(); g.beginPath(); g.ellipse(540, 1366, 385, 107, 0, 0, 7); g.clip(); S.ell(g, 540, 1366 + (1 - w) * 90, 390, 112, GRN, 0); for (let i = 0; i < 6; i++) { const x = 260 + (i * 97 + t * 24) % 520; S.curve(g, [x, 1340 + (i * 31) % 70, x + 30, 1330 + (i * 31) % 70, x + 62, 1340 + (i * 31) % 70], 'rgba(255,255,255,.6)', 6); } g.restore(); } S.glow(g, 540, 1350, 520, 'rgba(255,150,60,.95)', (1 - seg(t, hit, hit + 1.6))); }
    if (k > 0 && k < 1) { const x = L(1050, 540, k), y = L(560, 1330, k * k); for (let i = 9; i >= 0; i--) S.ell(g, x + i * 44, y - i * 62, 60 - i * 5, 60 - i * 5, i > 5 ? '#ff6a3c' : i > 2 ? '#ff9a3c' : '#ffd23f', 0); S.glow(g, x, y, 420, 'rgba(255,170,70,.95)'); S.ell(g, x, y, 66, 62, '#7a4a3c', 10); S.ell(g, x - 18, y - 12, 15, 13, '#5a3328', 5); S.ell(g, x + 20, y + 18, 11, 10, '#5a3328', 5); }
    if (t > hit) for (let i = 0; i < 18; i++) { const u = seg(t, hit, hit + 1.1), a = -Math.PI * (.08 + .84 * i / 17), v = 420 + (i * 97) % 300; if (u < 1) S.at(g, 540 + Math.cos(a) * v * u, 1310 + Math.sin(a) * v * u * 1.3 + u * u * 520, 1, i + t * 6, () => S.poly(g, [[-20, -14], [16, -20], [24, 12], [-10, 20]], i % 2 ? '#8a6a58' : '#a5806a', 6)); }
  });
  S.tag(g, 'ലോണാർ · മഹാരാഷ്ട്ര', 540, 730, seg(t, .5, .8), { size: 66, rot: -.03 }); S.tag(g, 'തടാകം', 540, 1180, seg(t, fill + .7, fill + 1), { size: 68, bg: '#c9f5d9' });
  const fl = seg(t, hit, hit + .05) * (1 - seg(t, hit + .05, hit + .5)); S.finish(g, t, { vig: .4, scrim: .3, fade: fl, fadeCol: '#fff3d0' });
};
