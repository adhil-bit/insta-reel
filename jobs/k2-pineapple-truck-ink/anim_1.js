// Wide side view: the loaded lorry comes down the road, lurches and rolls onto its roof; the pineapples fly out in arcs and end up all over the road.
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
const S = NBX.scene({ seed: 322 });
const T2 = D * 0.517, T3 = D * 0.805, GY = 1180, s = 0.82, TA = 1.25, TB = 2.05;
S.cam([[0, 440, 1030, 1.08], [TA, 500, 1030, 1.03], [TB + 0.4, 540, 1030, 1.0], [D, 540, 1034, 1.025]]); S.shake(TB - 0.05, 16, 0.5);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [820, 760, 100, 100] }, NB.GOLD, 0.4, { t0: 0, dur: 0.7 }); far.ridge(1090, 70, 'rgba(70,100,80,0.26)', { seed: 6 });
far.ink(0.1, 0.9, b => { NBX.palm(b, 960, 1150, 0.6, { lean: 40 }); NBX.palm(b, 860, 1150, 0.42, { lean: 30, flip: true }); NBX.house(b, 640, 1150, 0.3); }, { pivot: [900, 1150], sway: 0.004, pen: false });
mid.wash({ r: [-300, GY + 4, 1700, 330] }, '#7c8794', 0.3, { t0: -1, dur: 0.5, blur: 16 });
mid.ink(-0.6, 0.3, b => { b.curve([[-200, GY + 4], [400, GY], [1300, GY + 4]], { w: 7 }); for (let x = -150; x < 1250; x += 190) b.line(x, GY + 120, x + 100, GY + 120, { w: 9, prof: 'flat', col: 'rgba(246,239,223,0.8)' }); }, { pen: false });
const tx = t => -160 + 460 * NBX.eout(cl(t / TA)), ro = t => NBX.eio(cl((t - TA) / (TB - TA)));
const LM = { pivot: [0, GY - 150 * s], t1: 0, boil: false, fn: t => { const u = ro(t), w = t < TA ? 0.025 * Math.sin(t * 16) : 0; return { dx: tx(t) + 60 * u, dy: -110 * Math.sin(Math.PI * u) + 46 * s * u - (t < TA ? Math.abs(Math.sin(t * 13)) * 4 : 0), rot: w + (Math.PI - 0.1) * u }; } };
mid.ink(-9, -8, b => { b.push(0, GY, s); lorrySide(b); b.pop(); }, LM);
const N = 13, land = i => [130 + ((i * 337) % 800), GY + 44 + ((i * 53) % 110)];
mid.live((g, t) => { const u0 = ro(t), X = tx(t);
  for (let i = 0; i < N; i++) { const t0 = TA + 0.12 + i * 0.05, u = cl((t - t0) / 0.85), hx = X + (-250 + (i % 6) * 54 + (i > 5 ? 26 : 0)) * s, hy = GY - (254 + 30 + (i > 5 ? 46 : 0) + (i > 10 ? 40 : 0)) * s - (t < TA ? Math.abs(Math.sin(t * 13 + i)) * 5 : 0), [lx, ly] = land(i);
    let x = hx, y = hy, r = (i % 5 - 2) * 0.12, k = 0.62;
    if (u > 0) { const e = u < 1 ? u : 1, roll = NBX.eout(cl((t - t0 - 0.85) / 1.2)); x = hx + (lx - hx) * e + 40 * roll; y = hy + (ly - hy) * e * e - 260 * Math.sin(Math.PI * e) * (1 - e * 0.3); r += e * (5 + i % 3) + roll * 1.5 + (roll >= 1 ? 0 : 0); k = 0.62 + 0.14 * e; }
    NBX.now(g, b => pine(b, x, y, k, r), 3 + i); }
  const d = cl((t - TB + 0.05) / 0.7); if (d > 0 && d < 1) for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(90,80,70,' + 0.3 * (1 - d) + ')'; g.beginPath(); g.ellipse(tx(t) + 60 + (i - 3) * 80 * (0.4 + d), GY - 10 - 50 * d * (i % 2 + 0.5), 30 + 50 * d, 20 + 30 * d, 0, 0, 6.283); g.fill(); }
  NBX.tag(g, 'തമിഴ്നാട്ടിൽ നിന്നുള്ള വണ്ടി', 420, 790, cl((t - T2) / 0.3), { size: 44, to: [330, 960], free: true });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'തിരുവനന്തപുരത്ത്', 330, 640, cl((t - 0.3) / 0.3), { size: 48 });
  NBX.stamp(g, 'ചക്ക മുഴുവൻ റോഡിൽ!', 560, 1394, t, T3 + 0.25, { size: 58, rot: -0.04 });
  NBX.ticks(g, 1, 6, t);
}); };
