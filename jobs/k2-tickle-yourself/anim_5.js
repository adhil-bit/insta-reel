// Close: the feather, large and diagonal, works as a quill and writes one big question mark. A red stamp says don't tell; a paper tag on a string swings in for the friend.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.413, B2 = D * 0.596;
const cl0 = NBX.cl; const TER = '#b5623a', SLATE = '#6f8796', SKIN = '#ecd3b6', INK = '#1b1b1b', PAPER = '#f3ecdc', FEA = '#9fb4c0';
const TOES = [[-80, -566, 35, 46], [-20, -578, 24, 34], [30, -562, 22, 30], [74, -534, 20, 27], [110, -496, 18, 23]];
function soleBody(b, x, y, s, o = {}) {     // bare foot seen from the sole, toes up, heel at (x, y). Plain line, faint wash. Toes come from soleToes.
  b.push(x, y, s, o.rot || 0, o.flip ? -1 : 1);
  const P = [[-30, 6], [-70, -24], [-84, -90], [-74, -170], [-44, -250], [-40, -330], [-84, -400], [-116, -450], [-108, -500], [-50, -520], [24, -512], [80, -488], [114, -450], [126, -390], [118, -290], [104, -190], [92, -100], [70, -30], [24, 6]];
  b.fill(P, { col: o.col ?? SKIN, smooth: true, L: 120, a: o.fa ?? 0.5 }); b.loop(P, { w: o.w ?? 6 });
  b.curve([[-98, -434], [-30, -466], [40, -460], [104, -424]], { w: 2.6, prof: 'flat', col: 'gray' }); b.curve([[-30, -330], [-12, -270], [-26, -210]], { w: 2.6, prof: 'flat', col: 'gray' }); b.curve([[-48, -60], [-4, -84], [46, -66]], { w: 2.6, prof: 'flat', col: 'gray' });
  b.curve([[60, -330], [72, -280], [68, -230]], { w: 2.2, prof: 'flat', col: 'pale' });
  const A = { mid: b.pt(10, -280), arch: b.pt(-56, -280), ball: b.pt(0, -440), top: b.pt(0, -600) }; b.pop(); return A; }
function soleToes(b, x, y, s, wig = 0, t = 0, o = {}) {   // wig 0..1: toes curl and splay as if tickled
  b.push(x, y, s, o.rot || 0, o.flip ? -1 : 1);
  TOES.forEach(([tx, ty, rx, ry], i) => { const w = wig * Math.sin(t * 17 + i * 1.9), cx = tx + w * 7 + wig * (i - 1.6) * 7, cy = ty + wig * (10 + 6 * Math.sin(t * 13 + i)), pts = []; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry * (1 - 0.14 * wig)]); }
    b.push(cx, cy, 1, w * 0.22); b.pop(); b.fill(pts, { col: o.col ?? SKIN, smooth: true, a: o.fa ?? 0.5 }); b.loop(pts, { w: o.w ?? 5, amp: 0.8 }); });
  b.pop(); }
function hand(b, x, y, s, o = {}) {        // a hand from the wrist, fingers to the right. kind 'point' (one finger out) or 'pinch' (holding something at .grip). (x, y) = wrist centre
  b.push(x, y, s, o.rot || 0, 1); if (o.flip) b.push(0, 0, 1, 0, -1); const sl = o.sleeve ?? TER;
  const P = o.kind === 'pinch' ? [[-150, -48], [-40, -56], [40, -58], [112, -40], [152, -6], [156, 14], [140, 24], [150, 34], [138, 48], [92, 52], [62, 66], [20, 76], [-40, 72], [-84, 58], [-150, 46]]
    : [[-150, -48], [-40, -54], [36, -56], [150, -48], [204, -40], [214, -26], [204, -12], [150, -10], [78, -6], [84, 16], [70, 40], [46, 44], [50, 60], [24, 72], [2, 66], [-10, 78], [-40, 72], [-84, 58], [-150, 46]];
  b.fill(P, { col: SKIN, smooth: true, L: 90 }); b.loop(P, { w: 7 });
  if (o.kind === 'pinch') { b.curve([[138, 26], [100, 16], [60, 22]], { w: 4 }); b.curve([[62, 66], [52, 44], [66, 30]], { w: 3.5 }); b.curve([[20, 74], [14, 54], [24, 40]], { w: 3.5 }); b.curve([[60, -40], [90, -30], [112, -12]], { w: 2.4, prof: 'flat', col: 'gray' }); }
  else { b.curve([[76, -6], [40, -2], [10, 8], [0, 30]], { w: 4 }); b.curve([[46, 44], [40, 28], [50, 14]], { w: 3.5 }); b.curve([[2, 66], [0, 48], [10, 34]], { w: 3.5 }); b.curve([[170, -42], [190, -38], [200, -28]], { w: 2.4, prof: 'flat', col: 'gray' }); b.curve([[-30, -30], [0, -20], [10, 0]], { w: 2.4, prof: 'flat', col: 'gray' }); }
  b.fill([[-700, -62], [-150, -62], [-138, 0], [-150, 60], [-700, 60]], { col: sl, L: 90 }); b.poly([[-700, -62], [-150, -62], [-138, 0], [-150, 60], [-700, 60]], { w: 7 }); b.line(-186, -60, -176, 58, { w: 4, prof: 'flat' }); b.disc(-166, 30, 7, { L: 4 });
  for (let i = 0; i < 4; i++) b.curve([[-640 + i * 110, -40], [-600 + i * 110, -10], [-620 + i * 110, 36]], { w: 2.4, prof: 'flat', col: 'rgba(27,27,27,0.35)' });
  const A = { tip: b.pt(214, -26), grip: b.pt(148, 24) }; if (o.flip) b.pop(); b.pop(); return A; }
