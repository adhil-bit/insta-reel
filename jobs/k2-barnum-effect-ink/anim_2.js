NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(45); for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { s.figure(190 + i * 230, 1060 + r * 340, 200, 'sit', {w: 5}); s.rect(250 + i * 230, 940 + r * 340, 90, 110, {w: 4}); } s.text('1949', 540, 760, {size: 90}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.65]]});
};
