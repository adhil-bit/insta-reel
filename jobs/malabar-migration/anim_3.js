NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(29); s.poly([[300,1300],[300,1100],[420,1000],[540,1100],[540,1300]], {w: 8}); s.curve([[640,1300],[640,1150],[720,1080],[860,1080],[940,1150],[960,1300]], {w: 8}); s.line(900, 1150, 1000, 1240, {w: 8}); for (let i = 0; i < 14; i++) s.line(120 + i * 60, 700 + (i % 3) * 40, 100 + i * 60, 820 + (i % 3) * 40, {w: 3}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
NB.wash(g, [[0,640],[1080,640],[1080,900],[0,900]], 'rgba(70,80,95,1)', 0.5);
s.draw(g, t, {parts: [[0, A, 0, D * 0.6]]});
NB.stamp(g, 'മലമ്പനി', 420, 860, NB.cl((t - D * 0.55) / 0.2));
};
