// TWIST · a race on two lanes: the green "true" message jogs, the red "false" one sprints ahead; the bars behind them show the gap and 70% rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 204, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 500, 1050, 1.04], [D, 560, 1050, 1.04]]);
const back = S.layer(0.6), mid = S.layer(1), X0 = 190, T0 = 0.8, T1 = D * 0.62;
NBX.backdrop(back, '#cfe6f2', '#e9dcbc', 900, { top: 620, bottom: 1470, t0: 0 });
mid.ink(-0.3, 0.9, b => { for (const y of [960, 1140, 1320]) b.line(150, y, 950, y, { w: 5 }); b.line(X0, 960, X0, 1320, { w: 7 }); for (let i = 0; i < 8; i++) b.box(900, 960 + i * 45, 22, 22, { col: i % 2 ? null : '#fbf7ee', L: 3 }); for (let i = 0; i < 8; i++) b.box(922, 960 + i * 45 + 22, 22, 22, { col: i % 2 ? null : '#fbf7ee', L: 3 }); });
mid.live((g, t) => { const p = NBX.eio(cl((t - T0) / (T1 - T0))), xt = X0 + 390 * p, xf = X0 + 390 * 1.7 * p;
  g.fillStyle = 'rgba(90,143,90,0.75)'; g.fillRect(X0, 1010, xt - X0, 80); g.fillStyle = 'rgba(194,65,45,0.8)'; g.fillRect(X0, 1190, xf - X0, 80); g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.strokeRect(X0, 1010, xt - X0, 80); g.strokeRect(X0, 1190, xf - X0, 80);
  NBX.envelope(g, xt + 30, 1050 + Math.sin(t * 9) * 5, 1.5, { col: '#5a8f5a' }); NBX.envelope(g, xf + 30, 1230 + Math.sin(t * 16) * 7, 1.5, { col: '#c2412d' });
  for (let i = 0; i < 3; i++) { g.strokeStyle = 'rgba(194,65,45,0.6)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(xf - 30 - i * 26, 1210 + i * 18); g.lineTo(xf - 70 - i * 26, 1210 + i * 18); if (p > 0 && p < 1) g.stroke(); }
  NBX.tag(g, 'സത്യം', 250, 990, cl((t - 0.4) / 0.3), { size: 40 }); NBX.tag(g, 'വ്യാജം', 250, 1170, cl((t - 0.6) / 0.3), { size: 40, lineCol: 'accent' });
  if (p >= 1) { g.strokeStyle = NB.style.accent; g.lineWidth = 5; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(xt, 1100); g.lineTo(xt, 1280); g.stroke(); g.setLineDash([]); } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '70%', 700, 800, cl((t - T1 + 0.4) / 1.0), { size: 150, col: 'accent' }); NBX.tag(g, 'കൂടുതൽ ഷെയർ', 700, 880, cl((t - T1 - 0.4) / 0.3), { size: 44 });
  NBX.roll(g, '2018', 260, 760, cl((t - 0.3) / 1.0), { size: 80 }); NBX.ticks(g, 3, 6, t);
}); };
