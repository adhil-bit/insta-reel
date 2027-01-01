// Closing question: a trouser pocket twitching beside a tear-off calendar whose pages flip to a red question mark; the question is handwritten; chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const T1 = D * 0.71, KX = 730, KY = 1120;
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
const S = NBX.scene({ seed: 716, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [D, 545, 1040, 1.05]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [350, 1130, 250, 270] }, SLATE, 0.3, { t0: -1, dur: 0.5, blur: 30 }); far.wash({ e: [KX, KY, 210, 230] }, OCH, 0.24, { t0: -1, dur: 0.5 });
mid.ink(-0.5, 0.4, b => { b.curve([[150, 900], [180, 1100], [165, 1400]], { w: 4, col: 'gray', prof: 'tip' }); b.curve([[150, 900], [330, 880], [550, 900]], { w: 6 }); for (const x of [215, 460]) { b.rect(x, 872, 34, 70, { w: 4.5 }); } b.curve([[550, 900], [540, 1150], [560, 1400]], { w: 4, col: 'gray', prof: 'tip' }); b.hatch(175, 920, 360, 460, 40, { dx: 12, dy: 12, col: 'rgba(76,106,128,0.3)', w: 2 }); }, { pen: false });
mid.live((g, t) => { const ink = NB.style.ink, acc = NB.style.accent, bz = 0.5 + 0.5 * Math.sin(t * 2.4) > 0.35 ? 1 : 0.15, jx = bz * 4 * Math.sin(t * 60);
  pocket(g, 350 + jx, 960, 290, 340, { rot: 0.02 + bz * 0.01 * Math.sin(t * 55), col: '#86a0b4', button: false, cut: eio(cl((t - D * 0.28) / 0.5)), inside: (g, cy, r) => phoneG(g, 0, cy, 0.36, { dash: true, col: SLATED }) });
  buzz(g, 350, 1135, 180, t, bz, { w: 10 });
  // calendar
  g.save(); g.translate(KX, KY); g.rotate(0.03); g.lineJoin = 'round'; g.fillStyle = 'rgba(40,30,20,0.15)'; g.fillRect(-128, -148, 280, 330); g.fillStyle = '#fbf6ea'; g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.rect(-140, -160, 280, 330); g.fill(); g.stroke(); g.fillStyle = acc; g.fillRect(-140, -160, 280, 70); g.strokeRect(-140, -160, 280, 70); for (const x of [-80, 80]) { g.fillStyle = ink; g.beginPath(); g.roundRect(x - 8, -184, 16, 44, 6); g.fill(); }
  const fl = (t * 1.6) % 1, stop = cl((t - D * 0.45) / 0.3), days = ['12', '7', '25', '3', '19'], k = Math.floor(t * 1.6) % days.length; g.font = '800 170px Baloo, Inter'; g.textAlign = 'center';
  if (stop < 1) { g.fillStyle = 'rgba(43,36,32,0.55)'; g.globalAlpha = 1 - stop; g.fillText(days[k], 0, 120); g.globalAlpha = 1; g.save(); g.translate(0, -90); g.transform(1, 0, -0.2 * fl, 1 - fl, 0, 0); g.globalAlpha = (1 - fl) * (1 - stop); g.fillStyle = '#f1ead9'; g.fillRect(-140, 0, 280, 260); g.strokeRect(-140, 0, 280, 260); g.restore(); }
  if (stop > 0) { const q = NBX.back(stop); g.save(); g.translate(0, 60); g.scale(q, q); g.fillStyle = acc; g.fillText('?', 0, 60 + 4 * Math.sin(t * 5)); g.restore(); }
  g.restore();
  NBX.bubbles(g, [{ x: 440, y: 1318, w: 190, h: 80, t0: T1, side: 'l', typing: true }, { x: 690, y: 1348, w: 180, h: 78, t0: T1 + 0.3, side: 'r', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'അവസാനം എപ്പോൾ?', 540, 770, cl((t - D * 0.08) / 0.7), { size: 76, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 802, w, cl((t - D * 0.08 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
