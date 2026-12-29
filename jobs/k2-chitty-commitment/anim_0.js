const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L, cl } = ST, INK = S.INK, TAU = Math.PI * 2;
const bake = (fn, w = 1560, h = 2400, ox = 240, oy = 240) => { const cv = S.mk(w, h), x = cv.getContext('2d'); x.translate(ox, oy); fn(x); return G => G.drawImage(cv, -ox, -oy); };
S.WHO.sum = { ...S.WHO.boy, top: '#ff7a3d', top2: '#d9552a', legs: '#3b4a7a', mous: 1 };
const note = (G, x, y, s, r, col = '#8fe0a4', dk = '#2f8f5f') => S.at(G, x, y, s, r, () => { S.rect(G, -80, -44, 160, 88, 10, col, 6); S.rect(G, -66, -31, 132, 62, 6, null, 3, dk); S.ell(G, 0, 0, 27, 27, '#fffbe6', 4, dk); S.text(G, '₹', 0, 3, { size: 40, col: dk, stroke: 0 }); S.ell(G, -52, 0, 7, 7, dk, 0); S.ell(G, 52, 0, 7, 7, dk, 0); });
const NC = [['#8fe0a4', '#2f8f5f'], ['#ffb3c7', '#c2456e'], ['#ffe08a', '#b9770e']];
const shadow = (G, x, y, rx, ry, a = .25) => { G.save(); G.globalAlpha *= a; S.ell(G, x, y, rx, ry, '#2a0c2c', 0); G.restore(); };
const padlock = (G, x, y, s, r = 0, col = '#ffc93c') => S.at(G, x, y, s, r, () => { for (const [cc, w] of [[INK, 32], ['#d5d9e6', 17]]) { G.beginPath(); G.moveTo(-34, -24); G.lineTo(-34, -52); G.arc(0, -52, 34, Math.PI, 0); G.lineTo(34, -24); G.strokeStyle = cc; G.lineWidth = w; G.lineCap = 'round'; G.stroke(); } S.rect(G, -56, -30, 112, 96, 18, col, 8); G.save(); G.globalAlpha = .3; S.rect(G, 14, -26, 38, 88, 14, '#b9770e', 0); G.restore(); S.ell(G, 0, 8, 14, 14, INK, 0); S.rect(G, -6, 10, 12, 32, 4, INK, 0); });
const floor = (G, y0, cols, vx = 540) => { G.fillStyle = S.grad(G, y0, 2160, cols); G.fillRect(-240, y0, 1560, 900); G.save(); G.globalAlpha = .16; for (let i = -14; i <= 14; i++) S.line(G, [[vx + i * 80, y0], [vx + i * 300, 2160]], '#3a0c1c', 5); for (let k = 1; k < 8; k++) { const y = y0 + Math.pow(k / 8, 1.7) * 870; S.line(G, [[-240, y], [1320, y]], '#3a0c1c', 5); } G.restore(); S.line(G, [[-240, y0], [1320, y0]], INK, 9); };
const leaf = (G, x, y, len, a, col, w = .22) => S.at(G, x, y, 1, a, () => { S.shape(G, () => { G.moveTo(0, 0); G.quadraticCurveTo(len * .5, -len * w, len, 0); G.quadraticCurveTo(len * .5, len * w, 0, 0); }, col, 8); S.line(G, [[0, 0], [len * .9, 0]], 'rgba(20,60,40,.45)', 5); });
const tick = (G, x, y, s, col = '#2fae5f') => S.at(G, x, y, s, 0, () => { S.line(G, [[-46, 6], [-12, 42], [52, -36]], INK, 36); S.line(G, [[-46, 6], [-12, 42], [52, -36]], col, 22); });
const B = [0, .448, .838].map(f => f * (D - .2)), tf = [0, 1, 2].map(i => B[1] + .12 + i * (B[2] - B[1] - .12) / 3);
const ROOM = bake(G => {
  G.fillStyle = S.grad(G, 200, 1290, ['#14747f', '#22a39b', '#62cfae']); G.fillRect(-240, -240, 1560, 1540);
  G.globalAlpha = .07; for (let x = -240; x < 1320; x += 64) S.rect(G, x, -240, 32, 1540, 0, '#fff', 0); G.globalAlpha = 1;
  G.fillStyle = 'rgba(10,70,90,.35)'; G.fillRect(-240, 1170, 1560, 120); S.line(G, [[-240, 1170], [1320, 1170]], '#0f5f6e', 8);
  // window with evening palms
  S.rect(G, 110, 580, 420, 450, 16, '#7a4a2c', 9);
  G.save(); G.beginPath(); G.rect(136, 606, 368, 398); G.clip(); G.fillStyle = S.grad(G, 606, 1004, ['#ffe08a', '#ffb36b', '#ff8a6b']); G.fillRect(136, 606, 368, 398); S.glow(G, 410, 700, 240, 'rgba(255,252,210,.95)'); S.ell(G, 410, 700, 44, 44, '#fff6c4', 0); S.ell(G, 320, 1040, 300, 90, '#3f9b57', 7); S.palm(G, 205, 1020, 300, 26, 0, '#2f8f57'); S.palm(G, 480, 1030, 210, -34, 0, '#3a9a62'); G.restore();
  S.line(G, [[320, 606], [320, 1004]], INK, 20); S.line(G, [[320, 606], [320, 1004]], '#9a6a45', 9); S.line(G, [[136, 805], [504, 805]], INK, 20); S.line(G, [[136, 805], [504, 805]], '#9a6a45', 9); S.rect(G, 88, 1024, 464, 34, 8, '#9a6a45', 8);
  for (const d of [0, 1]) { const x = d ? 504 : 60; S.shape(G, () => { G.moveTo(x, 590); G.lineTo(x + 78, 590); G.quadraticCurveTo(x + (d ? 60 : 18), 800, x + (d ? 84 : -6), 1010); G.lineTo(x + (d ? 20 : 60), 1010); G.quadraticCurveTo(x + (d ? -4 : 84), 800, x, 590); }, '#ffcf5c', 8); }
  S.line(G, [[40, 586], [600, 586]], INK, 18); S.line(G, [[40, 586], [600, 586]], '#c98a3c', 8);
  // shelf with lamp + tumblers
  S.rect(G, 660, 560, 330, 24, 6, '#9a6a45', 8); S.rect(G, 700, 480, 46, 80, 8, '#cfd6e6', 7); S.rect(G, 760, 500, 40, 60, 8, '#cfd6e6', 7); S.ell(G, 900, 548, 50, 14, '#ffd23f', 7); S.rect(G, 892, 470, 16, 76, 4, '#ffd23f', 6); S.ell(G, 900, 466, 34, 10, '#ffd23f', 7);
  S.rect(G, 596, 1050, 56, 76, 8, '#fff4dd', 7); S.ell(G, 624, 1074, 9, 9, INK, 0); S.rect(G, 616, 1094, 16, 20, 3, INK, 0);
  floor(G, 1290, ['#d8573f', '#b33d30', '#7f2630']);
  // rug
  S.shape(G, () => G.ellipse(520, 1392, 560, 70, 0, 0, TAU), '#ffb347', 8); S.shape(G, () => G.ellipse(520, 1392, 470, 50, 0, 0, TAU), '#ff7f6a', 5);
  // plant pot left
  for (const [a, l] of [[-1.9, 230], [-1.5, 280], [-1.1, 240], [-2.3, 180], [-.8, 170]]) leaf(G, 20, 1250, l, a, a < -1.6 ? '#2f8f57' : '#3aa866'); S.poly(G, [[-40, 1250], [80, 1250], [62, 1360], [-22, 1360]], '#c8603c', 8);
});
const moth = (x, y, s, t) => S.at(g, x, y, s, Math.sin(t * 3) * .3, () => { const f = .3 + .7 * Math.abs(Math.sin(t * 23)); for (const d of [-1, 1]) { S.ell(g, d * 26 * f, -8, 28 * f + 4, 23, '#f1dfbd', 5, INK, d * .4); S.ell(g, d * 17 * f, 15, 16 * f + 3, 13, '#cdb48a', 4, INK, -d * .3); } S.ell(g, 0, 2, 8, 21, '#7a5a4a', 4); S.curve(g, [-3, -16, -12, -30, -17, -37], INK, 3); S.curve(g, [3, -16, 12, -30, 17, -37], INK, 3); });
const cal = (x, y, t) => { let n = 0, fk = 0; tf.forEach((q, i) => { const k = seg(t, q, q + .3); if (k > 0) { n = i + 1; fk = k; } });
  const page = (m, sy) => S.at(g, 0, -58, [1, sy], 0, () => { S.rect(g, -100, 0, 200, 178, [0, 0, 12, 12], '#fff8ea', 7); if (sy > .5) { if (m === 0) S.text(g, '10', 0, 92, { size: 128, col: '#e5383b', stroke: 0 }); else tick(g, 0, 88, 1.25); } });
  S.at(g, x, y, 1, Math.sin(t * 1.4) * .012, () => { S.rect(g, -92, -108, 200, 240, 12, 'rgba(20,10,40,.3)', 0); page(n, 1); if (fk > 0 && fk < 1) page(n - 1, 1 - fk); S.rect(g, -100, -120, 200, 64, [12, 12, 0, 0], '#e5383b', 8); for (const d of [-50, 0, 50]) { S.ell(g, d, -120, 9, 15, '#cfd6e6', 5); } S.line(g, [[0, -160], [0, -128]], INK, 6); S.ell(g, 0, -164, 8, 8, '#ffd23f', 5); for (let i = 0; i < 4; i++) S.rect(g, -72 + i * 38, -96, 28, 10, 5, '#fff8ea', 0); }); };
const box = (x, y, hop) => S.at(g, x, y - hop, 1.14, 0, () => { note(g, -44, -222, .74, -.28); note(g, 34, -226, .74, .2, ...NC[1]); S.curve(g, [-74, -200, 0, -292, 74, -200], INK, 28); S.curve(g, [-74, -200, 0, -292, 74, -200], '#ffd23f', 13);
  S.rect(g, -160, -190, 320, 190, 16, '#e5383b', 9); g.save(); g.globalAlpha = .35; S.rect(g, 70, -184, 86, 180, 12, '#7f1020', 0); g.globalAlpha = .25; S.rect(g, -150, -180, 26, 170, 10, '#fff', 0); g.restore(); S.rect(g, -172, -212, 344, 48, 12, '#ff6a55', 9); S.rect(g, -62, -196, 124, 13, 6, INK, 0);
  for (const d of [-1, 1]) { S.poly(g, [[d * 160, -4], [d * 160, -52], [d * 112, -4]], '#ffd23f', 6); S.ell(g, d * 144, -18, 6, 6, INK, 0); S.ell(g, d * 146, -148, 7, 7, '#ffd23f', 4); }
  S.rect(g, -142, -150, 178, 104, 10, '#fff8e0', 6); S.text(g, 'ചിട്ടി', -53, -96, { size: 62, col: '#b3202a', stroke: 0, max: 156 }); S.rect(g, 62, -170, 62, 30, 6, '#ffd23f', 6); padlock(g, 94, -84, .8, Math.sin(hop * .4) * .1); });
