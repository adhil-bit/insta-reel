// HOOK · Object Hero x2: the Roman chest and the pepper heap are on the paper at frame 1; gold coins pour in an arc from one to the other.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 71 });
S.cam([[0, 540, 1040, 1.0], [1.3, 550, 1050, 1.04, 'out'], [D, 560, 1055, 1.07]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [250, 1040, 260, 260] }, NB.GOLD, 0.32, { t0: -1, dur: 0.6 }); far.wash({ e: [820, 1120, 250, 200] }, NB.GREEN, 0.22, { t0: -1, dur: 0.6 });
far.ink(-1.5, 0.2, b => { for (const x of [110, 250, 390]) { b.box(x - 22, 800, 44, 380, { col: '#efe6d2', L: 30 }); b.rect(x - 22, 800, 44, 380, { w: 5 }); b.line(x - 34, 800, x + 34, 800, { w: 8, prof: 'flat' }); b.line(x - 8, 820, x - 8, 1170, { w: 2, prof: 'flat', col: 'gray' }); b.line(x + 8, 820, x + 8, 1170, { w: 2, prof: 'flat', col: 'gray' }); } b.fill([[60, 800], [250, 700], [440, 800]], { col: '#efe6d2', L: 30 }); b.poly([[60, 800], [250, 700], [440, 800], [60, 800]], { w: 6 }); }, { pen: false });
far.ink(-1.2, 0.4, b => NBX.palm(b, 900, 1240, 0.78, { lean: 50 }), { pivot: [900, 1240], sway: 0.014, pen: false });
mid.ink(-0.5, 0.3, b => NBX.ground(b, -200, 1280, 1262, { tufts: 5 }), { pen: false });
let C; mid.ink(-2.2, 0.2, b => { C = NBX.chest(b, 250, 1260, 1.05); }, { pivot: [250, 1260], fn: t => ({ rot: 0.012 * Math.sin(t * 14) }) });
let P; mid.ink(-1.8, 0.5, b => { P = NBX.pepperHeap(b, 810, 1262, 1.05); });
mid.ink(1.6, D * 0.8, b => { for (let i = 0; i < 4; i++) NBX.coins(b, 690 + i * 78, 1262 - (i % 2) * 6, 0.62, { n: 2 + i, sym: '' }); }, { ghost: 0, pen: false });
mid.live((g, t) => { const [x0, y0] = C.mouth, x1 = 800, y1 = 1130;                       // the pour: 14 coins on one arc, looping
  for (let i = 0; i < 14; i++) { const u = ((t * 0.55 + i / 14) % 1), a = cl((t - 0.15 - i * 0.04) / 0.2); if (a <= 0) continue; const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - 220 * Math.sin(Math.PI * u); NBX.coin(g, x, y, 26, t * 6 + i * 1.7, { a: a * Math.min(1, u * 8, (1 - u) * 8), sym: '' }); }
  NBX.tag(g, 'റോം', 250, 1400, cl((t - 0.2) / 0.3), { size: 56 }); NBX.tag(g, 'കുരുമുളക്', 800, 1400, cl((t - 0.9) / 0.3), { size: 52 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'സ്വർണം മുഴുവൻ!', 600, 700, t, 2.4, { size: 60, rot: -0.07 });
  NBX.ticks(g, 0, 6, t);
}); };
