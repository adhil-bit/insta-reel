// A man's home today: house, car, phone, fridge: ticked off one by one, and a paper crown lands on the roof. Then the neighbour's bigger new car rolls in beyond the compound wall and its shadow falls right across his yard; the crown slips.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.432, B2 = D * 0.678, GY = 1385, HX = 285, ARR = B2 + 0.75, TERRA = '#b5633a';
function home(b, x, y, s) { b.push(x, y, s);
  b.box(-150, -172, 300, 172, { col: '#f0e2bf', L: 50 }); b.fill([[-150, -172], [150, -172], [150, -130], [-150, -130]], { col: '#b9a06a', a: 0.4, L: 10 });
  const roof = [[-196, -168], [-112, -290], [112, -290], [196, -168]]; b.fill(roof, { col: TERRA, L: 50 }); b.poly([...roof, roof[0]], { w: 6.5 });
  for (let r = 1; r < 5; r++) b.line(-196 + r * 18, -168 - r * 25 + 2, 196 - r * 18, -168 - r * 25 + 2, { w: 2.4, col: '#7a3a20', prof: 'flat' }); for (let i = -7; i <= 7; i++) b.line(i * 24, -286, i * 26.5, -172, { w: 2, col: '#7a3a20', prof: 'flat', amp: 0.5 });
  b.poly([[-150, -168], [-150, 0], [150, 0], [150, -168]], { w: 6 }); b.box(-168, 0, 336, 14, { col: '#c9c1ad', L: 10 }); b.rect(-168, 0, 336, 14, { w: 4.5 });
  b.box(-30, -124, 60, 124, { col: '#7a5632', L: 14 }); b.rect(-30, -124, 60, 124, { w: 4.5 }); b.line(0, -124, 0, 0, { w: 2.4, prof: 'flat' });
  for (const wx of [-98, 98]) { b.box(wx - 28, -122, 56, 62, { col: '#dfe7e4', L: 8 }); b.rect(wx - 28, -122, 56, 62, { w: 4 }); b.line(wx, -122, wx, -60, { w: 2.4, prof: 'flat' }); b.line(wx - 28, -92, wx + 28, -92, { w: 2.4, prof: 'flat' }); }
  b.pop(); }
const S = NBX.scene({ seed: 523, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 420, 1100, 1.12], [B1, 440, 1080, 1.08], [B2, 500, 1060, 1.03], [ARR + 0.3, 545, 1050, 0.98, 'out'], [D, 550, 1050, 1.0]]); S.shake(ARR, 8, 0.3);
const sky = S.layer(0.25), far = S.layer(0.6), mid = S.layer(1);
sky.wash({ e: [930, 900, 240, 200] }, NB.GOLD, 0.34, { t0: -1, dur: 0.6, blur: 30, m: { breathe: 0.03, hz: 0.3 } });
sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 700, speed: 22, x0: 200, s: 0.8 }));
far.wash({ e: [150, 1160, 200, 200] }, '#7d8f62', 0.3, { t0: -1, dur: 0.6 });
far.ink(-1.6, 0.2, b => NBX.palm(b, 40, GY + 10, 1.0, { lean: -30 }), { pivot: [40, GY], sway: 0.012, pen: false });
// the neighbour's bigger house, mostly out of frame
far.ink(-1.4, 0.1, b => { b.push(1060, GY + 6, 1.5); b.box(-150, -250, 300, 250, { col: '#e4dccb', L: 40 }); const roof = [[-190, -246], [-120, -340], [150, -340], [190, -246]]; b.fill(roof, { col: '#9a938a', L: 30 }); b.poly([...roof, roof[0]], { w: 5, col: 'gray' }); b.poly([[-150, -246], [-150, 0]], { w: 5, col: 'gray' }); for (const [wx, wy] of [[-90, -200], [-90, -100], [10, -200]]) { b.box(wx - 26, wy, 52, 60, { col: '#dfe7e4', L: 6 }); b.rect(wx - 26, wy, 52, 60, { w: 3, col: 'gray', prof: 'flat' }); } b.line(-170, -128, 190, -128, { w: 3, col: 'gray', prof: 'flat' }); b.pop(); }, { pen: false });
mid.wash({ r: [-300, GY + 6, 1700, 80] }, '#b9a06a', 0.34, { t0: -1, dur: 0.5, blur: 12 });
mid.ink(-0.5, 0.3, b => NBX.ground(b, -260, 1340, GY + 2, { tufts: 6, stones: 3 }), { pen: false });
mid.ink(-2.2, 0.1, b => home(b, HX, GY, 1.12), { pen: false });
mid.ink(-1.0, 0.5, b => NBX.car(b, 440, GY + 4, 0.56, { col: '#5f7a8a' }));
// the compound wall between the two plots
mid.ink(-1.4, 0.2, b => { b.box(596, 1232, 58, GY - 1232, { col: '#b5835a', L: 30 }); b.box(586, 1216, 78, 18, { col: '#d9c9a8', L: 8 }); b.rect(586, 1216, 78, 18, { w: 4.5 }); b.poly([[596, 1234], [596, GY], [654, GY], [654, 1234]], { w: 6 }); for (let r = 1; r < 5; r++) { b.line(598, 1234 + r * 30, 652, 1234 + r * 30, { w: 2.4, col: '#7a4a2a', prof: 'flat' }); b.line(612 + (r % 2) * 24, 1204 + r * 30, 612 + (r % 2) * 24, 1234 + r * 30, { w: 2.4, col: '#7a4a2a', prof: 'flat' }); } }, { pen: false });
const carX = t => NBX.mix(1420, 842, NBX.eout(cl((t - B2) / (ARR - B2))));
mid.live((g, t) => {
  // the crown: drops on the ridge at "king", tips and slides when the shadow arrives
  const u = cl((t - B1) / 0.45), fall = cl((t - ARR - 0.5) / 0.9);
  if (u > 0) { const bo = u < 1 ? 0 : Math.exp(-(t - B1 - 0.45) * 6) * Math.sin((t - B1 - 0.45) * 22) * 0.12; g.save(); g.translate(HX - 110 * NBX.eio(fall), GY - 332 - (1 - u * u) * 330 + 70 * fall * fall); g.rotate(bo - 1.0 * NBX.eio(fall)); g.globalAlpha = cl(u * 4);
    NBX.now(g, b => { const cr = [[-70, 0], [-84, -70], [-46, -34], [-24, -86], [0, -38], [24, -86], [46, -34], [84, -70], [70, 0]]; b.fill(cr, { col: '#d9b25a' }); b.poly([...cr, cr[0]], { w: 5.5 }); b.line(-66, -14, 66, -14, { w: 3, prof: 'flat' }); for (const [x, y] of [[-84, -70], [-24, -86], [24, -86], [84, -70]]) { b.disc(x, y - 4, 9, { col: 'accent' }); } }, 13); g.restore();
    const ra = cl((t - B1 - 0.4) / 0.3) * (1 - cl((t - B2) / 0.4)); if (ra > 0) { g.save(); g.translate(HX, GY - 370); for (let i = 0; i < 9; i++) { const a = PI + (i + 0.5) / 9 * PI; g.strokeStyle = `rgba(201,162,90,${ra * (0.6 + 0.3 * Math.sin(t * 5 + i))})`; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(Math.cos(a) * 110, Math.sin(a) * 90); g.lineTo(Math.cos(a) * (140 + 8 * Math.sin(t * 4 + i)), Math.sin(a) * 120); g.stroke(); } g.restore(); } }
  // the long shadow of the new car, thrown over the wall and across the yard
  const sh = NBX.eio(cl((t - ARR + 0.25) / 0.8)); if (sh > 0) { const X = x => 660 - (660 - x) * sh, gr = g.createLinearGradient(660, 0, X(40), 0); gr.addColorStop(0, 'rgba(36,42,58,0.5)'); gr.addColorStop(1, 'rgba(36,42,58,0.2)'); g.fillStyle = gr; g.beginPath(); [[660, 1236], [596, 1232], [540, 1210], [470, 1120], [400, 1104], [250, 1104], [170, 1130], [110, 1214], [40, 1240], [20, GY + 44], [660, GY + 44]].forEach(([x, y], i) => i ? g.lineTo(X(x), y) : g.moveTo(X(x), y)); g.closePath(); g.fill(); }
  // the neighbour's new car
  if (t > B2 - 0.1) { const x = carX(t), bob = t < ARR ? Math.sin(t * 22) * 2 : Math.exp(-(t - ARR) * 6) * Math.sin((t - ARR) * 20) * 5; g.save(); g.translate(x, GY + 4 + bob); NBX.now(g, b => { NBX.car(b, 0, 0, 1.08, { col: TERRA, flip: true }); b.curve([[-90, -124], [0, -134], [60, -128]], { w: 4, col: 'rgba(255,255,255,0.85)', prof: 'tip' }); }, 15); g.restore();
    for (let i = 0; i < 5; i++) { const v = (t - B2 - i * 0.12) / 0.8; if (v <= 0 || v >= 1 || t > ARR + 0.6) continue; g.fillStyle = `rgba(150,130,100,${0.3 * (1 - v)})`; g.beginPath(); g.ellipse(x + 190 + i * 30, GY - 6 - v * 30, 26 + v * 40, 14 + v * 18, 0, 0, 6.3); g.fill(); }
    const ga = cl((t - ARR) / 0.3); for (let i = 0; i < 4; i++) { const q = ((t * 0.6 + i / 4) % 1), s2 = 18 * Math.sin(PI * q) * ga, sx = x - 120 + ((i * 83) % 240), sy = GY - 150 + ((i * 41) % 90); g.fillStyle = 'rgba(255,250,225,0.95)'; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? s2 * 0.25 : s2, a = k * PI / 4; g.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } g.fill(); } }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const f = 1 - cl((t - B1 + 0.15) / 0.3), L = [['ഫ്രിഡ്ജ്', 310, 0.06], ['കാർ', 560, 0.17], ['ഫോൺ', 770, 0.28]];
  for (const [tx, x, f0] of L) { const a = cl((t - D * f0) / 0.3) * f; NBX.tag(g, tx, x, 760, a, { size: 50 }); const p = cl((t - D * f0 - 0.3) / 0.25) * f; if (p > 0) { g.save(); g.globalAlpha = f; g.strokeStyle = '#c2412d'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 24, 836); g.lineTo(x - 24 + 18 * Math.min(1, p * 2), 836 + 20 * Math.min(1, p * 2)); if (p > 0.5) g.lineTo(x - 6 + 40 * (p - 0.5) * 2, 856 - 52 * (p - 0.5) * 2); g.stroke(); g.restore(); } }
  NBX.tag(g, 'രാജാവ്', 600, 800, cl((t - B1 - 0.5) / 0.3) * (1 - cl((t - ARR - 0.4) / 0.3)), { size: 62, lineCol: 'accent' });
  NBX.stamp(g, 'പുതിയ കാർ!', 660, 800, t, ARR + 0.5, { size: 60, rot: -0.06 });
  NBX.ticks(g, 2, 6, t);
}); };
