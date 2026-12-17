// Closing question: the seal in the middle, guesses pop up around it as speech bubbles. Pull-back camera.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 36 });
S.cam([[0, 540, 1060, 1.12], [D, 540, 1040, 1.0]]);
const back = S.layer(0.5), mid = S.layer(1), m = { pivot: [540, 1100], sway: 0.01, bob: 5, hz: 0.35, t1: 0.8 };
back.wash({ e: [540, 1100, 380, 300] }, NB.BROWN, 0.3, { t0: 0, dur: 1 });
mid.ink(-0.6, 0.8, b => NBX.seal(b, 540, 1100, 1.05), m);
mid.live((g, t) => NBX.bubbles(g, [
  { x: 90, y: 880, w: 200, h: 84, t0: D * 0.3, text: 'പേര്?', size: 42 },
  { x: 770, y: 930, w: 220, h: 84, t0: D * 0.44, side: 'r', text: 'കണക്ക്?', size: 42 },
  { x: 100, y: 1270, w: 200, h: 84, t0: D * 0.58, text: 'കഥ?', size: 42 },
  { x: 780, y: 1300, w: 200, h: 84, t0: D * 0.72, side: 'r', typing: true }], t));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'നിങ്ങളുടെ ഊഹം?', 540, 760, cl((t - D * 0.1) / 0.7), { size: 86, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 790, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
