NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1507); s.poly([[160,1350],[160,850],[920,850],[920,1350]], {w: 6}); s.curve([[220,1300],[260,1000],[540,1100],[820,1000],[860,900]], {w: 5, dash: true}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.note(g, 'MIT', 540, 720, {a: NB.cl((t - D * 0.4) / 0.3), size: 80, col: NB.RED});
NB.glow(g, 220, 1300, 90, 'rgba(181,40,31,0.7)', NB.cl((t - D * 0.5) / 0.2));
NB.glow(g, 860, 900, 90, 'rgba(181,40,31,0.7)', NB.cl((t - D * 0.65) / 0.2));
NB.label(g, 'zzz', 540, 1080, NB.cl((t - D * 0.7) / 0.25), {size: 44});
};
