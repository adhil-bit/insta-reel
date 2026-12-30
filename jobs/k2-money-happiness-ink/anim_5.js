// Closing choice on one shelf: a bundle of notes or the quiet lantern. A red ring tries one, then the other; replies start typing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 436 });
const B1 = D * 0.241, B2 = D * 0.783;
S.cam([[0, 540, 1050, 1.12], [D, 540, 1010, 0.97]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [770, 1010, 230, 250] }, NB.GOLD, 0.34, { t0: -0.5, dur: 0.8 }); far.wash({ e: [300, 1050, 220, 200] }, '#8fa07a', 0.22, { t0: -0.5, dur: 0.8 });
const SH = 1180;
mid.ink(-1.2, 0.1, b => { b.fill([[110, SH], [970, SH], [970, SH + 30], [110, SH + 30]], { col: '#b5703a', L: 60 }); b.rect(110, SH, 860, 30, { w: 7 }); b.hatch(130, SH + 6, 800, 16, 12, { dx: 40, dy: 1, col: '#8a552c' });
  for (const x of [220, 860]) { b.poly([[x, SH + 30], [x, SH + 130], [x + (x < 500 ? 90 : -90), SH + 30]], { w: 7 }); b.curve([[x, SH + 100], [x + (x < 500 ? 30 : -30), SH + 70], [x + (x < 500 ? 60 : -60), SH + 30]], { w: 3.5 }); } });
mid.ink(-0.9, 0.2, b => { NBX.notes(b, 300, SH - 62, 0.95, { rot: -0.04 }); NBX.notes(b, 318, SH - 110, 0.95, { rot: 0.05 }); });
let LA; mid.ink(-0.7, 0.4, b => { LA = NBX.lantern(b, 770, SH, 1.3); });
mid.live((g, t) => { NBX.flame(g, LA.flame[0], LA.flame[1], 1.35, t * 0.8, { glow: 240 });
  const turn = Math.floor((t - B1) / 0.75), u = cl(((t - B1) - turn * 0.75) / 0.45), fade = 1 - cl(((t - B1) - turn * 0.75 - 0.6) / 0.15);
  if (t > B1) { g.save(); g.globalAlpha = t > B2 + 0.4 ? 1 : fade; const left = turn % 2 === 0; if (t > B2 + 0.4) { NBX.ring(g, 300, SH - 90, 185, 125, 1, { w: 7, col: 'gray' }); NBX.ring(g, 770, SH - 130, 150, 175, 1, { w: 7, col: 'gray' }); } else NBX.ring(g, left ? 300 : 770, left ? SH - 90 : SH - 130, left ? 185 : 150, left ? 125 : 175, u, { w: 9 }); g.restore(); }
  NBX.tag(g, 'പണമോ,', 300, SH + 110, cl((t - 0.1) / 0.3), { size: 54 }); NBX.tag(g, 'സമാധാനമോ?', 760, SH + 110, cl((t - 0.5) / 0.3), { size: 54 });
  NBX.bubbles(g, [{ x: 440, y: 690, w: 200, h: 80, t0: B2, typing: true }, { x: 620, y: 770, w: 150, h: 74, t0: B2 + 0.35, side: 'r', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };
