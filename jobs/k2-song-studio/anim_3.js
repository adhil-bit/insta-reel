const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #34', ARU = { wear: { top: '#3f7be0', top2: '#2c5cb3' } };
const note = (x, y, s, r, col, two) => S.at(g, x, y, s, r, () => { if (two) { S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], INK, 22); S.line(g, [[-26, 34], [-26, -44], [38, -58], [38, 18]], col, 9); S.ell(g, -40, 36, 20, 15, col, 7, INK, -.4); S.ell(g, 24, 20, 20, 15, col, 7, INK, -.4); } else { S.line(g, [[14, 30], [14, -56], [40, -34]], INK, 22); S.line(g, [[14, 30], [14, -56], [40, -34]], col, 9); S.ell(g, -2, 34, 21, 16, col, 7, INK, -.4); } });
const stream = (x, y, t, n, dx, dy, cols = ['#ffd23f', '#ff5d73', '#5fd38d', '#6fc3ff'], s = 1) => { for (let i = 0; i < n; i++) { const u = (t * .7 + i / n) % 1; S.alpha(g, Math.min(1, (1 - u) * 2.5) * Math.min(1, u * 6), () => note(x + dx * u + Math.sin(u * 7 + i) * 34, y + dy * u + Math.cos(u * 6 + i * 2) * 26, s * (.7 + u * .5), Math.sin(t * 4 + i) * .25, cols[i % cols.length], i % 2)); } };
const speaker = (x, y, s, t, on = 1) => S.at(g, x, y, s * (1 + on * .025 * Math.sin(t * 22)), 0, () => { S.rect(g, -130, -230, 260, 460, 30, '#2b2140', 11); for (const [yy, r] of [[-120, 62], [80, 98]]) { const q = r * (1 + on * .06 * Math.sin(t * 22 + yy)); S.ell(g, 0, yy, q, q, '#6f6390', 9); S.ell(g, 0, yy, q * .62, q * .62, '#cfc6e4', 7); S.ell(g, 0, yy, q * .26, q * .26, INK, 0); } });
window.renderFrame = t => {
  const sh = 3.3, many = 6.6, cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .05 };
  S.layer(g, cam, .25, () => { S.sky(g, ['#0f4f63', '#1f8a92', '#8fd8bc']); S.rays(g, 540, 900, 16, t); });
  S.layer(g, cam, 1, () => {
    if (t < many) { const beam = seg(t, .3, .7); S.alpha(g, beam * .35, () => S.poly(g, [[540, 1560], [190, 740], [890, 740]], '#fff6c8', 0));
      S.rect(g, 180, 720, 720, 440, 18, '#fffaf0', 12); const i = Math.floor(Math.max(0, t - 1.6) / .62), f = (Math.max(0, t - 1.6) / .62) % 1, kk = back(Math.min(1, f / .3));
      if (t < 1.6) S.text(g, '1968', 540, 945, { size: 230, col: '#ffd23f' }); else S.at(g, 540, 940, kk, 0, () => { const q = i % 6; if (q === 0 || q === 3) S.text(g, q ? 'നൻസോമ' : 'ഇക്തിറ്റാഫ്', 0, 0, { size: 118, col: INK, stroke: 0, max: 600 }); else if (q === 1 || q === 4) S.sign(g, q === 1 ? 3 : 8, 0, 0, 3.6, '#c22f4c', 9); else S.head(g, q === 2 ? 'uncle' : 'maya', 'calm', { t, seed: i, hairDone: 1 }); });
      ['man', 'ammamma', 'kid', 'anu', 'boy'].forEach((w, j) => { const x = 90 + j * 225; S.person(g, x, 1385 + (j % 2) * 26, .74, w, { t, seed: j + 2, exp: ['think', 'calm', 'shock', 'calm', 'think'][(j + i) % 5], look: [(540 - x) / 420, -.9] }); });
      S.rect(g, -300, 1625, 1700, 1000, 0, '#0c3a4c', 10);
    } else { const u = t - many; [[0, 3, 1], [1, 7, 5], [2, 8, 25]].forEach(([j, sg, n]) => { const x = 215 + j * 325, k = back(seg(u, .1 + j * .25, .45 + j * .25)); if (k <= 0) return; for (let q = Math.min(4, j * 2); q >= 0; q--) S.at(g, x + q * 9, 850 - q * 9, k, (q % 2 ? 1 : -1) * .02 * q, () => { S.rect(g, -118, -130, 236, 260, 24, q ? '#e8dfc8' : '#fffaf0', 9); if (!q) S.sign(g, sg, 0, 4, 2.3, '#c22f4c', 9); }); S.tag(g, '×' + n, x, 1030, seg(u, .4 + j * .25, .7 + j * .25), { size: 66 });
        const h = [55, 115, 185][j] * io(seg(u, 1.2, 2.4)); S.rect(g, x - 64, 1345 - h, 128, h, 14, ['#ff8f7a', '#ffc233', '#3fc76a'][j], 9); if (h > 30) S.at(g, x, 1345 - h - 6, 1, 0, () => { S.ell(g, 0, 0, 46, 46, '#ffd23f', 7); S.ell(g, -15, -8, 5, 8, INK, 0); S.ell(g, 15, -8, 5, 8, INK, 0); const m = [-9, 4, 20][j]; S.curve(g, [-20, 16 - m * .4, 0, 16 + m, 20, 16 - m * .4], INK, 7); }); }); S.line(g, [[70, 1349], [1010, 1349]], INK, 12); }
  });
  S.finish(g, t, { badge: BADGE, vig: .28 });
};
