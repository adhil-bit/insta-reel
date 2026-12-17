// Green for years, then pink within days: the month rolls in and the pink spreads across the water from one shore.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const GREEN = 'rgb(108,143,78)', PINK = 'rgb(222,104,134)', TX = D * 0.42;
const S = NBX.scene({ seed: 53, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1060, 1.02], [D, 550, 1080, 1.08]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [220, 740, 100, 100] }, NB.GOLD, 0.55, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 5, y: 700, speed: 36 }));
far.ridge(1000, 90, 'rgba(70,100,80,0.28)', { seed: 11 });
let C; mid.ink(-0.5, 1.2, b => { C = NBX.crater(b, 540, 1160, 1.2); });
mid.live((g, t) => { const [x, y, rx, ry] = C.lake, u = cl((t - TX) / (D * 0.3));
  NBX.pool(g, x, y, rx, ry, GREEN, 0.92 * cl(t / 0.8), t);
  if (u > 0) { g.save(); g.beginPath(); g.arc(x + rx * 0.8, y, rx * 2.2 * NBX.eio(u), 0, 6.283); g.clip(); NBX.pool(g, x, y, rx, ry, PINK, 0.96, t); g.restore(); }
  NBX.ripples(g, x - 60, y + 14, rx * 1.1, t, { col: 'rgba(255,255,255,0.7)' }); });
mid.ink(1.0, 1.7, b => { NBX.person(b, 250, 1385, 150, { pose: 'point', kind: 'pants' }); NBX.person(b, 160, 1395, 135, { kind: 'woman' }); NBX.person(b, 340, 1392, 96, { pose: 'up', kind: 'pants' }); }, { pivot: [250, 1390], breathe: 0.012, hz: 0.6, pen: false });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, 'JUNE 2020', 640, 740, cl((t - D * 0.2) / (D * 0.22)), { size: 92, col: 'accent', font: 'Baloo, Inter' });
  NBX.tag(g, 'പച്ച', 300, 900, cl((t - 0.6) / 0.3) * (1 - cl((t - TX) / 0.3)), { size: 50 });
  NBX.tag(g, 'ദിവസങ്ങൾക്കുള്ളിൽ', 690, 830, cl((t - TX - 0.2) / 0.3), { size: 44 });
  NBX.stamp(g, 'പിങ്ക്', 800, 1400, t, TX + D * 0.3, { size: 92, col: '#d1456b' });
  NBX.ticks(g, 2, 6, t);
}); };
