NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d');
const s = NB.sketch(27); s.curve([[540,470],[575,640],[610,800],[655,960],[715,1120],[780,1280],[830,1400]], {w: 9}); s.curve([[540,470],[640,480],[700,620],[745,780],[800,940],[860,1100],[905,1260],[880,1400],[830,1400]], {w: 9}); const A = s.mark(); s.curve([[780,1260],[760,1050],[700,850],[640,640]], {w: 7, dash: true}); s.arrow(660, 700, 630, 600, {w: 8}); const B = s.mark();
window.renderFrame = function (t) { const D = DURATION; NB.paper(g);
s.draw(g, t, {parts: [[0, A, 0, D * 0.35], [A, B, D * 0.35, D * 0.7]]});
NB.label(g, 'വയനാട്', 380, 640, NB.cl((t - D * 0.62) / 0.25), {size: 40});
NB.label(g, 'ഇരിട്ടി', 360, 520, NB.cl((t - D * 0.7) / 0.25), {size: 40});
NB.label(g, 'ആലക്കോട്', 820, 470, NB.cl((t - D * 0.78) / 0.25), {size: 40});
NB.label(g, 'ചെമ്പേരി', 860, 580, NB.cl((t - D * 0.86) / 0.25), {size: 40});
};
