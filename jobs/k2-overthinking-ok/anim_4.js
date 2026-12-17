NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1309); s.circle(540, 1020, 220, {w: 7}); s.arrow(700, 860, 760, 960, {w: 6}); s.arrow(380, 1180, 320, 1080, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.wash(g, [[340,820],[740,820],[740,1220],[340,1220]], 'rgba(40,40,50,1)', 0.35 * NB.cl((t - D * 0.4) / 0.5));
NB.stamp(g, 'വീണ്ടും', 540, 1020, NB.cl((t - D * 0.5) / 0.25));
NB.label(g, 'വിഷമം ↑', 540, 1360, NB.cl((t - D * 0.65) / 0.25), {size: 50});
};
