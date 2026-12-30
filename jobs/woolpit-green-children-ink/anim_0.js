// HOOK · cutaway of the wolf pit in a wheat field, two small green children at its edge, the village behind. Cover is complete at t = 0.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#5f8f58', GY = 1130, B1 = D * 0.145, B2 = D * 0.482, B3 = D * 0.682;
function kid(b, x, y, h, o = {}) { const sk = o.skin ?? SAGE; b.push(x, y, h / 300, 0, o.flip ? -1 : 1);
  b.line(-16, -80, -18, -4, { w: 15, col: sk, prof: 'flat' }); b.line(16, -80, 19, -4, { w: 15, col: sk, prof: 'flat' }); b.line(-18, -2, -2, -2, { w: 7, col: sk, prof: 'tip' }); b.line(19, -2, 35, -2, { w: 7, col: sk, prof: 'tip' });
  b.curve([[-30, -228], [-44, -172], [-40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 }); b.curve([[30, -228], [44, -172], [40, -124]], { w: 13, col: sk, prof: 'root', amp: .8 });
  const tn = o.girl ? [[-30, -240], [30, -240], [58, -58], [-58, -58]] : [[-32, -240], [32, -240], [42, -92], [-42, -92]]; b.fill(tn, { col: '#f4ecd8', L: 30 }); b.poly([...tn, tn[0]], { w: 4.5 }); b.line(-36, -150, 36, -150, { w: 3, prof: 'flat' }); b.line(4, -146, 10, o.girl ? -62 : -96, { w: 2.4, prof: 'flat', col: 'gray' });
  if (o.girl) { b.disc(0, -280, 31, { L: 10 }); b.fill([[-31, -282], [31, -282], [37, -206], [-37, -206]], { L: 10 }); } else b.disc(0, -282, 29, { L: 10 }, 23);
  b.disc(0, -266, 25, { col: sk, L: 12 }, 27); b.pop(); }
function wheat(b, x, y, h, n, sp = 13) { for (let i = 0; i < n; i++) { const sx = x + (i - (n - 1) / 2) * sp + (b.R() - .5) * 8, ln = (b.R() - .5) * 34, hh = h * (.82 + b.R() * .3), tx = sx + ln, ty = y - hh;
  b.curve([[sx, y], [sx + ln * .25, y - hh * .55], [tx, ty]], { w: 3.2, col: '#7a5f28', prof: 'root', amp: .6 }); b.push(tx, ty, 1, Math.atan2(ln * .75, hh * .45)); b.disc(0, -20, 7.5, { col: '#c9993a', L: 3 }, 24);
  b.line(0, -40, 0, -62, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.line(-5, -30, -12, -52, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.line(5, -30, 12, -52, { w: 2, col: '#7a5f28', prof: 'flat', amp: .3 }); b.pop(); } }
function cottage(b, x, y, s) { b.push(x, y, s); b.box(-70, -84, 140, 84, { col: '#efe6d2', L: 20 }); b.rect(-70, -84, 140, 84, { w: 5 }); const th = [[-94, -76], [-52, -158], [52, -158], [94, -76]]; b.fill(th, { col: '#b3935a', L: 20 }); b.poly([...th, th[0]], { w: 5.5 });
  for (let i = 0; i < 7; i++) b.line(-66 + i * 22, -84, -40 + i * 14, -150, { w: 2, prof: 'flat', col: 'gray', amp: .4 }); b.box(-14, -54, 28, 54, { L: 6 }); b.box(30, -58, 22, 20, { L: 4 }); b.box(-56, -58, 22, 20, { L: 4 }); b.box(26, -182, 20, 30, { L: 4 }); b.pop(); }
const S = NBX.scene({ seed: 81 });
S.cam([[0, 560, 1035, 1.08], [B1, 555, 1040, 1.1], [B2, 660, 1062, 1.17], [D, 685, 1068, 1.21]]);
const sky = S.layer(0.15), far = S.layer(0.5), mid = S.layer(1);
sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 720, speed: 26 }));
far.wash({ e: [200, 960, 300, 130] }, NB.GOLD, 0.26, { t0: -1, dur: 0.6 });
far.ridge(1060, 70, 'rgba(70,100,80,0.26)', { seed: 7, t0: -1, freq: 230 });
far.ink(-1.5, -0.05, b => { cottage(b, -30, 1080, 0.7); cottage(b, 130, 1078, 0.95); cottage(b, 318, 1082, 0.72); }, { pen: false });
far.live((g, t) => { NBX.steam(g, 158, 890, 0.8, t, { n: 2, a: 0.7 }); NBX.steam(g, 338, 940, 0.6, t + 1, { n: 2, a: 0.6 }); });
mid.wash({ r: [-300, GY - 150, 640, 150] }, NB.GOLD, 0.3, { t0: -1, dur: 0.5, blur: 18 }); mid.wash({ r: [700, GY - 150, 700, 150] }, NB.GOLD, 0.3, { t0: -1, dur: 0.5, blur: 18 });
mid.wash({ r: [-300, GY + 8, 1800, 420] }, NB.BROWN, 0.38, { t0: -1, dur: 0.5, blur: 20 });
mid.wash({ p: [[372, GY + 4], [398, 1374], [650, 1374], [684, GY + 4]] }, '#39404c', 0.42, { t0: -1, dur: 0.5, blur: 10 });
mid.wash({ e: [835, 1000, 150, 200] }, NB.GREEN, 0.34, { t0: -1, dur: 0.5 });
mid.wash({ e: [835, 990, 290, 300] }, NB.GREEN, 0.3, { t0: B2, dur: 1.1 });
for (const [x, n, h, ph] of [[-90, 9, 190, 0], [40, 9, 205, 1], [170, 9, 190, 2], [290, 7, 200, 3], [750, 6, 195, 1.5], [960, 8, 200, 2.5], [1080, 9, 190, 0.5], [1200, 9, 205, 3.5]])
  mid.ink(-1.4, -0.05, b => wheat(b, x, GY + 2, h, n), { pivot: [x, GY], sway: 0.022, hz: 0.38, phase: ph, pen: false, boil: false });
