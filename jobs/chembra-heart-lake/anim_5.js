// Closing question, seen from above: a path winds over the meadow to the heart; two sets of footprints walk it side by side; the question is written, a reply starts typing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#6f8f5a', SLATE = '#4f7896', LEAF = '#3f5f3a', B1 = D * 0.373, B2 = D * 0.667;
const hp = (cx, cy, s, sq = 1, n = 48) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; p.push([cx + s * Math.pow(Math.sin(a), 3), cy - s * sq * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]); } return p; };
const pth = (g, P) => { g.beginPath(); P.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); };
const LK = [770, 960, 130, 0.8], HP = hp(...LK);
const PA = [[150, 1470], [230, 1390], [380, 1350], [540, 1340], [640, 1280], [600, 1190], [470, 1150], [420, 1080], [480, 1030], [600, 1030]];
const sm = (() => { let p = PA; for (let k = 0; k < 3; k++) { const o = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], q = p[i + 1]; o.push([a[0] * .75 + q[0] * .25, a[1] * .75 + q[1] * .25], [a[0] * .25 + q[0] * .75, a[1] * .25 + q[1] * .75]); } o.push(p[p.length - 1]); p = o; } return p; })();
const off = d => sm.map((q, i) => { const a = sm[Math.max(0, i - 1)], z = sm[Math.min(sm.length - 1, i + 1)], l = Math.hypot(z[0] - a[0], z[1] - a[1]) || 1; return [q[0] - (z[1] - a[1]) / l * d, q[1] + (z[0] - a[0]) / l * d]; });
const S = NBX.scene({ seed: 506 });
S.cam([[0, 500, 1130, 1.12], [D, 545, 1050, 1.0]]);
const mid = S.layer(1);
mid.wash({ e: [540, 1080, 560, 420] }, SAGE, 0.32, { t0: -1, dur: 0.5, blur: 30 });
mid.wash({ e: [770, 970, 220, 170] }, '#8fae6a', 0.34, { t0: -1, dur: 0.5 });
mid.ink(-0.8, 0.3, b => {
  b.curve(off(46), { w: 3, col: 'gray', prof: 'flat', dash: [20, 14] }); b.curve(off(-46), { w: 3, col: 'gray', prof: 'flat', dash: [20, 14] });
  for (let i = 0; i < 80; i++) { const x = 60 + b.R() * 960, y = 700 + b.R() * 730; let near = false; for (let k = 0; k < sm.length; k += 3) if (Math.hypot(sm[k][0] - x, sm[k][1] - y) < 66) { near = true; break; } if (near || (Math.abs(x - 770) < 170 && Math.abs(y - 970) < 140) || (y < 800 && x < 640)) continue; const l = 10 + b.R() * 13; b.line(x, y, x + (b.R() - .5) * 10, y - l, { w: 2.4, prof: 'tip', col: i % 3 ? LEAF : 'gray', amp: .3 }); b.line(x + 8, y + 1, x + 13, y - l * .8, { w: 2.2, prof: 'tip', col: LEAF, amp: .3 }); }
  for (const [x, y] of [[250, 1210], [860, 1180], [900, 1380], [330, 930]]) { b.fill([[x - 24, y + 8], [x - 12, y - 14], [x + 14, y - 16], [x + 26, y + 6]], { col: '#8d8a80', L: 6 }); b.poly([[x - 24, y + 8], [x - 12, y - 14], [x + 14, y - 16], [x + 26, y + 6], [x - 24, y + 8]], { w: 3.2 }); }
  b.fill(hp(LK[0], LK[1] - 4, LK[2] + 14, LK[3]), { col: '#51683f', a: 0.5, L: 30 }); b.fill(HP, { col: SLATE, a: 0.93, L: 60 }); b.loop(HP, { w: 7, amp: 1 });
  for (let i = 0; i < 16; i++) { const q = HP[(i * 3 + 1) % 48], ox = (q[0] - LK[0]) * 0.13, oy = (q[1] - LK[1]) * 0.13 + 6; b.line(q[0] + ox, q[1] + oy, q[0] + ox * 1.2 + 3, q[1] + oy - 16, { w: 2.6, prof: 'tip', col: LEAF, amp: .3 }); }
}, { pen: false });
mid.live((g, t) => {
  g.save(); pth(g, HP); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.65)'; g.lineWidth = 3.2; g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const x = LK[0] + Math.sin(i * 2.4 + 1) * 80 + Math.sin(t * 0.6 + i) * 10, y = LK[1] - 10 + Math.cos(i * 1.7) * 50, l = 20 + i * 5; g.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.7 + i * 2); g.beginPath(); g.moveTo(x - l / 2, y); g.quadraticCurveTo(x, y - 4, x + l / 2, y); g.stroke(); }
  for (let i = 0; i < 2; i++) { const u = (t * 0.5 + i / 2) % 1; g.globalAlpha = (1 - u) * 0.6; g.beginPath(); g.ellipse(LK[0], LK[1], 12 + 100 * u, (12 + 100 * u) * 0.6, 0, 0, 6.2832); g.stroke(); } g.restore();
  const p = cl((t + 0.5) / (D * 0.85 + 0.5));
  NBX.footprints(g, off(27), p, { n: 13, s: 1.25 }); NBX.footprints(g, off(-27), cl(p - 0.03), { n: 15, s: 1.02, col: '#7a4a2a' });
  NBX.bubbles(g, [{ x: 160, y: 900, w: 210, h: 84, t0: B2, typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ആരുടെ കൂടെ?', 400, 742, cl((t - B1) / 0.7), { size: 74, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.underline(g, 400 - w / 2, 776, w, cl((t - B1 - 0.6) / 0.5), { col: null, w: 6 });
  NBX.ticks(g, 5, 6, t);
}); };
