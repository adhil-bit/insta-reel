// Close on the gatehouse: heavy arched door, iron straps, a hanging lantern; 1865 rolls onto the date stone; a line of decades runs on to a later, dashed jail.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.206, B2 = D * 0.433, GX = 440, GY = 1150, TY = 1264;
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
const S = NBX.scene({ seed: 612, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 450, 930, 1.12], [B1, 470, 950, 1.08], [B2 + 0.7, 540, 1010, 1.0, 'out'], [D, 545, 1014, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.3);
far.wash({ e: [760, 860, 300, 230] }, SLATE, 0.2, { t0: -1, dur: 0.5, blur: 30 }); far.ridge(930, 90, 'rgba(90,120,110,0.26)', { seed: 14, freq: 260, t0: -1 });
far.ink(-1, 0.2, b => { oak(b, 900, 1060, 1.3); oak(b, 980, 1080, 1.0); }, { pen: false });
mid.wash({ r: [-200, GY - 6, 1500, 70] }, SAGE, 0.4, { t0: -1, dur: 0.5, blur: 16 });
// wall running off both sides
mid.ink(-1.2, 0.1, b => { b.push(GX, GY); b.box(-700, -270, 1500, 270, { col: '#d3ccba', L: 60 }); b.line(-700, -272, 800, -272, { w: 11, prof: 'flat' });
  for (let r = 0; r < 6; r++) { b.line(-700, -228 + r * 43, 800, -228 + r * 43, { w: 2, col: 'gray', prof: 'flat', amp: .8 }); for (let i = 0; i < 18; i++) { const xx = -690 + i * 86 + (r % 2) * 43 + (b.R() - .5) * 12; if (Math.abs(xx) > 200) b.line(xx, -228 + r * 43, xx, -185 + r * 43, { w: 2, col: 'gray', prof: 'flat', amp: .3 }); } }
  b.pop(); NBX.ground(b, -300, 1400, GY, { tufts: 5, stones: 3 }); }, { pen: false });
// the gatehouse, drawn live
let PL; mid.ink(-0.45, 1.15, b => { b.push(GX, GY, 0.82);
  b.box(-226, -486, 452, 486, { col: '#c6bfad', L: 40 }); b.poly([[-226, 0], [-226, -486], [226, -486], [226, 0]], { w: 7 }); b.line(-246, -488, 246, -488, { w: 13, prof: 'flat' });
  b.box(-176, -528, 352, 34, { col: '#c6bfad', L: 10 }); b.poly([[-176, -494], [-176, -528], [176, -528], [176, -494]], { w: 5 });
  const ar = [[-128, 0], [-128, -236]]; for (let i = 0; i <= 14; i++) { const a = PI + i / 14 * PI; ar.push([Math.cos(a) * 128, -236 + Math.sin(a) * 128]); } ar.push([128, 0]);
  b.fill(ar, { col: '#5e4a36', L: 60 }); b.poly(ar, { w: 8 });
  for (let i = 0; i <= 10; i++) { const a = PI + i / 10 * PI; b.line(Math.cos(a) * 134, -236 + Math.sin(a) * 134, Math.cos(a) * 172, -236 + Math.sin(a) * 172, { w: 3, prof: 'flat', amp: .3 }); } b.arc(0, -236, 174, PI, PI * 2, { w: 4.5 });
  b.line(-174, -236, -174, 0, { w: 3, prof: 'flat', col: 'gray' }); b.line(174, -236, 174, 0, { w: 3, prof: 'flat', col: 'gray' });
  for (const px of [-86, -43, 43, 86]) b.line(px, -236 - Math.sqrt(128 * 128 - px * px) + 8, px, -4, { w: 2.2, col: '#3d3024', prof: 'flat', amp: .4 });
  b.line(0, -362, 0, -2, { w: 5, prof: 'flat' });
  for (const sy of [-300, -190, -70]) { b.line(-122, sy, -8, sy, { w: 11, prof: 'flat', amp: .4 }); b.line(8, sy, 122, sy, { w: 11, prof: 'flat', amp: .4 }); for (const sx of [-104, -62, -24, 24, 62, 104]) b.disc(sx, sy, 4, { col: '#9a9388', L: 1 }); }
  b.box(34, -172, 62, 56, { col: DARK, L: 6 }); b.rect(34, -172, 62, 56, { w: 4 }); for (const k of [50, 65, 80]) b.line(k, -170, k, -118, { w: 3, col: '#b8b1a2', prof: 'flat', amp: .2 });
  b.circle(-26, -140, 13, { w: 4.5 });
  b.box(-116, -476, 232, 78, { col: CREAM, L: 14 }); b.rect(-116, -476, 232, 78, { w: 4.5 });
  b.fill([[-160, 0], [-180, 22], [180, 22], [160, 0]], { col: '#b9b1a0', L: 10 }); b.poly([[-160, 0], [-180, 22], [180, 22], [160, 0]], { w: 4.5 });
  b.line(226, -330, 292, -330, { w: 7, prof: 'flat' }); b.line(226, -290, 270, -330, { w: 4, prof: 'flat' }); b.line(284, -330, 284, -300, { w: 3, prof: 'flat' });
  for (let i = 0; i < 18; i++) { const hx = -214 + b.R() * 400, hy = -470 + b.R() * 90; if (Math.abs(hx) > 124 || hy < -480) b.line(hx, hy, hx + 18 + b.R() * 18, hy, { w: 1.8, col: 'gray', prof: 'flat', amp: .4 }); }
  for (const sd of [-1, 1]) for (let r = 0; r < 5; r++) b.line(sd * 180, -60 - r * 70, sd * 222, -60 - r * 70, { w: 2, col: 'gray', prof: 'flat', amp: .5 });
  PL = b.pt(0, -437); b.pop(); });
mid.ink(0.3, 1.0, b => NBX.lantern(b, GX + 234, GY - 140, 0.54), { pivot: [GX + 234, GY - 252], sway: 0.05, hz: 0.4, pen: false });
mid.live((g, t) => { const sw = 0.05 * (Math.sin(t * 6.283 * 0.4) + 0.35 * Math.sin(t * 6.283 * 0.92)) * cl((t - 1) / 0.7); NBX.flame(g, GX + 234 + sw * 78, GY - 185, 0.46, t, { a: cl((t - 0.9) / 0.4) });
  const gl = cl((t - 0.9) / 0.6); if (gl > 0) { const gr = g.createRadialGradient(GX + 234, GY - 184, 6, GX + 234, GY - 184, 150); gr.addColorStop(0, `rgba(217,178,90,${0.42 * gl})`); gr.addColorStop(1, 'rgba(217,178,90,0)'); g.fillStyle = gr; g.fillRect(GX + 70, GY - 344, 330, 330); }
  // 1865 on the date stone
  NBX.hilite(g, PL[0] - 80, PL[1] + 20, 158, cl((t - B1 - 0.7) / 0.4), { h: 52 });
  NBX.roll(g, '1865', PL[0], PL[1] + 20, cl((t - B1 + 0.1) / 0.8), { size: 58, font: 'Baloo, Inter' });
  NBX.ring(g, PL[0], PL[1], 128, 54, cl((t - B1 - 0.8) / 0.45), { w: 8 });
  mistPuffs(g, t, [[820, 1120, 300, 60, 0.25, 0], [60, 1150, 260, 50, 0.3, 2]], 0.7);
  // the line of decades
  const p = eio(cl((t - B2) / 0.9)), x0 = 190, x1 = 850, ink = NB.style.ink; if (p > 0) { g.save(); g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, TY); g.lineTo(mix(x0, x1 + 50, p), TY + 2 * Math.sin(p * 6)); g.stroke();
    for (let i = 1; i < 6; i++) { const x = mix(x0, x1, i / 6); if (x < mix(x0, x1 + 50, p)) { g.lineWidth = 3.5; g.beginPath(); g.moveTo(x, TY - 12); g.lineTo(x, TY + 12); g.stroke(); } }
    g.fillStyle = NB.style.accent; g.beginPath(); g.arc(x0, TY, 15, 0, 6.3); g.fill(); g.font = '800 62px Baloo, Inter'; g.textAlign = 'center'; g.globalAlpha = cl(p * 4); g.fillText('1865', x0 + 14, TY - 34); g.globalAlpha = 1;
    const q = cl((t - B2 - 0.8) / 0.4); if (q > 0) { g.globalAlpha = q; g.strokeStyle = ink; g.lineWidth = 4.5; g.setLineDash([8, 9]); g.fillStyle = '#ece5d6'; g.beginPath(); g.arc(x1, TY, 15, 0, 6.3); g.fill(); g.stroke();
      g.save(); g.translate(x1, TY - 34); g.lineWidth = 3.5; g.strokeRect(-64, -62, 128, 62); g.beginPath(); g.moveTo(-74, -62); g.lineTo(-50, -92); g.lineTo(50, -92); g.lineTo(74, -62); g.stroke(); g.setLineDash([]); for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(43,36,32,0.55)'; g.fillRect(-52 + i * 24, -46, 10, 18); } g.restore(); }
    g.restore(); }
  NBX.arrow(g, [[x1 - 30, TY + 30], [530, TY + 84], [x0 + 34, TY + 32]], cl((t - B2 - 1.1) / 0.6), { w: 7, head: 26 });
  NBX.tag(g, 'പതിറ്റാണ്ടുകൾ മുമ്പ്', 545, TY + 98, cl((t - B2 - 1.4) / 0.3), { size: 48 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'നടുവട്ടം', 790, 780, cl((t - 0.25) / 0.3), { size: 56 });
  NBX.ticks(g, 1, 6, t);
}); };
