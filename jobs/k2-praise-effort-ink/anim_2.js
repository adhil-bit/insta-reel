// One steep sum on the slate. Left: the pen is put down beside a crown that starts to crack. Right: a pencil worn short keeps writing beside the seedling.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
function crown(b, x, y, s, o = {}) { b.push(x, y, s, o.rot ?? 0); const P = [[-150, -44], [-172, -176], [-128, -100], [-86, -206], [-42, -100], [0, -236], [42, -100], [86, -206], [128, -100], [172, -176], [150, -44]];
  b.fill(P, { col: o.col ?? '#d2a03c', L: 60 }); b.poly([...P, P[0]], { w: 7 }); const B = [[-156, -48], [156, -48], [150, 0], [-150, 0]]; b.fill(B, { col: o.band ?? '#a97a2a', L: 30 }); b.poly([...B, B[0]], { w: 7 });
  for (const [px, py] of [[-172, -176], [-86, -206], [0, -236], [86, -206], [172, -176]]) { b.disc(px, py - 8, 13, { col: 'paper', L: 6 }); b.circle(px, py - 8, 13, { w: 4 }); }
  b.fill([[0, -42], [18, -24], [0, -6], [-18, -24]], { col: 'accent', L: 8 }); b.disc(-82, -24, 10, { col: '#5f7f95', L: 5 }); b.disc(82, -24, 10, { col: '#5f7f95', L: 5 });
  b.line(-112, -62, -100, -92, { w: 3, prof: 'flat', col: 'gray' }); b.line(14, -62, 22, -150, { w: 3, prof: 'flat', col: 'gray' }); b.line(104, -62, 116, -96, { w: 3, prof: 'flat', col: 'gray' }); b.pop(); }
function pot(b, x, y, s, h, o = {}) { b.push(x, y, s); const G = o.leaf ?? '#7f9468', sw = o.sway ?? 0, sx = u => 8 * Math.sin(u * 3) + sw * u * u;
  if (h > 0) { const pts = []; for (let i = 0; i <= 6; i++) pts.push([sx(i / 6 * h / 300), -128 - h * i / 6]); b.curve(pts, { w: 7, col: '#4f6b3a' });
    for (let i = 0; i * 72 + 46 < h; i++) { const hh = 46 + i * 72, L = Math.min(1, (h - hh) / 60) * (58 - i * 3), sd = i % 2 ? 1 : -1, x0 = sx(hh / 300), y0 = -128 - hh, lf = [[x0, y0], [x0 + sd * L * .45, y0 - L * .72], [x0 + sd * L * 1.5, y0 - L * .62], [x0 + sd * L * .95, y0 + L * .02]]; b.fill(lf, { col: G, smooth: true, L: 14 }); b.loop(lf, { w: 4 }); b.line(x0, y0, x0 + sd * L * 1.1, y0 - L * .42, { w: 2, prof: 'flat', amp: .4 }); }
    const tx = sx(h / 300), ty = -128 - h, f = o.flower ?? 0; if (f > 0) { for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + .3; b.disc(tx + Math.cos(a) * 30 * f, ty + Math.sin(a) * 30 * f, 21 * f, { col: 'accent', L: 6 }); } b.disc(tx, ty, 15 * f, { col: '#d9a23a', L: 6 }); b.circle(tx, ty, 15 * f, { w: 3 }); }
    else for (const sd of [-1, 1]) { const lf = [[tx, ty + 6], [tx + sd * 12, ty - 22], [tx + sd * 40, ty - 34], [tx + sd * 26, ty - 6]]; b.fill(lf, { col: G, smooth: true, L: 8 }); b.loop(lf, { w: 3.5 }); } }
  const P = [[-70, 0], [70, 0], [88, -110], [-88, -110]]; b.fill(P, { col: '#b5623f', L: 30 }); b.poly([...P, P[0]], { w: 7 }); const Rm = [[-100, -138], [100, -138], [98, -108], [-98, -108]]; b.fill(Rm, { col: '#c67a55', L: 20 }); b.poly([...Rm, Rm[0]], { w: 6 });
  b.line(-52, -84, -44, -22, { w: 3, prof: 'flat', col: 'paper' }); b.pop(); }
