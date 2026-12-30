// Closing choice: one big pineapple on the road. A grey dashed way leads off to the left, a red arrow leads to the lorry on the right. Handwritten question, chat bubbles.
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
const S = NBX.scene({ seed: 326 });
const T2 = D * 0.615, GY = 1260;
S.cam([[0, 540, 1060, 1.1], [D, 540, 1030, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [540, 1080, 230, 200] }, NB.GOLD, 0.3, { t0: -1, dur: 0.6 }); far.ridge(1170, 60, 'rgba(70,100,80,0.22)', { seed: 3 });
mid.wash({ r: [-300, GY + 4, 1700, 300] }, '#7c8794', 0.3, { t0: -1, dur: 0.5, blur: 16 });
mid.ink(-0.6, 0.2, b => { b.curve([[-200, GY + 4], [400, GY], [1300, GY + 4]], { w: 7 }); for (let x = -150; x < 1250; x += 190) b.line(x, GY + 110, x + 100, GY + 110, { w: 9, prof: 'flat', col: 'rgba(246,239,223,0.8)' }); }, { pen: false });
mid.ink(-1.2, 0.2, b => pine(b, 540, GY - 100, 1.5, 0.06), { pivot: [540, GY], fn: t => ({ rot: 0.05 * Math.sin(t * 3.2) }) });
mid.ink(0.3, 1.1, b => { b.push(900, GY, 0.42); lorrySide(b); b.pop(); }, { pen: false });
mid.live((g, t) => {
  const a = cl((t - 0.5) / 0.5); if (a > 0) { g.save(); g.strokeStyle = 'rgba(80,74,96,0.8)'; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([14, 14]); g.beginPath(); g.moveTo(430, GY - 150); g.quadraticCurveTo(300, GY - 260, 430 - 330 * a, GY - 170 + 40 * a); g.stroke(); g.restore(); if (a >= 1) { g.save(); g.strokeStyle = 'rgba(80,74,96,0.8)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(134, GY - 162); g.lineTo(100, GY - 130); g.lineTo(140, GY - 112); g.stroke(); g.restore(); } }
  NBX.arrow(g, [[650, GY - 150], [770, GY - 270], [880, GY - 130]], cl((t - 0.8) / 0.5), { w: 9, head: 34 });
  NBX.bubbles(g, [{ x: 120, y: 880, w: 230, h: 86, t0: T2, side: 'l', typing: true }, { x: 660, y: 850, w: 250, h: 88, t0: T2 + 0.3, side: 'r', text: 'സത്യം പറയൂ', size: 40 }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ആദ്യം എന്ത്?', 540, 730, cl((t - 0.2) / 0.7), { size: 104, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 764, w, cl((t - 0.9) / 0.5));
  NBX.tag(g, 'കമന്റിൽ!', 540, 1400, cl((t - T2) / 0.3), { size: 52, lineCol: 'accent' });
  NBX.ticks(g, 5, 6, t);
}); };
