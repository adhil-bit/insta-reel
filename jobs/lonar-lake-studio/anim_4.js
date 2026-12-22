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
  const dry = io(seg(t, .2, 1.7)), pk = io(seg(t, 1.9, 3.1)), rn = 3.75, wet = io(seg(t, rn, 5.7)), lv = 1 - dry * .62 + wet * .62, col = S.mixCol(S.mixCol(GRN, PNK, pk), GRN, wet), cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .05 }, top = 1290 - lv * 330;
  S.layer(g, cam, .2, () => { S.sky(g, [S.mixCol('#ff9b3c', '#3c5a86', wet), S.mixCol('#ffc46b', '#6f8fb4', wet), S.mixCol('#ffecb0', '#b9d0dd', wet)]); S.alpha(g, 1 - wet, () => { S.rays(g, 800, 780, 14, t * 4, 'rgba(255,255,255,.12)'); S.ell(g, 800, 780, 100, 100, '#fff0a0', 9); }); });
  S.layer(g, cam, 1, () => {
    if (wet > 0) { S.cloud(g, 330, 770, .95, '#5d6d94', 9, t); S.cloud(g, 800, 750, .85, '#6d7da4', 9, t + 2); for (let i = 0; i < 40; i++) { const x = 60 + (i * 97) % 980, y = 850 + ((i * 137 + t * 1500) % 520); if (y < top) S.line(g, [[x, y], [x - 8, y + 40]], '#d8ecff', 7); } }
    // cut-away basin
    S.shape(g, () => { g.moveTo(-300, 930); g.lineTo(90, 930); g.bezierCurveTo(170, 1230, 300, 1330, 540, 1330); g.bezierCurveTo(780, 1330, 910, 1230, 990, 930); g.lineTo(1400, 930); g.lineTo(1400, 2600); g.lineTo(-300, 2600); }, '#a5744c', 11);
    g.save(); g.beginPath(); g.moveTo(96, 930); g.bezierCurveTo(174, 1226, 304, 1324, 540, 1324); g.bezierCurveTo(776, 1324, 906, 1226, 984, 930); g.closePath(); g.clip(); g.fillStyle = col; g.beginPath(); g.moveTo(0, 1400); g.lineTo(0, top); for (let x = 0; x <= 1080; x += 40) g.lineTo(x, top + Math.sin(x * .02 + t * 3) * 9); g.lineTo(1080, 1400); g.fill(); S.line(g, Array.from({ length: 28 }, (_, i) => [i * 40, top + Math.sin(i * .8 + t * 3) * 9]), 'rgba(255,255,255,.75)', 9);
    const n = Math.round(pk * 26 * (1 - wet)); for (let i = 0; i < n; i++) { const x = 330 + (i * 83) % 420, y = top + 46 + (i * 47) % Math.max(30, 1300 - top - 60); S.ell(g, x + Math.sin(t * 2 + i) * 7, y, 17, 14, '#d42a72', 5); } g.restore();
    S.alpha(g, dry * (1 - wet), () => { for (let i = 0; i < 9; i++) for (const d of [-1, 1]) { const u = i / 8, y = L(960, top - 10, u), x = 540 + d * (440 - Math.pow(u, 1.8) * 170); S.at(g, x, y, 1, i, () => S.rect(g, -15, -15, 30, 30, 5, '#fff', 5)); } });
    if (dry < 1) for (let i = 0; i < 5; i++) { const u = (t * .9 + i / 5) % 1; S.alpha(g, (1 - u) * .9, () => S.curve(g, [300 + i * 120, top - u * 130, 325 + i * 120, top - 40 - u * 130, 300 + i * 120, top - 80 - u * 130], '#fff', 9)); }
  });
  const pop = (a, b) => seg(t, a, a + .3) * (1 - seg(t, b, b + .2)); S.tag(g, 'വെള്ളം ↓', 250, 720, pop(.4, rn), { size: 66, bg: '#9be4f5' }); S.tag(g, 'ഉപ്പ് ↑', 540, 850, pop(1.4, rn), { size: 66, bg: '#fff' });
  S.finish(g, t, { vig: .24 });
};
