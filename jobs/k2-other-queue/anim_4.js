// On the road, from above, riding with the red car. It sweeps past a packed, stopped lane in a moment; then the same cars, spread out, crawl past it one by one. A dial keeps both times.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.138, B2 = D * 0.5, B3 = D * 0.775, SLATE = '#5f7f96', OCH = '#d9a23a', SAGE = '#7f9a6c', RED = '#c2412d';
const YB = 742, YA = 928, XR = 420, V = 620;
const P1 = B1 + 0.15, L1 = (B2 - B1) * 0.24, P2 = P1 + L1 + 0.25, L2 = B2 - 0.2 - P2, GAPT = L2 / 4.6;   // passing takes L1, being passed takes L2
function sprite(w, h, fn, seed = 5) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.translate(w / 2, h / 2); const b = NBX.builder(seed); fn(b); NBX.paintAll(x, b.items, 0); return cv; }
const carTop = (col, seed) => sprite(200, 300, b => {
  const body = [[-42, -116], [42, -116], [56, -94], [59, -20], [57, 96], [45, 117], [-45, 117], [-57, 96], [-59, -20], [-56, -94]];
  b.fill(body.map(p => [p[0] + 12, p[1] + 12]), { col: 'rgba(30,26,22,0.2)', smooth: true });
  for (const [x, y] of [[-58, -72], [58, -72], [-58, 70], [58, 70]]) b.box(x - 8, y - 21, 16, 42, { L: 4 });
  b.fill(body, { col, smooth: true }); b.loop(body, { w: 6 });
  const ws = [[-43, -62], [43, -62], [37, -26], [-37, -26]], rw = [[-37, 52], [37, 52], [41, 80], [-41, 80]];
  b.fill(ws, { col: '#e6edf0' }); b.poly([...ws, ws[0]], { w: 3.5 }); b.fill(rw, { col: '#e6edf0' }); b.poly([...rw, rw[0]], { w: 3.5 });
  b.line(-37, -26, -37, 52, { w: 3, prof: 'flat' }); b.line(37, -26, 37, 52, { w: 3, prof: 'flat' }); b.line(-48, -8, -48, 44, { w: 2.4, prof: 'flat', col: 'gray' }); b.line(48, -8, 48, 44, { w: 2.4, prof: 'flat', col: 'gray' });
  b.line(-56, -50, -72, -44, { w: 6 }); b.line(56, -50, 72, -44, { w: 6 });
  b.disc(-34, -106, 8, { col: '#f6e7a8', L: 4 }, 5); b.disc(34, -106, 8, { col: '#f6e7a8', L: 4 }, 5); b.box(-44, 106, 20, 8, { col: '#8c2a1e', L: 4 }); b.box(24, 106, 20, 8, { col: '#8c2a1e', L: 4 });
}, seed);
const CARS = [carTop(SLATE, 3), carTop('#a8a091', 4), carTop(OCH, 6), carTop(SAGE, 8)], MINE = carTop(RED, 11);
function car(g, cv, x, y, sp = 0, a = 1) { if (a <= 0 || x < -160 || x > 1240) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(PI / 2); g.scale(0.72, 0.72);
  if (sp > 0.05) { g.strokeStyle = 'rgba(40,36,32,0.45)'; g.lineWidth = 5; g.lineCap = 'round'; for (const dx of [-40, 0, 40]) { g.beginPath(); g.moveTo(dx, 136); g.lineTo(dx, 136 + (60 + Math.abs(dx)) * sp); g.stroke(); } }
  g.drawImage(cv, -100, -150); g.restore(); }
// how far each thing has travelled along the road at time t
const ramp = (s, len) => s <= 0 ? 0 : s >= len ? len - 0.15 : s < 0.3 ? s * s / 0.6 : s > len - 0.3 ? len - 0.15 - (len - s) * (len - s) / 0.6 : s - 0.15;
const cruise = s => s <= 0 ? 0 : s < 0.5 ? s * s : s - 0.25;
const mine = t => V * (ramp(t - P1, L1) + cruise(t - B3));
const other = (t, i) => V * (cruise(t - P2 - i * GAPT));                 // lane-B car i (0 = the one nearest us) starts GAPT after the one ahead
const S = NBX.scene({ seed: 425 });
S.cam([[0, 540, 1020, 1.0], [B2, 545, 1030, 1.01], [D, 540, 1030, 1.02]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [290, 1250, 250, 230] }, OCH, 0.2, { t0: B1, dur: 1, blur: 36 });
mid.wash({ r: [-300, 652, 1700, 366] }, '#6e6a66', 0.3, { t0: -1, dur: 0.5, blur: 10, flat: true });
mid.ink(-1.5, -0.2, b => { b.line(-300, 650, 1400, 646, { w: 7 }); b.line(-300, 1018, 1400, 1022, { w: 7 }); b.line(-300, 1036, 1400, 1040, { w: 2.6, prof: 'flat', col: 'gray' }); }, { pen: false });
// the dial
const DX = 290, DY = 1250, DR = 140, A0 = -PI / 2;
mid.ink(-0.4, 0.8, b => { b.disc(DX + 10, DY + 12, DR + 8, { col: 'rgba(30,26,22,0.16)', L: 10 }); b.disc(DX, DY, DR, { col: '#f4ecd8', L: 30 }); b.circle(DX, DY, DR, { w: 9 }); b.arc(DX, DY, DR + 16, 0, TAU, { w: 3, prof: 'flat' });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.line(DX + Math.cos(a) * (DR - 10), DY + Math.sin(a) * (DR - 10), DX + Math.cos(a) * (DR - (i % 3 ? 24 : 36)), DY + Math.sin(a) * (DR - (i % 3 ? 24 : 36)), { w: i % 3 ? 3 : 5.5, prof: 'flat', amp: .3 }); }
  b.box(DX - 16, DY - DR - 46, 32, 30, { col: '#3b3b3b', L: 6 }); b.rect(DX - 26, DY - DR - 60, 52, 16, { w: 5 }); b.line(DX + 112, DY - 118, DX + 132, DY - 138, { w: 9, prof: 'flat' }); });
