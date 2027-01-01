// A BALANCE THAT WILL NOT SETTLE · a glowing lamp against a heavy stone. Stamped "not confirmed". Then footprints stream in to the repaired, lamp-lit temple.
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
const B1 = D * 0.25, B2 = D * 0.594, PX = 540, PY = 800, ARM = 290, GY = 1376;
const S = NBX.scene({ seed: 615 });
S.cam([[0, 540, 990, 1.0], [B1, 540, 1000, 1.04], [B2, 540, 1010, 1.02], [D, 540, 1040, 1.06]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [250, 1010, 220, 230] }, OCH, 0.36, { t0: -1, dur: 0.5 }); far.wash({ e: [840, 1040, 210, 200] }, '#7d7a86', 0.26, { t0: -1, dur: 0.5 });
far.wash({ e: [540, 1080, 420, 260] }, OCH, 0.3, { t0: B2, dur: 1 });
const fade = t => 1 - eio(cl((t - B2) / 0.6)), lift = t => -40 * eio(cl((t - B2) / 0.7));
mid.ink(-1.5, -0.1, b => { b.box(PX - 12, PY, 24, 470, { col: '#6a4c2e', L: 40 }); b.rect(PX - 12, PY, 24, 470, { w: 5 }); b.fill([[PX - 130, PY + 520], [PX - 96, PY + 470], [PX + 96, PY + 470], [PX + 130, PY + 520]], { col: '#6a4c2e', L: 30 }); b.poly([[PX - 130, PY + 520], [PX - 96, PY + 470], [PX + 96, PY + 470], [PX + 130, PY + 520], [PX - 130, PY + 520]], { w: 6 }); b.line(PX - 170, PY + 522, PX + 170, PY + 522, { w: 6 }); b.hatch(PX - 80, PY + 480, 150, 30, 7, { dx: 12, dy: 8, col: 'gray' }); }, { pen: false, pivot: [PX, PY], fn: t => ({ a: fade(t), dy: lift(t) }) });
mid.live((g, t) => { const a = fade(t); g.save(); g.globalAlpha = a; g.translate(0, lift(t));
  const th = 0.13 * Math.sin(t * 1.35) + 0.05 * Math.sin(t * 2.9 + 1), L = [PX - ARM * Math.cos(th), PY - 4 - ARM * Math.sin(th) * -1 * -1], Rr = [PX + ARM * Math.cos(th), PY - 4 + ARM * Math.sin(th)]; L[1] = PY - 4 - ARM * Math.sin(th);
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(L[0], L[1]); g.lineTo(Rr[0], Rr[1]); g.stroke(); g.strokeStyle = '#8a6a3e'; g.lineWidth = 8; g.beginPath(); g.moveTo(L[0], L[1]); g.lineTo(Rr[0], Rr[1]); g.stroke();
  g.fillStyle = '#c9973c'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(PX, PY - 4, 22, 0, 6.3); g.fill(); g.stroke(); g.beginPath(); g.moveTo(PX - 14, PY - 24); g.lineTo(PX, PY - 66); g.lineTo(PX + 14, PY - 24); g.closePath(); g.fill(); g.stroke();
  for (const [E, k] of [[L, 0], [Rr, 1]]) { const py = E[1] + 300; g.strokeStyle = INK; g.lineWidth = 3.5; for (const d of [-118, 118]) { g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(E[0] + d, py); g.stroke(); }
    g.fillStyle = '#c9973c'; g.lineWidth = 5; g.beginPath(); g.moveTo(E[0] - 132, py); g.quadraticCurveTo(E[0], py + 64, E[0] + 132, py); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#e6c06a'; g.beginPath(); g.ellipse(E[0], py, 132, 15, 0, 0, 6.3); g.fill(); g.stroke();
    if (k) rock(g, E[0], py + 6, 0.98); else diya(g, E[0] - 10, py + 4, 1.25, t, 1, 250); g.beginPath(); g.arc(E[0], E[1], 9, 0, 6.3); g.fillStyle = INK; g.fill(); }
  g.restore();
  const k3 = B1 / 3; NBX.tag(g, 'അത്ഭുതമോ?', 280, 700, cl(t / 0.3) * cl(a * 1.6 - 0.25), { size: 50 }); NBX.tag(g, 'ഭയമോ?', 540, 1370, cl((t - k3) / 0.3) * cl(a * 1.6 - 0.25), { size: 46 }); NBX.tag(g, 'കുറ്റബോധമോ?', 730, 700, cl((t - 2 * k3) / 0.3) * cl(a * 1.6 - 0.25), { size: 46, rot: 0.025 });
});
// after B2: the temple today, repaired and lit, and the feet of thousands
let T; mid.ink(B2 + 0.1, B2 + 1.1, b => { T = temple(b, 540, 1200, 0.9); b.curve([[-100, 1202], [300, 1200], [780, 1200], [1200, 1203]], { w: 5 }); }, { ghost: 0 });
mid.live((g, t) => { const u = cl((t - B2 - 0.5) / Math.max(0.8, D - B2 - 0.8)); if (t < B2) return;
  for (let i = 0; i < 6; i++) { const a = cl((t - B2 - 0.9 - i * 0.12) / 0.3); if (a > 0) diya(g, 180 + i * 64 + (i > 2 ? 400 : 0), 1198, 0.32, t + i, a, 120); }
  for (let k = 0; k < 5; k++) { const x0 = 170 + k * 185, ph = (t * 0.22 + k * 0.37) % 1; NBX.footprints(g, [[x0 + (x0 - 540) * 0.35, 1450], [mix(x0, 540, 0.5), 1236]], cl(u * 2.2 - k * 0.12), { n: 4, s: 0.82, col: INK, a: 0.85, shrink: 0.35 }); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  if (t < B2 + 0.5) { g.save(); g.globalAlpha = 1 - cl((t - B2) / 0.4); NBX.stamp(g, 'ഉറപ്പിച്ചിട്ടില്ല', 540, 980, t, B1 + 0.15, { size: 62, rot: -0.08 }); g.restore(); }
  NBX.tag(g, 'ആയിരങ്ങൾ', 300, 760, cl((t - B2 - 0.8) / 0.3), { size: 54, rot: 0.02 });
  NBX.ticks(g, 4, 6, t);
}); };
