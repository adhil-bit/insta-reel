// Top view: Sajith's banana leaf with the feast, his hand eating, a blue line of talk with the friend's leaf; two hundred small voices fill the paper and fade.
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
const B1 = D * 0.504, B2 = D * 0.711, LX = 610, LY = 1090;
const hsh = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
function leaf(b, x, y, L, Wd, rot) { b.push(x, y, 1, rot); const p = [[-L / 2, 0], [-L * .42, -Wd * .42], [-L * .2, -Wd * .5], [L * .2, -Wd * .5], [L * .42, -Wd * .4], [L / 2, -Wd * .05], [L * .42, Wd * .4], [L * .2, Wd * .5], [-L * .2, Wd * .5], [-L * .42, Wd * .42]];   // banana leaf from above
  b.fill(p, { col: SAGE, smooth: true, L: 60 }); b.loop(p, { w: 6 }); b.line(-L / 2 + 10, 0, L / 2 - 14, -Wd * .04, { w: 4 }); for (let i = 0; i < 9; i++) { const x0 = -L * .4 + i * L * .1; b.line(x0, -4, x0 + 16, -Wd * .42, { w: 2, col: 'rgba(43,36,32,0.3)', prof: 'flat' }); b.line(x0, 4, x0 + 16, Wd * .42, { w: 2, col: 'rgba(43,36,32,0.3)', prof: 'flat' }); } }
const S = NBX.scene({ seed: 922 });
S.cam([[0, 600, 1110, 1.1], [B1, 590, 1100, 1.07], [B1 + 0.9, 545, 1045, 1.0, 'out'], [D, 540, 1040, 1.0]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [600, 1100, 420, 260] }, OCH, 0.26, { t0: -1, dur: .5, blur: 40 });
mid.ink(-1.4, -0.1, b => { leaf(b, 30, 1124, 520, 236, .05); b.disc(60, 30, 70, { col: CREAM, L: 20 }, 56); b.arc(60, 30, 70, 0, 6.283, { w: 4.5 }, 56); b.disc(170, -60, 24, { col: OCH, L: 8 }); b.disc(110, -70, 22, { col: '#c0704a', L: 8 }); b.pop(); }, { pen: false });
mid.ink(-1.8, 0.1, b => { leaf(b, LX, LY, 600, 262, -.05);
  b.disc(40, 30, 84, { col: CREAM, L: 30 }, 66); b.arc(40, 30, 84, 0, 6.283, { w: 5 }, 66); for (let i = 0; i < 26; i++) { const a = b.R() * 6.283, r = Math.sqrt(b.R()) * 66; b.line(40 + Math.cos(a) * r, 30 + Math.sin(a) * r * .78, 40 + Math.cos(a) * r + 9, 30 + Math.sin(a) * r * .78 + 3, { w: 2.6, col: 'gray', prof: 'flat' }); }
  [[-212, OCH], [-146, '#c0704a'], [-80, '#7f9466'], [-14, '#efe3c4'], [52, '#b5835a'], [118, OCH]].forEach(([x, c], i) => { const r = 24 + (i % 2) * 5; b.disc(x, -76 - (i % 2) * 6, r, { col: c, L: 10 }, r * .82); b.arc(x, -76 - (i % 2) * 6, r, 0, 6.283, { w: 3.5, prof: 'flat' }, r * .82); });
  b.disc(-170, 38, 62, { col: '#e9cd86', L: 20 }, 56); b.arc(-170, 38, 62, 0, 6.283, { w: 5 }, 56); for (let i = 0; i < 7; i++) { const a = i * .9, r = 14 + (i * 13) % 34; b.arc(-170 + Math.cos(a) * r, 38 + Math.sin(a) * r * .9, 6 + i % 3 * 2, 0, 6.283, { w: 2.2, col: '#a07a2c', prof: 'flat' }); }
  const bn = [[176, -92], [214, -104], [252, -84], [262, -56], [236, -66], [208, -76], [182, -74]]; b.fill(bn, { col: '#e3c25a', smooth: true, L: 10 }); b.loop(bn, { w: 4 }); b.disc(186, -30, 11, { col: '#a03c28', L: 6 }); b.pop();
  b.disc(LX + 250, LY - 200, 44, { col: STEEL, L: 14 }); b.disc(LX + 250, LY - 200, 31, { col: SLATE, a: .6, L: 10 }); b.arc(LX + 250, LY - 200, 44, 0, 6.283, { w: 5 }); b.arc(LX + 250, LY - 200, 31, 0, 6.283, { w: 3, prof: 'flat' }); b.curve([[LX + 226, LY - 214], [LX + 240, LY - 226], [LX + 256, LY - 228]], { w: 3, col: 'paper' }); });
const MK = []; for (let i = 0; i < 46; i++) MK.push({ x: i < 38 ? 480 + hsh(i) * 460 : 900 + hsh(i) * 50, y: i < 38 ? 652 + hsh(i + 40) * 250 : 960 + hsh(i + 40) * 330, k: i % 3, at: B1 + 0.1 + hsh(i + 80) * 1.1, ph: hsh(i + 9) * 6 });
mid.live((g, t) => {
  const eat = Math.sin(t * 2.4) * .5 + .5; hand(g, LX + 108 - 26 * eat, LY + 150 - 34 * eat, 0.86, -0.42 - .06 * eat, { arm: 300, curl: .5 * eat }); hand(g, 150, 1350 + 8 * Math.sin(t * 1.9), 0.8, 0.3, { arm: 300, curl: .3 });
  g.save(); g.lineCap = 'round'; g.strokeStyle = SLATE; g.lineWidth = 7 + 2.5 * cl((t - B2) / 0.4) * (1 + Math.sin(t * 6)); wav(g, [236, 1316], [LX - 60, 1330], { amp: 13, f: 3, sp: 5, ph: 0, bend: 26 }, t, cl((t - 0.2) / 0.6)); g.globalAlpha = .6; g.lineWidth = 4.5; wav(g, [LX - 60, 1356], [236, 1346], { amp: 10, f: 3.6, sp: 5, ph: 2, bend: 22 }, t, cl((t - 0.7) / 0.6)); g.restore();
  const fade = 1 - .7 * cl((t - B2) / 0.5); g.save(); g.strokeStyle = INK; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const m of MK) { const a = cl((t - m.at) / 0.2); if (a <= 0) continue; const e = NBX.back(a), dr = 6 * Math.sin(t * 1.6 + m.ph); g.globalAlpha = fade * (.55 + .4 * ((m.k + 1) / 3)); g.lineWidth = 3.5; g.save(); g.translate(m.x + dr, m.y + dr * .5); g.scale(e * 1.35, e * 1.35);
    if (m.k === 0) { g.beginPath(); for (let i = 0; i <= 12; i++) { const x = -22 + i * 3.7, y = Math.sin(i * 1.1 + t * 6 + m.ph) * 7; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    else if (m.k === 1) { g.beginPath(); g.roundRect(-22, -15, 44, 27, 11); g.stroke(); g.beginPath(); g.moveTo(-10, 12); g.lineTo(-15, 22); g.lineTo(-1, 12); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.moveTo(-12, -2); g.lineTo(12, -2); g.stroke(); }
    else { for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-12, 0, 9 + i * 9, -.8, .8); g.stroke(); } }
    g.restore(); } g.restore();
  NBX.tag(g, 'സജിത്ത്', 780, 1340, cl((t - 0.5) / 0.3), { size: 52, to: [716, 1262] });
  NBX.roll(g, '200', 290, 820, cl((t - B1) / 0.8), { size: 150, col: 'accent' });
  NBX.tag(g, 'ഇരുനൂറ് പേർ', 300, 892, cl((t - B1 - 0.5) / 0.3), { size: 46 });
  NBX.tag(g, 'ശ്രദ്ധയിലില്ല', 650, 800, cl((t - B2 - 0.25) / 0.3), { size: 50, rot: .03 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
