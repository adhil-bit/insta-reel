// 1907: the line is being laid. Two workers swing hammers; sleepers and rail run out to the right toward the forest as the year rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 262 });
S.cam([[0, 480, 1050, 1.03], [D, 600, 1050, 1.06]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
NBX.backdrop(sky, '#cfe6f2', '#d8c890', 1320, { top: 620, bottom: 1480, t0: 0 }); sky.wash({ e: [240, 750, 85, 85] }, '#f6c85a', 0.9, { t0: 0, dur: 0.8 });
far.ridge(1090, 110, 'rgba(60,110,70,0.5)', { seed: 9 });
far.ink(0.3, 1.3, b => { NBX.house(b, 230, 1200, 0.4, { wall: '#f1d9a8', roof: '#a8452f' }); NBX.palm(b, 100, 1200, 0.5, { leaf: '#3f7a45', trunk: '#6a4c2e', lean: 30 }); for (const [x, s] of [[800, 0.6], [940, 0.7], [1080, 0.65]]) NBX.tree(b, x, 1210, s); }, { pen: false });
mid.ink(0.6, D * 0.85, b => NBX.railTrack(b, -200, 1300, 1340), { ghost: 0.06 });
mid.live((g, t) => { const hit = Math.max(0, Math.sin(t * 6));
  for (const [x, i] of [[340, 0], [560, 1]]) { const P = NBX.pal(g, x, 1338, 250, t + i, { pose: 'hold', mood: 0.5, shirt: i ? '#c2412d' : '#f6f1e4', bottom: 'mundu', bottomCol: i ? '#f6f1e4' : '#d9c8a0', hair: i ? 'short' : 'cap', capCol: '#d9a23a' });
    g.save(); g.translate(P.hand[0], P.hand[1]); g.rotate(0.35 + 1.25 * (i ? 1 - hit : hit)); g.strokeStyle = '#6a4c2e'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -110); g.stroke(); g.fillStyle = '#5a5a60'; g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.fillRect(-34, -134, 68, 30); g.strokeRect(-34, -134, 68, 30); g.restore(); }
  NBX.tag(g, 'ചാലക്കുടി', 250, 960, cl((t - D * 0.3) / 0.3), { to: [240, 1060], size: 46 }); NBX.tag(g, 'കാട്ടിലേക്ക്', 860, 900, cl((t - D * 0.6) / 0.3), { size: 44 }); NBX.arrow(g, [[640, 1000], [760, 960], [900, 1010]], cl((t - D * 0.55) / 0.5), { w: 8 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '1907', 620, 740, cl((t - 0.3) / 1.1), { size: 130, col: 'accent' }); NBX.ticks(g, 1, 6, t); }); };
