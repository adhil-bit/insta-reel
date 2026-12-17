// recipe "The Scale": an abstract claim becomes a physical test. The beam starts tilted (what we feel) and settles level (what is true).
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 25, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1010, 1.04], [D, 540, 1030, 1.1]]);
const back = S.layer(0.5), mid = S.layer(1);
back.wash({ e: [540, 1040, 420, 300] }, NB.BLUE, 0.2, { t0: 0, dur: 1 });
mid.ink(0, 0.9, b => { b.fill([[430, 1350], [650, 1350], [600, 1310], [480, 1310]]); b.line(540, 1310, 540, 800, { w: 14, prof: 'flat' }); b.disc(540, 790, 20); b.line(380, 1352, 700, 1352, { w: 6 }); });
const T1 = D * 0.42;
mid.live((g, t) => { const u = t - T1, ang = u < 0 ? -0.2 * NBX.eout(cl(t / 0.9)) : -0.2 * Math.exp(-2.6 * u) * Math.cos(7 * u) + 0.008 * Math.sin(t * 1.6), L = 300, P = [540, 800];
  const ends = [-1, 1].map(s => [P[0] + Math.cos(ang) * L * s, P[1] + Math.sin(ang) * L * s]), a = cl((t - 0.5) / 0.4); if (a <= 0) return; g.globalAlpha = a;
  NBX.now(g, b => { b.line(ends[0][0], ends[0][1], ends[1][0], ends[1][1], { w: 12, prof: 'flat', amp: 0.6 });
    ends.forEach(([x, y], i) => { const sw = Math.sin(t * 1.3 + i * 2) * 5 * Math.min(1, Math.abs(u)), py = y + 230; b.line(x, y, x - 96 + sw, py, { w: 3.5, prof: 'flat' }); b.line(x, y, x + 96 + sw, py, { w: 3.5, prof: 'flat' });
      b.fill([[x - 118 + sw, py], ...Array.from({ length: 11 }, (_, k) => [x + sw + Math.cos(Math.PI - k / 10 * Math.PI) * 118, py + Math.sin(k / 10 * Math.PI) * 44]), [x + 118 + sw, py]]);
      b.push(x + sw, py - 46, 1, i ? 0.05 : -0.05); b.box(-104, -40, 208, 80, { col: '#f6efdc' }); b.rect(-104, -40, 208, 80, { w: 4.5 }); b.text(i ? '175640' : '482913', 0, 17, { size: 50, font: 'Baloo, Inter', weight: '800', col: i ? null : 'accent' }); b.pop(); }); }, 6);
  g.globalAlpha = 1;
  NBX.tag(g, 'തൊട്ടടുത്ത്', 285, 700, cl((t - 1.2) / 0.3), { size: 44 }); NBX.tag(g, 'ഒരുപാട് ദൂരെ', 780, 700, cl((t - 1.6) / 0.3), { size: 44 });
  const p = cl((t - D * 0.62) / 0.5); NBX.hilite(g, 330, 1430, 420, p, { h: 76 }); NBX.write(g, 'ഒരേ സാധ്യത', 540, 1430, cl((t - D * 0.62 - 0.15) / 0.5), { size: 80, font: 'Baloo, Noto', weight: 800 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };
