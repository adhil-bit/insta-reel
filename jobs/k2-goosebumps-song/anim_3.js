// TRUTH · a plain head outline (no face) with the brain inside; a lens passes over it; then the same deep spot glows warm for a plate of favourite food and for a song.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.12, T2 = D * 0.486, TN = T2 + (D - T2) * 0.32, TS = T2 + (D - T2) * 0.6;
const S = NBX.scene({ seed: 514, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 600, 1010, 1.08], [T2, 560, 1030, 1.02], [D, 540, 1040, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [660, 1000, 330, 380] }, '#7d8f6a', 0.2, { t0: -1, dur: 0.6, blur: 30 });
const HP = [[505, 1430], [508, 1300], [522, 1238], [474, 1230], [444, 1202], [438, 1162], [430, 1132], [434, 1102], [408, 1072], [422, 1040], [434, 1000], [438, 950], [454, 880], [502, 810], [582, 762], [682, 752], [782, 790], [852, 870], [880, 970], [864, 1070], [822, 1150], [792, 1222], [794, 1300], [826, 1430]];
mid.ink(-2.4, -1.4, b => { b.fill(HP, { col: '#efe4cd', a: .95, L: 200 }); b.fill([[682, 752], [782, 790], [852, 870], [880, 970], [864, 1070], [822, 1150], [792, 1222], [794, 1300], [826, 1430], [720, 1430], [716, 1240], [780, 1100], [800, 960], [760, 840]], { col: '#d6c7a8', a: .7, smooth: true, L: 100 });
  b.curve(HP, { w: 8 }); b.curve([[522, 1238], [560, 1262], [620, 1270]], { w: 3, col: 'gray', prof: 'flat' }); b.hatch(726, 1250, 50, 150, 6, { dx: 10, dy: 12, col: 'gray' }); }, { pen: false });
let A; mid.ink(0.15, Math.max(1.0, T1 + 0.5), b => { A = NBX.brain(b, 668, 960, 0.84); }, { ghost: 0.25 });
const SPOT = [663, 945];
mid.ink(T2 - 0.1, T2 + 0.8, b => { b.push(300, 1330, 0.85);                                             // a plate of favourite food
  b.fill([[-150, 0], [-110, 30], [0, 42], [110, 30], [150, 0], [110, -22], [0, -30], [-110, -22]], { col: '#f6efdf', smooth: true, L: 40 }); b.loop([[-150, 0], [-110, 30], [0, 42], [110, 30], [150, 0], [110, -22], [0, -30], [-110, -22]], { w: 6 }); b.arc(0, 4, 104, 0.2, PI - 0.2, { w: 2.6, prof: 'flat', col: 'gray' }, 24);
  const m = [[-84, 0], [-70, -50], [-20, -84], [34, -76], [70, -40], [80, 0]]; b.fill(m, { col: '#fbf7ee', smooth: false, L: 20 }); b.curve(m, { w: 5 }); for (let i = 0; i < 12; i++) { const x = -56 + b.R() * 110, y = -60 + b.R() * 50; b.arc(x, y, 6, 3.4, 6, { w: 2, prof: 'flat', col: 'gray', amp: .2 }, 4); }
  b.disc(72, -4, 34, { col: '#c9963f', L: 10 }, 16); b.arc(72, -4, 34, 0, 6.3, { w: 4 }, 16); b.disc(-86, 4, 26, { col: '#a0492c', L: 8 }, 12); b.arc(-86, 4, 26, 0, 6.3, { w: 4 }, 12); b.curve([[10, -80], [16, -104], [40, -112]], { w: 4, col: '#5c7a45' }); b.pop(); }, { ghost: 0 });
const dots = (g, pts, p, col) => { if (p <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.setLineDash([2, 16]); g.beginPath(); const n = Math.round(30 * cl(p)); for (let i = 0; i <= n; i++) { const u = i / 30, x = (1 - u) * (1 - u) * pts[0][0] + 2 * u * (1 - u) * pts[1][0] + u * u * pts[2][0], y = (1 - u) * (1 - u) * pts[0][1] + 2 * u * (1 - u) * pts[1][1] + u * u * pts[2][1]; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); };
mid.live((g, t) => {
  const ga = Math.max(cl((t - T2 - 0.9) / 0.6), 0) , pu = 0.85 + 0.15 * Math.sin(t * 5);
  if (ga > 0) { g.save(); g.globalCompositeOperation = 'multiply'; NB.glow(g, SPOT[0], SPOT[1], 150 * pu, 'rgba(240,140,40,0.95)', 0.9 * ga); g.restore(); NB.glow(g, SPOT[0], SPOT[1], 60 * pu, 'rgba(255,214,120,1)', ga); g.fillStyle = '#d9641f'; g.globalAlpha = ga; g.beginPath(); g.ellipse(SPOT[0], SPOT[1], 26, 19, -0.3, 0, 6.283); g.fill(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.stroke(); g.globalAlpha = 1; NBX.pulse(g, SPOT[0], SPOT[1], 120, t, { a: 0.6 * ga, n: 2 }); }
  NBX.steam(g, 300, 1250, 0.9, t, { a: cl((t - T2 - 0.7) / 0.4), n: 3 });
  dots(g, [[350, 1270], [470, 1020], [SPOT[0] - 34, SPOT[1] + 8]], (t - T2 - 0.5) / 0.6, '#b5281f');
  const na = cl((t - TN) / 0.3); if (na > 0) { NBX.note(g, 250 + 6 * Math.sin(t * 2), 880 + 8 * Math.sin(t * 2.6), 1.5 * NBX.back(na), { two: true, col: 'accent', rot: -0.1 }); NBX.note(g, 330, 800 + 6 * Math.cos(t * 2.2), 0.9 * NBX.back(na), { rot: 0.15 }); dots(g, [[330, 870], [470, 860], [SPOT[0] - 34, SPOT[1] - 10]], (t - TN - 0.2) / 0.6, '#b5281f'); NBX.burst(g, SPOT[0], SPOT[1], 150, cl((t - TN - 0.8) / 0.5), { n: 12, w: 6 }); }
  const ma = cl((t - T1) / 0.3) * (1 - cl((t - T2 + 0.3) / 0.3)); if (ma > 0) { const u = (t - T1) / Math.max(0.5, T2 - T1), mx = 668 + 110 * Math.sin(u * 5), my = 950 + 60 * Math.sin(u * 8 + 1); g.save(); g.globalAlpha = ma; NBX.magnifier(g, mx, my, 96, { rot: 0.9 }); g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഇഷ്ടഭക്ഷണം', 330, 1160, cl((t - T2 - 0.5) / 0.3), { size: 44 });
  NBX.stamp(g, 'സന്തോഷം', 700, 690, t, TS, { size: 58, rot: -0.05 });
  NBX.ticks(g, 3, 6, t);
}); };
