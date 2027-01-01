// Headphones with two channels: the name goes into the ignored side; three small figures, one lit: about a third caught it.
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
const B1 = D * 0.404, B2 = D * 0.712, TN = D * 0.14, HX = 540, HY = 900, eio = NBX.eio;
const S = NBX.scene({ seed: 925 });
S.cam([[0, 540, 930, 1.07], [B1 - 0.3, 540, 950, 1.05], [B1 + 0.8, 540, 1040, 1.0], [D, 542, 1046, 1.0]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [240, 900, 220, 170] }, SLATE, 0.24, { t0: -1, dur: .5, blur: 40 }); far.wash({ e: [850, 900, 220, 170] }, OCH, 0.24, { t0: -1, dur: .5, blur: 40 });
mid.ink(-2, 0.1, b => { b.arc(HX, HY - 40, 216, PI * 1.02, PI * 1.98, { w: 20, prof: 'flat' }, 236); b.arc(HX, HY - 40, 196, PI * 1.06, PI * 1.94, { w: 4, prof: 'flat', col: 'gray' }, 214);   // headphones, two channels
  for (const sd of [-1, 1]) { b.push(HX + sd * 216, HY + 14, 1, 0, sd); const cup = [[-34, -100], [26, -92], [50, -50], [50, 50], [26, 92], [-34, 100]]; b.fill(cup, { smooth: true, L: 40 }); b.fill([[-62, -78], [-34, -86], [-34, 86], [-62, 78]], { col: sd < 0 ? SLATE : STEELD, smooth: true, L: 20 }); b.loop([[-62, -78], [-34, -86], [-34, 86], [-62, 78]], { w: 5 }); b.line(2, -60, 2, 60, { w: 4, col: 'paper', prof: 'flat' }); b.line(20, -40, 20, 40, { w: 3, col: 'gray', prof: 'flat' }); b.box(-10, -130, 22, 36, { L: 10 }); b.pop(); } });
const P = []; [200, 330, 460].forEach((x, i) => mid.ink(B1 + i * 0.22, B1 + 0.45 + i * 0.22, b => { P[i] = NBX.person(b, x, 1290, 190, { pose: 'stand' }); }, { ghost: 0, pen: i === 2 }));
mid.wash({ e: [460, 1190, 84, 126] }, RED, 0.3, { t0: B1 + 1.25, dur: .5, blur: 14 });
mid.live((g, t) => {
  g.save(); g.lineCap = 'round'; g.strokeStyle = SLATE; for (let i = 0; i < 3; i++) { g.lineWidth = 6 - i; g.globalAlpha = .95 - i * .2; wav(g, [60, HY - 30 + i * 34], [HX - 282, HY + 4 + i * 8], { amp: 15 - i * 3, f: 2.6 + i * .5, sp: 6, ph: i * 2, n: 34 }, t); }     // the ear that listens
  g.strokeStyle = 'rgba(43,36,32,0.42)'; for (let i = 0; i < 3; i++) { g.lineWidth = 4 - i * .5; g.globalAlpha = 1; wav(g, [1020, HY - 30 + i * 34], [HX + 282, HY + 4 + i * 8], { amp: 12 - i * 2, f: 2.8 + i * .5, sp: 5, ph: i * 2.4, n: 34 }, t); } g.restore();                             // the ear that is ignored
  const v = cl((t - TN) / (B1 - TN - 0.5)); if (v > 0 && v < 1) { const x = NBX.mix(1010, HX + 262, eio(v)); NBX.tag(g, 'പേര്', x, HY - 6 + 10 * Math.sin(t * 6), Math.min(1, v * 6, (1 - v) * 5), { size: 44, free: true, col: RED, bg: '#fbf3dc' }); }
  NBX.pulse(g, HX + 250, HY + 14, 90, t, { a: cl((t - B1 + 0.5) / 0.3) * (1 - cl((t - B2) / 0.6) * .6) * .8, n: 2, w: 5 });
  NBX.tag(g, 'ശ്രദ്ധിക്കാത്ത ചെവി', 660, 1072, cl((t - D * 0.1) / 0.3) * (1 - cl((t - B1 + 0.1) / 0.3)), { size: 46, to: [772, 1004] });
  NBX.ring(g, 460, 1192, 70, 124, cl((t - B1 - 1.2) / 0.4), { w: 8 });
  NBX.write(g, '1/3', 710, 1216, cl((t - B1 - 1.4) / 0.4), { size: 128, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.tag(g, 'മൂന്നിലൊന്ന് പേർ', 715, 1290, cl((t - B1 - 1.7) / 0.3), { size: 44, rot: .02 });
  NBX.write(g, 'Moray 1959 · Wood & Cowan 1995', 140, 1338, cl((t - B1 - 2.1) / 0.6), { size: 27, col: 'gray', align: 'left' });
  NBX.tag(g, 'കോക്ടെയിൽ പാർട്ടി ഇഫക്റ്റ്', 540, 1402, cl((t - B2 - 0.15) / 0.3), { size: 46, rot: -.012 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };
