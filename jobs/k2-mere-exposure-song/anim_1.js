// The same tune everywhere: a bus, a shop radio, a phone. Each one starts playing in turn while Arun stands in the middle with his hands up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 132 });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1050, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1), T = [0.4, D * 0.3, D * 0.55];
far.ridge(1120, 80, 'rgba(70,100,80,0.26)', { seed: 5 });
mid.ink(-0.3, 0.4, b => NBX.ground(b, -200, 1280, 1392, { tufts: 6 }), { pen: false });
mid.ink(-0.5, 1.0, b => { b.fill([[110, 1340], [110, 1120], [140, 1090], [470, 1090], [500, 1130], [500, 1340]], { col: '#c2412d' }); b.poly([[110, 1340], [110, 1120], [140, 1090], [470, 1090], [500, 1130], [500, 1340], [110, 1340]], { w: 7 }); for (let i = 0; i < 4; i++) { b.box(134 + i * 86, 1126, 66, 74, { col: '#fbf7ee' }); b.rect(134 + i * 86, 1126, 66, 74, { w: 4 }); } for (const wx of [190, 420]) { b.disc(wx, 1350, 40, {}); b.disc(wx, 1350, 15, { col: 'paper' }); } b.line(110, 1240, 500, 1240, { w: 3, col: 'paper', prof: 'flat' }); }, { pivot: [300, 1390], fn: t => ({ dy: -Math.abs(Math.sin(t * 9)) * 2.5 }) });
mid.ink(D * 0.22, D * 0.4, b => NBX.teaShop(b, 780, 1392, 0.62), { ghost: 0.1 });
mid.ink(D * 0.48, D * 0.6, b => NBX.phone(b, 560, 800, 0.3, { rot: 0.08 }), { pivot: [560, 800], fn: t => ({ rot: 0.05 * Math.sin(t * 30) * (Math.sin(t * 3) > 0 ? 1 : 0) }), ghost: 0.1, pen: false });
mid.ink(0.8, 1.6, b => NBX.person(b, 600, 1392, 250, { pose: 'up', kind: 'pants' }), { pivot: [600, 1392], fn: t => ({ dx: Math.sin(t * 22) * 2 }) });
mid.live((g, t) => { NBX.musicNotes(g, 300, 1080, t, { n: 4, reach: 60, rise: 260, s: 0.7, a: cl((t - T[0]) / 0.3) }); NBX.soundWaves(g, 300, 1090, t, { r: 110, ang: -1.57, a: cl((t - T[0]) / 0.3) });
  NBX.musicNotes(g, 800, 1170, t + 0.3, { n: 4, reach: -80, rise: 260, s: 0.7, a: cl((t - T[1]) / 0.3) }); NBX.soundWaves(g, 800, 1180, t, { r: 110, ang: -1.57, a: cl((t - T[1]) / 0.3) });
  NBX.musicNotes(g, 600, 760, t + 0.6, { n: 3, reach: 120, rise: 120, s: 0.6, a: cl((t - T[2]) / 0.3) }); NBX.soundWaves(g, 620, 790, t, { r: 90, ang: 0, a: cl((t - T[2]) / 0.3) });
  NBX.tag(g, 'ബസ്', 200, 1040, cl((t - T[0] - 0.2) / 0.3), { size: 40 }); NBX.tag(g, 'കട', 900, 1130, cl((t - T[1] - 0.2) / 0.3), { size: 40 }); NBX.tag(g, 'റീൽസ്', 400, 800, cl((t - T[2] - 0.2) / 0.3), { size: 40 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'അത് തന്നെ!', 790, 900, t, D * 0.74, { size: 70, rot: 0.06 }); NBX.ticks(g, 1, 6, t); }); };
