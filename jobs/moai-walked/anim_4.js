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
// The numbers, on one long strip of ground: the statue rocks its way along a measured 100 metres, leaving a zig-zag; 18 tally strokes, a 40-minute clock; behind, the old tale as a pale procession.
const S = NBX.scene({ seed: 505 }), B = [0, 0.19, 0.314, 0.482].map(x => x * D), GY = 1200, X0 = 190, X1 = 830, NS = 10, T0 = 0.35, T1 = D * 0.93, LIL = '#b9b2cc';
S.cam([[0, 520, 1010, 1.02], [D, 556, 1010, 1.0]]);
const sky = S.layer(0.2), far = S.layer(0.55), mid = S.layer(1);
sky.wash({ e: [300, 760, 230, 150] }, OCHRE, 0.2, { t0: -0.5, dur: 0.8 }); sky.wash({ e: [760, 760, 170, 150] }, SLATE, 0.16, { t0: B[2] - 0.2, dur: 0.8 });
far.wash({ e: [640, 1070, 360, 110] }, '#77708f', 0.3, { t0: B[3] - 0.2, dur: 1.2, blur: 26 });
far.ridge(1120, 46, 'rgba(84,78,112,0.26)', { seed: 15, freq: 230, t0: -1 });
[[470, 0.19, 0], [620, 0.21, 1.3], [760, 0.19, 2.6]].forEach(([x, s, ph]) => far.ink(B[3] - 0.1, B[3] + 0.5, b => moai(b, x, 1124, s, { lo: true, col: LIL, shade: '#8f88a8' }), { pivot: [x, 1124], t1: 0, ghost: 0, pen: false, fn: t => ({ a: 0.55 * cl((t - B[3]) / 0.8), rot: 0.07 * Math.sin(t * 2.6 + ph), dx: 46 * cl((t - B[3]) / (D - B[3])) }) }));
mid.wash({ r: [-300, GY + 4, 1700, 96] }, SAGE, 0.32, { t0: -1, dur: 0.6, blur: 16 });
mid.ink(-0.6, 0.2, b => { NBX.ground(b, -200, 1280, GY, { tufts: 5, stones: 0, bump: 4 }); b.line(-200, GY + 96, 1300, GY + 94, { w: 3, prof: 'flat', col: 'gray' }); }, { pen: false });
const prog = t => { const k = cl((t - T0) / (T1 - T0)) * NS, i = Math.min(NS - 1, Math.floor(k)), q = k - i; return { k, i, q, x: X0 + (X1 - X0) * (i + NBX.eio(q)) / NS }; };
const zz = i => [X0 - 34 + (X1 - X0) * i / NS, GY + (i % 2 ? 72 : 24)];
mid.live((g, t) => { const p = prog(t); g.save(); g.strokeStyle = '#5b4c3a'; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...zz(0)); for (let i = 1; i <= p.i; i++) g.lineTo(...zz(i)); if (p.k < NS) { const a = zz(p.i), b2 = zz(p.i + 1), q = NBX.eio(p.q); g.lineTo(a[0] + (b2[0] - a[0]) * q, a[1] + (b2[1] - a[1]) * q); } g.stroke();
  g.fillStyle = 'rgba(91,76,58,0.55)'; for (let i = 0; i <= p.i; i++) { const [x, y] = zz(i); g.beginPath(); g.ellipse(x, y, 9, 5, 0, 0, 6.3); g.fill(); } g.restore(); });
