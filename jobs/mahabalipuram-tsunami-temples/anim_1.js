// Postcard Pan: the tower on the shore, palms behind, waves running up the sand and back; its age rolls in.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 122 });
S.cam([[0, 480, 1050, 1.02], [D, 590, 1050, 1.07]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [800, 740, 105, 105] }, NB.GOLD, 0.6, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 700, speed: 34 }));
far.ridge(1130, 60, 'rgba(70,100,80,0.3)', { seed: 5, freq: 260 });
far.ink(0.5, 1.4, b => { NBX.palm(b, 120, 1150, 0.5, { lean: 40 }); NBX.palm(b, 210, 1152, 0.42, { lean: 50, flip: true }); }, { pivot: [160, 1150], sway: 0.014, pen: false });
mid.wash({ r: [-300, 1230, 1700, 260] }, '#d8c6a4', 0.5, { t0: 0.2, dur: 1, blur: 18 });
mid.ink(-0.5, 1.6, b => { NBX.stepTower(b, 440, 1260, 1.05); NBX.stepTower(b, 610, 1264, 0.6, { tiers: 4 }); b.curve([[-200, 1262], [300, 1258], [800, 1266], [1280, 1260]], { w: 5 }); for (let i = 0; i < 5; i++) b.arc(120 + b.R() * 700, 1300 + b.R() * 60, 14 + b.R() * 14, Math.PI, 6.283, { w: 3, prof: 'flat' }, 8); });
mid.live((g, t) => { NBX.seaEdge(g, 760 + Math.sin(t * 1.1) * 60, 1270, 1460, t, { slant: -0.5 });
  NBX.tag(g, 'മഹാബലിപുരം', 300, 800, cl((t - D * 0.25) / 0.3), { size: 52 }); NBX.tag(g, 'പല്ലവർ പണിതത്', 800, 1010, cl((t - D * 0.5) / 0.3), { to: [560, 1100], size: 42 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '1300 വർഷം', 680, 720, cl((t - D * 0.6) / 1.0), { size: 80, col: 'accent', font: 'Baloo, Noto' }); NBX.ticks(g, 1, 6, t); }); };
