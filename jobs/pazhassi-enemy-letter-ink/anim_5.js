// Closing: on a Wayanad rise at first light, a turban rests on a stone, the sword stands beside it and the enemy's sealed letter leans at its foot. One word? Pull-back, chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const GY = 1365, T1 = D * 0.404, T2 = D * 0.798;
const S = NBX.scene({ seed: 306 });
S.cam([[0, 650, 1150, 1.16], [D, 540, 1060, 1.0]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [730, 1060, 250, 250] }, NB.GOLD, 0.4, { t0: -1, dur: 0.6, blur: 30, m: { breathe: 0.03, hz: 0.5 } }); sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 800, speed: 30, x0: 500 }));
far.ridge(1150, 130, 'rgba(95,122,138,0.3)', { seed: 14, freq: 280, t0: -1, dur: 0.5 }); far.ridge(1240, 90, 'rgba(70,100,80,0.34)', { seed: 6, freq: 190, t0: -1, dur: 0.5 });
mid.wash({ e: [620, GY + 16, 600, 60] }, '#6f8f5a', 0.3, { t0: -1, dur: 0.5 });
mid.ink(-1.5, -0.2, b => { NBX.ground(b, -200, 1300, GY, { tufts: 8, stones: 3 }); }, { pen: false });
// sword, standing
mid.ink(-1.6, -0.15, b => { b.push(905, GY + 30, 1.1, 0.05);
  const bl = [[0, 0], [-17, -44], [-14, -340], [14, -340], [17, -44]]; b.fill(bl, { col: '#dedad0', L: 30 }); b.poly([...bl, bl[0]], { w: 5 }); b.line(0, -60, 0, -330, { w: 2.4, col: 'gray', prof: 'flat' });
  b.box(-52, -358, 104, 18, { col: '#8a6a3a', L: 10 }); b.rect(-52, -358, 104, 18, { w: 4.5 }); b.box(-10, -432, 20, 74, { L: 20 }); for (let i = 0; i < 4; i++) b.line(-10, -372 - i * 16, 10, -380 - i * 16, { w: 2, col: NB.GOLD, prof: 'flat' }); b.disc(0, -446, 18, { col: '#8a6a3a', L: 8 }); b.circle(0, -446, 18, { w: 4.5 });
  b.pop(); b.fill([[850, GY + 4], [880, GY - 22], [930, GY - 20], [962, GY + 4]], { col: '#b9a57c', smooth: true, L: 10 }); b.curve([[850, GY + 2], [880, GY - 22], [930, GY - 20], [962, GY + 2]], { w: 5 }); }, { pen: false });
// stone and turban
mid.ink(-2, -0.2, b => { const st = [[590, GY], [582, GY - 86], [606, GY - 104], [800, GY - 108], [828, GY - 88], [834, GY]]; b.fill(st, { col: '#a39a8c', L: 30 }); b.poly(st, { w: 6.5 }); b.line(586, GY - 78, 830, GY - 82, { w: 3, prof: 'flat', col: 'gray' }); b.hatch(610, GY - 70, 190, 56, 8, { dx: 16, dy: 5, col: 'gray' });
  b.push(708, GY - 108, 1.15); const tb = [[-84, 0], [-96, -36], [-74, -84], [-30, -116], [16, -124], [60, -104], [90, -60], [94, -24], [84, 0]]; b.fill(tb, { col: '#c8963c', smooth: true, L: 30 }); b.loop(tb, { w: 6 });
  b.fill([[-92, -22], [92, -22], [86, 4], [-86, 4]], { col: '#b5281f', L: 10 }); b.poly([[-92, -22], [92, -22], [86, 4], [-86, 4], [-92, -22]], { w: 5 });
  for (const [a, b2, c2] of [[[-80, -40], [-20, -78], [50, -104]], [[-60, -30], [10, -64], [78, -74]], [[-88, -56], [-44, -100], [0, -120]], [[-20, -28], [40, -46], [90, -44]]]) b.curve([a, b2, c2], { w: 3.4, prof: 'tip', amp: .6 });
  b.disc(0, -40, 13, { col: 'accent', L: 6 }); b.circle(0, -40, 13, { w: 3.5 }); b.curve([[16, -124], [30, -160], [20, -190]], { w: 6, prof: 'tip', col: '#8a6a3a' }); b.curve([[16, -124], [50, -150], [56, -178]], { w: 5, prof: 'tip', col: '#8a6a3a' }); b.pop(); }, { pen: false });
// the sealed letter leaning on the stone
mid.ink(-1, -0.5, b => { b.push(500, GY - 4, 1, -0.3); const sh = [[-70, 0], [-70, -150], [70, -150], [70, 0]]; b.fill(sh, { col: '#f6efdc', L: 20 }); b.poly([...sh, sh[0]], { w: 5.5 }); for (let i = 0; i < 4; i++) b.scribble(-50, -124 + i * 26, 100 - (i === 3 ? 40 : 0), { h: 4, w: 2.6 }); b.disc(36, -30, 18, { col: 'accent', L: 8 }); b.pop(); },
  { pen: false, ghost: 0, t1: 0, pivot: [470, GY], fn: t => { const u = cl((t + 0.15) / 0.5); return { a: cl((t + 0.2) / 0.1), rot: -0.5 * (1 - NBX.back(u)), dy: -60 * (1 - u) }; } });
mid.live((g, t) => { NBX.ring(g, 505, GY - 78, 120, 110, cl((t - 0.55) / 0.5), { w: 7 });
  NBX.bubbles(g, [{ x: 130, y: 1010, w: 220, h: 84, t0: T2 - 0.6, side: 'l', typing: true }, { x: 220, y: 1120, w: 180, h: 76, t0: T2, side: 'l', typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ഒറ്റ വാക്കിൽ?', 420, 770, cl((t - T1 + 0.5) / 0.6), { size: 90, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 420 - w / 2, 804, w, cl((t - T1 + 0.1) / 0.5));
  const sa = cl((t - T1 - 0.3) / 0.3); if (sa > 0) { g.save(); g.globalAlpha = sa; g.strokeStyle = '#1b1b1b'; g.lineWidth = 6; g.lineCap = 'round'; g.setLineDash([22, 16]); g.beginPath(); g.moveTo(190, 930); g.lineTo(600, 930); g.stroke(); g.setLineDash([]); if (Math.sin(t * 9) > 0) { g.strokeStyle = '#b5281f'; g.beginPath(); g.moveTo(202, 862); g.lineTo(202, 916); g.stroke(); } g.restore(); }
  NBX.ticks(g, 5, 6, t);
}); };
