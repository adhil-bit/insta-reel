NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2, mix = NBX.mix, eio = NBX.eio, eout = NBX.eout, back = NBX.back;
const OCH = '#d9b25a', TER = '#c0704a', SAGE = '#8fa07a', SLATE = '#6f8fa6', SLDK = '#4c6578', CREAM = '#fbf6e6', SOLE = '#f4eee0', RED = '#b5281f';
// running shoe, side view, toe to the right; (x, y) = under the middle of the sole. About 530 x 240 at s = 1. No brand marks.
const SHU = [[-244, -60], [-258, -128], [-246, -204], [-214, -222], [-186, -196], [-150, -168], [-96, -170], [-52, -214], [-14, -222], [24, -180], [112, -122], [200, -86], [246, -66], [264, -40]];
const SHM = [[-250, -46], [-264, -24], [-246, 0], [236, 0], [272, -14], [266, -42], [200, -34], [60, -42], [-100, -36]];
function shoe(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot ?? 0, o.flip ? -1 : 1); const up = o.col ?? SLATE, dk = o.dk ?? SLDK;
  b.fill([...SHU, [262, -30], [-240, -38]], { col: up, L: 80 });
  b.fill([[-186, -196], [-150, -168], [-96, -170], [-52, -214], [-70, -186], [-140, -180]], { col: '#2a2a2a', L: 10 });
  b.fill([[-244, -60], [-258, -128], [-246, -204], [-214, -222], [-192, -200], [-180, -120], [-150, -52]], { col: dk, L: 30 });
  b.fill([[146, -106], [200, -86], [246, -66], [264, -40], [126, -44], [132, -80]], { col: dk, L: 20 });
  b.fill([[-52, -214], [-14, -222], [24, -180], [-22, -170]], { col: '#e9e2d0', L: 10 });
  b.fill([[-124, -52], [-46, -150], [-4, -146], [-72, -50]], { col: o.flash ?? OCH, L: 20 });
  b.fill(SHM, { col: SOLE, L: 30 }); b.curve(SHU, { w: 7 }); b.poly([...SHM, SHM[0]], { w: 5.5 }); b.line(-246, 3, 238, 3, { w: 9, prof: 'flat' });
  for (let i = 0; i < 11; i++) b.line(-226 + i * 44, 4, -218 + i * 44, 14, { w: 5, prof: 'flat', amp: .3 });
  b.curve([[-256, -22], [-100, -16], [60, -22], [200, -16], [268, -24]], { w: 2.4, prof: 'flat', col: 'gray' });
  b.curve([[-192, -200], [-180, -120], [-150, -52]], { w: 2.6, dash: [7, 8] }); b.curve([[146, -106], [132, -80], [126, -46]], { w: 2.6, dash: [7, 8] });
  b.curve([[-186, -196], [-150, -168], [-96, -170], [-52, -214]], { w: 5 }); b.line(-52, -214, -22, -170, { w: 3.4, prof: 'flat' });
  for (let i = 0; i < 5; i++) { const px = -8 + i * 27, py = -196 + i * 17.5; b.line(px - 16, py + 20, px + 14, py - 8, { w: 8, col: 'paper', prof: 'flat', amp: .4 }); b.line(px - 16, py + 20, px + 14, py - 8, { w: 2, prof: 'flat', amp: .4 }); }
  b.circle(-36, -240, 17, { w: 4 }, 10); b.circle(2, -246, 17, { w: 4 }, 10); b.curve([[-16, -230], [-30, -206], [-44, -196]], { w: 3.6, prof: 'tip' }); b.curve([[-14, -230], [6, -210], [10, -196]], { w: 3.6, prof: 'tip' });
  b.circle(-236, -228, 12, { w: 4 }, 16); for (const q of [170, 196, 222]) b.disc(q, -58 + (q - 170) * .2, 3.2, { col: 'paper', L: 2 });
  const A = { open: b.pt(-120, -185), top: b.pt(-20, -250) }; b.pop(); return A; }
function shoeDash(b, x, y, s = 1) { b.push(x, y, s); b.curve(SHU, { w: 4.5, dash: [16, 16], col: 'gray' }); b.poly([...SHM, SHM[0]], { w: 4.5, dash: [16, 16], col: 'gray' }); b.pop(); }
// the same shoe from above; (x, y) = centre, toe to the right. Opening centre at (-180, 0) * s
const SHT = [[-350, 0], [-332, -82], [-250, -120], [-100, -112], [60, -140], [220, -128], [322, -72], [354, 0], [322, 74], [220, 122], [60, 120], [-100, 98], [-250, 114], [-332, 80]];
function shoeTop(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot ?? 0); const O2 = SHT.map(([px, py]) => [px * 1.045, py * 1.1]);
  b.fill(O2, { col: SOLE, smooth: true, L: 60 }); b.loop(O2, { w: 6 }); b.fill(SHT, { col: SLATE, smooth: true, L: 80 });
  b.fill([[236, -120], [322, -72], [354, 0], [322, 74], [236, 114], [206, 60], [200, 0], [206, -60]], { col: SLDK, smooth: true, L: 20 });
  b.fill([[-346, 0], [-330, -78], [-262, -110], [-292, -60], [-300, 0], [-292, 60], [-262, 104], [-330, 76]], { col: SLDK, smooth: true, L: 20 });
  b.loop(SHT, { w: 5 }); b.curve([[232, -120], [204, -60], [198, 0], [204, 60], [232, 114]], { w: 2.6, dash: [7, 8] });
  b.fill([[-90, -60], [64, -46], [86, 0], [64, 46], [-90, 60], [-60, 0]], { col: '#e9e2d0', L: 20 }); b.poly([[-90, -60], [64, -46], [86, 0], [64, 46], [-90, 60]], { w: 4 });
  b.curve([[-40, -112], [10, -86], [90, -92], [180, -126]], { w: 9, col: OCH, prof: 'flat' }); b.curve([[-40, 98], [10, 74], [90, 80], [180, 118]], { w: 9, col: OCH, prof: 'flat' });
  for (let i = 0; i < 4; i++) { const px = -50 + i * 40; b.line(px, -52, px + 40, 50, { w: 8, col: 'paper', prof: 'flat', amp: .4 }); b.line(px, 52, px + 40, -50, { w: 8, col: 'paper', prof: 'flat', amp: .4 }); b.line(px, -52, px + 40, 50, { w: 2, prof: 'flat', amp: .4 }); b.line(px, 52, px + 40, -50, { w: 2, prof: 'flat', amp: .4 }); b.disc(px, -56, 5, { L: 2 }); b.disc(px, 56, 5, { L: 2 }); }
  b.disc(-180, 0, 122, { col: '#efe6d2', L: 20 }, 84); b.disc(-180, 0, 106, { col: '#262626', L: 40 }, 70); b.circle(-180, 0, 122, { w: 6 }, 84); b.circle(-180, 0, 106, { w: 3.4, prof: 'flat' }, 70);
  b.pop(); }
function dumbbell(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot ?? 0); const pc = o.col ?? '#3f4852';
  b.box(-130, -9, 260, 18, { col: '#b9b2a2', L: 20 }); b.line(-130, -9, 130, -9, { w: 4 }); b.line(-130, 9, 130, 9, { w: 4 }); for (let i = 0; i < 9; i++) b.line(-56 + i * 14, -8, -50 + i * 14, 8, { w: 1.8, prof: 'flat', col: 'gray', amp: .2 });
  for (const sx of [-1, 1]) { for (const [x0, w, h] of [[92, 42, 156], [134, 34, 118]]) { const xa = sx > 0 ? x0 : -x0 - w, r = 12; b.fill([[xa + r, -h / 2], [xa + w - r, -h / 2], [xa + w, -h / 2 + r], [xa + w, h / 2 - r], [xa + w - r, h / 2], [xa + r, h / 2], [xa, h / 2 - r], [xa, -h / 2 + r]], { col: pc, L: 20 }); b.poly([[xa + r, -h / 2], [xa + w - r, -h / 2], [xa + w, -h / 2 + r], [xa + w, h / 2 - r], [xa + w - r, h / 2], [xa + r, h / 2], [xa, h / 2 - r], [xa, -h / 2 + r], [xa + r, -h / 2]], { w: 5 }); b.line(xa + 9, -h / 2 + 18, xa + 9, h / 2 - 18, { w: 3, col: 'rgba(255,255,255,0.35)', prof: 'flat', amp: .3 }); }
    b.box(sx > 0 ? 168 : -180, -13, 12, 26, { L: 4 }); }
  b.pop(); }
