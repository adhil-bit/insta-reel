// HOOK · A wedding house drawn as sound: festoon, loudspeaker, steel vessels, a tangle of black sound lines knotting in front of one ear; then a thin red line (your name) threads through and the ear perks up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const OCH = '#d9b25a', SLATE = '#6f8fa6', STEEL = '#b7c0c6', STEELD = '#7e8b94', SAGE = '#8fa67a', CREAM = '#f6efdc', INK = '#2b2420', RED = '#c2412d';
function ear(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot ?? 0, o.flip ? -1 : 1); const w = o.w ?? 9, out = [[-30, -58], [-24, -92], [22, -106], [62, -74], [70, -18], [52, 30], [30, 60], [14, 96], [-16, 104], [-32, 82], [-26, 56]];   // a plain ear outline, opening to the left
  if (o.fill) b.fill(out, { col: o.fill, a: o.fa ?? .6, smooth: true, L: 40 }); b.curve(out, { w }); b.curve([[-6, -62], [24, -70], [42, -40], [38, -6], [16, 14], [4, 40]], { w: w * .7 }); b.curve([[-30, -14], [-10, -4], [-24, 20]], { w: w * .7 }); b.disc(-6, 8, 7, { L: 6 }); b.pop(); }
function wav(g, a, b2, o, t, prog = 1) { const n = o.n ?? 70, dx = b2[0] - a[0], dy = b2[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, m = Math.round(n * cl(prog)); if (m < 1) return null; let x = 0, y = 0; g.beginPath();   // one wavy sound line from a to b2
  for (let i = 0; i <= m; i++) { const u = i / n, env = Math.pow(Math.sin(PI * u), .6), d = (o.amp * Math.sin(o.f * u * 6.283 - t * (o.sp ?? 3) + (o.ph ?? 0)) + (o.bend ?? 0) * Math.sin(PI * u) + o.amp * .45 * Math.sin(o.f * 2.7 * u * 6.283 + t * (o.sp ?? 3) * .6 + (o.ph ?? 0) * 2)) * env; x = a[0] + dx * u + nx * d; y = a[1] + dy * u + ny * d; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); return [x, y]; }
function kalam(b, x, y, s = 1) { b.push(x, y, s); const p = [[-66, 0], [-96, -48], [-86, -100], [-52, -122], [52, -122], [86, -100], [96, -48], [66, 0]]; b.fill(p, { col: STEEL, smooth: true, L: 40 }); b.fill([[30, -118], [84, -96], [92, -46], [62, -4], [40, -30], [60, -70]], { col: STEELD, a: .45, smooth: true, L: 20 }); b.loop(p, { w: 6 });
  b.fill([[-62, -124], [0, -138], [62, -124], [0, -112]], { col: '#4a545e', smooth: true, L: 14 }); b.arc(0, -124, 64, 0, 6.283, { w: 5 }, 14); b.curve([[-70, -84], [-76, -50], [-62, -22]], { w: 5, col: 'paper' }); b.pop(); }
function tumblers(b, x, y, s = 1, n = 3) { b.push(x, y, s); for (let i = 0; i < n; i++) { const yy = -i * 24, p = [[-24, yy], [-31, yy - 58], [31, yy - 58], [24, yy]]; b.fill(p, { col: STEEL, L: 12 }); b.poly([...p, p[0]], { w: 4.5 }); b.line(-18, yy - 10, -22, yy - 46, { w: 3.5, col: 'paper', prof: 'flat' }); } b.pop(); }
function hand(g, x, y, s, rot, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = INK; g.strokeStyle = INK; g.lineCap = 'round'; const cu = o.curl ?? 0;   // a bare hand: wrist at (x, y), fingers towards -y
  g.lineWidth = 46; g.beginPath(); g.moveTo(0, 20); g.lineTo(0, o.arm ?? 260); g.stroke(); g.beginPath(); g.ellipse(0, -30, 40, 48, 0, 0, 6.3); g.fill();
  g.lineWidth = 17; for (let i = 0; i < 4; i++) { const fx = -27 + i * 18; g.beginPath(); g.moveTo(fx, -60); g.lineTo(fx + (i - 1.5) * 5, -60 - (62 - Math.abs(i - 1.5) * 8) * (1 - cu * .6)); g.stroke(); } g.lineWidth = 19; g.beginPath(); g.moveTo(32, -22); g.lineTo(60, -58 + cu * 30); g.stroke();
  if (o.bangles) for (let i = 0; i < 3; i++) { g.strokeStyle = i === 1 ? RED : OCH; g.lineWidth = 9; g.beginPath(); g.moveTo(-26, 44 + i * 17); g.lineTo(26, 44 + i * 17); g.stroke(); } g.restore(); }
const B1 = D * 0.11, B2 = D * 0.372, B3 = D * 0.531, B4 = D * 0.917, EX = 828, EY = 1060, ES = 1.5, eio = NBX.eio;
const S = NBX.scene({ seed: 921 });
S.cam([[0, 540, 1040, 1.0], [B3, 546, 1046, 1.02], [D, 550, 1050, 1.03]]); S.shake(B1 + 0.1, 8, .4);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [820, 1060, 250, 280] }, OCH, 0.3, { t0: -1, dur: .5, blur: 40 }); far.wash({ e: [250, 1000, 260, 330] }, SLATE, 0.2, { t0: -1, dur: .5, blur: 40 });
// the wedding-house festoon: a rope of mango leaves and marigolds
mid.ink(-1.6, -0.2, b => { const R = u => [40 + 1000 * u, 668 + 56 * Math.sin(PI * u)]; const pts = []; for (let i = 0; i <= 12; i++) pts.push(R(i / 12)); b.curve(pts, { w: 5 });
  for (let i = 1; i < 18; i++) { const [x, y] = R(i / 18); if (i % 2) { const l = [[x - 11, y + 2], [x - 13, y + 40], [x, y + 74], [x + 13, y + 40], [x + 11, y + 2]]; b.fill(l, { col: SAGE, smooth: true, L: 10 }); b.line(x, y + 4, x, y + 66, { w: 2.4, prof: 'flat' }); } else { b.disc(x, y + 16, 15, { col: OCH, L: 8 }); b.arc(x, y + 16, 15, 0, 6.283, { w: 3, prof: 'flat' }); b.arc(x, y + 16, 6, 0, 6.283, { w: 2, prof: 'flat', col: '#a07a2c' }); } } }, { pen: false, pivot: [540, 668], fn: t => ({ rot: .004 * Math.sin(t * 1.7) }) });
// loudspeaker horn
mid.ink(-1.4, -0.1, b => { b.line(205, 706, 205, 800, { w: 4 }); const h = [[170, 812], [250, 800], [330, 760], [338, 930], [254, 884], [176, 872]]; b.fill(h, { col: SLATE, L: 30 }); b.poly([...h, h[0]], { w: 6.5 }); b.arc(334, 845, 18, 0, 6.283, { w: 6 }, 86); b.box(140, 816, 34, 52, { L: 10 }); b.line(262, 806, 262, 880, { w: 3, prof: 'flat' }); b.line(200, 824, 250, 816, { w: 3.5, col: 'paper', prof: 'flat' }); }, { pen: false, pivot: [205, 690], fn: t => ({ rot: .012 * Math.sin(t * 2.3), s: 1 + (t > B1 ? .012 * Math.sin(t * 19) : 0) }) });
// steel vessels
mid.ink(-1.2, -0.05, b => { kalam(b, 180, 1250, 1.05); tumblers(b, 318, 1250, 1, 3); b.curve([[60, 1254], [240, 1250], [400, 1256]], { w: 6 }); b.curve([[232, 1130], [300, 1060], [356, 1010]], { w: 6 }); b.fill([[340, 1000], [372, 986], [392, 1012], [366, 1034]], { col: STEEL, smooth: true, L: 8 }); b.loop([[340, 1000], [372, 986], [392, 1012], [366, 1034]], { w: 4.5 }); }, { pen: false, pivot: [230, 1254], fn: t => ({ rot: t > B1 ? .02 * Math.exp(-(t - B1) * 1.2) * Math.sin(t * 24) : 0 }) });
// the ear
mid.ink(-2, 0.05, b => ear(b, EX, EY, ES, { fill: '#ecd9b4', fa: .9, w: 8 }), { pivot: [EX - 20, EY + 120], fn: t => { const p = cl((t - B3 - 0.55) / 0.3); return { s: 1 + .12 * NBX.back(p) * (p > 0 ? 1 : 0), rot: -.1 * Math.sin(PI * p) }; } });
const SRC = [[330, 800, 0], [336, 880, 0], [60, 980, 1], [330, 1090, 0], [350, 1010, 1], [60, 1190, 1], [420, 1250, 0], [420, 730, 1]];
const NX = 320, NY = 1384, knot = [640, 1050];
mid.live((g, t) => {
  const mute = 1 - .62 * cl((t - B3 - 0.5) / 0.5), loud = 1 + .6 * cl((t - B1) / 0.4);
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK;
  SRC.forEach(([x, y, th], i) => { g.globalAlpha = (th ? .55 : .9) * mute; g.lineWidth = th ? 3.5 : 5; wav(g, [x, y], [EX - 80, EY - 30 + (i - 3.5) * 16], { amp: (16 + (i % 3) * 9) * loud, f: 3 + (i % 4) * .8, ph: i * 1.7, sp: 3 + i * .4, bend: (i % 2 ? 1 : -1) * (30 + i * 9) }, t); });
  const kn = cl((t - B2) / 0.7); if (kn > 0) { g.globalAlpha = .9 * mute; g.lineWidth = 4.5; g.beginPath(); const m = Math.round(150 * eio(kn)); for (let i = 0; i <= m; i++) { const a = i * .23 + Math.sin(t * .8) * .1, r = 26 + 64 * Math.abs(Math.sin(i * .137 + 1)) + 6 * Math.sin(t * 3 + i); const x = knot[0] + Math.cos(a) * r * 1.05, y = knot[1] + Math.sin(a * 1.31) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore();
  const rp = cl((t - B3 - 0.1) / 0.6); if (rp > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 6; g.lineCap = 'round'; const tip = wav(g, [NX + 70, NY - 40], [EX - 14, EY + 10], { amp: 10, f: 5, ph: 1, sp: 5, bend: 90 }, t, eio(rp)); g.fillStyle = RED; if (tip && rp < 1) { g.beginPath(); g.arc(tip[0], tip[1], 9, 0, 6.3); g.fill(); } g.restore(); }
  NBX.burst(g, EX + 10, EY - 40, 210, cl((t - B3 - 0.6) / 0.5), { n: 12, w: 7 });
  NBX.pulse(g, EX - 10, EY + 12, 60, t, { a: cl((t - B3 - 0.8) / 0.3) * .8, n: 2, w: 5 });
  if (t > B1) NBX.musicNotes(g, 350, 840, t, { rise: 70, reach: 260, s: .55, a: cl((t - B1) / 0.3) * mute });
  NBX.tag(g, 'കല്യാണവീട്', 600, 812, cl((t - 0.25) / 0.3), { size: 54 });
  NBX.tag(g, 'നിങ്ങളുടെ പേര്', NX, NY, cl((t - B3 + 0.25) / 0.3), { size: 46, col: RED });
  const ca = 1 - cl((t - B3 - 0.2) / 0.25); if (ca > 0 && t > B2) { g.save(); g.globalAlpha = ca; NBX.cross(g, EX, EY, 80, cl((t - B2 - 0.5) / 0.3), { w: 12, col: 'rgba(43,36,32,0.8)' }); g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'എങ്ങനെ?', 750, 1322, t, B4, { size: 56, rot: -.05 }); NBX.ticks(g, 0, 6, t); }); };
