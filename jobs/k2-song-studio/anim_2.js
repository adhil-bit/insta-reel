const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #34', ARU = { wear: { top: '#3f7be0', top2: '#2c5cb3' } };
const note = (x, y, s, r, col, two) => S.at(g, x, y, s, r, () => { if (two) { S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], INK, 22); S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], col, 9); S.ell(g, -40, 36, 20, 15, col, 7, INK, -.4); S.ell(g, 24, 20, 20, 15, col, 7, INK, -.4); } else { S.line(g, [[14, 30], [14, -56], [40, -34]], INK, 22); S.line(g, [[14, 30], [14, -56], [40, -34]], col, 9); S.ell(g, -2, 34, 21, 16, col, 7, INK, -.4); } });
const stream = (x, y, t, n, dx, dy, cols = ['#ffd23f', '#ff5d73', '#5fd38d', '#6fc3ff'], s = 1) => { for (let i = 0; i < n; i++) { const u = (t * .7 + i / n) % 1; S.alpha(g, Math.min(1, (1 - u) * 2.5) * Math.min(1, u * 6), () => note(x + dx * u + Math.sin(u * 7 + i) * 34, y + dy * u + Math.cos(u * 6 + i * 2) * 26, s * (.7 + u * .5), Math.sin(t * 4 + i) * .25, cols[i % cols.length], i % 2)); } };
const speaker = (x, y, s, t, on = 1) => S.at(g, x, y, s * (1 + on * .025 * Math.sin(t * 22)), 0, () => { S.rect(g, -130, -230, 260, 460, 30, '#2b2140', 11); for (const [yy, r] of [[-120, 62], [80, 98]]) { const q = r * (1 + on * .06 * Math.sin(t * 22 + yy)); S.ell(g, 0, yy, q, q, '#6f6390', 9); S.ell(g, 0, yy, q * .62, q * .62, '#cfc6e4', 7); S.ell(g, 0, yy, q * .26, q * .26, INK, 0); } });
window.renderFrame = t => {
  const T = [.1, 1.85, 3.75], cur = t < T[1] ? 0 : t < T[2] ? 1 : 2, k = t < T[1] ? 0 : t < T[2] ? io(seg(t, T[1], T[1] + .4)) : 1 + io(seg(t, T[2], T[2] + .4)), pal = [['#8f1f36', '#d8503f', '#ff9a6a'], ['#3f6f9a', '#76a8c4', '#d8e4d0'], ['#0f8f7c', '#3fc79a', '#fff0a8']];
  const mx = i => S.mixCol(pal[Math.floor(Math.min(k, 1.999))][i], pal[Math.min(2, Math.floor(Math.min(k, 1.999)) + 1)][i], k >= 2 ? 1 : k % 1), cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .06 };
  S.layer(g, cam, .25, () => { S.sky(g, [mx(0), mx(1), mx(2)]); S.rays(g, 540, 1050, 18, t * 3, 'rgba(255,255,255,.09)'); });
  S.layer(g, cam, 1, () => {
    const e = cur === 0 ? 'angry' : cur === 1 ? S.mix('calm', 'think', .4) : S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 5)), b = cur === 2 ? Math.abs(Math.sin(t * 6)) * 22 : 0;
    S.person(g, 400, 1240 - b, 1.28, 'boy', { t, seed: 6, ...ARU, exp: e, look: [cur === 0 ? -.6 : .3, 0], tilt: cur === 1 ? Math.sin(t * 5) * .04 : cur === 2 ? Math.sin(t * 6) * .1 : .05, L: cur === 0 ? [-112, -128] : cur === 2 ? [-200, -110] : [-120, 260], R: cur === 0 ? [112, -128] : cur === 2 ? [200, -110] : [120, 260], frontArms: 1, legs: 'stand' });
    if (cur === 2) { for (const d of [-1, 1]) S.rect(g, 400 + d * 126 - 24, 1240 - b - 200, 48, 92, 22, '#ff5d73', 9); g.beginPath(); g.arc(400, 1240 - b - 165, 132, Math.PI * 1.05, Math.PI * 1.95); g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); g.strokeStyle = '#ff5d73'; g.lineWidth = 15; g.stroke(); }
    stream(330, 1000, t, 5, -260, -230, cur === 0 ? ['#6b5f78', '#8a4a5a'] : undefined);
    // liking meter
    const lv = L(.1, .95, k / 2); S.rect(g, 806, 830, 112, 520, 56, '#fff', 11); g.save(); g.beginPath(); g.roundRect(818, 842, 88, 496, 44); g.clip(); S.rect(g, 810, 1340 - 500 * lv, 110, 520, 0, S.mixCol('#e5383b', '#3fc76a', k / 2), 0); g.restore(); S.at(g, 862, 1340 - 500 * lv, 1, 0, () => { S.ell(g, 0, 0, 74, 74, S.mixCol('#ff8f7a', '#ffd23f', k / 2), 9); S.ell(g, -24, -12, 8, 12, INK, 0); S.ell(g, 24, -12, 8, 12, INK, 0); const m = L(-20, 24, k / 2); S.curve(g, [-32, 28 - m * .4, 0, 28 + m, 32, 28 - m * .4], INK, 9); });
  });
  S.tag(g, ['ആഴ്ച 1', 'ആഴ്ച 2', 'ആഴ്ച 3'][cur], 260, 710, seg(t, T[cur], T[cur] + .25), { size: 78, bg: '#fff', rot: -.05 });
  S.stamp(g, ['ശല്യം!', 'കുഴപ്പമില്ല', '#1 ഫേവറിറ്റ്'][cur], cur === 2 ? 430 : 420, 1330, t, T[cur] + .55, { size: 84, col: ['#e5383b', '#3f6f9a', '#0f8f5c'][cur] });
  S.finish(g, t, { badge: BADGE, vig: .26 });
};
