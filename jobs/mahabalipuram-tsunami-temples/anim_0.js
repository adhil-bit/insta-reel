// HOOK · the stone tower on the beach and the sea are on the paper at frame 1. The sea draws back, far back, and dark shapes show on the wet sand.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 121 });
S.cam([[0, 500, 1050, 1.0], [1.4, 560, 1080, 1.05, 'out'], [D, 600, 1090, 1.08]]);
const sky = S.layer(0.15), mid = S.layer(1);
sky.wash({ e: [760, 730, 100, 100] }, NB.GOLD, 0.55, { t0: -1, dur: 0.6 }); sky.live((g, t) => NBX.birds(g, t, { n: 5, y: 690, speed: 60 }));
mid.wash({ r: [-300, 1180, 1700, 300] }, '#d8c6a4', 0.5, { t0: -1, dur: 0.6, blur: 18 });
mid.ink(-0.5, 0.3, b => b.curve([[-200, 1182], [300, 1176], [700, 1184], [1280, 1178]], { w: 5 }), { pen: false });
mid.ink(-2.4, 0.3, b => NBX.stepTower(b, 240, 1200, 0.9));
const ST = [[560, 1300], [640, 1290], [720, 1306], [800, 1292], [880, 1304], [600, 1380], [690, 1372], [780, 1384], [870, 1374]];
mid.live((g, t) => { const u = NBX.eio(cl((t - 0.6) / 1.8)), edge = 430 + 600 * u;
  ST.forEach(([x, y], i) => { g.fillStyle = '#4a4640'; g.strokeStyle = '#2b2420'; g.lineWidth = 4; g.beginPath(); g.roundRect(x - 32, y - 20, 64 + (i % 3) * 8, 40, 6); g.fill(); g.stroke(); });
  NBX.seaEdge(g, edge, 1186, 1460, t); NB.glow(g, 720, 1340, 260, 'rgba(181,40,31,0.25)', cl((t - 2.2) / 0.5) * (0.6 + 0.4 * Math.sin(t * 5))); });
mid.ink(2.2, 2.8, b => NBX.qmark(b, 720, 1130, 0.42), { ghost: 0, pivot: [720, 1130], breathe: 0.06, hz: 0.8 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '26 · 12 · 2004', 560, 720, cl((t - 0.15) / 1.0), { size: 84, col: 'accent', font: 'Baloo, Inter' });
  NBX.tag(g, 'കടൽ പിന്നോട്ട്', 760, 880, cl((t - 1.2) / 0.3), { size: 46 }); NBX.arrow(g, [[560, 960], [720, 930], [900, 970]], cl((t - 1.0) / 0.7), { w: 9 });
  NBX.ticks(g, 0, 6, t);
}); };
