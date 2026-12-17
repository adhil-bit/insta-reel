NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(401); s.line(200, 1000, 200, 1300, {w: 7}); s.line(200, 1150, 360, 1150, {w: 7}); s.line(360, 1150, 360, 1300, {w: 7}); s.line(440, 1120, 680, 1120, {w: 8}); s.line(470, 1120, 470, 1300, {w: 7}); s.line(650, 1120, 650, 1300, {w: 7}); s.rect(760, 980, 200, 240, {w: 7}); s.line(860, 980, 860, 1220, {w: 5}); s.line(760, 1100, 960, 1100, {w: 5}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.45]]});
NB.label(g, 'കസേര', 280, 900, NB.cl((t - D * 0.4) / 0.25), {size: 46});
NB.label(g, 'മേശ', 560, 1020, NB.cl((t - D * 0.5) / 0.25), {size: 46});
NB.label(g, 'ജനാല', 860, 900, NB.cl((t - D * 0.6) / 0.25), {size: 46});
NB.stamp(g, '?', 540, 700, NB.cl((t - D * 0.7) / 0.25), {size: 140});
};