function web(g, cx, cy, r, a0, a1, p, o = {}) { if (p <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.strokeStyle = o.col ?? 'rgba(70,66,60,0.8)'; g.lineWidth = o.w ?? 2.4; g.lineCap = 'round'; const n = o.n ?? 6, rings = o.rings ?? 5, K = o.k ?? 1, ps = cl(p * 2.4), pr = cl(p * 1.5 - 0.45), full = Math.abs(a1 - a0) > 6;
  for (let i = 0; i < (full ? n : n + 1); i++) { const a = a0 + (a1 - a0) * i / n; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * r * ps, cy + Math.sin(a) * r * ps * K); g.stroke(); }
  for (let k = 1; k <= rings; k++) { const rr = r * k / (rings + 0.25), lim = pr * rings - (k - 1); if (lim <= 0) break; const m = Math.min(1, lim); g.beginPath(); for (let i = 0; i < Math.ceil(n * m); i++) { const aA = a0 + (a1 - a0) * i / n, aB = a0 + (a1 - a0) * (i + 1) / n, am = (aA + aB) / 2; g.moveTo(cx + Math.cos(aA) * rr, cy + Math.sin(aA) * rr * K); g.quadraticCurveTo(cx + Math.cos(am) * rr * .8, cy + Math.sin(am) * rr * .8 * K, cx + Math.cos(aB) * rr, cy + Math.sin(aB) * rr * K); } g.stroke(); }
  g.restore(); }
function spider(g, x, y, s, t, col = '#1b1b1b') { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 2.8; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < 8; i++) { const sd = i < 4 ? -1 : 1, j = i % 4, a = -0.95 + j * 0.62 + 0.1 * Math.sin(t * 6 + i); g.beginPath(); g.moveTo(0, 0); g.lineTo(sd * 17 * Math.cos(a), 17 * Math.sin(a) - 5); g.lineTo(sd * 29 * Math.cos(a), 29 * Math.sin(a) + 5); g.stroke(); }
  g.beginPath(); g.ellipse(0, 5, 9, 11, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, -8, 6, 0, TAU); g.fill(); g.restore(); }
function calp(g, x, y, s, rot, head, num, o = {}) { const a = o.a ?? 1; if (a <= 0) return; const ink = NB.style.ink; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round';
  g.fillStyle = 'rgba(40,30,20,0.2)'; g.fillRect(-120, -138, 260, 300); g.fillStyle = CREAM; g.fillRect(-130, -150, 260, 300); g.fillStyle = RED; g.fillRect(-130, -150, 260, 80); g.strokeStyle = ink; g.lineWidth = 7; g.strokeRect(-130, -150, 260, 300);
  g.lineWidth = 6; for (const rx of [-70, 70]) { g.beginPath(); g.ellipse(rx, -150, 11, 22, 0, 2.6, 6.9); g.stroke(); }
  g.fillStyle = CREAM; g.font = `800 ${o.hs ?? 46}px Baloo, Noto`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(head, 0, -94);
  if (o.roll != null) NBX.roll(g, String(num), 0, 112, o.roll, { size: o.ns ?? 170 }); else if (num != null) { g.fillStyle = ink; g.font = `800 ${o.ns ?? 170}px Baloo, Inter`; g.fillText(String(num), 0, 112); }
  g.restore(); }
