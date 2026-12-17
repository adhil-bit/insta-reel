NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(607); s.figure(540, 1380, 300, 'sit', {w: 7}); s.circle(540, 1150, 340, {w: 6, dash: true}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.wash(g, [[200,800],[880,800],[880,1500],[200,1500]], 'rgba(181,40,31,1)', 0.3 * NB.cl((t - D * 0.5) / 0.3));
NB.label(g, 'ഒറ്റയ്ക്ക്', 540, 700, NB.cl((t - D * 0.6) / 0.25), {size: 50});
};
