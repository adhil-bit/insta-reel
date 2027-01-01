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
// OFFICE, side view · A desk with a stack of ledgers and a spike of old receipts under the office board. This year's receipt rises, the name is written in, the rubber stamp comes down: the record is correct.
const B1 = D * 0.133, B2 = D * 0.625, DY = 1236, RX = 624, RY = 968, RS = 0.78, RR = -0.03;
const S = NBX.scene({ seed: 705, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1060, 1.04], [B1, 540, 1040, 1.0], [B2, 548, 1030, 1.03], [D, 540, 1024, 1.06]]); S.shake(B2 + 0.36, 11, 0.3);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [-300, 640, 1700, 640] }, '#d8c9a4', 0.3, { t0: -1, dur: 0.5, blur: 30, flat: true });
far.wash({ e: [640, 980, 330, 300] }, OCH, 0.3, { t0: B1, dur: 1 });
// hanging office board
mid.ink(-1, 0.3, b => { b.line(190, 600, 200, 664, { w: 3, prof: 'flat' }); b.line(470, 600, 460, 664, { w: 3, prof: 'flat' }); b.fill([[150, 664], [510, 664], [510, 752], [150, 752]], { col: '#2f3b46', L: 50 }); b.rect(150, 664, 360, 88, { w: 6 }); b.text('വില്ലേജ് ഓഫീസ്', 330, 724, { size: 44, col: 'paper', font: 'Baloo, Noto', weight: '800', L: 40 }); }, { pen: false, pivot: [330, 600], sway: 0.006, hz: 0.3 });
// desk
mid.ink(-0.3, 0.8, b => { b.fill([[110, DY], [970, DY], [970, DY + 30], [110, DY + 30]], { col: '#9a7a52', L: 50 }); b.rect(110, DY, 860, 30, { w: 6 }); b.line(150, DY + 30, 150, DY + 160, { w: 10, prof: 'flat' }); b.line(930, DY + 30, 930, DY + 160, { w: 10, prof: 'flat' });
  b.fill([[620, DY + 30], [900, DY + 30], [900, DY + 120], [620, DY + 120]], { col: '#b98d5a', L: 30 }); b.rect(620, DY + 30, 280, 90, { w: 5 }); b.line(730, DY + 76, 790, DY + 76, { w: 7 }); b.line(-100, DY + 160, 1200, DY + 160, { w: 5 });
  // ledgers
  const cols = ['#7a4a36', '#5f7286', '#8a6a3a', '#7a4a36']; for (let i = 0; i < 4; i++) { const y = DY - 38 - i * 38, dx = (i % 2) * 14 - 6; b.fill([[160 + dx, y], [380 + dx, y], [380 + dx, y + 38], [160 + dx, y + 38]], { col: cols[i], L: 20 }); b.rect(160 + dx, y, 220, 38, { w: 5 }); b.fill([[366 + dx, y + 6], [380 + dx, y + 6], [380 + dx, y + 32], [366 + dx, y + 32]], { col: CREAM, L: 4 }); b.line(190 + dx, y + 4, 190 + dx, y + 34, { w: 2.6, col: 'paper', prof: 'flat', amp: .3 }); }
  // ink pad
  b.fill([[760, DY - 22], [930, DY - 22], [930, DY], [760, DY]], { col: '#4a545e', L: 10 }); b.rect(760, DY - 22, 170, 22, { w: 5 }); b.line(770, DY - 22, 920, DY - 22, { w: 5, col: 'accent', prof: 'flat' });
  // spike
  b.fill([[430, DY - 12], [540, DY - 12], [550, DY], [420, DY]], { col: '#3a2e28', L: 8 }); b.line(485, DY - 12, 485, DY - 170, { w: 4, prof: 'tip' }); }, { ghost: 0.22 });
const hitT = B2 + 0.36, cs = Math.cos(RR), sn = Math.sin(RR), SX = RX + RS * (128 * cs - 186 * sn), SY = RY + RS * (128 * sn + 186 * cs);
function slip(g, x, y, rot, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.fillStyle = CREAM; g.strokeStyle = NB.style.ink; g.lineWidth = 3.5; g.beginPath(); g.rect(-70, -9, 140, 18); g.fill(); g.stroke(); g.strokeStyle = 'rgba(29,58,138,0.8)'; zig(g, -54, 0, 60, 3, 2.2); g.restore(); }
mid.live((g, t) => { const span = Math.max(1.6, B2 - B1 - 1.2);
  for (let i = 0; i < 6; i++) { const t0 = i < 2 ? -9 : B1 + 0.5 + (i - 2) * span / 4.4, u = cl((t - t0) / 0.7), e = eout(u), ty = DY - 22 - i * 19; slip(g, 485 + (1 - e) * (-150 + 60 * Math.sin(u * 9 + i)), mix(ty - 430, ty, e * e), (i % 2 ? 0.07 : -0.06) + (1 - e) * 1.2 * Math.sin(u * 7 + i), cl(u * 4)); }
  g.strokeStyle = NB.style.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(485, DY - 140); g.lineTo(485, DY - 172); g.stroke();
  const ra = eout(cl((t - B1 + 0.1) / 0.6)), pop = 1 + 0.04 * Math.sin(PI * cl((t - hitT) / 0.3));
  if (ra > 0) rcpt(g, RX, RY + (1 - ra) * 200, RS * pop * (0.7 + 0.3 * ra), RR + (1 - ra) * 0.3 + 0.006 * Math.sin(t * 1.4), { a: cl(ra * 2), name: 'ദുര്യോധനൻ', np: cl((t - B1 - 0.7) / 1.1), mark: t >= hitT ? 1 : 0 });
  const np = cl((t - B1 - 0.7) / 1.1); if (np > 0 && np < 1) NB.tool(g, RX + RS * (-104 + 290 * eio(np)), RY + RS * (-44 + 8 * Math.sin(np * 30)));
  NBX.underline(g, RX - 86, RY - 10, 250, cl((t - B1 - 1.9) / 0.4), { w: 6 });
  NBX.burst(g, SX, SY, 140, cl((t - hitT) / 0.4), { n: 12, w: 5 });
  const go = eio(cl((t - B2) / 0.34)), bk = eio(cl((t - hitT - 0.16) / 0.5)), k = go * (1 - bk), lift = Math.sin(PI * cl((t - B2) / 0.34)) * 0.9 + Math.sin(PI * cl((t - hitT - 0.16) / 0.5)) * 0.7;
  rstamp(g, mix(846, SX, k), mix(DY - 40, SY, k), 0.8, 0.05 * (1 - k), lift);
  // big tick
  const tk = eio(cl((t - hitT - 0.5) / 0.45)); if (tk > 0) { const P = [[196, 930], [240, 978], [330, 860]], L1 = 0.35; g.strokeStyle = NB.style.accent; g.lineWidth = 18; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(P[0][0], P[0][1]); const a1 = cl(tk / L1), a2 = cl((tk - L1) / (1 - L1)); g.lineTo(mix(P[0][0], P[1][0], a1), mix(P[0][1], P[1][1], a1)); if (a2 > 0) g.lineTo(mix(P[1][0], P[2][0], a2), mix(P[1][1], P[2][1], a2)); g.stroke(); }
  NBX.tag(g, 'ഇന്നും', 262, 838, cl((t - B1 - 0.4) / 0.3) * (1 - cl((t - B2 - 0.2) / 0.3)), { size: 58, rot: -0.03, col: '#b5281f' });
  NBX.tag(g, 'രേഖകൾ', 262, 1040, cl((t - hitT - 0.8) / 0.3), { size: 56, rot: -0.02 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };
