// From the boat: a calendar leaf, the gunwale heaped with coconuts, one arm setting them on the water one after another; the chain drifts off to the small dark island.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.156, B2 = D * 0.779, HZ = 905, GAP = D * 0.105, T0 = B1 + 0.45;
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
const S = NBX.scene({ seed: 413 });
S.cam([[0, 470, 1010, 1.08], [B1, 540, 1050, 1.0, 'out'], [B2, 530, 1040, 1.01], [D, 524, 1034, 1.02]]);
const far = S.layer(0.45), mid = S.layer(1), near = S.layer(1.25);
far.wash({ e: [800, 830, 300, 80] }, '#cdb37f', 0.24, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ r: [-400, HZ, 1900, 260] }, SEA, 0.42, { t0: -1, dur: 0.5, blur: 10, flat: true }); far.wash({ r: [-400, HZ + 220, 1900, 460] }, '#4f7186', 0.56, { t0: -1, dur: 0.5, blur: 26, flat: true });
far.ink(-1, 0.6, b => { island(b, 820, HZ + 2, 0.46); b.line(-300, HZ + 3, 656, HZ + 2, { w: 2.6, prof: 'flat', col: 'gray' }); b.line(984, HZ + 2, 1400, HZ + 3, { w: 2.6, prof: 'flat', col: 'gray' }); }, { pen: false });
far.ink(-1, -0.1, b => waves(b, 380, 1200, HZ + 30, 1120, 12), { pen: false, drift: 16, hz: 0.3, t1: -1 });
mid.ink(-1, -0.1, b => waves(b, 500, 1200, 1150, 1440, 14), { pen: false, drift: 24, hz: 0.28, phase: 1, t1: -1 });
// the chain of coconuts
const path = v => [NBX.mix(NBX.mix(700, 880, v), NBX.mix(880, 822, v), v), NBX.mix(NBX.mix(1352, 1150, v), NBX.mix(1150, HZ + 16, v), v)];
mid.live((g, t) => { for (let i = 7; i >= 0; i--) { const u = (t - T0 - i * GAP - GAP * 0.5) / (D * 0.8); if (u <= 0 || u > 1) continue; const e = Math.pow(u, 0.75), [x, y] = path(e); floatNut(g, x, y, NBX.mix(40, 7, e), t, i * 1.9, Math.min(1, u * 30)); }
  NBX.arrow(g, [[800, 1290], [985, 1130], [900, 950]], cl((t - B2) / 0.7), { w: 7, head: 26 });
  NBX.pulse(g, 822, HZ + 8, 90, t, { a: 0.7 * cl((t - B2 - 0.5) / 0.3), squash: 0.3, w: 5, speed: 0.6 }); });
// the boat, close
const bm = { pivot: [300, 1400], bob: 4, hz: 0.33, t1: -1, fn: t => ({ rot: 0.01 * Math.sin(t * 1.8) }) };
mid.ink(-1.2, -0.1, b => { const sx = 452, sy = 1296;                                    // one seated figure, plain: dark head, white cloth
  b.fill([[sx - 46, sy], [sx - 40, sy - 96], [sx - 18, sy - 116], [sx + 22, sy - 116], [sx + 44, sy - 92], [sx + 48, sy]], { col: '#f4ecd8', L: 20 }); b.poly([[sx - 46, sy], [sx - 40, sy - 96], [sx - 18, sy - 116], [sx + 22, sy - 116], [sx + 44, sy - 92], [sx + 48, sy]], { w: 4.5 });
  b.disc(sx + 2, sy - 150, 31, { L: 8 }, 34); b.disc(sx - 28, sy - 158, 17, { L: 5 }); }, { ...bm, pen: false });
mid.live((g, t) => {                                                                       // the arm: lifts a coconut over the side and sets it down
  const k = (t - T0) / GAP, n = Math.floor(k), f = k - n, on = t > T0 - 0.4 && n < 8, rest = [560, 1262], top = [640, 1236], dn = [690, 1322]; let h = rest, hold = false;
  if (t > T0 && n < 8) { if (f < 0.25) { const e = NBX.eio(f / 0.25); h = [NBX.mix(rest[0], top[0], e), NBX.mix(rest[1], top[1], e)]; hold = true; } else if (f < 0.5) { const e = NBX.eio((f - 0.25) / 0.25); h = [NBX.mix(top[0], dn[0], e), NBX.mix(top[1], dn[1], e)]; hold = true; } else { const e = NBX.eio(cl((f - 0.5) / 0.3)); h = [NBX.mix(dn[0], rest[0], e), NBX.mix(dn[1], rest[1], e)]; } }
  const sh = [482, 1196], el = [(sh[0] + h[0]) / 2 + 4, (sh[1] + h[1]) / 2 - 26]; g.lineCap = 'round'; g.lineJoin = 'round';
  if (hold) nut(g, h[0] + 6, h[1] + 30, 40, 0.2);
  g.strokeStyle = NB.style.ink; g.lineWidth = 40; g.beginPath(); g.moveTo(sh[0], sh[1]); g.lineTo(el[0], el[1]); g.lineTo(h[0], h[1]); g.stroke();
  g.strokeStyle = '#f4ecd8'; g.lineWidth = 31; g.beginPath(); g.moveTo(sh[0], sh[1]); g.lineTo(el[0], el[1]); g.lineTo(NBX.mix(el[0], h[0], 0.62), NBX.mix(el[1], h[1], 0.62)); g.stroke();
  g.fillStyle = NB.style.ink; g.beginPath(); g.ellipse(h[0] + 4, h[1] + 4, 23, 19, 0.5, 0, 6.3); g.fill();
  if (t > T0 && n < 8 && f > 0.5 && f < 0.95) NBX.ripples(g, 700, 1372, 120, (f - 0.5) * 2.2, { a: 0.9, col: 'rgba(255,255,255,0.9)', w: 4 }); }, bm);
mid.ink(-1.2, -0.1, b => boat(b, 300, 1400, 1.55), { ...bm, pen: false });
mid.live((g, t) => NBX.tag(g, 'മധുമാല ചതോപാധ്യായ', 440, 1040, cl((t - B1 - 0.15) / 0.3), { size: 44, to: [452, 1118] }));
near.ink(-1, -0.1, b => waves(b, -200, 1200, 1420, 1480, 7), { pen: false, drift: 30, hz: 0.26, phase: 2, t1: -1 });
mid.ink(-1.4, -0.1, b => NBX.calendar(b, 262, 770, 0.6, { head: 'ജനുവരി', big: 4, rot: -0.04 }), { pen: false, pivot: [262, 680], sway: 0.012, hz: 0.5 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1991', 520, 800, cl((t + 0.1) / 0.9), { size: 92, col: 'accent', font: 'Baloo, Inter' });
  NBX.ticks(g, 2, 6, t);
}); };
