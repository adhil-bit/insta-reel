// Closing question, under the water line: dashed towers on the sea bed, slow fish, rising bubbles, and a question mark that breathes.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 126 });
S.cam([[0, 540, 1120, 1.1], [D, 540, 1080, 1.0]]);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ r: [-300, 880, 1700, 700] }, NB.BLUE, 0.4, { t0: 0, dur: 1, blur: 24 });
mid.ink(-0.4, 0.6, b => { b.curve([[-200, 880], [200, 870], [500, 886], [800, 872], [1280, 880]], { w: 6, col: '#3d6b8c' }); b.curve([[-200, 1420], [300, 1410], [700, 1424], [1280, 1414]], { w: 6 }); }, { pen: false });
[[230, 0.62], [460, 0.78], [700, 0.66], [890, 0.5]].forEach(([x, sc], i) => mid.ink(0.3 + i * 0.3, 1.2 + i * 0.3, b => NBX.stepTower(b, x, 1418, sc, { dash: true, tiers: 4 }), { pivot: [x, 1418], fn: t => ({ a: 0.6 + 0.3 * Math.sin(t * 1.5 + i) }), pen: false }));
mid.ink(D * 0.3, D * 0.42, b => NBX.qmark(b, 580, 1120, 0.5), { ghost: 0, pivot: [580, 1120], breathe: 0.07, hz: 0.8 });
mid.live((g, t) => { for (let i = 0; i < 4; i++) { const u = ((t * 0.06 + i * 0.27) % 1), x = i % 2 ? 1100 - 1200 * u : -100 + 1200 * u, y = 980 + i * 90 + Math.sin(t * 1.5 + i) * 12, dir = i % 2 ? -1 : 1; g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = 'rgba(40,36,32,0.6)'; g.beginPath(); g.ellipse(0, 0, 30, 12, 0, 0, 6.283); g.fill(); g.beginPath(); g.moveTo(-26, 0); g.lineTo(-48, -14 + Math.sin(t * 8 + i) * 4); g.lineTo(-48, 14 + Math.sin(t * 8 + i) * 4); g.fill(); g.restore(); }
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 3; for (let i = 0; i < 9; i++) { const ph = ((t * 0.2 + i * 0.11) % 1); g.globalAlpha = 1 - ph; g.beginPath(); g.arc(200 + (i * 97) % 700 + Math.sin(ph * 9 + i) * 10, 1400 - ph * 500, 5 + (i % 3) * 3, 0, 6.283); g.stroke(); } g.globalAlpha = 1;
  NBX.bubbles(g, [{ x: 150, y: 960, w: 240, h: 80, t0: D * 0.5, text: 'ഒരു നഗരം?', size: 38 }, { x: 720, y: 1020, w: 200, h: 76, t0: D * 0.66, side: 'r', typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'കടലിനടിയിൽ എന്ത്?', 540, 730, cl((t - D * 0.1) / 0.7), { size: 84, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 760, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
