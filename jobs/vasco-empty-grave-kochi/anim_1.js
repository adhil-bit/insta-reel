// Postcard Pan at sea: the ship rides in toward a palm coast; the year rolls from the first landing to the third voyage.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 42 });
S.cam([[0, 480, 1040, 1.04], [D, 600, 1030, 1.1]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [230, 740, 110, 110] }, NB.GOLD, 0.6, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 700, speed: 34 }));
far.ridge(1150, 70, 'rgba(70,100,80,0.32)', { seed: 12, freq: 240 });
far.ink(0.5, 1.4, b => { NBX.palm(b, 930, 1160, 0.42, { lean: 30 }); NBX.palm(b, 1010, 1165, 0.5, { lean: 50, flip: true }); NBX.palm(b, 860, 1165, 0.34, { lean: 40 }); }, { pivot: [940, 1165], sway: 0.012, pen: false });
far.live((g, t) => NBX.tag(g, 'കോഴിക്കോട്', 900, 900, cl((t - 1.2) / 0.3) * (1 - cl((t - D * 0.45) / 0.3)), { to: [940, 1010], size: 42 }));
mid.wash({ r: [-300, 1250, 1700, 230] }, NB.BLUE, 0.36, { t0: 0.2, dur: 1.2, blur: 22 });
const sm = { pivot: [470, 1290], bob: 7, sway: 0.016, hz: 0.4, fn: t => ({ dx: -150 + 150 * NBX.eout(cl(t / (D * 0.8))) }), t1: 0 };
mid.ink(-0.6, 1.1, b => NBX.ship(b, 470, 1290, 1.05), sm);
mid.live((g, t) => { NBX.water(g, -200, 1300, 1270, 1440, t, { n: 28, a: cl(t / 1.0) }); NBX.ripples(g, 470 - 150 + 150 * NBX.eout(cl(t / (D * 0.8))), 1310, 420, t, { a: 0.8 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const sw = cl((t - D * 0.45) / 0.3);                                                    // 1498 gives way to 1524
  g.globalAlpha = 1 - sw * 0.65; NBX.roll(g, '1498', 330, 700, cl((t - 0.3) / 0.9), { size: 92 }); g.globalAlpha = 1;
  NBX.arrow(g, [[450, 670], [540, 640], [630, 670]], cl((t - D * 0.42) / 0.3), { w: 8 });
  NBX.roll(g, '1524', 770, 700, cl((t - D * 0.48) / 0.9), { size: 104, col: 'accent' });
  NBX.tag(g, 'മൂന്നാം വരവ്', 770, 790, cl((t - D * 0.62) / 0.3), { size: 46 });
  NBX.ticks(g, 1, 6, t);
}); };