function tick(g, x, y, s, p, o = {}) { if (p <= 0) return; const e = eio(cl(p)), P = [[-30, 2], [-8, 26], [36, -32]], L1 = 0.35, a1 = cl(e / L1), a2 = cl((e - L1) / (1 - L1)); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = o.col ?? RED; g.lineWidth = o.w ?? 11; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(P[0][0], P[0][1]); g.lineTo(mix(P[0][0], P[1][0], a1), mix(P[0][1], P[1][1], a1)); if (a2 > 0) g.lineTo(mix(P[1][0], P[2][0], a2), mix(P[1][1], P[2][1], a2)); g.stroke(); g.restore(); }
// month sheet: 7 x rows grid; ticks = { cellIndex: appearTime }
function mgrid(g, x, y, w, h, rows, ticks, t, o = {}) { const ink = NB.style.ink, hh = h * 0.2, cw = w / 7, ch = (h - hh) / rows; g.save(); g.translate(x - w / 2, y - h / 2); g.lineJoin = 'round'; g.fillStyle = 'rgba(40,30,20,0.18)'; g.fillRect(10, 12, w, h); g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.fillStyle = RED; g.fillRect(0, 0, w, hh);
  g.strokeStyle = 'rgba(43,36,32,0.45)'; g.lineWidth = 2; g.beginPath(); for (let i = 1; i < 7; i++) { g.moveTo(i * cw, hh); g.lineTo(i * cw, h); } for (let r = 1; r < rows; r++) { g.moveTo(0, hh + r * ch); g.lineTo(w, hh + r * ch); } g.stroke(); g.strokeStyle = ink; g.lineWidth = 6; g.strokeRect(0, 0, w, h);
  if (o.head) { g.fillStyle = CREAM; g.font = `800 ${hh * 0.66}px Baloo, Noto`; g.textAlign = 'center'; g.fillText(o.head, w / 2, hh * 0.76); }
  for (let i = 0; i < 7 * rows; i++) { const cx = (i % 7 + .5) * cw, cy = hh + (Math.floor(i / 7) + .5) * ch; if (ticks[i] != null) tick(g, cx, cy + 2, Math.min(cw, ch) / 96, cl((t - ticks[i]) / 0.25), { w: 12 }); else if (o.dash != null) { const a = cl((t - o.dash - i * 0.02) / 0.2); if (a > 0) { g.strokeStyle = `rgba(43,36,32,${0.3 * a})`; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - cw * .2, cy); g.lineTo(cx + cw * .2, cy); g.stroke(); } } }
  g.restore(); }
function ptag(g, x, y, s, rot, txt, o = {}) { const a = o.a ?? 1; if (a <= 0) return; const ink = NB.style.ink, w = 230, h = 150; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round';
  const path = d => { g.beginPath(); g.moveTo(-w / 2 + 34 + d, -h + d); g.lineTo(w / 2 - 34 + d, -h + d); g.lineTo(w / 2 + d, -h + 30 + d); g.lineTo(w / 2 + d, d); g.lineTo(-w / 2 + d, d); g.lineTo(-w / 2 + d, -h + 30 + d); g.closePath(); };
  g.fillStyle = 'rgba(40,30,20,0.18)'; path(8); g.fill(); g.fillStyle = o.col ?? '#f3e2b3'; path(0); g.fill(); g.strokeStyle = ink; g.lineWidth = 6; g.stroke(); g.fillStyle = '#efe6d2'; g.beginPath(); g.arc(0, -h + 20, 9, 0, TAU); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = o.tc ?? ink; g.font = '800 96px Baloo, Inter'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; if (o.roll != null) NBX.roll(g, txt, 0, -22, o.roll, { size: 96, col: o.tc ?? null }); else g.fillText(txt, 0, -22); g.restore(); }
function gcard(g, x, y, s, rot, o = {}) { const ink = NB.style.ink; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.fillStyle = 'rgba(40,30,20,0.18)'; g.beginPath(); g.roundRect(-122, -72, 260, 164, 18); g.fill(); g.fillStyle = o.col ?? '#e8eef0'; g.beginPath(); g.roundRect(-130, -82, 260, 164, 18); g.fill(); g.strokeStyle = ink; g.lineWidth = 6; g.stroke();
  g.fillStyle = SLATE; g.fillRect(-127, -54, 254, 30); g.fillStyle = ink; g.font = '800 52px Baloo, Noto'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(o.txt ?? 'ജിം', -104, 52); g.fillStyle = OCH; g.beginPath(); g.roundRect(46, 6, 56, 44, 8); g.fill(); g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(46, 28); g.lineTo(102, 28); g.moveTo(74, 6); g.lineTo(74, 50); g.stroke(); g.restore(); }
function aclock(g, x, y, r, hour, t, ring = 0, a = 1) { if (a <= 0) return; const ink = NB.style.ink; g.save(); g.globalAlpha *= a; g.translate(x + ring * 4 * Math.sin(t * 60), y); g.rotate(ring * 0.05 * Math.sin(t * 47)); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = ink; g.fillStyle = ink;
  g.lineWidth = r * .1; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * r * .55, r * .8); g.lineTo(sx * r * .78, r * 1.14); g.stroke(); g.save(); g.translate(sx * r * .62, -r * .92); g.rotate(sx * 0.6); g.fillStyle = OCH; g.beginPath(); g.ellipse(0, 0, r * .36, r * .24, 0, PI, TAU); g.closePath(); g.fill(); g.lineWidth = r * .07; g.stroke(); g.restore(); }
  g.lineWidth = r * .07; g.beginPath(); g.moveTo(0, -r); g.lineTo(0, -r * 1.24); g.stroke(); g.beginPath(); g.arc(0, -r * 1.28, r * .08, 0, TAU); g.fill();
  g.fillStyle = CREAM; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.lineWidth = r * .11; g.stroke(); g.lineWidth = r * .05; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; g.beginPath(); g.moveTo(Math.cos(an) * r * .78, Math.sin(an) * r * .78); g.lineTo(Math.cos(an) * r * (i % 3 ? .84 : .9), Math.sin(an) * r * (i % 3 ? .84 : .9)); g.stroke(); }
  const ha = hour / 12 * TAU - PI / 2, ma = hour * TAU - PI / 2; g.lineWidth = r * .1; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ha) * r * .46, Math.sin(ha) * r * .46); g.stroke(); g.lineWidth = r * .07; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ma) * r * .68, Math.sin(ma) * r * .68); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(0, 0, r * .08, 0, TAU); g.fill();
  g.restore(); if (ring > 0) for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) { g.save(); g.globalAlpha = a * ring * (0.5 + 0.5 * Math.sin(t * 20 + k)); g.strokeStyle = RED; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(x + sx * r * .62, y - r * .92, r * (.56 + k * .22), sx > 0 ? -1.2 : PI - 0.2 + 0.0, sx > 0 ? 0.2 : PI + 1.2); g.stroke(); g.restore(); } }
