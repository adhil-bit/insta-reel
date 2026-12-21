// "Seven Pagodas": one solid tower on the sand, six more as dashed ghosts stepping out into the water; the count runs 1 to 7.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 123, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 440, 1060, 1.06], [D, 580, 1060, 1.02]]);
const sky = S.layer(0.15), far = S.layer(0.4), mid = S.layer(1);
sky.wash({ e: [230, 740, 95, 95] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 });
mid.wash({ r: [-300, 1250, 660, 240] }, '#d8c6a4', 0.5, { t0: 0.2, dur: 1, blur: 18 });
mid.ink(-0.5, 1.0, b => { NBX.stepTower(b, 190, 1280, 0.78); b.curve([[-200, 1282], [200, 1278], [360, 1286]], { w: 5 }); });
const T0 = D * 0.3, DT = D * 0.07;
for (let i = 0; i < 6; i++) { const x = 380 + i * 110, y = 1284 + i * 10, ti = T0 + i * DT; mid.ink(-2, -1, b => NBX.stepTower(b, x, y, 0.52 - i * 0.02, { dash: true, tiers: 4 }), { pivot: [x, y], ghost: 0, pen: false, boil: false, fn: t => ({ a: cl((t - ti) / 0.25) * (0.6 + 0.3 * Math.sin(t * 2 + i)), dy: Math.sin(t * 1.3 + i) * 5 }) }); }
mid.live((g, t) => { NBX.seaEdge(g, 330, 1250, 1460, t, { slant: 0.1, col: 'rgba(61,107,140,0.38)' });
  for (let i = 0; i < 7; i++) { const x = i ? 380 + (i - 1) * 110 : 190, p = cl((t - (i ? T0 + (i - 1) * DT : T0 - 0.5)) / 0.2); if (p > 0) NBX.write(g, String(i + 1), x, 1400, p, { size: 44, col: i ? 'gray' : 'accent', font: 'Baloo, Inter', weight: 800 }); }
  NBX.tag(g, 'ഒന്ന് മാത്രം', 250, 870, cl((t - T0 + 0.6) / 0.3), { to: [190, 960], size: 44, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഏഴ് പഗോഡകൾ', 600, 720, cl((t - 0.5) / 0.3), { size: 60 });
  NBX.stamp(g, 'ബാക്കി എവിടെ?', 660, 930, t, T0 + 6 * DT + 0.4, { size: 70, rot: -0.06 });
  NBX.ticks(g, 2, 6, t);
}); };
