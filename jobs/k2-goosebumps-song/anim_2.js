// A sound picture: bars of a song climb, drop to a silent dotted gap, then one great red wave. Below it a slim forearm: a red tingle runs along it and the hairs stand up behind it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.275, T2 = D * 0.529, T3 = D * 0.706, CY = 950, XA = 110, XG = 480, XB = 610, XE = 900;
const topY = x => 1262 - 22 * Math.sin(PI * (x + 60) / 1200), botY = x => 1418 - 0.04 * x;
const S = NBX.scene({ seed: 513, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 490, 1040, 1.05], [T2, 535, 1040, 1.03], [T3, 535, 1055, 1.0], [D, 530, 1062, 1.02]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [330, CY, 260, 150] }, '#7d8f6a', 0.2, { t0: -1, dur: 0.6, blur: 30 }); far.wash({ e: [755, CY, 200, 230] }, '#b5281f', 0.13, { t0: T2, dur: 0.6, blur: 30 });
mid.ink(-2, -1, b => { const T = [], Bm = []; for (let x = -100; x <= 1200; x += 50) { T.push([x, topY(x)]); Bm.push([x, botY(x)]); }
  b.fill([...T, ...Bm.slice().reverse()], { col: '#e0b68c', a: .9, L: 200 }); b.fill([...Bm.map(p => [p[0], p[1] - 44]), ...Bm.slice().reverse()], { col: '#c79564', a: .55, L: 120 }); b.curve(T, { w: 7 }); b.curve(Bm, { w: 7 }); }, { pen: false });
mid.ink(-1.5, -0.8, b => { b.line(70, CY, 1010, CY, { w: 2.4, col: 'pale', prof: 'flat' }); for (let x = 90; x <= 990; x += 60) b.line(x, CY - 6, x, CY + 6, { w: 2, col: 'pale', prof: 'flat', amp: .2 }); }, { pen: false });
const headX = t => t < T1 ? XA + (XG - XA) * cl(t / T1) : t < T2 ? XG + (XB - XG) * (t - T1) / (T2 - T1) : XB + (XE - XB) * NBX.eout(cl((t - T2) / Math.min(0.9, (T3 - T2))));
const amp = x => x < XG ? 14 + 150 * Math.pow((x - XA) / (XG - XA), 1.5) : x < XB ? 0 : 60 + 170 * Math.pow(Math.sin(PI * (x - XB) / (XE - XB)), 0.7);
const NH = 96, hx = i => 40 + (i * 89) % 1000, tx = t => 870 - 840 * cl((t - T3 - 0.15) / 1.1);
mid.live((g, t) => { const xh = headX(t); g.lineCap = 'round';
  for (let i = 0; i * 14 + XA <= xh; i++) { const x = XA + i * 14; if (x >= XG && x < XB) { if (i % 2 === 0) { g.fillStyle = 'rgba(40,36,32,0.55)'; g.beginPath(); g.arc(x, CY, 3.5, 0, 6.283); g.fill(); } continue; }
    const big = x >= XB, h = amp(x) * (0.5 + 0.5 * Math.abs(Math.sin(i * 2.1 + 0.6))) * (0.86 + 0.14 * Math.sin(t * 9 + i * 1.3)) * cl((xh - x) / 30 + 0.3);
    g.strokeStyle = big ? '#b5281f' : '#2b2420'; g.lineWidth = big ? 9 : 7.5; g.beginPath(); g.moveTo(x, CY - h); g.lineTo(x, CY + h); g.stroke(); }
  if (t < T3 + 0.2) { g.strokeStyle = '#b5281f'; g.lineWidth = 3.5; g.globalAlpha = 1 - cl((t - T3) / 0.2); g.beginPath(); g.moveTo(xh + 8, CY - 220); g.lineTo(xh + 8, CY + 220); g.stroke(); g.beginPath(); g.fillStyle = '#b5281f'; g.arc(xh + 8, CY - 220, 9, 0, 6.283); g.fill(); g.globalAlpha = 1; }
  NBX.burst(g, 755, CY, 300, cl((t - T2 - 0.1) / 0.6), { n: 14, w: 6 });
  // the arm
  const sx = tx(t);
  for (let i = 0; i < NH; i++) { const x = hx(i), v = [0, 0, 0.14, 0.3, 0.5][i % 5], y = topY(x) + v * (botY(x) - topY(x)), r = NBX.eio(cl((t - T3 - 0.15 - (870 - x) / 840 * 1.1) / 0.25)), Ln = (26 + (i * 37) % 18) * (v > 0 ? 0.8 : 1.1);
    const a = (-0.26 + 0.05 * Math.sin(t * 2 - x / 120 + i)) * (1 - r) + (-1.34 + 0.14 * Math.sin(t * 5 - x / 80) + ((i * 13) % 7 - 3) * 0.04) * r;
    if (r > 0.25) { g.strokeStyle = 'rgba(120,70,40,0.55)'; g.lineWidth = 2.2; g.beginPath(); g.ellipse(x, y + 1, 6 * r, 3.5 * r, 0, PI, 2 * PI); g.stroke(); }
    g.strokeStyle = '#2b2420'; g.lineWidth = v > 0 ? 2.2 : 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a - 0.4 * (1 - r)) * Ln * 0.55, y + Math.sin(a - 0.4 * (1 - r)) * Ln * 0.55, x + Math.cos(a) * Ln, y + Math.sin(a) * Ln); g.stroke(); }
  const da = cl((t - T3) / 0.15) * (1 - cl((t - T3 - 1.3) / 0.3)); if (da > 0) { g.globalAlpha = da; g.strokeStyle = '#b5281f'; g.lineWidth = 5; g.setLineDash([4, 14]); g.beginPath(); g.moveTo(820, CY + 190); g.quadraticCurveTo(880, 1160, 870, topY(870) - 50); g.stroke(); g.setLineDash([]);
    NB.glow(g, sx, topY(sx) - 20, 90, 'rgba(230,80,50,0.9)', 0.7 * da); g.lineWidth = 6; g.beginPath(); for (let k = 0; k <= 6; k++) { const xx = sx + 60 - k * 20, yy = topY(xx) - 70 + (k % 2 ? -14 : 14); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.globalAlpha = 1; }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'നിശ്ശബ്ദം', 400, 690, cl((t - T1 - 0.15) / 0.3), { size: 50, to: [548, 934] });
  NBX.tag(g, 'ആ വരി', 770, 650, cl((t - T2 - 0.35) / 0.3), { size: 54, lineCol: 'accent' });
  NBX.ticks(g, 2, 6, t);
}); };