mid.ink(-2, -0.05, b => { b.curve([[-300, GY + 4], [100, GY], [362, GY + 4]], { w: 7 }); b.curve([[362, GY + 4], [376, 1250], [392, 1352], [420, 1378], [630, 1378], [656, 1352], [672, 1250], [690, GY + 4]], { w: 7 }); b.curve([[690, GY + 4], [950, GY], [1400, GY + 5]], { w: 7 });
  b.hatch(-200, 1180, 520, 200, 15, { dx: 14, dy: 5, col: 'gray' }); b.hatch(740, 1180, 560, 200, 15, { dx: 14, dy: 5, col: 'gray' }); for (let i = 0; i < 9; i++) b.arc(-120 + b.R() * 1300, 1300 + b.R() * 90, 9 + b.R() * 10, 0, 6.28, { w: 2.6, col: 'gray', prof: 'flat' }, 7);
  for (const [x, y, d] of [[384, 1200, 1], [392, 1290, 1], [668, 1210, -1], [660, 1300, -1]]) b.curve([[x, y], [x + d * 26, y + 8], [x + d * 44, y + 30]], { w: 3, prof: 'tip', col: 'gray' });   // roots in the pit wall
  for (let i = 0; i < 5; i++) b.line(440 + i * 42, 1376, 432 + i * 42, 1330 - (i % 2) * 20, { w: 5, prof: 'tip', col: '#5b4630' }); }, { pen: false });
mid.ink(-1.6, -0.05, b => kid(b, 790, GY + 2, 232, { girl: true }), { pivot: [790, GY], breathe: 0.012, hz: 0.42 });
mid.ink(-1.5, -0.05, b => kid(b, 888, GY + 3, 204, { flip: true }), { pivot: [888, GY], breathe: 0.012, hz: 0.38, phase: 1.3 });
mid.live((g, t) => {                                                    // branches that hid the pit: three fall in at beat 1
  const ST = [[350, 706, -0.02, 0], [366, 610, 0.05, 1], [430, 700, -0.04, 1], [352, 560, 0.03, 0], [470, 716, 0.02, 1]]; g.lineCap = 'round';
  ST.forEach(([x0, x1, r, f], i) => { const u = f ? cl((t - B1 - i * 0.09) / 0.55) : 0, e = u * u, cx = (x0 + x1) / 2 + (f ? (500 - (x0 + x1) / 2) * e * 0.5 : 0), cy = GY - 8 - i * 3 + e * (236 - i * 9), len = (x1 - x0) / 2 * (f ? 1 - e * 0.45 : 1), ang = r + (f ? e * (i % 2 ? 1.1 : -0.9) : 0);
    g.strokeStyle = i % 2 ? '#5b4630' : '#3a2e22'; g.lineWidth = 9 - (i % 2) * 2; g.beginPath(); g.moveTo(cx - Math.cos(ang) * len, cy - Math.sin(ang) * len); g.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len); g.stroke(); });
  const du = cl((t - B1 - 0.5) / 0.9); if (du > 0 && du < 1) { g.fillStyle = 'rgba(90,70,50,0.35)'; for (let i = 0; i < 6; i++) { g.globalAlpha = (1 - du) * 0.8; g.beginPath(); g.arc(430 + i * 40, 1350 - du * (40 + i * 9), 14 + du * 22, 0, 6.3); g.fill(); } g.globalAlpha = 1; }
  NBX.pulse(g, 835, 1010, 230, t, { col: '#6c8f4e', a: cl((t - B2) / 0.3) * 0.8, speed: 0.5, w: 7, squash: 1.15 });
  NBX.ring(g, 838, 1000, 135, 180, cl((t - B2 - 0.15) / 0.5), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.arrow(g, [[250, 800], [380, 830], [440, 1010]], cl((t - B1) / 0.5) * (1 - cl((t - B2) / 0.3)), { w: 9, head: 34 });
  NBX.tag(g, 'പച്ച തൊലി', 770, 680, cl((t - B2 - 0.25) / 0.3), { size: 58, lineCol: 'accent' });
  NBX.stamp(g, 'ആരായിരുന്നു?', 350, 725, t, B3 + 0.15, { size: 54, rot: -0.07 });
  NBX.ticks(g, 0, 6, t);
}); };