function hw(g, text, x, y, p, size, col, font) { if (p <= 0) return 0; g.save(); g.font = `${size}px ${font ?? 'Chilanka, Hand'}`; g.textAlign = 'left'; const w = g.measureText(text).width; g.beginPath(); g.rect(x - 14, y - size * 1.25, (w + 28) * eio(cl(p)), size * 1.9); g.clip(); g.fillStyle = col; g.fillText(text, x, y); g.restore(); return w; }
function glint(g, x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.fillStyle = '#fff8dc'; g.strokeStyle = NB.style.ink; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU - PI / 2, rr = i % 2 ? r * .28 : r; i ? g.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr) : g.moveTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
// TOMORROW'S ME · Over the shoe a thought cloud swells: a month with every day ticked. It bursts. Then small: ten footprints, one by one, along a short path; only after the tenth does the fee slip arrive.
const B1 = D * 0.391, B2 = D * 0.623, CXC = 580, CYC = 930, GY = 1436;
const S = NBX.scene({ seed: 805, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1030, 1.03], [B1, 548, 1010, 1.06], [B2, 540, 1050, 1.0], [D, 540, 1060, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [CXC, CYC, 330, 230] }, SLATE, 0.22, { t0: -1, dur: 0.5, m: { fn: t => ({ a: 1 - cl((t - B1) / 0.4) }) } }); far.wash({ e: [560, 1150, 400, 280] }, SAGE, 0.26, { t0: B1, dur: 1, blur: 40 });
mid.ink(-1.2, -0.2, b => { b.curve([[-200, GY + 4], [400, GY], [1300, GY + 3]], { w: 6 }); shoe(b, 236, GY, 0.56); b.hatch(80, GY + 12, 420, 16, 6, { dx: 22, dy: 4, col: 'gray' }); }, { pen: false });
const swell = t => { const u = cl((t - 0.1) / Math.max(1, B1 - 0.5)); return (0.72 + 0.5 * eout(u)) * (1 + 0.02 * Math.sin(t * 3)); }, popK = t => cl((t - B1 + 0.12) / 0.16);
mid.ink(-0.6, 0.25, b => { NBX.thought(b, CXC, CYC, 1.7); }, { pen: false, pivot: [CXC, CYC], t1: 0, boil: false, fn: t => ({ s: swell(t) * (1 + 0.25 * popK(t)), a: 1 - popK(t) }) });
const PATHF = [[372, 1350], [540, 1320], [690, 1250], [640, 1150], [480, 1110], [400, 1010], [480, 940], [620, 930]];
mid.live((g, t) => { const ink = NB.style.ink, pk = popK(t);
  if (pk < 1) { const s = swell(t) * (1 + 0.25 * pk), grow = cl((t - 0.3) / Math.max(1.2, B1 - 1.0)); g.save(); g.globalAlpha = 1 - pk; g.translate(CXC, CYC); g.scale(s, s); const tk = {}; for (let i = 0; i < 28; i++) tk[i] = 0.35 + i * Math.max(0.03, (B1 - 1.3) / 28 * 0.8); mgrid(g, -6, -4, 330, 236, 4, tk, t, { head: 'നാളത്തെ നമ്മൾ' }); g.restore(); }
  NBX.burst(g, CXC, CYC, 330, cl((t - B1 + 0.1) / 0.5), { n: 18, w: 7, col: SLDK });
  if (t > B1 - 0.1) for (let i = 0; i < 12; i++) { const u = cl((t - B1 + 0.1) / 0.9), an = i / 12 * TAU + 0.4; if (u >= 1) break; g.save(); g.globalAlpha = 1 - u; g.translate(CXC + Math.cos(an) * 260 * eout(u), CYC + Math.sin(an) * 170 * eout(u) + 160 * u * u); g.rotate(u * 5 + i); g.fillStyle = CREAM; g.strokeStyle = ink; g.lineWidth = 3; g.fillRect(-16, -14, 32, 28); g.strokeRect(-16, -14, 32, 28); tick(g, 0, 0, 0.32, 1, { w: 14 }); g.restore(); }
  // small start: ten prints
  const p1 = cl((t - B1 - 0.35) / 0.4) * 0.1, p2 = cl((t - B2 - 0.1) / Math.max(1.4, (D - B2) * 0.55)), p = Math.max(p1, 0.1 * (t > B2 ? 1 : 0) + 0.9 * p2 * (t > B2 ? 1 : 0), p1), n = Math.min(10, Math.floor(p * 10 + 0.001));
  if (t > B1) { g.save(); g.strokeStyle = 'rgba(43,36,32,0.35)'; g.lineWidth = 3; g.setLineDash([6, 14]); g.lineCap = 'round'; g.globalAlpha = cl((t - B1 - 0.2) / 0.4); g.beginPath(); PATHF.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore(); }
  NBX.footprints(g, PATHF, p, { n: 10, s: 1.25, col: SLDK });
  if (n > 0) { const pop = 1 + 0.18 * Math.sin(PI * cl((p * 10 - n) / 0.5)); g.save(); g.translate(760, 1290); g.scale(pop, pop); g.fillStyle = n === 10 ? RED : ink; g.font = '800 170px Baloo, Inter'; g.textAlign = 'center'; g.fillText(String(n), 0, 0); g.restore(); }
  const done = B2 + 0.1 + Math.max(1.4, (D - B2) * 0.55);
  NBX.tag(g, 'ചെറുതായി തുടങ്ങൂ', 540, 700, cl((t - B1 - 0.5) / 0.3), { size: 50, rot: -0.02 });
  NBX.tag(g, 'പത്ത് ദിവസം', 716, 1376, cl((t - B2 - 0.3) / 0.3), { size: 46, rot: 0.02, col: RED });
  // then the fee
  const fk = eout(cl((t - done - 0.1) / 0.45)); if (fk > 0) { g.save(); g.globalAlpha = cl(fk * 2); g.translate(mix(1160, 770, fk), 880); g.rotate(0.06 + (1 - fk) * 0.4); g.scale(0.8, 0.8); g.lineJoin = 'round'; g.fillStyle = 'rgba(40,30,20,0.18)'; g.fillRect(-152, -92, 320, 200); g.fillStyle = CREAM; g.fillRect(-160, -100, 320, 200); g.strokeStyle = ink; g.lineWidth = 7; g.strokeRect(-160, -100, 320, 200); g.fillStyle = ink; g.font = '800 58px Baloo, Noto'; g.textAlign = 'center'; g.fillText('ജിം ഫീസ്', 0, -22); g.strokeStyle = 'rgba(43,36,32,0.5)'; g.lineWidth = 3; g.setLineDash([3, 9]); for (const yy of [24, 62]) { g.beginPath(); g.moveTo(-120, yy); g.lineTo(yy > 40 ? 20 : 120, yy); g.stroke(); } g.restore(); NBX.arrow(g, [[655, 985], [680, 960], [700, 945]], cl((t - done - 0.4) / 0.3), { w: 7, head: 22 }); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };
