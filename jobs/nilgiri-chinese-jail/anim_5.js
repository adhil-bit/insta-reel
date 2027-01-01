// Closing question: a milestone by the hill road, the jail above in the mist; a small car passes; the question is written across the sky; chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const T1 = D * 0.714;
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
const S = NBX.scene({ seed: 616, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [D, 550, 1044, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.2);
far.ridge(930, 100, 'rgba(90,120,135,0.26)', { seed: 31, freq: 300, t0: -1 });
const HT = [[-220, 1150], [100, 1090], [380, 1010], [600, 960], [820, 950], [1020, 1000], [1300, 1060]];
mid.wash({ p: [...HT, [1300, 1290], [-220, 1290]] }, SAGE, 0.55, { t0: -1, dur: 0.5, blur: 16 });
mid.ink(-1, 0, b => { b.curve(HT, { w: 5 }); teaRows(b, HT, 7, 36, { sp: 27, y0: 90, fade: 0.6, skip: (x, y) => y > 1262 || (x > 500 && x < 860 && y < 1110) }); oak(b, 330, 1030, 0.9); oak(b, 960, 986, 0.8); }, { pen: false, boil: false });
let J; mid.ink(-0.4, 0.8, b => { J = jail(b, 680, 1082, 0.42); });
// the road across the foreground
const RD = roadPts([[-120, 1372], [200, 1352], [560, 1346], [900, 1356], [1220, 1384]]);
mid.live((g, t) => { road(g, RD, 110, 110); g.save(); g.strokeStyle = 'rgba(43,36,32,0.4)'; g.lineWidth = 5; g.setLineDash([40, 34]); g.beginPath(); RD.forEach((q, i) => i ? g.lineTo(q[0], q[1] ) : g.moveTo(q[0], q[1])); g.stroke(); g.restore();
  mistPuffs(g, t, [[560, 1010, 300, 60, 0.24, 0], [860, 1120, 280, 50, 0.3, 2], [240, 1180, 300, 50, 0.2, 4]], 0.8);
  NBX.ring(g, 680, 1020, 190, 110, cl((t - D * 0.3) / 0.5), { w: 8 }); });
mid.ink(-2, -1, b => NBX.car(b, 0, 1386, 0.62, { col: TER }), { pivot: [0, 1386], t1: -1, pen: false, fn: t => { const u = cl((t - 0.1) / (D * 0.9)); return { dx: mix(560, 1010, eio(u)), dy: -3 * Math.abs(Math.sin(t * 13)) + 10 * eio(u) * eio(u) }; } });
// milestone
near.ink(-0.5, 0.5, b => { b.push(290, 1424); const ms = [[-78, 0], [-78, -150], [-66, -196], [-36, -224], [36, -224], [66, -196], [78, -150], [78, 0]]; b.fill(ms, { col: '#f2ead6', L: 30 }); b.fill([[-78, -150], [-66, -196], [-36, -224], [36, -224], [66, -196], [78, -150]], { col: OCH, L: 14 }); b.poly([...ms, ms[0]], { w: 6.5 }); b.line(-78, -150, 78, -150, { w: 4, prof: 'flat' }); b.text('ഊട്ടി', 0, -78, { size: 50, font: 'Baloo, Noto', weight: 800 }); b.poly([[-36, -42], [36, -42]], { w: 6, col: 'accent' }); b.poly([[18, -58], [38, -42], [18, -26]], { w: 6, col: 'accent' }); b.pop(); NBX.ground(b, 130, 470, 1428, { tufts: 4, stones: 2 }); });
mid.live((g, t) => NBX.bubbles(g, [{ x: 190, y: 872, w: 190, h: 80, t0: T1, side: 'l', typing: true }, { x: 290, y: 980, w: 170, h: 76, t0: T1 + 0.3, side: 'r', typing: true }], t));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'കണ്ടിട്ടുണ്ടോ?', 540, 760, cl((t - D * 0.1) / 0.7), { size: 84, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 792, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
