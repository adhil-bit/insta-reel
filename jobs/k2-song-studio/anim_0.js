const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #34', ARU = { wear: { top: '#3f7be0', top2: '#2c5cb3' } };
const note = (x, y, s, r, col, two) => S.at(g, x, y, s, r, () => { if (two) { S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], INK, 22); S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], col, 9); S.ell(g, -40, 36, 20, 15, col, 7, INK, -.4); S.ell(g, 24, 20, 20, 15, col, 7, INK, -.4); } else { S.line(g, [[14, 30], [14, -56], [40, -34]], INK, 22); S.line(g, [[14, 30], [14, -56], [40, -34]], col, 9); S.ell(g, -2, 34, 21, 16, col, 7, INK, -.4); } });
const stream = (x, y, t, n, dx, dy, cols = ['#ffd23f', '#ff5d73', '#5fd38d', '#6fc3ff'], s = 1) => { for (let i = 0; i < n; i++) { const u = (t * .7 + i / n) % 1; S.alpha(g, Math.min(1, (1 - u) * 2.5) * Math.min(1, u * 6), () => note(x + dx * u + Math.sin(u * 7 + i) * 34, y + dy * u + Math.cos(u * 6 + i * 2) * 26, s * (.7 + u * .5), Math.sin(t * 4 + i) * .25, cols[i % cols.length], i % 2)); } };
const speaker = (x, y, s, t, on = 1) => S.at(g, x, y, s * (1 + on * .025 * Math.sin(t * 22)), 0, () => { S.rect(g, -130, -230, 260, 460, 30, '#2b2140', 11); for (const [yy, r] of [[-120, 62], [80, 98]]) { const q = r * (1 + on * .06 * Math.sin(t * 22 + yy)); S.ell(g, 0, yy, q, q, '#6f6390', 9); S.ell(g, 0, yy, q * .62, q * .62, '#cfc6e4', 7); S.ell(g, 0, yy, q * .26, q * .26, INK, 0); } });
window.renderFrame = t => {
  const w3 = 2.75, k = io(seg(t, w3 - .15, w3 + .35)), sh = t < w3 ? [Math.sin(t * 60) * 4, Math.cos(t * 54) * 4] : [0, 0], cam = { x: 540 + sh[0], y: 1000 + sh[1], z: 1.03 + io(seg(t, 0, D)) * .08 };
  S.layer(g, cam, .25, () => { S.sky(g, [S.mixCol('#a3203c', '#1f9fb0', k), S.mixCol('#e2553f', '#7ed8cc', k), S.mixCol('#ff9a6a', '#fff2b8', k)]); S.rays(g, L(200, 540, k), 1050, 20, t * (k > .5 ? 2 : 6), 'rgba(255,255,255,.10)'); });
  S.layer(g, cam, 1, () => {
    if (k < 1) { g.save(); g.translate(-700 * k, 0); speaker(190, 1140, 1.0, t); for (let i = 0; i < 4; i++) { const u = (t * 1.8 + i / 4) % 1; S.alpha(g, 1 - u, () => { g.beginPath(); g.arc(230, 1150, 110 + u * 420, -.7, .7); g.strokeStyle = '#fff'; g.lineWidth = 15 * (1 - u) + 4; g.stroke(); }); } g.restore(); stream(300, 1040, t, 6, 330, -160); }
    const up = k > .5; S.person(g, L(740, 540, k), 1250 - (up ? Math.abs(Math.sin(t * 6)) * 20 : 0), 1.25, 'boy', { t, seed: 6, ...ARU, exp: S.mix(S.mix('angry', 'worry', .5 + .5 * Math.sin(t * 5)), S.mix('happy', 'smug', .5 + .5 * Math.sin(t * 3)), k), look: [L(-.7, .3, k), L(.1, -.4, k)], tilt: up ? Math.sin(t * 6) * .1 : .08, L: up ? [-150 + Math.sin(t * 6) * 40, 150] : [-112, -128], R: up ? [150 + Math.sin(t * 6) * 40, 110] : [112, -128], frontArms: 1, legs: up ? 'run' : 'stand', ph: t * 6 });
    if (up) stream(620, 1060, t, 7, 380, -330); if (up) stream(440, 1060, t + .4, 5, -360, -260);
  });
  S.tag(g, 'ആദ്യം', 230, 800, seg(t, .2, .5) * (1 - seg(t, w3 - .3, w3 - .1)), { size: 74, bg: '#fff', rot: -.05 }); S.tag(g, '3 ആഴ്ച കഴിഞ്ഞ്', 540, 800, seg(t, w3 + .1, w3 + .4), { size: 74, rot: -.03 });
  S.finish(g, t, { vig: .28 });
};
