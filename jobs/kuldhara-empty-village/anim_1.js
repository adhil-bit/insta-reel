// Postcard Pan, daytime: a rich desert village. A well with water, a loaded cart rolling in, people in the street.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 112 });
S.cam([[0, 480, 1050, 1.02], [D, 600, 1050, 1.07]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [820, 730, 105, 105] }, NB.GOLD, 0.65, { t0: 0, dur: 0.8 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 700, speed: 32 }));
far.ridge(1060, 90, 'rgba(190,150,90,0.4)', { seed: 7, freq: 260 });
mid.wash({ e: [540, 1290, 640, 100] }, NB.BROWN, 0.32, { t0: 0.2, dur: 1 });
mid.ink(-0.4, 1.5, b => NBX.mudCity(b, 460, 1240, 0.9, { wall: '#e3c58f' }));
mid.ink(1.2, 1.9, b => { b.fill([[820, 1380], [814, 1310], [960, 1310], [954, 1380]], { col: '#d8c6a4' }); b.poly([[820, 1380], [814, 1310], [960, 1310], [954, 1380], [820, 1380]], { w: 6 }); b.line(830, 1310, 830, 1200, { w: 7, prof: 'flat' }); b.line(944, 1310, 944, 1200, { w: 7, prof: 'flat' }); b.line(816, 1200, 958, 1200, { w: 8, prof: 'flat' }); b.line(887, 1200, 887, 1270, { w: 3, prof: 'flat' }); b.rect(872, 1270, 30, 30, { w: 4 }); });
const cx = t => -260 + 520 * NBX.eout(cl((t - 0.8) / (D * 0.7)));
mid.ink(-2, -1, b => { b.box(-90, 1320, 180, 16, {}); for (let i = 0; i < 3; i++) NBX.sack(b, -50 + i * 50, 1320, 0.42); b.circle(-40, 1362, 34, { w: 8 }); b.disc(-40, 1362, 7, {}); b.line(90, 1328, 190, 1320, { w: 6 }); b.fill([[190, 1290], [260, 1280], [300, 1300], [296, 1340], [270, 1344], [264, 1396], [250, 1396], [246, 1346], [214, 1346], [210, 1396], [196, 1396], [192, 1340]], {}); b.curve([[296, 1296], [322, 1284], [330, 1300]], { w: 9, prof: 'tip' }); b.curve([[306, 1280], [316, 1262], [300, 1258]], { w: 5, prof: 'tip' }); }, { pivot: [0, 1396], ghost: 0, pen: false, boil: false, fn: t => ({ dx: cx(t), dy: -Math.abs(Math.sin(t * 7)) * 2 * (1 - cl((t - 0.8) / (D * 0.7))) }) });
mid.live((g, t) => { NBX.pool(g, 887, 1326, 60, 12, 'rgb(61,107,140)', 0.9 * cl((t - 1.9) / 0.5), t, { glints: 2 });
  for (let i = 0; i < 2; i++) { const u = ((t * 0.07 + i * 0.5) % 1), x = 120 + 600 * (i ? 1 - u : u), stp = Math.abs(Math.sin(t * 6 + i)); NBX.now(g, b => NBX.person(b, x, 1240 - stp * 2, 96, { pose: 'walk', kind: i ? 'woman' : undefined, flip: !!i, stride: stp }), 3 + i); }
  NBX.tag(g, 'കുൽധര', 480, 890, cl((t - D * 0.3) / 0.3), { to: [480, 1030], size: 54 }); NBX.tag(g, 'സമ്പന്ന ഗ്രാമം', 760, 1130, cl((t - D * 0.6) / 0.3), { size: 42 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.kicker(g, 'ജൈസൽമേർ · രാജസ്ഥാൻ', 540, 660, cl((t - 0.4) / 0.4), { size: 34 }); NBX.ticks(g, 1, 6, t); }); };
