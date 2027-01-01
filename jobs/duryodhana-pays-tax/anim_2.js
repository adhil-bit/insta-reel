NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2, mix = NBX.mix, eio = NBX.eio, eout = NBX.eout, back = NBX.back;
const OCH = '#d9b25a', TER = '#c0704a', SAGE = '#8fa07a', LIL = '#a99fc0', CREAM = '#fbf6e6', BRASS = '#cf9f3f', BRDK = '#9a6f2a', STONE = '#cfc4ae', BLUEINK = '#1d3a8a';
// ornate mace, upright; (x, y) = foot of the shaft. About 650 * s tall.
function mace(b, x, y, s = 1, o = {}) { b.push(x, y, s, o.rot ?? 0); const F = o.flat, col = F ?? BRASS, dk = F ?? BRDK, k = F ?? null, pp = F ?? 'paper';
  b.disc(0, -16, 22, { col: dk, L: 10 }, 16); b.circle(0, -16, 22, { w: 4.5, col: k }, 16);
  b.box(-12, -332, 24, 302, { col, L: 40 }); b.line(-12, -30, -12, -332, { w: 5, col: k }); b.line(12, -30, 12, -332, { w: 5, col: k });
  for (const yy of [-62, -76, -196, -210, -300]) b.line(-16, yy, 16, yy, { w: 4.5, prof: 'flat', col: k, amp: .5 });
  for (let i = 0; i < 7; i++) b.line(-10, -98 - i * 14, 10, -90 - i * 14, { w: 2.4, prof: 'flat', col: k, amp: .4 });
  b.fill([[-24, -330], [24, -330], [36, -356], [-36, -356]], { col: dk, L: 10 }); b.poly([[-24, -330], [24, -330], [36, -356], [-36, -356], [-24, -330]], { w: 4.5, col: k });
  const hd = [[-30, -354], [-86, -392], [-108, -452], [-94, -514], [-52, -558], [0, -574], [52, -558], [94, -514], [108, -452], [86, -392], [30, -354]];
  b.fill(hd, { col, smooth: true, L: 80 }); b.loop(hd, { w: 7, col: k });
  for (const q of [-74, -38, 0, 38, 74]) b.curve([[q * .2, -360], [q * .92, -402], [q, -458], [q * .8, -522], [q * .16, -568]], { w: q ? 3.6 : 3, col: k, amp: .6 });
  b.curve([[-106, -446], [-50, -430], [0, -426], [50, -430], [106, -446]], { w: 4, col: k }); b.curve([[-107, -468], [-50, -452], [0, -448], [50, -452], [107, -468]], { w: 4, col: k });
  for (const q of [-84, -56, -19, 19, 56, 84]) b.disc(q, -448 + Math.abs(q) * .12, 5.5, { col: k, L: 3 });
  b.curve([[-70, -500], [-82, -460], [-74, -420]], { w: 5, col: pp, prof: 'tip' });
  b.fill([[-18, -570], [18, -570], [12, -594], [-12, -594]], { col: dk, L: 6 }); b.poly([[-18, -572], [-12, -594], [12, -594], [18, -572]], { w: 4, col: k });
  b.disc(0, -610, 19, { col, L: 8 }); b.circle(0, -610, 19, { w: 4.5, col: k }); b.line(0, -629, 0, -654, { w: 7, prof: 'tip', col: k });
  const A = { head: b.pt(0, -460), top: b.pt(0, -654) }; b.pop(); return A; }
function hw(g, text, x, y, p, size, col, font) { if (p <= 0) return 0; g.save(); g.font = `${size}px ${font ?? 'Chilanka, Hand'}`; g.textAlign = 'left'; const w = g.measureText(text).width; g.beginPath(); g.rect(x - 14, y - size * 1.25, (w + 28) * eio(cl(p)), size * 1.9); g.clip(); g.fillStyle = col; g.fillText(text, x, y); g.restore(); return w; }
function zig(g, x, y, w, amp = 5, lw = 3) { g.lineWidth = lw; g.beginPath(); const n = Math.max(3, Math.round(w / 13)); for (let i = 0; i <= n; i++) { const yy = y + (i % 2 ? -amp : amp) * (.5 + .5 * Math.sin(i * 1.9 + x)); i ? g.lineTo(x + w * i / n, yy) : g.moveTo(x, yy); } g.stroke(); }
// land-tax receipt: o.name (handwritten, reveal o.np), o.mark = round stamp alpha
function rcpt(g, x, y, s, rot, o = {}) { const a = o.a ?? 1; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); const ink = NB.style.ink, w = 500, h = 580, red = NB.style.accent; g.lineJoin = 'round'; g.lineCap = 'round';
  const path = d => { g.beginPath(); g.moveTo(-w / 2 + d, -h / 2 + d); for (let i = 1; i <= 20; i++) g.lineTo(-w / 2 + w * i / 20 + d, -h / 2 + (i % 2 ? 10 : 0) + d); g.lineTo(w / 2 + d, h / 2 + d); g.lineTo(-w / 2 + d, h / 2 + d); g.closePath(); };
  g.fillStyle = 'rgba(40,30,20,0.2)'; path(14); g.fill(); g.fillStyle = o.col ?? CREAM; path(0); g.fill(); g.strokeStyle = ink; g.lineWidth = 6; g.stroke();
  g.fillStyle = ink; g.font = '800 60px Baloo, Noto'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('ഭൂനികുതി', 0, -h / 2 + 96);
  g.lineWidth = 4; g.beginPath(); g.moveTo(-w / 2 + 34, -h / 2 + 122); g.lineTo(w / 2 - 34, -h / 2 + 122); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 34, -h / 2 + 132); g.lineTo(w / 2 - 34, -h / 2 + 132); g.stroke();
  g.strokeStyle = 'rgba(43,36,32,0.55)'; zig(g, -w / 2 + 40, -h / 2 + 164, 120, 4, 2.6); zig(g, w / 2 - 150, -h / 2 + 164, 110, 4, 2.6);
  g.fillStyle = ink; g.font = '700 42px Baloo, Noto'; g.textAlign = 'left'; g.fillText('പേര്', -w / 2 + 36, -34);
  g.strokeStyle = 'rgba(43,36,32,0.6)'; g.lineWidth = 3; g.setLineDash([3, 9]); g.beginPath(); g.moveTo(-w / 2 + 136, -24); g.lineTo(w / 2 - 30, -24); g.stroke(); g.setLineDash([]);
  if (o.name) hw(g, o.name, -w / 2 + 146, -38, o.np ?? 1, o.ns ?? 60, o.ncol ?? BLUEINK);
  g.strokeStyle = 'rgba(43,36,32,0.5)'; for (let r = 0; r < 3; r++) { const yy = 52 + r * 56; zig(g, -w / 2 + 38, yy, 130 - r * 18, 4, 2.6); g.save(); g.setLineDash([3, 9]); g.lineWidth = 2.4; g.beginPath(); g.moveTo(-w / 2 + 190, yy + 6); g.lineTo(w / 2 - 150, yy + 6); g.stroke(); g.restore(); zig(g, w / 2 - 130, yy, 92, 4, 2.6); }
  g.strokeStyle = ink; g.lineWidth = 4; g.strokeRect(-w / 2 + 34, h / 2 - 96, 190, 62); g.fillStyle = ink; g.font = '800 40px Inter, Baloo'; g.fillText('₹', -w / 2 + 48, h / 2 - 50); g.strokeStyle = 'rgba(43,36,32,0.7)'; zig(g, -w / 2 + 92, h / 2 - 64, 110, 6, 3.4);
  if (o.mark > 0) rmark(g, 128, 186, 1, -0.3, o.mark);
  g.restore(); }
// generic round rubber-stamp impression (no emblem)
function rmark(g, x, y, s, rot, a) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= 0.82 * a; const red = NB.style.accent; g.strokeStyle = red; g.fillStyle = red; g.lineCap = 'round';
  g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 66, 0.2, 6.0); g.stroke(); g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, 44, 0, TAU); g.stroke();
  for (let i = 0; i < 18; i++) { if (i % 6 === 5) continue; const an = i / 18 * TAU; g.lineWidth = 4; g.beginPath(); g.moveTo(Math.cos(an) * 51, Math.sin(an) * 51); g.lineTo(Math.cos(an + .16) * 58, Math.sin(an + .16) * 58); g.stroke(); }
  g.lineWidth = 8; g.beginPath(); g.moveTo(-20, 0); g.lineTo(-6, 16); g.lineTo(22, -18); g.stroke(); g.restore(); }
// rubber stamp tool (wooden handle, round rubber base); (x, y) = centre of the base
function rstamp(g, x, y, s = 1, rot = 0, lift = 0) { const ink = NB.style.ink; g.save(); g.fillStyle = `rgba(40,30,20,${0.22 - 0.1 * lift})`; g.beginPath(); g.ellipse(x + 10 + 30 * lift, y + 12 + 60 * lift, 70 * s * (1 + .3 * lift), 24 * s, 0, 0, TAU); g.fill();
  g.translate(x, y - 90 * lift); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 6;
  g.fillStyle = '#3a2e28'; g.beginPath(); g.ellipse(0, 0, 64, 24, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#8a5a34'; g.beginPath(); g.moveTo(-64, -2); g.lineTo(-58, -40); g.ellipse(0, -40, 58, 20, 0, PI, 0, true); g.lineTo(64, -2); g.ellipse(0, -2, 64, 24, 0, 0, PI); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#a9743f'; g.beginPath(); g.ellipse(0, -40, 58, 20, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = '#8a5a34'; g.beginPath(); g.moveTo(-20, -42); g.lineTo(-15, -112); g.lineTo(15, -112); g.lineTo(20, -42); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#b5834a'; g.beginPath(); g.ellipse(0, -140, 44, 38, 0, 0, TAU); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,240,210,0.6)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.arc(0, -140, 28, 3.5, 4.6); g.stroke(); g.restore(); }
// planter's easy chair with a cloth sling and a walking stick leaning on it; (x, y) = floor under the middle
function chair(b, x, y, s = 1, o = {}) { b.push(x, y, s, 0, o.flip ? -1 : 1); const wd = '#7a4a36';
  b.fill([[-152, -318], [-112, -204], [-52, -130], [40, -114], [134, -130], [130, -110], [38, -92], [-62, -106], [-128, -190], [-170, -310]], { col: o.cloth ?? '#ead9b0', L: 40 });
  b.curve([[-152, -318], [-112, -204], [-52, -130], [40, -114], [134, -130]], { w: 5 }); b.curve([[-170, -310], [-128, -190], [-62, -106], [38, -92], [130, -110]], { w: 3.4, prof: 'flat' });
  for (const u of [.25, .5, .75]) b.curve([[-152 - 18 * u, -318 + 8 * u], [-112 - 16 * u, -204 + 14 * u], [-52 - 10 * u, -130 + 24 * u], [40 - 2 * u, -114 + 22 * u], [134 - 4 * u, -130 + 20 * u]], { w: 2, col: 'rgba(192,112,74,0.7)', prof: 'flat', amp: .5 });
  b.line(120, 0, -164, -330, { w: 12, col: wd, prof: 'flat' }); b.line(-130, 0, 142, -128, { w: 12, col: wd, prof: 'flat' }); b.line(130, 0, 130, -178, { w: 11, col: wd, prof: 'flat' });
  b.line(-150, -178, 218, -178, { w: 14, col: wd, prof: 'flat' }); b.line(-150, -187, 218, -187, { w: 2.6, prof: 'flat', amp: .5 }); b.line(-150, -169, 218, -169, { w: 2.6, prof: 'flat', amp: .5 });
  b.disc(-164, -330, 10, { L: 4 }); b.disc(218, -178, 9, { L: 4 }); b.line(-144, 0, -112, 0, { w: 6 }); b.line(108, 0, 146, 0, { w: 6 });
  if (o.stick !== false) b.curve([[206, 0], [190, -150], [172, -300], [164, -336], [144, -360], [116, -350], [112, -322]], { w: 10, col: '#4a3020', prof: 'flat', amp: .8 });
  b.pop(); }
// round clay pot; (x, y) = base centre, mouth at (0, -206) * s
function kudam(b, x, y, s = 1, o = {}) { b.push(x, y, s); const cb = o.col ?? TER, cd = o.dk ?? '#a85c3a';
  b.disc(0, -96, 100, { col: cb, L: 60 }, 94); b.circle(0, -96, 100, { w: 7 }, 94);
  b.fill([[-46, -178], [46, -178], [54, -204], [-54, -204]], { col: cd, L: 10 }); b.line(-46, -178, -54, -204, { w: 5 }); b.line(46, -178, 54, -204, { w: 5 });
  b.disc(0, -206, 60, { col: cd, L: 10 }, 13); b.circle(0, -206, 60, { w: 5 }, 13); b.disc(0, -206, 40, { col: '#3a2a22', L: 6 }, 7);
  b.curve([[-94, -120], [-40, -102], [40, -102], [94, -120]], { w: 3, col: 'paper', prof: 'flat' }); b.curve([[-66, -140], [-78, -100], [-66, -58]], { w: 6, col: 'paper', prof: 'tip' });
  for (let i = 0; i < 7; i++) b.line(-72 + i * 24, -88, -60 + i * 24, -76, { w: 2.6, col: 'paper', prof: 'flat', amp: .3 });
  b.pop(); }
function cup(g, x, y, s, rot, level) { const ink = NB.style.ink; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 6;
  g.fillStyle = '#c67a52'; g.beginPath(); g.moveTo(-82, -88); g.bezierCurveTo(-78, -22, -52, 0, -34, 0); g.lineTo(34, 0); g.bezierCurveTo(52, 0, 78, -22, 82, -88); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#8f4f33'; g.beginPath(); g.ellipse(0, -88, 82, 20, 0, 0, TAU); g.fill(); g.stroke();
  if (level > 0.02) { g.fillStyle = '#f7f2e3'; g.beginPath(); g.ellipse(0, -86 + (1 - level) * 8, 72 * (.55 + .45 * level), 15 * (.5 + .5 * level), 0, 0, TAU); g.fill(); g.lineWidth = 2.5; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-40 + i * 20, -88 + (i % 2) * 5, 5 * level, 0, TAU); g.fill(); } }
  g.strokeStyle = 'rgba(255,240,220,0.55)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-62, -62); g.quadraticCurveTo(-56, -28, -40, -14); g.stroke(); g.restore(); }
// CLOSE · The stone platform, face on. The place where an idol would stand is empty (dashed niche, crossed). Then three ornate maces are brushed in, upright.
const B1 = D * 0.343, B2 = D * 0.567, PY = 1296;
const S = NBX.scene({ seed: 703, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1076, 1.04], [B1, 540, 1070, 1.0], [B2, 540, 1080, 1.01], [D, 540, 1088, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.2);
far.ridge(1180, 90, 'rgba(110,135,105,0.28)', { t0: -1, dur: 0.5, seed: 5, freq: 260 });
far.wash({ e: [540, 980, 330, 330] }, OCH, 0.36, { t0: B1, dur: 0.9, blur: 40 });
far.wash({ e: [540, 1010, 260, 250] }, '#b8b0a0', 0.2, { t0: -1, dur: 0.5, blur: 40, m: { fn: t => ({ a: 1 - cl((t - B1) / 0.5) }) } });
mid.ink(-1.2, 0.1, b => { b.fill([[110, PY], [970, PY], [990, PY + 112], [90, PY + 112]], { col: STONE, L: 60 }); b.fill([[90, PY - 26], [990, PY - 26], [990, PY], [90, PY]], { col: '#e6dcc6', L: 30 });
  b.poly([[90, PY + 112], [110, PY], [90, PY], [90, PY - 26], [990, PY - 26], [990, PY], [970, PY], [990, PY + 112]], { w: 7 }); b.line(112, PY, 968, PY, { w: 3, prof: 'flat' });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 130 + i * 146 + (r % 2) * 70, y = PY + 28 + r * 30; if (x > 420 && x < 600) continue; b.line(x, y, x + 84, y, { w: 2.4, col: 'gray', prof: 'flat', amp: .6 }); if ((i + r) % 2) b.line(x, y, x, y + 22, { w: 2.4, col: 'gray', prof: 'flat', amp: .4 }); }
  b.fill([[440, PY + 112], [640, PY + 112], [626, PY], [454, PY]], { col: '#e6dcc6', L: 20 }); b.poly([[440, PY + 112], [454, PY], [626, PY], [640, PY + 112]], { w: 5 }); for (const yy of [28, 56, 84]) b.line(448, PY + yy, 632, PY + yy, { w: 3, prof: 'flat', amp: .5 });
  b.line(-200, PY + 114, 1280, PY + 112, { w: 6 }); b.hatch(120, PY + 124, 800, 18, 10, { dx: 24, dy: 4, col: 'gray' });
  for (const x of [156, 924]) { b.line(x, PY - 26, x, PY - 120, { w: 9, prof: 'flat' }); b.fill([[x - 30, PY - 120], [x + 30, PY - 120], [x + 18, PY - 100], [x - 18, PY - 100]], { L: 8 }); b.line(x - 22, PY - 26, x + 22, PY - 26, { w: 7 }); }
}, { pen: false });
// the empty place
mid.ink(-0.6, 0.25, b => { b.poly([[400, PY - 30], [400, PY - 360], [440, PY - 470], [540, PY - 520], [640, PY - 470], [680, PY - 360], [680, PY - 30]], { w: 4, dash: [14, 14], col: 'gray' }); }, { t1: 0, pen: false, fn: t => ({ a: 1 - cl((t - B1 + 0.15) / 0.3) }) });
mid.ink(B1 - 0.2, B1 + 0.75, b => { mace(b, 318, PY - 26, 0.7, { rot: -0.05 }); mace(b, 762, PY - 26, 0.7, { rot: 0.05 }); mace(b, 540, PY - 26, 0.88); }, { ghost: 0 });
mid.live((g, t) => { for (const x of [156, 924]) NBX.flame(g, x, PY - 122, 0.9, t + x, { glow: 110 });
  NBX.cross(g, 540, PY - 270, 74, cl((t - 0.45) / 0.4) * (t < B1 - 0.05 ? 1 : 0), { w: 12 });
  const sw = cl((t - B2) / 0.55); if (sw > 0 && sw < 1) { g.save(); g.globalAlpha = 0.7 * Math.sin(PI * sw); g.strokeStyle = '#fff6d8'; g.lineWidth = 16; g.lineCap = 'round'; const yy = mix(PY - 130, PY - 560, sw); g.beginPath(); g.moveTo(500, yy + 24); g.lineTo(580, yy - 24); g.stroke(); g.restore(); }
  NBX.burst(g, 540, PY - 430, 210, cl((t - B2 - 0.1) / 0.6), { n: 14, w: 6, col: BRDK });
  for (let i = 0; i < 7; i++) { const u = (t * 0.13 + i / 7) % 1, x = 120 + i * 140 + 40 * Math.sin(t * 0.9 + i * 2), y = 620 + u * 700; g.save(); g.globalAlpha = 0.55 * Math.min(1, u * 5, (1 - u) * 5); g.translate(x, y); g.rotate(t * 1.4 + i); g.fillStyle = i % 2 ? '#c0704a' : '#8fa07a'; g.beginPath(); g.ellipse(0, 0, 11, 5, 0, 0, TAU); g.fill(); g.restore(); } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'വിഗ്രഹമില്ല', 540, 690, cl((t - 0.2) / 0.25) * (1 - cl((t - B1 + 0.1) / 0.25)), { size: 56 });
  NBX.tag(g, 'ഗദകൾ', 236, 730, cl((t - B1 - 0.55) / 0.25), { size: 60, rot: -0.03 });
  NBX.tag(g, 'ഇഷ്ട ആയുധം', 742, 700, cl((t - B2 - 0.25) / 0.25), { size: 46, rot: 0.025, col: '#b5281f' });
  NBX.ticks(g, 2, 6, t); }); };
