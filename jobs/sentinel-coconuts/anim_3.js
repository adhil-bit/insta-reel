// Macro: the drawn bow itself. Hands only. A red sight-line to the small boat; then an open hand comes down on the bow arm, the string eases and the arrow sinks toward the sand.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.24, B2 = D * 0.481, B3 = D * 0.837, HZ = 930, TOUCH = B2 + 0.45;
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
const S = NBX.scene({ seed: 414 });
S.cam([[0, 600, 1040, 1.08], [B1, 540, 1040, 1.0, 'out'], [B2, 532, 1040, 1.03], [B3, 545, 1050, 1.02], [D, 550, 1060, 1.04]]); S.shake(TOUCH, 7, 0.3);
const far = S.layer(0.4), mid = S.layer(1), near = S.layer(1.3);
far.wash({ e: [260, 840, 300, 80] }, '#cdb37f', 0.22, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ r: [-400, HZ, 1900, 230] }, SEA, 0.42, { t0: -1, dur: 0.5, blur: 10, flat: true }); far.wash({ r: [-400, HZ + 190, 1900, 200] }, '#4f7186', 0.5, { t0: -1, dur: 0.5, blur: 24, flat: true });
far.ink(-1, -0.1, b => { b.line(-300, HZ + 3, 1400, HZ + 2, { w: 2.6, prof: 'flat', col: 'gray' }); waves(b, -200, 1100, HZ + 60, 1240, 14); }, { pen: false, drift: 14, hz: 0.3, t1: -1, fn: t => ({ dx: 10 * Math.sin(t) * (1 - cl((t - B1) / 0.4) * (1 - cl((t - TOUCH) / 0.5))) }) });
far.ink(-1, -0.1, b => boat(b, 190, HZ + 46, 0.36), { pen: false, t1: -1, pivot: [190, HZ + 46], bob: 3, hz: 0.33 });
mid.wash({ p: [[-300, 1310], [300, 1290], [700, 1270], [1400, 1230], [1400, 1500], [-300, 1500]] }, SAND, 0.8, { t0: -1, dur: 0.5, blur: 8 });
mid.ink(-1, -0.1, b => { b.curve([[-300, 1308], [300, 1290], [700, 1270], [1400, 1230]], { w: 5.5 }); for (const [fx, fw] of [[40, 150], [330, 180], [640, 150]]) b.curve([[fx, 1282 - fx * .03], [fx + fw * .5, 1272 - fx * .03], [fx + fw, 1276 - fx * .04]], { w: 4, col: 'rgba(255,255,255,0.85)', prof: 'flat' });
  for (const [x, y, r] of [[250, 1380, 12], [520, 1410, 9], [840, 1350, 13]]) b.arc(x, y, r, 0, 6.28, { w: 2.6, col: 'gray', prof: 'flat' }, r * .6); }, { pen: false });
near.ink(-1, 0.4, b => { for (const [cx, cy, r] of [[900, 640, 120], [1040, 700, 130], [1150, 640, 120], [1010, 600, 110]]) b.disc(cx, cy, r, { col: FOR2, L: 20 }, r * .7); for (const [cx, cy, r] of [[930, 650, 60], [1040, 720, 70], [990, 610, 50]]) b.arc(cx, cy, r, PI * 1.1, PI * 1.8, { w: 3, col: '#7d9a80', prof: 'flat' }, r * .6); for (let i = 0; i < 6; i++) b.curve([[880 + i * 44, 730 + (i % 2) * 20], [860 + i * 44, 800], [872 + i * 40, 850 + (i % 3) * 26]], { w: 6, col: FOR1, prof: 'tip' }); }, { pen: false, pivot: [1000, 600], sway: 0.012, hz: 0.3 });
// state of the bow
const aim = t => { const up = eio(cl((t - 0.1) / 1.1)), dn = eio(cl((t - B3 + 0.1) / 1.2)), nudge = TOUCH < t ? 0.03 * Math.exp(-(t - TOUCH) * 4) * Math.sin((t - TOUCH) * 22) : 0, hold = (t > B1 && t < TOUCH) ? 0.006 * Math.sin(t * 31) : 0;
  return { arm: mix(mix(-0.1, 0.17, up), -0.16, dn) + nudge, phi: mix(mix(-0.25, 0.31, up), -0.5, dn) + nudge * 2 + hold, pull: mix(mix(0.25, 1, eio(cl((t - 0.3) / 1.0))), 0, eio(cl((t - TOUCH - 0.2) / 1.3))) }; };
const SH = [1260, 1150], AL = 650;
mid.live((g, t) => { const st = aim(t), G = [SH[0] - AL * Math.cos(st.arm), SH[1] - AL * Math.sin(st.arm)], ink = NB.style.ink, cs = Math.cos(st.phi), sn = Math.sin(st.phi), W2 = (x, y) => [G[0] + x * cs - y * sn, G[1] + x * sn + y * cs];
  const tipx = 44 + 34 * st.pull, nx = 44 + 210 * st.pull, N = W2(nx, 0), TIP = W2(nx - 400, 0); g.lineCap = 'round'; g.lineJoin = 'round';
  // sight line to the boat
  const sa = cl((t - B1) / 0.4) * (1 - cl((t - TOUCH - 0.3) / 0.5)); if (sa > 0) { g.save(); g.globalAlpha = sa * 0.85; g.strokeStyle = NB.style.accent; g.lineWidth = 4.5; g.setLineDash([5, 16]); g.beginPath(); g.moveTo(TIP[0] - 26, TIP[1] - 8); g.lineTo(250, HZ + 30); g.stroke(); g.restore(); NBX.pulse(g, 196, HZ + 26, 100, t, { a: sa * 0.8, w: 5, speed: 0.9, squash: 0.5 }); }
  // bow arm (behind the bow)
  g.strokeStyle = ink; g.lineWidth = 58; g.beginPath(); g.moveTo(SH[0], SH[1]); g.lineTo(G[0] + 30, G[1] + 4); g.stroke();
  // string
  const T1 = W2(tipx, -262), T2 = W2(tipx, 262); g.strokeStyle = ink; g.lineWidth = 3.5; g.beginPath(); g.moveTo(T1[0], T1[1]); g.lineTo(N[0], N[1]); g.lineTo(T2[0], T2[1]); g.stroke();
  // limbs
  for (const [col, w] of [[ink, 24], ['#8a5a30', 15]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let k = -1; k <= 1; k += 0.1) { const yy = k * 262, xx = -46 + (tipx + 46) * Math.pow(Math.abs(k), 1.7), q = W2(xx, yy); k === -1 ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1]); } g.stroke(); }
  g.strokeStyle = '#d9c39a'; g.lineWidth = 5; for (const k of [-0.6, -0.56, 0.56, 0.6]) { const q = W2(-46 + (tipx + 46) * Math.pow(Math.abs(k), 1.7) - 13, k * 262), q2 = W2(-46 + (tipx + 46) * Math.pow(Math.abs(k), 1.7) + 13, k * 262); g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q2[0], q2[1]); g.stroke(); }
  // arrow
  g.strokeStyle = ink; g.lineWidth = 12; g.beginPath(); g.moveTo(N[0], N[1]); g.lineTo(TIP[0], TIP[1]); g.stroke(); g.strokeStyle = '#d2b077'; g.lineWidth = 6; g.beginPath(); g.moveTo(N[0], N[1]); g.lineTo(TIP[0], TIP[1]); g.stroke();
  const h0 = W2(nx - 452, 0), h1 = W2(nx - 392, -19), h2 = W2(nx - 392, 19); g.fillStyle = ink; g.beginPath(); g.moveTo(h0[0], h0[1]); g.lineTo(h1[0], h1[1]); g.lineTo(h2[0], h2[1]); g.closePath(); g.fill();
  g.strokeStyle = ink; g.lineWidth = 4; for (const k of [20, 40, 60]) { const a = W2(nx - k, 0), b1 = W2(nx - k + 22, -17), b2 = W2(nx - k + 22, 17); g.beginPath(); g.moveTo(b1[0], b1[1]); g.lineTo(a[0], a[1]); g.lineTo(b2[0], b2[1]); g.stroke(); }
  // bow fist
  g.fillStyle = ink; g.beginPath(); g.ellipse(G[0] - 2, G[1], 34, 46, st.phi, 0, 6.3); g.fill();
  // drawing hand and arm: lets the string go slack, then drops away
  const away = eio(cl((t - TOUCH - 1.1) / 0.9)), DH = [mix(N[0] + 14, 1180, away), mix(N[1], 1330, away)], da = 1 - cl((t - TOUCH - 1.5) / 0.5); if (da > 0) { g.globalAlpha = da; for (const [col, w] of [['#e9dfc8', 60], [ink, 50]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(1290, mix(1030, 1250, away)); g.lineTo(DH[0] + 30, DH[1]); g.stroke(); } g.strokeStyle = '#e9dfc8'; g.lineWidth = 5; g.beginPath(); g.ellipse(DH[0] + 6, DH[1], 33, 31, 0, 0, 6.3); g.fill(); g.stroke(); g.globalAlpha = 1; }
  // the other hand: open, laid on the bow arm
  const hi = eio(cl((t - B2) / 0.45)), hy = Math.sin(st.arm) * -1; if (hi > 0) { const px = 905, py = SH[1] - (SH[0] - px) * Math.tan(st.arm) - 44, hx = mix(1180, px, hi), hy2 = mix(760, py, hi); for (const [col, w] of [['#e9dfc8', 54], [ink, 44]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(1300, mix(600, 800, hi)); g.lineTo(hx + 24, hy2 - 18); g.stroke(); }
    g.save(); g.translate(hx, hy2); g.rotate(-0.75); for (const [col, e] of [['#e9dfc8', 9], [ink, 0]]) { g.fillStyle = col; g.strokeStyle = col; g.beginPath(); g.ellipse(0, 0, 42 + e / 2, 34 + e / 2, 0, 0, 6.3); g.fill(); g.lineWidth = 15 + e; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-26, -22 + i * 15); g.lineTo(-92 + Math.abs(i - 1.4) * 10, -30 + i * 21); g.stroke(); } g.lineWidth = 16 + e; g.beginPath(); g.moveTo(-2, -26); g.lineTo(-30, -66); g.stroke(); } g.restore();
    NBX.burst(g, px - 30, py + 6, 110, cl((t - TOUCH) / 0.45), { n: 9, w: 7, rot: 3.3 }); }
  NBX.tag(g, 'വില്ല് കുലച്ചു', 380, 700, cl((t - 0.7) / 0.3) * (1 - cl((t - B3 - 0.2) / 0.3)), { size: 50 });
  NBX.tag(g, 'വില്ല് താഴ്ന്നു', 380, 700, cl((t - B3 - 0.5) / 0.3), { size: 54, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 3, 6, t);
}); };
