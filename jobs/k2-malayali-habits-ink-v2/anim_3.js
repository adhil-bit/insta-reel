NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(67); s.circle(540, 1000, 300, {w: 8}); s.curve([[420,1000],[500,940],[600,960],[660,1000],[600,1040],[500,1060],[420,1000]], {w: 6}); s.line(420, 1000, 360, 950, {w: 6}); s.line(420, 1000, 360, 1050, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
NB.blob(g, 540, 1060, 280, 220, 'rgba(60,110,150,1)', 0.9);
s.draw(g, t, {parts: [[0, A, 0, D * 0.6]]});
NB.stamp(g, 'വെള്ളം?', 820, 700, NB.cl((t - D * 0.6) / 0.25));
};