mid.live((g, t) => {
  const xm = mine(t), mv = t > B3 ? cl((t - B3) / 0.5) : cl(Math.min(t - P1, P1 + L1 - t) / 0.3);
  // road markings scroll with our speed
  g.strokeStyle = '#f4ecd8'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = -1; i < 12; i++) { const x = i * 130 - (xm % 130); g.beginPath(); g.moveTo(x, 835); g.lineTo(x + 66, 835); g.stroke(); }
  g.strokeStyle = 'rgba(40,36,32,0.4)'; g.lineWidth = 2.6; for (let i = -1; i < 16; i++) { const x = i * 84 - (xm % 84); g.beginPath(); g.moveTo(x, 1022); g.lineTo(x + 14, 1036); g.stroke(); g.beginPath(); g.moveTo(x, 648); g.lineTo(x + 14, 634); g.stroke(); }
  // the other lane: four cars packed nose to tail while stopped, strung out once they move
  for (let i = 0; i < 4; i++) { const w0 = XR + 270 + (3 - i) * 198, x = w0 - xm + other(t, i), sp = cl((t - P2 - i * GAPT) / 0.4) * (t > B3 ? 0.4 : 1); car(g, CARS[i], x, YB, sp); }
  // after B3 a neighbour runs level with us: same speed
  const lv = cl((t - B3 - 0.2) / 0.6); if (lv > 0) { car(g, CARS[1], XR - 300 + 300 * NBX.eout(lv), YB, 0.8, lv); car(g, CARS[2], XR + 330, YB + 0, 0.8, lv * cl((t - B3 - 0.5) / 0.5)); }
  car(g, MINE, XR, YA, mv);
  // the dial: a short ochre wedge while we pass, a long red wedge while we are passed
  const a1 = 0.62 * cl((t - P1) / L1), a2 = 3.0 * cl((t - P2) / L2);
  const wedge = (s, e, col) => { if (e <= s) return; g.fillStyle = col; g.beginPath(); g.moveTo(DX, DY); g.arc(DX, DY, DR - 42, A0 + s, A0 + e); g.closePath(); g.fill(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 3; g.stroke(); };
  wedge(0, a1, OCH); wedge(0.62, 0.62 + a2, RED);
  if (t > B2) { const pu = 0.5 + 0.5 * Math.sin((t - B2) * 5); g.save(); g.globalAlpha = 0.25 * pu * cl((t - B2) / 0.3) * (1 - cl((t - B3) / 0.4)); wedge(0.62, 0.62 + a2, '#fff'); g.restore(); }
  const ha = A0 + a1 + a2; g.strokeStyle = '#1b1b1b'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(DX, DY); g.lineTo(DX + Math.cos(ha) * (DR - 34), DY + Math.sin(ha) * (DR - 34)); g.stroke(); g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(DX, DY, 13, 0, TAU); g.fill();
  NBX.tag(g, 'മറികടക്കും', 680, 1110, cl((t - P1 - L1 * 0.5) / 0.3), { to: [DX + 46, DY - 78], size: 46, bg: '#f0dca8' });
  NBX.tag(g, 'മറികടക്കപ്പെടും', 700, 1215, cl((t - P2 - L2 * 0.4) / 0.3), { to: [DX + 60, DY + 50], size: 44, lineCol: 'accent' });
  if (t > B2) NBX.ring(g, DX + 6, DY - 4, DR + 30, DR + 34, cl((t - B2 - 0.2) / 0.6) * (t < B3 ? 1 : 0), { w: 8 });
  // equal sign between the lanes at the end
  const eq = cl((t - B3 - 0.7) / 0.3); if (eq > 0) { g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; for (const dy of [-11, 11]) { g.beginPath(); g.moveTo(XR + 160, 835 + dy); g.lineTo(XR + 160 + 60 * eq, 835 + dy); g.stroke(); } }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ഒരേ വേഗം!', 650, 1335, t, B3 + 0.9, { size: 62, rot: -0.05 });
  NBX.ticks(g, 4, 6, t);
}); };
