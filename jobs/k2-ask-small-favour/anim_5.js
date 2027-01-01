// Close: the borrowed pen draws one red thread that ties itself into a knot; below it the two tea glasses stand together among the fallen bricks. Then the replies.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI, mix = NBX.mix;
const B1 = D * 0.769, INK = '#1b1b1b', RED = '#b5281f', OC = '#d6ad68', PAPER = '#f8f3e6', TY = 1340, KX = 540, KY = 930, KA = 62;
const S = NBX.scene({ seed: 886, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 550, 1050, 1.03], [D, 540, 1030, 0.98]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 940, 330, 260] }, OC, 0.28, { t0: 0, dur: 0.6, blur: 36 }); far.wash({ e: [540, 1290, 380, 90] }, '#7d93a8', 0.2, { t0: 0, dur: 0.6 });
mid.ink(-0.8, 0.5, b => { b.box(60, TY, 960, 34, { col: '#b98d5a', L: 50 }); b.rect(60, TY, 960, 34, { w: 6.5 }); b.line(130, TY + 34, 118, TY + 110, { w: 10, prof: 'flat' }); b.line(950, TY + 34, 962, TY + 110, { w: 10, prof: 'flat' });
  for (const [x, y, r, w] of [[170, TY - 30, 0.06, 100], [268, TY - 30, -0.03, 50], [840, TY - 30, -0.05, 100], [850, TY - 88, 0.1, 100], [742, TY - 30, 0.02, 50]]) { b.push(x, y, 1, r); b.box(-w / 2, -30, w, 60, { col: '#c0704a', L: 14 }); b.rect(-w / 2, -30, w, 60, { w: 5 }); b.pop(); } }, { pen: false });
mid.ink(-0.6, 0.6, b => { NBX.teaGlass(b, 486, TY, 1.25); NBX.teaGlass(b, 596, TY, 1.25); });
// thread path: out of the nib, a trefoil knot, a loose tail
const PTS = []; for (let i = 0; i <= 20; i++) { const u = i / 20; PTS.push([mix(236, KX, u) + 30 * Math.sin(u * PI * 2), mix(770, KY - KA, u) - 50 * Math.sin(u * PI) * (1 - u)]); }
for (let i = 1; i <= 90; i++) { const a = i / 90 * 2 * PI; PTS.push([KX + KA * (Math.sin(a) + 2 * Math.sin(2 * a)), KY - KA * (Math.cos(a) - 2 * Math.cos(2 * a)) - 2 * KA + KA * 2]); }
for (let i = 1; i <= 16; i++) { const u = i / 16; PTS.push([KX + 300 * u * (0.4 + 0.6 * u), KY - KA - 40 * Math.sin(u * PI) + 70 * u * u]); }
function pen(g, x, y, rot, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = 'rgba(40,30,20,0.16)'; g.fillRect(34, 14, 150, 22); g.fillStyle = '#e9e1cf'; g.beginPath(); g.moveTo(0, 0); g.lineTo(30, -9); g.lineTo(30, 9); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#25303c'; g.beginPath(); g.roundRect(30, -13, 150, 26, 6); g.fill(); g.stroke(); g.fillStyle = OC; g.fillRect(96, -13, 14, 26); g.strokeRect(96, -13, 14, 26); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(36, -8, 56, 5); g.lineWidth = 3; g.beginPath(); g.moveTo(112, -13); g.lineTo(170, -20); g.stroke(); g.restore(); }
mid.live((g, t) => {
  NBX.steam(g, 486, TY - 204, 1.1, t, { h: 120 }); NBX.steam(g, 596, TY - 204, 1.1, t + 1.2, { h: 120 });
  const p = eio(cl((t + 0.15) / (D * 0.6))), n = Math.max(1, Math.floor((PTS.length - 1) * p)), tight = eio(cl((t - D * 0.6) / 0.5));
  const pt = i => { const q = PTS[i]; if (i <= 20 || i > 110) return q; return [KX + (q[0] - KX) * (1 - 0.18 * tight), (KY + KA * 0.2) + (q[1] - KY - KA * 0.2) * (1 - 0.18 * tight)]; };
  g.lineCap = 'round'; g.lineJoin = 'round'; for (let i = 1; i <= n; i++) { const a = pt(i - 1), b2 = pt(i); g.strokeStyle = INK; g.lineWidth = 17; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b2[0], b2[1]); g.stroke(); if (i > 1) { const z = pt(i - 2); g.strokeStyle = RED; g.lineWidth = 10; g.beginPath(); g.moveTo(z[0], z[1]); g.lineTo(a[0], a[1]); g.stroke(); } }
  { const a = pt(Math.max(0, n - 1)), b2 = pt(n); g.strokeStyle = RED; g.lineWidth = 10; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b2[0], b2[1]); g.stroke(); }
  NBX.pulse(g, KX, KY + 10, 210, t, { a: tight * 0.5, n: 2, w: 4 });
  const h = pt(n), away = eio(cl((t - D * 0.6) / 0.5)); if (p < 1) pen(g, h[0], h[1], -0.75 + 0.1 * Math.sin(t * 7)); else pen(g, mix(h[0], 850, away), mix(h[1], 1130, away), mix(-0.75, -0.3, away));
  NBX.tag(g, 'കൂട്ട്?', 800, 760, cl((t - D * 0.45) / 0.3), { size: 64, col: RED });
  NBX.bubbles(g, [{ x: 130, y: 1010, w: 240, h: 88, t0: B1, typing: true, side: 'l' }, { x: 170, y: 1130, w: 200, h: 76, t0: B1 + 0.35, typing: true, side: 'r' }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };
