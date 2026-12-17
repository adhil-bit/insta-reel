// recipe "Cut-away": cross-section of the ground. The lantern walks the tunnel while a number rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 14, wipeIn: true, wipeOut: true });
S.cam([[0, 470, 1040, 1.04], [D * 0.3, 440, 1100, 1.16], [D, 590, 1120, 1.2]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [820, 690, 110, 110] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 }); far.ridge(900, 90, 'rgba(70,100,80,0.26)', { seed: 4 });
const T = [[250, 905], [250, 1140], [330, 1212], [760, 1236], [846, 1150], [884, 962]];
const off = d => T.map((p, i) => { const a = T[Math.max(0, i - 1)], b2 = T[Math.min(T.length - 1, i + 1)], l = Math.hypot(b2[0] - a[0], b2[1] - a[1]) || 1; return [p[0] - (b2[1] - a[1]) / l * d, p[1] + (b2[0] - a[0]) / l * d]; });
mid.wash({ r: [-400, 930, 1900, 900] }, NB.BROWN, 0.36, { t0: 0.2, dur: 1.2, blur: 20 });
mid.wash({ r: [890, 960, 500, 150] }, NB.BLUE, 0.4, { t0: 0.6, dur: 1.2, blur: 20 });
mid.ink(0.1, 1.2, b => { b.curve([[-260, 905], [200, 900], [700, 906], [860, 912], [890, 950], [900, 1010]], { w: 7 }); NBX.fort(b, 250, 904, 0.4, { blocks: 6 });
  b.hatch(-100, 960, 880, 420, 34, { dx: 14, dy: 5, col: 'gray' }); for (let i = 0; i < 9; i++) b.arc(-60 + b.R() * 880, 1000 + b.R() * 380, 10 + b.R() * 10, 0, 6.28, { w: 2.6, col: 'gray', prof: 'flat' }, 7); });
mid.ink(1.0, 2.3, b => { b.poly(T, { w: 122, col: '#efe7d4', prof: 'flat', amp: 0 }); b.poly(off(62), { w: 6 }); b.poly(off(-62), { w: 6 }); for (let i = 0; i < 7; i++) { const x = 370 + i * 58, y = 1160 + (x - 330) * 0.056; b.line(x, y, x, y + 16, { w: 3, prof: 'flat', col: 'gray' }); } for (let i = 0; i < 5; i++) b.line(206, 950 + i * 30, 294, 950 + i * 30, { w: 2.6, prof: 'flat', col: 'gray' }); });
mid.live((g, t) => {
  NBX.water(g, 900, 1300, 962, 1040, t, { n: 9, seed: 3 });
  const G = [[318, 1262], [540, 1282], [748, 1292], [836, 1196]], u = NBX.eio(cl((t - D * 0.32) / (D * 0.6))) * (G.length - 1), i = Math.min(G.length - 2, Math.floor(u)), q = u - i;
  const x = NBX.mix(G[i][0], G[i + 1][0], q), y = NBX.mix(G[i][1], G[i + 1][1], q), a = cl((t - D * 0.28) / 0.3), st = u > 0 && u < G.length - 1 ? Math.abs(Math.sin(t * 6.5)) : 0;
  if (a > 0) { g.globalAlpha = a; let P; NBX.now(g, b => { P = NBX.person(b, x, y - st * 3, 112, { pose: 'carry', stride: st }); }, 4); NBX.flame(g, P.hand[0] + 4, P.hand[1] + 12, 0.42, t, { glow: 330 }); g.globalAlpha = 1; }
  const m = NBX.eio(cl((t - D * 0.42) / (D * 0.3)));                       // measuring line + rolling number
  if (m > 0) { g.strokeStyle = NB.style.accent; g.lineWidth = 5; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(260, 1345); g.lineTo(260 + 600 * m, 1345); g.stroke(); g.setLineDash([]);
    g.beginPath(); g.moveTo(260, 1327); g.lineTo(260, 1363); g.moveTo(260 + 600 * m, 1327); g.lineTo(260 + 600 * m, 1363); g.stroke(); }
  NBX.roll(g, '300 മീറ്റർ', 560, 1440, cl((t - D * 0.46) / (D * 0.3)), { size: 78, col: 'accent', font: 'Baloo, Noto' });
});
mid.ink(1.6, 2.2, b => NBX.boat(b, 1010, 962, 0.42), { pivot: [1010, 962], bob: 4, sway: 0.02, hz: 0.5, pen: false });
mid.live((g, t) => NBX.tag(g, 'കടൽ', 850, 850, cl((t - D * 0.7) / 0.3), { size: 42 }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };
