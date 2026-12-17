NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(209); s.figure(540, 1380, 330, 'dig', {w: 7}); s.circle(760, 980, 30, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.glow(g, 760, 980, 120, 'rgba(240,190,80,0.7)', NB.cl((t - D * 0.4) / 0.3));
NB.label(g, 'QANAT · PERSIA', 540, 760, NB.cl((t - D * 0.55) / 0.25), {size: 46});
};
