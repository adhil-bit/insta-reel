// TWIST · seen from above: two squares of pavement side by side. The left one is already littered and handbills keep landing on it; on the clean one, beside its bin, a single sheet comes down.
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
const S = NBX.scene({ seed: 324, wipeIn: true, wipeDur: 0.13 });
const T2 = D * 0.137, T3 = D * 0.315, T4 = D * 0.669;
S.cam([[0, 540, 1010, 1.05], [T3, 530, 1020, 1.02], [T4, 550, 1020, 1.02], [D, 540, 1015, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
const LXc = 290, RXc = 790, CY = 1040, HS = 215;
far.wash({ e: [LXc, CY, 250, 250] }, '#7c8794', 0.3, { t0: -1, dur: 0.6 }); far.wash({ e: [RXc, CY, 250, 250] }, NB.GOLD, 0.26, { t0: -1, dur: 0.6 });
const slab = (b, cx, r, col) => { b.push(cx, CY, 1, r); b.fill([[-HS, -HS], [HS, -HS], [HS, HS], [-HS, HS]], { col, L: 80 }); b.rect(-HS, -HS, 2 * HS, 2 * HS, { w: 7 }); for (const k of [-0.5, 0, 0.5]) { b.line(-HS + 4, k * 2 * HS * 0.66, HS - 4, k * 2 * HS * 0.66, { w: 2.6, prof: 'flat', col: 'gray' }); b.line(k * 2 * HS * 0.66, -HS + 4, k * 2 * HS * 0.66, HS - 4, { w: 2.6, prof: 'flat', col: 'gray' }); } b.pop(); };
mid.ink(-1.2, 0.3, b => slab(b, LXc, -0.025, '#d9d4c6'));
mid.ink(-0.9, 0.6, b => { slab(b, RXc, 0.02, '#f1e9d3'); b.disc(RXc + 140, CY - 140, 46, { col: SL, L: 20 }); b.circle(RXc + 140, CY - 140, 46, { w: 6 }); b.circle(RXc + 140, CY - 140, 30, { w: 3, prof: 'flat' }); b.line(RXc + 118, CY - 162, RXc + 162, CY - 118, { w: 3, prof: 'flat' }); });
// litter already lying on the left square
mid.ink(-0.5, 0.9, b => { const R = b.R;
  for (const [x, y, r] of [[-130, -120, 24], [60, -150, 20], [140, 30, 26], [-60, 60, 22], [-150, 140, 20], [90, 150, 24]]) { const p = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, k = r * (0.75 + 0.5 * R()); p.push([LXc + x + Math.cos(a) * k, CY + y + Math.sin(a) * k]); } b.fill(p, { col: '#fbf7ee', L: 10 }); b.poly([...p, p[0]], { w: 3.5 }); b.line(LXc + x - r * 0.4, CY + y, LXc + x + r * 0.3, CY + y - r * 0.3, { w: 2.2, prof: 'flat', col: 'gray' }); }
  for (const [x, y, r] of [[-20, -80, 0.6], [150, -90, -0.9], [-120, 10, 2.1]]) { b.push(LXc + x, CY + y, 1, r); b.box(-26, -13, 52, 26, { col: '#c8604a', L: 8 }); b.rect(-26, -13, 52, 26, { w: 3.5 }); b.line(-26, -13, -38, 0, { w: 3 }); b.line(-26, 13, -38, 0, { w: 3 }); b.pop(); }
  for (const [x, y] of [[20, 110], [-170, -40]]) { b.disc(LXc + x, CY + y, 17, { col: '#8d9198', L: 6 }); b.circle(LXc + x, CY + y, 17, { w: 3.5 }); b.circle(LXc + x, CY + y, 7, { w: 2.4, prof: 'flat' }); } });
const bill = (g, x, y, s, r, a) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(r); g.scale(s, s); g.fillStyle = 'rgba(40,36,32,0.18)'; g.fillRect(-30 + 8 * s, -40 + 10 * s, 64, 84); g.fillStyle = '#fbf7ee'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 3.5; g.fillRect(-32, -42, 64, 84); g.strokeRect(-32, -42, 64, 84); g.fillStyle = '#b5281f'; g.fillRect(-22, -32, 44, 14); g.strokeStyle = 'rgba(40,36,32,0.5)'; g.lineWidth = 3; for (const yy of [-6, 8, 22]) { g.beginPath(); g.moveTo(-22, yy); g.lineTo(yy === 22 ? 6 : 22, yy); g.stroke(); } g.restore(); };
const LB = [[-90, -40], [70, -70], [10, 40], [-150, 80], [130, 110], [-40, 150], [150, -160], [-170, -150], [60, 0], [-20, -150]];
mid.live((g, t) => {
  LB.forEach(([x, y], i) => { const u = cl((t - T3 - 0.1 - i * 0.19) / 0.55), e = NBX.eout(u); bill(g, LXc + x + 60 * (1 - e) * Math.sin(i * 2.3), CY + y - 150 * (1 - e), 2.1 - 1.1 * e, i * 1.3 + (1 - e) * 2.5, cl(u * 4)); });
  { const u = cl((t - T4 - 0.3) / 0.7), e = NBX.eout(u); bill(g, RXc - 60 + 60 * (1 - e), CY + 60 - 150 * (1 - e), 2.1 - 1.1 * e, 0.4 + (1 - e) * 2.5, cl(u * 4)); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1990', 540, 720, cl((t - T2) / 0.8), { size: 110, font: 'Baloo, Inter' });
  NBX.tag(g, 'പഠനം', 760, 690, cl((t - T2 - 0.5) / 0.3), { size: 46 });
  NBX.tag(g, 'ചവറുള്ള സ്ഥലത്ത്', 270, 1310, cl((t - T3) / 0.3), { size: 44 });
  NBX.stamp(g, 'കൂടുതൽ', 270, 1424, t, T3 + 1.5, { size: 60, rot: -0.05 });
  NBX.tag(g, 'വൃത്തിയുള്ള സ്ഥലത്ത്', 770, 1310, cl((t - T4) / 0.3), { size: 44 });
  NBX.tag(g, 'കുറച്ച് മാത്രം', 770, 1390, cl((t - T4 - 0.9) / 0.3), { size: 46, lineCol: 'accent' });
  NBX.ticks(g, 3, 6, t);
}); };
