// Two hands and one coconut over the water; a speech mark nobody can read; then the hands are gone and a red line closes around the island.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.193, B2 = D * 0.478, B3 = D * 0.801, HZ = 900, IX = 640;
const SEA = '#5f7f93', SAND = '#d9c39a', FOR1 = '#48634c', FOR2 = '#263a2d', HUSK = '#8a6a3c';
function nut(g, x, y, r, rot = 0, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.fillStyle = HUSK; g.strokeStyle = NB.style.ink; g.lineWidth = Math.max(2.5, r * .12);
  g.beginPath(); g.ellipse(0, 0, r * 1.16, r, 0, 0, 6.283); g.fill(); g.stroke(); g.lineWidth = Math.max(1.4, r * .045); g.strokeStyle = 'rgba(43,36,32,0.5)';
  for (const k of [-.55, 0, .55]) { g.beginPath(); g.moveTo(-r * 1.02, k * r * .3); g.quadraticCurveTo(0, k * r * 1.5, r * 1.02, k * r * .3); g.stroke(); }
  g.fillStyle = 'rgba(255,240,200,0.3)'; g.beginPath(); g.ellipse(-r * .35, -r * .45, r * .42, r * .15, -.3, 0, 6.283); g.fill(); g.restore(); }
function floatNut(g, x, y, r, t, ph = 0, a = 1) { if (a <= 0) return; const by = y + r * .12 * Math.sin(t * 2.1 + ph), rot = .16 * Math.sin(t * 1.3 + ph * 2); g.save(); g.beginPath(); g.rect(x - r * 2, by - r * 3, r * 4, r * 3.32); g.clip(); nut(g, x, by, r, rot, a); g.restore();
  g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = Math.max(2, r * .09); g.beginPath(); g.ellipse(x, y + r * .34, r * 1.35, r * .2, 0, PI * 1.05, PI * 1.95, true); g.stroke();
  g.strokeStyle = 'rgba(40,36,32,0.45)'; g.lineWidth = Math.max(1.6, r * .06); const w = r * (1.9 + .25 * Math.sin(t * 2.1 + ph)); g.beginPath(); g.moveTo(x - w, y + r * .5); g.quadraticCurveTo(x - w * .5, y + r * .66, x - r * .2, y + r * .56); g.moveTo(x + r * .3, y + r * .62); g.quadraticCurveTo(x + w * .6, y + r * .7, x + w, y + r * .48); g.stroke(); g.restore(); }
function mpalm(b, x, y, h, lean) { b.curve([[x, y], [x + lean * .3, y - h * .6], [x + lean, y - h]], { w: 5, prof: 'root', amp: .5 }); const tx = x + lean, ty = y - h;
  for (let i = 0; i < 7; i++) { const a = -PI * 1.05 + i / 6 * PI * 1.1, L = h * .42; b.curve([[tx, ty], [tx + Math.cos(a) * L * .55, ty + Math.sin(a) * L * .6 - L * .12], [tx + Math.cos(a) * L, ty + Math.sin(a) * L * .5 + L * .4]], { w: 4, prof: 'tip', amp: .4 }); } }
function island(b, x, y, s) { b.push(x, y, s);
  b.fill([[-350, 2], [-262, -22], [-90, -32], [90, -34], [262, -24], [350, 2], [220, 13], [-220, 13]], { col: SAND, smooth: true, L: 30 });
  for (const [cx, cy, r] of [[-200, -170, 52], [-150, -186, 44], [-20, -196, 58], [40, -180, 48], [150, -172, 50], [205, -160, 40]]) b.disc(cx, cy, r, { col: '#7b947a', L: 10 }, r * .82);
  for (let i = 0; i < 12; i++) { const cx = -270 + i * 49, r = 50 + (i * 37 % 24); b.disc(cx, -128 - (i * 53 % 40), r, { col: FOR1, L: 12 }, r * .8); }
  mpalm(b, -226, -96, 168, -34); mpalm(b, 70, -130, 176, 26); mpalm(b, 250, -84, 150, 38); mpalm(b, -96, -120, 150, -14);
  for (let i = 0; i < 20; i++) { const tx = -276 + i * 29 + (i * 7 % 9); b.line(tx, -22 - (i % 3) * 3, tx + (i % 2 ? 4 : -3), -74, { w: 3.6, col: FOR2, prof: 'root', amp: .5 }); }
  for (let i = 0; i < 12; i++) { const cx = -272 + i * 49.5, r = 40 + (i * 29 % 18), cy = -86 - (i * 31 % 20); b.disc(cx, cy, r, { col: FOR2, L: 10 }, r * .7); b.arc(cx - 4, cy - 2, r * .72, PI * 1.12, PI * 1.8, { w: 2.6, prof: 'flat', col: '#7d9a80', amp: .5 }, r * .46); }
  b.curve([[-350, 4], [-220, 14], [0, 11], [220, 14], [350, 4]], { w: 4.5 });
  for (const [fx, fw] of [[-250, 90], [-80, 120], [120, 100]]) b.curve([[fx, 22], [fx + fw * .5, 27], [fx + fw, 21]], { w: 3.4, col: 'rgba(255,255,255,0.85)', prof: 'flat', amp: .6 }); b.pop(); }
