// Closing question on a buzzing phone, with a few honest answers arriving first.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 246 });
S.cam([[0, 540, 1050, 1.1], [D, 540, 1050, 1.0]]);
const back = S.layer(0.6), mid = S.layer(1);
NBX.backdrop(back, '#bfe0c8', '#f6d9a0', 1100, { top: 640, bottom: 1470, t0: 0 });
const T = [0.5, D * 0.26, D * 0.42, D * 0.6], m = { pivot: [540, 1090], sway: 0.008, bob: 4, hz: 0.4, t1: 0.9, fn: t => ({ rot: T.reduce((r, t0) => r + (t > t0 ? 0.035 * Math.sin((t - t0) * 55) * Math.exp(-(t - t0) * 9) : 0), 0) }) };
mid.ink(-0.4, 0.8, b => NBX.phone(b, 540, 1090, 1.0, { body: '#e0863a' }), m);
mid.live((g, t) => { NBX.bubbles(g, [{ x: 402, y: 850, w: 240, h: 72, t0: T[0], text: 'രാത്രി സ്ക്രോളിങ്', size: 28 }, { x: 428, y: 952, w: 250, h: 72, t0: T[1], side: 'r', text: 'നഖം കടിക്കൽ', size: 28 }, { x: 402, y: 1054, w: 240, h: 72, t0: T[2], text: 'വൈകി എഴുന്നേൽപ്പ്', size: 26 }, { x: 428, y: 1160, w: 250, h: 84, t0: T[3], side: 'r', typing: D * 0.14, text: 'നിങ്ങളുടെ ശീലം?', size: 32, col: '#f3c4ba' }], t); }, m);
mid.live((g, t) => { NBX.face(g, 240, 1000, 66, 0.2, t); NBX.face(g, 850, 1190, 58, 0.5, t + 1); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.write(g, 'കമന്റിൽ പറയൂ', 540, 680, cl((t - D * 0.7) / 0.5), { size: 66, font: 'Baloo, Noto', weight: 800, col: 'accent' }); NBX.ticks(g, 5, 6, t); }); };
