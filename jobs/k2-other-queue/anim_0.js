// HOOK · Two lanes seen from above. Our red car sits in a dead lane while the next one streams past; it switches over, that lane brakes to a halt and the old lane drives off.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.505, B2 = D * 0.841, SLATE = '#5f7f96', OCH = '#d9a23a', SAGE = '#7f9a6c', RED = '#c2412d';
const LA = 470, LB = 730, YR = 1120, GAP = 268, V = 330, TS = B1 + 0.25, TG = B1 + 0.5, TILT = -0.07;
function sprite(w, h, fn, seed = 5) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.translate(w / 2, h / 2); const b = NBX.builder(seed); fn(b); NBX.paintAll(x, b.items, 0); return cv; }
const carTop = (col, seed) => sprite(200, 300, b => {
  const body = [[-42, -116], [42, -116], [56, -94], [59, -20], [57, 96], [45, 117], [-45, 117], [-57, 96], [-59, -20], [-56, -94]];
  b.fill(body.map(p => [p[0] + 12, p[1] + 12]), { col: 'rgba(30,26,22,0.2)', smooth: true });
  for (const [x, y] of [[-58, -72], [58, -72], [-58, 70], [58, 70]]) b.box(x - 8, y - 21, 16, 42, { L: 4 });
  b.fill(body, { col, smooth: true }); b.loop(body, { w: 6 });
  const ws = [[-43, -62], [43, -62], [37, -26], [-37, -26]], rw = [[-37, 52], [37, 52], [41, 80], [-41, 80]];
  b.fill(ws, { col: '#e6edf0' }); b.poly([...ws, ws[0]], { w: 3.5 }); b.fill(rw, { col: '#e6edf0' }); b.poly([...rw, rw[0]], { w: 3.5 });
  b.line(-37, -26, -37, 52, { w: 3, prof: 'flat' }); b.line(37, -26, 37, 52, { w: 3, prof: 'flat' }); b.line(-48, -8, -48, 44, { w: 2.4, prof: 'flat', col: 'gray' }); b.line(48, -8, 48, 44, { w: 2.4, prof: 'flat', col: 'gray' });
  b.line(-30, -52, -8, -34, { w: 2.4, prof: 'flat', col: 'gray' }); b.line(-56, -50, -72, -44, { w: 6 }); b.line(56, -50, 72, -44, { w: 6 });
  b.disc(-34, -106, 8, { col: '#f6e7a8', L: 4 }, 5); b.disc(34, -106, 8, { col: '#f6e7a8', L: 4 }, 5); b.box(-44, 106, 20, 8, { col: '#8c2a1e', L: 4 }); b.box(24, 106, 20, 8, { col: '#8c2a1e', L: 4 });
}, seed);
const CARS = [carTop(SLATE, 3), carTop('#a8a091', 4), carTop(OCH, 6), carTop(SAGE, 8), carTop('#7a6f86', 9)], MINE = carTop(RED, 11);
const rem = s => s <= 0 ? 0 : s < 0.6 ? V * s * s / 1.2 : V * (s - 0.3);
const fade = y => cl((y - 690) / 90) * cl((1390 - y) / 90);
function car(g, cv, x, y, a, rot = 0, brake = 0, sp = 0) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot);
  if (sp > 0.05) { g.strokeStyle = 'rgba(40,36,32,0.4)'; g.lineWidth = 3.5; g.lineCap = 'round'; for (const dx of [-40, 0, 40]) { g.beginPath(); g.moveTo(dx, 132); g.lineTo(dx, 132 + (36 + Math.abs(dx) * 0.5) * sp); g.stroke(); } }
  g.drawImage(cv, -100, -150); if (brake > 0) { g.fillStyle = `rgba(226,52,36,${0.9 * brake})`; for (const dx of [-34, 34]) { g.beginPath(); g.ellipse(dx, 112, 15, 8, 0, 0, TAU); g.fill(); } } g.restore(); }
