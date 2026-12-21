// Cut-away: under a Kerala yard, a buried pot of Roman coins. The digger's spade swings; coins come up out of the soil one by one.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 75 });
const T0 = D * 0.35; S.cam([[0, 540, 980, 1.0], [T0, 560, 1100, 1.1], [D, 560, 1120, 1.15]]);
const far = S.layer(0.5), mid = S.layer(1);
far.ridge(960, 70, 'rgba(70,100,80,0.26)', { seed: 6 });
far.ink(0.2, 1.2, b => { NBX.house(b, 830, 1010, 0.5); NBX.palm(b, 1010, 1010, 0.5, { lean: 40, flip: true }); }, { pen: false });
mid.wash({ r: [-300, 1040, 1700, 600] }, NB.BROWN, 0.38, { t0: 0.1, dur: 1, blur: 20 });
mid.ink(-0.4, 1.0, b => { b.curve([[-200, 1034], [200, 1030], [330, 1034]], { w: 7 }); b.curve([[330, 1034], [350, 1190], [410, 1268], [590, 1268], [650, 1190], [660, 1034]], { w: 7 }); b.curve([[660, 1034], [900, 1030], [1280, 1036]], { w: 7 });
  b.hatch(-150, 1090, 440, 330, 16, { dx: 14, dy: 5, col: 'gray' }); b.hatch(700, 1090, 460, 330, 16, { dx: 14, dy: 5, col: 'gray' }); for (let i = 0; i < 8; i++) b.arc(-80 + b.R() * 1200, 1260 + b.R() * 170, 10 + b.R() * 10, 0, 6.28, { w: 2.6, col: 'gray', prof: 'flat' }, 7); });
mid.ink(0.5, 1.5, b => { const pot = [[400, 1290], [380, 1340], [400, 1400], [460, 1432], [540, 1432], [600, 1400], [620, 1340], [600, 1290]]; b.fill(pot, { col: '#b5703a', smooth: true }); b.loop(pot, { w: 6 }); b.fill([[410, 1296], [450, 1262], [500, 1252], [550, 1262], [592, 1296]], { col: '#d9a23a', smooth: true }); for (let i = 0; i < 7; i++) b.arc(424 + i * 26, 1282 - (i % 3) * 9, 14, 0, 6.28, { w: 2.6, prof: 'flat' }, 6); b.poly([[380, 1340], [350, 1320], [344, 1352]], { w: 4 }); });
mid.live((g, t) => {
  const sw = Math.sin(t * 4.2) * 0.5 + 0.5, a = cl((t - 0.8) / 0.4); g.globalAlpha = a;       // the digger and the spade
  NBX.now(g, b => { const P = NBX.person(b, 250, 1030, 250, { pose: 'hold', stride: 0.4 }); b.push(P.hand[0], P.hand[1], 1, 0.5 + sw * 0.35); b.line(-40, -90, 40, 90, { w: 7, prof: 'flat', col: '#5b4630' }); b.fill([[24, 84], [62, 78], [78, 132], [44, 150]], {}); b.pop(); }, 3); g.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const u = cl((t - T0 - i * 0.38) / 1.0); if (u <= 0) continue; const e = NBX.eout(u), x = 500 + (i - 2.5) * 62 * e, y = 1260 - 330 * e + 90 * e * e + Math.sin(t * 2 + i) * 6; NBX.coin(g, x, y, 34, u < 1 ? t * 8 + i : Math.sin(t * 1.4 + i) * 0.9, { sym: '' }); if (u < 1) NBX.burst(g, x, y, 60, u, { n: 8, col: '#d9a23a', w: 5 }); }
  NBX.tag(g, 'റോമൻ നാണയങ്ങൾ', 420, 800, cl((t - T0 - 1.2) / 0.3), { size: 50, lineCol: 'accent' });
  NBX.tag(g, 'കേരളം', 880, 800, cl((t - 0.6) / 0.3) * (1 - cl((t - T0) / 0.4)), { size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };
