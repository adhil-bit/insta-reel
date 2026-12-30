// Closing question: the two children in the wheat, a handwritten question above them, a reply being typed.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#5f8f58', GY = 1392, B1 = D * 0.654;
function kid(b, x, y, h, o = {}) { const sk = o.skin ?? SAGE; b.push(x, y, h / 300, 0, o.flip ? -1 : 1);
  b.line(-16, -80, -18, -4, { w: 15, col: sk, prof: 'flat' }); b.line(16, -80, 19, -4, { w: 15, col: sk, prof: 'flat' }); b.line(-18, -2, -2, -2, { w: 7, col: sk, prof: 'tip' }); b.line(19, -2, 35, -2, { w: 7, col: sk, prof: 'tip' });
  b.curve([[-30, -228], [-44, -172], [-40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 }); b.curve([[30, -228], [44, -172], [40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 });
  const tn = o.girl ? [[-30, -240], [30, -240], [58, -58], [-58, -58]] : [[-32, -240], [32, -240], [42, -92], [-42, -92]]; b.fill(tn, { col: '#f4ecd8', L: 30 }); b.poly([...tn, tn[0]], { w: 4.5 }); b.line(-36, -150, 36, -150, { w: 3, prof: 'flat' });
  if (o.girl) { b.disc(0, -280, 31, { L: 10 }); b.fill([[-31, -282], [31, -282], [37, -206], [-37, -206]], { L: 10 }); } else b.disc(0, -282, 29, { L: 10 }, 23);
  b.disc(0, -266, 25, { col: sk, L: 12 }, 27); b.pop(); }
function wheat(b, x, y, h, n, sp = 13) { for (let i = 0; i < n; i++) { const sx = x + (i - (n - 1) / 2) * sp + (b.R() - .5) * 8, ln = (b.R() - .5) * 34, hh = h * (.82 + b.R() * .3), tx = sx + ln, ty = y - hh;
  b.curve([[sx, y], [sx + ln * .25, y - hh * .55], [tx, ty]], { w: 3.2, col: '#7a5f28', prof: 'root', amp: .6 }); b.push(tx, ty, 1, Math.atan2(ln * .75, hh * .45)); b.disc(0, -20, 7.5, { col: '#c9993a', L: 3 }, 24);
  b.line(0, -40, 0, -62, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.line(-5, -30, -12, -52, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.line(5, -30, 12, -52, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.pop(); } }
const S = NBX.scene({ seed: 86, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 580, 1110, 1.13], [D, 540, 1070, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.ridge(1190, 80, 'rgba(70,100,80,0.26)', { seed: 9, t0: -1 });
mid.wash({ r: [-300, GY - 150, 1800, 150] }, NB.GOLD, 0.3, { t0: -1, dur: 0.5, blur: 18 });
mid.wash({ e: [500, 1190, 230, 270] }, NB.GREEN, 0.36, { t0: -0.4, dur: 0.6 });
for (const [x, ph] of [[-60, 0], [70, 1], [200, 2], [760, 3], [880, 1.5], [1000, 2.5], [1120, 0.5]]) mid.ink(-1, 0.1, b => wheat(b, x, GY + 2, 200, 9), { pivot: [x, GY], sway: 0.022, hz: 0.38, phase: ph, pen: false, boil: false });
mid.ink(-0.6, 0.1, b => NBX.ground(b, -300, 1400, GY + 2, { tufts: 3, stones: 3 }), { pen: false });
mid.ink(-0.6, 0.15, b => kid(b, 420, GY, 340, { girl: true }), { pivot: [420, GY], breathe: 0.01, hz: 0.42, pen: false });
mid.ink(-0.5, 0.2, b => kid(b, 590, GY + 2, 300, { flip: true }), { pivot: [590, GY], breathe: 0.01, hz: 0.38, phase: 1.3, pen: false });
mid.live((g, t) => NBX.bubbles(g, [{ x: 700, y: 960, w: 210, h: 84, t0: B1 - 0.2, typing: true }, { x: 170, y: 900, w: 180, h: 76, t0: B1 + 0.25, typing: true, side: 'r' }], t));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'സത്യമോ കഥയോ?', 540, 740, cl((t - 0.12) / 0.6), { size: 96, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 776, w, cl((t - 0.7) / 0.45));
  NBX.ticks(g, 5, 6, t);
}); };
