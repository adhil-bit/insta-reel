// WIDE · One small paddy plot inside a red dashed boundary. A name board; then chalk lines of a football pitch are laid over it: the same size. Stamp: the only one.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const B1 = D * 0.209, B2 = D * 0.6, INK = '#1b1b1b';
const S = NBX.scene({ seed: 502, wipeIn: true, wipeOut: true });
S.cam([[0, 520, 1010, 0.98], [B1, 540, 1010, 0.96], [D, 560, 1005, 0.99]]);
const far = S.layer(0.4), mid = S.layer(1), near = S.layer(1.5);
far.wash({ r: [-300, 640, 1700, 330] }, '#8ea3b3', 0.2, { t0: -1, dur: 0.5, blur: 34 });
far.ridge(915, 70, 'rgba(60,80,70,0.20)', { t0: 0, dur: 0.6 });
mid.wash({ r: [-300, 940, 1700, 520] }, '#c8b98a', 0.3, { t0: -0.5, dur: 0.6, blur: 26 });
const Q = [[250, 1000], [800, 980], [960, 1250], [150, 1290]];
const P = (u, v) => { const a = [Q[0][0] + (Q[1][0] - Q[0][0]) * u, Q[0][1] + (Q[1][1] - Q[0][1]) * u], b2 = [Q[3][0] + (Q[2][0] - Q[3][0]) * u, Q[3][1] + (Q[2][1] - Q[3][1]) * u]; return [a[0] + (b2[0] - a[0]) * v, a[1] + (b2[1] - a[1]) * v]; };
mid.wash({ p: Q }, '#7f9a55', 0.55, { t0: -0.6, dur: 0.6, blur: 8 });
mid.ink(-1.4, 0.2, b => { b.poly([...Q, Q[0]], { w: 6 });
  for (let i = 1; i < 9; i++) { const a = P(i / 9, 0.03), d = P(i / 9, 0.97); b.line(a[0], a[1], d[0], d[1], { w: 2, prof: 'flat', col: 'gray' }); }
  b.poly([[Q[3][0], Q[3][1]], [Q[3][0] + 6, Q[3][1] + 26], [Q[2][0] + 6, Q[2][1] + 26], Q[2]], { w: 4 }); b.hatch(Q[3][0] + 20, Q[3][1] + 4, 760, 14, 16, { dx: 6, dy: 14, col: 'gray' });
  // trees and a far hut-less horizon
  NBX.tree(b, 975, 985, 0.5, { col: '#6f8a5a' }); NBX.tree(b, 110, 990, 0.42, { col: '#7f9a6a' }); }, { pen: true });
// name board on a post in front
mid.live((g, t) => {
  // paddy tufts swaying
  g.save(); g.lineCap = 'round';
  for (let r = 0; r < 7; r++) for (let k = 0; k < 9; k++) { const v = 0.08 + r * 0.14, u = 0.06 + k * 0.11 + (r % 2) * 0.04, [x, y] = P(u, v), s = 0.55 + v * 0.6, sw = Math.sin(t * 1.6 + k * 0.7 + r) * 5 * s;
    g.strokeStyle = (r + k) % 3 ? '#44612f' : '#5d7a3a'; g.lineWidth = 3 * s; for (const d of [-9, 0, 9]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * s * 0.6, y - 14 * s, x + d * s + sw, y - 26 * s); g.stroke(); } }
  g.restore();
  // the red dashed boundary with corner pegs
  const pb = cl((t + 0.2) / 0.9); g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([22, 16]); g.lineDashOffset = -t * 14;
  const R2 = [P(-0.05, -0.1), P(1.05, -0.1), P(1.06, 1.1), P(-0.06, 1.1)]; g.beginPath(); R2.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.globalAlpha = pb; g.stroke(); g.restore();
  // football pitch chalk
  const k = NBX.eio(cl((t - B1) / 1.1)); if (k > 0) { g.save(); g.strokeStyle = '#fbf7ee'; g.lineWidth = 6; g.lineJoin = 'round'; g.lineCap = 'round'; g.shadowColor = 'rgba(0,0,0,0.25)'; g.shadowBlur = 3;
    const ln = (pts, a0, a1) => { const kk = cl((k - a0) / (a1 - a0)); if (kk <= 0) return; g.beginPath(); const n = Math.max(1, Math.round((pts.length - 1) * kk)); for (let i = 0; i <= n; i++) i ? g.lineTo(pts[i][0], pts[i][1]) : g.moveTo(pts[i][0], pts[i][1]); g.stroke(); };
    const seg = (u0, v0, u1, v1, n = 10) => { const o = []; for (let i = 0; i <= n; i++) o.push(P(u0 + (u1 - u0) * i / n, v0 + (v1 - v0) * i / n)); return o; };
    ln([...seg(0.06, 0.1, 0.94, 0.1), ...seg(0.94, 0.1, 0.94, 0.9), ...seg(0.94, 0.9, 0.06, 0.9), ...seg(0.06, 0.9, 0.06, 0.1)], 0, 0.6);
    ln(seg(0.5, 0.1, 0.5, 0.9), 0.5, 0.75); const ci = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832; ci.push(P(0.5 + 0.09 * Math.cos(a), 0.5 + 0.2 * Math.sin(a))); } ln(ci, 0.6, 0.9);
    ln([...seg(0.06, 0.3, 0.17, 0.3, 3), ...seg(0.17, 0.3, 0.17, 0.7, 4), ...seg(0.17, 0.7, 0.06, 0.7, 3)], 0.7, 1); ln([...seg(0.94, 0.3, 0.83, 0.3, 3), ...seg(0.83, 0.3, 0.83, 0.7, 4), ...seg(0.83, 0.7, 0.94, 0.7, 3)], 0.7, 1);
    g.shadowBlur = 0; g.strokeStyle = INK; g.lineWidth = 5; const ga = cl((k - 0.8) / 0.2); g.globalAlpha = ga;
    for (const u of [0.06, 0.94]) { const a = P(u, 0.4), d = P(u, 0.6), h = 62 * (0.8 + 0.3 * u); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[0], a[1] - h); g.lineTo(d[0], d[1] - h); g.lineTo(d[0], d[1]); g.stroke(); g.lineWidth = 1.6; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(a[0] + (d[0] - a[0]) * i / 5, a[1] + (d[1] - a[1]) * i / 5); g.lineTo(a[0] + (d[0] - a[0]) * i / 5, a[1] + (d[1] - a[1]) * i / 5 - h); g.stroke(); } g.lineWidth = 5; }
    // the ball
    const bt = cl((t - B1 - 1.0) / (D - B1 - 1.2)), [bx, by] = P(0.2 + 0.62 * NBX.eout(bt), 0.52 - 0.1 * Math.sin(bt * 3)), hop = Math.abs(Math.sin(bt * 16)) * 26 * (1 - bt);
    g.globalAlpha = ga; g.fillStyle = 'rgba(0,0,0,0.2)'; g.beginPath(); g.ellipse(bx, by + 4, 16, 5, 0, 0, 6.3); g.fill(); g.fillStyle = '#fbf7ee'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(bx, by - 14 - hop, 15, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(bx + 4 * Math.cos(bt * 30), by - 14 - hop + 4 * Math.sin(bt * 30), 5, 0, 6.3); g.fill();
    g.restore(); }
  NBX.birds(g, t, { n: 3, y: 690, a: 0.7, speed: 34 });
});
mid.live((g, t) => {
  const rp = cl((t - B1 - 0.5) / 1.0); const r = NBX.roll(g, '7,000', 690, 890, rp, { size: 92 }); if (rp > 0 && r) NBX.write(g, 'm²', 690 + r.w / 2 + 46, 890, cl((t - B1 - 1.2) / 0.3), { size: 52, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.stamp(g, 'ലോകത്ത് ഒന്നേ!', 600, 1392, t, B2 + 0.4, { size: 58, rot: -0.05 });
});
mid.live((g, t) => { NBX.tag(g, 'ദഹല ഖഗ്രബാരി', 410, 740, cl((t - 0.1) / 0.25), { size: 52, rot: -0.03, to: [400, 985] }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
