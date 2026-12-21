// One morning: the same street, empty. Doors hang open, a pot lies on its side, dust blows through, the footprints all lead out.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 113, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 560, 1050, 1.07], [D, 500, 1060, 1.02]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [240, 800, 100, 100] }, '#f0d9a0', 0.7, { t0: 0, dur: 0.8 });
far.ridge(1060, 90, 'rgba(190,150,90,0.4)', { seed: 7, freq: 260 });
mid.wash({ e: [540, 1290, 640, 100] }, NB.BROWN, 0.3, { t0: 0.2, dur: 1 });
mid.ink(-0.8, 1.0, b => NBX.mudCity(b, 460, 1240, 0.9, { wall: '#e3c58f' }));
mid.ink(1.0, 1.7, b => { const p = [[330, 1330], [370, 1300], [430, 1296], [470, 1320], [460, 1352], [400, 1368], [344, 1356]]; b.fill(p, { col: '#b5703a', smooth: true }); b.loop(p, { w: 5 }); b.arc(332, 1330, 12, 0, 6.283, { w: 4 }, 22); b.fill([[310, 1340], [260, 1352], [250, 1372], [300, 1366]], { col: 'rgba(61,107,140,0.4)' }); }, { pivot: [400, 1368], fn: t => ({ rot: 0.03 * Math.sin(t * 1.6) }), pen: false });
mid.live((g, t) => { g.strokeStyle = 'rgba(150,120,80,0.55)'; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const ph = ((t * 0.35 + i * 0.13) % 1), y = 1120 + (i * 37) % 260, x = -100 + ph * 1300; g.globalAlpha = Math.sin(Math.PI * ph) * 0.8; g.lineWidth = 3 + (i % 3); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 60, y - 14, x + 130, y + 2); g.stroke(); } g.globalAlpha = 1;
  const tu = (t * 0.16) % 1, tx = -60 + tu * 1250, ty = 1385 - Math.abs(Math.sin(tu * 14)) * 26; g.save(); g.translate(tx, ty); g.rotate(t * 3); g.strokeStyle = '#5b4630'; g.lineWidth = 3; for (let k = 0; k < 7; k++) { g.beginPath(); g.ellipse(0, 0, 26, 10 + k * 2, k * 0.45, 0, 6.283); g.stroke(); } g.restore();
  NBX.footprints(g, [[300, 1290], [520, 1300], [760, 1330], [1000, 1380]], cl((t - D * 0.3) / (D * 0.4)), { n: 10, s: 0.8, a: 0.6 });
  NBX.birds(g, t, { n: 2, y: 720, speed: 26 }); NBX.tag(g, 'ഒരു രാവിലെ', 300, 940, cl((t - 0.5) / 0.3), { size: 46 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '1825', 760, 760, cl((t - 0.4) / 1.0), { size: 110, col: 'accent' });
  NBX.stamp(g, 'ആരുമില്ല', 700, 930, t, D * 0.72, { size: 84, rot: -0.07 });
  NBX.ticks(g, 2, 6, t);
}); };
