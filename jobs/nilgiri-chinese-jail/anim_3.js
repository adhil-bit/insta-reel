// Three barred cells fill up with tiny heads (Singapore, Penang, Malacca); a sailing ship leaves the quay, crosses the water and lands below the misty hill with the jail.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.277, B2 = D * 0.545, SEA = 1176, CX = 150, CW = 210, CH = 122, CY = [668, 802, 936];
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
const S = NBX.scene({ seed: 614, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 400, 960, 1.1], [B1, 430, 980, 1.07], [B2 + 0.8, 545, 1050, 1.0, 'out'], [D, 548, 1054, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.25);
far.wash({ r: [-300, SEA, 1700, 300] }, SLATE, 0.42, { t0: -1, dur: 0.5, blur: 24 }); far.wash({ e: [250, 860, 260, 260] }, OCH, 0.16, { t0: -1, dur: 0.5, blur: 30 });
far.live((g, t) => NBX.birds(g, t, { n: 3, y: 1010, speed: 30, x0: 300, s: 0.7 }));
// the hill with the jail, across the water
const HL = [[640, SEA + 4], [700, 1100], [770, 980], [850, 900], [940, 860], [1040, 840], [1300, 830]];
mid.wash({ p: [...HL, [1300, SEA + 10]] }, SAGE, 0.55, { t0: B2 - 1.2, dur: 0.9, blur: 12 });
mid.ink(B2 - 1.0, B2 - 0.1, b => { b.curve(HL, { w: 5.5 }); teaRows(b, HL.slice(2), 6, 36, { sp: 26, y0: 90, skip: (x, y) => y > SEA - 14 || x < 700 + (SEA - y) * 0.1 }); oak(b, 760, 990, 0.7); oak(b, 1000, 846, 0.6); }, { ghost: 0.12, pen: false });
let J; mid.ink(B2 - 0.7, B2 + 0.2, b => { J = jail(b, 880, 916, 0.2); }, { ghost: 0.12, pen: false });
// quay under the cells
mid.ink(-0.6, 0.2, b => { b.box(-200, 1082, 610, 100, { col: STONE, L: 30 }); b.poly([[-200, 1082], [410, 1082], [410, 1182]], { w: 6 }); for (let r = 0; r < 3; r++) { b.line(-200, 1108 + r * 26, 408, 1108 + r * 26, { w: 1.8, col: 'gray', prof: 'flat', amp: .6 }); for (let i = 0; i < 8; i++) b.line(-160 + i * 68 + (r % 2) * 34, 1108 + r * 26 - 26, -160 + i * 68 + (r % 2) * 34, 1108 + r * 26, { w: 1.8, col: 'gray', prof: 'flat', amp: .3 }); } b.line(384, 1082, 384, 1050, { w: 9, prof: 'flat' }); b.disc(384, 1046, 9, { L: 3 }); }, { pen: false });
const heads = i => { const n = 3 + Math.round(9 * 1); return n; };
mid.live((g, t) => { const ink = NB.style.ink; g.lineCap = 'round'; g.lineJoin = 'round';
  CY.forEach((y, ci) => { const a = cl((t + 0.3 - ci * 0.12) / 0.3); if (a <= 0) return; g.save(); g.globalAlpha = a; const full = eio(cl((t - B1 + 0.5 - ci * 0.1) / 1.3)), shake = full >= 1 ? Math.sin(t * 22 + ci) * 1.6 * Math.max(0, 1 - (t - B1 - 0.9) / 1.2) : 0; g.translate(shake, 0);
    g.fillStyle = '#cfc8b6'; g.fillRect(CX - 14, y - 14, CW + 28, CH + 28); g.fillStyle = '#efe7d4'; g.fillRect(CX, y, CW, CH);
    g.save(); g.beginPath(); g.rect(CX, y, CW, CH); g.clip(); const N = 14, show = 3 + 11 * full; for (let i = 0; i < N; i++) { const k = cl(show - i); if (k <= 0) break; const hx = CX + 22 + ((i * 73 + ci * 31) % (CW - 44)), row = i % 3, hy = y + CH - 14 - row * 26 + (1 - k) * 40 + 2 * Math.sin(t * 2 + i * 1.7 + ci), r = 15 - row * 1.5; g.fillStyle = row === 2 ? '#4a4540' : row === 1 ? '#34302c' : ink; g.beginPath(); g.arc(hx, hy - 30, r, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(hx, hy + 4, r * 1.7, r * 1.6, 0, PI, 0); g.fill(); } g.restore();
    g.strokeStyle = ink; g.lineWidth = 6; for (let k = 1; k < 7; k++) { g.beginPath(); g.moveTo(CX + CW * k / 7, y); g.lineTo(CX + CW * k / 7, y + CH); g.stroke(); } g.lineWidth = 4; g.beginPath(); g.moveTo(CX, y + CH * 0.42); g.lineTo(CX + CW, y + CH * 0.42); g.stroke();
    g.lineWidth = 6.5; g.strokeRect(CX, y, CW, CH); g.lineWidth = 4.5; g.strokeRect(CX - 14, y - 14, CW + 28, CH + 28); g.restore(); });
  NBX.tag(g, 'സിംഗപ്പൂർ', 535, CY[0] + 56, cl((t - 0.1) / 0.25), { size: 50 }); NBX.tag(g, 'പെനാങ്', 500, CY[1] + 60, cl((t - B1 * 0.36) / 0.25), { size: 50 }); NBX.tag(g, 'മലാക്ക', 495, CY[2] + 62, cl((t - B1 * 0.68) / 0.25), { size: 50 });
  NBX.water(g, -100, 1200, SEA + 20, 1440, t, { n: 26 });
  // landing: the dotted way up to the jail
  const up = eio(cl((t - B2 - 1.7) / 0.8)); if (up > 0) { g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 7; g.setLineDash([2, 18]); g.beginPath(); const P = [[690, SEA + 8], [760, 1110], [800, 1010], [860, 960], [880, 922]]; for (let i = 0; i <= 20 * up; i++) { const q = along(P, i / 20); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.restore(); }
  NBX.ring(g, 880, 884, 96, 62, cl((t - B2 - 2.3) / 0.45), { w: 8 });
  NBX.stamp(g, 'നിറഞ്ഞു', 380, 1112, t, B1 + 0.9, { size: 58, rot: -0.07 });
  mistPuffs(g, t, [[930, 1000, 230, 44, 0.25, 0], [1000, 850, 240, 50, 0.2, 2]], 0.8 * cl((t - B2 + 1) / 0.6));
});
// the ship
const sail = t => eio(cl((t - B2) / Math.max(1.2, (D - B2) * 0.55)));
mid.ink(-0.3, 0.9, b => NBX.ship(b, 270, 1372, 0.46, { flip: true }), { pivot: [270, 1372], t1: 0, fn: t => ({ dx: 320 * sail(t), dy: 5 * Math.sin(t * 2.2), rot: 0.02 * Math.sin(t * 1.8) }) });
mid.live((g, t) => { const x = 270 + 320 * sail(t), mv = sail(t) > 0 && sail(t) < 1 ? 1 : 0.35; NBX.ripples(g, x, 1376, 210, t, { a: 0.8 });
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const u = (t * 0.8 + i / 4) % 1; g.globalAlpha = mv * (1 - u) * 0.8; g.beginPath(); g.moveTo(x - 110 - u * 140, 1382 + i * 5); g.lineTo(x - 150 - u * 170, 1384 + i * 6); g.stroke(); } g.restore(); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 3, 6, t);
}); };
