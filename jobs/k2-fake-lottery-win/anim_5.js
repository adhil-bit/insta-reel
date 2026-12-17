NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1611); s.rect(410, 820, 260, 460, {w: 8}); s.line(510.0, 1250, 570.0, 1250, {w: 5}); s.arrow(700, 1050, 900, 1050, {w: 7}); s.figure(960, 1380, 260, 'stand', {w: 6}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.5]]});
NB.label(g, 'അച്ഛനും അമ്മയ്ക്കും', 600, 720, NB.cl((t - D * 0.5) / 0.25), {size: 46});
};
