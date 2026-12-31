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
// The question: from the quarry hill to a platform kilometres away; then two old answers sketched side by side (log rollers, a sledge), each with a question mark.
const S = NBX.scene({ seed: 503 }), B = [0, 0.429, 0.635, 0.778].map(x => x * D), GY = 960;
S.cam([[0, 540, 880, 1.32], [B[1] - 0.5, 556, 885, 1.3], [B[1] + 0.5, 540, 1080, 1.0], [D, 548, 1084, 1.0]]);
const sky = S.layer(0.2), mid = S.layer(1);
sky.wash({ e: [600, 840, 420, 150] }, OCHRE, 0.2, { t0: -1, dur: 0.6 });
mid.wash({ e: [540, GY + 30, 640, 46] }, SAGE, 0.32, { t0: -1, dur: 0.6, blur: 16 });
// the quarry: a worn volcano slope with a statue still lying in the rock
mid.ink(-1.6, 0.4, b => { const hill = [[40, GY], [120, 880], [200, 800], [262, 768], [318, 772], [352, 796], [420, 842], [470, 900], [520, GY]]; b.fill(hill, { col: '#a99f7c', a: 0.9, L: 40 }); b.fill([[262, 768], [318, 772], [352, 796], [420, 842], [470, 900], [520, GY], [400, GY], [380, 880], [330, 820]], { col: '#7d7558', a: 0.55, L: 20 });
  b.curve(hill, { w: 6 }); b.curve([[232, 782], [270, 800], [316, 790]], { w: 3, prof: 'flat' }); b.hatch(110, 850, 150, 90, 10, { dx: 10, dy: 20, col: 'gray' }); b.hatch(380, 850, 100, 90, 8, { dx: -8, dy: 20, col: 'gray' });
  b.fill([[196, 936], [214, 880], [330, 868], [366, 918], [350, 944]], { col: '#5d5646', a: 0.5, L: 14 }); b.poly([[196, 936], [214, 880], [330, 868], [366, 918]], { w: 3.5 });                     // the cut face
  moai(b, 216, 926, 0.2, { lo: true, rot: 1.42, col: '#c6bda6' }); b.line(-200, GY, 1300, GY - 2, { w: 6 }); });
mid.ink(1.1, 1.8, b => moai(b, 850, GY, 0.24, { lo: true }), { ghost: 0.12 });
mid.live((g, t) => { g.save(); const p = cl((t - 0.5) / (B[1] * 0.45)); if (p > 0) { g.strokeStyle = NB.style.accent; g.lineWidth = 6; g.lineCap = 'round'; g.setLineDash([4, 18]); g.beginPath(); for (let i = 0; i <= 40 * p; i++) { const u = i / 40, x = NBX.mix(420, 790, u), y = GY + 34 + Math.sin(u * 7) * 9; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore();
  NBX.arrow(g, [[766, GY + 40], [790, GY + 40], [806, GY + 26]], cl((t - 0.5 - B[1] * 0.45) / 0.2), { w: 6, head: 20 });
  NBX.tag(g, 'ക്വാറി', 420, 716, cl((t - 0.3) / 0.3), { size: 46, to: [330, 790] });
  NBX.tag(g, 'കിലോമീറ്ററുകൾ', 610, 1066, cl((t - B[1] * 0.5) / 0.3) * (1 - cl((t - B[1] + 0.3) / 0.3)), { size: 46, free: true }); });
// answer one: on log rollers
const slide = (t, t0) => 46 * cl((t - t0) / (D - t0));
mid.wash({ e: [300, 1260, 220, 150] }, '#b5835a', 0.2, { t0: B[1] - 0.2, dur: 0.8 }); mid.wash({ e: [785, 1260, 220, 150] }, SLATE, 0.18, { t0: B[2] - 0.2, dur: 0.8 });
mid.ink(B[1] - 0.1, B[1] + 0.3, b => { b.line(80, 1346, 530, 1344, { w: 5 }); b.hatch(90, 1352, 420, 14, 8, { dx: 20, dy: 3, col: 'gray' }); }, { ghost: 0, pen: false });
mid.ink(B[1], B[1] + 0.9, b => moai(b, 150, 1226, 0.48, { lo: true, rot: 1.5708 }), { pivot: [300, 1226], t1: 0, ghost: 0, fn: t => ({ dx: slide(t, B[1] + 0.9), dy: Math.sin(t * 9) * 1.2 }) });
mid.live((g, t) => { const a = cl((t - B[1] - 0.3) / 0.3); if (a <= 0) return; g.save(); g.globalAlpha = a; const dx = slide(t, B[1] + 0.9); for (let i = 0; i < 6; i++) { const x = 150 + i * 62 + dx * 0.5, y = 1322, r = 22; g.fillStyle = '#c99a5c'; g.strokeStyle = NB.style.ink; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.stroke(); g.lineWidth = 2.4; g.beginPath(); g.arc(x, y, r * 0.55, 0, 6.3); g.stroke(); const q = dx * 0.5 / r + i; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(q) * r * 0.9, y + Math.sin(q) * r * 0.9); g.stroke(); } g.restore();
  NBX.tag(g, 'ഉരുട്ടിയോ?', 300, 1402, a, { size: 44, free: true }); });
// answer two: dragged on a sledge
const m2 = { pivot: [730, 1226], t1: 0, ghost: 0, fn: t => ({ dx: -24 + slide(t, B[2] + 0.9) * 0.5 + Math.sin(t * 23) * 0.8 }) };
mid.ink(B[2] - 0.1, B[2] + 0.3, b => { b.line(530, 1346, 1000, 1344, { w: 5 }); for (const y of [1356, 1368]) b.line(540, y, 670, y + 1, { w: 2.6, prof: 'flat', col: 'gray' }); }, { ghost: 0, pen: false });
mid.ink(B[2], B[2] + 0.9, b => { moai(b, 580, 1214, 0.44, { lo: true, rot: 1.5708 });
  b.fill([[560, 1290], [900, 1290], [928, 1270], [936, 1280], [910, 1312], [560, 1312]], { col: '#a9773c', L: 20 }); b.poly([[560, 1290], [900, 1290], [928, 1270], [936, 1280], [910, 1312], [560, 1312], [560, 1290]], { w: 5 }); for (const x of [610, 700, 790, 870]) { b.fill([[x, 1280], [x + 22, 1280], [x + 22, 1296], [x, 1296]], { col: '#8a5a2c', L: 5 }); b.rect(x, 1280, 22, 16, { w: 3 }); } b.line(570, 1326, 920, 1326, { w: 6 }); b.line(570, 1312, 570, 1326, { w: 5 }); b.line(900, 1312, 920, 1326, { w: 5 }); }, m2);
mid.live((g, t) => { const a = cl((t - B[2] - 0.5) / 0.3); if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = '#6b4a2a'; g.lineWidth = 6; g.lineCap = 'round'; const tz = 0.5 + 0.5 * Math.sin(t * 5); g.beginPath(); g.moveTo(932, 1276); g.quadraticCurveTo(980, 1262 + 10 * tz, 1070, 1196); g.stroke(); g.restore(); }, m2);
mid.live((g, t) => NBX.tag(g, 'വലിച്ചിഴച്ചോ?', 700, 1402, cl((t - B[2] - 0.3) / 0.3), { size: 44, free: true }));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  [[420, 1040, 120, -0.12, 0], [545, 1030, 170, 0.05, 0.18], [670, 1040, 120, 0.16, 0.36]].forEach(([x, y, sz, r, d]) => { const u = cl((t - B[3] - d) / 0.3); if (u <= 0) return; g.save(); g.translate(x, y + Math.sin(t * 2.2 + x) * 5); g.rotate(r); g.scale(NBX.back(u), NBX.back(u)); g.font = `800 ${sz}px Baloo, Inter`; g.textAlign = 'center'; g.fillStyle = NB.style.accent; g.fillText('?', 0, 0); g.restore(); });
  NBX.ticks(g, 2, 6, t);
}); };
