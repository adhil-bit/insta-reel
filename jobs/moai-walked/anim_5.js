NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const STONE = '#b7ae9b', STONE_D = '#857d6c', STONE_L = '#d3ccba', SOCK = '#4b453b', SLATE = '#5f7f96', SAGE = '#8fa07a', OCHRE = '#d9a23a';
const mir = p => p.map(([x, y]) => [-x, y]);
// carved stone statue, front view. (x, y) = centre of the base, about 630 units tall at s = 1. o.lo = small and far (less detail)
function moai(b, x, y, s = 1, o = {}) { const lo = o.lo, k = lo ? 1.5 : 1; b.push(x, y, s, o.rot || 0); const hy = v => v < -362 ? -362 + (v + 362) * 1.22 : v, q = p => p.map(([px, py]) => [px, hy(py)]);
  const bb = { fill: (p, oo) => b.fill(q(p), oo), poly: (p, oo) => b.poly(q(p), oo), curve: (p, oo) => b.curve(q(p), oo), line: (x1, y1, x2, y2, oo) => b.line(x1, hy(y1), x2, hy(y2), oo), arc: (cx, cy, rx, a0, a1, oo, ry) => b.arc(cx, hy(cy), rx, a0, a1, oo, ry), hatch: (hx, hy0, hw, hh, n, oo) => b.hatch(hx, hy(hy0), hw, hy(hy0 + hh) - hy(hy0), n, oo) };
  const half = [[-60, 8], [-136, 0], [-150, -60], [-152, -250], [-128, -306], [-62, -338], [-58, -362], [-70, -384], [-84, -452], [-88, -540], [-80, -600], [-70, -628]], body = [...half, ...mir(half).reverse()];
  bb.fill(body, { col: o.col ?? STONE, L: lo ? 30 : 120 });
  bb.fill([[36, -628], [70, -628], [80, -600], [88, -540], [84, -452], [70, -384], [58, -362], [62, -338], [128, -306], [152, -250], [150, -60], [136, 0], [60, 8], [78, -200], [64, -320], [30, -372], [52, -470]], { col: o.shade ?? STONE_D, a: 0.55, L: 30 });
  for (const f of [1, -1]) { const e = [[-88, -546], [-106, -540], [-109, -432], [-93, -408], [-84, -452]].map(([px, py]) => [px * f, py]); bb.fill(e, { col: f > 0 ? (o.col ?? STONE) : (o.shade ?? STONE_D), L: 10 }); bb.poly([...e], { w: 5 * k }); if (!lo) bb.line(-97 * f, -528, -98 * f, -440, { w: 2.6, prof: 'flat', col: 'gray' }); }
  bb.poly([...body, body[0]], { w: 6 * k });
  bb.fill([[-58, -362], [-40, -354], [0, -349], [40, -354], [58, -362], [62, -338], [0, -328], [-62, -338]], { col: SOCK, a: 0.55, L: 10 });                 // shadow under the chin
  bb.curve([[-70, -384], [-40, -356], [0, -350], [40, -356], [70, -384]], { w: 5 * k });
  bb.fill([[-87, -550], [0, -558], [87, -550], [85, -528], [22, -534], [0, -524], [-22, -534], [-85, -528]], { col: STONE_L, a: 0.45, L: 14 });                          // heavy brow
  for (const f of [1, -1]) bb.fill([[-83 * f, -528], [-16 * f, -534], [-15 * f, -512], [-40 * f, -500], [-78 * f, -504]], { col: SOCK, a: 0.62, L: 10 });                        // deep sockets, in shadow
  bb.curve([[-87, -528], [-22, -535], [0, -524], [22, -535], [87, -528]], { w: 6 * k }); if (!lo) bb.curve([[-84, -552], [0, -560], [84, -552]], { w: 2.6, prof: 'flat', col: 'gray' });
  bb.fill([[-11, -530], [11, -530], [17, -462], [35, -430], [30, -414], [0, -406], [-30, -414], [-35, -430], [-17, -462]], { col: STONE_L, L: 12 });         // long nose
  for (const f of [1, -1]) bb.curve([[-11 * f, -528], [-17 * f, -462], [-36 * f, -430], [-31 * f, -414], [-10 * f, -409]], { w: 4.5 * k });
  bb.line(-9, -409, 9, -409, { w: 3 * k, prof: 'flat' });
  bb.fill([[-44, -393], [0, -399], [44, -393], [40, -377], [0, -372], [-40, -377]], { col: STONE_L, L: 8 });                                                  // thin, pressed lips
  bb.curve([[-46, -391], [0, -399], [46, -391]], { w: 4.5 * k }); bb.line(-40, -385, 40, -385, { w: 3.4 * k, prof: 'flat' }); if (!lo) bb.curve([[-38, -376], [0, -371], [38, -376]], { w: 2.6, prof: 'flat' });
  if (!lo) { for (const f of [1, -1]) { bb.curve([[-40 * f, -424], [-62 * f, -402], [-64 * f, -384]], { w: 2.6, prof: 'flat', col: 'gray' }); bb.arc(-60 * f, -236, 9, 0, 6.28, { w: 2.4, prof: 'flat', col: 'gray' }); }
    bb.curve([[-112, -300], [-42, -318], [0, -306], [42, -318], [112, -300]], { w: 4 });
    for (const f of [1, -1]) { bb.curve([[-118 * f, -292], [-126 * f, -200], [-124 * f, -112]], { w: 4 }); bb.curve([[-124 * f, -112], [-92 * f, -86], [-26 * f, -80]], { w: 4 }); for (const yy of [-98, -66]) bb.line(-104 * f, yy, -22 * f, yy + 4, { w: 2.6, prof: 'flat' }); bb.curve([[-150 * f, -56], [-112 * f, -50], [-22 * f, -50]], { w: 2.6, prof: 'flat', col: 'gray' }); }
    bb.arc(0, -128, 8, 0, 6.28, { w: 2.6, prof: 'flat' }, 10);
    bb.hatch(62, -610, 16, 200, 9, { dx: 12, dy: 16, col: 'gray' }); bb.hatch(86, -290, 46, 270, 16, { dx: 14, dy: 18, col: 'gray' }); bb.hatch(-70, -610, 60, 40, 4, { dx: 16, dy: 4, col: 'gray' });
    for (const [px, py, r] of [[-104, -180, 7], [-60, -30, 9], [30, -180, 6], [-118, -40, 6], [40, -590, 6], [-50, -470, 5], [96, -150, 8]]) bb.arc(px, py, r, 0.4, 3.6, { w: 2.4, prof: 'flat', col: 'gray' }, r * 0.7);
    bb.curve([[-130, 14], [0, 22], [130, 14]], { w: 3, prof: 'flat', col: 'gray' }); }
  else { bb.line(-112, -296, -122, -110, { w: 3.5, prof: 'flat' }); bb.line(112, -296, 122, -110, { w: 3.5, prof: 'flat' }); bb.line(-122, -100, -30, -84, { w: 3.5, prof: 'flat' }); bb.line(122, -100, 30, -84, { w: 3.5, prof: 'flat' }); }
  b.pop(); }
// Closing question: one weathered head in profile, buried to the shoulders, looking out over the sea toward the question. Pull-back camera.
const S = NBX.scene({ seed: 506 }), B1 = D * 0.793, OX = 815, OY = 1392;
S.cam([[0, 600, 1060, 1.12], [D, 545, 1030, 1.0]]);
const sky = S.layer(0.15), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [330, 1130, 190, 170] }, OCHRE, 0.42, { t0: -1, dur: 0.6 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 980, speed: 22, s: 0.8 }));
far.wash({ r: [-300, 1236, 1700, 110] }, SLATE, 0.42, { t0: -1, dur: 0.6, blur: 14 });
far.ink(-1, 0, b => b.line(-300, 1236, 1500, 1234, { w: 3, prof: 'flat', col: 'gray' }), { pen: false });
far.live((g, t) => NBX.water(g, -200, 1300, 1246, 1330, t, { n: 14, a: 0.85 }));
mid.wash({ e: [600, 1420, 700, 70] }, SAGE, 0.34, { t0: -1, dur: 0.6, blur: 18 });
mid.ink(-2.6, 0.5, b => { b.push(OX, OY, 1.04);
  const pr = [[150, 0], [112, -40], [72, -110], [88, -300], [86, -560], [62, -604], [-88, -604], [-100, -590], [-108, -520], [-130, -492], [-131, -470], [-96, -452], [-92, -428], [-106, -416], [-130, -360], [-162, -300], [-170, -284], [-150, -270], [-120, -268], [-118, -250], [-141, -238], [-143, -227], [-122, -221], [-139, -211], [-135, -197], [-116, -186], [-133, -160], [-125, -130], [-96, -117], [-40, -110], [-46, -60], [-96, -28], [-150, 0]];
  b.fill(pr, { col: STONE, L: 160 }); b.fill([[62, -604], [86, -560], [88, -300], [72, -110], [112, -40], [150, 0], [40, 0], [10, -110], [30, -300], [20, -560], [10, -604]], { col: STONE_D, a: 0.5, L: 40 });
  b.fill([[-131, -472], [-60, -478], [-54, -444], [-92, -428], [-96, -452]], { col: SOCK, a: 0.7, L: 12 });                                             // the socket, in the shadow of the brow
  b.fill([[-96, -117], [-40, -110], [-46, -60], [-70, -44], [-64, -96]], { col: SOCK, a: 0.45, L: 10 });
  b.poly(pr, { w: 7 });
  b.curve([[-130, -490], [-80, -500], [-30, -498], [8, -476]], { w: 5 }); b.curve([[-92, -428], [-70, -436], [-54, -446]], { w: 3, prof: 'flat' });
  b.curve([[-150, -272], [-136, -290], [-124, -280], [-120, -268]], { w: 4 }); b.line(-143, -227, -92, -224, { w: 4 }); b.curve([[-112, -262], [-96, -240], [-98, -206]], { w: 2.6, prof: 'flat', col: 'gray' });
  b.curve([[-70, -124], [-10, -160], [10, -236]], { w: 4.5 });                                                                                          // the jaw
  const ear = [[6, -486], [40, -492], [50, -470], [50, -262], [34, -236], [10, -250]]; b.fill(ear, { col: STONE_L, a: 0.7, L: 14 }); b.poly([...ear, ear[0]], { w: 5 }); b.curve([[24, -470], [30, -360], [26, -262]], { w: 2.6, prof: 'flat' }); b.arc(30, -262, 9, 0, 6.28, { w: 2.4, prof: 'flat' });
  b.hatch(40, -590, 34, 460, 22, { dx: 12, dy: 18, col: 'gray' }); b.hatch(-86, -590, 120, 50, 7, { dx: 18, dy: 5, col: 'gray' }); b.hatch(-60, -400, 50, 150, 8, { dx: 10, dy: 16, col: 'gray' }); b.hatch(40, -100, 70, 80, 8, { dx: 12, dy: 16, col: 'gray' });
  for (const [x, y, r] of [[-60, -540, 7], [-20, -330, 8], [-84, -340, 5], [0, -80, 8], [66, -200, 6], [-40, -200, 6], [60, -520, 7], [-100, -150, 5]]) b.arc(x, y, r, 0.4, 3.6, { w: 2.4, prof: 'flat', col: 'gray' }, r * 0.7);
  b.fill([[-70, -604], [-40, -612], [10, -606], [-10, -596], [-60, -596]], { col: '#8d9a62', a: 0.7, L: 8 }); b.fill([[60, -330], [84, -350], [88, -300], [70, -286]], { col: '#8d9a62', a: 0.6, L: 8 });   // lichen
  b.pop(); });
mid.ink(-0.8, 0.3, b => { NBX.ground(b, -200, 1280, OY + 2, { tufts: 9, stones: 4 }); for (const x of [600, 640, 900, 930]) for (const d of [-9, 0, 9]) b.curve([[x + d * 0.4, OY + 2], [x + d * 0.8, OY - 22], [x + d * 1.7, OY - 40]], { w: 3, prof: 'tip', amp: 0.5 }); }, { pen: false });
mid.live((g, t) => { NBX.bubbles(g, [{ x: 200, y: 990, w: 320, h: 92, t0: B1 - 0.5, side: 'l', text: 'കമന്റിൽ പറയൂ', size: 44 }, { x: 300, y: 1104, w: 190, h: 78, t0: B1 + 0.2, typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.write(g, 'നിങ്ങൾക്കും', 370, 730, cl((t - 0.3) / 0.6), { size: 64, font: 'Baloo, Noto', weight: 800 });
  const w = NBX.write(g, 'അറിയാമോ?   ', 392, 820, cl((t - 0.9) / 0.6), { size: 76, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.underline(g, 180, 856, 380, cl((t - 1.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
