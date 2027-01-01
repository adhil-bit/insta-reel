// A hundred little phones in a grid. One buzzes alone ("you"); then its neighbours; then 89 of the 100 are buzzing, and the number rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.129, B2 = D * 0.409, X0 = 186, DX = 78.5, Y0 = 660, DY = 56, ME = 34;
const SLATE = '#6f8fa6', SLATEL = '#9db3c4', SLATED = '#4c6a80', OCH = '#d9b25a', CREAM = '#f4ecd8', DARK = '#262320', SAGE = '#8fa07a', TER = '#c0704a';
// phone, front view. (x, y) = centre, 250 x 480 at s = 1. o.dash = only a dashed outline (a phone that is not there); o.draw(g) paints the screen in phone coordinates
function phoneG(g, x, y, s = 1, o = {}) { if ((o.a ?? 1) <= 0) return; const ink = NB.style.ink; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); g.globalAlpha *= o.a ?? 1; g.lineJoin = 'round';
  if (o.dash) { g.strokeStyle = o.col ?? ink; g.lineWidth = Math.min(14, 6 / s); g.setLineDash([20, 15]); g.lineCap = 'round'; g.beginPath(); g.roundRect(-125, -240, 250, 480, 36); g.stroke(); g.setLineDash([]); g.restore(); return; }
  g.fillStyle = 'rgba(40,30,20,0.16)'; g.beginPath(); g.roundRect(-115, -228, 250, 480, 36); g.fill();
  g.fillStyle = o.body ?? DARK; g.beginPath(); g.roundRect(-125, -240, 250, 480, 36); g.fill(); g.strokeStyle = ink; g.lineWidth = Math.min(12, 6 / s); g.stroke();
  g.fillStyle = o.screen ?? '#f1ead9'; g.beginPath(); g.roundRect(-108, -214, 216, 428, 18); g.fill(); g.fillStyle = o.body ?? DARK; g.beginPath(); g.roundRect(-28, -206, 56, 13, 6); g.fill();
  if (o.draw) o.draw(g); g.restore(); }
// vibration marks: red brackets pulsing on both sides of (x, y)
function buzz(g, x, y, r, t, a = 1, o = {}) { if (a <= 0) return; g.save(); g.strokeStyle = o.col ?? NB.style.accent; g.lineCap = 'round'; const sp = o.spread ?? 0.55; for (const d of [-1, 1]) for (let i = 0; i < (o.n ?? 3); i++) { const ph = (t * (o.speed ?? 2.2) + i * 0.33) % 1, rad = r * (1 + 0.16 * i + 0.1 * ph), c0 = d > 0 ? 0 : Math.PI; g.globalAlpha = a * (1 - 0.6 * ph) * (1 - i * 0.24); g.lineWidth = (o.w ?? 10) * (1 - i * 0.22); g.beginPath(); g.arc(x, y, rad, c0 - sp, c0 + sp); g.stroke(); } g.restore(); }
// patch pocket. (x, y) = centre of the top edge. o.cut 0..1 opens a round cutaway showing the inside
function pocket(g, x, y, w, h, o = {}) { const ink = NB.style.ink, k = w / 380; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.lineJoin = 'round'; g.lineCap = 'round';
  const path = (d = 0) => { g.beginPath(); g.moveTo(-w / 2 + d, d); g.lineTo(w / 2 - d, d); g.lineTo(w / 2 - d, h * 0.8 - d * 0.4); g.lineTo(0, h - d * 1.2); g.lineTo(-w / 2 + d, h * 0.8 - d * 0.4); g.closePath(); };
  g.save(); g.translate(9 * k, 11 * k); g.fillStyle = 'rgba(40,30,20,0.15)'; path(); g.fill(); g.restore();
  g.fillStyle = o.col ?? SLATEL; path(); g.fill(); g.save(); path(); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 2; for (let i = -w; i < w; i += 15 * k) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h * 0.5, h); g.stroke(); } g.fillStyle = 'rgba(40,60,80,0.12)'; g.fillRect(-w / 2, 0, w, h * 0.14); g.restore();
  g.strokeStyle = ink; g.lineWidth = 7 * Math.max(0.6, k); path(); g.stroke(); g.lineWidth = 3.5 * Math.max(0.7, k); g.beginPath(); g.moveTo(-w / 2, h * 0.14); g.lineTo(w / 2, h * 0.14); g.stroke();
  g.strokeStyle = 'rgba(250,246,236,0.95)'; g.lineWidth = 3.2 * Math.max(0.7, k); g.setLineDash([13 * k, 10 * k]); path(17 * k); g.stroke(); g.beginPath(); g.moveTo(-w / 2 + 12 * k, h * 0.075); g.lineTo(w / 2 - 12 * k, h * 0.075); g.stroke(); g.setLineDash([]);
  if (o.button !== false) { g.fillStyle = CREAM; g.strokeStyle = ink; g.lineWidth = 3.5; g.beginPath(); g.arc(0, h * 0.075, 13 * k, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = ink; for (const d of [-4, 4]) { g.beginPath(); g.arc(d * k, h * 0.075, 2.2 * k, 0, 6.3); g.fill(); } }
  const cut = o.cut ?? 0; if (cut > 0) { const r = w * 0.36 * cut, cy = h * 0.52; g.save(); g.beginPath(); g.arc(0, cy, r, 0, 6.3); g.clip(); g.fillStyle = '#e9ecea'; g.fillRect(-w, 0, 2 * w, 2 * h); g.strokeStyle = 'rgba(76,106,128,0.25)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-w / 2, h * 0.2 + i * h * 0.13); g.quadraticCurveTo(0, h * 0.26 + i * h * 0.13, w / 2, h * 0.2 + i * h * 0.13); g.stroke(); } if (o.inside) o.inside(g, cy, r); g.restore(); g.strokeStyle = ink; g.lineWidth = 5; g.setLineDash([16, 12]); g.beginPath(); g.arc(0, cy, r, 0, 6.3); g.stroke(); g.setLineDash([]); }
  g.restore(); }
function envIcon(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeRect(-34, -24, 68, 48); g.beginPath(); g.moveTo(-34, -24); g.lineTo(0, 6); g.lineTo(34, -24); g.stroke(); g.restore(); }
function callIcon(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.6); g.strokeStyle = col; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.arc(0, 26, 40, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.lineWidth = 20; g.beginPath(); g.moveTo(-36, -2); g.lineTo(-30, 8); g.moveTo(36, -2); g.lineTo(30, 8); g.stroke(); g.restore(); }
const R0 = NBX.rng(97), ORD = []; for (let i = 0; i < 100; i++) ORD.push([R0(), i]); ORD.sort((a, b) => a[0] - b[0]); const RANK = new Array(100); { const mr = Math.floor(ME / 10), mc = ME % 10; const near = [], rest = []; ORD.forEach(([, i]) => { if (i === ME) return; const d = Math.hypot(Math.floor(i / 10) - mr, (i % 10) - mc); (d < 2.3 ? near : rest).push(i); }); [ME, ...near, ...rest].forEach((i, k) => { RANK[i] = k; }); }
const NEAR = RANK.filter(r => r > 0).length ? 15 : 15;
const S = NBX.scene({ seed: 714, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 530, 930, 1.1], [B1, 535, 950, 1.07], [B2 + 0.8, 540, 1030, 1.0, 'out'], [D, 540, 1036, 1.02]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [540, 960, 430, 330] }, SLATE, 0.2, { t0: -1, dur: 0.5, blur: 36 }); far.wash({ e: [540, 1300, 260, 90] }, OCH, 0.3, { t0: B2 + 0.2, dur: 0.8 });
const count = t => t < B1 ? 1 : t < B2 ? 1 + Math.floor(14 * eio(cl((t - B1) / Math.max(0.6, (B2 - B1) * 0.7)))) : 15 + Math.floor(74 * eio(cl((t - B2) / Math.max(1.2, (D - B2) * 0.42))) + 0.001);
mid.live((g, t) => { const ink = NB.style.ink, acc = NB.style.accent, n = count(t); g.lineJoin = 'round'; g.lineCap = 'round';
  for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), cc = i % 10, x = X0 + cc * DX, y = Y0 + r * DY, ap = cl((t + 0.35 - (r + cc) * 0.022) / 0.25); if (ap <= 0) continue; const on = RANK[i] < n, ph = i * 1.7, jx = on ? 2.6 * Math.sin(t * 52 + ph) : 0, rot = on ? 0.07 * Math.sin(t * 46 + ph) : 0;
    g.save(); g.globalAlpha = ap; g.translate(x + jx, y + (1 - ap) * 10); g.rotate(rot); g.fillStyle = on ? DARK : '#b9b3a6'; g.beginPath(); g.roundRect(-15, -24, 30, 48, 6); g.fill(); g.fillStyle = on ? OCH : '#e4decf'; g.fillRect(-11, -18, 22, 34); if (!on) { g.strokeStyle = '#8f897d'; g.lineWidth = 2; g.strokeRect(-15, -24, 30, 48); }
    g.restore(); if (on) { g.save(); g.globalAlpha = ap * (0.55 + 0.45 * Math.sin(t * 9 + ph)); g.strokeStyle = acc; g.lineWidth = 3.2; for (const d of [-1, 1]) { g.beginPath(); g.arc(x, y, 24, d > 0 ? -0.6 : PI - 0.6, d > 0 ? 0.6 : PI + 0.6); g.stroke(); } g.restore(); } }
  const mx = X0 + (ME % 10) * DX, my = Y0 + Math.floor(ME / 10) * DY; NBX.ring(g, mx, my, 44, 46, cl((t - 0.25) / 0.45) * 1, { w: 7 });
  NBX.tag(g, 'ഒറ്റയ്ക്കല്ല', 540, 1280, cl((t - B1 - 0.3) / 0.3) * (1 - cl((t - B2 + 0.2) / 0.25)), { size: 52 });
  // the count
  const p = cl((t - B2) / Math.max(1.2, (D - B2) * 0.42)); NBX.hilite(g, 330, 1320, 410, cl((t - B2 - Math.max(1.2, (D - B2) * 0.42)) / 0.4), { h: 112 });
  NBX.roll(g, '89', 440, 1320, p, { size: 150, font: 'Baloo, Inter', col: 'accent' });
  if (p > 0) { g.save(); g.globalAlpha = cl(p * 4); g.font = '800 64px Baloo, Inter'; g.fillStyle = ink; g.textAlign = 'left'; g.fillText('/ 100', 560, 1318); g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };
