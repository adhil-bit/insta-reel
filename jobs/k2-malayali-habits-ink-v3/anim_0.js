NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(61); s.circle(540, 900, 230, {w: 8}); s.line(540, 900, 540, 740, {w: 8}); s.line(540, 900, 650, 960, {w: 8}); s.poly([[440,1220],[460,1420],[620,1420],[640,1220]], {w: 7}); for (let i = 0; i < 3; i++) s.curve([[490 + i * 50,1200],[470 + i * 50,1140],[510 + i * 50,1090]], {w: 4}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.6]]});
NB.stamp(g, '4 PM', 840, 700, NB.cl((t - D * 0.55) / 0.25));
};
