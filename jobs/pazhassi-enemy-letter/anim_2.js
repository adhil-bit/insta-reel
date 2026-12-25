const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const B = [0, .306, .735].map(f => f * (D - .2));
// generic Company officer: red coat, bicorne hat. No emblems.
S.WHO.off = { skin: '#f0c4a0', dark: '#d39c7c', hair: '#8a5a30', hs: 'short', top: '#c8323f', top2: '#98202e', legs: '#f0e8d8' };
const _hat = S.hat; S.hat = (g2, k, dx = 0) => { if (k !== 'bic') return _hat(g2, k, dx); g2.save(); g2.translate(dx, 0); S.shape(g2, () => { g2.moveTo(-158, -62); g2.bezierCurveTo(-120, -150, -50, -196, 0, -200); g2.bezierCurveTo(50, -196, 120, -150, 158, -62); g2.quadraticCurveTo(0, -112, -158, -62); }, '#2b2233', 8); S.curve(g2, [-140, -76, 0, -128, 140, -76], '#e8b84a', 8); S.ell(g2, 0, -150, 15, 15, '#e8b84a', 5); g2.restore(); };
const coat = () => { for (let i = 0; i < 4; i++) S.ell(g, 0, 100 + i * 58, 10, 10, '#f2c24e', 4); for (const d of [-1, 1]) S.ell(g, d * 104, 40, 34, 16, '#f2c24e', 6, INK, d * .25); S.poly(g, [[-46, 8], [0, 62], [-8, 88], [-68, 30]], '#fff4dd', 5); S.poly(g, [[46, 8], [0, 62], [8, 88], [68, 30]], '#fff4dd', 5); };
// stylised king silhouette: crown, shawl, sword. origin = feet, ~730 tall. pose 'up' | 'side'
const king = (q, x, y, s, col, o = {}) => S.at(q, x, y, s, o.r || 0, () => {
  const sw = o.sw || 0, F = fn => S.shape(q, fn, col, 0), ln = (p, w) => S.line(q, p, col, w);
  F(() => { q.moveTo(-112, -468); q.bezierCurveTo(-200 + sw, -380, -210 + sw * 2, -220, -236 + sw * 3, -90); q.quadraticCurveTo(-170 + sw * 2, -120, -128, -80); q.quadraticCurveTo(-120, -300, -84, -440); q.closePath(); });
  if (o.pose === 'side') { F(() => { q.moveTo(156, -330); q.lineTo(158, -44); q.lineTo(170, 0); q.lineTo(182, -44); q.lineTo(184, -330); q.closePath(); }); ln([[132, -332], [208, -332]], 16); ln([[170, -332], [170, -388]], 18); ln([[108, -452], [156, -436], [170, -392]], 40); }
  else { F(() => { q.moveTo(152, -430); q.lineTo(150, -730); q.lineTo(166, -782); q.lineTo(182, -730); q.lineTo(180, -430); q.closePath(); }); ln([[126, -428], [206, -428]], 16); ln([[166, -428], [166, -372]], 18); ln([[108, -452], [198, -352], [166, -398]], 40); }
  ln([[-108, -452], [-180, -372], [-84, -318]], 40);
  F(() => { q.moveTo(-80, -310); q.lineTo(80, -310); q.quadraticCurveTo(104, -150, 122, 0); q.lineTo(-122, 0); q.quadraticCurveTo(-104, -150, -80, -310); });
  F(() => { q.moveTo(-78, -300); q.quadraticCurveTo(-96, -400, -120, -462); q.quadraticCurveTo(-60, -500, 0, -490); q.quadraticCurveTo(60, -500, 120, -462); q.quadraticCurveTo(96, -400, 78, -300); q.closePath(); });
  q.fillStyle = col; q.fillRect(-22, -524, 44, 44); S.ell(q, 0, -552, 50, 56, col, 0); for (const d of [-1, 1]) S.ell(q, d * 54, -540, 9, 12, col, 0);
  F(() => { q.moveTo(-60, -590); q.lineTo(-74, -652); q.lineTo(-42, -630); q.quadraticCurveTo(-34, -712, 0, -722); q.quadraticCurveTo(34, -712, 42, -630); q.lineTo(74, -652); q.lineTo(60, -590); q.quadraticCurveTo(0, -606, -60, -590); }); S.ell(q, 0, -734, 11, 11, col, 0);
});
S.WHO.v1 = { skin: '#8a5634', dark: '#6b4026', hair: '#1c1418', hs: 'short', mous: 1, top: '#d9a441', top2: '#b07f26', legs: '#f1e6c8' };
S.WHO.v2 = { ...S.WHO.ammamma, skin: '#a86f48', dark: '#86522f', top: '#e9dcc0', top2: '#c9b48a', glasses: 0 };
S.WHO.v3 = { ...S.WHO.maya, skin: '#96603a', dark: '#754626', top: '#3f9a8a', top2: '#2c7568', legs: '#efe3c4' };
S.WHO.v4 = { ...S.WHO.kid, skin: '#a06a40', dark: '#7d4d2b', top: '#4d7be0', top2: '#345cb5' };
S.WHO.v5 = { ...S.WHO.appuppan, skin: '#94603c', dark: '#744628', glasses: 0, top: '#c85a3c', top2: '#9a3f28' };
// big thatched hut; the door (dx) and window (wx) hold a villager and slam shut: kd, kw 0..1
const hut = (cx, y, dx, wx, kd, kw, t, inDoor, inWin) => {
  S.rect(g, cx - 260, y - 340, 520, 340, 8, '#ecc88c', 10); g.save(); g.globalAlpha = .3; S.rect(g, cx + 60, y - 340, 200, 340, 0, '#b98a50', 0); for (let i = 0; i < 5; i++) S.line(g, [[cx - 230 + i * 110, y - 70 - (i % 2) * 120], [cx - 180 + i * 110, y - 70 - (i % 2) * 120]], '#9a6a3a', 6); g.restore();
  S.rect(g, cx - 290, y - 34, 580, 46, 8, '#b9584a', 9);
  const open = (x0, y0, w, h, k, inside) => { S.rect(g, x0, y0, w, h, 6, '#3a1c22', 9); g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); S.glow(g, x0 + w / 2, y0 + h * .6, h * .9, 'rgba(255,180,80,.95)', 1 - k); if (k < 1) inside(); for (const d of [0, 1]) { const lw = w / 2 * (.14 + .86 * k); S.rect(g, d ? x0 + w - lw : x0, y0, lw, h, 3, '#8a4a2e', 7); if (k > .4) for (let i = 1; i < 3; i++) S.line(g, [[(d ? x0 + w - lw : x0) + lw * i / 3, y0 + 14], [(d ? x0 + w - lw : x0) + lw * i / 3, y0 + h - 14]], 'rgba(40,16,10,.35)', 5); } g.restore(); S.rect(g, x0, y0, w, h, 6, null, 9); if (k > .97) S.rect(g, x0 + w / 2 - 46, y0 + h * .5, 92, 18, 6, '#4a2418', 6); };
  open(dx - 100, y - 316, 200, 290, kd, inDoor); open(wx - 68, y - 286, 136, 128, kw, inWin);
  S.shape(g, () => { g.moveTo(cx - 350, y - 300); g.quadraticCurveTo(cx - 170, y - 500, cx, y - 560); g.quadraticCurveTo(cx + 170, y - 500, cx + 350, y - 300); g.quadraticCurveTo(cx, y - 362, cx - 350, y - 300); }, '#d09a40', 10);
  g.save(); g.globalAlpha = .45; for (let i = -5; i <= 5; i++) S.curve(g, [cx + i * 14, y - 540, cx + i * 40, y - 440, cx + i * 62, y - 336], '#8a5a20', 6); g.restore();
};
const notebook = (x, y, s, r, k) => S.at(g, x, y, s, r, () => { S.rect(g, -168, -118, 350, 250, 12, 'rgba(30,12,40,.35)', 0); S.rect(g, -180, -130, 360, 250, 12, '#7a3b2a', 9); S.rect(g, -166, -120, 164, 230, 6, '#f8e8bf', 6); S.rect(g, 2, -120, 164, 230, 6, '#fff3d2', 6); const R = S.rnd(5); for (let i = 0; i < 6; i++) { g.beginPath(); for (let u = 0; u <= 128; u += 12) g.lineTo(-150 + u, -90 + i * 32 + (R() - .5) * 9); g.strokeStyle = 'rgba(59,36,80,.45)'; g.lineWidth = 5; g.stroke(); } for (let i = 0; i < 6; i++) { const q = seg(k, i / 6, (i + 1) / 6), w = (i === 5 ? 70 : 130) * q; if (q <= 0) continue; g.beginPath(); for (let u = 0; u <= w; u += 10) g.lineTo(18 + u, -90 + i * 32 + (R() - .5) * 10); g.strokeStyle = '#3b2450'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); } });
const quill = (x, y, r) => S.at(g, x, y, 1, r, () => { S.shape(g, () => { g.moveTo(0, 0); g.quadraticCurveTo(-34, -90, -6, -190); g.quadraticCurveTo(40, -100, 0, 0); }, '#fff8ea', 6); S.line(g, [[0, 26], [-3, -170]], INK, 4); });
const no = (x, y, k, tx, ty) => S.bubble(g, '', x, y, k, { w: 150, h: 130, tx, ty, draw: () => { S.line(g, [[-30, -28], [30, 28]], '#c8323f', 16); S.line(g, [[30, -28], [-30, 28]], '#c8323f', 16); } });
window.renderFrame = t => {
  const k1 = seg(t, B[1], B[1] + 2.2), k2 = io(seg(t, B[2], B[2] + .6)), shs = [.3, .9, 1.5, 2.1].map(q => S.shake(t, B[1] + q, 13, .3)), sh = [shs.reduce((a, q) => a + q[0], 0), shs.reduce((a, q) => a + q[1], 0)], sh2 = [0, 0];
  const sl = [.3, .9, 1.5, 2.1].map(q => B[1] + q), [d1, d2, d3, d4] = sl.map(q => { const k = seg(t, q - .22, q); return k * k; });
  const cam = { x: 540 + sh[0] + sh2[0], y: L(1000, 1030, k2) + sh[1], z: 1.03 + .03 * io(seg(t, 0, B[1])) + .08 * k2 };
  S.layer(g, cam, .15, () => { S.sky(g, ['#e0563a', '#f79a4a', '#ffd98a', '#fff3c4'], 200, 1200); S.ell(g, 250, 800, 120, 120, '#fff3c0', 0); S.glow(g, 250, 800, 500, 'rgba(255,240,170,.9)', .8); S.cloud(g, 760, 720, .7, '#ffe9c0', 0, t); S.cloud(g, 80, 960, .5, '#ffe2b0', 0, t + 2); });
  S.layer(g, cam, .35, () => { for (let i = 0; i < 4; i++) S.shape(g, () => { const x = -200 + i * 420; g.moveTo(x - 420, 1200); g.quadraticCurveTo(x - 60, 830 - (i % 2) * 90, x + 420, 1200); g.closePath(); }, i % 2 ? '#c8703c' : '#b85f3a', 9); for (const [x, h, l] of [[70, 560, 50], [960, 620, -60], [1130, 480, 40]]) S.palm(g, x, 1200, h, l, t, '#3f7a4a'); });
  S.layer(g, cam, 1, () => {
    S.shape(g, () => { g.moveTo(-500, 1235); g.quadraticCurveTo(540, 1215, 1700, 1240); g.lineTo(1700, 2900); g.lineTo(-500, 2900); g.closePath(); }, '#d8964e', 10);
    for (let i = 0; i < 8; i++) { const R = S.rnd(i + 3); S.ell(g, R() * 1300 - 100, 1330 + R() * 500, 60 + R() * 60, 12, 'rgba(120,60,30,.25)', 0); }
    const shk = (ph, a = .1) => Math.sin(t * 7 + ph) * a * (1 - seg(t, B[1], B[1] + .3));
    hut(215, 1250, 172, 372, d1, d2, t,
      () => S.person(g, 172, 1140, .56, 'v1', { t, seed: 2, exp: S.mix('calm', 'angry', .5), hat: 'turban', look: [.7, .3], tilt: shk(0, .12), L: [-60, 170], R: [60, 190], frontArms: 1 }),
      () => S.person(g, 372, 1090, .4, 'v2', { t, seed: 4, exp: 'sad', look: [.7, .4], tilt: shk(2.4) }));
    hut(865, 1250, 908, 708, d3, d4, t,
      () => S.person(g, 908, 1140, .56, 'v3', { t, seed: 9, exp: { ...S.EXP.calm, mw: 20, mc: 0, bh: 8 }, look: [-.6, 0], L: [-110, 290], R: [16, -46], frontArms: 1, rotR: -1.3 }),
      () => S.person(g, 708, 1096, .44, 'v4', { t, seed: 6, exp: 'worry', look: [-.7, .2] }));
    if (t < B[1] + .4) { const f = 1 - seg(t, B[1] + .1, B[1] + .3); no(290, 880, seg(t, .5, .75) * f, -70, 130); no(790, 880, seg(t, 1.0, 1.25) * f, 70, 130); }
    // dusk falls, the officer is alone
    g.fillStyle = `rgba(50,16,60,${.42 * k2})`; g.fillRect(-600, -600, 2400, 3600);
    S.glow(g, 540, 1260, 560, 'rgba(255,226,150,.95)', k2 * .6);
    S.shape(g, () => { g.moveTo(470, 1690); g.quadraticCurveTo(380, 1900, 300, 2300); g.lineTo(820, 2300); g.quadraticCurveTo(680, 1900, 610, 1690); g.closePath(); }, 'rgba(90,30,40,.3)', 0);
    for (const [x, y, z] of [[70, 1330, 1], [150, 1350, .7], [1010, 1340, .9]]) S.at(g, x, y, z, 0, () => { S.ell(g, 0, -50, 62, 56, '#b5562e', 9); S.ell(g, 0, -104, 34, 12, '#7a3420', 7); S.curve(g, [-36, -70, -44, -40, -24, -16], 'rgba(255,220,170,.5)', 7); });
    const ask = 1 - seg(t, B[1], B[1] + .5);
    S.person(g, 540, 1205, .84, 'off', { t, seed: 3, exp: S.mix(S.mix('smug', 'worry', seg(t, .6, B[1] + .8)), 'tired', k2), look: t < B[2] ? [Math.sin(t * 1.9) * .9, .1] : [.15, .9], hat: 'bic', sleeve: 1, legs: 'stand', frontArms: 1, tilt: k2 * .06, sweat: t > B[1] + .6 && t < B[2],
      L: [L(L(-128, -140, 1 - ask), -108, k2), L(L(290, 250, 1 - ask), 200, k2)], R: [L(L(180 + Math.sin(t * 4) * 12, 140, 1 - ask), 100 + ((t * .8) % 1) * 66, k2), L(L(30, 250, 1 - ask), 142 + Math.sin(t * 14) * 4, k2)], prop: () => { coat(); if (k2 > 0) notebook(0, 196, .74 * back(k2), -.03, seg(t, B[2] + .3, D - .3)); } });
    if (k2 > .6) quill(540 + (100 + ((t * .8) % 1) * 66) * .84 + 8, 1205 + 142 * .84 - 12, .45);
  });
  S.layer(g, cam, 1.3, () => { for (const [x, r] of [[-30, -.1], [120, .06], [960, -.05], [1110, .1]]) S.at(g, x, 1990, 1, r, () => S.rect(g, -34, -330, 68, 400, 14, '#5a2c22', 11)); S.line(g, [[-200, 1760], [160, 1740]], INK, 34); S.line(g, [[-200, 1760], [160, 1740]], '#6a3626', 20); S.line(g, [[920, 1740], [1300, 1765]], INK, 34); S.line(g, [[920, 1740], [1300, 1765]], '#6a3626', 20); });
  for (const [x, y, i] of [[172, 1080, 0], [372, 1030, 1], [908, 1080, 2], [708, 1030, 3]]) S.burst(g, x, y, t, sl[i], '#fff3c0', 10, 120);
  S.finish(g, t, { vig: .24 });
};
