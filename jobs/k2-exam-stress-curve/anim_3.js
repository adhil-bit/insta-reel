// TWIST · the hill-shaped curve: a dot climbs as tension rises, reaches the top (best performance), then slides down the far side.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 94, wipeIn: true, wipeDur: 0.13 });
const X0 = 200, X1 = 900, Y0 = 1330, HH = 480, f = u => Y0 - 30 - HH * Math.exp(-Math.pow((u - 0.5) / 0.24, 2)), T0 = D * 0.2, T1 = D * 0.8, PK = T0 + (T1 - T0) * 0.5;
S.cam([[0, 540, 1050, 1.0], [D, 540, 1040, 1.05]]); S.shake(PK + (T1 - T0) * 0.3, 10, 0.4);
const mid = S.layer(1);
mid.wash({ e: [550, 1130, 300, 220] }, NB.GOLD, 0.26, { t0: T0, dur: 1.5 });
mid.ink(-0.3, 0.8, b => { b.line(X0, Y0, X0, 760, { w: 8 }); b.poly([[X0 - 16, 786], [X0, 756], [X0 + 16, 786]], { w: 6 }); b.line(X0, Y0, X1 + 40, Y0, { w: 8 }); b.poly([[X1 + 14, Y0 - 16], [X1 + 44, Y0], [X1 + 14, Y0 + 16]], { w: 6 }); });
mid.live((g, t) => { const p = cl((t - T0) / (T1 - T0)); if (p > 0) { g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 12;
    for (const [a, b2, col] of [[0, Math.min(p, 0.5), '#3f6a3a'], [0.5, p, NB.style.accent]]) { if (b2 <= a) continue; g.strokeStyle = col; g.beginPath(); for (let u = a; u <= b2 + 0.001; u += 0.01) { const x = X0 + (X1 - X0) * u, y = f(u); u === a ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    const x = X0 + (X1 - X0) * p, y = f(p); g.fillStyle = p > 0.56 ? NB.style.accent : '#3f6a3a'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 26 + 3 * Math.sin(t * 8), 0, 6.283); g.fill(); g.stroke(); }
  NBX.ring(g, 550, f(0.5), 80, 60, cl((t - PK) / 0.35), { w: 8, col: '#3f6a3a' }); if (t < PK + 0.6) NBX.burst(g, 550, f(0.5), 150, cl((t - PK) / 0.45), { n: 12, col: '#3f6a3a' });
  NBX.tag(g, 'പ്രകടനം', 250, 720, cl((t - 0.5) / 0.3), { size: 44 }); NBX.tag(g, 'ടെൻഷൻ', 840, 1400, cl((t - 0.8) / 0.3), { size: 44 });
  NBX.tag(g, 'ഏറ്റവും നല്ലത്', 550, 700, cl((t - PK - 0.1) / 0.3), { size: 46 }); NBX.tag(g, 'താഴേക്ക്', 840, 1010, cl((t - PK - (T1 - T0) * 0.3) / 0.3), { size: 46, lineCol: 'accent' });
  NBX.tag(g, 'കൂട്ടുകാരി', 370, 1240, cl((t - T1) / 0.3), { to: [470, f(0.39)], size: 38 }); NBX.tag(g, 'മീര', 800, 1240, cl((t - T1 - 0.2) / 0.3), { to: [790, f(0.84)], size: 38, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '1908', 800, 760, cl((t - 0.3) / 1.0), { size: 84, col: 'accent' }); NBX.ticks(g, 3, 6, t); }); };
