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
// The rope test, seen from the front: a replica, a rope to each side, pull left, pull right; the statue rocks from edge to edge and comes forward.
const S = NBX.scene({ seed: 504 }), B = [0, 0.136, 0.408, 0.624, 0.848].map(x => x * D), PX = 540, PY = 1300, SC = 0.8, PD = Math.max(0.9, D * 0.13);
S.cam([[0, 540, 1020, 1.06], [B[2], 540, 1030, 1.0], [D, 540, 1050, 1.04]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
sky.wash({ e: [540, 900, 330, 300] }, OCHRE, 0.2, { t0: -1, dur: 0.6 }); far.ridge(1190, 60, 'rgba(95,127,150,0.3)', { seed: 8, freq: 260, t0: -1 });
mid.wash({ e: [540, PY + 40, 640, 80] }, SAGE, 0.32, { t0: -1, dur: 0.6, blur: 18 });
mid.ink(-0.6, 0.2, b => { NBX.ground(b, -200, 1280, PY + 2, { tufts: 6, stones: 3 }); b.curve([[380, PY + 90], [470, PY + 60], [500, PY + 22]], { w: 2.6, prof: 'flat', col: 'gray', dash: [5, 12] }); b.curve([[700, PY + 90], [610, PY + 60], [580, PY + 22]], { w: 2.6, prof: 'flat', col: 'gray', dash: [5, 12] }); }, { pen: false });
const rock = t => { const u = t - B[3]; if (u <= 0) return 0; return -0.085 * Math.sin(6.2832 * u / PD) * cl(u / 0.25); };
const pose = t => { const r = rock(t), cx = 136 * SC * (r > 0 ? 1 : -1), pr = NBX.eio(cl((t - B[3] - PD * 0.4) / (D - B[3] - PD * 0.4))), st = pr + 0.03 * Math.sin(6.2832 * 2 * (t - B[3]) / PD) * (pr > 0 && pr < 1 ? 1 : 0);
  return { rot: r, dx: cx * (1 - Math.cos(r)), dy: -Math.abs(cx * Math.sin(r)) + 34 * st, s: 1 + 0.1 * st }; };
const at = (lx, ly, t) => { const p = pose(t), c = Math.cos(p.rot), s = Math.sin(p.rot); return [PX + p.dx + (lx * c - ly * s) * p.s * SC, PY + p.dy + (lx * s + ly * c) * p.s * SC]; };
const mm = { pivot: [PX, PY], t1: -1, fn: pose };
mid.live((g, t) => { const p = pose(t); g.fillStyle = 'rgba(50,44,36,0.22)'; g.beginPath(); g.ellipse(PX + 24, PY + 8 + p.dy * 0.6, 150 * SC * p.s, 13, 0, 0, 6.3); g.fill(); });
// pullers: tiny, faceless, two a side
const PL = [[128, 1], [200, 1], [952, -1], [880, -1]], lean = (t, sd) => { const r = rock(t), on = cl((t - B[2] - 0.5) / 0.4); return sd * (-0.1 * on - 1.6 * Math.max(0, -sd * r)); };
const hand = (i, t) => { const [x, sd] = PL[i], a = lean(t, sd), lx = 37 * sd, ly = -74; return [x + lx * Math.cos(a) - ly * Math.sin(a), PY + 6 + lx * Math.sin(a) + ly * Math.cos(a)]; };
PL.forEach(([x, sd], i) => mid.ink(B[2] + 0.1 + i * 0.1, B[2] + 0.5 + i * 0.1, b => NBX.person(b, x, PY + 6, 124, { pose: 'hold', flip: sd < 0 }), { pivot: [x, PY + 6], t1: 0, ghost: 0, pen: false, fn: t => ({ rot: lean(t, sd) }) }));
mid.live((g, t) => { const p = cl((t - B[2]) / 0.7); if (p <= 0) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const sd of [-1, 1]) { const a = at(sd * 92, -545, t), h1 = hand(sd < 0 ? 1 : 3, t), h2 = hand(sd < 0 ? 0 : 2, t), r = rock(t), slack = 70 * cl(1 - Math.max(0, -sd * r) / 0.05) * (t > B[3] ? 1 : 0.5), mx = (a[0] + h1[0]) / 2, my = (a[1] + h1[1]) / 2 + slack;
    for (const [col, w] of [['#3a2c1c', 8], ['#b58a4c', 4]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); const n = 24, e = Math.round(n * p); for (let i = 1; i <= e; i++) { const u = i / n; g.lineTo((1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * mx + u * u * h1[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * my + u * u * h1[1]); } if (p >= 1) { g.lineTo(h2[0], h2[1]); g.lineTo(h2[0] + sd * 60, h2[1] + 50); } g.stroke(); } }
  g.restore(); });
mid.ink(-2.6, 0.3, b => moai(b, PX, PY, SC), mm);
mid.ink(B[2] - 0.1, B[2] + 0.3, b => { b.push(PX, PY, SC); for (const [y, c, w] of [[-558, '#3a2c1c', 15], [-558, '#b58a4c', 8]]) b.curve([[-92, y + 10], [-40, y - 2], [40, y - 2], [92, y + 10]], { w, prof: 'flat', col: c, amp: 0.6 }); for (const x of [-60, -20, 20, 60]) b.line(x - 4, -566, x + 4, -552, { w: 2.4, prof: 'flat', col: '#3a2c1c' }); b.pop(); }, { ...mm, t1: 0, ghost: 0, pen: false });
mid.live((g, t) => { const r = rock(t); for (const sd of [-1, 1]) { const u = Math.max(0, -sd * r) / 0.085; if (u < 0.1) continue; const a = at(sd * 150, -640, t); NBX.arrow(g, [[PX + sd * 70, 760], [PX + sd * 150, 742], [PX + sd * 212, 800]], u, { w: 9, head: 30 }); }
  for (let i = 0; i < 8; i++) { const u = (t - B[3] - PD * (0.5 + i * 0.5)) / 0.5; if (u <= 0 || u >= 1) continue; const sd = i % 2 ? -1 : 1, c = at(sd * 140, 0, t); g.fillStyle = `rgba(120,104,80,${0.45 * (1 - u)})`; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(c[0] + sd * (8 + k * 13) * u * 1.5, c[1] - (6 + k * 8) * u, 9 - k * 1.5, 0, 6.3); g.fill(); } } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'പകർപ്പ്', 815, 730, cl((t - B[1] - 0.25) / 0.3) * (1 - cl((t - B[3] + 0.2) / 0.3)), { size: 54, to: [650, 800] });
  NBX.tag(g, 'കയർ', 270, 960, cl((t - B[2] - 0.6) / 0.3) * (1 - cl((t - B[3] + 0.2) / 0.3)), { size: 50 });
  const r = rock(t), q = t > B[3] ? 1 : 0, fo = 1 - cl((t - B[4] + 0.15) / 0.25);
  NBX.tag(g, 'ഇടത്തോട്ട്', 270, 700, q * cl(0.35 + r / 0.05) * fo, { size: 50 }); NBX.tag(g, 'വലത്തോട്ട്', 810, 700, q * cl(0.35 - r / 0.05) * cl((t - B[3] - PD * 0.4) / 0.2) * fo, { size: 50 });
  NBX.stamp(g, 'നടന്നു!', 760, 690, t, B[4] + 0.2, { size: 66, rot: 0.06 });
  NBX.ticks(g, 3, 6, t);
}); };
