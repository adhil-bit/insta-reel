NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1203); s.line(80, 1300, 1000, 1240, {w: 6}); s.line(80, 1360, 1000, 1300, {w: 6}); for (let i = 0; i < 12; i++) s.line(110 + i * 78, 1290 - i * 5, 120 + i * 78, 1370 - i * 5, {w: 4}); s.rect(380, 1120, 320, 110, {w: 7}); s.circle(440, 1245, 26, {w: 5}); s.circle(640, 1245, 26, {w: 5}); for (let i = 0; i < 3; i++) s.line(400, 1100 - i * 30, 680, 1100 - i * 30, {w: 7}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.note(g, '1907', 820, 760, {a: NB.cl((t - D * 0.5) / 0.3), size: 96, col: NB.RED});
NB.label(g, 'ചാലക്കുടി', 300, 760, NB.cl((t - D * 0.6) / 0.25), {size: 48});
};
