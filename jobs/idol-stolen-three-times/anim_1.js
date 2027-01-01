// WIDE · The little tiled-roof temple on its rise at Muzhakkunnu: named, linked by belief (a lilac note) with Pazhassi Raja, then the lamp goes out, tiles slip and creepers take it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio, eout = NBX.eout;
const OCH = '#d9b25a', TER = '#b9673f', SAGE = '#8fa07a', LIL = '#9a90b8', LILD = '#6d6390', STONE = '#d3cab6', CLOTH = '#f4ead0', INK = '#2b2420';
function bundle(g, x, y, s = 1, rot = 0, o = {}) {   // cloth-wrapped bundle tied with rope; (x, y) = base centre. Nothing of what is inside is ever shown.
  const a = o.a ?? 1; if (a <= 0) return; const ink = o.ink ?? INK, col = o.col ?? CLOTH; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  if (o.shadow !== 0) { g.fillStyle = 'rgba(40,30,20,0.14)'; g.beginPath(); g.ellipse(8, 3, 92, 13, 0, 0, 6.3); g.fill(); }
  const body = () => { g.beginPath(); g.moveTo(-84, 0); g.bezierCurveTo(-112, -34, -100, -112, -60, -160); g.bezierCurveTo(-40, -186, -18, -197, 0, -197); g.bezierCurveTo(20, -197, 44, -184, 58, -158); g.bezierCurveTo(92, -116, 112, -44, 90, -2); g.quadraticCurveTo(40, 12, 0, 6); g.quadraticCurveTo(-50, 12, -84, 0); g.closePath(); };
  g.fillStyle = col; g.strokeStyle = ink; g.lineWidth = 6;
  for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 4, -192); g.quadraticCurveTo(d * 34, -266, d * 78, -240); g.quadraticCurveTo(d * 50, -214, d * 16, -184); g.closePath(); g.fill(); g.stroke(); }
  body(); g.fill(); g.save(); g.clip(); g.fillStyle = o.shade ?? 'rgba(196,160,104,0.42)'; g.beginPath(); g.ellipse(78, -74, 58, 140, 0.08, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(0, 8, 90, 26, 0, 0, 6.3); g.fill(); g.restore(); body(); g.stroke();
  g.lineWidth = 2.6; g.globalAlpha *= 0.55; for (const [x0, cx, x1, y1] of [[-8, -40, -46, -20], [6, 30, 40, -14], [-2, -6, -8, -104], [14, 58, 66, -118]]) { g.beginPath(); g.moveTo(x0, -180); g.quadraticCurveTo(cx, -120, x1, y1); g.stroke(); } g.globalAlpha /= 0.55;
  g.strokeStyle = o.hem ?? 'rgba(185,103,63,0.75)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-92, -30); g.quadraticCurveTo(0, -8, 98, -34); g.stroke(); g.strokeStyle = o.rope ?? '#8a5a2a'; g.lineWidth = 7; for (const k of [0, 17]) { g.beginPath(); g.moveTo(-86, -98 + k); g.quadraticCurveTo(0, -66 + k, 86, -102 + k); g.stroke(); }
  g.strokeStyle = ink; g.lineWidth = 6; g.fillStyle = col; g.beginPath(); g.ellipse(0, -194, 21, 15, 0, 0, 6.3); g.fill(); g.stroke(); g.restore(); }