const SX = 312, SY = 872, SS = .76;
window.renderFrame = t => { const e = io(seg(t, 0, D)), k1 = io(seg(t, B[1] - .1, B[1] + .4)), k2 = out(seg(t, B[2], B[2] + .3)), cam = { x: L(505, 590, k1), y: L(985, 1002, e), z: 1.03 + .05 * e };
  S.layer(g, cam, 1, () => { ROOM(g);
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .14 * (1 - .6 * k1); S.poly(g, [[140, 610], [500, 610], [980, 1900], [200, 1900]], '#ffe9a8', 0); g.restore();
    g.fillStyle = `rgba(22,8,64,${.36 * k1})`; g.fillRect(-300, -300, 1700, 2600);
    const pu = .78 + .22 * Math.sin(t * 4); S.glow(g, 780, 1060, L(340, 520, k1), 'rgba(255,205,90,.95)', (.6 + .4 * k1) * pu); if (k1 > 0) S.rays(g, 780, 1060, 14, t * 4, `rgba(255,232,150,${.09 * k1})`);
    cal(800, 762, t);
    shadow(g, 780, 1340, 190, 22); for (const d of [-1, 1]) { S.poly(g, [[780 + d * 118, 1190], [780 + d * 96, 1190], [780 + d * 112, 1338], [780 + d * 134, 1338]], '#8a5230', 8); } S.line(g, [[676, 1270], [884, 1270]], INK, 18); S.line(g, [[676, 1270], [884, 1270]], '#8a5230', 8); S.rect(g, 630, 1160, 300, 34, 10, '#b9733a', 8);
    let hop = 0; tf.forEach(q => { hop += Math.sin(Math.PI * seg(t, q + .5, q + .72)) * 20; }); box(780, 1160, hop);
    tf.forEach((q, i) => { const k = seg(t, q + .1, q + .5); if (k > 0 && k < 1) note(g, L(800, 780, k), L(830, 940, k * k) - Math.sin(k * Math.PI) * 30, L(.8, .55, k), Math.sin(k * 5) * .5, ...NC[i % 3]); S.burst(g, 780, 936, t, q + .5, '#fff2a8', 9, 110); });
    shadow(g, SX, 1340, 150, 22);
    const fl = Math.sin(t * 7) * 6, exp = t < B[1] ? S.mix('worry', 'sad', .35) : S.mix(S.mix('worry', 'shock', seg(t, B[1], B[1] + .25)), 'think', k2);
    S.person(g, SX, SY, SS, 'sum', { t, seed: 3, legs: 'stand', exp, look: [L(L(0, .9, k1), .75, k2), L(.4, .15, k1)], tilt: L(-.07, .08, k1), sweat: t < B[1] + .3, frontArms: 1, L: [-184, 334 + fl], R: [L(184, 108, k2), L(334 - fl, -226 + Math.sin(t * 15) * 9, k2)],
      prop: G => { for (const d of [-1, 1]) { const w = d < 0 ? fl : -fl; S.poly(G, [[d * 60, 304], [d * 104, 290], [d * 190, 314 + w], [d * 202, 368 + w], [d * 130, 376], [d * 70, 352]], '#fff8ea', 7); S.line(G, [[d * 106, 314], [d * 176, 338 + w]], '#d8cdbb', 5); } } });
    const mk2 = seg(t, .12, B[1]), aw = io(seg(t, B[1], D)), mx = SX + 150 + out(mk2) * 150 + Math.sin(t * 5) * 30 * mk2 - aw * 250, my = SY + 256 - out(mk2) * 330 + Math.cos(t * 6.3) * 24 * mk2 - aw * 420; moth(mx, my, 1.05, t);
    if (mk2 < .5) for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha = .6 * (1 - mk2 * 2); S.ell(g, SX + 170 + i * 22 + mk2 * 60, SY + 262 - i * 16 - mk2 * 40, 10 + mk2 * 30, 8 + mk2 * 22, '#f6ead0', 0); g.restore(); }
    if (k2 > 0) S.at(g, 590, 790, back(k2), Math.sin(t * 3) * .1, () => S.text(g, '?', 0, 0, { size: 210, col: '#ffd23f' }));
  });
  S.layer(g, cam, 1.35, () => { for (const [x, a, l, i] of [[1130, -2.5, 330, 0], [1140, -2.1, 380, 1], [1150, -1.75, 300, 2], [-60, -.7, 300, 3], [-70, -1.1, 340, 4]]) leaf(g, x, 1700, l, a + Math.sin(t * 1.3 + i) * .04, i % 2 ? '#1f7a4a' : '#2a9558'); });
  S.finish(g, t, { vig: .24 }); };
