// Three checkout lanes from above, trolleys as pieces on tracks. Ours (red) picks the shortest lane; then the card machine at that counter jams while the other lanes keep clearing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.376, B2 = D * 0.594, SLATE = '#5f7f96', OCH = '#d9a23a', SAGE = '#7f9a6c', RED = '#c2412d';
const LX = [240, 540, 840], Y0 = 905, GAP = 158;
function sprite(w, h, fn, seed = 5) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.translate(w / 2, h / 2); const b = NBX.builder(seed); fn(b); NBX.paintAll(x, b.items, 0); return cv; }
const trolley = (col, seed, goods) => sprite(180, 200, b => {
  const bk = [[-36, -64], [36, -64], [48, 44], [-48, 44]];
  b.fill(bk.map(p => [p[0] + 10, p[1] + 10]), { col: 'rgba(30,26,22,0.18)' }); for (const [x, y] of [[-40, -58], [40, -58], [-52, 40], [52, 40]]) b.disc(x, y, 8, { L: 3 });
  b.fill(bk, { col: '#f1ebdd' });
  goods.forEach(([x, y, r, cc, sq]) => { if (sq) { b.box(x - r, y - r * .8, r * 2, r * 1.6, { col: cc, L: 6 }); b.rect(x - r, y - r * .8, r * 2, r * 1.6, { w: 2.6, prof: 'flat' }); } else { b.disc(x, y, r, { col: cc, L: 6 }); b.arc(x, y, r, 0, TAU, { w: 2.6, prof: 'flat' }); } });
  for (const u of [-.5, 0, .5]) b.line(u * 72, -64, u * 96, 44, { w: 2, prof: 'flat', col: 'gray', amp: .4 }); for (const v of [-28, 8]) b.line(-40 - (v + 64) * .11, v, 40 + (v + 64) * .11, v, { w: 2, prof: 'flat', col: 'gray', amp: .4 });
  b.poly([...bk, bk[0]], { w: 6 }); b.line(-44, 44, -50, 68, { w: 5 }); b.line(44, 44, 50, 68, { w: 5 }); b.line(-58, 70, 58, 70, { w: 10, col, prof: 'flat' }); b.line(-58, 76, 58, 76, { w: 2.4, prof: 'flat' });
}, seed);
const G1 = [[-14, -30, 16, OCH, 1], [16, 6, 15, SAGE], [-16, 16, 13, SLATE, 1]], G2 = [[10, -32, 15, SAGE], [-14, 0, 17, '#b5633a', 1], [18, 20, 12, OCH]], G3 = [[-10, -24, 18, SLATE, 1], [14, 12, 14, OCH]];
const TR = [trolley('#3b3b3b', 3, G1), trolley('#3b3b3b', 4, G2), trolley('#3b3b3b', 6, G3)], MINE = trolley(RED, 9, [[-12, -28, 15, OCH], [14, -2, 15, RED, 1], [-14, 20, 12, SAGE]]);
function put(g, cv, x, y, a = 1, rot = 0, s = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.scale(1.08, 1.08); g.drawImage(cv, -90, -100); g.restore(); }
const steps = (t, arr) => arr.reduce((n, s) => n + NBX.eio(cl((t - s) / 0.6)), 0);
const S1 = [D * 0.2, B2 + 0.2, B2 + 1.9], S3 = [D * 0.1, B1 + 0.2, B2 - 0.5];
const S = NBX.scene({ seed: 422, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [B1, 540, 1040, 1.02], [B2 + 0.8, 560, 1020, 1.04], [D, 565, 1015, 1.05]]);
const far = S.layer(0.7), mid = S.layer(1);
far.wash({ e: [540, 1060, 560, 420] }, '#cfc2a8', 0.3, { t0: -1, dur: 0.6, blur: 40 }); far.wash({ e: [540, 740, 520, 90] }, SLATE, 0.2, { t0: -1, dur: 0.6, blur: 30 });
// floor tracks and the three counters
mid.ink(-2, -0.2, b => {
  LX.forEach((x, i) => { for (const dx of [-84, 84]) b.line(x + dx, 830, x + dx, 1470, { w: 3, prof: 'flat', col: 'gray', dash: [18, 14] });
    b.box(x - 104, 690, 208, 104, { col: '#d9c7a0', L: 30 }); b.box(x - 104, 794, 208, 16, { col: '#a58c62', L: 10 }); b.rect(x - 104, 690, 208, 104, { w: 6 }); b.line(x - 104, 810, x + 104, 810, { w: 5 });
    b.box(x - 90, 704, 96, 76, { col: '#3b3b3b', L: 12 }); for (let k = 0; k < 4; k++) b.line(x - 82 + k * 24, 708, x - 82 + k * 24, 776, { w: 2, col: 'paper', prof: 'flat', amp: .3 });
    b.box(x + 22, 700, 66, 50, { col: SLATE, L: 10 }); b.rect(x + 22, 700, 66, 50, { w: 4 }); b.box(x + 30, 708, 34, 16, { col: '#e6edf0', L: 4 }); b.box(x + 44, 760, 26, 26, { col: '#2b2b2b', L: 4 });
    b.disc(x - 132, 672, 26, { col: i === 1 ? '#f1ebdd' : '#f1ebdd', L: 8 }); b.circle(x - 132, 672, 26, { w: 4 }); b.text(String(i + 1), x - 132, 687, { size: 40, font: 'Baloo, Inter', weight: '800', L: 6 }); });
  for (let i = 0; i < 14; i++) { const x = 40 + b.R() * 1000, y = 860 + b.R() * 580; b.line(x, y, x + 30, y, { w: 2, prof: 'flat', col: 'pale' }); }
}, { pen: false });
// the big card machine (appears when the card fails)
mid.ink(B2 + 0.15, B2 + 0.9, b => { b.push(815, 1255, 0.9, 0.06);
  const body = [[-96, -150], [96, -150], [112, -120], [104, 150], [84, 170], [-84, 170], [-104, 150], [-112, -120]]; b.fill(body.map(p => [p[0] + 12, p[1] + 14]), { col: 'rgba(30,26,22,0.2)' }); b.fill(body, { col: '#46535e', L: 40 }); b.poly([...body, body[0]], { w: 7 });
  b.box(-76, -122, 152, 96, { col: '#e6edf0', L: 20 }); b.rect(-76, -122, 152, 96, { w: 5 });
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { b.box(-70 + k * 52, -6 + r * 40, 36, 26, { col: r === 3 && k === 2 ? '#7f9a6c' : r === 3 && k === 0 ? RED : '#cfd6da', L: 4 }); b.rect(-70 + k * 52, -6 + r * 40, 36, 26, { w: 2.4, prof: 'flat' }); }
  b.line(-60, -150, 60, -150, { w: 9, prof: 'flat' }); b.pop(); }, { ghost: 0 });
