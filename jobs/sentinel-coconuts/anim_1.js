// Close on the shore: a wall of forest above a strip of sand, the sea on the left. Tiny plain figures stand far off on the beach; one arrow answers the sea and stands in the shallows.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.199, B2 = D * 0.322, B3 = D * 0.733, GY = 1236, HIT = B3 + 0.75;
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
function figure(b, x, y, h) { b.fill([[x - h * .1, y], [x - h * .13, y - h * .62], [x - h * .08, y - h * .74], [x + h * .08, y - h * .74], [x + h * .13, y - h * .62], [x + h * .1, y]], { L: 4 }); b.disc(x, y - h * .86, h * .1, { L: 3 }); }
const S = NBX.scene({ seed: 412 });
S.cam([[0, 640, 1010, 1.1], [B1, 560, 1040, 1.02, 'out'], [B3, 550, 1050, 1.02], [D, 540, 1062, 1.04]]); S.shake(HIT, 8, 0.3);
const sky = S.layer(0.15), far = S.layer(0.55), mid = S.layer(1), near = S.layer(1.3);
sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 760, speed: 30, x0: 60 }));
far.wash({ e: [800, 980, 420, 260] }, '#4c6a52', 0.3, { t0: -1, dur: 0.5 });
far.ink(-1.5, -0.1, b => { for (const [x, s, col] of [[600, 1.0, '#7b947a'], [770, 1.2, '#6d8a6c'], [950, 1.12, '#7b947a'], [1130, 1.25, '#6d8a6c'], [1300, 1.1, '#7b947a']]) NBX.tree(b, x, GY - 6, s, { col, trunk: '#4a4038', h: 250 }); }, { pen: false, pivot: [800, GY], sway: 0.004, hz: 0.3 });
mid.wash({ r: [-400, GY - 20, 880, 260] }, SEA, 0.5, { t0: B1 - 0.2, dur: 1.0, blur: 16 });
mid.wash({ p: [[450, GY - 4], [1400, GY - 12], [1400, GY + 70], [720, GY + 86], [420, GY + 60]] }, SAND, 0.75, { t0: -1, dur: 0.5, blur: 8 });
mid.wash({ r: [-400, GY + 90, 1900, 300] }, '#4f7186', 0.5, { t0: B1 - 0.2, dur: 1.0, blur: 22 });
mid.ink(0.05, 1.25, b => { for (const [x, s, col] of [[690, 0.86, FOR1], [860, 1.0, FOR2], [1030, 0.9, FOR1], [1190, 1.02, FOR2], [560, 0.7, FOR2]]) NBX.tree(b, x, GY, s, { col, trunk: '#2f2a26', h: 230 });
  for (let i = 0; i < 12; i++) { const cx = 520 + i * 66, r = 40 + (i * 29 % 22); b.disc(cx, GY - 30 - (i * 13 % 16), r, { col: i % 2 ? FOR2 : '#33503c', L: 8 }, r * .62); } }, { pivot: [760, GY], sway: 0.005, hz: 0.33, ghost: 0.22 });
mid.ink(0.5, 1.3, b => { NBX.palm(b, 545, GY + 4, 0.6, { lean: -70, h: 600 }); NBX.palm(b, 960, GY - 20, 0.5, { lean: 50, h: 900 }); }, { pivot: [545, GY], sway: 0.012, hz: 0.36 });
mid.ink(-1, 0.1, b => { b.curve([[420, GY + 62], [560, GY + 78], [760, GY + 88], [1000, GY + 76], [1400, GY + 70]], { w: 5.5 }); b.curve([[450, GY - 2], [700, GY + 4], [1400, GY - 10]], { w: 3, col: 'gray', prof: 'flat' });
  for (const [fx, fw] of [[440, 120], [650, 150], [880, 130]]) b.curve([[fx, GY + 100], [fx + fw * .5, GY + 108], [fx + fw, GY + 99]], { w: 4, col: 'rgba(255,255,255,0.85)', prof: 'flat' });
  b.hatch(620, GY + 20, 560, 40, 9, { dx: 12, dy: 3, col: 'gray' }); }, { pen: false });
mid.ink(B1 - 0.1, B1 + 0.8, b => waves(b, -200, 380, GY + 10, GY + 80, 6), { drift: 16, hz: 0.3, pen: false, ghost: 0 });
mid.ink(B1, B1 + 0.9, b => waves(b, -200, 1200, GY + 120, GY + 220, 12), { drift: 22, hz: 0.28, phase: 1, pen: false, ghost: 0 });
mid.ink(B2, B2 + 0.1, b => { figure(b, 760, GY + 34, 74); figure(b, 808, GY + 30, 68); figure(b, 872, GY + 36, 76); }, { pen: false, ghost: 0, boil: false, fn: t => ({ a: cl((t - B2) / 0.5) }) });
mid.live((g, t) => {                                                    // the arrow: out of the trees, over the water, into the shallows
  const u = cl((t - B3 - 0.1) / 0.65); if (t > B3 + 0.1) { const P = v => [NBX.mix(800, 270, v), NBX.mix(GY - 40, GY + 190, v) - 330 * Math.sin(PI * v)], [x, y] = P(u), [x2, y2] = P(Math.max(0, u - 0.02)); let ang = Math.atan2(y - y2, x - x2); if (u >= 1) ang = 2.05 + 0.07 * Math.exp(-(t - HIT) * 5) * Math.sin((t - HIT) * 30);
    g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; g.strokeStyle = NB.style.ink; g.lineWidth = 9; g.beginPath(); g.moveTo(-190, 0); g.lineTo(u >= 1 ? -22 : 0, 0); g.stroke(); g.strokeStyle = '#c9a56a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-188, 0); g.lineTo(u >= 1 ? -22 : -6, 0); g.stroke();
    if (u < 1) { g.fillStyle = NB.style.ink; g.beginPath(); g.moveTo(16, 0); g.lineTo(-18, -11); g.lineTo(-18, 11); g.closePath(); g.fill(); }
    g.strokeStyle = NB.style.accent; g.lineWidth = 5; for (const k of [-170, -154, -138]) { g.beginPath(); g.moveTo(k + 16, 0); g.lineTo(k, -13); g.moveTo(k + 16, 0); g.lineTo(k, 13); g.stroke(); } g.restore();
    if (u < 1) { g.strokeStyle = 'rgba(194,65,45,0.4)'; g.lineWidth = 4; g.setLineDash([4, 14]); g.beginPath(); for (let k = 0; k <= 16; k++) { const q = P(u * k / 16); k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.setLineDash([]); }
    else { NBX.ripples(g, 278, GY + 196, 150, t, { a: 0.9, col: 'rgba(255,255,255,0.9)', w: 4 }); NBX.burst(g, 276, GY + 186, 80, cl((t - HIT) / 0.4), { n: 9, col: 'rgba(255,255,255,0.9)', w: 5, rot: 3.5 }); } }
  NBX.tag(g, 'നോർത്ത് സെന്റിനൽ ദ്വീപ്', 545, 664, cl((t - 0.5) / 0.3), { size: 42 });
  NBX.tag(g, 'ആൻഡമാൻ', 315, 1130, cl((t - B1 - 0.2) / 0.3), { size: 44 });
  NBX.tag(g, 'സെന്റിനലീസ് ജനത', 690, 1392, cl((t - B2 - 0.4) / 0.3) * (1 - cl((t - B3 + 0.1) / 0.3)), { size: 44, to: [812, GY + 44] });
});
near.ink(B1, B1 + 0.9, b => waves(b, -200, 1200, GY + 230, GY + 300, 6), { drift: 30, hz: 0.26, phase: 2, pen: false, ghost: 0 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'മറുപടി അമ്പ്', 690, 1385, t, HIT + 0.25, { size: 54, rot: -0.07 });
  NBX.ticks(g, 1, 6, t);
}); };