function slate(b, x, y, w, h, rot = 0) { b.push(x, y, 1, rot); const F = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], I = [[-w / 2 + 34, -h / 2 + 34], [w / 2 - 34, -h / 2 + 34], [w / 2 - 34, h / 2 - 34], [-w / 2 + 34, h / 2 - 34]];
  b.fill(F, { col: '#9a7446', L: 80 }); b.fill(I, { col: '#2b2a28', L: 120 }); b.poly([...F, F[0]], { w: 7 }); b.poly([...I, I[0]], { w: 4 }); for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.line(sx * w / 2, sy * h / 2, sx * (w / 2 - 34), sy * (h / 2 - 34), { w: 3, prof: 'flat' });
  b.line(-w / 2 + 60, -h / 2 + 17, -w / 2 + 180, -h / 2 + 17, { w: 2.5, prof: 'flat', col: '#6f5231' }); b.line(w / 2 - 200, h / 2 - 17, w / 2 - 70, h / 2 - 17, { w: 2.5, prof: 'flat', col: '#6f5231' }); b.pop(); }
function pencil(b, x, y, len, rot) { b.push(x, y, 1, rot); const a = -len, B = [[a, -12], [-34, -12], [-34, 12], [a, 12]]; b.fill(B, { col: '#d2a03c', L: 20 }); b.poly([...B, B[0]], { w: 5 }); b.fill([[-34, -12], [0, 0], [-34, 12]], { col: '#f1e3c4', L: 8 }); b.poly([[-34, -12], [0, 0], [-34, 12]], { w: 5 }); b.fill([[-11, -4], [0, 0], [-11, 4]], { L: 4 });
  b.box(a - 20, -12, 20, 24, { col: '#c67a55', L: 6 }); b.rect(a - 20, -12, 20, 24, { w: 4 }); b.line(a + 12, 0, -40, 0, { w: 2, prof: 'flat', col: 'gray' }); b.pop(); }
const B1 = D * 0.288, B2 = D * 0.473, B3 = D * 0.753;
const S = NBX.scene({ seed: 423 });
S.cam([[0, 540, 1000, 1.0], [B1, 540, 1030, 1.0], [D, 545, 1036, 1.01]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [540, 820, 480, 240] }, '#5f7f95', 0.16, { t0: -0.5, dur: 0.6, blur: 30 }); far.wash({ e: [800, 1180, 240, 150] }, NB.GREEN, 0.24, { t0: B3, dur: 1.2 });
mid.ink(-0.9, 0.2, b => { b.poly([[400, 660], [540, 612], [680, 660]], { w: 3.5, prof: 'flat' }); slate(b, 540, 826, 680, 340); }, { pen: false });
const paper = (b, x) => { const P = [[x - 184, 1062], [x + 186, 1058], [x + 182, 1272], [x - 186, 1276]]; b.fill(P, { col: '#fbf7ee', L: 50 }); b.poly([...P, P[0]], { w: 5 }); for (let i = 0; i < 4; i++) b.line(x - 160, 1108 + i * 44, x + 160, 1106 + i * 44, { w: 2, prof: 'flat', col: 'pale' }); };
mid.ink(-0.5, 0.5, b => paper(b, 320), { pen: false }); mid.ink(-0.4, 0.7, b => paper(b, 760), { pen: false });
mid.ink(-0.3, 0.5, b => { b.scribble(170, 1108, 150, { w: 3.5 }); b.scribble(170, 1152, 60, { w: 3.5 }); }, { pen: false });
mid.ink(-0.6, 0.3, b => crown(b, 430, 1090, 0.36), { pivot: [430, 1090], pen: false, fn: t => ({ rot: -0.2 * NBX.eout(cl((t - B2) / 0.5)) + 0.03 * Math.sin(t * 9) * cl((t - B2) / 0.3) }) });
mid.ink(-0.5, 0.3, b => { b.push(250, 1170, 1, 0); const P = [[-150, -13], [96, -13], [96, 13], [-150, 13]]; b.fill(P, { L: 40 }); b.fill([[96, -11], [150, 0], [96, 11]], { col: '#d2a03c', L: 8 }); b.poly([[96, -11], [150, 0], [96, 11]], { w: 4 }); b.box(-30, -13, 12, 26, { col: '#d2a03c', L: 4 }); b.line(-140, -22, -40, -22, { w: 5, prof: 'flat' }); b.line(-136, -5, 80, -5, { w: 2, col: 'paper', prof: 'flat' }); b.pop(); },
  { pivot: [400, 1170], boil: false, pen: false, fn: t => { const u = cl((t - B1) / 0.4), e = NBX.eout(u), bn = u >= 1 ? Math.abs(Math.sin((t - B1 - 0.4) * 14)) * 10 * Math.max(0, 1 - (t - B1 - 0.4) / 0.4) : 0; return { rot: NBX.mix(-1.0, 0.05, e), dy: NBX.mix(-18, 34, e) - bn, dx: NBX.mix(-150 + 5 * Math.sin(t * 16), 30, e) }; } });
const rows = [[606, 1106, 240], [606, 1150, 220], [606, 1194, 250], [606, 1238, 200]];
const q = t => 0.27 * cl(t / (B3 - 0.4)) + 0.73 * NBX.eio(cl((t - B3) / (D - B3 - 0.25)));
const at = u => { const k = Math.min(3.999, u * 4), i = Math.floor(k), f = k - i, r = rows[i]; return [r[0] + r[2] * f, r[1] + 7 * Math.sin(f * r[2] * 0.19 + i), i, f]; };
mid.live((g, t) => { const u = q(t); g.save(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < 4; i++) { const pr = cl(u * 4 - i); if (pr <= 0) break; const r = rows[i]; g.beginPath(); for (let k = 0; k <= 40 * pr; k++) { const f = k / 40, x = r[0] + r[2] * f, y = r[1] + 7 * Math.sin(f * r[2] * 0.19 + i); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  const s = cl((t - B2) / 0.3); if (s > 0) { g.strokeStyle = 'rgba(181,40,31,0.9)'; g.lineWidth = 6; g.beginPath(); g.moveTo(598, 1112); g.lineTo(598 + 260 * s, 1098); g.stroke(); } g.restore();
  const [x, y] = at(u), wob = Math.sin(t * 22) * 0.05; NBX.now(g, b => pencil(b, x, y, 96, 2.25 + wob), 9);
  NBX.now(g, b => pot(b, 892, 1086, 0.36, 60 + 130 * NBX.eio(cl((t - B3) / 1.4)), { sway: 5 * Math.sin(t * 2) }), 4);
  const k = cl((t - B2 - 0.15) / 0.5); if (k > 0) { g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; const Z = [[420, 1006], [434, 1030], [418, 1048], [436, 1070], [424, 1090]]; g.translate(430, 1090); g.rotate(-0.2 * NBX.eout(cl((t - B2) / 0.5))); g.translate(-430, -1090); g.beginPath(); Z.forEach((p, i) => { if (i / 4 <= k) i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.stroke(); g.restore(); }
  NBX.tag(g, 'പേന താഴെ വെച്ചു', 330, 1326, cl((t - B1 - 0.45) / 0.3) * (1 - cl((t - B3 + 0.25) / 0.25)), { size: 44 }); NBX.tag(g, 'ഒന്നുകൂടി നോക്കാം', 690, 1326, cl((t - B3 - 0.1) / 0.3), { size: 44, rot: 0.02, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const cam = S.camAt(t), sx = x => 540 + (x - cam.x) * cam.z, sy = y => 1000 + (y - cam.y) * cam.z;
  NBX.write(g, '347 × 68 = ?', sx(540), sy(862), cl((t - 0.15) / 0.9), { size: 104 * cam.z, font: 'Baloo, Inter', weight: 800, col: '#f3ecda' });
  const qq = cl((t - B2 - 0.1) / 0.3); if (qq > 0) { g.save(); g.globalAlpha = qq; g.font = '800 84px Baloo, Inter'; g.fillStyle = '#b5281f'; g.textAlign = 'center'; g.translate(sx(520), sy(1052)); g.rotate(0.12 * Math.sin(t * 5)); g.fillText('?', 0, 0); g.restore(); }
  NBX.ticks(g, 2, 6, t);
}); };
