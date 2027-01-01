// HOOK · macro: a shirt pocket buzzing with red vibration marks, the phone peeking out. It is lifted: nothing on the screen. Then it fades to a dashed outline: the pocket is empty.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.217, B2 = D * 0.372, B3 = D * 0.597, B4 = D * 0.899, PX = 470, PY = 900, PW = 400, PH = 440;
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
const S = NBX.scene({ seed: 711 });
S.cam([[0, 520, 1050, 1.04], [B1 + 0.5, 520, 1010, 1.0], [B3 + 0.6, 530, 1040, 1.05], [D, 530, 1045, 1.08]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ p: [[60, 640], [1020, 640], [1060, 1520], [20, 1520]] }, SLATE, 0.34, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [470, 1100, 330, 330] }, SLATE, 0.22, { t0: -1, dur: 0.5, blur: 30 });
// the shirt: placket, buttons, folds, weave
mid.ink(-2, -1, b => { b.line(838, 640, 850, 1500, { w: 5 }); b.line(902, 640, 916, 1500, { w: 5 }); for (const y of [740, 1040, 1340]) { b.disc(872 + (y - 740) * 0.016, y, 19, { col: CREAM, L: 4 }); b.circle(872 + (y - 740) * 0.016, y, 19, { w: 4 }); b.disc(866 + (y - 740) * 0.016, y, 3, { L: 1 }); b.disc(878 + (y - 740) * 0.016, y, 3, { L: 1 }); }
  b.curve([[120, 700], [170, 900], [150, 1120], [190, 1400]], { w: 3, col: 'gray', prof: 'tip' }); b.curve([[700, 1320], [740, 1400], [730, 1480]], { w: 3, col: 'gray', prof: 'tip' }); b.curve([[250, 660], [300, 720], [290, 790]], { w: 3, col: 'gray', prof: 'tip' }); b.curve([[720, 650], [760, 760], [750, 860]], { w: 2.6, col: 'gray', prof: 'tip' });
  b.hatch(100, 660, 700, 800, 70, { dx: 14, dy: 14, col: 'rgba(76,106,128,0.3)', w: 2 }); }, { pen: false, boil: false });
const rise = t => 130 * eio(cl((t - B1) / 0.55)) * (1 - eio(cl((t - B3 + 0.1) / 0.5)));
const shakeA = t => Math.max(1 - cl((t - B1 + 0.25) / 0.2), cl((t - B3 - 0.55) / 0.3));
mid.live((g, t) => { const ink = NB.style.ink, acc = NB.style.accent, sh = shakeA(t), jx = sh * 5 * Math.sin(t * 64), jr = sh * 0.012 * Math.sin(t * 58);
  const gone = eio(cl((t - B3) / 0.5)), py = PY + 150 - rise(t);
  // the phone, behind the pocket front
  phoneG(g, PX + 10 + jx, py, 1.02, { rot: 0.025 + jr, a: 1 - gone, draw: g => { const a2 = cl((t - B1 - 0.45) / 0.3); if (a2 <= 0) return; g.globalAlpha *= a2; envIcon(g, -48, -120, 0.95, DARK); callIcon(g, 52, -122, 0.72, DARK); g.globalAlpha /= a2; NBX.cross(g, -48, -120, 34, cl((t - B2) / 0.3), { w: 10 }); NBX.cross(g, 52, -120, 34, cl((t - B2 - (B3 - B2) * 0.45) / 0.3), { w: 10 }); } });
  phoneG(g, PX + 10, py, 1.02, { rot: 0.025, dash: true, a: gone * (1 - cl((t - B3 - 0.5) / 0.3)) });
  pocket(g, PX + jx * 0.6, PY, PW, PH, { rot: -0.02 + jr, cut: eio(cl((t - B3 - 0.35) / 0.5)), inside: (g, cy, r) => { phoneG(g, 0, cy, 0.5, { dash: true, col: SLATED }); const q = NBX.back(cl((t - B4) / 0.35)); if (q > 0) { g.save(); g.translate(0, cy + 44); g.scale(q, q); g.font = '800 170px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = acc; g.fillText('?', 0, 14 + 4 * Math.sin(t * 5)); g.restore(); } } });
  buzz(g, PX, PY + PH * 0.5, 262, t, sh, { w: 12 });
  NBX.burst(g, PX, PY + PH * 0.52, 250, cl((t - B4) / 0.5), { n: 14, w: 7 });
  // dust motes
  for (let i = 0; i < 6; i++) { const u = (t * 0.06 + i / 6) % 1; g.fillStyle = `rgba(76,106,128,${0.25 * Math.min(1, u * 6, (1 - u) * 6)})`; g.beginPath(); g.arc(140 + i * 150 + 26 * Math.sin(t * 0.7 + i), 1420 - u * 720, 4 + (i % 3) * 2, 0, 6.3); g.fill(); } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'പോക്കറ്റിലില്ല!', 560, 730, t, B3 + 0.9, { size: 54, rot: -0.05 });
  NBX.ticks(g, 0, 6, t);
}); };
