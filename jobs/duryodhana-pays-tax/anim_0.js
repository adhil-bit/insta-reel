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
// HOOK · A village-office desk from above: ledger, ink pad, and the land-tax receipt whose name line reads ദുര്യോധനൻ. The rubber stamp comes down; the shadow of a great mace falls across the desk. Cover complete at t = 0.
const B1 = D * 0.293, B2 = D * 0.716, RX = 590, RY = 1030, RR = 0.045;
const S = NBX.scene({ seed: 701 });
S.cam([[0, 548, 1030, 1.04], [B1, 544, 1040, 1.0], [B2, 540, 1056, 1.0], [D, 536, 1070, 1.02]]); S.shake(B1 + 0.36, 11, 0.3);
const far = S.layer(0.7), mid = S.layer(1), near = S.layer(1.18);
far.wash({ r: [-300, 630, 1700, 860] }, '#c9a878', 0.36, { t0: -1, dur: 0.5, blur: 34, flat: true });
far.wash({ e: [600, 980, 400, 340] }, OCH, 0.26, { t0: -1, dur: 0.5 });
mid.ink(-2, -1.2, b => { for (let i = 0; i < 7; i++) { const y = 700 + i * 112; b.curve([[-120, y], [260, y - 10 + (i % 3) * 8], [700, y + 8 - (i % 2) * 14], [1220, y - 4]], { w: 2.4, col: 'pale', prof: 'flat', amp: 1 }); } b.curve([[700, 1290], [740, 1280], [780, 1292], [740, 1300], [700, 1290]], { w: 2, col: 'pale', prof: 'flat' }); }, { pen: false });
// the ledger
mid.ink(-2, -0.7, b => { b.push(292, 1262, 1, -0.1);
  b.fill([[-262, -176], [262, -176], [262, 176], [-262, 176]], { col: '#7a4a36', L: 60 }); b.rect(-262, -176, 524, 352, { w: 7 });
  b.fill([[-244, -160], [-4, -150], [-4, 160], [-244, 152]], { col: CREAM, L: 40 }); b.fill([[4, -150], [244, -160], [244, 152], [4, 160]], { col: CREAM, L: 40 });
  b.poly([[-4, -150], [-244, -160], [-244, 152], [-4, 160]], { w: 4.5 }); b.poly([[4, -150], [244, -160], [244, 152], [4, 160]], { w: 4.5 }); b.line(0, -152, 0, 162, { w: 6 });
  for (const sx of [-1, 1]) { for (let r = 0; r < 8; r++) { const yy = -112 + r * 34; b.line(sx * 14, yy, sx * 234, yy - 3, { w: 1.8, col: 'rgba(90,120,150,0.55)', prof: 'flat', amp: .4 }); }
    for (const cx of [62, 176]) b.line(sx * cx + (sx < 0 ? -10 : 10), -140, sx * cx + (sx < 0 ? -10 : 10), 146, { w: 1.8, col: 'rgba(181,40,31,0.5)', prof: 'flat', amp: .4 });
    for (let r = 0; r < (sx < 0 ? 7 : 4); r++) { const yy = -122 + r * 34; b.scribble(sx < 0 ? -226 : 84, yy, 40 + (r * 37) % 60, { h: 4, w: 2.4, col: 'rgba(29,58,138,0.75)' }); b.scribble(sx < 0 ? -58 : 190, yy, 34, { h: 4, w: 2.4, col: 'rgba(29,58,138,0.75)' }); } }
  for (let i = 1; i < 4; i++) b.line(-250 + i * 2, 160 + i * 5, 250 - i * 2, 160 + i * 5, { w: 1.6, col: 'gray', prof: 'flat', amp: .4 });
  b.pop(); }, { pen: false });
// ink pad and a fountain pen
mid.ink(-1.6, -0.6, b => { b.push(838, 1356, 1, 0.07); b.fill([[-112, -70], [112, -70], [112, 70], [-112, 70]], { col: '#4a545e', L: 30 }); b.rect(-112, -70, 224, 140, { w: 6 }); b.fill([[-92, -52], [92, -52], [92, 52], [-92, 52]], { col: '#b5281f', a: .88, L: 30 }); b.rect(-92, -52, 184, 104, { w: 3, prof: 'flat' }); b.hatch(-80, -40, 150, 70, 7, { dx: 10, dy: 5, col: 'rgba(90,10,10,0.6)', w: 2.4 }); b.pop();
  b.push(196, 842, 1, -0.82); b.fill([[-150, -15], [70, -15], [70, 15], [-150, 15]], { col: '#26303a', L: 20 }); b.fill([[70, -15], [112, -11], [112, 11], [70, 15]], { col: BRASS, L: 8 }); b.fill([[112, -10], [160, 0], [112, 10]], { col: '#d9d2c2', L: 6 }); b.poly([[-150, -15], [112, -12], [160, 0], [112, 12], [-150, 15], [-150, -15]], { w: 4 }); b.line(-60, -15, -60, 15, { w: 3, col: BRASS, prof: 'flat' }); b.line(-56, -16, 40, -24, { w: 3.4, col: BRASS, prof: 'flat' }); b.line(124, 0, 152, 0, { w: 1.8, prof: 'flat' }); b.pop(); }, { pen: false });
const hitT = B1 + 0.36, SX = RX + 128 * Math.cos(RR) - 186 * Math.sin(RR), SY = RY + 128 * Math.sin(RR) + 186 * Math.cos(RR);
mid.live((g, t) => { const pop = 1 + 0.035 * Math.sin(PI * cl((t - hitT) / 0.3)), fl = 0.006 * Math.sin(t * 1.3);
  rcpt(g, RX, RY, pop, RR + fl, { name: 'ദുര്യോധനൻ', np: cl((t + 1.2) / 1), mark: t >= hitT ? 1 : 0 });
  const nx = RX + 48, ny = RY - 52;
  NBX.ring(g, nx + 8, ny + 2, 196, 62, cl((t - hitT - 0.15) / 0.5), { w: 8 });
  NBX.burst(g, SX, SY, 150, cl((t - hitT) / 0.4), { n: 12, w: 5 });
  // the stamp tool: rests by the pad, comes down once
  const go = eio(cl((t - B1) / 0.34)), bk = eio(cl((t - hitT - 0.16) / 0.5)), k = go * (1 - bk), lift = Math.sin(PI * cl((t - B1) / 0.34)) * 0.9 + Math.sin(PI * cl((t - hitT - 0.16) / 0.5)) * 0.7;
  rstamp(g, mix(884, SX, k), mix(1216, SY, k), 1, 0.1 * (1 - k) - 0.08 * k, lift);
  // dust in the window light
  for (let i = 0; i < 6; i++) { const u = (t * 0.06 + i / 6) % 1; g.fillStyle = 'rgba(120,90,40,0.3)'; g.globalAlpha = Math.min(1, u * 6, (1 - u) * 6); g.beginPath(); g.arc(140 + i * 150 + 26 * Math.sin(t * 0.7 + i), 1420 - u * 720, 3 + (i % 3) * 1.6, 0, TAU); g.fill(); } g.globalAlpha = 1; });
// the shadow of a mace across the desk
near.ink(-1, -0.5, b => mace(b, 150, 1730, 1.5, { rot: 0.2, flat: 'rgba(72,60,110,1)' }), { pen: false, boil: false, t1: 0, pivot: [150, 1730], fn: t => ({ a: 0.2 * eio(cl((t - B2) / 0.7)), rot: -0.1 * (1 - eout(cl((t - B2) / 1.1))) + 0.008 * Math.sin(t * 1.1) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'വില്ലേജ് ഓഫീസ്', 390, 650, cl((t + 0.5) / 0.3) * (1 - cl((t - B2 + 0.3) / 0.3)), { size: 48 });
  NBX.tag(g, 'മഹാഭാരതത്തിലെ', 610, 650, cl((t - B2 - 0.25) / 0.3), { size: 50, rot: 0.02, col: '#b5281f' });
  NBX.arrow(g, [[800, 668], [900, 760], [858, 940]], cl((t - B2 - 0.5) / 0.5), { w: 7, head: 26 });
  NBX.ticks(g, 0, 6, t);
}); };
