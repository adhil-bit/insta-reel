// HOOK · the tiled-roof house in the monsoon is on the paper at frame 1; a torn umbrella leaks in the foreground. Then the same rain turns warm: the windows light up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SL = '#5f7f95', B1 = D * 0.407, B2 = D * 0.85;
const S = NBX.scene({ seed: 311 });
S.cam([[0, 540, 1092, 1.0], [1.4, 548, 1098, 1.035, 'out'], [D, 560, 1104, 1.065]]);
const far = S.layer(0.45), mid = S.layer(1), near = S.layer(1.25);
function rainIn(g, t, x0, x1, y0, y1, n, col, a, seed) { const R = NBX.rng(seed); g.save(); g.strokeStyle = col; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const v = .6 + R() * .8, px = x0 + R() * (x1 - x0), ph = (R() + t * 1.5 * v) % 1, y = y0 + ph * (y1 - y0), x = px - ph * 60, f = Math.min(1, ph * 5, (1 - ph) * 7); g.globalAlpha = a * f * (.3 + .4 * v); g.lineWidth = 2 + 1.8 * v; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7 * v, y + 48 * v); g.stroke(); } g.restore(); }
function drop(g, x, y, r, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath(); g.moveTo(x, y - r * 1.9); g.quadraticCurveTo(x + r * 1.25, y - r * .1, x, y + r); g.quadraticCurveTo(x - r * 1.25, y - r * .1, x, y - r * 1.9); g.fill(); g.restore(); }
function umbrella(b, x, y, s, rot) { b.push(x, y, s, rot); const R = 235, ry = 178, top = [], sc = [], N = 4, w = 2 * R / N;
  for (let i = 0; i <= 22; i++) { const a = Math.PI + i / 22 * Math.PI; top.push([Math.cos(a) * R, Math.sin(a) * ry]); }
  for (let k = 0; k < N; k++) { const x1 = R - k * w; for (let i = 1; i <= 6; i++) { const u = i / 6; sc.push([x1 - u * w, -Math.sin(Math.PI * u) * 30]); } }
  b.fill([...top, ...sc], { L: 130 });
  for (let k = 1; k < N; k++) { const xx = -R + k * w; b.curve([[0, -ry], [xx * .6, -ry * .7], [xx, 0]], { w: 2.4, col: 'paper', prof: 'flat', amp: .6 }); }
  b.line(0, -ry + 4, 0, -ry - 36, { w: 8, prof: 'tip' }); for (const xx of [-R, -R + w, R - w, R]) b.disc(xx, 2, 6, { L: 6 });
  b.line(0, -6, 0, 236, { w: 7, prof: 'flat' });
  b.fill([[74, -100], [110, -124], [100, -86], [130, -64], [90, -54]], { col: 'paper', L: 20 }); b.poly([[74, -100], [110, -124], [100, -86], [130, -64]], { w: 2.5, col: 'gray', prof: 'flat' });      // the tear
  b.fill([[-26, 214], [22, 204], [34, 262], [-250, 470], [-330, 420], [-30, 262]], { L: 60 }); b.line(-58, 258, -22, 300, { w: 9, col: 'paper', prof: 'flat', amp: .5 });               // hand and sleeve
  const A = { tear: b.pt(100, -40), grip: b.pt(0, 240) }; b.pop(); return A; }
far.wash({ e: [600, 790, 560, 140] }, '#55636f', 0.36, { t0: -1, dur: 0.6, blur: 30 });
far.wash({ e: [690, 1110, 380, 230] }, NB.GOLD, 0.36, { t0: B1, dur: 1.3 });
far.ridge(1200, 70, 'rgba(80,100,110,0.24)', { seed: 5, t0: -1 });
far.ink(-1.5, -0.2, b => NBX.palm(b, 1010, 1260, 0.6, { lean: 46, flip: true }), { pivot: [1010, 1260], sway: 0.02, hz: 0.6, pen: false });
const rc = t => NBX.mixCol([120, 116, 110], [70, 106, 136], cl((t - B1) / 1.0));
mid.live((g, t) => { rainIn(g, t, 470, 1140, 650, 1300, 46, rc(t), 0.95, 4); rainIn(g, t, -40, 520, 650, 850, 14, rc(t), 0.95, 9); });
mid.wash({ e: [640, 1330, 520, 46] }, SL, 0.3, { t0: -1, dur: 0.5 });
let Hs; mid.ink(-2, -0.15, b => { Hs = NBX.house(b, 670, 1300, 1.1, { wall: '#e6d6ad' }); }, { pen: false });
mid.ink(-0.7, 0.45, b => NBX.ground(b, -200, 1280, 1302, { tufts: 4, stones: 2 }));
mid.live((g, t) => { const w = cl((t - B1 - 0.2) / 0.8);                                     // windows and door light up; eaves drip; puddles ring
  if (w > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(238,176,62,${0.9 * w * (0.9 + 0.1 * Math.sin(t * 9))})`; for (const p of [Hs.win, Hs.win2]) g.fillRect(p[0] - 21, p[1] - 23, 42, 46); g.restore();
    g.save(); g.globalAlpha = 0.85 * w; g.fillStyle = '#e9b24a'; g.fillRect(Hs.door[0] - 22, Hs.door[1] - 40, 44, 84); g.restore(); }
  for (let i = 0; i < 10; i++) { const ph = (t * 1.3 + i * 0.37) % 1; drop(g, 400 + i * 60, 1166 + ph * ph * 130, 5.5, rc(t), Math.min(1, ph * 6, (1 - ph) * 5) * 0.9); }
  for (const [x, y, w2] of [[560, 1340, 90], [860, 1352, 70], [730, 1372, 60]]) NBX.ripples(g, x, y, w2, t + x * 0.01, { col: SL, a: 0.8 }); });
let U; near.ink(-1.7, -0.05, b => { U = umbrella(b, 262, 1010, 1, -0.1); }, { pivot: [262, 1250], sway: 0.012, hz: 0.5, pen: false });
near.live((g, t) => { for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3) % 1; drop(g, U.tear[0] - 6 * ph, U.tear[1] + ph * ph * 330, 13 - 3 * ph, '#4f7896', Math.min(1, ph * 8, (1 - ph) * 6)); }
  NBX.ripples(g, U.tear[0] - 8, 1326, 80, t * 1.4, { col: '#4f7896', a: 0.9 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ശല്യമായ മഴ', 700, 716, t, 0.9, { size: 62, rot: -0.06 });
  NBX.underline(g, 510, 718, 380, cl((t - B1 - 0.3) / 0.4), { single: true, col: '#1b1b1b', w: 9 });
  const w = NBX.write(g, 'എന്തുകൊണ്ട്?', 610, 1322, cl((t - B2) / 0.5), { size: 70, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 610 - w / 2, 1340, w, cl((t - B2 - 0.35) / 0.4), { single: true, w: 7 });
  NBX.ticks(g, 0, 6, t);
}); };
