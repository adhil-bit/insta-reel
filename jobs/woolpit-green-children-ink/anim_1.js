// Wide harvest postcard: Woolpit's thatched cottages far off, the wheat field, sheaves stacked in the stubble; then the two children at the field's edge.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#5f8f58', B1 = D * 0.258, B2 = D * 0.47, GY = 1350;
function kid(b, x, y, h, o = {}) { const sk = o.skin ?? SAGE; b.push(x, y, h / 300, 0, o.flip ? -1 : 1);
  b.line(-16, -80, -18, -4, { w: 15, col: sk, prof: 'flat' }); b.line(16, -80, 19, -4, { w: 15, col: sk, prof: 'flat' }); b.line(-18, -2, -2, -2, { w: 7, col: sk, prof: 'tip' }); b.line(19, -2, 35, -2, { w: 7, col: sk, prof: 'tip' });
  b.curve([[-30, -228], [-44, -172], [-40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 }); b.curve([[30, -228], [44, -172], [40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 });
  const tn = o.girl ? [[-30, -240], [30, -240], [58, -58], [-58, -58]] : [[-32, -240], [32, -240], [42, -92], [-42, -92]]; b.fill(tn, { col: '#f4ecd8', L: 30 }); b.poly([...tn, tn[0]], { w: 4.5 }); b.line(-36, -150, 36, -150, { w: 3, prof: 'flat' });
  if (o.girl) { b.disc(0, -280, 31, { L: 10 }); b.fill([[-31, -282], [31, -282], [37, -206], [-37, -206]], { L: 10 }); } else b.disc(0, -282, 29, { L: 10 }, 23);
  b.disc(0, -266, 25, { col: sk, L: 12 }, 27); b.pop(); }
function wheat(b, x, y, h, n, sp = 13) { for (let i = 0; i < n; i++) { const sx = x + (i - (n - 1) / 2) * sp + (b.R() - .5) * 8, ln = (b.R() - .5) * 34, hh = h * (.82 + b.R() * .3), tx = sx + ln, ty = y - hh;
  b.curve([[sx, y], [sx + ln * .25, y - hh * .55], [tx, ty]], { w: 3.2, col: '#7a5f28', prof: 'root', amp: .6 }); b.push(tx, ty, 1, Math.atan2(ln * .75, hh * .45)); b.disc(0, -20, 7.5, { col: '#c9993a', L: 3 }, 24);
  b.line(0, -40, 0, -62, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.line(-5, -30, -12, -52, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.line(5, -30, 12, -52, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.pop(); } }
function cottage(b, x, y, s) { b.push(x, y, s); b.box(-70, -84, 140, 84, { col: '#efe6d2', L: 20 }); b.rect(-70, -84, 140, 84, { w: 5 }); const th = [[-94, -76], [-52, -158], [52, -158], [94, -76]]; b.fill(th, { col: '#b3935a', L: 20 }); b.poly([...th, th[0]], { w: 5.5 });
  for (let i = 0; i < 7; i++) b.line(-66 + i * 22, -84, -40 + i * 14, -150, { w: 2, prof: 'flat', col: 'gray', amp: .4 }); b.box(-14, -54, 28, 54, { L: 6 }); b.box(30, -58, 22, 20, { L: 4 }); b.box(-56, -58, 22, 20, { L: 4 }); b.box(26, -182, 20, 30, { L: 4 }); b.pop(); }
function sheaf(b, x, y, s) { b.push(x, y, s); const body = [[-62, 0], [-22, -120], [-66, -238], [0, -262], [66, -238], [22, -120], [62, 0]]; b.fill(body, { col: '#d2ab55', L: 30 }); b.poly([...body, body[0]], { w: 5.5 });
  for (let i = -3; i <= 3; i++) { b.curve([[i * 16, -4], [i * 6, -120], [i * 19, -236]], { w: 2.6, prof: 'flat', col: '#7a5f28', amp: .5 }); b.push(i * 19, -240, 1, i * 0.16); b.disc(0, -18, 8, { col: '#c08f30', L: 3 }, 24); b.line(0, -40, 0, -60, { w: 2, prof: 'flat', col: '#7a5f28' }); b.pop(); }
  b.curve([[-28, -112], [0, -104], [28, -114]], { w: 9, col: '#5b4630' }); b.curve([[-26, -126], [0, -118], [26, -128]], { w: 5, col: '#5b4630' }); b.pop(); }
const S = NBX.scene({ seed: 82 });
S.cam([[0, 470, 1040, 1.03], [B2, 560, 1050, 1.06], [D, 640, 1060, 1.12]]);
const sky = S.layer(0.15), far = S.layer(0.45), field = S.layer(0.75), mid = S.layer(1);
sky.wash({ e: [930, 850, 95, 95] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 700, speed: 30 }));
far.ridge(1010, 80, 'rgba(70,100,80,0.28)', { seed: 12, freq: 240, t0: -1 });
far.ink(-0.9, 0.5, b => { cottage(b, 140, 1040, 1.0); cottage(b, 330, 1046, 0.76); cottage(b, 500, 1042, 0.88); cottage(b, -30, 1048, 0.7); });
far.live((g, t) => { NBX.steam(g, 168, 850, 0.8, t, { n: 2, a: 0.7 }); NBX.steam(g, 524, 876, 0.7, t + 1.3, { n: 2, a: 0.6 }); NBX.tag(g, 'വൂൾപിറ്റ്', 250, 800, cl((t - 0.35) / 0.3), { to: [230, 900], size: 56 }); });
field.wash({ r: [-300, 1070, 1800, 150] }, NB.GOLD, 0.42, { t0: -0.5, dur: 0.9, blur: 18 });
for (let i = 0; i < 11; i++) field.ink(-0.8 + i * 0.05, 0.3 + i * 0.08, b => wheat(b, -120 + i * 128, 1216, 150, 9, 14), { pivot: [-120 + i * 128, 1216], sway: 0.02, hz: 0.36, phase: i * 0.8, pen: false, boil: false });
mid.wash({ r: [-300, 1220, 1800, 240] }, '#cdb27a', 0.3, { t0: -0.5, dur: 0.9, blur: 22 });
mid.ink(-0.4, 0.7, b => { NBX.ground(b, -300, 1400, GY + 2, { tufts: 0, stones: 4 }); for (let i = 0; i < 46; i++) { const x = -260 + b.R() * 1600, y = 1236 + b.R() * 190; b.line(x, y, x + (b.R() - .5) * 8, y - 14 - b.R() * 12, { w: 2.6, prof: 'tip', col: '#7a5f28', amp: .3 }); } }, { pen: false });
mid.ink(0.2, 1.3, b => sheaf(b, 250, 1400, 1.0), { pivot: [250, 1400] });
mid.ink(B1 - 0.3, B1 + 0.5, b => sheaf(b, 120, 1380, 0.86), { pivot: [120, 1380], ghost: 0 });
mid.ink(B1 + 0.3, B1 + 1.0, b => sheaf(b, 400, 1384, 0.9), { pivot: [400, 1384], ghost: 0 });
mid.ink(B1, B1 + 0.9, b => { b.curve([[560, 1392], [590, 1260], [604, 1130]], { w: 8, col: '#5b4630', prof: 'flat' }); b.curve([[604, 1130], [650, 1108], [700, 1124], [742, 1170]], { w: 9, prof: 'tip' }); b.curve([[604, 1136], [650, 1124], [700, 1140]], { w: 3, prof: 'flat', col: 'gray' }); b.line(576, 1300, 606, 1296, { w: 6, col: '#5b4630' }); }, { ghost: 0 });   // a scythe left standing in the stubble
mid.wash({ e: [860, 1240, 150, 170] }, NB.GREEN, 0.34, { t0: B2 + 0.2, dur: 1.0 });
const walk = t => 130 * (1 - NBX.eout(cl((t - B2) / 1.6)));
mid.ink(B2, B2 + 0.5, b => kid(b, 830, GY - 2, 200, { girl: true }), { pivot: [830, GY], t1: 0, ghost: 0, pen: false, fn: t => ({ dx: walk(t), dy: -Math.abs(Math.sin(t * 9)) * 5 * (walk(t) > 2 ? 1 : 0) }) });
mid.ink(B2 + 0.15, B2 + 0.65, b => kid(b, 915, GY - 1, 176, { flip: true }), { pivot: [915, GY], t1: 0, ghost: 0, pen: false, fn: t => ({ dx: walk(t - 0.1), dy: -Math.abs(Math.sin(t * 9 + 1)) * 5 * (walk(t - 0.1) > 2 ? 1 : 0) }) });
mid.live((g, t) => NBX.ring(g, 872, 1245, 120, 150, cl((t - B2 - 1.7) / 0.5), { w: 8 }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'പന്ത്രണ്ടാം നൂറ്റാണ്ട്', 680, 690, cl((t - B1) / 0.8), { size: 62, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.underline(g, 680 - w / 2, 738, w, cl((t - B1 - 0.7) / 0.5), { col: null, w: 6 });
  NBX.ticks(g, 1, 6, t);
}); };
