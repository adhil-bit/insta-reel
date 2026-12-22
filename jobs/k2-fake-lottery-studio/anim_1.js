const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #33', SAJ = { wear: { top: '#4fae63', top2: '#378a4c' } };
const rosette = (x, y, s, t) => S.at(g, x, y, s, 0, () => { for (const d of [-1, 1]) S.poly(g, [[d * 14, 40], [d * 70, 150], [d * 38, 142], [d * 22, 172], [d * -10, 60]], '#e5383b', 7); const p = []; for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283, r = i % 2 ? 84 : 98; p.push([Math.cos(a) * r, Math.sin(a) * r]); } S.poly(g, p, '#ffc233', 8); S.ell(g, 0, 0, 64, 64, '#ffe59a', 6); S.star5(g, 0, 0, 40, '#e09a1a', 5); });
const notes = (x, y, s, n) => S.at(g, x, y, s, 0, () => { for (let i = 0; i < n; i++) { S.rect(g, -80 + (i % 2) * 8, -40 - i * 26, 160, 62, 8, '#8fd6a0', 7); if (i === n - 1) S.text(g, '₹', 4, -8 - i * 26, { size: 46, col: '#1d6b3f', stroke: 0 }); } });
const crook = (x, y, s, t, o = {}) => S.person(g, x, y, s, { skin: '#c08a5e', dark: '#99683f', hair: '#1c1430', hs: 'short', top: '#4a3a6e', top2: '#33264f', legs: '#2a1f44' }, { t, seed: 7, exp: 'smug', sleeve: 1, ...o, hat: 'mask' });
const H0 = S.hat; S.hat = (h, k, dx) => { if (k !== 'mask') return H0(h, k, dx); h.save(); h.translate(dx, 0); S.shape(h, () => { h.moveTo(-98, -34); h.quadraticCurveTo(0, -58, 98, -34); h.quadraticCurveTo(100, 20, 66, 40); h.quadraticCurveTo(30, 46, 0, 22); h.quadraticCurveTo(-30, 46, -66, 40); h.quadraticCurveTo(-100, 20, -98, -34); }, '#1c1430', 6); for (const d of [-1, 1]) { S.ell(h, d * 40, 2, 25, 17, '#fff', 0, INK, d * .12); S.ell(h, d * 40 - 6, 4, 9, 11, INK, 0); } h.restore(); };
window.renderFrame = t => {
  const a = 1.35, b = 2.35, all = 3.8, k1 = io(seg(t, a - .3, a + .1)), k2 = io(seg(t, b - .3, b + .1)), k3 = io(seg(t, all - .3, all + .1)), cam = { x: 540, y: 1000, z: 1.03 + io(seg(t, 0, D)) * .05 };
  S.layer(g, cam, .25, () => { S.sky(g, ['#14507a', '#2f86ae', '#9ad4dc']); S.rays(g, 460, 1000, 16, t); });
  const letter = h => { S.rect(h, 130, 690, 620, 720, 22, '#fffaf0', 10); S.rect(h, 130, 690, 620, 92, 22, '#2f8f5f', 10); S.text(h, 'സമ്മാന അറിയിപ്പ്', 440, 740, { size: 52, stroke: 0 }); S.rect(h, 520, 830, 180, 210, 12, '#cfe3ee', 8); S.ell(h, 610, 906, 40, 44, '#8b99ad', 6); S.shape(h, () => { h.moveTo(536, 1036); h.quadraticCurveTo(546, 962, 610, 962); h.quadraticCurveTo(674, 962, 684, 1036); h.closePath(); }, '#5d6b86', 6); for (let i = 0; i < 5; i++) S.rect(h, 180, 1100 + i * 52, [500, 440, 510, 380, 260][i], 20, 10, '#d6cfe0', 0); };
  S.layer(g, cam, 1, () => {
    S.at(g, 0, (1 - out(seg(t, .1, .6))) * 1000, 1, 0, () => { letter(g); rosette(290, 920, .95, t); });
    S.person(g, 870, 1370, 1.0, 'man', { t, seed: 4, ...SAJ, exp: t > all ? 'shock' : 'think', look: [-1, -.4], L: [-190, 60], R: [120, 260], legs: 'stand' });
    const mx = L(L(700, 290, k1), 610, k2) + k3 * -180, my = L(L(1180, 920, k1), 930, k2) + k3 * 260; if (t > .6) S.magnify(g, mx, my, 150, -.6, h => { S.at(h, mx, my, 1.45, 0, () => { h.translate(-mx, -my); letter(h); rosette(290, 920, .95, t); }); });
  });
  S.tag(g, 'മുദ്ര', 215, 1130, seg(t, a + .1, a + .4) * (1 - seg(t, all - .2, all)), { size: 62 }); S.tag(g, 'ഫോട്ടോ', 610, 1150, seg(t, b + .1, b + .4) * (1 - seg(t, all - .2, all)), { size: 62 });
  S.stamp(g, 'ഒറിജിനൽ പോലെ!', 480, 1030, t, all + .1, { size: 78, col: '#2f8f5f' });
  S.finish(g, t, { badge: BADGE, vig: .28 });
};
