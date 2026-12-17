NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(1303); s.figure(540, 1400, 330, 'sit', {w: 7}); const A = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.4]]});
NB.label(g, 'ദേഷ്യമാണോ?', 280, 820, NB.cl((t - D * 0.35) / 0.25), {size: 42});
NB.label(g, 'തെറ്റ് പറഞ്ഞോ?', 800, 880, NB.cl((t - D * 0.47) / 0.25), {size: 42});
NB.label(g, 'ഇനി മിണ്ടില്ലേ?', 320, 1000, NB.cl((t - D * 0.59) / 0.25), {size: 42});
NB.label(g, 'എന്ത് പറ്റി?', 790, 1060, NB.cl((t - D * 0.71) / 0.25), {size: 42});
};