function waves(b, x0, x1, y0, y1, n, o = {}) { for (let i = 0; i < n; i++) { const u = i / Math.max(1, n - 1), y = y0 + (y1 - y0) * u + (b.R() - .5) * 14, x = x0 + b.R() * (x1 - x0), w = (60 + b.R() * 80) * (.5 + u * .8), h = 7 + u * 7;
  b.curve([[x, y], [x + w * .25, y - h], [x + w * .5, y], [x + w * .75, y - h], [x + w, y]], { w: 2.4 + u * 2, col: i % 3 === 0 ? 'rgba(255,255,255,0.8)' : (o.col ?? 'rgba(38,52,62,0.5)'), prof: 'flat', amp: .5 }); } }
function boat(b, x, y, s, o = {}) { b.push(x, y, s, 0, o.flip ? -1 : 1);
  for (const [cx, cy] of o.heap === false ? [] : [[-110, -72], [-58, -78], [-6, -74], [46, -76], [-84, -108], [-32, -112], [20, -106], [-58, -142]]) { b.disc(cx, cy, 29, { col: HUSK, L: 8 }, 25); b.circle(cx, cy, 29, { w: 3.4, amp: .6 }, 25); }
  const hull = [[-200, -60], [150, -60], [240, -80], [190, -6], [150, 0], [-170, 0], [-205, -20]]; b.fill(hull, { col: '#efe6d2', L: 30 }); b.fill([[-204, -30], [208, -32], [190, -6], [150, 0], [-170, 0], [-205, -20]], { col: '#4d5c66', L: 20 });
  b.poly([...hull, hull[0]], { w: 6 }); b.line(-202, -30, 208, -33, { w: 3, prof: 'flat' }); b.pop(); }
const S = NBX.scene({ seed: 415 });
S.cam([[0, 540, 1150, 1.1], [B1, 540, 1100, 1.04], [B2, 540, 1080, 1.02], [B2 + 1.6, 560, 990, 1.06], [D, 566, 985, 1.08]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.3);
far.wash({ e: [300, 800, 330, 80] }, '#cdb37f', 0.22, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ r: [-400, HZ, 1900, 250] }, SEA, 0.42, { t0: -1, dur: 0.5, blur: 10, flat: true }); far.wash({ r: [-400, HZ + 210, 1900, 460] }, '#4f7186', 0.56, { t0: -1, dur: 0.5, blur: 26, flat: true });
far.ink(-1, -0.1, b => { island(b, IX, HZ + 2, 0.66); b.line(-300, HZ + 3, IX - 232, HZ + 2, { w: 2.6, prof: 'flat', col: 'gray' }); b.line(IX + 232, HZ + 2, 1400, HZ + 3, { w: 2.6, prof: 'flat', col: 'gray' }); }, { pen: false });
far.ink(-1, -0.1, b => waves(b, -200, 1200, HZ + 40, 1120, 14), { pen: false, drift: 16, hz: 0.3, t1: -1 });
far.live((g, t) => { g.save(); g.setLineDash([26, 16]); NBX.ring(g, IX, 815, 262, 140, cl((t - B2 - 0.5) / 1.0), { w: 9 }); g.restore();
 });
