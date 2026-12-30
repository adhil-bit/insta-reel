// Wayanad forest, wide: layered hills and tall trees; a small faceless officer walks the path past three huts, and a red question goes to each door.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const GY = 1340, T1 = D * 0.245, T2 = D * 0.345, T3 = D * 0.436, SAGE = '#6f8f5a';
const S = NBX.scene({ seed: 302, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 480, 1060, 1.05], [D, 570, 1065, 1.08]]);
const sky = S.layer(0.15), far = S.layer(0.4), mid = S.layer(1), near = S.layer(1.6);
sky.wash({ e: [800, 760, 110, 110] }, NB.GOLD, 0.4, { t0: -1, dur: 0.6 }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 760, speed: 30, x0: 100 }));
far.ridge(1010, 150, 'rgba(95,122,138,0.3)', { seed: 21, freq: 300, t0: -1, dur: 0.5 }); far.ridge(1110, 110, 'rgba(70,100,80,0.34)', { seed: 5, freq: 210, t0: -1, dur: 0.5 });
far.ink(-1.6, 0.2, b => { for (const [x, s] of [[120, 0.9], [330, 1.1], [600, 0.95], [820, 1.15], [1010, 0.9]]) NBX.tree(b, x, 1250, s, { col: '#7f9c6c', trunk: '#4a4038', h: 240 }); }, { pen: false, pivot: [540, 1250], sway: 0.004, hz: 0.3 });
mid.wash({ e: [540, GY + 20, 640, 70] }, SAGE, 0.3, { t0: -1, dur: 0.5 });
mid.ink(-1.4, -0.1, b => { NBX.ground(b, -200, 1300, GY, { tufts: 9, stones: 3 });
  b.curve([[-100, GY + 58], [200, GY + 40], [520, GY + 62], [820, GY + 44], [1200, GY + 60]], { w: 3, col: 'gray', prof: 'flat', dash: [30, 16] }); }, { pen: false });
// three huts: thatch, mud wall, a dark door
const hut = (b, x, s) => { b.push(x, GY, s); b.box(-92, -110, 184, 110, { col: '#d9c7a0', L: 30 }); b.poly([[-92, 0], [-92, -110], [92, -110], [92, 0]], { w: 5.5 }); const rf = [[-132, -100], [-60, -196], [60, -196], [132, -100]]; b.fill(rf, { col: '#8a6a3a', L: 30 }); b.poly([...rf, rf[0]], { w: 6 });
  for (let i = 0; i < 7; i++) b.line(-96 + i * 32, -108, -50 + i * 17, -188, { w: 2.4, prof: 'flat', amp: .6 }); b.box(-22, -84, 44, 84, { L: 30 }); b.rect(40, -80, 30, 30, { w: 3.5 }); b.pop(); };
const HX = [470, 690, 900];
mid.ink(-1.5, 0.15, b => { hut(b, HX[0], 0.8); hut(b, HX[1], 0.72); hut(b, HX[2], 0.8); }, { pen: false });
mid.live((g, t) => {
  // the officer: small, faceless, hat and coat
  const u = NBX.eio(cl(t / (T3 + 0.2))), x = NBX.mix(70, 285, u), stp = u < 1 ? Math.abs(Math.sin(t * 6.4)) : 0;
  NBX.now(g, b => NBX.person(b, x, GY + 4 - stp * 3, 215, { pose: u < 1 ? 'walk' : 'point', kind: 'coat', hat: true, stride: stp }), 7);
  NBX.tag(g, 'ടി. എച്ച്. ബേബർ', 450, 1000, cl((t - 0.25) / 0.3), { to: [x, GY - 232], size: 46, lineCol: 'accent' });
  // a question for every door
  HX.forEach((hx, i) => { const t0 = T3 + 0.15 + i * 0.75, p = cl((t - t0) / 0.5); if (p <= 0) return; NBX.arrow(g, [[x + 70, GY - 180], [(x + hx) / 2, GY - 330 - i * 30], [hx - 10, GY - 190]], p, { w: 5, head: 20 });
    const q = cl((t - t0 - 0.4) / 0.3); if (q > 0) { g.save(); g.translate(hx, GY - 215 - 6 * Math.sin(t * 3 + i)); g.scale(NBX.back(q), NBX.back(q)); g.fillStyle = '#b5281f'; g.font = '800 84px Baloo, Inter'; g.textAlign = 'center'; g.fillText('?', 0, 0); g.restore(); } });
});
near.ink(-1.8, 0.1, b => NBX.tree(b, 1090, 1500, 2.0, { col: '#587a4a', trunk: '#2a2420', h: 300 }), { pen: false, pivot: [1090, 1500], sway: 0.006, hz: 0.35 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'വയനാട്', 640, 700, cl((t - T1 + 0.1) / 0.3), { size: 60 });
  NBX.ticks(g, 1, 6, t);
}); };
