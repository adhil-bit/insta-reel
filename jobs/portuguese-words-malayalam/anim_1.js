NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(403); s.poly([[260,1100],[820,1100],[740,1220],[340,1220],[260,1100]], {w: 8}); s.line(540, 1100, 540, 760, {w: 7}); s.poly([[540,790],[760,880],[540,1000]], {w: 6}); for (let i = 0; i < 4; i++) s.curve([[120 + i * 40, 1280 + i * 50], [320 + i * 40, 1250 + i * 50], [520 + i * 40, 1280 + i * 50], [720 + i * 40, 1250 + i * 50], [920 + i * 40, 1280 + i * 50]], {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.note(g, '1498', 820, 700, {a: NB.cl((t - D * 0.5) / 0.3), size: 96, col: NB.RED});
NB.label(g, 'കോഴിക്കോട്', 300, 700, NB.cl((t - D * 0.6) / 0.25), {size: 46});
};