mid.ink(-1, -0.1, b => waves(b, -200, 1200, 1150, 1440, 16), { pen: false, drift: 24, hz: 0.28, phase: 1, t1: -1 });
// a boat that turns back
mid.ink(B2 + 0.4, B2 + 0.5, b => boat(b, 0, 0, 0.5, { flip: true }), { pen: false, ghost: 0, pivot: [0, 0], t1: 0, fn: t => ({ dx: mix(500, 350, eio(cl((t - B2 - 0.4) / (D - B2)))), dy: 1150 + 4 * Math.sin(t * 2), a: cl((t - B2 - 0.4) / 0.5), rot: 0.02 * Math.sin(t * 1.7) }) });
mid.live((g, t) => { const a = cl((t - B2 - 0.4) / 0.5), bx = mix(500, 350, eio(cl((t - B2 - 0.4) / (D - B2)))); if (a > 0) { g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(bx + 110 + i * 40, 1152 + i * 3); g.quadraticCurveTo(bx + 128 + i * 40, 1142 + 3 * Math.sin(t * 3 + i), bx + 146 + i * 40, 1154 + i * 3); g.stroke(); } g.restore(); } });
// the hands
near.live((g, t) => { const ink = NB.style.ink, out = eio(cl((t - B2 + 0.15) / 0.7)), give = eio(cl((t - 0.25) / 0.9)), back = eio(cl((t - 1.3) / 0.8)); if (out >= 1) return; g.lineCap = 'round'; g.lineJoin = 'round';
  const LH = [mix(mix(330, 455, give), 250, back) - out * 600, 1336 + 6 * Math.sin(t * 2)], RH = [mix(800, 640, eio(cl((t - 0.1) / 0.9))) + out * 600, 1330 + 5 * Math.sin(t * 2 + 1)], taken = cl((t - 1.15) / 0.3), NX = mix(LH[0] + 86, RH[0] - 84, eio(taken)) , NY = mix(LH[1] - 14, RH[1] - 10, taken);
  // receiving arm (right): plain dark
  g.strokeStyle = ink; g.lineWidth = 62; g.beginPath(); g.moveTo(RH[0] + 600, 1430); g.lineTo(RH[0] + 30, RH[1] + 16); g.stroke(); g.fillStyle = ink; g.beginPath(); g.ellipse(RH[0], RH[1] + 22, 50, 30, -0.15, 0, 6.3); g.fill();
  // giving arm (left): white cloth sleeve, dark hand
  g.strokeStyle = ink; g.lineWidth = 78; g.beginPath(); g.moveTo(LH[0] - 600, 1450); g.lineTo(LH[0] - 80, LH[1] + 24); g.stroke(); g.strokeStyle = '#f4ecd8'; g.lineWidth = 68; g.beginPath(); g.moveTo(LH[0] - 600, 1450); g.lineTo(LH[0] - 82, LH[1] + 24); g.stroke();
  g.strokeStyle = ink; g.lineWidth = 50; g.beginPath(); g.moveTo(LH[0] - 70, LH[1] + 24); g.lineTo(LH[0] - 20, LH[1] + 20); g.stroke(); g.beginPath(); g.ellipse(LH[0], LH[1] + 24, 48, 28, 0.15, 0, 6.3); g.fill();
  nut(g, NX, NY - 40, 78, 0.12 * Math.sin(t * 1.5));
  // fingers in front of the coconut
  g.strokeStyle = ink; g.lineWidth = 19; for (let i = 0; i < 4; i++) { const fa = cl(1 - taken * 1.6); if (fa > 0) { g.globalAlpha = fa; g.beginPath(); g.moveTo(LH[0] + 24 + i * 6, LH[1] + 22); g.quadraticCurveTo(LH[0] + 70 + i * 16, LH[1] + 30, LH[0] + 76 + i * 22, LH[1] - 26 + i * 3); g.stroke(); } const ra = cl(taken * 1.6 - 0.2); if (ra > 0) { g.globalAlpha = ra; g.beginPath(); g.moveTo(RH[0] - 24 - i * 6, RH[1] + 22); g.quadraticCurveTo(RH[0] - 70 - i * 16, RH[1] + 32, RH[0] - 78 - i * 22, RH[1] - 22 + i * 3); g.stroke(); } } g.globalAlpha = 1;
  NBX.burst(g, 560, 1276, 150, cl((t - 1.2) / 0.5), { n: 10, w: 6, col: 'rgba(255,255,255,0.9)' }); });
// the unread speech
mid.ink(B1, B1 + 0.9, b => { const p = [[150, 1010], [180, 962], [300, 950], [430, 962], [462, 1010], [436, 1070], [330, 1082], [300, 1126], [262, 1082], [176, 1068]]; b.fill(p, { col: '#f6efdc', smooth: true, L: 40 }); b.loop(p, { w: 5 });
  for (const [x, y] of [[196, 1000], [262, 1000], [330, 1002], [390, 1000], [224, 1046], [300, 1046], [366, 1044]]) { const k = (x * 7 + y) % 4; if (k === 0) b.curve([[x - 16, y + 10], [x - 4, y - 16], [x + 8, y + 8], [x + 18, y - 10]], { w: 4, amp: .5 }); else if (k === 1) { b.arc(x, y, 12, 0.6, 5.2, { w: 4, amp: .4 }); b.line(x + 8, y - 14, x + 16, y + 14, { w: 4, amp: .4 }); } else if (k === 2) { b.line(x - 14, y - 12, x + 14, y - 12, { w: 4, amp: .4 }); b.curve([[x, y - 12], [x - 6, y + 4], [x + 10, y + 14]], { w: 4, amp: .4 }); } else { b.curve([[x - 14, y - 10], [x + 12, y - 12], [x - 10, y + 12], [x + 14, y + 12]], { w: 4, amp: .5 }); } } },
  { ghost: 0, pivot: [300, 1126], t1: B1 + 0.9, breathe: 0.01, fn: t => ({ a: 1 - cl((t - B2 + 0.1) / 0.5) }) });
mid.ink(B1 + 0.7, B1 + 1.3, b => NBX.qmark(b, 548, 1000, 0.4), { ghost: 0, pivot: [548, 1050], t1: B1 + 1.3, sway: 0.03, hz: 0.6, fn: t => ({ a: 1 - cl((t - B2 + 0.1) / 0.5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'സുരക്ഷയ്ക്കു വേണ്ടി', 560, 1290, t, B3 + 0.2, { size: 54, rot: -0.05 });
  NBX.ticks(g, 4, 6, t);
}); };
