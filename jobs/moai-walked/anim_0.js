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
const S = NBX.scene({ seed: 501 }), B1 = D * 0.331, B2 = D * 0.532, B3 = D * 0.856;
S.cam([[0, 540, 1040, 1.0], [B1, 548, 1045, 1.03, 'out'], [D, 560, 1050, 1.06]]);
const sky = S.layer(0.15), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [800, 1010, 170, 150] }, OCHRE, 0.42, { t0: -1, dur: 0.6 }); sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 660, speed: 26 }));
far.wash({ r: [-300, 1096, 1700, 80] }, SLATE, 0.42, { t0: -1, dur: 0.6, blur: 14 });
far.ink(-1.2, 0, b => { b.line(-300, 1096, 1400, 1094, { w: 3, prof: 'flat', col: 'gray' }); b.fill([[-300, 1100], [-300, 1040], [-120, 1030], [20, 1052], [110, 1090], [150, 1100]], { col: '#6f7a5e', a: 0.75, smooth: false, L: 20 }); b.curve([[-300, 1040], [-120, 1030], [20, 1052], [110, 1090], [150, 1100]], { w: 4 }); }, { pen: false });
far.live((g, t) => NBX.water(g, -200, 1300, 1104, 1168, t, { n: 12, a: 0.8 }));
mid.wash({ e: [560, 1330, 620, 130] }, SAGE, 0.3, { t0: -1, dur: 0.6, blur: 26 });
mid.ink(-0.8, 0, b => NBX.ground(b, -200, 1280, 1412, { tufts: 7, stones: 4 }), { pen: false });
// the track it left: a zig-zag from the horizon down to the base
const NBXell = (cx, cy, rx, ry) => { const p = []; for (let i = 0; i < 16; i++) p.push([cx + Math.cos(i / 16 * 6.283) * rx, cy + Math.sin(i / 16 * 6.283) * ry]); return p; };
const TR = []; for (let i = 0; i <= 11; i++) { const u = i / 11, e = u * u * 0.55 + u * 0.45, x = NBX.mix(1030, 500, e), y = NBX.mix(1120, 1404, e), a = (10 + 50 * e) * (i % 2 ? 1 : -1); TR.push([x + a * 0.8, y + a * 0.3]); }
mid.ink(B2 - 0.1, B2 + 1.3, b => { b.curve(TR.map(([x, y], i) => [x - (i % 2 ? 1 : -1) * (6 + i * 3), y]), { w: 2.6, prof: 'flat', col: 'gray', dash: [6, 12] });
  TR.forEach(([x, y], i) => { const r = 12 + i * 4.6, f = i % 2 ? 1 : -1; b.fill(NBXell(x, y, r, r * 0.3), { col: '#7a6a52', a: 0.13, L: 6 }); b.arc(x, y, r, f > 0 ? -0.2 : 1.0, f > 0 ? 2.2 : 3.4, { w: 3.5 + i * 0.35, col: '#5b4c3a' }, r * 0.3); for (let k = 0; k < 3; k++) b.line(x - f * r * (0.2 + k * 0.3), y - r * 0.1, x - f * r * (0.5 + k * 0.3), y - r * 0.34 - 4, { w: 2.2, prof: 'flat', col: 'gray' }); }); }, { ghost: 0 });
// the statue: rocks from corner to corner and comes forward
const PX = 340, PY = 1410, SC = 1.1, NS = 5, T0 = B2 + 0.25, STEP = (D - 0.15 - T0) / NS;
const walk = t => { const k = cl((t - T0) / STEP, 0, NS), i = Math.min(NS - 1, Math.floor(k)), q = k - i, sg = i % 2 ? 1 : -1, r = (k >= NS ? 0 : sg * 0.06 * Math.sin(Math.PI * q)), cx = 136 * SC * sg, pr = (i + NBX.eio(q)) / NS;
  return { rot: r, dx: cx * (1 - Math.cos(r)) + 44 * pr, dy: -cx * Math.sin(r) + 3 * pr, s: 0.97 + 0.05 * pr }; };
mid.wash({ e: [PX + 30, PY + 8, 210, 26] }, '#3a342c', 0.3, { t0: -1, dur: 0.5, blur: 10 });
mid.ink(-3.2, 0, b => moai(b, PX, PY, SC), { pivot: [PX, PY], t1: -1, fn: walk });
// no wheel, no machine
const icoA = t => cl((t - B1 + 0.3) / 0.2) * (1 - cl((t - B2 + 0.15) / 0.3));
mid.ink(B1 - 0.3, B1 + 0.5, b => { const wx = 650, gx = 830, cy = 960; b.disc(wx, cy, 66, { col: '#b5835a', a: 0.5, L: 20 }); b.circle(wx, cy, 66, { w: 7 }); b.circle(wx, cy, 52, { w: 3, prof: 'flat' }); b.disc(wx, cy, 13, { L: 5 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.2; b.line(wx + Math.cos(a) * 13, cy + Math.sin(a) * 13, wx + Math.cos(a) * 52, cy + Math.sin(a) * 52, { w: 4, prof: 'flat' }); }
  const gp = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; for (const [da, r] of [[-0.09, 50], [-0.06, 68], [0.06, 68], [0.09, 50]]) gp.push([gx + Math.cos(a + da + 0.13) * r, cy + Math.sin(a + da + 0.13) * r]); } b.fill(gp, { col: '#8c9399', a: 0.6, L: 20 }); b.poly([...gp, gp[0]], { w: 5 }); b.circle(gx, cy, 22, { w: 5 }); },
  { pivot: [740, 960], t1: 0, ghost: 0, fn: t => ({ a: icoA(t) }) });
mid.live((g, t) => { const a = icoA(t); if (a <= 0) return; g.globalAlpha = a; NBX.cross(g, 650, 960, 60, cl((t - B1 - 0.45) / 0.3), { w: 13 }); NBX.cross(g, 830, 960, 60, cl((t - B1 - (B2 - B1) * 0.6) / 0.3), { w: 13 }); });
mid.live((g, t) => { for (let i = 0; i < 5; i++) { const u = (t - T0 - i * STEP - STEP * 0.85) / 0.5; if (u <= 0 || u >= 1) continue; const w = walk(t), x = PX + w.dx + (i % 2 ? 150 : -150), y = PY + 4; g.fillStyle = `rgba(120,104,80,${0.4 * (1 - u)})`; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x + (i % 2 ? 1 : -1) * (10 + k * 14) * u * 1.6, y - (8 + k * 9) * u, 9 - k * 1.5, 0, 6.3); g.fill(); } } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '4,000+ kg', 705, 790, cl((t - 0.25) / 1.1), { size: 72, font: 'Baloo, Inter' });
  NBX.underline(g, 540, 812, 330, cl((t - 1.3) / 0.4), { single: true, w: 7 });
  NBX.stamp(g, 'നടന്നു!', 735, 950, t, B2 + (B3 - B2) * 0.5, { size: 70, rot: -0.07 });
  NBX.write(g, '?', 800, 1385, cl((t - B3) / 0.3), { size: 220, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };
