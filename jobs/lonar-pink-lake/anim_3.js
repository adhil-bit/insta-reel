// TWIST · the magnifier goes over the pink water: inside the lens the invisible salt-lovers wriggle and multiply.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 54, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1060, 1.0], [D, 520, 1010, 1.13]]);
const back = S.layer(0.6), mid = S.layer(1);
back.ink(-0.5, 0.6, b => { b.curve([[-200, 1330], [200, 1318], [540, 1326], [900, 1316], [1280, 1330]], { w: 6 }); }, { pen: false });
back.live((g, t) => NBX.pool(g, 540, 1392, 520, 60, 'rgb(222,104,134)', 0.9, t));
mid.live((g, t) => { const u = NBX.eout(cl((t - 0.2) / 0.9)), x = NBX.mix(900, 500, u), y = NBX.mix(1300, 990, u) + Math.sin(t * 1.4) * 5, r = 250, grow = cl((t - 1.0) / (D * 0.6));
  g.save(); g.beginPath(); g.arc(x, y, r - 8, 0, 6.283); g.clip(); g.fillStyle = `rgba(246,214,214,${0.9})`; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (let i = 0; i < 7; i++) { const sx = x + Math.cos(i * 2.3) * r * 0.62, sy = y + Math.sin(i * 1.7 + 1) * r * 0.6, k = 20 + (i % 3) * 6, a = cl((t - 0.8 - i * 0.15) / 0.3); if (a <= 0) continue; g.globalAlpha = a; g.fillStyle = '#fbf7ee'; g.strokeStyle = '#2b2420'; g.lineWidth = 3.5; g.save(); g.translate(sx, sy); g.rotate(i * 0.7 + Math.sin(t * 0.6 + i) * 0.1); g.fillRect(-k / 2, -k / 2, k, k); g.strokeRect(-k / 2, -k / 2, k, k); g.restore(); }
  g.globalAlpha = 1; NBX.microbes(g, x, y, r, t, 26, { grow: 0.12 + 0.88 * grow, len: 44, w: 17 }); g.restore();
  NBX.magnifier(g, x, y, r, { rot: 0.95 });
  NBX.tag(g, 'ഹാലോ ആർക്കിയ', 700, 690, cl((t - D * 0.45) / 0.3), { to: [x + 60, y - 120], size: 48, lineCol: 'accent' });
  NBX.tag(g, 'ഉപ്പ്', 190, 760, cl((t - D * 0.62) / 0.3), { to: [x + Math.cos(4.6) * r * 0.62 - 6, y + Math.sin(4.4) * r * 0.6], size: 46 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };
