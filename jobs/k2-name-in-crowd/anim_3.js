// TRUTH · A doorway with a velvet rope: everything reaches the ear, ordinary sounds bounce off the rope, the name tag is let through.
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
const B1 = D * 0.113, B2 = D * 0.333, B3 = D * 0.753, DX = 650, GY = 1340, PA = [430, 1196], PB = [870, 1196], EAR = [215, 1010], eio = NBX.eio;
const S = NBX.scene({ seed: 924, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1040, 1.0], [B3, 544, 1046, 1.01], [D, 546, 1050, 1.02]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [DX, 1060, 300, 330] }, SLATE, 0.2, { t0: -1, dur: .5, blur: 40 });
mid.wash({ p: [[DX - 140, GY], [DX + 140, GY], [DX + 280, 1480], [DX - 280, 1480]] }, OCH, .42, { t0: -0.5, dur: .6, blur: 8 });
// the doorway
mid.ink(-1.6, 0.1, b => { b.box(DX - 180, 800, 360, GY - 800, { col: '#c9a878', L: 60 }); b.box(DX - 140, 842, 280, GY - 842, { col: '#3f4c58', L: 60 }); b.rect(DX - 180, 800, 360, GY - 800, { w: 7 }); b.rect(DX - 140, 842, 280, GY - 842, { w: 6 });
  b.box(DX - 204, 776, 408, 28, { col: '#b08a52', L: 20 }); b.rect(DX - 204, 776, 408, 28, { w: 6 }); b.line(DX - 162, 820, DX - 162, GY - 8, { w: 2.6, prof: 'flat' }); b.line(DX + 162, 820, DX + 162, GY - 8, { w: 2.6, prof: 'flat' }); b.hatch(DX - 176, 860, 24, 440, 7, { dx: 6, dy: 16, col: 'gray' }); b.hatch(DX + 150, 860, 24, 440, 7, { dx: 6, dy: 16, col: 'gray' });
  b.line(-200, GY, DX - 180, GY, { w: 6 }); b.line(DX + 180, GY, 1300, GY, { w: 6 }); b.line(DX - 140, GY, DX - 280, 1480, { w: 3.5 }); b.line(DX + 140, GY, DX + 280, 1480, { w: 3.5 }); });
mid.wash({ r: [DX - 136, 846, 272, GY - 850] }, '#f0c766', 0.75, { t0: B3 + 0.5, dur: .6, blur: 10 });
mid.ink(-1, 0.4, b => ear(b, EAR[0], EAR[1], 1.1, { fill: '#ecd9b4', fa: .9, w: 8 }), { pivot: [EAR[0], EAR[1] + 110], fn: t => ({ s: 1 + .025 * Math.sin(t * 7) * cl((t - B1) / .3) }) });
// the two posts of the velvet rope
mid.ink(-0.7, 0.5, b => { for (const [x, y] of [PA, PB]) { b.fill([[x - 40, 1404], [x - 30, 1386], [x + 30, 1386], [x + 40, 1404]], { col: '#a07a2c', L: 10 }); b.poly([[x - 40, 1404], [x - 30, 1386], [x + 30, 1386], [x + 40, 1404], [x - 40, 1404]], { w: 5 }); b.box(x - 8, y, 16, 1386 - y, { col: OCH, L: 20 }); b.rect(x - 8, y, 16, 1386 - y, { w: 4.5 }); b.disc(x, y - 12, 17, { col: OCH, L: 8 }); b.arc(x, y - 12, 17, 0, 6.283, { w: 4.5 }); } });
const WORDS = ['പാട്ട്', 'ബഹളം', 'ശബ്ദം'], LA = []; for (let i = 0, tt = B1 + 0.25; tt < B3 - 1.0; i++, tt += Math.max(0.62, (B3 - B1) / 9)) LA.push([tt, WORDS[i % 3], i]);
const path = (u, i) => { const x1 = DX + ((i * 53) % 110) - 55, y1 = 1226; return [NBX.mix(EAR[0] + 90, x1, u), NBX.mix(EAR[1] + 10, y1, u) - 150 * Math.sin(PI * u) * (1 - u * .4)]; };
const openK = t => eio(cl((t - B3 - 0.3) / 0.45));
mid.live((g, t) => {
  g.save(); g.lineCap = 'round'; g.strokeStyle = INK; const la = cl((t - B1) / 0.4); for (let i = 0; i < 5; i++) { g.globalAlpha = la * (.3 + .12 * (i % 3)); g.lineWidth = 3 + (i % 2); wav(g, [40 - i * 6, 930 + i * 40], [EAR[0] - 40, EAR[1] - 20 + i * 12], { amp: 9 + i * 2, f: 2.4 + i * .4, sp: 4 + i, ph: i * 1.9, n: 30 }, t); } g.restore();     // everything reaches the ear
  for (const [t0, w, i] of LA) { const u = (t - t0) / 0.8; if (u <= 0) continue; const bo = (t - t0 - 0.8) / 0.6; if (bo >= 1) continue; let [x, y] = path(cl(u), i), a = Math.min(1, u * 4), s = 1 - .22 * cl(u);
    if (bo > 0) { x += (i % 2 ? 1 : -1) * 90 * bo; y += -70 * Math.sin(PI * bo) + 130 * bo * bo; a = 1 - bo; } g.save(); g.translate(x, y); g.scale(s, s); g.rotate(bo > 0 ? (i % 2 ? 1 : -1) * bo * 1.1 : 0); NBX.tag(g, w, 0, 0, a, { size: 48, free: true, rot: 0, bg: '#ddd5c4', col: '#4a443d' }); g.restore(); }
  // the rope: hooked on both posts until the name comes
  const k = openK(t), hit = LA.reduce((m, [t0]) => { const d = t - t0 - 0.8; return d > 0 && d < 0.7 ? Math.max(m, Math.exp(-d * 5) * Math.sin(d * 26)) : m; }, 0);
  const ex = NBX.mix(PB[0], PA[0] + 30, k), ey = PB[1] + 186 * k - 60 * Math.sin(PI * k), cx = (PA[0] + ex) / 2, cy = Math.max(PA[1], ey) + 84 * (1 - k * .5) + 16 * hit;
  g.save(); g.lineCap = 'round'; for (const [c, w] of [[INK, 19], [RED, 12]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(PA[0], PA[1]); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke(); } g.fillStyle = OCH; g.strokeStyle = INK; g.lineWidth = 4; for (const [x, y] of [PA, [ex, ey]]) { g.beginPath(); g.arc(x, y, 11, 0, 6.3); g.fill(); g.stroke(); } g.restore();
  // the VIP: the name tag is let through
  const v = (t - B3 + 0.35) / 0.9; if (v > 0) { const th = cl((t - B3 - 0.7) / 0.9), [x0, y0] = path(cl(v), 1), x = NBX.mix(x0, DX, eio(th)), y = NBX.mix(y0, 1090, eio(th)), s = (1.15 - .2 * cl(v)) * (1 - .45 * th), a = Math.min(1, v * 4);
    g.save(); g.translate(x, y + 5 * Math.sin(t * 5)); g.scale(s, s); NBX.tag(g, 'സജിത്ത്', 0, 0, a, { size: 56, free: true, rot: -.04, bg: '#fbf3dc', col: RED }); g.restore(); NBX.burst(g, DX, 1100, 230, cl((t - B3 - 1.5) / 0.5), { n: 12, col: '#d9a23a', w: 7 }); }
  NBX.tag(g, 'ചെവി', 280, 840, cl((t - B1 - 0.1) / 0.3), { size: 50 });
  NBX.tag(g, 'തലച്ചോറ്', DX + 100, 730, cl((t - B2 + 0.1) / 0.3), { size: 52, rot: .02 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'വിഐപി പാസ്!', 380, 680, t, B3 + 0.9, { size: 50, rot: -.05 }); NBX.ticks(g, 3, 6, t); }); };
