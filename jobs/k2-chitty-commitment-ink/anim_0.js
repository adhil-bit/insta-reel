// HOOK · a shirt on a hanger with its pocket turned out (salary gone) against a padlocked wooden chitty box that keeps taking coins.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 311 });
const B1 = D * 0.448, B2 = D * 0.838;
S.cam([[0, 540, 1030, 1.0], [B1, 550, 1035, 1.03, 'out'], [D, 560, 1030, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [335, 960, 250, 280] }, '#5f7f96', 0.2, { t0: -1, dur: 0.6 }); far.wash({ e: [770, 1210, 280, 200] }, NB.GOLD, 0.3, { t0: -1, dur: 0.6 });
mid.ink(-0.6, 0, b => { b.curve([[-200, 1336], [300, 1330], [700, 1334], [1280, 1328]], { w: 6 }); b.hatch(560, 1344, 420, 24, 10, { dx: 26, dy: 4, col: 'gray' }); b.curve([[-100, 748], [335, 758], [660, 744]], { w: 3, prof: 'flat', col: 'gray' }); }, { pen: false });
// the shirt (hangs from a line, sways a little)
mid.ink(-2.4, 0, b => { b.push(335, 800, 0.94);
  b.curve([[0, -44], [16, -62], [0, -78], [-14, -62]], { w: 5 }); b.poly([[0, -44], [-150, 6]], { w: 5 }); b.poly([[0, -44], [150, 6]], { w: 5 });
  const body = [[-52, -24], [-150, 0], [-238, 70], [-212, 176], [-146, 150], [-138, 116], [-132, 404], [132, 404], [138, 116], [146, 150], [212, 176], [238, 70], [150, 0], [52, -24], [0, 22]];
  b.fill(body, { col: '#cfdbe2', L: 120 }); b.fill([[-132, 250], [-60, 300], [-80, 404], [-132, 404]], { col: '#b3c4cf', a: 0.7, L: 30 }); b.poly([...body, body[0]], { w: 7 });
  b.poly([[-52, -24], [-74, 30], [0, 22]], { w: 5 }); b.poly([[52, -24], [74, 30], [0, 22]], { w: 5 }); b.line(0, 22, 0, 404, { w: 3, prof: 'flat' }); b.line(22, 30, 22, 404, { w: 2, prof: 'flat', col: 'gray' });
  for (let i = 0; i < 5; i++) b.disc(11, 70 + i * 74, 6, { L: 4 });
  b.poly([[-212, 176], [-146, 150]], { w: 4 }); b.poly([[146, 150], [212, 176]], { w: 4 }); b.curve([[-120, 180], [-112, 260], [-124, 340]], { w: 2.4, prof: 'flat', col: 'gray' }); b.curve([[-60, 330], [-40, 360], [-64, 396]], { w: 2.4, prof: 'flat', col: 'gray' });
  b.poly([[44, 118], [44, 210], [84, 228], [124, 210], [124, 118]], { w: 4 });                                   // chest pocket
  const lin = [[48, 122], [120, 122], [150, 170], [168, 250], [150, 300], [112, 292], [70, 236], [44, 170]]; b.fill(lin, { col: '#fbf7ee', smooth: true, L: 20 }); b.loop(lin, { w: 5 });   // its lining, pulled out and hanging empty
  b.curve([[66, 150], [96, 214], [140, 288]], { w: 2.4, prof: 'flat', col: 'gray' }); b.curve([[100, 140], [132, 200], [158, 262]], { w: 2.4, prof: 'flat', col: 'gray' }); b.poly([[120, 286], [160, 296]], { w: 3, prof: 'flat', dash: [5, 7] }); b.line(40, 120, 128, 120, { w: 7 });
  for (const [x, y] of [[176, 330], [150, 352], [192, 372]]) b.arc(x, y, 5, 0, 6.28, { w: 2.4, prof: 'flat', col: 'gray' });
  b.pop(); }, { pivot: [335, 740], sway: 0.012, hz: 0.38, t1: -1 });
// the chitty box
mid.ink(-1.6, 0, b => { b.push(760, 1330, 1.08);
  b.fill([[-170, -190], [170, -190], [170, 0], [-170, 0]], { col: '#b5703a', a: 0.88, L: 60 }); b.fill([[-170, -190], [-128, -238], [212, -238], [170, -190]], { col: '#cf955a', L: 30 }); b.fill([[170, -190], [212, -238], [212, -48], [170, 0]], { col: '#8a552c', L: 30 });
  b.poly([[-170, -190], [170, -190], [170, 0], [-170, 0], [-170, -190]], { w: 7 }); b.poly([[-170, -190], [-128, -238], [212, -238], [170, -190]], { w: 6 }); b.poly([[212, -238], [212, -48], [170, 0]], { w: 6 });
  b.line(-166, -126, 166, -126, { w: 3, prof: 'flat' }); b.line(-166, -62, 166, -62, { w: 3, prof: 'flat' }); b.hatch(-150, -180, 290, 160, 12, { dx: 30, dy: 2, col: 'gray' });
  for (const x of [-118, 118]) { b.box(x - 13, -190, 26, 190, { L: 14 }); b.fill([[x - 13, -190], [x - 1, -238 + 34], [x + 25, -238 + 34], [x + 13, -190]], { L: 8 }); for (const y of [-170, -96, -22]) b.disc(x, y, 4, { col: 'paper', L: 3 }); }
  b.fill([[-34, -222], [52, -222], [60, -208], [-26, -208]], { L: 8 }); b.box(-24, -200, 48, 60, { col: '#3b3b3b', L: 10 }); NBX.padlock(b, 0, -86, 0.66);
  b.pop(); });
mid.live((g, t) => {
  const u = cl((t - 0.25) / 0.75);                                                          // the last coin leaves the pocket, bounces, rolls away
  if (u > 0) { const fall = cl(u / 0.55), roll = cl((u - 0.55) / 0.45), x = 480 - 30 * fall - 400 * NBX.eout(cl((t - 0.66) / 1.6)), y = 1090 + (1306 - 1090) * fall * fall; NBX.coin(g, x, Math.min(y, 1306), 24, t * 9, { a: 1 - cl((t - 1.9) / 0.4) }); }
  for (let i = 0; i < 9; i++) { const v = (t - B1 - 0.1 - i * 0.42) / 0.5; if (v <= 0 || v >= 1) continue; const y = 960 + (1330 - 232 - 960) * v * v; NBX.coin(g, 772 + 8 * Math.sin(i * 2), y, 24, t * 10 + i, { a: Math.min(1, v * 6) }); }   // into the box, on time, every time
  for (let i = 0; i < 9; i++) NBX.burst(g, 772, 1096, 54, cl((t - B1 - 0.6 - i * 0.42) / 0.3), { n: 6, col: '#d9a23a', w: 4, rot: -1.2 });
  NBX.tag(g, 'പോക്കറ്റ് കാലി', 330, 1255, cl((t - 0.5) / 0.3), { size: 50 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'മുടങ്ങില്ല!', 750, 850, t, B1 + 0.5, { size: 64, rot: -0.06 });
  NBX.write(g, '?', 606, 1080, cl((t - B2) / 0.3), { size: 230, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };
