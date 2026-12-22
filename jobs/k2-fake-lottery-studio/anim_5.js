const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #33', SAJ = { wear: { top: '#4fae63', top2: '#378a4c' } };
const rosette = (x, y, s, t) => S.at(g, x, y, s, 0, () => { for (const d of [-1, 1]) S.poly(g, [[d * 14, 40], [d * 70, 150], [d * 38, 142], [d * 22, 172], [d * -10, 60]], '#e5383b', 7); const p = []; for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283, r = i % 2 ? 84 : 98; p.push([Math.cos(a) * r, Math.sin(a) * r]); } S.poly(g, p, '#ffc233', 8); S.ell(g, 0, 0, 64, 64, '#ffe59a', 6); S.star5(g, 0, 0, 40, '#e09a1a', 5); });
const notes = (x, y, s, n) => S.at(g, x, y, s, 0, () => { for (let i = 0; i < n; i++) { S.rect(g, -80 + (i % 2) * 8, -40 - i * 26, 160, 62, 8, '#8fd6a0', 7); if (i === n - 1) S.text(g, '₹', 4, -8 - i * 26, { size: 46, col: '#1d6b3f', stroke: 0 }); } });
const crook = (x, y, s, t, o = {}) => S.person(g, x, y, s, { skin: '#c08a5e', dark: '#99683f', hair: '#1c1430', hs: 'short', top: '#4a3a6e', top2: '#33264f', legs: '#2a1f44' }, { t, seed: 7, exp: 'smug', sleeve: 1, ...o, hat: 'mask' });
const H0 = S.hat; S.hat = (h, k, dx) => { if (k !== 'mask') return H0(h, k, dx); h.save(); h.translate(dx, 0); S.shape(h, () => { h.moveTo(-98, -34); h.quadraticCurveTo(0, -58, 98, -34); h.quadraticCurveTo(100, 20, 66, 40); h.quadraticCurveTo(30, 46, 0, 22); h.quadraticCurveTo(-30, 46, -66, 40); h.quadraticCurveTo(-100, 20, -98, -34); }, '#1c1430', 6); for (const d of [-1, 1]) { S.ell(h, d * 40, 2, 25, 17, '#fff', 0, INK, d * .12); S.ell(h, d * 40 - 6, 4, 9, 11, INK, 0); } h.restore(); };
window.renderFrame = t => {
  const snd = .9, u = io(seg(t, snd, snd + .8)), got = t > snd + .75, cam = { x: 540, y: 1000, z: 1 + io(seg(t, 0, D)) * .07 };
  S.layer(g, cam, .25, () => { S.sky(g, ['#ff8d7a', '#ffb98a', '#ffe6b0']); S.ell(g, 300, 800, 90, 90, '#fff3c0', 0); });
  S.layer(g, cam, .55, () => { S.palm(g, 60, 1330, 480, 50, t); S.house(g, 770, 1330, 1.0); });
  S.layer(g, cam, 1, () => { S.rect(g, -400, 1330, 1900, 1300, 0, '#7cc36a', 10);
    S.person(g, 220, 1290, 1.02, 'man', { t, seed: 4, ...SAJ, exp: 'happy', look: [.9, -.2], L: [-120, 260], R: [160, 60], legs: 'stand', prop: h => S.phoneBack(h, 172, 10, .9, .2) });
    S.person(g, 640, 1330, .92, 'ammamma', { t, seed: 5, exp: got ? 'laugh' : 'calm', look: [-.6, 0], legs: 'stand', L: [-120, 250], R: [110, 250] }); S.person(g, 890, 1300, .96, 'appuppan', { t, seed: 6, exp: got ? 'happy' : 'calm', look: [-.6, .2], legs: 'stand', L: [-60, 200], R: [70, 206], frontArms: 1 }); S.phoneBack(g, 895, 1492, .95, 0);
    for (let i = 0; i < 3; i++) { const v = io(seg(t, snd + i * .28, snd + .8 + i * .28)); if (v > 0 && v < 1) { const x = L(390, 880, v), y = L(1290, 1380, v) - Math.sin(v * Math.PI) * 420; S.at(g, x, y, .95, L(-.7, .8, v), () => { S.poly(g, [[-70, 10], [80, -40], [10, 60], [-8, 24]], '#fff', 8); S.line(g, [[-8, 24], [80, -40]], INK, 6); }); } } });
  if (got) S.bubble(g, 'നന്ദി മോനേ!', 700, 800, seg(t, snd + .85, snd + 1.15), { size: 74, bg: '#ffd23f', tx: 60, ty: 190 });
  S.finish(g, t, { badge: BADGE, vig: .22 });
};
