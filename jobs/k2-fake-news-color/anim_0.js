// HOOK · a bright phone with the family-group alarm message is on the paper at frame 1. Tap: red paper-plane messages fly out to a ring of phones, and the count rolls to 50.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 201 });
const GO = 1.0; S.cam([[0, 540, 1030, 1.05], [GO, 540, 1030, 1.05], [GO + 0.5, 540, 1040, 0.98, 'out'], [D, 540, 1040, 1.02]]); S.shake(GO, 9, 0.3);
const back = S.layer(0.6), mid = S.layer(1), m = { pivot: [540, 1040], t1: 0, fn: t => ({ rot: t > GO ? 0.04 * Math.sin((t - GO) * 50) * Math.exp(-(t - GO) * 7) : 0.01 * Math.sin(t * 3) }) };
NBX.backdrop(back, '#f6d9a0', '#f2b8a0', 1040, { top: 620, bottom: 1470 });
mid.ink(-2.5, 0.1, b => NBX.phone(b, 540, 1040, 0.86, { body: '#2a9d8f' }), m);
mid.live((g, t) => { NBX.bubbles(g, [{ x: 420, y: 820, w: 240, h: 60, t0: -1, text: 'ഫാമിലി ഗ്രൂപ്പ്', size: 26, col: '#dcebd0' }, { x: 418, y: 910, w: 244, h: 110, t0: 0.15, text: 'നാളെ മുതൽ നിരോധനം!', size: 24, col: '#f7c9bd' }, { x: 430, y: 1050, w: 220, h: 64, t0: 0.6, text: 'ഫോർവേഡ് ➤', size: 28, col: '#c2412d', ink: '#fff' }], t); }, m);
const RING = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i + 0.5) / 10 * Math.PI * 2; return [540 + Math.cos(a) * 350, 1090 + Math.sin(a) * 270]; });
mid.live((g, t) => { RING.forEach(([x, y], i) => { const ti = GO + 0.15 + i * 0.12, u = cl((t - ti) / 0.45), a = cl((t - ti - 0.3) / 0.2);
    if (u > 0 && u < 1) NBX.envelope(g, NBX.mix(540, x, u), NBX.mix(1040, y, u) - 60 * Math.sin(Math.PI * u), 1, { rot: Math.atan2(y - 1040, x - 540) });
    if (a > 0) { NBX.miniPhone(g, x, y, 0.8 * (0.6 + 0.4 * NBX.back(a)), { col: ['#3d6b8c', '#d9a23a', '#7a5aa8', '#5a8f5a'][i % 4], msg: '#c2412d', rot: Math.sin(t * 9 + i) * 0.08 }); NBX.pulse(g, x, y, 70, t + i * 0.2, { a: 0.5, n: 1, speed: 1.2 }); } }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '50 ഗ്രൂപ്പ്', 540, 690, cl((t - GO - 0.3) / 1.3), { size: 96, col: 'accent', font: 'Baloo, Noto' });
  NBX.stamp(g, '10 മിനിറ്റ്', 540, 1425, t, GO + 1.7, { size: 70, rot: -0.05 });
  NBX.ticks(g, 0, 6, t);
}); };
