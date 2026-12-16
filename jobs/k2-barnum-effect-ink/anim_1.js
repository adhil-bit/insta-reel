NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(43); s.figure(360, 1380, 330, 'shrug', {w: 7}); s.text('?', 720, 960, {size: 240}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.55]]});
};
