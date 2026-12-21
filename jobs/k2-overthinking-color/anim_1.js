// Her long green message, and the one-word answer under it. Beside the phone her face drops as two worries pop up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 222 });
S.cam([[0, 520, 1050, 1.02], [D, 560, 1050, 1.05]]);
const back = S.layer(0.7), mid = S.layer(1), OK = D * 0.28;
NBX.backdrop(back, '#e6d4f0', '#c9b8e0', 1380, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.5, 0.7, b => NBX.phone(b, 330, 1060, 0.8, { body: '#2a9d8f' }), { pivot: [330, 1060], fn: t => ({ rot: t > OK ? 0.04 * Math.sin((t - OK) * 50) * Math.exp(-(t - OK) * 8) : 0 }) });
mid.live((g, t) => { NBX.bubbles(g, [{ x: 250, y: 850, w: 190, h: 230, t0: 0.5, side: 'r', col: '#dcebd0' }, { x: 224, y: 1110, w: 110, h: 70, t0: OK, text: 'ok', size: 42, font: 'Baloo, Inter', weight: 800 }], t);
  g.strokeStyle = 'rgba(40,36,32,0.5)'; g.lineWidth = 6; g.lineCap = 'round'; const a = cl((t - 0.7) / 0.3); g.globalAlpha = a; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(270, 890 + i * 38); g.lineTo(420 - (i % 2) * 30, 890 + i * 38); g.stroke(); } g.globalAlpha = 1;
  const w = cl((t - OK - 0.3) / 1.5); NBX.pal(g, 760, 1380, 340, t, { pose: w > 0.3 ? 'think' : 'down', mood: 0.5 - 1.4 * w, shirt: '#b58ad0', sad: true, bottom: 'skirt', bottomCol: '#5a4a9a', hair: 'long', flip: true });
  NBX.bubbles(g, [{ x: 560, y: 800, w: 300, h: 84, t0: OK + 0.8, side: 'r', text: 'ദേഷ്യമാണോ?', size: 38, col: '#f7c9bd' }, { x: 530, y: 690, w: 340, h: 84, t0: OK + 1.8, side: 'r', text: 'തെറ്റ് പറഞ്ഞോ?', size: 38, col: '#fbe6a8' }], t);
  NBX.ring(g, 280, 1146, 90, 56, cl((t - OK - 0.2) / 0.3), { w: 8 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