const SC = 0.36, wm = { pivot: [X0, GY + 4], t1: -1, boil: false, fn: t => { const p = prog(t), sg = p.i % 2 ? 1 : -1, r = p.k >= NS ? 0 : sg * 0.075 * Math.sin(Math.PI * p.q); return { rot: r, dx: p.x - X0, dy: -Math.abs(136 * SC * Math.sin(r)) }; } };
mid.live((g, t) => { g.fillStyle = 'rgba(50,44,36,0.22)'; g.beginPath(); g.ellipse(prog(t).x + 12, GY + 8, 62, 7, 0, 0, 6.3); g.fill(); });
mid.ink(-2, 0.1, b => moai(b, X0, GY + 4, SC, { lo: true }), wm);
// the measured line
mid.ink(B[1] - 0.15, B[1] + 0.6, b => { const y = GY + 128; b.line(X0 - 34, y, X1 - 34, y, { w: 5, col: 'accent', prof: 'flat' }); b.line(X0 - 34, y - 18, X0 - 34, y + 18, { w: 6, col: 'accent', prof: 'flat' }); b.line(X1 - 34, y - 18, X1 - 34, y + 18, { w: 6, col: 'accent', prof: 'flat' }); for (let i = 1; i < 10; i++) b.line(X0 - 34 + (X1 - X0) * i / 10, y - 8, X0 - 34 + (X1 - X0) * i / 10, y + 8, { w: 3, col: 'accent', prof: 'flat' }); }, { ghost: 0 });
// eighteen tally strokes
mid.ink(0.25, B[1] - 0.05, b => { for (let i = 0; i < 18; i++) { const gI = Math.floor(i / 5), k = i % 5, x = 150 + gI * 74 + k * 11, y = 842; if (k < 4) b.line(x, y, x + 3, y + 44, { w: 4.5 }); else b.line(x - 46, y + 36, x + 2, y + 8, { w: 4.5 }); } });
// forty-minute clock
const CX = 760, CY = 730, CR = 66;
mid.ink(B[2] - 0.15, B[2] + 0.4, b => { b.disc(CX, CY, CR, { col: '#fbf7ee', L: 20 }); b.circle(CX, CY, CR, { w: 6 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.line(CX + Math.cos(a) * (CR - 12), CY + Math.sin(a) * (CR - 12), CX + Math.cos(a) * (CR - 4), CY + Math.sin(a) * (CR - 4), { w: i % 3 ? 2.4 : 4.5, prof: 'flat' }); } b.line(CX - 14, CY - CR - 6, CX + 14, CY - CR - 6, { w: 6, prof: 'flat' }); }, { ghost: 0, pen: false });
mid.live((g, t) => { const a = cl((t - B[2] - 0.2) / 0.2); if (a <= 0) return; const sw = NBX.eio(cl((t - B[2] - 0.3) / 1.3)) * 6.2832 * 40 / 60; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(194,65,45,0.3)'; g.beginPath(); g.moveTo(CX, CY); g.arc(CX, CY, CR - 14, -Math.PI / 2, -Math.PI / 2 + sw); g.closePath(); g.fill(); g.strokeStyle = NB.style.ink; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + Math.cos(sw - Math.PI / 2) * (CR - 18), CY + Math.sin(sw - Math.PI / 2) * (CR - 18)); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX, CY - CR + 30); g.stroke(); g.fillStyle = NB.style.ink; g.beginPath(); g.arc(CX, CY, 7, 0, 6.3); g.fill(); g.restore(); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '18', 250, 815, cl((t - 0.15) / 0.9), { size: 180, col: 'accent', font: 'Baloo, Inter' });
  NBX.tag(g, 'പേർ', 440, 760, cl((t - 0.8) / 0.3), { size: 54 });
  NBX.roll(g, '100 മീറ്റർ', 500, 1404, cl((t - B[1] - 0.1) / 0.8), { size: 62, font: 'Baloo, Noto' });
  NBX.roll(g, '40 മിനിറ്റ്', 745, 872, cl((t - B[2] - 0.2) / 0.8), { size: 52, font: 'Baloo, Noto' });
  const ta = cl((t - B[3] - 0.7) / 0.3); NBX.tag(g, 'വെറും കഥ', 600, 922, ta, { size: 54, rot: -0.02 });
  const sk = NBX.eio(cl((t - D * 0.78) / 0.35)); if (sk > 0) { g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(462, 920); g.lineTo(462 + 276 * sk, 920 - 12 * sk); g.stroke(); g.restore(); }
  NBX.ticks(g, 4, 6, t);
}); };
