// THE TOLD STORY (all lilac) · A road at night seen from above: footprints carry the bundle as far as a milestone, cannot cross, set it down and turn back.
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
const B1 = D * 0.131, B2 = D * 0.708, GI = '#5d5672';
const S = NBX.scene({ seed: 614, tone: ['#3a3356', 0.42] });
S.cam([[0, 500, 1080, 1.0], [B2, 560, 1040, 1.05], [D, 540, 1070, 1.03]]);
const far = S.layer(0.4), mid = S.layer(1), near = S.layer(1.4);
far.wash({ e: [520, 1060, 560, 420] }, LIL, 0.4, { t0: -1, dur: 0.5 }); far.wash({ e: [850, 720, 150, 110] }, '#e9e2f4', 0.5, { t0: -1, dur: 0.5 });
far.ink(-1, 0.2, b => { NBX.moon(b, 850, 716, 58, { col: GI }); }, { pen: false });
far.ridge(880, 60, 'rgba(93,86,114,0.22)', { t0: -1, dur: 0.5, seed: 5 });
mid.wash({ p: [[40, 1470], [330, 1180], [560, 1010], [820, 860], [1120, 750], [1170, 800], [930, 900], [740, 1060], [600, 1220], [480, 1470]] }, '#cfc7dd', 0.5, { t0: -1, dur: 0.5, blur: 14 });
mid.ink(-0.8, 0.7, b => { b.curve([[40, 1470], [330, 1180], [560, 1010], [820, 860], [1120, 750]], { w: 6, col: GI }); b.curve([[480, 1470], [600, 1220], [740, 1060], [930, 900], [1170, 800]], { w: 6, col: GI });
  for (const [x, y, k] of [[150, 1270, 1], [300, 1120, .8], [470, 980, .7], [700, 850, .55], [820, 1130, .9], [930, 1010, .7], [640, 1380, 1.1]]) for (const d of [-9, 0, 9]) b.curve([[x + d * .4, y], [x + d * .8 * k, y - 18 * k], [x + d * 1.6 * k, y - 34 * k]], { w: 3, prof: 'tip', col: GI, amp: .5 });
  for (let i = 0; i < 9; i++) { const u = b.R(), x = mix(220, 700, u) + b.R() * 120, y = mix(1400, 1000, u) + b.R() * 40; b.arc(x, y, 6 + b.R() * 7, 0, 6.28, { w: 2.2, prof: 'flat', col: 'pale' }, 4); } });
mid.ink(0.1, 1.0, b => {                                                    // the milestone
  const m = [[664, 1214], [664, 1062], [676, 1026], [720, 1008], [764, 1026], [776, 1062], [776, 1214]]; b.fill([[690, 1218], [860, 1240], [880, 1222], [776, 1204]], { col: 'rgba(40,30,60,0.18)', L: 20 }); b.fill(m, { col: '#ece6f2', L: 30 }); b.fill([[664, 1066], [676, 1026], [720, 1008], [764, 1026], [776, 1066]], { col: '#c9b36e', L: 20 }); b.poly([...m, m[0]], { w: 6, col: GI }); b.line(664, 1068, 776, 1068, { w: 3.5, col: GI, prof: 'flat' });
  b.line(694, 1110, 746, 1110, { w: 3, col: 'gray', prof: 'flat' }); b.line(694, 1136, 730, 1136, { w: 3, col: 'gray', prof: 'flat' }); b.hatch(740, 1150, 26, 50, 5, { dx: 8, dy: 10, col: 'gray' }); });
const WK = [[130, 1436], [330, 1246], [520, 1104]], goP = t => cl((t - 0.2) / Math.max(1, B2 * 0.5 - 0.2)), PUT = B2 + 0.1;
mid.live((g, t) => { const p = goP(t), tries = cl((t - B2 * 0.52) / (B2 * 0.3)), put = eio(cl((t - PUT) / 0.5)), back = cl((t - PUT - 0.5) / Math.max(0.8, D - PUT - 0.9));
  NBX.footprints(g, WK, p, { n: 8, s: 1.0, col: GI, a: 0.78 * (1 - 0.45 * back) }); NBX.footprints(g, WK.map(([x, y]) => [x + 86, y + 50]), cl(p * 1.04 - 0.04), { n: 8, s: 1.0, col: GI, a: 0.62 * (1 - 0.45 * back) });
  // the place they cannot pass: a red dashed line across the road, steps that start and fade
  const bar = cl((t - B2 * 0.5) / 0.4); if (bar > 0) { g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 8; g.lineCap = 'round'; g.setLineDash([22, 18]); g.globalAlpha = 0.9; g.beginPath(); g.moveTo(560, 1012); g.lineTo(mix(560, 850, bar), mix(1012, 912, bar)); g.stroke(); g.restore(); }
  for (let i = 0; i < 3; i++) { const u = (tries * 3 - i); if (u <= 0 || t > PUT + 0.3) continue; const k = cl(u); g.save(); g.globalAlpha = 0.75 * Math.sin(PI * cl(u / 1.0)) ; NBX.footprints(g, [[556 + i * 12, 1090], [620 + i * 12, 1040]], 1, { n: 1, s: 1.0, col: GI }); g.restore(); NBX.cross(g, 650 + i * 6, 1016, 24, cl(u * 1.5 - 0.3) * (u < 1 ? 1 : 0), { w: 8 }); }
  NBX.footprints(g, [[560, 1300], [470, 1376], [380, 1456]], back * 1.15, { n: 4, s: 1.05, col: '#3f3957', a: 0.9 }); NBX.footprints(g, [[640, 1330], [560, 1400], [500, 1462]], back * 1.15 - 0.1, { n: 3, s: 1.05, col: '#3f3957', a: 0.8 });
  // the bundle, carried by nobody we can see
  const f = p * 2, i = Math.min(1, Math.floor(f)), q = Math.min(1, f - i), cx = mix(WK[i][0], WK[i + 1][0], q) + 50, cy = mix(WK[i][1], WK[i + 1][1], q) - 30, walking = p > 0 && p < 1 ? 1 : 0, shake = t > B2 * 0.5 && t < PUT ? 0.05 * Math.sin(t * 13) : 0;
  const bx = mix(cx, 590, put), by = mix(cy - 60 - 8 * Math.abs(Math.sin(t * 8)) * walking, 1232, put), land = cl((t - PUT - 0.5) / 0.35);
  if (put < 1) { g.fillStyle = 'rgba(40,30,60,0.16)'; g.beginPath(); g.ellipse(cx, cy + 34, 70, 12, 0, 0, 6.3); g.fill(); }
  bundle(g, bx, by, 0.86, 0.05 * Math.sin(t * 8) * walking + shake, { col: '#efe9f3', shade: 'rgba(154,144,184,0.5)', ink: '#3f3957', rope: '#6d6390', hem: 'rgba(109,99,144,0.7)', shadow: put < 1 ? 0 : 1 });
  if (land > 0 && land < 1) NBX.burst(g, 590, 1150, 150, land, { n: 10, col: LILD, w: 5 });
  NBX.arrow(g, [[470, 1270], [400, 1250], [350, 1330]], cl((t - PUT - 0.7) / 0.5), { w: 7, head: 24 });
  NBX.write(g, 'എന്നാണ് പറച്ചിൽ', 360, 730, cl((t - B1 - 0.1) / 0.8), { size: 60, col: '#4b4468', weight: 700 }); NBX.underline(g, 170, 752, 380, cl((t - B1 - 0.8) / 0.5), { col: LILD, w: 5, single: true });
});
near.live((g, t) => { for (let i = 0; i < 7; i++) { const u = (t * 0.07 + i / 7) % 1; g.fillStyle = 'rgba(240,236,250,0.8)'; g.globalAlpha = Math.min(1, u * 6, (1 - u) * 6) * (0.5 + 0.5 * Math.sin(t * 3 + i * 2)); g.beginPath(); g.arc(120 + i * 140 + 30 * Math.sin(t * 0.8 + i), 1400 - u * 620, 4, 0, 6.3); g.fill(); } g.globalAlpha = 1; });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'കഴിഞ്ഞില്ല', 270, 900, cl((t - B2 * 0.62) / 0.3), { size: 50 });
  NBX.tag(g, 'വഴിയിൽ വെച്ച്', 770, 1330, cl((t - PUT - 0.5) / 0.3), { size: 46, rot: 0.02 });
  NBX.tag(g, 'മടങ്ങി', 250, 1290, cl((t - PUT - 1.1) / 0.3), { size: 50 });
  NBX.ticks(g, 3, 6, t);
}); };
