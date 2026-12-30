// Chain reaction, three rows. A line of arrows turns to copy the first one. A row of pineapples: one is taken, the rest follow and the row empties. Below, one goes into the crate and the others hop in after it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const OC = '#d9a23a', G1 = '#6c8f4e', G2 = '#4f7442', SL = '#6f8296';
const pine = (b, x, y, s, rot, o = {}) => { b.push(x, y, s, rot);                       // pineapple, body centre at (x, y), crown up
  [[-0.95, 60], [0.95, 60], [-0.5, 86], [0.5, 86], [0, 100]].forEach(([a, l], i) => { const tx = Math.sin(a) * l, ty = -52 - Math.cos(a) * l, mx = tx * 0.5, my = -50 + (ty + 50) * 0.5, P = [[a * 14 - 11, -48], [mx - 14, my], [tx, ty], [mx + 14, my], [a * 14 + 11, -48]]; b.fill(P, { col: o.gray ? '#a9a79c' : i % 2 ? G1 : G2, L: 6 }); b.poly([P[0], P[1], P[2], P[3], P[4]], { w: 3, amp: .6 }); });
  b.disc(0, 0, 50, { col: o.gray ? '#cfc8b4' : OC, L: 20 }, 66); b.circle(0, 0, 50, { w: 5.5 }, 66);
  for (const k of [-1, 0, 1]) { const w = 50 * Math.sqrt(1 - Math.pow(k * 30 / 66, 2)) * 0.86; b.line(-w, k * 30 - 16, w, k * 30 + 16, { w: 2.4, prof: 'flat', col: 'rgba(110,64,18,0.55)', amp: .5 }); b.line(-w, k * 30 + 16, w, k * 30 - 16, { w: 2.4, prof: 'flat', col: 'rgba(110,64,18,0.55)', amp: .5 }); }
  b.pop(); };
const lorry = (b, o = {}) => {                                                            // goods lorry seen from behind, origin = ground centre
  b.box(-152, -96, 42, 96, { L: 14 }); b.box(110, -96, 42, 96, { L: 14 }); b.line(-110, -52, 110, -52, { w: 10, prof: 'flat' }); b.box(-34, -84, 68, 46, { col: '#3a3a3a', L: 10 });
  const B = [[-182, -400], [182, -400], [182, -108], [-182, -108]]; b.fill(B, { col: SL, L: 60 }); b.poly([...B, B[0]], { w: 7 });
  for (const y of [-330, -258, -186]) b.line(-178, y, 178, y, { w: 3, prof: 'flat', col: 'rgba(20,30,40,0.5)' }); for (const x of [-64, 64]) b.line(x, -398, x, -110, { w: 5, prof: 'flat', col: 'rgba(20,30,40,0.6)' });
  b.box(-58, -172, 116, 46, { col: '#fbf7ee', L: 8 }); b.rect(-58, -172, 116, 46, { w: 3.5 }); b.text('TN', 0, -136, { size: 36, font: 'Baloo, Inter', weight: '800', L: 10 });
  b.box(-174, -150, 26, 30, { col: 'accent', L: 4 }); b.box(148, -150, 26, 30, { col: 'accent', L: 4 }); b.line(-190, -106, 190, -106, { w: 8, prof: 'flat' }); };
const lorrySide = (b, o = {}) => {                                                        // goods lorry, side view, facing right, origin = ground between the wheels
  const C = [[-282, -254], [70, -254], [70, -72], [-282, -72]]; b.fill(C, { col: SL, L: 60 }); b.poly([...C, C[0]], { w: 7 });
  for (const y of [-208, -162, -116]) b.line(-278, y, 66, y, { w: 3, prof: 'flat', col: 'rgba(20,30,40,0.5)' }); for (const x of [-194, -106, -18]) b.line(x, -252, x, -74, { w: 5, prof: 'flat', col: 'rgba(20,30,40,0.6)' });
  const K = [[84, -72], [84, -236], [196, -236], [256, -152], [270, -72]]; b.fill(K, { col: '#f1e3c2', L: 40 }); b.poly([...K, K[0]], { w: 7 }); b.fill([[112, -212], [186, -212], [228, -152], [112, -152]], { col: '#c9d6dc', L: 14 }); b.poly([[112, -212], [186, -212], [228, -152], [112, -152], [112, -212]], { w: 4 });
  b.line(84, -120, 268, -120, { w: 6, prof: 'flat', col: 'accent' }); b.box(250, -112, 22, 20, { col: OC, L: 4 }); b.line(-290, -66, 282, -66, { w: 10, prof: 'flat' }); b.line(70, -254, 84, -236, { w: 4, prof: 'flat' });
  for (const x of [-160, 176]) { b.disc(x, -46, 48, { L: 16 }); b.disc(x, -46, 20, { col: '#cfc8b4', L: 6 }); b.circle(x, -46, 34, { w: 2.4, prof: 'flat', col: 'rgba(246,239,223,0.5)' }); } };
// NBX.scene drives its own parallax camera, so the global push-in is skipped (same switch as CINE.layer scenes).
const S = NBX.scene({ seed: 325 });
const T2 = D * 0.413, T3 = D * 0.698, YA = 1030, YB = 1330;
S.cam([[0, 540, 900, 1.12], [T2 - 0.4, 540, 1000, 1.0], [T3, 540, 1010, 1.02], [D, 540, 1020, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 720, 420, 90] }, NB.GOLD, 0.24, { t0: -1, dur: 0.6 }); far.wash({ e: [400, YA - 60, 400, 110] }, '#8a8598', 0.2, { t0: T2 - 0.6, dur: 0.8 }); far.wash({ e: [600, YB - 70, 430, 120] }, NB.GOLD, 0.3, { t0: T3 - 0.3, dur: 0.8 });
mid.ink(0.2, 1.0, b => { b.curve([[60, YA + 4], [540, YA], [1020, YA + 4]], { w: 6 }); b.curve([[60, YB + 4], [540, YB], [1020, YB + 4]], { w: 6 }); }, { pen: false });
// crate
mid.ink(0.5, 1.4, b => { const x = 880, w = 110, h = 120; b.fill([[x - w, YB - h], [x + w, YB - h], [x + w - 10, YB], [x - w + 10, YB]], { col: '#c9a56a', L: 40 }); b.poly([[x - w, YB - h], [x + w, YB - h], [x + w - 10, YB], [x - w + 10, YB], [x - w, YB - h]], { w: 6.5 }); for (const y of [YB - 80, YB - 40]) b.line(x - w + 4, y, x + w - 4, y, { w: 3, prof: 'flat', col: 'rgba(60,40,20,0.6)' }); for (const xx of [x - 50, x + 50]) b.line(xx, YB - h, xx, YB, { w: 3, prof: 'flat', col: 'rgba(60,40,20,0.6)' }); });
const N = 6;
mid.live((g, t) => {
  // row 0: arrows copy the first
  for (let i = 0; i < 7; i++) { const x = 150 + i * 130, a0 = [0, 2.2, -1.9, 3.0, 1.2, -2.6, 2.0][i], u = NBX.eio(cl((t - 0.55 - i * 0.3) / 0.45)), ang = -0.6 + (i ? a0 * (1 - NBX.back(u)) : 0), ap = cl((t - 0.1 - i * 0.05) / 0.25); if (ap <= 0) continue;
    g.save(); g.globalAlpha = ap; g.translate(x, 720); g.rotate(ang); g.strokeStyle = i === 0 || u >= 1 ? '#b5281f' : '#1b1b1b'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-42, 0); g.lineTo(40, 0); g.moveTo(14, -24); g.lineTo(42, 0); g.lineTo(14, 24); g.stroke(); g.restore(); }
  // row A: taken one after another
  for (let i = 0; i < N; i++) { const x0 = 880 - i * 140, ap = cl((t - 0.5 - i * 0.08) / 0.25), u = cl((t - T2 - 0.15 - i * 0.26) / 0.7), e = u * u; if (ap <= 0) continue;
    if (u > 0) { g.save(); g.globalAlpha = 0.5; g.strokeStyle = 'rgba(40,36,32,0.6)'; g.lineWidth = 3.5; g.setLineDash([8, 9]); g.beginPath(); g.ellipse(x0, YA - 62, 44, 58, 0, 0, 6.283); g.stroke(); g.restore(); }
    if (u < 1) { g.save(); g.globalAlpha = ap * (1 - e * 0.6); NBX.now(g, b => pine(b, x0 - 1250 * e, YA - 62 - 120 * Math.sin(Math.PI * Math.min(1, u * 1.5)) * 0.6, 0.86, -e * 4, { gray: u > 0.05 }), 3 + i); g.restore(); } }
  // row B: handed back one after another
  for (let i = 0; i < N; i++) { const x0 = 700 - i * 118, ap = cl((t - 0.8 - i * 0.08) / 0.25), u = cl((t - T3 - 0.1 - i * 0.26) / 0.6), e = NBX.eio(u), x1 = 880 + (-64 + (i % 3) * 64) * 1, y1 = YB - 150 - (i > 2 ? 62 : 0); if (ap <= 0) continue;
    g.save(); g.globalAlpha = ap; NBX.now(g, b => pine(b, x0 + (x1 - x0) * e, YB - 58 + (y1 - YB + 58) * e - 170 * Math.sin(Math.PI * e), 0.8 - 0.1 * e, Math.sin(Math.PI * e) * 1.5 + (i % 3 - 1) * 0.15 * e), 11 + i); g.restore();
    if (u > 0.85 && u < 1) NBX.burst(g, x1, y1, 60, (u - 0.85) / 0.15, { n: 7, w: 4, col: OC }); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'നമ്മളും ചെയ്യും', 540, 800, cl((t - 2.0) / 0.3) * (1 - cl((t - T2 + 0.3) / 0.3)), { size: 50 });
  NBX.tag(g, 'പലരും ഓടും', 760, 800, cl((t - T2 - 1.2) / 0.3), { size: 50 });
  NBX.stamp(g, 'പലരും സഹായിക്കും', 400, 1150, t, T3 + 1.3, { size: 50, rot: -0.04 });
  NBX.ticks(g, 4, 6, t);
}); };
