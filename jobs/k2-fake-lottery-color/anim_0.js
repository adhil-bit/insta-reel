// HOOK · confetti and a jackpot message fill the frame at frame 1; the prize rolls up to 25 lakh. Then the catch: his hands are empty, he never bought a ticket.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAJ = { shirt: '#5a8f5a', bottom: 'mundu', hair: 'short', glasses: true };
const seal = (g, x, y, r, t = 0) => { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.2) * 0.05); g.fillStyle = '#d9a23a'; g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, rr = i % 2 ? r : r * 0.9; i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(rr, 0); } g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 0, r * 0.66, 0, 6.283); g.stroke(); g.fillStyle = '#2b2420'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.2 : r * 0.46; i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fill(); g.restore(); };
const photo = (g, x, y, w) => { g.save(); g.fillStyle = '#cfd6dc'; g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.fillRect(x - w / 2, y - w * 0.6, w, w * 1.2); g.strokeRect(x - w / 2, y - w * 0.6, w, w * 1.2); g.fillStyle = '#7d8790'; g.beginPath(); g.arc(x, y - w * 0.16, w * 0.22, 0, 6.283); g.fill(); g.beginPath(); g.ellipse(x, y + w * 0.5, w * 0.36, w * 0.34, 0, Math.PI, 0); g.fill(); g.restore(); };
const confetti = (g, t, a = 1) => { for (let i = 0; i < 26; i++) { const ph = ((t * 0.35 + i * 0.137) % 1), x = 160 + ((i * 197) % 760), y = 620 + ph * 760; g.save(); g.globalAlpha = a * Math.sin(Math.PI * ph); g.translate(x + Math.sin(ph * 8 + i) * 24, y); g.rotate(t * 4 + i); g.fillStyle = ['#c2412d', '#f6c85a', '#5a8f5a', '#3d8ac4', '#b58ad0'][i % 5]; g.fillRect(-9, -5, 18, 10); g.restore(); } };
const S = NBX.scene({ seed: 251 });
const TW = Math.min(2.6, D * 0.55); S.cam([[0, 540, 1040, 1.04], [TW, 540, 1050, 1.0], [D, 560, 1060, 1.05]]); S.shake(TW, 10, 0.35);
const back = S.layer(0.7), mid = S.layer(1), m = { pivot: [360, 1100], sway: 0.01, bob: 5, hz: 0.45, t1: 0 };
NBX.backdrop(back, '#fbe6a8', '#f6c9a0', 1100, { top: 640, bottom: 1470 });
mid.ink(-2.4, 0.1, b => NBX.phone(b, 360, 1100, 0.82, { body: '#5a8f5a' }), m);
mid.live((g, t) => { NBX.bubbles(g, [{ x: 262, y: 900, w: 196, h: 70, t0: -1, text: 'അഭിനന്ദനങ്ങൾ!', size: 24, col: '#fbe6a8' }], t); seal(g, 360, 1060, 46, t);
  g.save(); g.font = '800 34px Baloo, Inter'; NBX.roll(g, '₹25,00,000', 360, 1180, cl((t - 0.1) / 1.2), { size: 36, col: 'accent', font: 'Baloo, Inter' }); g.restore(); }, m);
mid.live((g, t) => { confetti(g, t, 1 - cl((t - TW) / 0.4)); const P = NBX.pal(g, 760, 1390, 330, t, { ...SAJ, pose: t > TW ? 'hips' : 'cheer', mood: t > TW ? -0.3 : 1, sad: true, flip: true });
  NBX.bubbles(g, [{ x: 540, y: 860, w: 330, h: 84, t0: TW + 0.2, side: 'r', text: 'ടിക്കറ്റ് എടുത്തിട്ടില്ല!', size: 30 }], t); });
mid.ink(TW + 0.3, TW + 0.8, b => NBX.qmark(b, 900, 1040, 0.3), { ghost: 0, pivot: [900, 1040], breathe: 0.06, hz: 0.8 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '₹25 ലക്ഷം', 540, 700, cl((t - 0.2) / 1.2), { size: 110, col: 'accent', font: 'Baloo, Noto' }); NBX.ticks(g, 0, 6, t); }); };
