// Closing question: two cards side by side, the meteor story and the tree; the red ring hops between them; chat bubbles vote.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 86 });
S.cam([[0, 540, 1080, 1.1], [D, 540, 1060, 1.0]]);
const mid = S.layer(1);
mid.wash({ e: [290, 1100, 210, 230] }, '#8d8fa8', 0.25, { t0: 0, dur: 0.8 }); mid.wash({ e: [790, 1100, 210, 230] }, NB.GREEN, 0.28, { t0: 0.2, dur: 0.8 });
mid.ink(-0.4, 0.9, b => { b.rect(110, 880, 360, 440, { w: 8 }); for (let i = 0; i < 4; i++) { b.circle(190 + i * 70, 1180 + (i % 2) * 50, 22, { w: 5, col: 'accent' }); b.disc(190 + i * 70, 1180 + (i % 2) * 50, 7, { col: 'accent' }); } }, { pivot: [290, 1100], bob: 4, hz: 0.4 });
mid.ink(0.3, 1.3, b => { b.rect(610, 880, 360, 440, { w: 8 }); b.curve([[750, 1310], [760, 1100], [752, 960]], { w: 8 }); b.curve([[830, 1310], [820, 1100], [828, 960]], { w: 8 }); for (const [cx, cy, r] of [[720, 950, 70], [800, 925, 80], [870, 960, 60]]) b.fill(Array.from({ length: 12 }, (_, k) => [cx + Math.cos(k / 12 * 6.283) * r, cy + Math.sin(k / 12 * 6.283) * r * 0.6]), { col: '#4c6a44', a: 0.9 }); b.fill([[764, 1080], [816, 1070], [818, 1230], [766, 1240]], { col: '#c2512d', a: 0.8 }); }, { pivot: [790, 1100], bob: 4, hz: 0.4, phase: 2 });
mid.live((g, t) => { const u = (t * 0.2) % 1; NBX.meteor(g, 430 - 250 * u, 920 + 120 * u, Math.atan2(120, -250), 0.5, t, Math.sin(Math.PI * u));
  const k = Math.floor(t / 1.1) % 2, p = cl(((t / 1.1) % 1) / 0.35); if (t > D * 0.3) NBX.ring(g, k ? 790 : 290, 1100, 215, 250, p, { w: 9 });
  NBX.tag(g, 'അന്യഗ്രഹം?', 290, 1370, cl((t - 0.6) / 0.3), { size: 50 }); NBX.tag(g, 'ആൽഗ?', 790, 1370, cl((t - 0.9) / 0.3), { size: 50 });
  NBX.bubbles(g, [{ x: 190, y: 795, w: 200, h: 70, t0: D * 0.5, text: 'ഞാൻ ഇത്!', size: 34 }, { x: 690, y: 795, w: 200, h: 70, t0: D * 0.64, side: 'r', typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ഏത് വിശ്വസിച്ചു?', 540, 670, cl((t - D * 0.1) / 0.7), { size: 84, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 698, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
