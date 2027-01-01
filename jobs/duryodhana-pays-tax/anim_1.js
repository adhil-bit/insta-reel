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
// WIDE · Malanada: a green hill, a worn footpath, a bare stone platform on top where maces stand. Push in to the platform; pull back to an old easy chair and walking stick: the villain is "grandfather" here.
const B1 = D * 0.226, B2 = D * 0.65, GY = 1440;
const S = NBX.scene({ seed: 702, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1040, 1.0], [B1, 556, 1026, 1.03], [B2 - 0.3, 650, 950, 1.24], [B2 + 0.9, 540, 1062, 1.0], [D, 540, 1070, 1.03]]);
const sky = S.layer(0.3), far = S.layer(0.6), mid = S.layer(1), near = S.layer(1.22);
sky.wash({ e: [760, 800, 300, 220] }, OCH, 0.32, { t0: -1, dur: 0.5, blur: 40 });
sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 690, s: 0.8, a: 0.6, speed: 30 }));
far.ridge(1120, 120, 'rgba(110,135,105,0.3)', { t0: -1, dur: 0.5, seed: 9, freq: 230 });
const HILL = [[-160, 1350], [120, 1310], [320, 1200], [450, 1085], [540, 1004], [600, 974], [830, 974], [900, 1012], [980, 1120], [1060, 1230], [1260, 1300]];
mid.wash({ p: [...HILL, [1260, 1520], [-160, 1520]] }, SAGE, 0.46, { t0: -0.8, dur: 0.8, blur: 14 });
mid.wash({ e: [715, 880, 230, 130] }, OCH, 0.4, { t0: B1, dur: 1.2, blur: 30 });
mid.ink(-0.3, 0.7, b => { b.curve(HILL, { w: 7 }); b.hatch(330, 1150, 170, 130, 7, { dx: 18, dy: -12, col: 'gray' }); b.hatch(900, 1090, 120, 170, 7, { dx: 12, dy: 14, col: 'gray' }); NBX.tree(b, 978, 1116, 0.56, { col: '#6f8f62' }); NBX.tree(b, 508, 1030, 0.36, { col: '#7d9a6a' }); }, { ghost: 0.2 });
const PATH = [[196, 1440], [268, 1342], [214, 1258], [330, 1166], [468, 1068], [596, 982]];
mid.ink(0.25, 1.0, b => { b.curve(PATH, { w: 28, col: 'rgba(238,225,190,0.95)', prof: 'root', amp: 1 }); b.curve(PATH.map(([x, y]) => [x - 17, y - 5]), { w: 2.4, dash: [10, 12], col: 'gray' }); b.curve(PATH.map(([x, y]) => [x + 17, y + 5]), { w: 2.4, dash: [10, 12], col: 'gray' }); }, { ghost: 0.2 });
// the platform: bare stone, steps, two lamp posts. No shrine, no idol.
mid.ink(0, 0.9, b => { b.push(715, 974, 1); b.fill([[-158, 0], [158, 0], [148, -64], [-148, -64]], { col: STONE, L: 40 }); b.fill([[-166, -64], [166, -64], [166, -82], [-166, -82]], { col: '#e6dcc6', L: 20 });
  b.poly([[-158, 0], [-148, -64], [-166, -64], [-166, -82], [166, -82], [166, -64], [148, -64], [158, 0]], { w: 6 }); b.line(-148, -64, 148, -64, { w: 3, prof: 'flat' });
  for (const [x0, yy] of [[-110, -32], [-40, -32], [70, -32], [-80, -48], [100, -48], [-120, -16], [110, -16]]) b.line(x0, yy, x0 + 44, yy, { w: 2.2, col: 'gray', prof: 'flat', amp: .5 });
  b.fill([[-38, 0], [38, 0], [30, -64], [-30, -64]], { col: '#e6dcc6', L: 10 }); b.poly([[-38, 0], [-30, -64], [30, -64], [38, 0]], { w: 4 }); for (const yy of [-16, -32, -48]) b.line(-34, yy, 34, yy, { w: 2.6, prof: 'flat', amp: .4 });
  for (const sx of [-1, 1]) { b.line(sx * 200, 0, sx * 200, -58, { w: 7, prof: 'flat' }); b.fill([[sx * 200 - 16, -58], [sx * 200 + 16, -58], [sx * 200 + 10, -48], [sx * 200 - 10, -48]], { L: 4 }); }
  b.pop(); }, { ghost: 0.2 });
mid.ink(0.5, 1.25, b => { mace(b, 645, 892, 0.2, { rot: -0.05 }); mace(b, 785, 892, 0.2, { rot: 0.05 }); mace(b, 715, 892, 0.27); }, { pivot: [715, 892], t1: 0, fn: t => ({ s: 1 + 0.08 * Math.sin(PI * cl((t - B1 - 0.3) / 0.5)) }) });
mid.live((g, t) => { const a = cl((t - B1) / 0.5); if (a > 0) for (const sx of [-1, 1]) NBX.flame(g, 715 + sx * 200, 916, 0.55, t + sx, { a, glow: 70 });
  NBX.burst(g, 715, 780, 150, cl((t - B1 - 0.35) / 0.6), { n: 12, w: 4, col: BRDK }); });
// two villagers on the path (small, secondary)
mid.ink(-1, -0.5, b => { NBX.person(b, 0, 0, 86, { pose: 'walk' }); NBX.person(b, -44, 16, 78, { pose: 'walk', kind: 'woman' }); }, { pen: false, pivot: [0, 0], t1: 0, boil: false, fn: t => { const u = eio(cl((t - B1 + 0.1) / Math.max(1.5, B2 - B1 + 0.8))) * 3.2, i = Math.min(3, Math.floor(u)), q = u - i, P = PATH.slice(1); return { dx: mix(P[i][0], P[i + 1][0], q), dy: mix(P[i][1], P[i + 1][1], q) + 2.5 * Math.sin(t * 9), a: cl((t - B1 + 0.2) / 0.3), s: 1 - 0.1 * u }; } });
near.ink(0.45, 1.3, b => NBX.palm(b, 86, 1462, 0.78, { lean: 56 }), { pivot: [86, 1462], sway: 0.014, ghost: 0.2 });
near.wash({ e: [770, 1300, 230, 170] }, OCH, 0.42, { t0: B2, dur: 0.8, blur: 30 });
near.ink(B2 + 0.05, B2 + 1.0, b => { b.curve([[540, GY + 4], [760, GY], [1010, GY + 5]], { w: 6 }); b.hatch(600, GY + 12, 340, 16, 6, { dx: 22, dy: 4, col: 'gray' }); chair(b, 770, GY + 2, 0.92); }, { ghost: 0 });
mid.live((g, t) => { NBX.tag(g, 'മലനട', 470, 800, cl((t - 0.5) / 0.3), { size: 56, to: [610, 886] });
  NBX.tag(g, 'അപൂർവ്വം', 880, 770, cl((t - B1 - 0.6) / 0.3) * (1 - cl((t - B2 - 0.2) / 0.3)), { size: 46, rot: 0.03, col: '#b5281f' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { const T2 = B2 + (D - B2) * 0.42, T3 = B2 + (D - B2) * 0.55;
  NBX.tag(g, 'വില്ലൻ', 430, 1270, cl((t - B2 - 0.25) / 0.3), { size: 50, rot: -0.03 });
  const sp = eio(cl((t - T2) / 0.3)); if (sp > 0) { g.strokeStyle = NB.style.accent; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(330, 1268); g.lineTo(330 + 200 * sp, 1268 - 12 * sp); g.stroke(); }
  NBX.tag(g, 'അപ്പൂപ്പൻ', 430, 1380, cl((t - T3) / 0.3), { size: 62, rot: 0.02, col: '#b5281f' });
  NBX.arrow(g, [[640, 1372], [680, 1330], [700, 1290]], cl((t - T3 - 0.3) / 0.4), { w: 6, head: 22 });
  NBX.ticks(g, 1, 6, t); }); };
