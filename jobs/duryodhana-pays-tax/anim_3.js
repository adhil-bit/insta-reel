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
// LEGEND (dreamlike lilac) · Footprints climb a hill under a hard sun, slower and slower. Then, close: a clay pot tips, toddy fills a clay cup, the cup lifts and comes back empty.
const B1 = D * 0.127, B2 = D * 0.532, B3 = D * 0.785, GY = 1372, CX = 724;
const S = NBX.scene({ seed: 704, wipeIn: true, wipeOut: true, tone: ['#5a4f86', 0.34] });
S.cam([[0, 540, 1040, 1.02], [B2, 565, 1024, 1.06], [B2 + 0.8, 548, 1076, 1.0], [D, 544, 1086, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.12);
const fadeA = t => 1 - 0.84 * eio(cl((t - B2 + 0.25) / 0.6)), FM = { fn: t => ({ a: fadeA(t) }) };
far.wash({ e: [236, 800, 120, 120] }, TER, 0.5, { t0: -0.5, dur: 0.8, blur: 26, m: { breathe: 0.06, hz: 0.5, fn: t => ({ a: fadeA(t) }) } });
far.ridge(1150, 100, 'rgba(120,110,160,0.3)', { t0: -1, dur: 0.5, seed: 12, freq: 240 });
const HILL = [[-160, 1450], [80, 1404], [260, 1292], [400, 1134], [520, 1014], [640, 944], [770, 934], [884, 992], [990, 1122], [1260, 1256]];
mid.wash({ p: [...HILL, [1260, 1520], [-160, 1520]] }, LIL, 0.5, { t0: -0.7, dur: 0.8, blur: 18, m: FM });
mid.ink(-0.2, 0.8, b => { b.curve(HILL, { w: 6, col: 'rgba(50,44,70,0.9)' }); b.hatch(820, 1080, 170, 200, 8, { dx: 12, dy: 14, col: 'gray' });
  const P = [[150, 1400], [300, 1330], [262, 1240], [420, 1180], [402, 1092], [540, 1040], [640, 966]]; b.curve(P, { w: 3, dash: [8, 14], col: 'gray' }); }, { ghost: 0.2, t1: 0, fn: FM.fn });
mid.ink(0.3, 1.2, b => { NBX.palm(b, 728, 940, 0.46, { lean: 40, trunk: 'rgba(50,44,70,1)' }); b.disc(752, 726, 11, { L: 4 }, 12); b.line(752, 714, 748, 700, { w: 2.4, prof: 'flat' }); }, { pivot: [728, 940], sway: 0.012, ghost: 0.2, t1: 1.2, fn: FM.fn });
const FP = [[150, 1408], [296, 1338], [262, 1246], [416, 1186], [402, 1098], [536, 1046], [632, 972]];
mid.live((g, t) => { const a = fadeA(t), p = Math.pow(cl((t - B1) / Math.max(1.2, B2 - B1 - 0.5)), 0.72); g.save(); g.globalAlpha = a;
  NBX.footprints(g, FP, p, { n: 13, s: 0.95, shrink: 0.42, col: 'rgba(50,44,70,0.9)' });
  for (const [x, y, k] of [[330, 1290, 1], [470, 1130, .8], [860, 1180, 1]]) NBX.steam(g, x, y, k, t + x, { a: 0.5 * cl((t - B1) / 0.6), n: 2, h: 120 });
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + t * 0.25, r0 = 150 + 8 * Math.sin(t * 3 + i), r1 = r0 + 34 + (i % 2) * 18; g.strokeStyle = 'rgba(192,112,74,0.55)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(236 + Math.cos(an) * r0, 800 + Math.sin(an) * r0); g.lineTo(236 + Math.cos(an) * r1, 800 + Math.sin(an) * r1); g.stroke(); }
  g.restore();
  NBX.tag(g, 'ഐതിഹ്യം', 560, 668, cl((t - 0.25) / 0.3) * (1 - cl((t - B2 + 0.2) / 0.3)), { size: 54 });
  NBX.tag(g, 'ദാഹിച്ചു', 770, 1270, cl((t - B1 - (B2 - B1) * 0.55) / 0.3) * (1 - cl((t - B2 + 0.2) / 0.3)), { size: 52, rot: 0.03, col: '#b5281f' }); });
// close: ground, pot, cup
near.wash({ e: [560, 1200, 420, 260] }, '#efe6d2', 0.75, { t0: B2 - 0.2, dur: 0.7, blur: 50, flat: true });
near.wash({ e: [600, 1300, 300, 130] }, OCH, 0.3, { t0: B3, dur: 0.9, blur: 30 });
near.ink(B2 - 0.25, B2 + 0.45, b => { b.curve([[120, GY + 4], [400, GY], [700, GY + 5], [980, GY]], { w: 6 }); b.hatch(250, GY + 14, 560, 22, 9, { dx: 24, dy: 4, col: 'gray' }); }, { ghost: 0 });
const tiltK = t => eio(cl((t - B2 - 0.45) / 0.5)) * (1 - eio(cl((t - B3 + 0.5) / 0.4))), ANG = 0.98, PV = [448, GY];
near.ink(B2 - 0.2, B2 + 0.45, b => kudam(b, 360, GY, 1.25), { ghost: 0, pivot: PV, t1: 0, fn: t => ({ rot: ANG * tiltK(t) }) });
near.live((g, t) => { const a = cl((t - B2 + 0.1) / 0.4); if (a <= 0) return; const k = tiltK(t), an = ANG * k, mx = PV[0] + (-88) * Math.cos(an) + 257 * Math.sin(an), my = PV[1] + (-88) * Math.sin(an) - 257 * Math.cos(an);
  const flow = cl((t - B2 - 0.9) / 0.2) * (1 - cl((t - B3 + 0.55) / 0.15)), fill = cl((t - B2 - 1.05) / Math.max(0.5, B3 - B2 - 1.7)), dr = t - B3, hold = Math.max(1.0, (D - B3) * 0.5), up = eio(cl(dr / 0.45)) * (1 - eio(cl((dr - hold) / 0.4))), level = fill * (1 - cl((dr - 0.35) / 0.6));
  const cx = CX - 50 * up, cy = GY - 170 * up, rot = -0.6 * up;
  if (flow > 0) { g.save(); g.lineCap = 'round'; const ex = CX - 6, ey = GY - 114; for (const [lw, col] of [[20, NB.style.ink], [13, '#f7f2e3']]) { g.strokeStyle = col; g.lineWidth = lw * flow; g.beginPath(); g.moveTo(mx + 6, my + 4); g.quadraticCurveTo(mx + 60 + 4 * Math.sin(t * 14), my + 6, ex + 3 * Math.sin(t * 11), ey); g.stroke(); } g.restore(); }
  g.save(); g.globalAlpha = a; cup(g, cx, cy, 1.32, rot, level); g.restore();
  if (flow > 0) for (let i = 0; i < 4; i++) { const u = (t * 2.2 + i / 4) % 1; g.fillStyle = 'rgba(247,242,227,0.95)'; g.strokeStyle = NB.style.ink; g.lineWidth = 2; g.beginPath(); g.arc(CX + (i - 1.5) * 34 * u, GY - 128 - 50 * Math.sin(PI * u), 5 * (1 - u), 0, TAU); g.fill(); g.stroke(); }
  NBX.burst(g, CX, GY - 90, 230, cl((dr - hold - 0.3) / 0.6), { n: 12, w: 6, col: TER });
  NBX.tag(g, 'കള്ള്', 810, 1090, cl((t - B2 - 1.1) / 0.3), { size: 58, rot: 0.03, to: [CX + 50, GY - 124] });
  NBX.tag(g, 'സന്തോഷത്തോടെ', 560, 830, cl((dr - 0.6) / 0.3), { size: 54, rot: -0.02, col: '#b5281f' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };
