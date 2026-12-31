// A little museum of childhood wealth: three pedestals under glass, a spotlight comes on over each as it is named and the brush draws the exhibit: light-up shoes, a tin of colour pencils, foil chocolates that came by plane.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B = [0, 0.283, 0.496, 0.699].map(x => x * D), FY = 1425;
const P = [[540, 1275, 1.18, B[1]], [255, 1135, 1, B[2]], [825, 1135, 1, B[3]]];           // x, top of pedestal, scale, time it is named
const S = NBX.scene({ seed: 522, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1040, 0.97], [B[1], 540, 1070, 1.04], [B[2], 500, 1040, 1.0], [B[3], 580, 1040, 1.0], [D, 545, 1045, 1.03]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [540, 1000, 520, 330] }, '#8a7fa0', 0.1, { t0: -1, dur: 0.5, blur: 34 });
far.ink(-1.5, 0.2, b => { b.line(-260, 760, 1340, 756, { w: 4, col: 'gray', prof: 'flat' }); b.line(-260, 774, 1340, 770, { w: 2.4, col: 'pale', prof: 'flat' }); for (const [x] of P) { b.line(x, 640, x, 668, { w: 5 }); b.fill([[x - 22, 668], [x + 22, 668], [x + 34, 704], [x - 34, 704]], { L: 10 }); } }, { pen: false });
function stand(b, x, y, s) { b.push(x, y, s); const h = (FY - y) / s;
  b.fill([[-92, 22], [92, 22], [92, h], [-92, h]], { col: '#e9e2d0', L: 40 }); b.fill([[40, 22], [92, 22], [92, h], [40, h]], { col: '#b9b2a2', a: 0.5, L: 20 });
  b.box(-112, 0, 224, 24, { col: '#f6f1e2', L: 20 }); b.rect(-112, 0, 224, 24, { w: 5.5 }); b.poly([[-92, 24], [-92, h], [92, h], [92, 24]], { w: 5.5 }); b.box(-108, h - 18, 216, 18, { col: '#d9d1bd', L: 10 }); b.rect(-108, h - 18, 216, 18, { w: 4.5 });
  if (h > 190) { b.box(-56, 70, 112, 50, { col: '#c9a25a', a: 0.8, L: 10 }); b.rect(-56, 70, 112, 50, { w: 3, prof: 'flat' }); b.scribble(-40, 90, 80, { h: 3, w: 2.4 }); b.scribble(-30, 106, 60, { h: 3, w: 2.4, col: 'gray' }); }
  const dome = [[-98, 0], [-98, -130]]; for (let i = 1; i < 14; i++) { const a = PI + PI * i / 14; dome.push([Math.cos(a) * 98, -130 + Math.sin(a) * 100]); } dome.push([98, -130], [98, 0]);
  b.fill(dome, { col: 'rgba(255,255,255,0.34)', L: 40 }); b.poly(dome, { w: 4, col: '#4a5560' }); b.disc(0, -236, 9, { col: '#4a5560', L: 4 });
  b.curve([[-76, -30], [-80, -120], [-56, -190]], { w: 5, col: 'rgba(255,255,255,0.9)', prof: 'tip' }); b.curve([[70, -150], [56, -196], [30, -216]], { w: 3, col: 'rgba(255,255,255,0.8)', prof: 'tip' }); b.pop(); }
mid.wash({ r: [-300, FY + 4, 1700, 80] }, '#b9a06a', 0.26, { t0: -1, dur: 0.5, blur: 12 });
mid.ink(-0.6, 0.2, b => { b.curve([[-260, FY + 2], [300, FY], [800, FY + 3], [1340, FY]], { w: 7 }); }, { pen: false });
mid.ink(-2.0, -0.2, b => { stand(b, P[1][0], P[1][1], 1); stand(b, P[2][0], P[2][1], 1); }, { pen: false });
// exhibit 2: the tin of colour pencils (left)
mid.ink(B[2], B[2] + 0.7, b => { b.push(P[1][0], P[1][1]);
  const lid = [[-72, -52], [72, -52], [78, -168], [-78, -168]]; b.fill(lid, { col: '#7d9a84', L: 20 }); b.poly([...lid, lid[0]], { w: 4.5 }); b.box(-48, -150, 96, 40, { col: '#f6f1e2', L: 8 }); b.rect(-48, -150, 96, 40, { w: 2.6, prof: 'flat' });
  ['#b5633a', '#c9a25a', '#7d8f62', '#5f7a8a', '#8a7fa0', '#c2412d', '#6b4a2e'].forEach((col, i) => { const x = -60 + i * 20, top = -118 - (i % 3) * 9; b.fill([[x - 8, -14], [x - 8, top + 20], [x, top], [x + 8, top + 20], [x + 8, -14]], { col, L: 8 }); b.poly([[x - 8, -14], [x - 8, top + 20], [x, top], [x + 8, top + 20], [x + 8, -14]], { w: 2.6, prof: 'flat', amp: 0.4 }); b.fill([[x - 4, top + 10], [x, top], [x + 4, top + 10]], { L: 3 }); });
  const tray = [[-86, -4], [86, -4], [74, -58], [-74, -58]]; b.fill([[-86, -4], [86, -4], [82, -30], [-82, -30]], { col: '#c9ccd0', L: 10 }); b.poly([[-82, -30], [-86, -4], [86, -4], [82, -30], [-82, -30]], { w: 4.5 }); b.pop(); }, { ghost: 0.16 });
// exhibit 3: foil chocolates (right)
mid.ink(B[3], B[3] + 0.7, b => { b.push(P[2][0], P[2][1]);
  const box = [[-84, -4], [84, -4], [70, -40], [-70, -40]]; b.fill(box, { col: '#8a5a3a', L: 10 }); b.poly([...box, box[0]], { w: 4.5 });
  for (const [x, y, col, r] of [[-40, -44, '#c9a25a', 0.2], [10, -50, '#b5633a', -0.15], [52, -42, '#c9a25a', 0.3], [-14, -84, '#d9b96a', -0.3], [34, -88, '#b5633a', 0.1], [8, -122, '#c9a25a', 0.2]]) { b.push(x, y, 1, r); b.fill([[-24, 0], [-40, -12], [-40, 12]], { col, L: 4 }); b.fill([[24, 0], [40, -12], [40, 12]], { col, L: 4 }); b.disc(0, 0, 25, { col, L: 6 }, 16); b.arc(0, 0, 25, 0, 6.3, { w: 3, prof: 'flat' }, 16); b.poly([[-24, 0], [-40, -12], [-40, 12], [-24, 0]], { w: 2.6, prof: 'flat', amp: 0.4 }); b.poly([[24, 0], [40, -12], [40, 12], [24, 0]], { w: 2.6, prof: 'flat', amp: 0.4 }); b.arc(-4, -3, 12, 3.6, 5.2, { w: 2.4, col: 'rgba(255,255,255,0.9)', prof: 'flat' }, 7); b.pop(); }
  b.pop(); }, { ghost: 0.16 });
mid.ink(-1.8, -0.1, b => stand(b, P[0][0], P[0][1], P[0][2]), { pen: false });
// exhibit 1: the shoe whose sole lights up (front, centre)
mid.ink(B[1], B[1] + 0.7, b => { b.push(P[0][0], P[0][1], P[0][2]);
  const up = [[-82, -30], [-84, -70], [-70, -104], [-36, -108], [-22, -86], [14, -70], [56, -56], [84, -40], [88, -28]]; b.fill([...up, [88, -26], [-82, -26]], { col: '#5f7a8a', L: 20 }); b.curve(up, { w: 5 });
  const sole = [[-88, -30], [90, -30], [94, -14], [84, -4], [-84, -4], [-90, -14]]; b.fill(sole, { col: '#f6f1e2', L: 10 }); b.poly([...sole, sole[0]], { w: 4.5 });
  for (const [x, y] of [[-20, -78], [8, -66]]) { b.fill([[x - 12, y - 12], [x + 20, y], [x + 14, y + 22], [x - 18, y + 10]], { col: '#c9a25a', L: 6 }); b.poly([[x - 12, y - 12], [x + 20, y], [x + 14, y + 22], [x - 18, y + 10], [x - 12, y - 12]], { w: 2.6, prof: 'flat' }); }
  b.curve([[-70, -104], [-52, -92], [-36, -108]], { w: 3, prof: 'flat' }); b.curve([[50, -56], [62, -40], [86, -36]], { w: 2.6, col: 'paper', prof: 'flat' }); b.pop(); }, { ghost: 0.16 });
mid.live((g, t) => {
  P.forEach(([x, y, s, t0], i) => { const a = cl((t - t0 + 0.1) / 0.3) * (0.82 + 0.08 * Math.sin(t * 3 + i)); NBX.beam(g, x, 690, PI / 2, 0.44 + 0.1 * s, y - 640, a * 0.7, '250,214,130'); if (a > 0) { g.fillStyle = `rgba(250,214,130,${0.3 * a})`; g.beginPath(); g.ellipse(x, y + 4, 120 * s, 16 * s, 0, 0, 6.3); g.fill(); } });
  // the sole lights: three red lamps chasing each other
  const la = cl((t - B[1] - 0.6) / 0.3); if (la > 0) for (let i = 0; i < 3; i++) { const on = Math.max(0, Math.sin(t * 9 - i * 1.3)), x = P[0][0] + (-56 + i * 34) * P[0][2], y = P[0][1] - 17 * P[0][2]; const gl = g.createRadialGradient(x, y, 2, x, y, 44); gl.addColorStop(0, `rgba(220,60,40,${0.75 * on * la})`); gl.addColorStop(1, 'rgba(220,60,40,0)'); g.fillStyle = gl; g.fillRect(x - 46, y - 46, 92, 92); g.fillStyle = `rgba(194,65,45,${la * (0.35 + 0.65 * on)})`; g.beginPath(); g.arc(x, y, 8, 0, 6.3); g.fill(); }
  // glints on the foil
  const ca = cl((t - B[3] - 0.6) / 0.3); if (ca > 0) for (let i = 0; i < 4; i++) { const u = ((t * 0.7 + i / 4) % 1), s2 = 16 * Math.sin(PI * u) * ca, x = P[2][0] - 44 + ((i * 53) % 100), y = P[2][1] - 50 - ((i * 37) % 80); g.fillStyle = 'rgba(255,250,225,0.95)'; g.beginPath(); for (let q = 0; q < 8; q++) { const r = q % 2 ? s2 * 0.25 : s2, a = q * PI / 4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }
  // it came from the Gulf: a small plane on a dashed arc
  const pu = cl((t - B[3] + 0.1) / 1.2); if (pu > 0) { const q = u => [1060 - 150 * u, 700 - 40 * Math.sin(PI * u) + 66 * u]; g.save(); g.strokeStyle = 'rgba(43,36,32,0.6)'; g.lineWidth = 3.5; g.setLineDash([4, 12]); g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) { const [x, y] = q(pu * i / 20); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]); const [x, y] = q(pu), [x2, y2] = q(Math.max(0, pu - 0.03)); g.translate(x, y + Math.sin(t * 3) * 3); g.rotate(Math.atan2(y - y2, x - x2 - 0.001)); g.fillStyle = '#2b2420'; g.beginPath(); g.moveTo(30, 0); g.lineTo(-22, -7); g.lineTo(-30, -20); g.lineTo(-36, -20); g.lineTo(-30, 0); g.lineTo(-36, 20); g.lineTo(-30, 20); g.lineTo(-22, 7); g.closePath(); g.fill(); g.beginPath(); g.moveTo(8, 0); g.lineTo(-10, -30); g.lineTo(-16, -30); g.lineTo(-8, 0); g.lineTo(-16, 30); g.lineTo(-10, 30); g.closePath(); g.fill(); g.restore(); }
  for (let i = 0; i < 8; i++) { const u = ((t * 0.08 + i / 8) % 1); g.fillStyle = `rgba(250,230,170,${0.6 * Math.sin(PI * u)})`; g.beginPath(); g.arc(140 + ((i * 211) % 800), 1200 - ((i * 89) % 420) - u * 50, 3, 0, 6.3); g.fill(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ലൈറ്റ് ഷൂ', 540, 950, cl((t - B[1] - 0.5) / 0.3), { size: 50, lineCol: 'accent' });
  NBX.tag(g, 'കളർ പെൻസിൽ', 345, 820, cl((t - B[2] - 0.5) / 0.3), { size: 46 });
  NBX.tag(g, 'ചോക്ലേറ്റ്', 800, 838, cl((t - B[3] - 0.6) / 0.3), { size: 48 });
  NBX.ticks(g, 1, 6, t);
}); };
