// HOOK · macro on the road: big pineapples lie all over the asphalt at frame 1, more roll in; behind them a goods lorry on its side. Three onlookers arrive, one fruit is ringed with a way out, then the question.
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
const S = NBX.scene({ seed: 321 });
const T2 = D * 0.248, T3 = D * 0.467, T4 = D * 0.657;
S.cam([[0, 540, 958, 1.0], [1.2, 546, 962, 1.03, 'out'], [D, 552, 966, 1.05]]);
const far = S.layer(0.45), mid = S.layer(0.8), near = S.layer(1);
far.wash({ e: [300, 760, 100, 100] }, NB.GOLD, 0.4, { t0: -1, dur: 0.6 }); far.ridge(880, 70, 'rgba(70,100,80,0.26)', { seed: 4 });
far.ink(-1.3, -0.3, b => { NBX.palm(b, 990, 932, 0.55, { lean: 40 }); NBX.palm(b, 70, 932, 0.45, { lean: 40, flip: true }); }, { pivot: [540, 932], sway: 0.004, pen: false });
mid.wash({ r: [-300, 934, 1700, 620] }, '#7c8794', 0.3, { t0: -1, dur: 0.5, blur: 16 });
mid.ink(-1.6, -0.5, b => { b.curve([[-200, 934], [400, 930], [1300, 934]], { w: 7 }); for (let x = -150; x < 1250; x += 190) b.line(x, 1126, x + 100, 1126, { w: 9, prof: 'flat', col: 'rgba(246,239,223,0.8)' }); b.hatch(0, 960, 1080, 330, 16, { dx: 26, dy: 0, col: 'rgba(40,36,32,0.25)' }); }, { pen: false });
mid.ink(-2.4, -0.3, b => { b.push(770, 748, 0.74, Math.PI - 0.1); lorrySide(b); b.pop(); });
mid.ink(T2 - 0.1, T2 + 0.7, b => { NBX.person(b, 150, 934, 160, { pose: 'stand' }); NBX.person(b, 250, 936, 172, { pose: 'think', kind: 'woman' }); NBX.person(b, 360, 934, 156, { pose: 'point' }); }, { ghost: 0, pen: false, breathe: 0.006 });
const PS = [[130, 1060, 0.9, 1.3], [780, 1050, 0.85, 0.5], [940, 1140, 1.0, 2.5], [650, 1160, 0.95, -1.2], [200, 1170, 0.85, -2.4], [560, 1010, 0.7, -0.7], [500, 900, 0.6, -1.2], [470, 946, 0.62, 0.4]];
PS.forEach(([x, y, s, r], i) => near.ink(-2.2 + i * 0.3, -1.6 + i * 0.3, b => pine(b, x, y, s, r), { pivot: [x, y], fn: t => ({ rot: 0.05 * Math.sin(t * 2 + i * 2) * Math.exp(-t) }), pen: false }));
near.ink(-0.9, 0.2, b => pine(b, 400, 1100, 1.2, -1.9));                       // the one everybody is looking at
near.live((g, t) => {
  for (let i = 0; i < 3; i++) { const u = NBX.eout(cl((t - 0.1 - i * 0.5) / 1.6)), x = 560 - [230, 0, 430][i] * u + [0, 260, 0][i] * u, y = 930 + [60, 230, 250][i] * u; if (u <= 0) continue; NBX.now(g, b => pine(b, x, y, 0.65 + 0.25 * u, -1.57 - u * [7, 5, 9][i]), 3 + i); }
  NBX.ring(g, 420, 1090, 136, 108, cl((t - T3) / 0.5), { w: 8 });
  NBX.pulse(g, 420, 1090, 190, t, { n: 2, speed: 0.6, w: 5, a: cl((t - T3 - 0.5) / 0.3) * 0.7, squash: 0.8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'റോഡ് നിറയെ!', 290, 1392, t, 0.45, { size: 58, rot: -0.05 });
  NBX.tag(g, 'എന്ത് ചെയ്തു?', 770, 1352, cl((t - T4) / 0.3), { size: 58, lineCol: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };
