NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(307); s.figure(260, 1380, 320, 'stand', {w: 7}); s.figure(820, 1380, 320, 'stand', {w: 7}); s.figure(540, 1380, 300, 'shrug', {w: 7}); s.arrow(330, 1080, 480, 1080, {w: 6}); s.arrow(750, 1080, 600, 1080, {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.wash(g, [[420,900],[660,900],[660,1400],[420,1400]], 'rgba(181,40,31,1)', 0.35 * NB.cl((t - D * 0.5) / 0.3));
NB.note(g, '1600', 540, 760, {a: NB.cl((t - D * 0.55) / 0.3), size: 110, col: NB.RED});
NB.label(g, 'ഗോവ', 540, 1480, NB.cl((t - D * 0.7) / 0.25), {size: 46});
};