function feather(b, x, y, s, o = {}) {     // long flight feather: quill base at (x, y), tip pointing up (rotate with o.rot). Edges are made of the barbs themselves
  b.push(x, y, s, o.rot || 0); const col = o.col ?? FEA, dk = o.dk ?? 'rgba(38,58,72,0.8)', sh = u => [10 * Math.sin(u * 3.1) - 26 * u * u, -520 * u];
  const env = (u, sd) => { const v = cl0((u - 0.2) / 0.8); let k = Math.pow(Math.sin(Math.PI * Math.pow(v, 0.72)), 0.6) * (sd < 0 ? 1 : 0.82); if (sd < 0 && Math.abs(v - 0.46) < 0.03) k *= 0.5; if (sd > 0 && Math.abs(v - 0.66) < 0.03) k *= 0.45; return k; };
  const Lf = [], Rf = [], BB = []; for (let i = 0; i < 31; i++) { const u = 0.2 + i * 0.026, [ax, ay] = sh(u); for (const sd of [-1, 1]) { const k = env(u, sd), j = 1 + 0.12 * Math.sin(i * 2.7 + sd), e = [ax + sd * 78 * k * j, ay - 26 - 24 * k]; (sd < 0 ? Lf : Rf).push(e); BB.push([[ax, ay], [ax + sd * 40 * k * j, ay - 8 - 10 * k], e, i]); } }
  b.fill([...Lf, sh(1), ...Rf.slice().reverse()], { col, L: 80, a: 0.8, smooth: true });
  for (const [p0, p1, p2, i] of BB) b.curve([p0, p1, p2], { w: i % 3 ? 2 : 3, prof: 'flat', col: dk, amp: 0.6 });
  for (let i = 0; i < 5; i++) { const [ax, ay] = sh(0.1 + i * 0.022); b.curve([[ax, ay], [ax - 22 - i * 3, ay - 4 + i * 2], [ax - 34 - i * 4, ay + 12]], { w: 2, prof: 'flat', col: dk }); b.curve([[ax, ay], [ax + 22 + i * 3, ay - 6], [ax + 36 + i * 3, ay + 8]], { w: 2, prof: 'flat', col: dk }); }
  b.curve([0, 0.2, 0.4, 0.6, 0.8, 0.985].map(sh), { w: 6.5, prof: 'root' });
  const A = { tip: b.pt(-16, -540) }; b.pop(); return A; }
