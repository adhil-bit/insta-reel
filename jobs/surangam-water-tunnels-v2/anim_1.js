NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(203); s.curve([[60,1500],[260,1100],[520,860],[800,900],[1020,1200]], {w: 9}); s.arc(300, 1220, 70, Math.PI, 0, {w: 8}); s.figure(560, 1380, 260, 'stand', {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.55]]});
NB.label(g, 'കാസർഗോഡ്', 760, 760, NB.cl((t - D * 0.5) / 0.25), {size: 48});
};
