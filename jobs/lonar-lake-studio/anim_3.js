const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const TR = { wear: { hs: 'pony', top: '#e8d9a8', top2: '#c9b67c', legs: '#8a6a45' }, hat: 'sun' }, GRN = '#3fa86c', PNK = '#ff7fb0';
// crater lake seen from the rim. pk 0..1 spread of pink from the left shore; lv water level 0..1
const lake = (t, pk, o = {}) => { const lv = o.lv ?? 1, y = o.y ?? 1130;
  S.shape(g, () => { g.moveTo(-300, y - 130); g.bezierCurveTo(-60, y - 260, 120, y - 190, 260, y - 230); g.bezierCurveTo(420, y - 280, 640, y - 180, 800, y - 240); g.bezierCurveTo(960, y - 290, 1200, y - 190, 1400, y - 160); g.lineTo(1400, 2400); g.lineTo(-300, 2400); g.closePath(); }, '#6f9a58', 10);
  for (let i = 0; i < 16; i++) { const x = -40 + i * 78, yy = y - 150 + Math.sin(i * 2.1) * 24; S.ell(g, x, yy, 44, 36, i % 2 ? '#4f8a4c' : '#3f7a48', 7); }
  S.ell(g, 540, y + 100, 640, 232, '#d9b98a', 10); S.ell(g, 540, y + 100, 560 * (.8 + .2 * lv), 192 * (.76 + .24 * lv), GRN, 9);
  g.save(); g.beginPath(); g.ellipse(540, y + 100, 560 * (.8 + .2 * lv) - 5, 192 * (.76 + .24 * lv) - 5, 0, 0, 7); g.clip(); g.fillStyle = GRN; g.fillRect(-200, y - 200, 1500, 700); if (pk > 0) { g.fillStyle = PNK; g.beginPath(); const e = L(-120, 1240, pk); g.moveTo(-200, y - 200); for (let q = 0; q <= 20; q++) g.lineTo(e + Math.sin(q * 1.3 + t * 2) * 46, y - 200 + q * 35); g.lineTo(-200, y + 600); g.fill(); }
  for (let i = 0; i < 12; i++) { const x = 60 + (i * 173 + t * 22) % 980, yy = y - 30 + (i * 61) % 260; S.curve(g, [x, yy, x + 36, yy - 11, x + 74, yy], 'rgba(255,255,255,.6)', 7); } g.restore(); };
const bug = (x, y, r, i, t) => S.at(g, x + Math.sin(t * 1.6 + i) * 9, y + Math.cos(t * 1.9 + i * 2) * 9, 1, Math.sin(t * 1.3 + i) * .25, () => { for (const d of [-1, 0, 1]) S.curve(g, [d * r * .4, r * .7, d * r * .5 + Math.sin(t * 9 + i + d) * 8, r * 1.15, d * r * .4, r * 1.5], '#a52a62', 6); S.ell(g, 0, 0, r * 1.1, r * .86, i % 3 ? '#ff7fb0' : '#ff5d8f', 7); g.globalAlpha = .4; S.ell(g, -r * .4, -r * .4, r * .28, r * .16, '#fff', 0, INK, -.5); g.globalAlpha = 1; const b = Math.sin(t * 1.1 + i * 3) > .96 ? .15 : 1; for (const d of [-1, 1]) { S.ell(g, d * r * .32, -r * .05, r * .17, r * .22 * b, '#fff', 4); if (b === 1) S.ell(g, d * r * .32, -r * .02, r * .08, r * .1, INK, 0); } S.curve(g, [-r * .22, r * .3, 0, r * .5, r * .22, r * .3], INK, 5); });
window.renderFrame = t => {
  const zoom = 1.15, name = 5.0, k = io(seg(t, zoom - .4, zoom + .5)), cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .05 };
  S.layer(g, cam, .2, () => { S.sky(g, ['#c93f7c', '#ff7fb0', '#ffc2d6']); for (let i = 0; i < 18; i++) S.curve(g, [(i * 211) % 1080, 500 + i * 80, (i * 211) % 1080 + 60, 482 + i * 80, (i * 211) % 1080 + 124, 500 + i * 80], 'rgba(255,255,255,.35)', 8); });
  S.layer(g, cam, 1, () => {
    const r = 345 * back(Math.max(.01, k)), cx = L(860, 510, k), cy = L(1300, 1010, k);
    S.magnify(g, cx, cy, Math.max(12, r), -.55, h => { h.fillStyle = '#ffe3ee'; h.fillRect(0, 500, 1100, 1000); const n = Math.floor(5 + seg(t, 1.6, 4.5) * 13); for (let i = 0; i < n; i++) { const a = i * 2.4, q = 34 + Math.sqrt(i) * 74; bug(cx + Math.cos(a) * q, cy + Math.sin(a) * q * .95, 42 + (i % 3) * 9, i, t); } const s2 = seg(t, 3.1, 3.6); for (let i = 0; i < 9; i++) S.at(h, cx + Math.cos(i * 1.9) * 265, cy + Math.sin(i * 1.9) * 250, s2, i + t * .4, () => S.rect(h, -22, -22, 44, 44, 6, '#fff', 6)); }, '#ffd23f');
    S.person(g, 880, 1420, .92, 'maya', { t, seed: 3, ...TR, exp: S.mix('think', 'shock', seg(t, zoom, zoom + .3) * (1 - seg(t, 3, 3.5))), look: [-1, -.7], L: [-150, 120], R: [120, 260], legs: 'stand' });
  });
  S.tag(g, 'ഉപ്പ്', 200, 720, seg(t, 3.2, 3.5), { size: 70, bg: '#fff', rot: -.06 }); S.tag(g, 'ഹാലോ ആർക്കിയ', 470, 1265, seg(t, name, name + .3), { size: 78, rot: -.03 });
  S.finish(g, t, { vig: .24 });
};