function dust(g, t, n = 10) { for (let i = 0; i < n; i++) { const u = (t * 0.06 + i * 0.1) % 1; g.fillStyle = `rgba(60,50,40,${0.14 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(120 + ((i * 233) % 840) + 20 * Math.sin(t + i), 1420 - u * 720, 3, 0, 6.3); g.fill(); } }
function sideFoot(b, x, y, s, o = {}) {   // a foot resting on its heel, seen from the side: the leg lies to the left, the sole faces right, toes up. (x, y) = under the heel
  b.push(x, y, s); const P = [[-700, -112], [-150, -114], [-70, -128], [-26, -170], [4, -250], [22, -310], [40, -346], [66, -362], [90, -346], [100, -300], [112, -262], [100, -210], [82, -140], [90, -70], [106, -24], [92, 14], [50, 30], [0, 30], [-130, 12], [-700, 10]];
  b.fill(P, { col: o.col ?? SKIN, L: 140, a: o.fa ?? 0.5 }); b.curve(P, { w: 7 });
  if (o.stone) { b.hatch(-420, -100, 470, 100, 26, { dx: 22, dy: 10, col: 'rgba(27,27,27,0.4)' }); b.hatch(10, -300, 70, 280, 14, { dx: 18, dy: 9, col: 'rgba(27,27,27,0.4)' }); b.poly([[-210, -112], [-190, -70], [-216, -40], [-196, 8]], { w: 3.5 }); b.poly([[30, -250], [54, -214], [40, -170], [66, -130]], { w: 3.5 }); b.poly([[-60, -120], [-40, -80], [-66, -50]], { w: 3 }); b.poly([[70, -60], [50, -30], [64, 0]], { w: 3 }); }
  else { b.curve([[-70, -40], [-50, -58], [-28, -46]], { w: 3, prof: 'flat', col: 'gray' }); b.curve([[46, -340], [60, -352], [78, -344]], { w: 3, prof: 'flat' }); b.curve([[92, -300], [60, -292], [30, -300]], { w: 3, prof: 'flat' }); for (let i = 0; i < 3; i++) b.arc(10 - i * 12, -300 + i * 26, 15 - i * 2, 2.2, 4.4, { w: 4 }); b.arc(-40, -96, 16, 0, 6.28, { w: 2.6, prof: 'flat', col: 'gray' }); b.curve([[70, -240], [84, -200], [74, -150]], { w: 2.4, prof: 'flat', col: 'gray' });
    b.fill([[-330, -124], [-250, -124], [-244, -52], [-250, 22], [-330, 22]], { col: TER, L: 40 }); b.fill([[-700, -124], [-330, -124], [-330, 22], [-700, 22]], { col: TER, L: 60 }); b.poly([[-700, -124], [-250, -124], [-244, -52], [-250, 22], [-700, 22]], { w: 7 }); b.line(-292, -122, -286, 20, { w: 4, prof: 'flat' }); for (let i = 0; i < 3; i++) b.curve([[-640 + i * 110, -100], [-606 + i * 110, -50], [-626 + i * 110, 0]], { w: 2.4, prof: 'flat', col: 'rgba(27,27,27,0.35)' }); }
  const A = { sole: b.pt(92, -150), toe: b.pt(66, -342) }; b.pop(); return A; }

const S = NBX.scene({ seed: 916 });
S.cam([[0, 560, 1080, 1.1], [D, 540, 1040, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [420, 1000, 300, 300] }, FEA, 0.24, { t0: 0, dur: 0.8, blur: 34 });
const QT = Math.min(1.6, B1 * 0.6), QP = [[300, 940], [330, 870], [410, 840], [480, 880], [490, 960], [430, 1030], [400, 1090], [400, 1150]];
const qAt = u => { const n = QP.length - 1, f = cl(u) * n, i = Math.min(n - 1, Math.floor(f)), k = f - i; return [QP[i][0] + (QP[i + 1][0] - QP[i][0]) * k, QP[i][1] + (QP[i + 1][1] - QP[i][1]) * k]; };
mid.ink(0.15, 0.15 + QT, b => { b.curve(QP, { w: 26, col: 'accent', prof: 'swell' }); b.disc(400, 1230, 20, { col: '#b5281f', L: 30 }); }, { pen: false, ghost: 0 });
mid.ink(-0.8, 0, b => feather(b, 500, 1300, 0.82, { rot: 1.05 }), { pivot: [500, 1300], t1: -1, pen: false, fn: t => { const u = cl((t - 0.15) / QT), k = eio(cl((t - 0.15 - QT - 0.15) / 0.6)), p = u < 1 ? qAt(eio(u)) : [400 - 150 * k, 1230 + 160 * k]; return { dx: p[0] - 500, dy: p[1] - 1300, rot: 0.05 * Math.sin(t * 2.2) * (1 - k) + 0.38 * k }; } });
// paper tag on a string
mid.live((g, t) => { dust(g, t); const a = cl((t - B2) / 0.3); if (a <= 0) return; const sw = 0.5 * Math.exp(-(t - B2) * 2.2) * Math.cos((t - B2) * 7) + 0.03 * Math.sin(t * 1.5);
  g.save(); g.globalAlpha = a; g.translate(745 + 400 * (1 - eio(a)), 1000); g.rotate(sw * 0.5); g.strokeStyle = '#b5281f'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 26); g.bezierCurveTo(-40, -40, 50, -70, 30, -10); g.bezierCurveTo(20, 20, 70, 10, 90, -30); g.stroke(); g.rotate(-0.04); g.fillStyle = 'rgba(20,20,20,0.2)'; g.fillRect(-190 + 8, 10, 380, 150); g.fillStyle = '#e8d3a2'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-150, 0); g.lineTo(150, 0); g.lineTo(190, 40); g.lineTo(190, 150); g.lineTo(-190, 150); g.lineTo(-190, 40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f3ecdc'; g.beginPath(); g.arc(0, 26, 13, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#b5281f'; g.font = '800 92px Baloo, Inter'; g.textAlign = 'center'; g.font = '800 80px Baloo, Inter'; g.fillText('@', -142, 120); g.fillStyle = '#1b1b1b'; g.font = '800 42px Baloo, Noto'; g.fillText('കൂട്ടുകാരൻ', 40, 110); g.restore(); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഏറ്റവും ഇക്കിളി?', 720, 800, cl((t - 0.3 - QT) / 0.25), { size: 50, rot: 0.02 });
  NBX.stamp(g, 'പറയണ്ട!', 370, 1050, t, B1, { size: 66, rot: -0.08 });
  NBX.bubbles(g, [{ x: 640, y: 1200, w: 270, h: 88, t0: B2 + 0.5, side: 'r', text: 'ടാഗ് ചെയ്യൂ', size: 40 }], t);
  NBX.ticks(g, 5, 6, t);
}); };
