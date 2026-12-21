// TWIST · four doors in a row: New Year, new month, Monday, birthday. Each opens onto light in turn and a green arrow jumps up above it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 104, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1080, 1.0], [D, 540, 1060, 1.05]]);
const mid = S.layer(1), XS = [225, 435, 645, 855], NAMES = ['പുതുവർഷം', 'പുതിയ മാസം', 'തിങ്കൾ', 'പിറന്നാൾ'], T0 = D * 0.25, DT = D * 0.14;
mid.ink(-0.5, 1.2, b => { XS.forEach(x => NBX.doorFrame(b, x, 1330, 0.62, { w: 200, h: 420 })); b.line(-200, 1332, 1280, 1332, { w: 6 }); });
mid.live((g, t) => { XS.forEach((x, i) => { const ti = T0 + i * DT, op = 0.7 * NBX.eout(cl((t - ti) / 0.5)) + (t > ti + 0.5 ? 0.03 * Math.sin(t * 2 + i) : 0);
    g.fillStyle = '#f6e3b0'; g.globalAlpha = cl((t - ti) / 0.3); g.fillRect(x - 62, 1330 - 260, 124, 260); g.globalAlpha = 1; NBX.doorLeaf(g, x, 1330, 124, 260, op, { light: false, col: ['#7a5a38', '#5b4630', '#6a4c2e', '#7a5a38'][i] });
    NBX.tag(g, NAMES[i], x, i % 2 ? 1432 : 1378, cl((t - ti + 0.2) / 0.25), { size: 32, free: true });
    NBX.arrow(g, [[x - 30, 1000], [x - 10, 930], [x + 24, 880]], cl((t - ti - 0.3) / 0.4), { w: 9, col: '#3f6a3a' }); if (t < ti + 1) NBX.burst(g, x, 1200, 120, cl((t - ti) / 0.45), { n: 10, col: '#d9a23a' }); });
  NBX.tag(g, 'ജിം ↑  ഡയറ്റ് ↑', 680, 730, cl((t - T0 - 4 * DT) / 0.3), { size: 50, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '2014', 230, 730, cl((t - 0.3) / 1.0), { size: 84, col: 'accent' }); NBX.ticks(g, 3, 6, t); }); };
