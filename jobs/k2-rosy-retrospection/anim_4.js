NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(709); s.line(160, 1300, 920, 1300, {w: 5}); s.line(160, 700, 160, 1300, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.25]]});
const k = NB.cl((t - D * 0.25) / 0.6); NB.wash(g, [[260,1300],[260,800],[440,800],[440,1300]], 'rgba(60,60,70,1)', 1 - 0.85 * k); NB.wash(g, [[620,1300],[620,800],[800,800],[800,1300]], 'rgba(240,160,60,1)', 1 - 0.2 * k);
NB.label(g, 'മോശം', 350, 1380, NB.cl((t - D * 0.3) / 0.25), {size: 44});
NB.label(g, 'നല്ലത്', 710, 1380, NB.cl((t - D * 0.3) / 0.25), {size: 44});
};
