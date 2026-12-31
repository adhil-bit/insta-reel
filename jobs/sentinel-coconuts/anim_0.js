// HOOK · wide: the forested island on the horizon, ringed in red; a small boat heaped with coconuts, a chain of coconuts riding the swell to the shore. Cover complete at t = 0.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.442, B2 = D * 0.775, HZ = 975;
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
const S = NBX.scene({ seed: 411 });
S.cam([[0, 540, 1050, 1.0], [B1, 548, 1058, 1.03], [D, 566, 1070, 1.06]]);
const sky = S.layer(0.15), far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.35);
sky.wash({ e: [300, 850, 330, 90] }, '#cdb37f', 0.26, { t0: -1, dur: 0.5, blur: 30 });
sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 700, speed: 22 }));
far.wash({ r: [-400, HZ, 1900, 240] }, SEA, 0.42, { t0: -1, dur: 0.5, blur: 10, flat: true });
far.wash({ r: [-400, HZ + 200, 1900, 420] }, '#4f7186', 0.56, { t0: -1, dur: 0.5, blur: 26, flat: true });
far.ink(-2, -0.1, b => { island(b, 590, HZ + 2, 0.9); b.line(-300, HZ + 4, 280, HZ + 2, { w: 2.6, prof: 'flat', col: 'gray' }); b.line(900, HZ + 2, 1400, HZ + 4, { w: 2.6, prof: 'flat', col: 'gray' }); }, { pen: false });
far.ink(-2, -0.1, b => waves(b, -200, 1200, HZ + 40, 1150, 16), { pen: false, drift: 16, hz: 0.3, t1: -1 });
far.live((g, t) => { g.save(); g.setLineDash([26, 16]); NBX.ring(g, 590, 858, 316, 165, cl((t - 0.25) / 0.9), { w: 8 }); g.restore(); });
mid.ink(-2, -0.1, b => waves(b, -200, 1200, 1170, 1330, 14), { pen: false, drift: 24, hz: 0.28, phase: 1, t1: -1 });
mid.live((g, t) => { for (let i = 0; i < 6; i++) { const u = (t * 0.035 + i / 6) % 1, e = Math.pow(u, 0.8), x = NBX.mix(520, 610, e) + 26 * Math.sin(u * 5), y = NBX.mix(1216, HZ + 30, e); floatNut(g, x, y, NBX.mix(34, 11, e), t, i * 1.7, Math.min(1, u * 9, (1 - u) * 7)); } });
const bx = t => -20 + 100 * NBX.eio(cl((t - B1 + 0.2) / 2));
mid.ink(-1.5, -0.1, b => boat(b, 300, 1232, 0.92), { pen: false, t1: -1, pivot: [300, 1232], bob: 5, hz: 0.33, fn: t => ({ dx: bx(t), rot: 0.018 * Math.sin(t * 1.9) }) });
mid.live((g, t) => { const x = 300 + bx(t); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x - 190 - i * 46, 1238 + i * 5); g.quadraticCurveTo(x - 210 - i * 46, 1226 + 4 * Math.sin(t * 3 + i), x - 228 - i * 46, 1240 + i * 5); g.stroke(); }
  NBX.tag(g, '1991', 300, 1050, cl((t - B1) / 0.3), { size: 60, font: 'Baloo, Inter', weight: 800 }); });
near.ink(-2, -0.1, b => waves(b, -200, 1200, 1360, 1470, 9), { pen: false, drift: 30, hz: 0.26, phase: 2, t1: -1 });
near.live((g, t) => { NBX.pulse(g, 770, 1340, 170, t, { col: 'rgba(255,255,255,0.8)', a: 0.55, speed: 0.35, squash: 0.2, w: 5 }); floatNut(g, 770, 1306, 80, t, 0.6); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'തേങ്ങയുമായി!', 340, 1345, t, B2 + 0.15, { size: 56, rot: -0.06 });
  NBX.ticks(g, 0, 6, t);
}); };
