// The overturned lorry, closer. A way out is sketched for one fruit and struck off. Three people heave, the lorry rolls back onto its wheels, and the pineapples hop back in one after another. Then the phone frame: the clip goes viral.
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
const S = NBX.scene({ seed: 323 });
const T2 = D * 0.22, T3 = D * 0.525, T4 = D * 0.814, GY = 1170, s = 0.84, LX = 610, R0 = T2 + 0.35, R1 = T2 + 1.35;
S.cam([[0, 600, 1030, 1.08], [T2, 540, 1020, 1.0], [T3, 560, 1010, 1.04], [T4, 540, 1005, 1.0], [D, 540, 1005, 1.02]]); S.shake(R1 - 0.05, 12, 0.4);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [600, 900, 330, 240] }, NB.GOLD, 0.22, { t0: 0, dur: 0.7 }); far.ridge(1080, 70, 'rgba(70,100,80,0.24)', { seed: 9 });
mid.wash({ r: [-300, GY + 4, 1700, 330] }, '#7c8794', 0.3, { t0: -1, dur: 0.5, blur: 16 });
mid.ink(-0.6, 0.2, b => { b.curve([[-200, GY + 4], [400, GY], [1300, GY + 4]], { w: 7 }); for (let x = -150; x < 1250; x += 190) b.line(x, GY + 130, x + 100, GY + 130, { w: 9, prof: 'flat', col: 'rgba(246,239,223,0.8)' }); }, { pen: false });
const up = t => NBX.eio(cl((t - R0) / (R1 - R0)));
mid.ink(-1.5, -0.2, b => { b.push(LX, GY, s); lorrySide(b); b.pop(); }, { pivot: [LX, GY - 150 * s], t1: 0, boil: false, fn: t => { const u = 1 - up(t); return { rot: (Math.PI - 0.1) * u, dy: 46 * s * u - 90 * Math.sin(Math.PI * u) * (u < 1 ? 1 : 0) }; } });
// three helpers
[[150, 190, 'up', ''], [250, 204, 'point', 'woman'], [340, 186, 'up', '']].forEach(([x, h, pose, kind], i) => mid.ink(T2 - 0.25 + i * 0.1, T2 + 0.3 + i * 0.1, b => NBX.person(b, x, GY + 2, h, { pose, kind }), { pivot: [x, GY], ghost: 0, pen: false, fn: t => ({ rot: 0.1 * Math.sin(Math.PI * up(t)) + 0.02 * Math.sin(t * 6 + i), dx: 14 * Math.sin(Math.PI * up(t)) }) }));
const N = 9, gp = i => [430 + ((i * 173) % 540), GY + 40 + ((i * 47) % 90)], slot = i => [LX + (-232 + (i % 5) * 64 + (i > 4 ? 32 : 0)) * s, GY - (254 + 26 + (i > 4 ? 50 : 0)) * s];
mid.live((g, t) => {
  // the easy way out, imagined and refused
  const a = cl((t - 0.3) / 0.3) * (1 - cl((t - T2 - 0.5) / 0.3)); if (a > 0) { const q = u => [880 + 190 * u, GY + 30 - 300 * u * (1 - u) - 90 * u]; g.save(); g.globalAlpha = a * 0.8; g.strokeStyle = 'rgba(80,74,96,0.9)'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([12, 12]); g.beginPath(); for (let k = 0; k <= 16; k++) { const p = q(k / 16 * cl((t - 0.4) / 0.6)); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); g.setLineDash([]);
    const p = q(NBX.eio(cl((t - 0.5) / 0.8))); g.globalAlpha = a * 0.7; NBX.now(g, b => pine(b, p[0], p[1], 0.6, 0.4 + t, { gray: true }), 2); g.restore(); }
  NBX.cross(g, 990, GY - 110, 50, cl((t - T2 + 0.05) / 0.35) * (1 - cl((t - T3) / 0.3)), { w: 12 });
  for (let i = 0; i < N; i++) { const [x0, y0] = gp(i), [x1, y1] = slot(i), t0 = T3 + 0.05 + i * ((T4 - T3 - 0.5) / N), u = cl((t - t0) / 0.5), e = NBX.eio(u);
    NBX.now(g, b => pine(b, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e - 230 * Math.sin(Math.PI * e), 0.6, (i % 5 - 2) * 0.5 * (1 - e) + (i % 3 - 1) * 0.12 * e + Math.sin(Math.PI * e) * 2), 3 + i);
    if (u > 0 && u < 1) NBX.burst(g, x0, y0, 50, u, { n: 6, w: 4, col: OC }); }
  // phone frame and hearts
  const v = cl((t - T4) / 0.4); if (v > 0) { g.save(); g.globalAlpha = v; g.strokeStyle = '#1b1b1b'; g.lineWidth = 9; g.lineCap = 'round'; const x0 = 80, x1 = 1000, y0 = 680, y1 = 1400, L = 70 * NBX.eout(v); for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * L, y); g.lineTo(x, y); g.lineTo(x, y + dy * L); g.stroke(); }
    g.fillStyle = '#b5281f'; g.globalAlpha = v * (0.55 + 0.45 * Math.sin(t * 8)); g.beginPath(); g.arc(140, 740, 16, 0, 6.283); g.fill(); g.restore();
    for (let i = 0; i < 6; i++) { const u = ((t - T4) * 0.55 + i / 6) % 1; NBX.heart(g, 900 + Math.sin(u * 6 + i * 2) * 36, 1300 - u * 460, 0.42 + 0.1 * (i % 3), t, { a: v * Math.min(1, u * 6, (1 - u) * 3) }); } }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'എടുത്ത് ഓടാൻ എളുപ്പം', 700, 760, cl((t - 0.5) / 0.3) * (1 - cl((t - T2 - 0.4) / 0.3)), { size: 46 });
  NBX.tag(g, 'നാട്ടുകാർ', 250, 870, cl((t - T2 - 0.3) / 0.3) * (1 - cl((t - T4 + 0.2) / 0.3)), { size: 50, lineCol: 'accent' });
  NBX.tag(g, 'ഓരോന്നായി തിരികെ', 600, 1350, cl((t - T3 - 0.4) / 0.3) * (1 - cl((t - T4 + 0.1) / 0.3)), { size: 46 });
  NBX.stamp(g, 'വൈറലായി!', 380, 800, t, T4 + 0.35, { size: 84, rot: -0.07 });
  NBX.ticks(g, 2, 6, t);
}); };
