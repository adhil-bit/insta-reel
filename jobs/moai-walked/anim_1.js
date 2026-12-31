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
// Wide: one small island alone on a long horizon; the camera pulls back and a platform of statues is drawn in the foreground, backs to the sea.
const S = NBX.scene({ seed: 502 }), B = [0, 0.172, 0.5, 0.853].map(x => x * D), PY = 1235;
S.cam([[0, 540, 905, 1.5], [B[1], 540, 915, 1.42], [B[2] + 0.5, 540, 1010, 1.0], [D, 550, 1006, 1.0]]);
const sky = S.layer(0.15), mid = S.layer(1);
sky.wash({ e: [760, 800, 140, 120] }, OCHRE, 0.4, { t0: -1, dur: 0.6 });
mid.wash({ r: [-500, 902, 2100, 300] }, SLATE, 0.4, { t0: -1, dur: 0.6, blur: 22 });
mid.ink(-1.5, 0.2, b => { b.line(-500, 902, 1600, 900, { w: 3, prof: 'flat', col: 'gray' });
  const isl = [[330, 902], [372, 880], [420, 842], [452, 838], [488, 866], [540, 876], [600, 858], [640, 822], [672, 820], [706, 850], [742, 884], [780, 902]]; b.fill(isl, { col: '#7d8763', a: 0.9, L: 30 }); b.curve(isl, { w: 5 });
  b.curve([[440, 860], [470, 880], [520, 890]], { w: 2.4, prof: 'flat', col: 'gray' }); b.curve([[650, 842], [680, 870], [730, 890]], { w: 2.4, prof: 'flat', col: 'gray' }); b.hatch(380, 872, 360, 22, 9, { dx: 14, dy: 5, col: 'gray' });
  b.curve([[318, 912], [450, 918], [560, 914], [690, 918], [796, 911]], { w: 3, prof: 'flat', col: 'paper' }); });
mid.live((g, t) => { NBX.water(g, -400, 1500, 915, 1190, t, { n: 30, a: 0.85 }); const a = cl((t - B[1]) / 0.4) * (1 - cl((t - B[2] - 0.3) / 0.5)); NBX.ripples(g, 555, 925, 520, t, { a: a * 0.9, col: 'paper', w: 4 }); NBX.birds(g, t, { n: 3, y: 760, speed: 24, s: 0.7 }); });
// the platform and the row
mid.wash({ r: [-300, PY + 62, 1700, 210] }, SAGE, 0.34, { t0: B[2] - 0.5, dur: 0.8, blur: 18 });
const ROW = [[185, 0.4], [318, 0.47], [452, 0.43], [586, 0.5], [724, 0.44], [858, 0.4]];
mid.ink(B[2] - 0.45, B[2] + 0.2, b => { b.fill([[70, PY], [1010, PY], [1030, PY + 64], [50, PY + 64]], { col: '#a59c88', L: 40 }); b.poly([[50, PY + 64], [70, PY], [1010, PY], [1030, PY + 64]], { w: 6 }); b.line(-300, PY + 64, 1400, PY + 62, { w: 6 });
  for (let i = 0; i < 13; i++) { const x = 96 + i * 72 + (i % 3) * 9; b.line(x, PY + 4, x + (i % 2 ? 6 : -6), PY + 60, { w: 2.6, prof: 'flat', col: i % 2 ? null : 'gray' }); } b.line(64, PY + 30, 1016, PY + 32, { w: 2.4, prof: 'flat', col: 'gray' }); b.hatch(80, PY + 36, 900, 20, 10, { dx: 16, dy: 5, col: 'gray' }); }, { ghost: 0, pen: false });
ROW.forEach(([x, s], i) => mid.ink(B[2] - 0.15 + i * 0.16, B[2] + 0.4 + i * 0.16, b => moai(b, x, PY, s, { lo: true }), { ghost: 0, pen: i === 5 }));
mid.live((g, t) => { ROW.forEach(([x, s], i) => { const a = cl((t - B[2] - 0.4 - i * 0.16) / 0.3); if (a <= 0) return; g.fillStyle = `rgba(50,44,36,${0.2 * a})`; g.beginPath(); g.ellipse(x + 26, PY + 3, 76 * s * 2, 7, 0, 0, 6.3); g.fill(); }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഈസ്റ്റർ ദ്വീപ്', 540, 720, cl((t - 0.15) / 0.3) * (1 - cl((t - B[2] + 0.3) / 0.3)), { size: 56 });
  NBX.roll(g, '900', 540, 775, cl((t - B[2] - 0.2) / 1.0), { size: 170, col: 'accent', font: 'Baloo, Inter' });
  NBX.tag(g, 'മോവായ്', 540, 1385, cl((t - B[3]) / 0.3), { size: 62, lineCol: 'accent' });
  NBX.underline(g, 430, 1420, 220, cl((t - B[3] - 0.4) / 0.4), { single: true });
  NBX.ticks(g, 1, 6, t);
}); };
