// Postcard Pan: the brick city, its covered drain with water running, the great bath; a walker crosses the street.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 32 });
S.cam([[0, 470, 1040, 1.03], [D, 610, 1030, 1.09]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [840, 730, 105, 105] }, NB.GOLD, 0.6, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 690, speed: 34 }));
far.ridge(1040, 90, 'rgba(150,120,80,0.30)', { seed: 8 });
mid.wash({ e: [540, 1230, 560, 90] }, NB.BROWN, 0.3, { t0: 0.3, dur: 1 });
let C; mid.ink(-0.4, 1.6, b => { C = NBX.mudCity(b, 540, 1230, 1.0); });
const bath = [[300, 1322], [800, 1322], [860, 1418], [240, 1418]];
mid.wash({ p: [[330, 1340], [770, 1340], [812, 1400], [288, 1400]] }, NB.BLUE, 0.6, { t0: 1.8, dur: 1, blur: 8 });
mid.ink(1.4, 2.2, b => { b.poly([...bath, bath[0]], { w: 6 }); b.poly([[330, 1340], [770, 1340], [812, 1400], [288, 1400], [330, 1340]], { w: 3.5 }); for (let i = 0; i < 4; i++) b.line(250 + i * 14, 1410 - i * 22, 300 + i * 10, 1410 - i * 22, { w: 2.6, prof: 'flat' }); });
mid.live((g, t) => {
  const a = cl((t - 1.2) / 0.5); g.strokeStyle = NB.BLUE; g.lineWidth = 6; g.lineCap = 'round';                // water running in the street drain
  for (let i = 0; i < 12; i++) { const x = 110 + ((i * 73 + t * 70) % 850); g.globalAlpha = a * (0.5 + 0.4 * Math.sin(i + t * 3)); g.beginPath(); g.moveTo(x, 1245); g.lineTo(x + 26, 1245); g.stroke(); } g.globalAlpha = 1;
  NBX.water(g, 320, 780, 1350, 1396, t, { n: 7, a: cl((t - 2.4) / 0.5), col: 'rgba(255,255,255,0.7)', seed: 2 });
  const u = cl((t - 0.8) / (D * 0.8)), x = NBX.mix(150, 760, u), stp = u > 0 && u < 1 ? Math.abs(Math.sin(t * 6.5)) : 0;
  NBX.now(g, b => { const P = NBX.person(b, x, 1230 - stp * 3, 104, { pose: 'up', stride: stp }); b.disc(P.head[0], P.head[1] - 20, 13, { col: '#b5703a' }); }, 3);
  NBX.tag(g, 'മോഹൻജൊദാരോ', 560, 900, cl((t - D * 0.3) / 0.3), { to: [600, 1045], size: 46 });
  NBX.tag(g, 'ഓട', 330, 1130, cl((t - D * 0.52) / 0.3), { to: [290, 1243], size: 42, lineCol: 'accent' });
  NBX.tag(g, 'കുളം', 880, 1290, cl((t - D * 0.7) / 0.3), { to: [760, 1370], size: 42, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
