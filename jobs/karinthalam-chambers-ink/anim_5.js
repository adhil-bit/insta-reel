// Closing question: a carved cave mouth in a laterite bank beside a village path. Pull-back camera, handwriting, chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const GY = 1380, T1 = D * 0.719, TERRA = '#b5633a';
const S = NBX.scene({ seed: 206 });
S.cam([[0, 610, 1150, 1.14], [D, 540, 1070, 1.0]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [190, 900, 90, 90] }, NB.GOLD, 0.45, { t0: -1, dur: 0.6 }); sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 880, speed: 30, x0: 200 }));
far.ridge(1190, 80, 'rgba(70,100,80,0.28)', { seed: 9, t0: -1, dur: 0.5 });
far.ink(-1.4, -0.2, b => { NBX.house(b, 200, 1290, 0.42); NBX.palm(b, 70, 1292, 0.5, { lean: 40, flip: true }); }, { pen: false });
mid.wash({ p: [[430, GY + 20], [470, 1090], [620, 980], [860, 960], [1300, 1000], [1300, GY + 20]] }, TERRA, 0.5, { t0: -1, dur: 0.5, blur: 18 });
mid.wash({ e: [300, GY + 6, 330, 50] }, NB.GREEN, 0.24, { t0: -1, dur: 0.5 });
mid.ink(-2, -0.15, b => {
  b.curve([[-200, GY], [200, GY - 4], [440, GY]], { w: 7 }); b.curve([[440, GY], [452, 1200], [500, 1070], [640, 980], [860, 956], [1300, 990]], { w: 8 }); b.line(440, GY + 2, 1300, GY + 2, { w: 7 });
  for (let i = 0; i < 22; i++) { const x = 520 + b.R() * 560, y = 1040 + b.R() * 310; if (Math.abs(x - 760) < 150 && y > 1090) continue; b.arc(x, y, 7 + b.R() * 8, b.R() * 6, b.R() * 6 + 3.4, { w: 2.4, col: '#8a4526', prof: 'flat', amp: .6 }, 5 + b.R() * 4); }
  const fr = [[636, 1110, 248, 270], [664, 1138, 192, 242], [690, 1164, 140, 216]], cols = ['#b36c46', '#a35f3c', '#8f5132'];
  fr.forEach(([x, y, w, h], i) => { b.box(x, y, w, h, { col: cols[i], L: 30 }); b.poly([[x, GY], [x, y], [x + w, y], [x + w, GY]], { w: 6 - i }); if (i) { const [px, py, pw] = fr[i - 1]; b.line(px, py, x, y, { w: 3, prof: 'flat' }); b.line(px + pw, py, x + w, y, { w: 3, prof: 'flat' }); } });
  b.box(712, 1190, 96, 190, { L: 40 }); for (let i = 0; i < 7; i++) b.poly([[648 + i * 33, 1132], [662 + i * 33, 1116], [676 + i * 33, 1132]], { w: 3, prof: 'flat', amp: .5 });
  for (const [x, h] of [[560, 30], [590, 44], [930, 36], [960, 24], [1000, 40]]) for (const d of [-8, 0, 8]) b.curve([[x + d * .4, GY], [x + d, GY - h * .6], [x + d * 1.8, GY - h]], { w: 3, prof: 'tip', amp: .5 });
  for (const x of [40, 130, 330]) for (const d of [-8, 0, 8]) b.curve([[x + d * .4, GY], [x + d, GY - 16], [x + d * 1.8, GY - 28]], { w: 3, prof: 'tip', amp: .5 });
}, { pen: false });
mid.ink(-1.2, 0.3, b => NBX.palm(b, 990, 962, 0.46, { lean: 40 }), { pivot: [990, 962], sway: 0.016, pen: false });
mid.live((g, t) => { NBX.ring(g, 760, 1260, 170, 170, cl((t - 0.5) / 0.5), { w: 8 });
  NBX.bubbles(g, [{ x: 130, y: 1010, w: 230, h: 88, t0: T1 - 0.5, side: 'l', text: 'ഉണ്ട്!', size: 44 }, { x: 250, y: 1120, w: 190, h: 78, t0: T1 + 0.1, typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'നിങ്ങളുടെ നാട്ടിലും?', 540, 760, cl((t + 0.15) / 0.6), { size: 92, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 794, w, cl((t - 0.45) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