const S = NBX.scene({ seed: 421 });
S.cam([[0, 540, 1040, 1.0], [B1, 545, 1045, 1.01], [D, 550, 1040, 1.02]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [220, 1060, 240, 380] }, SAGE, 0.2, { t0: -1, dur: 0.6, blur: 34 }); far.wash({ e: [960, 940, 160, 300] }, OCH, 0.16, { t0: -1, dur: 0.6, blur: 34 });
const rot = ([x, y]) => { const dx = x - 540, dy = y - 1040, cs = Math.cos(TILT), sn = Math.sin(TILT); return [625 + dx * cs - dy * sn, 1040 + dx * sn + dy * cs]; };
mid.wash({ p: [[340, 650], [860, 650], [860, 1480], [340, 1480]].map(rot) }, '#6e6a66', 0.3, { t0: -1, dur: 0.5, blur: 12, flat: true });
mid.ink(-2, -0.2, b => { b.push(625, 1040, 1, TILT); b.push(-540, -1040);
  b.line(340, 640, 340, 1486, { w: 7 }); b.line(860, 640, 860, 1486, { w: 7 }); b.line(322, 660, 322, 1470, { w: 2.6, prof: 'flat', col: 'gray' }); b.line(878, 660, 878, 1470, { w: 2.6, prof: 'flat', col: 'gray' });
  for (let y = 660; y < 1460; y += 96) b.line(600, y, 600, y + 52, { w: 7, col: '#f4ecd8', prof: 'flat', amp: .6 });
  for (let i = 0; i < 10; i++) { b.line(324, 690 + i * 80, 338, 704 + i * 80, { w: 2.4, prof: 'flat', col: 'gray' }); b.line(862, 700 + i * 80, 876, 714 + i * 80, { w: 2.4, prof: 'flat', col: 'gray' }); }
  for (const [x, y, r] of [[236, 1210, 44], [196, 1150, 30], [262, 1330, 50], [950, 1180, 46], [972, 1104, 28], [940, 760, 34]]) { b.disc(x + 8, y + 10, r, { col: 'rgba(30,26,22,0.16)', L: 6 }); b.disc(x, y, r, { col: SAGE, L: 10 }); b.disc(x - r * .2, y - r * .2, r * .55, { col: '#9bb487', a: .8, L: 6 }); b.arc(x, y, r, 0.4, 4.6, { w: 4 }); b.arc(x + r * .1, y + r * .1, r * .45, 3.4, 5.6, { w: 2.4, prof: 'flat' }); }
  b.pop(); b.pop(); }, { pen: false });
mid.live((g, t) => { g.translate(625, 1040); g.rotate(TILT); g.translate(-540, -1040);
  const rb = rem(TS - t), spB = cl((TS - t) / 0.6), ga = rem(t - TG), spA = cl((t - TG) / 0.6);
  for (let k = -9; k <= 3; k++) { if (k === 0) continue; const y = YR + GAP * k + rb; car(g, CARS[(k + 20) % 5], LB, y, fade(y), 0, 1 - spB, spB); }
  for (let j = -2; j <= 7; j++) { if (j === 0) continue; const y = YR + GAP * j - ga; car(g, CARS[(j * 2 + 21) % 5], LA, y, fade(y), 0, 1 - spA, spA); }
  const u = NBX.eio(cl((t - (B1 - 0.75)) / 0.8)); car(g, MINE, LA + (LB - LA) * u, YR - 14 * Math.sin(PI * u), 1, 0.5 * Math.sin(PI * u), u >= 1 || u <= 0 ? 1 : 0, 0);
  if (u > 0 && u < 1) { g.fillStyle = '#f0a020'; g.globalAlpha = Math.sin(t * 22) > 0 ? 1 : 0; g.beginPath(); g.arc(LA + (LB - LA) * u + 50, YR - 110, 9, 0, TAU); g.fill(); g.globalAlpha = 1; }
  // flow chevrons on whichever lane is moving
  const X = spB > spA ? LB : LA, a = Math.max(spB, spA); g.strokeStyle = RED; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; g.globalAlpha = a * Math.sin(PI * ph) * 0.9; const x = X + (X === LB ? 172 : -172), y = 1260 - 420 * ph; g.beginPath(); g.moveTo(x - 20, y + 20); g.lineTo(x, y); g.lineTo(x + 20, y + 20); g.stroke(); }
  g.globalAlpha = 1;
  NBX.ring(g, LA, YR, 96, 150, cl((t - 0.25) / 0.5) * (t < B1 - 0.8 ? 1 : 0), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'എന്റെ വരി', 240, 1000, cl((t - 0.4) / 0.3) * (1 - cl((t - B1 + 0.9) / 0.3)), { size: 46 });
  NBX.stamp(g, 'നിൽക്കും!', 315, 765, t, TS + 0.2, { size: 54, rot: -0.06 });
  NBX.tag(g, 'ശാപമാണോ?', 262, 1000, cl((t - B2) / 0.3), { size: 52, col: RED });
  NBX.ticks(g, 0, 6, t);
}); };
