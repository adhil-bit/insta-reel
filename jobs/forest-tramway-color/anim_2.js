// Eighty kilometres: the line zig-zags up green hills and over a blue river on a bridge; a tiny train climbs it while the distance counts up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 263, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 520, 1080, 1.04], [D, 600, 1030, 1.0]]);
const sky = S.layer(0.2), mid = S.layer(1);
NBX.backdrop(sky, '#cfe6f2', '#a8c890', 1380, { top: 620, bottom: 1480, t0: 0 });
const PATH = [[150, 1360], [330, 1350], [470, 1300], [560, 1300], [640, 1230], [520, 1150], [640, 1070], [800, 1040], [700, 950], [840, 880], [930, 860]];
mid.ink(-0.5, 0.9, b => { b.fill([[380, 1420], [520, 1120], [640, 1000], [760, 860], [880, 800], [1100, 900], [1100, 1420]], { col: '#6a9a5a', smooth: true }); b.curve([[380, 1420], [520, 1120], [640, 1000], [760, 860], [880, 800], [1100, 900]], { w: 6 }); b.fill([[430, 1420], [450, 1330], [560, 1330], [600, 1420]], { col: '#5fa3c4' }); for (const [x, y, s] of [[700, 1260, 0.4], [860, 1180, 0.45], [600, 1040, 0.32], [900, 1000, 0.36], [780, 820, 0.3]]) NBX.tree(b, x, y, s, { col: '#2f6a3a' }); });
mid.ink(0.8, D * 0.7, b => { b.poly(PATH, { w: 9 }); b.poly(PATH, { w: 3, col: 'paper', dash: [4, 14], prof: 'flat' }); for (const x of [470, 515, 560]) b.line(x, 1300, x, 1380, { w: 5 }); }, { ghost: 0.08 });
mid.live((g, t) => { NBX.water(g, 440, 590, 1345, 1410, t, { n: 6, col: 'rgba(255,255,255,0.8)' });
  const u = cl((t - 1.0) / (D * 0.78)) * (PATH.length - 1), i = Math.min(PATH.length - 2, Math.floor(u)), q = u - i, x = NBX.mix(PATH[i][0], PATH[i + 1][0], q), y = NBX.mix(PATH[i][1], PATH[i + 1][1], q), an = Math.atan2(PATH[i + 1][1] - PATH[i][1], PATH[i + 1][0] - PATH[i][0]);
  g.save(); g.translate(x, y - 4); g.rotate(Math.abs(an) > 1.57 ? an + Math.PI : an); g.fillStyle = '#c2412d'; g.strokeStyle = '#2b2420'; g.lineWidth = 4; g.fillRect(-34, -30, 40, 30); g.strokeRect(-34, -30, 40, 30); g.fillStyle = '#2f6a5a'; g.fillRect(6, -22, 30, 22); g.strokeRect(6, -22, 30, 22); g.fillRect(22, -38, 8, 16); g.restore(); NBX.steam(g, x + 10, y - 44, 0.5, t, { n: 2, h: 120 });
  NBX.tag(g, 'ചാലക്കുടി', 230, 1290, cl((t - 0.5) / 0.3), { size: 40 }); NBX.tag(g, 'പറമ്പിക്കുളം', 740, 750, cl((t - D * 0.7) / 0.3), { to: [920, 850], size: 42, lineCol: 'accent' }); NBX.tag(g, 'പുഴ', 330, 1420, cl((t - 1.4) / 0.3), { size: 36, free: true }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '80 കി.മീ', 300, 800, cl((t - 1.0) / (D * 0.7)), { size: 100, col: 'accent', font: 'Baloo, Noto' }); NBX.ticks(g, 2, 6, t); }); };
