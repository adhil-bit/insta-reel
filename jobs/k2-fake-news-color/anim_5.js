// Closing: the thumb stops over "forward" (a big pause sign pops on the phone), a thought, then this reel is the one that gets sent to the family group.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 206 });
const SEND = D * 0.55; S.cam([[0, 540, 1050, 1.08], [D, 540, 1050, 1.0]]);
const back = S.layer(0.6), mid = S.layer(1), m = { pivot: [330, 1080], sway: 0.008, bob: 4, hz: 0.4, t1: 0.6 };
NBX.backdrop(back, '#cfe6f2', '#b9dcc0', 1100, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.5, 0.6, b => NBX.phone(b, 330, 1080, 0.74, { body: '#2a9d8f' }), m);
mid.live((g, t) => { NBX.bubbles(g, [{ x: 232, y: 900, w: 196, h: 84, t0: 0.2, text: 'ഫോർവേഡ് ➤', size: 26, col: '#f7c9bd' }], t);
  const p = cl((t - 0.9) / 0.3); if (p > 0) { g.save(); g.translate(330, 1130); g.scale(NBX.back(p), NBX.back(p)); g.fillStyle = '#d9a23a'; g.strokeStyle = '#2b2420'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 76, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#2b2420'; g.fillRect(-30, -36, 20, 72); g.fillRect(10, -36, 20, 72); g.restore(); } }, m);
mid.live((g, t) => { const P = NBX.pal(g, 760, 1400, 330, t, { pose: t > SEND ? 'cheer' : 'think', mood: t > SEND ? 1 : 0.1, shirt: '#7a5aa8', bottom: 'sari', bottomCol: '#c2412d', hair: 'bun', flip: true });
  for (let i = 0; i < 4; i++) { const u = cl((t - SEND - i * 0.25) / 0.7); if (u > 0 && u < 1) NBX.envelope(g, NBX.mix(420, 660, u), 1000 - 150 * Math.sin(Math.PI * u), 1.1, { col: '#5a8f5a', rot: -0.3 + u }); }
  NBX.bubbles(g, [{ x: 600, y: 860, w: 300, h: 80, t0: SEND + 0.9, side: 'r', text: 'ഫാമിലി ഗ്രൂപ്പ് ✓', size: 30, col: '#dcebd0' }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ഒന്ന് നിൽക്കൂ', 540, 730, cl((t - 0.5) / 0.6), { size: 100, font: 'Baloo, Noto', weight: 800 }); NBX.underline(g, 540 - w / 2, 762, w, cl((t - 1.1) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
