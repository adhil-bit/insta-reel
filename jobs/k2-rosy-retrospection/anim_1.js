NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(703); s.figure(240, 1400, 380, 'stand', {w: 7}); s.figure(540, 1400, 320, 'point', {w: 7}); s.figure(820, 1400, 240, 'stand', {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.label(g, 'ഞങ്ങളുടെ കാലം', 240, 920, NB.cl((t - D * 0.35) / 0.25), {size: 38});
NB.label(g, 'ഞങ്ങളുടെ കാലം', 540, 980, NB.cl((t - D * 0.5) / 0.25), {size: 38});
NB.label(g, 'ഞങ്ങളുടെ കാലം', 820, 1060, NB.cl((t - D * 0.6499999999999999) / 0.25), {size: 38});
};
