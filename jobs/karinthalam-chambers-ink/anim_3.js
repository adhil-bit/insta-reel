// TWIST · Inside the dark chamber: a torch beam comes down through the roof hole, sweeps to the gold everyone imagines (dashed, crossed out), then settles on clay pots under cobwebs.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.165, T2 = D * 0.379, T3 = D * 0.544, AX = 540, AY = 742, TERRA = '#b5633a';
const S = NBX.scene({ seed: 204, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [T2, 520, 1050, 1.02], [T2 + 1, 550, 1055, 1.04], [D, 560, 1055, 1.05]]);
const mid = S.layer(1);
const DOME = [[110, 1400], [120, 1230], [190, 1070], [320, 935], [470, 862], [502, 854], [502, 772], [578, 772], [578, 854], [610, 862], [760, 935], [890, 1070], [960, 1230], [970, 1400]];
const domePath = g => { g.beginPath(); DOME.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
const sw = (t, a, b2, t0, d) => a + (b2 - a) * NBX.eio(cl((t - t0) / d));
const th = t => t < T1 - 0.2 ? -0.2 + 0.1 * Math.sin(t * 3.4) : t < T2 - 0.25 ? sw(t, -0.2 + 0.1 * Math.sin((T1 - 0.2) * 3.4), -0.4, T1 - 0.2, 0.45) : sw(t, -0.4, 0.31, T2 - 0.25, 0.6) + 0.012 * Math.sin(t * 2.3);
const spread = t => 0.25 + 0.06 * NBX.eio(cl((t - T3) / 1.2));
mid.wash({ r: [-300, 782, 1700, 760] }, TERRA, 0.52, { t0: -1, dur: 0.5, blur: 18 });
mid.ink(-2, -0.4, b => {
  for (let i = 0; i < 26; i++) { const x = -100 + b.R() * 1280, y = 820 + b.R() * 620; b.arc(x, y, 7 + b.R() * 8, b.R() * 6, b.R() * 6 + 3.4, { w: 2.4, col: '#8a4526', prof: 'flat', amp: .6 }, 5 + b.R() * 4); }
  b.fill(DOME, { col: '#eadcbd', L: 80 }); b.fill([[110, 1400], [970, 1400], [960, 1362], [120, 1362]], { col: '#d8c39c', L: 20 });
  for (let i = 0; i < 26; i++) { const a = PI * (1.04 + i * 0.036), r = 380 + (i % 3) * 22; b.line(540 + Math.cos(a) * r * 1.06, 1400 + Math.sin(a) * r * 1.28, 540 + Math.cos(a) * (r + 26) * 1.06, 1400 + Math.sin(a) * (r + 26) * 1.28, { w: 2.6, col: 'gray', prof: 'flat', amp: .5 }); }
}, { pen: false });
// what people expect: a heap of gold, dashed (it was never there)
mid.ink(-1, -0.5, b => { b.push(290, 1392); b.fill([[-120, 0], [-84, -58], [-20, -92], [50, -80], [104, -40], [124, 0]], { col: NB.GOLD, a: .55, smooth: true });
  for (const [x, y] of [[-70, -22], [-22, -30], [30, -24], [78, -16], [-46, -56], [8, -66], [52, -52], [-14, -92]]) { b.arc(x, y, 26, 0, 6.3, { w: 3.5, prof: 'flat', dash: [9, 8] }, 11); } b.pop(); },
  { pen: false, boil: false, fn: t => ({ a: cl((t - T1 + 0.2) / 0.3) * (1 - cl((t - T2 + 0.2) / 0.3)) }) });
// the clay pots
const pot = (b, x, y, s, pr, o = {}) => { b.push(x, y, s); const L = pr.map(p => [-p[0], p[1]]), Rr = pr.slice().reverse(), top = pr[pr.length - 1];
  if (o.legs) for (const lx of [-0.55, 0, 0.55]) b.line(lx * pr[1][0], pr[1][1] + 6, lx * pr[1][0] * 1.3, 0, { w: 9, prof: 'tip' });
  b.fill([...L, ...Rr], { col: o.col ?? '#b5633a', smooth: !o.hard, L: 30 }); b.curve(L, { w: 5.5 }); b.curve(pr, { w: 5.5 }); b.line(-pr[0][0], pr[0][1], pr[0][0], pr[0][1], { w: 5 });
  b.disc(0, top[1], top[0], { col: o.lid ? '#9a5230' : '#3a2a22', L: 8 }, top[0] * .28); b.arc(0, top[1], top[0], 0, 6.3, { w: 4.5 }, top[0] * .28);
  if (o.lid) { b.fill([[-top[0] * .9, top[1] - 4], [-top[0] * .5, top[1] - 26], [top[0] * .5, top[1] - 26], [top[0] * .9, top[1] - 4]], { col: '#a65a34', smooth: true }); b.arc(0, top[1] - 6, top[0] * .9, PI, 2 * PI, { w: 4.5 }, 24); b.disc(0, top[1] - 36, 9, { L: 6 }); }
  const mi = Math.floor(pr.length / 2), m = pr[mi]; b.arc(0, m[1], m[0], PI * .08, PI * .92, { w: 2.6, prof: 'flat', col: '#6e3a22' }, m[0] * .2); b.curve([[-m[0] * .62, m[1] + 18], [-m[0] * .74, m[1] - 10], [-m[0] * .56, m[1] - 40]], { w: 5, col: '#e0a57c', prof: 'tip' }); b.pop(); };
mid.ink(-1.5, -0.3, b => {
  pot(b, 852, 1380, 1.0, [[30, 0], [70, -26], [78, -66], [58, -84]], { lid: true });
  pot(b, 716, 1392, 1.28, [[34, 0], [82, -30], [100, -90], [82, -150], [46, -176], [58, -198]]);
  pot(b, 596, 1394, 1.0, [[24, -22], [50, -42], [54, -80], [34, -100], [42, -114]], { legs: true });
  pot(b, 800, 1404, 0.8, [[26, 0], [56, -18], [62, -44]], { col: '#a85a36' });
}, { pen: false });
mid.live((g, t) => {
  const a = PI / 2 - th(t), sp = spread(t), cone = k => { g.moveTo(AX, AY); g.lineTo(AX + Math.cos(a - sp * k) * 1100, AY + Math.sin(a - sp * k) * 1100); g.lineTo(AX + Math.cos(a + sp * k) * 1100, AY + Math.sin(a + sp * k) * 1100); g.closePath(); };
  g.save(); domePath(g); g.clip();
  g.fillStyle = 'rgba(22,18,16,0.5)'; g.beginPath(); g.rect(0, 700, 1080, 800); cone(1); g.fill('evenodd');
  g.fillStyle = 'rgba(22,18,16,0.9)'; g.beginPath(); g.rect(0, 700, 1080, 800); cone(1.35); g.fill('evenodd');
  NBX.beam(g, AX, AY, a, sp * 2, 760, 0.5, '250,205,120');
  for (let i = 0; i < 12; i++) { const u = ((t * 0.12 + i / 12) % 1), d = 120 + 520 * u, off = Math.sin(i * 2.7 + t * 0.8) * sp * 0.8; g.fillStyle = `rgba(255,244,210,${0.8 * Math.sin(PI * u)})`; g.beginPath(); g.arc(AX + Math.cos(a + off) * d, AY + Math.sin(a + off) * d, 3.2, 0, 6.28); g.fill(); }
  // cobweb in the dark corner, chalk words on the dark wall
  const wp = cl((t - T3 - 0.1) / 0.9); if (wp > 0) { g.strokeStyle = 'rgba(236,229,214,0.6)'; g.lineWidth = 2.4; g.lineCap = 'round'; const ox = 905, oy = 1105; for (let i = 0; i < 6; i++) { const an = PI * (0.56 + i * 0.09), L = 250 * cl(wp * 1.6 - i * 0.08); if (L <= 0) continue; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + Math.cos(an) * L, oy + Math.sin(an) * L); g.stroke(); }
    for (let k = 1; k <= 4; k++) { const r = 54 * k, n = Math.floor(5 * cl(wp * 2 - k * 0.25)); for (let i = 0; i < n; i++) { const a0 = PI * (0.56 + i * 0.09), a1 = a0 + PI * 0.09, am = (a0 + a1) / 2; g.beginPath(); g.moveTo(ox + Math.cos(a0) * r, oy + Math.sin(a0) * r); g.quadraticCurveTo(ox + Math.cos(am) * r * 0.86, oy + Math.sin(am) * r * 0.86, ox + Math.cos(a1) * r, oy + Math.sin(a1) * r); g.stroke(); } } }
  g.restore();
  NBX.write(g, 'നൂറ്റാണ്ടുകളായി', 370, 1215, cl((t - T3 - 0.2) / 0.8), { size: 50, col: '#ece5d6' });
  NBX.underline(g, 190, 1242, 340, cl((t - T3 - 0.9) / 0.5), { w: 6 });
  const ga = 1 - cl((t - T2 + 0.2) / 0.3); if (ga > 0) { g.save(); g.globalAlpha = ga; NBX.cross(g, 290, 1340, 64, cl((t - T1 - 0.45) / 0.35), { w: 13 }); g.restore(); NBX.tag(g, 'സ്വർണമല്ല', 300, 1170, cl((t - T1 - 0.3) / 0.3) * ga, { size: 52 }); }
  NBX.tag(g, 'മൺപാത്രങ്ങൾ', 715, 1080, cl((t - T2 - 0.5) / 0.3), { to: [716, 1150], size: 50, lineCol: 'accent' });
});
mid.ink(-2, -0.4, b => { b.curve(DOME.slice(0, 6), { w: 9 }); b.line(502, 856, 502, 770, { w: 7 }); b.line(578, 770, 578, 856, { w: 7 }); b.curve(DOME.slice(8), { w: 9 }); b.line(96, 1403, 984, 1403, { w: 9 });
  NBX.ground(b, -200, 498, 772, { tufts: 5, stones: 0 }); NBX.ground(b, 582, 1300, 772, { tufts: 5, stones: 0 }); }, { pen: false });
mid.live((g, t) => { g.save(); g.translate(AX, AY - 8); g.rotate(-th(t)); g.fillStyle = '#34353a'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.lineJoin = 'round';        // the torch
  g.beginPath(); g.moveTo(-20, -112); g.lineTo(20, -112); g.lineTo(20, -40); g.lineTo(34, -22); g.lineTo(34, 0); g.lineTo(-34, 0); g.lineTo(-34, -22); g.lineTo(-20, -40); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#f6d98a'; g.fillRect(-30, -6, 60, 8); g.fillStyle = '#b5281f'; g.fillRect(-9, -84, 18, 26); g.restore(); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };
