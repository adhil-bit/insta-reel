// The same thought goes round her head on a loop; every lap the mood bar loses a slice and her face sinks.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 225 });
S.cam([[0, 540, 1060, 1.0], [D, 540, 1040, 1.06]]);
const back = S.layer(0.7), mid = S.layer(1);
NBX.backdrop(back, '#c9b8e0', '#a8a0c8', 1390, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.3, 0.6, b => { b.line(-200, 1390, 1280, 1390, { w: 6 }); b.rect(700, 840, 90, 440, { w: 7 }); });
mid.live((g, t) => { const w = cl((t - 0.8) / (D * 0.7)), laps = Math.floor(w * 5), P = NBX.pal(g, 400, 1390, 360, t, { pose: 'think', mood: 0.3 - 1.3 * w, shirt: '#b58ad0', sad: true, bottom: 'skirt', bottomCol: '#5a4a9a', hair: 'long' });
  const cx = P.head[0], cy = P.head[1] - 10, a0 = t * 2.4; g.strokeStyle = NB.style.accent; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([26, 18]); g.lineDashOffset = -t * 90; g.beginPath(); g.ellipse(cx, cy, 190, 120, 0, 0, 6.283); g.stroke(); g.setLineDash([]);
  const bx = cx + Math.cos(a0) * 190, by = cy + Math.sin(a0) * 120; g.fillStyle = '#f7c9bd'; g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.beginPath(); g.ellipse(bx, by, 50, 40, 0, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#2b2420'; g.font = '800 36px Baloo'; g.textAlign = 'center'; g.fillText('ok?', bx, by + 12);
  const h = 432 * (1 - 0.8 * w); g.fillStyle = NBX.mixCol([90, 143, 90], [194, 65, 45], w); g.fillRect(704, 1276 - h, 82, h); NBX.face(g, 745, 780, 46, 0.6 - 1.5 * w, t, { sad: true });
  NBX.tag(g, 'സന്തോഷം', 860, 1320, cl((t - 0.5) / 0.3), { size: 38 }); NBX.arrow(g, [[860, 900], [880, 1050], [860, 1200]], cl((t - 1.2) / 1.2), { w: 8 });
  NBX.tag(g, 'ഒരേ ചിന്ത', 400, 700, cl((t - 1.0) / 0.3), { size: 46, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'വിഷമം നീളും', 560, 1425, t, D * 0.76, { size: 60, rot: -0.04 }); NBX.ticks(g, 4, 6, t); }); };
