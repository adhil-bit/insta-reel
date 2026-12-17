NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(205); s.curve([[60,1500],[260,1100],[520,860],[800,900],[1020,1200]], {w: 9}); s.line(300, 1220, 860, 1180, {w: 6, dash: true}); s.figure(820, 1240, 140, 'dig', {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.55]]});
NB.stamp(g, 'സുരംഗം', 540, 700, NB.cl((t - D * 0.5) / 0.25));
NB.note(g, '300 m', 580, 1330, {a: NB.cl((t - D * 0.65) / 0.3), size: 80, col: NB.RED});
};
