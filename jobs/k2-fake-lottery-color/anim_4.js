// One rule: no ticket, no prize (a big red cross over the "win"). He holds up a hand to the payment and dials the helpline; a green shield lands.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAJ = { shirt: '#5a8f5a', bottom: 'mundu', hair: 'short', glasses: true };
const seal = (g, x, y, r, t = 0) => { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.2) * 0.05); g.fillStyle = '#d9a23a'; g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, rr = i % 2 ? r : r * 0.9; i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(rr, 0); } g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 0, r * 0.66, 0, 6.283); g.stroke(); g.fillStyle = '#2b2420'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.2 : r * 0.46; i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fill(); g.restore(); };
const photo = (g, x, y, w) => { g.save(); g.fillStyle = '#cfd6dc'; g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.fillRect(x - w / 2, y - w * 0.6, w, w * 1.2); g.strokeRect(x - w / 2, y - w * 0.6, w, w * 1.2); g.fillStyle = '#7d8790'; g.beginPath(); g.arc(x, y - w * 0.16, w * 0.22, 0, 6.283); g.fill(); g.beginPath(); g.ellipse(x, y + w * 0.5, w * 0.36, w * 0.34, 0, Math.PI, 0); g.fill(); g.restore(); };
const confetti = (g, t, a = 1) => { for (let i = 0; i < 26; i++) { const ph = ((t * 0.35 + i * 0.137) % 1), x = 160 + ((i * 197) % 760), y = 620 + ph * 760; g.save(); g.globalAlpha = a * Math.sin(Math.PI * ph); g.translate(x + Math.sin(ph * 8 + i) * 24, y); g.rotate(t * 4 + i); g.fillStyle = ['#c2412d', '#f6c85a', '#5a8f5a', '#3d8ac4', '#b58ad0'][i % 5]; g.fillRect(-9, -5, 18, 10); g.restore(); } };
const S = NBX.scene({ seed: 255 });
const CALL = D * 0.5; S.cam([[0, 540, 1050, 1.0], [D, 540, 1050, 1.05]]); S.shake(1.3, 10, 0.3);
const back = S.layer(0.7), mid = S.layer(1);
NBX.backdrop(back, '#dcebd0', '#b9dcc0', 1390, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.3, 0.3, b => b.line(-200, 1390, 1280, 1390, { w: 6 }), { pen: false });
mid.ink(-0.5, 0.8, b => NBX.ticket(b, 330, 900, 0.62, { rot: -0.05, paper: '#fbe6a8' }), { pivot: [330, 900], bob: 4, hz: 0.4 });
mid.ink(CALL, CALL + 0.5, b => NBX.shield(b, 800, 900, 0.9), { ghost: 0, pen: false, pivot: [800, 900], fn: t => ({ s: 0.5 + 0.5 * NBX.back(cl((t - CALL - 0.6) / 0.4)), a: cl((t - CALL - 0.6) / 0.15) }) });
mid.live((g, t) => { NBX.cross(g, 330, 900, 120, cl((t - 1.2) / 0.3), { w: 20 }); NBX.burst(g, 330, 900, 240, cl((t - 1.2) / 0.45), { n: 14 });
  const P = NBX.pal(g, 400, 1390, 320, t, { ...SAJ, pose: t > CALL ? 'phone' : 'point', mood: 0.6 }); if (t > CALL) { NBX.miniPhone(g, P.hand[0] + 6, P.hand[1] - 34, 0.8, { col: '#5a8f5a' }); NBX.soundWaves(g, P.hand[0] + 40, P.hand[1] - 40, t, { r: 110, col: '#3f6a3a' }); }
  NBX.tag(g, 'പണം അടയ്ക്കരുത്', 720, 1200, cl((t - D * 0.3) / 0.3), { size: 42, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '1930', 760, 1120, cl((t - CALL) / 1.0), { size: 150, col: '#3f6a3a' }); NBX.stamp(g, 'എടുക്കാത്ത ലോട്ടറി അടിക്കില്ല', 540, 1425, t, 1.6, { size: 44, rot: -0.03 }); NBX.ticks(g, 4, 6, t); }); };
