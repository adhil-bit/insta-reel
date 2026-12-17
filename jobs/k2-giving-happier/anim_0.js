NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1401); s.poly([[540,640],[565,700],[630,705],[580,745],[598,810],[540,775],[482,810],[500,745],[450,705],[515,700],[540,640]], {w: 5}); s.poly([[420,1050],[440,1300],[640,1300],[660,1050]], {w: 7}); s.line(500, 1050, 580, 1050, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.glow(g, 540, 730, 120, 'rgba(240,190,80,0.7)', NB.cl((t - D * 0.4) / 0.3));
NB.note(g, '₹200', 540, 1200, {a: NB.cl((t - D * 0.5) / 0.3), size: 90, col: NB.RED});
};
