// TWIST · the leg irons spring open on the ground; footprints go to a small house, not away; a window lights, two teacups steam; a village gathers; a family tree of lamps lights up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.097, B2 = D * 0.33, B3 = D * 0.483, B4 = D * 0.733, GY = 1376, HX = 680, G1 = B4, G2 = B4 + (D - B4) * 0.2, G3 = B4 + (D - B4) * 0.42;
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
function lamp(g, x, y, s, lit, t) { const ink = NB.style.ink; g.save(); g.translate(x, y); g.scale(s, s); if (lit > 0) { const gr = g.createRadialGradient(0, 0, 4, 0, 0, 92); gr.addColorStop(0, `rgba(230,180,80,${0.55 * lit})`); gr.addColorStop(1, 'rgba(230,180,80,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 92, 0, 6.3); g.fill(); }
  g.strokeStyle = ink; g.lineWidth = 3.5; g.beginPath(); g.arc(0, -40, 15, PI, 0); g.stroke(); g.fillStyle = ink; g.fillRect(-15, -37, 30, 10); g.fillRect(-19, 24, 38, 12);
  g.fillStyle = lit > 0 ? `rgba(240,196,96,${0.35 + 0.6 * lit})` : '#efe7d4'; g.beginPath(); g.ellipse(0, 0, 22, 27, 0, 0, 6.3); g.fill(); g.lineWidth = 4; g.stroke();
  if (lit > 0) { g.fillStyle = NB.style.accent; g.globalAlpha = lit; const f = 1 + 0.15 * Math.sin(t * 11 + x); g.beginPath(); g.moveTo(0, -13 * f); g.quadraticCurveTo(9, 2, 0, 12); g.quadraticCurveTo(-9, 2, 0, -13 * f); g.fill(); } g.restore(); }
function cup(g, x, y, s = 1) { const ink = NB.style.ink; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.fillStyle = '#fbf6ea'; g.strokeStyle = ink; g.lineWidth = 4.5; g.beginPath(); g.ellipse(0, 0, 38, 7, 0, 0, 6.3); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-24, -40); g.quadraticCurveTo(-24, -4, -10, -3); g.lineTo(10, -3); g.quadraticCurveTo(24, -4, 24, -40); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#b5723a'; g.beginPath(); g.ellipse(0, -40, 21, 5, 0, 0, 6.3); g.fill(); g.lineWidth = 3; g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(28, -24, 10, -1.3, 1.3); g.stroke(); g.restore(); }
const S = NBX.scene({ seed: 615, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 400, 1250, 1.2], [B1 + 0.5, 430, 1240, 1.15], [B2 + 0.6, 580, 1210, 1.08], [B4 + 0.6, 540, 1060, 1.0, 'out'], [D, 540, 1050, 1.02]]);
const far = S.layer(0.5), back = S.layer(0.8), mid = S.layer(1);
far.ridge(1020, 90, 'rgba(90,120,135,0.24)', { seed: 17, freq: 280, t0: -1 });
far.wash({ e: [540, 860, 400, 230] }, SLATE, 0.16, { t0: B4 - 0.4, dur: 1.2, blur: 34 });
// the village slope behind (arrives with the fourth sentence)
const VT = [[-200, 1200], [100, 1160], [360, 1170], [600, 1200], [1300, 1190]];
back.wash({ p: [...VT, [1300, 1400], [-200, 1400]] }, SAGE, 0.45, { t0: -0.8, dur: 0.6, blur: 22 });
back.ink(-0.8, 0.1, b => { b.curve(VT, { w: 4.5 }); teaRows(b, VT, 4, 34, { sp: 27, y0: 24, fade: 0.7, skip: (x, y) => x > 520 && x < 980 }); oak(b, 1000, 1196, 1.0); }, { pen: false, boil: false });
back.ink(B3 - 0.1, B3 + 0.5, b => cottage(b, 170, 1172, 0.5, { roof: '#9c6a4e', glass: OCH }), { ghost: 0 }); back.ink(B3 + 0.15, B3 + 0.75, b => cottage(b, 350, 1182, 0.44, { flip: true, roof: ROOFC, glass: OCH }), { ghost: 0 }); back.ink(B3 + 0.3, B3 + 0.9, b => cottage(b, 512, 1204, 0.4, { roof: '#9c6a4e', glass: OCH }), { ghost: 0 });
back.live((g, t) => { const a = cl((t - B3 - 0.9) / 0.5); NBX.steam(g, 187, 1020, 0.5, t, { n: 2, a: a * 0.7 }); NBX.steam(g, 526, 1082, 0.45, t + 1, { n: 2, a: a * 0.6 }); });
mid.ink(-0.6, 0.1, b => NBX.ground(b, -200, 1300, GY, { tufts: 5, stones: 4 }), { pen: false });
// the house
let HS; mid.ink(0.1, 1.3, b => { HS = cottage(b, HX, GY, 0.92); });
mid.live((g, t) => { const ink = NB.style.ink;
  // lit window
  const wl = cl((t - B2) / 0.5); if (wl > 0) { const [p0, p1] = HS.win, cx = (p0[0] + p1[0]) / 2, cy = (p0[1] + p1[1]) / 2; const gr = g.createRadialGradient(cx, cy, 8, cx, cy, 170); gr.addColorStop(0, `rgba(230,180,80,${0.5 * wl})`); gr.addColorStop(1, 'rgba(230,180,80,0)'); g.fillStyle = gr; g.fillRect(cx - 170, cy - 170, 340, 340); g.fillStyle = `rgba(240,196,96,${wl * (0.9 + 0.1 * Math.sin(t * 7))})`; g.fillRect(p0[0] + 3, p0[1] + 3, p1[0] - p0[0] - 6, p1[1] - p0[1] - 6); g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, p0[1]); g.lineTo(cx, p1[1]); g.moveTo(p0[0], cy); g.lineTo(p1[0], cy); g.stroke(); }
  NBX.steam(g, HS.chimney[0], HS.chimney[1] - 6, 0.7, t, { n: 2, a: cl((t - B2 - 0.3) / 0.5) * 0.8 });
  // footprints: from the irons to the door
  NBX.footprints(g, [[470, GY + 30], [530, GY + 36], [590, GY + 30], [HS.door[0] - 6, GY + 10]], cl((t - B1 - 0.5) / Math.max(0.8, (B2 - B1) * 0.6)), { n: 8, s: 0.8 });
  NBX.footprints(g, [[1020, GY + 40], [900, GY + 36], [800, GY + 26], [HS.door[0] + 20, GY + 10]], cl((t - B2 + 0.2) / 0.9), { n: 6, s: 0.68 });
  // bench with two teacups
  const ca = cl((t - B2 - 0.3) / 0.35); if (ca > 0) { g.save(); g.globalAlpha = ca; g.fillStyle = '#9a7650'; g.strokeStyle = ink; g.lineWidth = 4.5; g.beginPath(); g.rect(832, GY - 62, 130, 14); g.fill(); g.stroke(); g.beginPath(); g.moveTo(846, GY - 48); g.lineTo(840, GY); g.moveTo(948, GY - 48); g.lineTo(954, GY); g.stroke(); const pop = NBX.back(ca); cup(g, 866, GY - 66 + (1 - pop) * 20, 0.8); cup(g, 930, GY - 66 + (1 - NBX.back(cl((t - B2 - 0.55) / 0.35))) * 20, 0.8); g.restore(); NBX.steam(g, 866, GY - 104, 0.45, t, { n: 2, a: ca * 0.9, h: 120 }); NBX.steam(g, 930, GY - 104, 0.45, t + 0.7, { n: 2, a: cl((t - B2 - 0.7) / 0.3) * 0.9, h: 120 }); }
  // the irons
  const op = NBX.back(cl((t - B1) / 0.35)); shackles(g, 300, GY + 8, 0.9, cl(op, 0, 1.15)); NBX.burst(g, 300, GY - 40, 210, cl((t - B1) / 0.5), { n: 12, w: 6 });
  NBX.tag(g, 'ചൈനീസ് വില്ലേജ്', 350, 1050, cl((t - B3 - 0.5) / 0.3), { size: 50, to: [350, 1118] });
  // family tree of lamps
  const LX = 450, gen = [[[LX - 62, 940], [LX + 62, 940]], [[LX - 150, 810], [LX, 810], [LX + 150, 810]], [[LX - 225, 690], [LX - 75, 690], [LX + 75, 690], [LX + 225, 690]]], T = [G1, G2, G3];
  g.save(); g.strokeStyle = ink; g.lineWidth = 3.5; g.lineCap = 'round'; const l1 = eio(cl((t - G1 - 0.1) / 0.4)), l2 = eio(cl((t - G2 + 0.25) / 0.4)), l3 = eio(cl((t - G3 + 0.25) / 0.4));
  if (l1 > 0) { g.strokeStyle = NB.style.accent; g.lineWidth = 5; g.beginPath(); g.moveTo(LX - 36, 940); g.lineTo(LX - 36 + 72 * l1, 940); g.stroke(); g.strokeStyle = ink; g.lineWidth = 3.5; }
  if (l2 > 0) { g.beginPath(); g.moveTo(LX, 940); g.lineTo(LX, mix(940, 872, l2)); g.stroke(); if (l2 > .5) { const k = (l2 - .5) * 2; g.beginPath(); g.moveTo(LX - 150 * k, 872); g.lineTo(LX + 150 * k, 872); g.stroke(); for (const q of gen[1]) if (Math.abs(q[0] - LX) <= 150 * k + 1) { g.beginPath(); g.moveTo(q[0], 872); g.lineTo(q[0], 850); g.stroke(); } } }
  if (l3 > 0) { for (const [px, ch] of [[LX - 150, [0, 1]], [LX + 150, [2, 3]]]) { g.beginPath(); g.moveTo(px, 772); g.lineTo(px, mix(772, 748, cl(l3 * 2))); g.stroke(); if (l3 > .5) { const k = (l3 - .5) * 2; g.beginPath(); g.moveTo(px - 75 * k, 748); g.lineTo(px + 75 * k, 748); g.stroke(); for (const ci of ch) { g.beginPath(); g.moveTo(gen[2][ci][0], 748); g.lineTo(gen[2][ci][0], 748 - 20 * k); g.stroke(); } } } }
  g.restore();
  gen.forEach((row, r) => row.forEach((q, i) => { const a = cl((t - T[r] - i * 0.12) / 0.3); if (a <= 0) return; g.save(); g.globalAlpha = cl(a * 2); lamp(g, q[0], q[1] + 4 * Math.sin(t * 1.3 + i + r), (r === 0 ? 1.0 : r === 1 ? 0.9 : 0.8) * (0.7 + 0.3 * NBX.back(a)), cl((t - T[r] - i * 0.12 - 0.2) / 0.4), t); g.restore(); }));
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ഇന്നും', 800, 730, cl((t - G3 - (D - B4) * 0.22) / 0.4), { size: 68, font: 'Baloo, Noto', weight: 800, col: 'accent' }); NBX.underline(g, 800 - w / 2, 758, w, cl((t - G3 - (D - B4) * 0.22 - 0.35) / 0.4), { col: null, w: 6, single: true });
  NBX.ticks(g, 4, 6, t);
}); };
