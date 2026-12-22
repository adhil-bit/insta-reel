const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #34', ARU = { wear: { top: '#3f7be0', top2: '#2c5cb3' } };
const note = (x, y, s, r, col, two) => S.at(g, x, y, s, r, () => { if (two) { S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], INK, 22); S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], col, 9); S.ell(g, -40, 36, 20, 15, col, 7, INK, -.4); S.ell(g, 24, 20, 20, 15, col, 7, INK, -.4); } else { S.line(g, [[14, 30], [14, -56], [40, -34]], INK, 22); S.line(g, [[14, 30], [14, -56], [40, -34]], col, 9); S.ell(g, -2, 34, 21, 16, col, 7, INK, -.4); } });
const stream = (x, y, t, n, dx, dy, cols = ['#ffd23f', '#ff5d73', '#5fd38d', '#6fc3ff'], s = 1) => { for (let i = 0; i < n; i++) { const u = (t * .7 + i / n) % 1; S.alpha(g, Math.min(1, (1 - u) * 2.5) * Math.min(1, u * 6), () => note(x + dx * u + Math.sin(u * 7 + i) * 34, y + dy * u + Math.cos(u * 6 + i * 2) * 26, s * (.7 + u * .5), Math.sin(t * 4 + i) * .25, cols[i % cols.length], i % 2)); } };
const speaker = (x, y, s, t, on = 1) => S.at(g, x, y, s * (1 + on * .025 * Math.sin(t * 22)), 0, () => { S.rect(g, -130, -230, 260, 460, 30, '#2b2140', 11); for (const [yy, r] of [[-120, 62], [80, 98]]) { const q = r * (1 + on * .06 * Math.sin(t * 22 + yy)); S.ell(g, 0, yy, q, q, '#6f6390', 9); S.ell(g, 0, yy, q * .62, q * .62, '#cfc6e4', 7); S.ell(g, 0, yy, q * .26, q * .26, INK, 0); } });
window.renderFrame = t => {
  const cam = { x: 540, y: 1000, z: 1 + io(seg(t, 0, D)) * .08 }; S.layer(g, cam, .25, () => { S.sky(g, ['#d8408a', '#ff8a7a', '#ffe0a0']); S.rays(g, 540, 1080, 20, t * 4, 'rgba(255,255,255,.12)'); });
  S.layer(g, cam, 1, () => { stream(300, 1000, t, 6, -260, -260); stream(780, 1000, t + .3, 6, 260, -260); const b = Math.abs(Math.sin(t * 6)) * 20;
    S.person(g, 540, 1270 - b, 1.3, 'boy', { t, seed: 6, ...ARU, exp: S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 5)), tilt: Math.sin(t * 6) * .08, look: [0, 0], L: [-150, 180], R: [120, 60], frontArms: 1, legs: 'stand', prop: h => S.rect(h, 0, 0, 0, 0, 0, null, 0) });
    for (const d of [-1, 1]) S.rect(g, 540 + d * 128 - 24, 1270 - b - 206, 48, 92, 22, '#7a4fd0', 9); g.beginPath(); g.arc(540, 1270 - b - 168, 134, Math.PI * 1.05, Math.PI * 1.95); g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); g.strokeStyle = '#7a4fd0'; g.lineWidth = 15; g.stroke(); });
  S.bubble(g, 'ഏത് പാട്ട്?', 540, 760 + Math.sin(t * 3) * 8, seg(t, .3, .65), { size: 98, bg: '#ffd23f', tx: 40, ty: 160 });
  S.finish(g, t, { badge: BADGE, vig: .22 });
};
