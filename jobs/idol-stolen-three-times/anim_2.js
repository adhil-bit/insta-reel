// TOP VIEW · A desk: a plain police cap, an open notebook where the pen sets the story down, then an interview microphone comes in and the story goes out.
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
const B1 = D * 0.448, SL = '#56657a';
const S = NBX.scene({ seed: 613 });
S.cam([[0, 520, 1030, 1.0], [B1, 548, 1020, 1.03], [D, 560, 1010, 1.06]]);
const far = S.layer(0.6), mid = S.layer(1), near = S.layer(1.25);
far.wash({ p: [[-100, 640], [1180, 640], [1180, 1480], [-100, 1480]] }, '#b08a5a', 0.3, { t0: -1, dur: 0.5, blur: 26 });
far.ink(-1, -0.1, b => { for (const y of [690, 900, 1110, 1320]) b.curve([[-100, y], [300, y + 8], [700, y - 6], [1200, y + 4]], { w: 2.2, prof: 'flat', col: 'pale' }); for (let i = 0; i < 14; i++) { const x = b.R() * 1000, y = 660 + b.R() * 780; b.curve([[x, y], [x + 50, y + 4], [x + 110, y - 3]], { w: 1.8, prof: 'flat', col: 'pale', amp: .4 }); } }, { pen: false });
// notebook (rotated a little), pages ready at t = 0
const NX = 620, NY = 1196, NR = -0.07;
mid.ink(-1.2, 0.15, b => { b.push(NX, NY, 0.86, NR); b.fill([[-330, -196], [336, -190], [330, 214], [-324, 208]], { col: 'rgba(40,30,20,0.16)', L: 20 }); b.box(-330, -210, 660, 410, { col: '#f8f1df', L: 40 }); b.rect(-330, -210, 660, 410, { w: 6 }); b.line(0, -210, 0, 200, { w: 4, col: 'gray' });
  for (let i = 0; i < 9; i++) { b.arc(0, -184 + i * 45, 13, PI * 0.9, PI * 2.1, { w: 4, prof: 'flat' }, 8); }
  for (let i = 0; i < 7; i++) { b.line(-300, -150 + i * 50, -30, -150 + i * 50, { w: 1.6, prof: 'flat', col: 'pale', amp: .3 }); b.line(30, -150 + i * 50, 300, -150 + i * 50, { w: 1.6, prof: 'flat', col: 'pale', amp: .3 }); }
  b.line(-272, -196, -272, 186, { w: 2, prof: 'flat', col: 'accent', amp: .3 }); b.pop(); }, { pen: false });
mid.ink(0.15, B1 - 0.15, b => { b.push(NX, NY, 0.86, NR);                       // the pen writes the story down: lines, then a small sketch of the bundle and three strokes
  for (let i = 0; i < 5; i++) b.scribble(-256, -152 + i * 50, 200 - (i === 4 ? 90 : (i % 2) * 30), { h: 7, w: 3.6 });
  b.curve([[90, 40], [66, -10], [92, -76], [150, -100], [208, -76], [234, -10], [210, 40], [90, 40]], { w: 5 }); b.curve([[150, -100], [120, -140], [100, -120]], { w: 4.5 }); b.curve([[150, -100], [182, -140], [202, -120]], { w: 4.5 }); b.curve([[72, -22], [150, -4], [230, -24]], { w: 4, col: '#8a5a2a' });
  for (let i = 0; i < 3; i++) b.line(96 + i * 44, 82, 104 + i * 44, 150, { w: 9, col: 'accent' }); b.pop(); });
// the cap: plain, no badge
mid.ink(-1.5, -0.1, b => { b.push(320, 916, 0.9, -0.2); b.disc(14, 26, 200, { col: 'rgba(40,30,20,0.16)', L: 20 }, 124);
  const vis = [[-160, 30], [-196, 120], [-120, 206], [0, 232], [120, 206], [196, 120], [160, 30]]; b.fill(vis, { col: '#1f1b19', smooth: true, L: 30 }); b.curve([[-150, 150], [0, 204], [150, 150]], { w: 5, col: 'rgba(255,255,255,0.4)' });
  b.disc(0, 0, 190, { col: SL, L: 50 }, 116); b.circle(0, 0, 190, { w: 6 }, 116); b.disc(0, -14, 150, { col: '#64748a', L: 30 }, 84); b.arc(0, -14, 150, 0, 6.28, { w: 2.6, prof: 'flat' }, 84);
  b.curve([[-176, 46], [0, 100], [176, 46]], { w: 9, col: '#1f1b19', prof: 'flat' }); b.curve([[-120, -60], [-40, -84], [60, -80]], { w: 4, col: 'rgba(255,255,255,0.35)' }); b.pop(); }, { pen: false });
// microphone on its arm, sliding in from the right at B1
const micIn = t => eout(cl((t - B1 + 0.1) / 0.6));
near.live((g, t) => { const m = micIn(t); if (m <= 0) return; const x = mix(1300, 870, m), y = 850 + 4 * Math.sin(t * 2); g.save(); g.translate(x, y); g.rotate(-2.55); g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = 'rgba(40,30,20,0.16)'; g.beginPath(); g.ellipse(40, -26, 150, 46, 0, 0, 6.3); g.fill();
  g.strokeStyle = INK; g.fillStyle = '#3a3430'; g.lineWidth = 6; g.beginPath(); g.roundRect(-330, -30, 330, 60, 18); g.fill(); g.stroke(); g.fillStyle = '#6a625a'; g.fillRect(-150, -30, 26, 60);
  g.fillStyle = '#b9b2a4'; g.beginPath(); g.ellipse(70, 0, 88, 66, 0, 0, 6.3); g.fill(); g.stroke(); g.save(); g.clip(); g.lineWidth = 2.4; g.globalAlpha = 0.6; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(-30 + i * 24, -80); g.lineTo(30 + i * 24, 80); g.moveTo(30 + i * 24, -80); g.lineTo(-30 + i * 24, 80); g.stroke(); } g.restore();
  g.lineWidth = 9; g.beginPath(); g.moveTo(-10, -58); g.lineTo(-10, 58); g.stroke(); g.fillStyle = NB.style.accent; g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6); g.beginPath(); g.arc(-60, 0, 10, 0, 6.3); g.fill(); g.restore(); });
mid.live((g, t) => { const m = micIn(t), a = cl((t - B1 - 0.35) / 0.4);
  NBX.soundWaves(g, 540, 880, t, { a: a * 0.9, ang: -0.1, r: 190 });
  // the story leaves the desk: small pages drifting up and away
  for (let i = 0; i < 5; i++) { const u = ((t - B1 - 0.8) * 0.3 + i / 5) % 1; if (t < B1 + 0.8 + i * 0.25 || u < 0) continue; const x = 700 + u * 230 + 30 * Math.sin(u * 7 + i), y = 1040 - u * 330 + i * 14; g.save(); g.globalAlpha = Math.min(1, u * 5, (1 - u) * 4) * 0.9; g.translate(x, y); g.rotate(Math.sin(t * 2 + i) * 0.4); g.fillStyle = '#f8f1df'; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(-20, -26, 40, 52); g.strokeRect(-20, -26, 40, 52); g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-12, -12 + k * 12); g.lineTo(12, -12 + k * 12); g.stroke(); } g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'മോഷണക്കഥ', 420, 1318, cl((t - B1 * 0.55) / 0.3), { size: 48, rot: -0.05 });
  NBX.tag(g, 'മുൻ ഡിജിപി', 290, 748, cl((t - B1 - 0.1) / 0.3), { size: 46 });
  NBX.tag(g, 'അലക്സാണ്ടർ ജേക്കബ്', 400, 676, cl((t - B1 - (D - B1) * 0.3) / 0.3), { size: 48, rot: 0.02 });
  NBX.ticks(g, 2, 6, t);
}); };