function lampStand(g, x, y, s, t, lit = 1) {           // plain standing oil lamp
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#c9973c';
  const P = pts => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); };
  g.fillStyle = 'rgba(40,30,20,0.14)'; g.beginPath(); g.ellipse(6, 2, 74, 10, 0, 0, 6.3); g.fill(); g.fillStyle = '#c9973c';
  P([[-62, 0], [-54, -18], [-20, -30], [20, -30], [54, -18], [62, 0]]); P([[-12, -30], [-9, -90], [-19, -101], [-9, -112], [-8, -190], [8, -190], [9, -112], [19, -101], [9, -90], [12, -30]]);
  P([[-60, -214], [-50, -194], [-14, -186], [14, -186], [50, -194], [60, -214]]); g.fillStyle = '#e6c06a'; g.beginPath(); g.ellipse(0, -214, 60, 9, 0, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#c9973c'; P([[-7, -216], [-5, -262], [0, -284], [5, -262], [7, -216]]);
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-4, -180); g.lineTo(-4, -118); g.stroke(); g.restore(); if (lit > 0) NBX.flame(g, x + 52 * s, y - 220 * s, s * 1.15, t, { a: lit, glow: 170 }); }
function diya(g, x, y, s, t, lit = 1, glow = 150) {   // small clay lamp; (x, y) = base centre
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.fillStyle = '#a8572f'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-58, -36); g.quadraticCurveTo(-52, 0, 0, 0); g.quadraticCurveTo(46, 0, 58, -34); g.lineTo(80, -46); g.lineTo(58, -40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#d9a23a'; g.beginPath(); g.ellipse(0, -37, 57, 9, 0, 0, 6.3); g.fill(); g.stroke(); g.restore(); if (lit > 0) NBX.flame(g, x + 70 * s, y - 46 * s, s, t, { a: lit, glow }); }
function rock(g, x, y, s, a = 1) {                     // heavy stone; (x, y) = base centre
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; const p = [[-96, 0], [-110, -46], [-84, -104], [-30, -132], [34, -126], [88, -92], [108, -40], [94, 0]];
  g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = '#8f8a84'; g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(30,26,24,0.32)'; g.beginPath(); g.ellipse(70, -30, 90, 80, 0, 0, 6.3); g.fill(); g.restore(); g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.lineWidth = 3; g.beginPath(); g.moveTo(-30, -132); g.lineTo(-14, -84); g.lineTo(-44, -50); g.moveTo(-14, -84); g.lineTo(30, -66); g.moveTo(88, -92); g.lineTo(56, -58); g.stroke(); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(30 + i * 11, -26 - (i % 2) * 8); g.lineTo(42 + i * 11, -10 - (i % 2) * 8); g.stroke(); } g.restore(); }
function temple(b, x, y, s = 1, o = {}) {             // small Kerala shrine building: laterite plinth, slatted walls, steep tiled roof. Architecture only.
  b.push(x, y, s); const roof = o.roof ?? TER, wall = o.wall ?? '#efe2c4', R = [[-262, -176], [-232, -196], [-58, -400], [58, -400], [232, -196], [262, -176], [250, -164], [-250, -164]];
  b.box(-236, -36, 472, 36, { col: STONE, L: 30 }); b.rect(-236, -36, 472, 36, { w: 5 }); b.line(-232, -18, 232, -18, { w: 2.4, prof: 'flat', col: 'gray' });
  b.box(-62, -36, 124, 36, { col: '#e6dcc6', L: 10 }); for (const yy of [-24, -12]) b.line(-62, yy, 62, yy, { w: 3, prof: 'flat' }); b.line(-62, -36, -62, 0, { w: 4 }); b.line(62, -36, 62, 0, { w: 4 });
  b.box(-176, -170, 352, 134, { col: wall, L: 40 }); b.line(-176, -170, -176, -36, { w: 6 }); b.line(176, -170, 176, -36, { w: 6 });
  b.box(-40, -150, 80, 114, { L: 40 }); b.rect(-49, -158, 98, 122, { w: 4 });
  for (const sx of [-1, 1]) { b.rect(sx * 112 - 38, -140, 76, 66, { w: 4 }); for (let i = 1; i < 5; i++) b.line(sx * 112 - 38 + i * 15.2, -140, sx * 112 - 38 + i * 15.2, -74, { w: 2.4, prof: 'flat' }); }
  b.fill(R, { col: roof }); b.poly([...R, R[0]], { w: 6 });
  for (let i = 1; i < 8; i++) { const u = i / 8, yy = -400 + 206 * u, hw = 58 + 176 * u; b.line(-hw + 8, yy, hw - 8, yy, { w: 2.2, col: 'paper', prof: 'flat', amp: 1 }); }
  for (let i = -4; i <= 4; i++) if (i) b.line(i * 12, -394, i * 52, -200, { w: 1.5, col: 'paper', prof: 'flat', amp: .6 });
  b.line(0, -398, 0, -456, { w: 7, prof: 'tip' }); b.disc(0, -410, 10, { L: 6 }); b.disc(0, -428, 6, { L: 6 });
  const A = { door: b.pt(0, -60), top: b.pt(0, -456) }; b.pop(); return A; }
function motes(g, t, x0, x1, y0, y1, n = 8, col = 'rgba(150,110,40,0.28)') { for (let i = 0; i < n; i++) { const u = (t * 0.045 + i / n + 0.13 * (i % 3)) % 1; g.fillStyle = col; g.globalAlpha = Math.min(1, u * 6, (1 - u) * 6); g.beginPath(); g.arc(x0 + (x1 - x0) * ((i * 0.37) % 1) + 26 * Math.sin(t * 0.6 + i), y1 - u * (y1 - y0), 3.5 + (i % 3) * 1.6, 0, 6.3); g.fill(); } g.globalAlpha = 1; }
function tally(g, x, y, p, col = INK, h = 78) { if (p <= 0) return; const e = eout(cl(p)); g.save(); g.strokeStyle = col; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 9 * e, y + h * e); g.stroke(); g.restore(); }
const B1 = D * 0.17, B2 = D * 0.385, B3 = D * 0.756, GY = 1300, TX = 500, TS = 1.12;
const S = NBX.scene({ seed: 612 });
S.cam([[0, 540, 1000, 1.0], [B2, 548, 1000, 1.03], [B3, 530, 1010, 1.05], [D, 520, 1030, 1.09]]);
const far = S.layer(0.35), back = S.layer(0.7), mid = S.layer(1), near = S.layer(1.35);
far.wash({ e: [520, 1010, 420, 300] }, OCH, 0.26, { t0: -1, dur: 0.5 });
far.ridge(1120, 110, 'rgba(110,135,105,0.30)', { t0: -1, dur: 0.5, seed: 8 }); far.ridge(1190, 70, 'rgba(90,115,95,0.24)', { t0: -1, dur: 0.5, seed: 14 });
far.live((g, t) => NBX.birds(g, t, { n: 3, y: 720, a: 0.5 * (1 - cl((t - B3) / 0.6)), speed: 30 }));
back.ink(-1, 0.3, b => { NBX.palm(b, 110, GY + 6, 0.8, { lean: -30 }); }, { pivot: [110, GY], sway: 0.014, pen: false });
back.ink(-1, 0.4, b => { NBX.palm(b, 930, GY + 2, 0.62, { lean: 36, flip: true }); }, { pivot: [930, GY], sway: 0.012, phase: 2, pen: false });
mid.wash({ r: [-300, GY, 1700, 170] }, SAGE, 0.3, { t0: -1, dur: 0.5, blur: 22 });
mid.ink(-0.6, 0.2, b => { b.curve([[-200, GY + 6], [140, GY + 2], [230, GY - 4], [770, GY - 4], [880, GY + 4], [1300, GY + 8]], { w: 6 }); for (const x of [60, 210, 850, 990]) for (const d of [-9, 0, 9]) b.curve([[x + d * .4, GY + 4], [x + d * .8, GY - 14], [x + d * 1.5, GY - 26]], { w: 3, prof: 'tip', amp: .5 }); b.hatch(120, GY + 26, 800, 90, 14, { dx: 26, dy: 5, col: 'gray' }); }, { pen: false });
let T; mid.ink(-0.7, 0.9, b => { T = temple(b, TX, GY - 4, TS); });
const dec = t => cl((t - B3) / Math.max(0.6, D - B3 - 0.4));
mid.wash({ e: [TX, 1090, 330, 250] }, '#6f6a60', 0.3, { t0: B3, dur: 1.4 });
mid.ink(B3 + 0.05, B3 + (D - B3) * 0.75, b => {                            // creepers, cracks, weeds
  const leaf = (x, y, r, a) => b.fill([[x, y], [x + Math.cos(a) * r - Math.sin(a) * r * .5, y + Math.sin(a) * r + Math.cos(a) * r * .5], [x + Math.cos(a) * r * 1.7, y + Math.sin(a) * r * 1.7], [x + Math.cos(a) * r + Math.sin(a) * r * .5, y + Math.sin(a) * r - Math.cos(a) * r * .5]], { col: '#5f7d4e', smooth: true, L: 8 });
  const vine = pts => { b.curve(pts, { w: 5, col: '#4c6a40' }); pts.forEach((p, i) => { if (i) { leaf(p[0], p[1], 15, i * 1.9); leaf((p[0] + pts[i - 1][0]) / 2, (p[1] + pts[i - 1][1]) / 2, 13, i * 1.9 + 2.6); } }); };
  vine([[300, GY - 6], [316, 1200], [290, 1120], [330, 1060], [300, 990], [360, 930], [350, 870]]); vine([[700, GY - 6], [690, 1180], [726, 1110], [690, 1040], [730, 980], [680, 920]]);
  vine([[560, GY - 40], [590, 1230], [566, 1170], [600, 1130]]); vine([[380, 1104], [440, 1118], [500, 1100], [560, 1122], [630, 1104]]);
  b.poly([[410, 1140], [424, 1176], [408, 1206], [420, 1240]], { w: 3, prof: 'flat' }); b.poly([[640, 1150], [628, 1190], [644, 1226]], { w: 3, prof: 'flat' });
  for (const x of [250, 330, 610, 760]) for (const d of [-12, 0, 12]) b.curve([[x + d * .4, GY], [x + d * .9, GY - 30], [x + d * 1.8, GY - 56]], { w: 3.4, prof: 'tip', col: '#4c6a40', amp: .5 });
}, { ghost: 0 });
mid.live((g, t) => { const d = dec(t), lit = 1 - cl((t - B3) / 0.5);
  if (T) { diya(g, T.door[0] - 6, T.door[1] + 18, 0.42, t, lit, 260); if (lit < 1 && lit > 0) NBX.steam(g, T.door[0] + 22, T.door[1] - 20, 0.6, t, { n: 2, a: 1 - lit }); }
  // missing tiles (paper-coloured gaps) and the tiles sliding off
  for (let i = 0; i < 7; i++) { const u = cl((t - B3 - 0.15 - i * (D - B3) * 0.09) / 0.8); if (u <= 0) continue; const sx = i % 2 ? 1 : -1, ry = 900 + (i * 53) % 170, hw = (58 + 176 * (ry - (GY - 4 - 400 * TS)) / (206 * TS)) * TS * 0.7, x0 = TX + sx * hw * (0.35 + 0.5 * ((i * 0.37) % 1));
    g.fillStyle = '#5a3a2a'; g.fillRect(x0 - 17, ry - 9, 34, 20); const e = u * u, x = x0 + sx * (60 + 120 * e), y = mix(ry, GY - 12, e); if (u < 1) { g.save(); g.translate(x, y); g.rotate(sx * u * 5); g.fillStyle = TER; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(-16, -9, 32, 18); g.strokeRect(-16, -9, 32, 18); g.restore(); } else { g.save(); g.translate(x, GY - 8); g.rotate(sx * 0.3 + i); g.fillStyle = TER; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(-16, -6, 32, 12); g.strokeRect(-16, -6, 32, 12); g.restore(); } }
  // drifting dry leaves
  for (let i = 0; i < 6; i++) { const u = ((t * 0.16 + i / 6) % 1), x = 1120 - u * 1200, y = 900 + i * 70 + 40 * Math.sin(u * 9 + i); g.save(); g.globalAlpha = d * Math.min(1, u * 6, (1 - u) * 6) * 0.8; g.translate(x, y); g.rotate(t * 2 + i); g.fillStyle = i % 2 ? '#a8803c' : '#7d8a55'; g.beginPath(); g.ellipse(0, 0, 13, 6, 0, 0, 6.3); g.fill(); g.restore(); }
  // the belief, told: lilac note
  const w = cl((t - B2 - 0.15) / 0.7); NBX.write(g, 'പഴശ്ശിരാജ', 755, 730, w, { size: 62, col: LILD, weight: 700 });
  if (w > 0) { g.save(); g.globalAlpha = cl((t - B2 - 0.6) / 0.4); g.strokeStyle = LILD; g.lineWidth = 4; g.setLineDash([4, 13]); g.lineCap = 'round'; g.beginPath(); g.moveTo(700, 762); g.quadraticCurveTo(660, 800, 600, 836); g.stroke(); g.restore(); }
});
far.wash({ e: [765, 716, 210, 80] }, LIL, 0.42, { t0: B2, dur: 0.9 });
near.ink(B3 + 0.2, D - 0.3, b => { for (const x of [60, 130, 960, 1030]) for (const d of [-14, 0, 14]) b.curve([[x + d * .4, 1470], [x + d, 1400], [x + d * 2.2, 1350 - Math.abs(d) * 1.2]], { w: 5, prof: 'tip', col: '#4c6a40', amp: .5 }); }, { ghost: 0, pen: false });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'മുഴക്കുന്ന്', 290, 712, cl((t - 0.25) / 0.3), { size: 52 });
  NBX.tag(g, 'മൃദംഗശൈലേശ്വരി ക്ഷേത്രം', 540, 1404, cl((t - B1) / 0.3), { size: 46 });
  NBX.tag(g, 'വിശ്വാസം', 790, 812, cl((t - B2 - 0.9) / 0.3), { size: 40, rot: 0.03 });
  NBX.tag(g, 'ജീർണിച്ചു', 790, 980, cl((t - B3 - 0.5) / 0.3), { size: 48, rot: 0.03 });
  NBX.ticks(g, 1, 6, t);
}); };
