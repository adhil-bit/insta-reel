// TWIST · Evidence Desk: only five signs per text; the two-language stone was never found (dashed ghost, red cross); so the lock has no key.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 34, wipeIn: true, wipeDur: 0.13 });
const TX = D * 0.56; S.cam([[0, 540, 900, 1.1], [D * 0.3, 540, 930, 1.06], [D * 0.42, 540, 1040, 1.0], [D, 560, 1060, 1.06]]); S.shake(TX, 14, 0.4);
const mid = S.layer(1);
mid.wash({ r: [200, 690, 680, 150] }, NB.BROWN, 0.3, { t0: 0, dur: 0.8 });
mid.ink(-0.4, 0.5, b => { b.box(180, 672, 720, 176, { col: '#e2d5ba', L: 60 }); b.rect(180, 672, 720, 176, { w: 8 }); });
[0, 7, 1, 2, 3].forEach((id, i) => mid.ink(0.3 + i * 0.2, 0.5 + i * 0.2, b => NBX.sign(b, id, 300 + i * 120, 760, 1.7, { w: 6 }), { ghost: 0 }));
mid.ink(D * 0.34, D * 0.5, b => NBX.slab(b, 320, 1190, 0.92, { dash: true }), { pivot: [320, 1190], bob: 4, hz: 0.4 });
mid.ink(D * 0.42, D * 0.56, b => NBX.padlock(b, 770, 1220, 1.15), { pivot: [770, 1120], sway: 0.02, hz: 0.5, pen: false });
mid.ink(D * 0.66, D * 0.76, b => NBX.key(b, 770, 1010, 0.82, { dash: [9, 11], col: 'accent', w: 7 }), { pivot: [770, 1010], pen: false, ghost: 0, fn: t => ({ a: 0.55 + 0.45 * Math.sin(t * 5), rot: 0.06 * Math.sin(t * 1.4) }) });
mid.live((g, t) => {
  for (let i = 0; i < 5; i++) { const p = cl((t - 1.5 - i * 0.16) / 0.15); if (p > 0) NBX.write(g, String(i + 1), 300 + i * 120, 905, p, { size: 46, col: 'accent', font: 'Baloo, Inter', weight: 800 }); }
  NBX.tag(g, 'രണ്ട് ഭാഷ?', 320, 1000, cl((t - D * 0.4) / 0.3), { size: 44 });
  NBX.cross(g, 320, 1200, 110, cl((t - TX) / 0.25), { w: 16 }); NBX.burst(g, 320, 1200, 220, cl((t - TX) / 0.45), { n: 14 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'താക്കോൽ ഇല്ല', 600, 1410, t, D * 0.8, { size: 76 });
  NBX.ticks(g, 3, 6, t);
}); };
