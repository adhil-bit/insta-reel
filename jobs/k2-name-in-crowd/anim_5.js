// Question: an ear peeks from behind a pillar, speech bubbles float by; a reply is being typed.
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
const B1 = D * 0.766, EX = 318, EY = 1040;
const S = NBX.scene({ seed: 926 });
S.cam([[0, 520, 1060, 1.06], [D, 540, 1040, 1.0]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [700, 1090, 330, 250] }, OCH, 0.24, { t0: -1, dur: .5, blur: 40 }); far.wash({ e: [250, 1040, 200, 300] }, SLATE, 0.16, { t0: -1, dur: .5, blur: 40 });
mid.ink(-1, 0.2, b => ear(b, EX, EY, 1.25, { fill: '#ecd9b4', fa: .9, w: 8, flip: true }), { pivot: [EX - 60, EY], fn: t => ({ dx: 10 * Math.sin(t * 1.7), rot: .03 * Math.sin(t * 1.7) }) });
mid.ink(-1.6, -0.1, b => { b.box(150, 610, 130, 860, { col: '#b98d5a', L: 80 }); b.box(250, 610, 30, 860, { col: '#8a6a44', a: .6, L: 30 }); b.line(150, 600, 150, 1480, { w: 7 }); b.line(280, 600, 280, 1480, { w: 7 }); for (const y of [700, 716, 1380, 1396]) b.line(150, y, 280, y, { w: 4 }); b.hatch(164, 760, 70, 580, 12, { dx: 4, dy: 34, col: 'rgba(43,36,32,0.4)', w: 2.4 });
  kalam(b, 800, 1436, .78); tumblers(b, 908, 1436, .78, 2); b.line(660, 1438, 1000, 1438, { w: 5 }); }, { pen: false });
const BB = [[560, 1010, 150, 0], [760, 930, 190, 1.3], [880, 1130, 140, 2.6], [640, 1200, 170, 3.7]];
mid.live((g, t) => {
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  BB.forEach(([x, y, w, ph], i) => { const a = cl((t - 0.1 - i * 0.18) / 0.25); if (a <= 0) return; const e = NBX.back(a), dx = 8 * Math.sin(t * 1.5 + ph), dy = 6 * Math.cos(t * 1.2 + ph), h = w * .56; g.save(); g.translate(x + dx, y + dy); g.scale(e, e); g.fillStyle = i === 0 ? '#fbf3dc' : '#f1e8d2'; g.strokeStyle = i === 0 ? RED : INK; g.lineWidth = i === 0 ? 6 : 4.5; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h * .42); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-w * .28, h / 2 - 2); g.lineTo(-w * .42, h / 2 + 24); g.lineTo(-w * .1, h / 2 - 2); g.fill(); g.stroke();
    g.strokeStyle = i === 0 ? RED : 'rgba(43,36,32,0.55)'; g.lineWidth = 5; for (let r = 0; r < 2; r++) { g.beginPath(); for (let k = 0; k <= 10; k++) { const xx = -w * .32 + k * w * .064 * (r ? .7 : 1), yy = -h * .14 + r * h * .26 + Math.sin(k * 1.3 + t * 5 + ph) * 3; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); });
  g.strokeStyle = RED; g.lineWidth = 5; wav(g, [480, 1024], [EX + 44, EY + 10], { amp: 8, f: 3, sp: 6, ph: 0, n: 24 }, t, cl((t - 0.5) / 0.5)); g.restore();
  NBX.pulse(g, EX + 10, EY + 10, 50, t, { a: cl((t - 0.9) / 0.3) * .8, n: 2, w: 4.5 });
  NBX.write(g, 'ഒളിച്ചുകേട്ട', 640, 730, cl((t - 0.15) / 0.5), { size: 84, weight: 700 }); NBX.write(g, 'ഡയലോഗ്?', 640, 830, cl((t - 0.55) / 0.5), { size: 84, weight: 700, col: 'accent' }); NBX.underline(g, 470, 856, 340, cl((t - 1.0) / 0.4));
  NBX.bubbles(g, [{ x: 430, y: 1330, w: 130, h: 70, t0: B1, side: 'l', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };
