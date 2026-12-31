// A hostel table, side view: the wall clock runs two hours, a small knife works through the onions while drops fall, and on the single burner the pot chars black.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const TERRA = '#b5643c', CURRY = '#a8361f', OCH = '#c99a4e', SAGE = '#6f8f5a', LEAF = '#3f5f3a';
// clay curry pot (chatti). (x, y) = centre of its base. o.burnt: charred bottom; o.fish: fish pieces in the curry; o.empty: no curry
function chatti(b, x, y, s = 1, o = {}) { b.push(x, y, s);
  const body = [[-250, -170], [-264, -128], [-236, -60], [-150, -8], [0, 4], [150, -8], [236, -60], [264, -128], [250, -170]];
  b.fill(body, { col: TERRA, smooth: false, L: 120 }); b.fill([[120, -170], [250, -170], [264, -128], [236, -60], [150, -8], [60, 2], [150, -70]], { col: '#8f4a2a', a: 0.6, L: 30 });
  if (o.burnt) { b.fill([[-250, -92], [-236, -60], [-150, -8], [0, 4], [150, -8], [236, -60], [250, -92], [170, -84], [90, -70], [0, -82], [-90, -68], [-170, -86]], { col: '#1d1a18', a: 0.93, L: 40 }); for (const [sx, sh] of [[-190, 50], [-110, 36], [-30, 58], [60, 40], [130, 54], [200, 40]]) b.curve([[sx - 18, -76], [sx, -80 - sh], [sx + 16, -74]], { w: 9, col: '#1d1a18', prof: 'tip' }); b.hatch(-200, -120, 400, 40, 14, { dx: 6, dy: -26, col: '#1d1a18', w: 3.4 }); }
  b.curve(body, { w: 8 }); b.curve([[-236, -150], [-244, -120], [-214, -64]], { w: 4, col: '#e2a878', prof: 'flat' });
  b.disc(0, -170, 252, { col: '#9a5330', L: 30 }, 46); b.arc(0, -170, 252, 0, 6.3, { w: 7 }, 46);
  b.disc(0, -168, 226, { col: o.empty ? '#6e3a22' : CURRY, L: 30 }, 35); b.arc(0, -168, 226, 0, 6.3, { w: 4 }, 35);
  if (!o.empty) { for (const [cx, cy, r] of [[-120, -172, 30], [60, -158, 40], [150, -176, 22], [-30, -186, 18]]) b.arc(cx, cy, r, 0.4, 5.2, { w: 2.6, col: '#e0a04a', prof: 'flat' }, r * 0.3);
    if (o.fish !== false) { for (const [fx, fy, fr] of [[-90, -176, 0.1], [84, -170, -0.15]]) { b.push(fx, fy, 1, fr); const st = [[-56, 4], [-40, -16], [0, -22], [44, -14], [58, 4], [36, 12], [-36, 12]]; b.fill(st, { col: '#e6d9bd', smooth: true, L: 12 }); b.loop(st, { w: 4 }); b.line(-34, -4, 36, -4, { w: 2.4, prof: 'flat', col: 'gray' }); for (let i = -2; i <= 2; i++) b.line(i * 14, -12, i * 14 + 4, 4, { w: 2, prof: 'flat', col: 'gray' }); b.pop(); }
      const tl = [[176, -176], [204, -236], [186, -300], [232, -266], [286, -290], [262, -228], [226, -172]]; b.fill(tl, { col: '#8d9aa3', L: 14 }); b.poly([...tl, tl[0]], { w: 4.5 }); b.line(206, -232, 196, -286, { w: 2.2, prof: 'flat' }); b.line(216, -226, 232, -262, { w: 2.2, prof: 'flat' }); b.line(226, -220, 270, -276, { w: 2.2, prof: 'flat' }); }
    for (const [lx, ly, lr] of [[-10, -160, 0.4], [-160, -160, -0.5], [130, -152, 0.2]]) { b.push(lx, ly, 1, lr); b.disc(0, 0, 17, { col: LEAF, L: 4 }, 6); b.line(-15, 0, 15, 0, { w: 1.6, prof: 'flat', col: '#24381f' }); b.pop(); } }
  const A = { rim: b.pt(0, -170), top: b.pt(0, -216), base: b.pt(0, 0) }; b.pop(); return A; }
// a small hand (solid silhouette, white cuff) holding a kitchen knife; local origin = the fist, blade points right
function knifeHand(b, x, y, s = 1, rot = 0, o = {}) { b.push(x, y, s, rot);
  b.fill([[70, -8], [210, -2], [226, 10], [204, 36], [70, 30]], { col: '#d5dadd', L: 10 }); b.poly([[70, -8], [210, -2], [226, 10], [204, 36], [70, 30], [70, -8]], { w: 4.5 }); b.line(82, 24, 204, 30, { w: 2, prof: 'flat', col: 'gray' });
  b.line(-36, 8, 72, 12, { w: 22, prof: 'flat', col: '#6f4e2c' });
  if (o.hand !== false) { const arm = [[-200, -150], [-150, -196], [-22, -44], [-64, -6]]; b.fill(arm, { col: '#f4ecd8', L: 20 }); b.poly([...arm, arm[0]], { w: 5 }); b.line(-58, -52, -96, -22, { w: 4 });
    b.fill([[-52, -28], [-8, -46], [34, -30], [46, 6], [30, 38], [-24, 40], [-56, 14]], { col: '#1d1a18', smooth: true, L: 14 }); for (const fx of [-22, 0, 22]) b.line(fx, 10, fx + 4, 34, { w: 2, prof: 'flat', col: '#5a5550' }); }
  b.pop(); }
const B1 = D * 0.365, B2 = D * 0.539, B3 = D * 0.826, TY = 1300, MAUVE = '#9a5f78', SLATE = '#4f7896';
const S = NBX.scene({ seed: 602 });
S.cam([[0, 600, 1060, 1.08], [B1, 520, 1040, 1.0], [B2, 540, 1050, 1.03], [D, 545, 1060, 1.05]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [300, 850, 200, 200] }, OCH, 0.24, { t0: 0, dur: 0.8 }); far.wash({ e: [800, 1130, 240, 230] }, TERRA, 0.2, { t0: 0, dur: 0.8 });
// table
mid.ink(-0.5, 0.3, b => { b.line(-200, TY, 1280, TY, { w: 8 }); b.line(-200, TY + 34, 1280, TY + 34, { w: 4, col: 'gray' }); b.box(-200, TY + 2, 1480, 30, { col: '#c9a77a', a: 0.6, L: 20 }); b.line(120, TY + 36, 110, 1480, { w: 7 }); b.line(960, TY + 36, 970, 1480, { w: 7 }); b.hatch(200, TY + 8, 700, 16, 10, { dx: 40, dy: 1, col: 'gray' }); }, { pen: false });
// wall clock
const CK = [300, 850, 120];
far.ink(-0.4, 0.6, b => { b.disc(CK[0], CK[1], CK[2], { col: '#fbf7ee', L: 60 }); b.circle(CK[0], CK[1], CK[2], { w: 9 }); b.circle(CK[0], CK[1], CK[2] - 14, { w: 2.6, prof: 'flat', col: 'gray' }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; b.line(CK[0] + Math.cos(a) * (CK[2] - 22), CK[1] + Math.sin(a) * (CK[2] - 22), CK[0] + Math.cos(a) * (CK[2] - (i % 3 ? 34 : 44)), CK[1] + Math.sin(a) * (CK[2] - (i % 3 ? 34 : 44)), { w: i % 3 ? 3 : 6, prof: 'flat', amp: .3 }); } b.line(CK[0], CK[1] - CK[2] - 22, CK[0], CK[1] - CK[2], { w: 5 }); b.disc(CK[0], CK[1] - CK[2] - 26, 7, { L: 3 }); });
far.live((g, t) => { const u = NBX.eio(cl((t - B1 + 0.2) / Math.max(1.0, (B2 - B1) * 0.9))), h0 = -Math.PI / 2 + 4 / 12 * 6.2832, ha = h0 + u * 2 / 12 * 6.2832, ma = -Math.PI / 2 + u * 2 * 6.2832;
  if (u > 0) { g.fillStyle = 'rgba(194,65,45,0.3)'; g.beginPath(); g.moveTo(CK[0], CK[1]); g.arc(CK[0], CK[1], CK[2] - 26, h0, ha); g.closePath(); g.fill(); }
  g.strokeStyle = NB.style.ink; g.lineCap = 'round'; g.lineWidth = 11; g.beginPath(); g.moveTo(CK[0], CK[1]); g.lineTo(CK[0] + Math.cos(ha) * 58, CK[1] + Math.sin(ha) * 58); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(CK[0], CK[1]); g.lineTo(CK[0] + Math.cos(ma) * 88, CK[1] + Math.sin(ma) * 88); g.stroke();
  g.fillStyle = NB.style.accent; g.beginPath(); g.arc(CK[0], CK[1], 10, 0, 6.2832); g.fill(); });
// burner and pot on the right
mid.ink(-0.7, 0.5, b => { b.push(810, TY, 0.6); b.fill([[-210, -56], [210, -56], [226, 0], [-226, 0]], { col: '#5a5d63', L: 40 }); b.poly([[-210, -56], [210, -56], [226, 0], [-226, 0], [-210, -56]], { w: 7 }); b.disc(-150, -24, 15, { col: '#1d1a18', L: 5 }); for (const x of [-140, 140]) b.poly([[x, -56], [x * 0.92, -112], [x * 0.55, -116]], { w: 7 }); b.pop(); });
let P; mid.ink(-0.9, 0.9, b => { P = chatti(b, 810, TY - 64, 0.62, {}); });
mid.ink(-1, -0.5, b => { chatti(b, 810, TY - 64, 0.62, { burnt: true, fish: false }); }, { t1: 0, ghost: 0, pen: false, fn: t => ({ a: cl((t - B3 + 0.2) / 0.6) }) });
// chopping board and onions
mid.ink(-0.3, 0.8, b => { b.box(330, TY - 24, 330, 24, { col: '#c08f5a', L: 20 }); b.rect(330, TY - 24, 330, 24, { w: 5.5 }); b.line(342, TY - 12, 640, TY - 11, { w: 2, prof: 'flat', col: 'gray' });
  for (const [x, s2] of [[380, 1], [452, 0.86]]) { b.push(x, TY - 24, s2); const on = [[-40, -6], [-48, -44], [-24, -78], [0, -92], [24, -78], [48, -44], [40, -6], [0, 0]]; b.fill(on, { col: MAUVE, smooth: true, L: 14 }); b.loop(on, { w: 5 }); b.curve([[-20, -10], [-28, -46], [-4, -86]], { w: 2.4, prof: 'flat', col: '#5e3348' }); b.curve([[14, -8], [24, -46], [6, -86]], { w: 2.4, prof: 'flat', col: '#5e3348' }); b.poly([[0, -90], [-6, -112], [4, -108], [10, -122]], { w: 3.5, col: '#6b4a22' }); b.pop(); } });
const NS = 7;
for (let i = 0; i < NS; i++) mid.ink(-1, -0.5, b => { const x = 630 - i * 22, y = TY - 26 - (i % 2) * 5; b.disc(x, y - 26, 13, { col: '#f1e3ea', L: 4 }, 30); b.arc(x, y - 26, 13, 0, 6.3, { w: 4, col: MAUVE }, 30); b.arc(x, y - 26, 6, 0, 6.3, { w: 2.2, col: MAUVE, prof: 'flat' }, 18); }, { t1: 0, ghost: 0, pen: false, pivot: [630 - i * 22, TY - 26], fn: t => { const u = cl((t - B2 - 0.15 - i * Math.max(0.16, (B3 - B2) * 0.1)) / 0.14); return { a: cl(u * 3), rot: 0.5 * (1 - NBX.eout(u)) }; } });
mid.live((g, t) => {
  const ka = cl((t - B2 + 0.25) / 0.3) * (1 - cl((t - B3 - 0.1) / 0.3)); if (ka > 0) { const per = Math.max(0.16, (B3 - B2) * 0.1), ph = ((t - B2 - 0.15) / per) % 1, k = Math.floor(Math.max(0, (t - B2 - 0.15) / per)), x = 560 - Math.min(k, NS) * 22, up = 70 * Math.abs(Math.sin(Math.PI * ph)); g.save(); g.globalAlpha = ka; NBX.now(g, b => knifeHand(b, x - 96, TY - 112 - up, 0.78, 0.5 - up * 0.004), 7); g.restore(); }
  // drops
  const da = cl((t - B2 - 0.3) / 0.3); if (da > 0) { g.fillStyle = SLATE; for (let i = 0; i < 7; i++) { const u = (t * 0.9 + i / 7) % 1, x = 420 + ((i * 53) % 190), y = 1030 + 220 * u * u; g.globalAlpha = da * Math.min(1, u * 6, (1 - u) * 4) * 0.9; g.beginPath(); g.moveTo(x, y - 17); g.quadraticCurveTo(x + 11, y + 2, x, y + 9); g.quadraticCurveTo(x - 11, y + 2, x, y - 17); g.fill(); } g.globalAlpha = 1; }
  for (const [fx, k] of [[-40, 1], [0, 1.15], [40, 1]]) NBX.flame(g, 810 + fx, TY - 62, 0.3 * k, t + fx);
  const ba = cl((t - B3) / 0.5); NBX.steam(g, 810, P.top[1] + 8, 1.0, t, { n: 2, a: 0.7 * (1 - ba), h: 130 });
  NBX.steam(g, 770, P.top[1] + 10, 1.6, t, { n: 3, a: ba, col: '#1d1a18', h: 190 }); NBX.steam(g, 860, P.top[1] + 20, 1.3, t + 0.7, { n: 2, a: ba * 0.9, col: '#1d1a18', h: 170 });
  NBX.tag(g, 'കണ്ണ് നിറഞ്ഞു', 590, 990, cl((t - B2 - 0.5) / 0.3) * (1 - cl((t - B3 - 0.1) / 0.3)), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '2 മണിക്കൂർ', 670, 770, cl((t - B1 + 0.1) / Math.max(0.8, (B2 - B1) * 0.8)), { size: 76, col: 'accent', font: 'Baloo, Noto' });
  NBX.stamp(g, 'കരിഞ്ഞു', 740, 950, t, B3 + 0.35, { size: 56, rot: -0.07 });
  NBX.ticks(g, 1, 6, t);
}); };
