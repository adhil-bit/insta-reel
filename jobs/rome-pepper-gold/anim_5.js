// Closing question in a Kerala yard: the house, and a pepper vine climbing the tree beside it. Pull-back camera, chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 76 });
S.cam([[0, 600, 1120, 1.14], [D, 540, 1080, 1.0]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ e: [200, 900, 95, 95] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 }); far.ridge(1180, 80, 'rgba(70,100,80,0.28)', { seed: 9 });
mid.wash({ e: [540, 1380, 560, 70] }, NB.GREEN, 0.22, { t0: 0.3, dur: 1 });
mid.ink(-0.3, 1.2, b => { NBX.house(b, 330, 1390, 0.82); NBX.ground(b, -200, 1280, 1394, { tufts: 8 }); });
mid.ink(-0.6, 1.0, b => NBX.pepperVine(b, 800, 1392, 1.15, { h: 460 }), { pivot: [800, 1392], sway: 0.008, hz: 0.4 });
mid.live((g, t) => { NBX.ring(g, 800, 1130, 110, 230, cl((t - D * 0.3) / 0.5), { w: 8 });
  NBX.bubbles(g, [{ x: 420, y: 930, w: 240, h: 88, t0: D * 0.5, side: 'r', text: 'ഉണ്ട്!', size: 44 }, { x: 130, y: 1000, w: 200, h: 80, t0: D * 0.66, typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'വീട്ടിൽ ഉണ്ടോ?', 470, 740, cl((t - D * 0.1) / 0.7), { size: 96, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 470 - w / 2, 772, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
