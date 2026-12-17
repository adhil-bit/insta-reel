NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1205); s.curve([[100,1400],[300,1250],[420,1100],[620,1000],[800,860],[980,760]], {w: 7, dash: true}); s.curve([[60,1500],[300,1000],[560,1150],[800,800],[1020,900]], {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.6]]});
NB.note(g, '~80 km', 540, 1450, {a: NB.cl((t - D * 0.6) / 0.3), size: 90, col: NB.RED});
NB.label(g, 'പറമ്പിക്കുളം', 860, 680, NB.cl((t - D * 0.65) / 0.25), {size: 46});
};
