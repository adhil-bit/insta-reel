NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(507); s.circle(540, 1000, 260, {w: 8}); s.curve([[380,960],[460,880],[540,940],[620,880],[700,960]], {w: 6}); s.curve([[380,1060],[460,1120],[540,1060],[620,1120],[700,1060]], {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.glow(g, 540, 1000, 260, 'rgba(240,190,80,0.7)', NB.cl((t - D * 0.45) / 0.3));
NB.note(g, '2009', 540, 680, {a: NB.cl((t - D * 0.4) / 0.3), size: 90, col: NB.RED});
NB.stamp(g, 'ഏകദേശം ജയിച്ചു?', 540, 1400, NB.cl((t - D * 0.65) / 0.25));
};
