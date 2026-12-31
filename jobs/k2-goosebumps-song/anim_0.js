// HOOK · Macro: a forearm crosses the paper, an old bus radio hangs above it. Notes drift down, and the fine hairs on the arm rise in a wave like grass in wind. Not cold, not fear: a red question.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.29, T2 = D * 0.637, T3 = D * 0.855, SKIN = '#e0b68c', SAGE = '#7d8f6a';
const topY = x => 1118 - 44 * Math.sin(PI * (x + 140) / 1300), botY = x => 1400 - 0.085 * x - 26 * Math.sin(PI * (x + 100) / 1300);
const S = NBX.scene({ seed: 511 });
S.cam([[0, 540, 1050, 1.0], [T1, 540, 1058, 1.02], [D, 536, 1062, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [330, 770, 260, 150] }, SAGE, 0.24, { t0: -1, dur: 0.6, blur: 28 }); far.wash({ e: [600, 1240, 560, 200] }, '#c9963f', 0.16, { t0: -1, dur: 0.6, blur: 30 });
// the radio: an old dashboard set on a bracket
mid.ink(-2.5, -1.5, b => { b.push(310, 770);
  b.line(-110, -84, -124, -150, { w: 6 }); b.line(110, -84, 124, -150, { w: 6 }); b.line(-150, -150, 150, -150, { w: 7 });
  b.box(-160, -84, 320, 168, { col: SAGE, L: 40 }); b.fill([[-160, 40], [160, 30], [160, 84], [-160, 84]], { col: '#62745a', a: .7, L: 20 }); b.rect(-160, -84, 320, 168, { w: 8 });
  b.box(-142, -66, 126, 132, { col: '#2c2622', L: 30 }); for (let i = 0; i < 7; i++) b.line(-130, -52 + i * 18, -28, -52 + i * 18, { w: 4, col: '#cdbf9f', prof: 'flat', amp: .4 }); b.rect(-142, -66, 126, 132, { w: 4 });
  b.box(2, -62, 140, 46, { col: '#f6efdf', L: 20 }); b.rect(2, -62, 140, 46, { w: 4 }); for (let i = 0; i < 10; i++) b.line(14 + i * 13, -56, 14 + i * 13, -56 + (i % 3 ? 10 : 18), { w: 2.2, prof: 'flat', amp: .2 });
  for (const x of [36, 108]) { b.disc(x, 34, 26, { col: '#c9963f', L: 10 }); b.circle(x, 34, 26, { w: 5 }); b.disc(x, 34, 8, { L: 5 }); b.line(x, 34, x + 14, 18, { w: 3, prof: 'flat' }); }
  b.curve([[160, 20], [196, 30], [190, 70], [222, 86], [214, 130]], { w: 4 }); b.pop(); }, { pen: false, pivot: [310, 620], sway: 0.012, hz: 0.7, t1: 0 });
// the forearm, wrist-watch at the right
mid.ink(-2.4, -1.4, b => { const T = [], Bm = []; for (let x = -100; x <= 1200; x += 50) { T.push([x, topY(x)]); Bm.push([x, botY(x)]); }
  b.fill([...T, ...Bm.slice().reverse()], { col: SKIN, a: .92, L: 200 }); b.fill([...Bm.map(p => [p[0], p[1] - 78 + 0.02 * p[0]]), ...Bm.slice().reverse()], { col: '#c79564', a: .55, L: 120 }); b.fill([...T.map(p => [p[0], p[1] + 6]), ...T.slice().reverse().map(p => [p[0], p[1] + 44])], { col: '#efd0aa', a: .6, L: 120 });
  b.curve(T, { w: 8 }); b.curve(Bm, { w: 8 }); b.curve([[700, botY(700) - 60], [760, botY(760) - 84], [840, botY(840) - 74]], { w: 3, col: 'gray', prof: 'flat' });
  const sx0 = 826, sx1 = 892; b.fill([[sx0, topY(sx0) - 8], [sx1, topY(sx1) - 8], [sx1, botY(sx1) + 8], [sx0, botY(sx0) + 8]], { col: '#3b3632', L: 40 }); b.poly([[sx0, topY(sx0) - 8], [sx0, botY(sx0) + 8]], { w: 5 }); b.poly([[sx1, topY(sx1) - 8], [sx1, botY(sx1) + 8]], { w: 5 });
  const cy = (topY(859) + botY(859)) / 2 - 30; b.disc(859, cy, 52, { col: '#c9963f', L: 14 }, 60); b.disc(859, cy, 40, { col: '#f6efdf', L: 10 }, 48); b.circle(859, cy, 52, { w: 6 }, 60); b.line(859, cy, 859, cy - 30, { w: 4 }); b.line(859, cy, 878, cy + 10, { w: 4 }); for (const y of [80, 110]) b.disc(859, cy + y, 4, { col: '#8d857c', L: 3 }); }, { pen: false });
const NH = 84, hx = i => 10 + (i * 97) % 800, hv = i => [0, 0, 0, 0.12, 0.27, 0.44][i % 6] + ((i * 29) % 10) * 0.006;
const rise = (t, x) => Math.max(NBX.eio(cl((t - T1 - x / 800 * 0.7) / 0.32)), 0.8 * Math.exp(-t * 2.6) * (0.6 + 0.4 * Math.sin(x / 70)));
mid.live((g, t) => { g.lineCap = 'round';
  for (let i = 0; i < NH; i++) { const x = hx(i), v = hv(i), y = topY(x) + v * (botY(x) - topY(x)), r = rise(t, x), Ln = (40 + (i * 37) % 26) * (v > 0 ? 0.72 : 1.15);
    const a = (-0.26 + 0.05 * Math.sin(t * 2 - x / 120 + i)) * (1 - r) + (-1.32 + 0.14 * Math.sin(t * 5 - x / 80) + ((i * 13) % 7 - 3) * 0.04) * r, bend = 0.5 * (1 - r) + 0.12;
    if (r > 0.25) { g.strokeStyle = 'rgba(120,70,40,0.55)'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, y + 1, 8 * r, 4.5 * r, 0, PI, 2 * PI); g.stroke(); }
    g.strokeStyle = v > 0 ? 'rgba(70,44,28,0.75)' : '#2b2420'; g.lineWidth = v > 0 ? 2.2 : 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a - bend) * Ln * 0.55, y + Math.sin(a - bend) * Ln * 0.55, x + Math.cos(a) * Ln, y + Math.sin(a) * Ln); g.stroke(); }
  const fx = 800 * cl((t - T1) / 0.7), fa = cl((t - T1) / 0.1) * (1 - cl((t - T1 - 0.75) / 0.3)); if (fa > 0) { g.strokeStyle = '#b5281f'; g.lineWidth = 6; g.globalAlpha = fa; g.beginPath(); for (let k = 0; k <= 6; k++) { const xx = fx - 60 + k * 20, yy = topY(xx) - 80 + (k % 2 ? -14 : 14); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.globalAlpha = 1; }
  NBX.musicNotes(g, 480, 850, t + 1.3, { a: 0.95 * (1 - cl((t - T2 + 0.3) / 0.4)), n: 5, s: 0.7, reach: 300, rise: -130, speed: 0.3 });
  NBX.soundWaves(g, 250, 770, t, { a: 0.5, r: 70, ang: 0, col: '#cdbf9f' });
});
mid.ink(T3 - 0.05, T3 + 0.45, b => NBX.qmark(b, 545, 925, 0.4), { ghost: 0, pivot: [545, 975], fn: t => ({ s: 1 + 0.05 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'രോമാഞ്ചം!', 740, 725, t, T1 + 0.75, { size: 60, rot: -0.06 });
  NBX.tag(g, 'തണുപ്പില്ല', 280, 975, cl((t - T2) / 0.3), { size: 46 });
  NBX.tag(g, 'പേടിയില്ല', 770, 950, cl((t - T2 - (T3 - T2) * 0.5) / 0.3), { size: 46 });
  NBX.ticks(g, 0, 6, t);
}); };