mid.live((g, t) => {
  const n1 = steps(t, S1), n3 = steps(t, S3);
  for (let i = 0; i < 4; i++) { const k = i - n1; put(g, TR[i % 3], LX[0], Y0 + GAP * Math.max(k, k * 0.55), cl(1 + k * 1.5) * cl((1480 - (Y0 + GAP * k)) / 90)); }
  for (let i = 0; i < 4; i++) { const k = i - n3; put(g, TR[(i + 1) % 3], LX[2], Y0 + GAP * Math.max(k, k * 0.55), cl(1 + k * 1.5)); }
  // lane 2: stuck all scene. The front trolley shudders at the counter once the card fails
  const jam = cl((t - B2) / 0.3); put(g, TR[2], LX[1] + jam * 3 * Math.sin(t * 30), Y0); put(g, TR[0], LX[1], Y0 + GAP);
  // ours: rolls in, looks left and right, joins the short lane
  const inn = NBX.eout(cl((t - 0.25) / 0.8)), go = NBX.eio(cl((t - B1 + 0.5) / 0.7)), look = (1 - go) * inn * 0.3 * Math.sin((t - 1) * 3.2), y = 1620 - 215 * inn - (1405 - (Y0 + 2 * GAP)) * go;
  put(g, MINE, LX[1] + 30 * Math.sin(look * 3) * (1 - go), y, 1, look);
  g.save(); g.globalAlpha = 1 - cl((t - B1 - 0.6) / 0.3); NBX.ring(g, LX[1], Y0 + GAP * 0.5, 120, 190, cl((t - B1 + 0.9) / 0.5), { w: 8 }); g.restore();
  NBX.tag(g, 'ജോസേട്ടൻ', LX[1] - 20, Y0 + 2 * GAP + 135, cl((t - B1 - 0.3) / 0.3), { size: 48 });
  // the card fails: red pulse at counter 2, the big machine rejects the card again and again
  if (t > B2) { NBX.pulse(g, LX[1] + 57, 773, 46, t, { a: 0.9, n: 2 });
    const a = cl((t - B2 - 0.5) / 0.3), cyc = ((t - B2 - 0.6) * 0.9) % 1, ins = t < B2 + 0.6 ? 0 : cyc < 0.35 ? cyc / 0.35 : cyc < 0.6 ? 1 : 1 - (cyc - 0.6) / 0.4, bad = cyc > 0.35 && cyc < 0.95 && t > B2 + 0.6;
    g.save(); g.translate(815, 1255); g.rotate(0.06); g.scale(0.9, 0.9); g.globalAlpha = a;
    g.save(); g.translate(0, -250 + 86 * ins); g.fillStyle = OCH; g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.beginPath(); g.roundRect(-58, -44, 116, 150, 10); g.fill(); g.stroke(); g.fillStyle = '#3b3b3b'; g.fillRect(-58, -22, 116, 20); g.fillStyle = '#f1ebdd'; g.fillRect(-40, 14, 30, 22); g.restore();
    g.fillStyle = '#46535e'; g.fillRect(-92, -150, 184, 26); g.strokeStyle = '#1b1b1b'; g.lineWidth = 6; g.beginPath(); g.moveTo(-64, -150); g.lineTo(64, -150); g.stroke();
    if (bad) { g.strokeStyle = RED; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.moveTo(-28, -102); g.lineTo(28, -46); g.moveTo(28, -102); g.lineTo(-28, -46); g.stroke(); } else { g.fillStyle = '#7a868e'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-26 + i * 26, -74, 7, 0, TAU); g.fill(); } }
    g.restore(); if (bad) NBX.burst(g, 815, 1185, 175, cl((cyc - 0.35) / 0.3), { n: 10, w: 5 }); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
