const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const wheel = (x, y, r, a, col = '#d8453b') => S.at(g, x, y, 1, a, () => { S.ell(g, 0, 0, r, r, col, 9); for (let i = 0; i < 3; i++) S.at(g, 0, 0, 1, i * Math.PI / 3, () => S.line(g, [[-r + 8, 0], [r - 8, 0]], INK, 6)); S.ell(g, 0, 0, r * .28, r * .28, '#ffd23f', 5); });
const puff = (x, y, t, n = 6, dir = -1, len = 330) => { for (let i = 0; i < n; i++) { const u = (t * .55 + i / n) % 1, r = 22 + u * 62; S.alpha(g, (1 - u) * .95, () => S.ell(g, x + dir * u * len, y - 30 - Math.sqrt(u) * 170 + Math.sin(i * 3 + u * 5) * 12, r, r * .86, '#fff', 7)); } };
// engine faces right, origin at rail level under its middle
const loco = (x, y, s, t, v = 1, o = {}) => { if (!o.noSmoke) S.at(g, x, y, s, 0, () => puff(118, -330, t * (v ? 1.3 : .5)));
  S.at(g, x, y - Math.abs(Math.sin(t * 15)) * 4 * v, s, 0, () => {
    S.poly(g, [[190, -70], [262, -12], [190, -12]], '#d8453b', 9); S.rect(g, -210, -110, 410, 52, 10, '#d8453b', 10);
    S.rect(g, 96, -330, 46, 110, 6, '#2f3d4a', 9); S.rect(g, 82, -350, 74, 34, 10, '#2f3d4a', 9);
    S.rect(g, -70, -238, 262, 136, 40, '#1f8a62', 11); S.rect(g, -10, -238, 20, 136, 0, '#ffd23f', 6); S.ell(g, 30, -240, 30, 30, '#ffd23f', 8); S.ell(g, 196, -172, 26, 40, '#ffe9a8', 8);
    S.rect(g, -206, -318, 150, 216, 12, '#176b4d', 11); S.rect(g, -182, -288, 100, 92, 10, '#bfeaf5', 8);
    if (!o.empty) { g.save(); g.beginPath(); g.rect(-178, -284, 92, 84); g.clip(); S.person(g, -132, -160, .34, 'uncle', { t, seed: 4, exp: o.exp || 'happy', look: [.7, 0] }); g.restore(); }
    S.rect(g, -228, -342, 194, 32, 12, '#ffd23f', 9); }); S.at(g, x, y, s, 0, () => { for (const wx of [-140, -20, 100]) wheel(wx, -42, 44, t * 7 * v); const a = t * 7 * v; S.line(g, [[-140 + Math.cos(a) * 22, -42 + Math.sin(a) * 22], [100 + Math.cos(a) * 22, -42 + Math.sin(a) * 22]], INK, 16); }); };
const logs = (x, y, s, t, v = 1, cols = ['#c98a4e', '#8a4a3a']) => S.at(g, x, y, s, 0, () => { S.line(g, [[190, -72], [240, -72]], INK, 14); for (const [lx, ly, k] of [[-0, -132, 0], [14, -190, 1], [-10, -246, 0]]) { S.rect(g, lx - 196, ly - 29, 380, 58, 26, cols[k], 9); S.ell(g, lx + 172, ly, 20, 27, '#f0c98a', 7); S.ell(g, lx + 172, ly, 8, 12, null, 4); S.line(g, [[lx - 150, ly - 6], [lx + 60, ly - 6]], 'rgba(40,16,10,.35)', 5); }
  for (const px of [-110, 90]) S.line(g, [[px, -280], [px, -100]], INK, 12); S.rect(g, -200, -104, 400, 34, 8, '#6b5f78', 9); for (const wx of [-120, 110]) wheel(wx, -38, 38, t * 7 * v, '#8d86a0'); });
const track = (y, off, o = {}) => { S.rect(g, -500, y + 16, 2100, 60, 0, o.bed || '#b9936b', 0); for (let i = 0; i < 26; i++) { const x = (((i * 84 - off) % 2184) + 2184) % 2184 - 520; S.rect(g, x, y + 10, 46, 34, 6, '#7a4a34', 7); } S.rect(g, -500, y, 2100, 14, 0, o.rail || '#cfd6e0', 7); };
const forest = (off, y, s, n, cols, t, gap = 200) => { for (let i = 0; i < n; i++) { const w = n * gap; S.tree(g, (((i * gap - off) % w) + w) % w - 260, y + (i % 3) * 14, s * (.9 + (i * 7 % 5) * .07), cols[i % cols.length], t); } };
window.renderFrame = t => { const g0 = 1.75, k = io(seg(t, g0, g0 + .6)), v = t * 190, cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .09 };
  S.layer(g, cam, .2, () => { S.sky(g, [S.mixCol('#f08a3c', '#1c5a63', k), S.mixCol('#ffc46b', '#4fa08a', k), S.mixCol('#fff0b8', '#cfe8b0', k)]); S.glow(g, 760, 760, 420, 'rgba(255,245,190,.9)', 1 - k * .5); });
  S.layer(g, cam, .5, () => forest(v * .3 * (1 - k * .9), 1230, 1.6, 8, ['#2f7a5a', '#3a8a5f'], t)); S.layer(g, cam, 1, () => { S.rect(g, -500, 1290, 2100, 1200, 0, '#4a9b57', 10); track(1330, 0, { rail: S.mixCol('#cfd6e0', '#b5673a', k) });
    S.alpha(g, 1 - k, () => { const x = L(-120, 560, out(seg(t, 0, g0 + .3))); logs(x - 440, 1330, .95, t); loco(x, 1330, 1.05, t); });
    for (let i = 0; i < 9; i++) { const q = back(seg(t, g0 + .3 + i * .08, g0 + .7 + i * .08)); if (q > 0) S.at(g, 40 + i * 128, 1362 + (i % 2) * 14, q * 1.2, 0, () => { for (const a of [-.7, -.25, .25, .7]) S.shape(g, () => { g.moveTo(-8, 0); g.quadraticCurveTo(a * 60 - 14, -60, a * 110, -92); g.quadraticCurveTo(a * 60 + 14, -44, 8, 0); }, i % 2 ? '#7ecb5f' : '#5db556', 6); }); }
    const p = out(seg(t, g0 + .5, g0 + 1)); if (p > 0) S.person(g, L(1300, 770, p), 1190, .95, 'maya', { t, seed: 5, exp: S.mix('think', 'shock', seg(t, 3.6, 4)), look: [-.7, .4], hat: 'sun', L: [-130, 40], R: [110, 200], legs: 'stand' });
    S.at(g, 330, 1010, back(seg(t, 3.3, 3.65)), Math.sin(t * 4) * .06, () => S.text(g, '?', 0, 0, { size: 330, col: '#ffd23f' })); });
  S.stamp(g, 'ട്രെയിനില്ല', 340, 850, t < 3.25 ? t : 0, g0 + .55, { size: 88, col: '#e5383b' }); S.finish(g, t, { vig: .3 }); };
