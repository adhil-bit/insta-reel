// TRUTH · Diagram: a brain (outline only) at the top left, a sole at the right, the hand and feather still waiting below. Before the hand moves the brain marks the spot and opens a soft umbrella over it; the feather lands on the umbrella and the level bars sink.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.131, B2 = D * 0.585, FX = 770, FY = 1400, FS = 0.86, UX = 668, UY = 1160, SG = '#8fa07a';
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

const S = NBX.scene({ seed: 914, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 480, 960, 1.08], [B1 + 0.9, 540, 1040, 1.0], [D, 560, 1070, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [310, 850, 220, 170] }, SLATE, 0.22, { t0: -0.5, dur: 0.6, blur: 30 }); far.wash({ e: [FX, 1150, 180, 300] }, '#d9b48a', 0.24, { t0: 0, dur: 0.7, blur: 36 }); far.wash({ e: [420, 918, 50, 34] }, TER, 0.5, { t0: B1, dur: 0.6, blur: 10 });
let BR; mid.ink(-0.4, 0.9, b => { BR = NBX.brain(b, 310, 860, 0.78); }, { pivot: [310, 1000], breathe: 0.012, hz: 0.5 });
mid.ink(0.3, 1.3, b => soleBody(b, FX, FY, FS));
mid.live((g, t) => { g.save(); g.globalAlpha = cl((t - 0.9) / 0.4); NBX.now(g, b => soleToes(b, FX, FY, FS, 0.12 * cl((t - B2 - 0.5) / 0.3), t), 4); g.restore(); });
const go = t => eio(cl((t - B2 + 0.25) / 0.6)), hm = { pivot: [0, 1400], t1: -1, pen: false, fn: t => ({ dx: -150 + 150 * go(t) + 8 * Math.sin(t * 5) * go(t), dy: 40 - 40 * go(t) - 10 * Math.sin(t * 5) * go(t), rot: 0.02 * Math.sin(t * 1.5) }) };
mid.ink(0.5, 1.3, b => { feather(b, 262, 1336, 0.62, { rot: 1.12 }); hand(b, 150, 1376, 0.8, { kind: 'pinch', rot: -0.4 }); }, { ...hm, pen: true, ghost: 0 });
mid.live((g, t) => { dust(g, t);
  // the umbrella: opens at the marked spot, canopy toward the feather
  const op = cl((t - B1 - 0.9) / 0.45), e = op <= 0 ? 0 : NBX.back(op), hit = go(t) >= 1 ? 1 : 0; if (op > 0) { g.save(); g.translate(UX, UY); g.rotate(-1.2 + 0.03 * Math.sin(t * 9) * hit); g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 96); g.lineTo(0, -70); g.stroke(); g.beginPath(); g.arc(-14, 96, 14, 0, 3.14); g.stroke();
    const rx = 26 + 124 * e, ry = 60 + 40 * e; g.fillStyle = SG; g.beginPath(); g.moveTo(-rx, -40); g.bezierCurveTo(-rx, -40 - ry * 1.3, rx, -40 - ry * 1.3, rx, -40); for (let i = 3; i >= 0; i--) { const xa = -rx + (i + 1) * rx / 2, xb = -rx + i * rx / 2; g.quadraticCurveTo((xa + xb) / 2, -40 - 26 * e, xb, -40); } g.closePath(); g.fill(); g.stroke(); g.lineWidth = 3; for (const k of [-0.5, 0, 0.5]) { g.beginPath(); g.moveTo(k * rx, -40); g.quadraticCurveTo(k * rx * 0.7, -40 - ry * 0.7, 0, -40 - ry * 0.98); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(0, -40 - ry * 0.98); g.lineTo(0, -52 - ry * 0.98); g.stroke(); g.restore(); }
  // touch arriving on the umbrella: small grey ticks instead of a big red burst
  if (hit) for (let i = 0; i < 2; i++) NBX.burst(g, UX - 110, UY - 44, 40, (t * 1.3 + i * 0.5) % 1, { n: 5, w: 4, col: 'gray', rot: 2.2 });
  NBX.ring(g, UX + 40, UY - 4, 40, 40, cl((t - B1 - 0.5) / 0.35), { w: 6 });
  // level bars under the brain: expected touch is turned down
  const lv = 5 - 4 * eio(cl((t - B2 - 0.5) / Math.max(0.8, (D - B2) * 0.5))), ba = cl((t - B2) / 0.3); if (ba > 0) { g.save(); g.globalAlpha = ba; for (let i = 0; i < 5; i++) { const on = cl(lv - i), h = 30 + i * 22, x = 215 + i * 44; g.fillStyle = 'rgba(27,27,27,0.14)'; g.fillRect(x, 1230 - h, 30, h); g.fillStyle = i > 2 ? '#b5281f' : '#1b1b1b'; g.fillRect(x, 1230 - h * on, 30, h * on); } g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.beginPath(); g.moveTo(200, 1236); g.lineTo(440, 1236); g.stroke(); g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.arrow(g, [[470, 850], [640, 850], [UX + 34, UY - 60]], cl((t - B1 - 0.1) / 0.5), { w: 7, dash: true });
  NBX.tag(g, 'മുമ്പേ അറിയാം', 700, 770, cl((t - B1 - 0.3) / 0.25), { size: 54, rot: 0.02 });
  NBX.tag(g, 'തലച്ചോറ്', 300, 1040, cl((t - 0.5) / 0.25) * (1 - cl((t - B2 + 0.2) / 0.3)), { size: 46 });
  NBX.tag(g, 'ശബ്ദം കുറച്ചു', 330, 1060, cl((t - B2) / 0.25), { size: 50, rot: -0.02 });
  NBX.ticks(g, 3, 6, t);
}); };
