// Postcard Pan in Ladakh: snow peaks, a bare valley, the highway; the car drives in and stops at the yellow board.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 62 });
S.cam([[0, 460, 1040, 1.03], [D, 620, 1040, 1.1]]);
const sky = S.layer(0.15), far = S.layer(0.4), mid = S.layer(1);
sky.wash({ e: [200, 740, 95, 95] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 700, speed: 30 }));
far.wash({ r: [-300, 900, 1700, 300] }, NB.BROWN, 0.26, { t0: 0.2, dur: 1, blur: 24 });
far.ink(-0.3, 1.2, b => NBX.peaks(b, -260, 1340, 1180, { n: 5, h: 340 }), { pen: false });
mid.ink(0.1, 1.0, b => { b.line(-300, 1300, 1400, 1300, { w: 9 }); b.line(-300, 1340, 1400, 1340, { w: 5, col: 'gray' }); for (let x = -280; x < 1380; x += 92) b.line(x, 1320, x + 44, 1320, { w: 3.5, prof: 'flat', col: 'gray' }); NBX.ground(b, -300, 1400, 1392, { tufts: 4, stones: 8, w: 3 }); });
mid.ink(0.8, 1.6, b => NBX.signboard(b, 800, 1296, 1.15, { text: 'MAGNETIC', sub: 'HILL', size: 32, w: 230, h: 120, post: 290 }), { pivot: [800, 1296], sway: 0.004, hz: 0.6 });
mid.ink(1.3, 1.9, b => { b.fill([[210, 1298], [212, 1226], [232, 1204], [280, 1204], [300, 1226], [302, 1298]], { col: '#f4ecd8' }); b.poly([[210, 1298], [212, 1226], [232, 1204], [280, 1204], [300, 1226], [302, 1298]], { w: 5 }); b.box(214, 1206, 84, 26, { col: '#f4d35e', L: 8 }); b.text('ലേ', 256, 1258, { size: 30, font: 'Baloo, Noto', weight: '800' }); b.text('30 km', 256, 1288, { size: 22, font: 'Baloo, Inter', weight: '800' }); }, { pen: false });
const x = t => -420 + 940 * NBX.eout(cl((t - 0.6) / (D * 0.55)));
mid.ink(-2, -1, b => NBX.car(b, 0, 1297, 1.0), { pivot: [0, 1297], ghost: 0, boil: false, pen: false, fn: t => ({ dx: x(t), dy: -Math.abs(Math.sin(t * 9)) * 2 * (1 - cl((t - 0.6) / (D * 0.55))) }) });
mid.live((g, t) => { const v = 1 - cl((t - 0.6) / (D * 0.55)); for (let i = 0; i < 4; i++) { const ph = (t * 1.6 + i * 0.25) % 1; g.fillStyle = `rgba(120,100,80,${0.3 * v * (1 - ph)})`; g.beginPath(); g.arc(x(t) - 170 - ph * 90, 1280 - ph * 30, 10 + ph * 22, 0, 6.283); g.fill(); }
  NBX.tag(g, 'ലേ–കാർഗിൽ ഹൈവേ', 560, 800, cl((t - D * 0.2) / 0.3), { size: 46 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
