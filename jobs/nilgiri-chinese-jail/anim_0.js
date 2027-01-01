// HOOK · wide: the hairpin road climbs through tea slopes to a stone jail half lost in mist. Cover complete at t = 0; the mist thins, a barred window is ringed.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.308, B2 = D * 0.546, B3 = D * 0.908;
const SAGE = '#8fa07a', SAGED = '#566f50', SLATE = '#6f8fa6', OCH = '#d9b25a', STONE = '#d9d2c0', STONED = '#b9b1a0', ROOFC = '#34302c', DARK = '#262320', CREAM = '#f4ecd8', TER = '#c0704a';
// stone jail: two-storey cell block with rows of small barred windows behind a high perimeter wall, gatehouse and corner sentry boxes. (x, y) = ground centre, about 700 wide at s = 1
function jail(b, x, y, s = 1, o = {}) { b.push(x, y, s); const WALLC = '#cfc8b6', BLK = '#ddd6c4';
  b.box(-276, -300, 552, 240, { col: BLK, L: 30 }); b.poly([[-276, -100], [-276, -300], [276, -300], [276, -100]], { w: 5.5 });
  const rf = [[-300, -296], [-236, -356], [236, -356], [300, -296]]; b.fill(rf, { col: ROOFC, L: 40 }); b.poly([...rf, rf[0]], { w: 5 });
  for (let i = 0; i < 12; i++) b.line(-262 + i * 48, -300, -218 + i * 40, -352, { w: 1.8, col: '#6d665c', prof: 'flat', amp: .4 });
  b.line(-276, -206, 276, -206, { w: 2.4, prof: 'flat', col: 'gray' });
  for (const wy of [-276, -186]) for (let i = 0; i < 8; i++) { const wx = -238 + i * 68; b.box(wx - 15, wy, 30, 42, { col: DARK, L: 4 }); for (const k of [-6, 6]) b.line(wx + k, wy + 2, wx + k, wy + 40, { w: 2.2, col: BLK, prof: 'flat', amp: .2 }); b.line(wx - 20, wy + 44, wx + 20, wy + 44, { w: 3.2, prof: 'flat', amp: .4 }); }
  for (let i = 0; i < 16; i++) { const hx = -262 + b.R() * 520, hy = -290 + b.R() * 170; b.line(hx, hy, hx + 14 + b.R() * 16, hy, { w: 1.6, col: 'gray', prof: 'flat', amp: .4 }); }
  b.box(-350, -122, 700, 122, { col: WALLC, L: 40 }); b.poly([[-350, 0], [-350, -122], [350, -122], [350, 0]], { w: 6 }); b.line(-360, -124, 360, -124, { w: 10, prof: 'flat' });
  for (let r = 0; r < 4; r++) { b.line(-346, -98 + r * 25, 346, -98 + r * 25, { w: 1.7, col: 'gray', prof: 'flat', amp: .7 }); for (let i = 0; i < 12; i++) { const xx = -330 + i * 58 + (r % 2) * 29 + (b.R() - .5) * 10; if (Math.abs(xx) > 100) b.line(xx, -98 + r * 25, xx, -73 + r * 25, { w: 1.7, col: 'gray', prof: 'flat', amp: .3 }); } }
  for (const bx of [-226, 226]) { b.fill([[bx - 16, 0], [bx - 10, -110], [bx + 10, -110], [bx + 16, 0]], { col: '#c2bba9', L: 10 }); b.poly([[bx - 16, 0], [bx - 10, -110], [bx + 10, -110], [bx + 16, 0]], { w: 3.5 }); }
  b.box(-92, -196, 184, 196, { col: '#c6bfad', L: 30 }); b.poly([[-92, 0], [-92, -196], [92, -196], [92, 0]], { w: 6 }); b.line(-104, -198, 104, -198, { w: 10, prof: 'flat' }); b.fill([[-70, -204], [-70, -222], [70, -222], [70, -204]], { col: '#c6bfad', L: 8 }); b.poly([[-70, -204], [-70, -222], [70, -222], [70, -204]], { w: 4 });
  const ar = [[-50, 0], [-50, -92]]; for (let i = 0; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI; ar.push([Math.cos(a) * 50, -92 + Math.sin(a) * 50]); } ar.push([50, 0]); b.fill(ar, { col: DARK, L: 20 }); b.poly(ar, { w: 6 });
  for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; b.line(Math.cos(a) * 54, -92 + Math.sin(a) * 54, Math.cos(a) * 70, -92 + Math.sin(a) * 70, { w: 2.2, prof: 'flat', amp: .2 }); }
  b.line(0, -140, 0, -2, { w: 2.4, col: '#8d857a', prof: 'flat', amp: .2 }); for (const yy of [-96, -56, -22]) b.line(-46, yy, 46, yy, { w: 4, col: '#8d857a', prof: 'flat', amp: .3 }); b.box(-34, -84, 22, 18, { col: '#8d857a', L: 3 });
  b.box(-22, -180, 44, 26, { col: CREAM, L: 4 }); b.rect(-22, -180, 44, 26, { w: 2.6 });
  for (const tx of [-350, 350]) { b.box(tx - 30, -172, 60, 172, { col: '#c6bfad', L: 16 }); b.rect(tx - 30, -172, 60, 172, { w: 5 }); b.fill([[tx - 42, -172], [tx, -220], [tx + 42, -172]], { col: ROOFC, L: 10 }); b.box(tx - 8, -150, 16, 34, { col: DARK, L: 4 }); b.line(tx - 28, -96, tx + 28, -96, { w: 1.8, col: 'gray', prof: 'flat' }); b.line(tx - 28, -48, tx + 28, -48, { w: 1.8, col: 'gray', prof: 'flat' }); }
  const A = { gate: b.pt(0, 0), roof: b.pt(0, -356), win: b.pt(170, -255), plaque: b.pt(0, -167), top: b.pt(0, -360) }; b.pop(); return A; }
// rows of clipped tea bushes that follow a contour polyline, repeated downhill
function teaRows(b, pts, rows, dy, o = {}) { const P = roadPts(pts), sp = o.sp ?? 26; for (let r = 0; r < rows; r++) { const k = 1 + r * (o.grow ?? .05); let acc = (r % 2) * sp * .5; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); acc += d; if (acc < sp * k) continue; acc = 0; const x = P[i][0] + (b.R() - .5) * 5, y = P[i][1] + (o.y0 ?? 18) + r * dy * k + (b.R() - .5) * 3; if (o.skip && o.skip(x, y)) continue; b.disc(x, y, 10.5 * k, { col: o.col ?? SAGED, a: (o.a ?? .85) * (1 - r / rows * (o.fade ?? .5)), L: 2 }, 5.6 * k); } } }
// slender shade tree (silver oak) standing in the tea
function oak(b, x, y, s = 1) { b.push(x, y, s); b.curve([[0, 0], [3, -70], [-2, -150]], { w: 6, prof: 'root', amp: .8 }); for (const [cx, cy, r] of [[-2, -160, 26], [12, -126, 22], [-14, -112, 20], [6, -92, 17], [0, -190, 17]]) b.disc(cx, cy, r, { col: SAGED, a: .8, L: 6 }, r * .72); b.line(0, -100, 16, -122, { w: 2.5, prof: 'tip' }); b.pop(); }
// drifting mist: soft paper-coloured puffs. list: [x, y, rx, ry, speed]
function mistPuffs(g, t, list, a = 1) { if (a <= 0) return; g.save(); for (const [x, y, rx, ry, sp, ph = 0] of list) { const xx = x + Math.sin(t * sp + ph) * 70 + t * sp * 18; g.save(); g.translate(xx, y); g.scale(1, ry / rx); const gr = g.createRadialGradient(0, 0, rx * .1, 0, 0, rx); gr.addColorStop(0, `rgba(238,232,219,${.92 * a})`); gr.addColorStop(.6, `rgba(238,232,219,${.55 * a})`); gr.addColorStop(1, 'rgba(238,232,219,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 6.3); g.fill(); g.restore(); } g.restore(); }
// a road as a ribbon through points, width w0 (near, first point) -> w1 (far)
function roadPts(pts) { let P = pts; for (let k = 0; k < 3; k++) { const o = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const a = P[i], c2 = P[i + 1]; o.push([a[0] * .75 + c2[0] * .25, a[1] * .75 + c2[1] * .25], [a[0] * .25 + c2[0] * .75, a[1] * .25 + c2[1] * .75]); } o.push(P[P.length - 1]); P = o; } return P; }
function road(g, P, w0, w1, o = {}) { const n = P.length; g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; for (const pass of [0, 1]) { g.strokeStyle = pass ? (o.col ?? '#efe7d4') : NB.style.ink; for (let i = 1; i < n; i++) { const w = w0 + (w1 - w0) * i / (n - 1); g.lineWidth = pass ? w : w + (o.lw ?? 9); g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i][0], P[i][1]); g.stroke(); } } g.restore(); }
function along(P, u) { const f = Math.max(0, Math.min(1, u)) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), q = f - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * q, P[i][1] + (P[i + 1][1] - P[i][1]) * q]; }

// leg irons lying on the ground: two hinged cuffs joined by a chain. (x, y) = ground centre. open 0 (locked) -> 1 (sprung open)
function shackles(g, x, y, s = 1, open = 0, a = 1) { if (a <= 0) return; const ink = NB.style.ink; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = 'rgba(40,36,32,0.14)'; g.beginPath(); g.ellipse(0, 4, 230, 16, 0, 0, 6.3); g.fill();
  for (let i = 0; i < 7; i++) { const u = (i + .5) / 7, cx = -104 + 208 * u, cy = -34 + 100 * u * (1 - u); g.save(); g.translate(cx, cy); g.rotate((i % 2 ? .5 : -.35) + (u - .5) * -.8); g.strokeStyle = ink; g.lineWidth = 8; g.beginPath(); g.ellipse(0, 0, 21, i % 2 ? 7 : 11, 0, 0, 6.3); g.stroke(); g.strokeStyle = '#7d776d'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(0, 0, 21, i % 2 ? 7 : 11, 0, 3.6, 5.2); g.stroke(); g.restore(); }
  for (const d of [-1, 1]) { const cx = d * 158, cy = -50, r = 46; g.strokeStyle = ink; g.lineWidth = 15; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI); g.stroke(); g.strokeStyle = '#7d776d'; g.lineWidth = 3.5; g.beginPath(); g.arc(cx, cy, r + 2, .5, 2.2); g.stroke();
    g.save(); g.translate(cx - d * r, cy); g.rotate(-d * open * 1.15); g.translate(d * r, 0); g.strokeStyle = ink; g.lineWidth = 15; g.beginPath(); g.arc(0, 0, r, Math.PI, Math.PI * 2); g.stroke(); g.strokeStyle = '#7d776d'; g.lineWidth = 3.5; g.beginPath(); g.arc(0, 0, r + 2, 3.8, 5.4); g.stroke(); g.fillStyle = ink; g.fillRect(d * r - 12, -14, 24, 20); g.restore();
    g.fillStyle = ink; g.beginPath(); g.arc(cx - d * r, cy, 11, 0, 6.3); g.fill(); g.fillRect(cx + d * r - 13, cy - 2, 26, 22); g.fillStyle = '#ece5d6'; g.beginPath(); g.arc(cx + d * r, cy + 9, 4, 0, 6.3); g.fill(); }
  g.restore(); }
// small hill cottage: stone base, tiled roof, chimney, door, one window. (x, y) = ground centre, about 300 wide at s = 1. Anchors win, door, chimney
function cottage(b, x, y, s = 1, o = {}) { b.push(x, y, s, 0, o.flip ? -1 : 1);
  b.box(-130, -150, 260, 150, { col: o.wall ?? '#ece3cf', L: 20 }); b.poly([[-130, 0], [-130, -150], [130, -150], [130, 0], [-130, 0]], { w: 5.5 }); b.box(-130, -26, 260, 26, { col: STONED, L: 8 }); b.line(-130, -26, 130, -26, { w: 2.6, prof: 'flat' });
  const rf = [[-162, -142], [-96, -246], [96, -246], [162, -142]]; b.fill(rf, { col: o.roof ?? TER, L: 30 }); b.poly([...rf, rf[0]], { w: 5.5 }); for (let i = 0; i < 8; i++) b.line(-136 + i * 40, -146, -82 + i * 25, -242, { w: 2, col: '#7d4a30', prof: 'flat', amp: .4 });
  b.box(52, -290, 30, 50, { col: '#ece3cf', L: 6 }); b.rect(52, -290, 30, 50, { w: 4 }); b.line(46, -290, 88, -290, { w: 6, prof: 'flat' });
  b.box(-92, -104, 52, 104, { col: '#5a4632', L: 10 }); b.rect(-92, -104, 52, 104, { w: 4.5 }); b.disc(-50, -52, 4, { col: OCH, L: 2 });
  if (!o.noWin) { b.box(22, -112, 70, 60, { col: o.glass ?? '#3a3632', L: 8 }); b.rect(22, -112, 70, 60, { w: 4.5 }); b.line(16, -50, 98, -50, { w: 5, prof: 'flat' }); }
  const A = { win: [b.pt(22, -112), b.pt(92, -52)], door: b.pt(-66, 0), chimney: b.pt(67, -294) }; b.pop(); return A; }
const S = NBX.scene({ seed: 611 });
S.cam([[0, 540, 1050, 1.0], [B1, 530, 1040, 1.03], [B2 + 0.8, 510, 1020, 1.07, 'out'], [D, 510, 1020, 1.09]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.3);
sky.wash({ e: [800, 820, 300, 150] }, SLATE, 0.22, { t0: -1, dur: 0.5, blur: 30 });
far.ridge(880, 120, 'rgba(90,120,135,0.26)', { seed: 9, freq: 300, t0: -1 }); far.ridge(990, 80, 'rgba(90,120,110,0.28)', { seed: 21, freq: 210, t0: -1 });
sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 670, speed: 22, x0: 520, s: 0.8 }));
// the hill behind the jail
const HT = [[-220, 1090], [-40, 960], [150, 850], [330, 780], [480, 760], [640, 800], [800, 900], [960, 990], [1260, 1060]];
mid.wash({ p: [...HT, [1260, 1200], [-220, 1200]] }, SAGE, 0.55, { t0: -1, dur: 0.5, blur: 10 });
mid.ink(-2, -1, b => { teaRows(b, HT, 8, 36, { sp: 27, skip: (x, y) => y > 1130 }); b.curve(HT, { w: 5 }); oak(b, 900, 962, 0.7); oak(b, 30, 940, 0.7); }, { pen: false, boil: false });
// the jail on its shelf
let J; mid.ink(-2, -0.6, b => { J = jail(b, 430, 1124, 0.8); }, { pen: false });
// the lower slope with the road; it dissolves into the paper below
const FT = [[-220, 1170], [120, 1136], [430, 1124], [800, 1132], [1260, 1180]];
mid.wash({ p: [...FT, [1260, 1400], [-220, 1400]] }, SAGE, 0.6, { t0: -1, dur: 0.5, blur: 26 });
mid.ink(-2, -1, b => { teaRows(b, FT, 7, 38, { sp: 27, y0: 26, fade: 0.75, skip: (x, y) => y > 1410 }); b.curve(FT, { w: 5.5 }); oak(b, 960, 1190, 1.0); oak(b, 1010, 1210, 0.8); }, { pen: false, boil: false });
const RD = roadPts([[1060, 1540], [900, 1440], [620, 1392], [340, 1362], [222, 1338], [190, 1302], [226, 1268], [340, 1252], [640, 1238], [850, 1216], [902, 1192], [898, 1164], [840, 1148], [640, 1134], [430, 1126]]);
mid.live((g, t) => { road(g, RD, 90, 24);
  // a red dotted trail climbs the road
  const p = eio(cl((t - 0.15) / (B1 * 0.9))); if (p > 0) { const n = Math.floor(RD.length * p); g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([2, 20]); g.beginPath(); for (let i = 0; i <= Math.min(n, RD.length - 1); i++) i ? g.lineTo(RD[i][0], RD[i][1]) : g.moveTo(RD[i][0], RD[i][1]); g.stroke(); g.setLineDash([]); const h = along(RD, p); g.fillStyle = NB.style.accent; g.beginPath(); g.arc(h[0], h[1], 11 + 2 * Math.sin(t * 8), 0, 6.3); g.fill(); g.restore(); }
  // window glow and ring
  const wa = cl((t - B2) / 0.4); if (wa > 0) { g.save(); g.globalAlpha = wa * (0.8 + 0.2 * Math.sin(t * 6)); g.fillStyle = OCH; g.fillRect(J.win[0] - 12, J.win[1] - 17, 24, 34); g.strokeStyle = DARK; g.lineWidth = 2.4; for (const k of [-5, 5]) { g.beginPath(); g.moveTo(J.win[0] + k, J.win[1] - 17); g.lineTo(J.win[0] + k, J.win[1] + 17); g.stroke(); } g.restore(); }
  NBX.ring(g, J.win[0], J.win[1], 44, 46, cl((t - B2 - 0.25) / 0.45), { w: 8 });
  const m = 1 - 0.8 * eio(cl((t - B1 + 0.2) / 1.2));
  mistPuffs(g, t, [[200, 930, 330, 100, 0.22, 0], [660, 980, 300, 90, 0.3, 2], [430, 1040, 380, 64, 0.18, 4]], m);
  mistPuffs(g, t, [[860, 1120, 300, 50, 0.2, 1], [40, 1230, 260, 56, 0.26, 3]], 0.45 + 0.3 * m);
});
near.live((g, t) => mistPuffs(g, t, [[1040, 1430, 320, 90, 0.3, 0], [-20, 1450, 340, 90, 0.24, 2], [520, 1480, 420, 70, 0.2, 4]], 0.9));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'പഴയ ജയിൽ', 770, 716, cl((t - B1 - 0.3) / 0.3) * (1 - cl((t - B2 - 0.5) / 0.25)), { size: 54 });
  NBX.stamp(g, 'ചൈനക്കാരും!', 720, 716, t, B2 + 0.75, { size: 46, rot: -0.05 });
  NBX.write(g, 'എങ്ങനെ?', 215, 726, cl((t - B3) / 0.3), { size: 64, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };
