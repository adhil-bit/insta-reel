const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #33', SAJ = { wear: { top: '#4fae63', top2: '#378a4c' } };
const rosette = (x, y, s, t) => S.at(g, x, y, s, 0, () => { for (const d of [-1, 1]) S.poly(g, [[d * 14, 40], [d * 70, 150], [d * 38, 142], [d * 22, 172], [d * -10, 60]], '#e5383b', 7); const p = []; for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283, r = i % 2 ? 84 : 98; p.push([Math.cos(a) * r, Math.sin(a) * r]); } S.poly(g, p, '#ffc233', 8); S.ell(g, 0, 0, 64, 64, '#ffe59a', 6); S.star5(g, 0, 0, 40, '#e09a1a', 5); });
const notes = (x, y, s, n) => S.at(g, x, y, s, 0, () => { for (let i = 0; i < n; i++) { S.rect(g, -80 + (i % 2) * 8, -40 - i * 26, 160, 62, 8, '#8fd6a0', 7); if (i === n - 1) S.text(g, '₹', 4, -8 - i * 26, { size: 46, col: '#1d6b3f', stroke: 0 }); } });
const crook = (x, y, s, t, o = {}) => S.person(g, x, y, s, { skin: '#c08a5e', dark: '#99683f', hair: '#1c1430', hs: 'short', top: '#4a3a6e', top2: '#33264f', legs: '#2a1f44' }, { t, seed: 7, exp: 'smug', sleeve: 1, ...o, hat: 'mask' });
const H0 = S.hat; S.hat = (h, k, dx) => { if (k !== 'mask') return H0(h, k, dx); h.save(); h.translate(dx, 0); S.shape(h, () => { h.moveTo(-98, -34); h.quadraticCurveTo(0, -58, 98, -34); h.quadraticCurveTo(100, 20, 66, 40); h.quadraticCurveTo(30, 46, 0, 22); h.quadraticCurveTo(-30, 46, -66, 40); h.quadraticCurveTo(-100, 20, -98, -34); }, '#1c1430', 6); for (const d of [-1, 1]) { S.ell(h, d * 40, 2, 25, 17, '#fff', 0, INK, d * .12); S.ell(h, d * 40 - 6, 4, 9, 11, INK, 0); } h.restore(); };
window.renderFrame = t => {
  const tax = 1.35, now = 3.4, can = 4.55, pull = io(seg(t, tax + .5, now + .3)), pan = io(seg(t, now, D)), cam = { x: 540, y: 1000, z: 1.02 + pan * .05 };
  S.layer(g, cam, .25, () => { S.sky(g, [S.mixCol('#57245f', '#7a1230', pan), S.mixCol('#93407c', '#c22f3c', pan), S.mixCol('#e08a9a', '#ff8f6a', pan)]); S.rays(g, 540, 900, 16, t * (1 + pan * 5), 'rgba(255,255,255,.07)'); });
  S.layer(g, cam, 1, () => {
    crook(250, 1190, 1.12, t, { look: [.8, .2], tilt: Math.sin(t * 2) * .04, L: [-110, 250], R: [170, 40 - pull * 40] });
    S.rect(g, -300, 1480, 760, 1100, 30, '#3a2a5c', 10); S.rect(g, 90, 1330, 250, 160, 16, '#6f6390', 9); S.glow(g, 210, 1330, 240, 'rgba(140,255,190,.45)');
    S.person(g, 850, 1290, 1.02, 'man', { t, seed: 4, ...SAJ, exp: t < now ? 'worry' : S.mix('shock', 'worry', .5 + .5 * Math.sin(t * 6)), look: [-.8, .5], sweat: t > now, L: [-120, 220], R: [120, 240], frontArms: 1 });
    S.at(g, 800, 1500, 1, .05, () => { S.rect(g, -120, -60, 240, 150, 24, '#8a4a2e', 10); S.rect(g, -120, -60, 240, 40, 20, '#a5623f', 8); });
    // fishing line from the crook steals the notes
    const hx = L(770, 520, pull), hy = L(1440, 1010, pull) + Math.sin(t * 6) * 8; S.line(g, [[440, 1240 - pull * 45], [560, 830]], INK, 18); S.line(g, [[440, 1240 - pull * 45], [560, 830]], '#c98a4a', 9); S.line(g, [[560, 830], [hx, hy - 60]], '#fff', 6); S.curve(g, [hx, hy - 60, hx, hy + 20, hx + 34, hy + 18, hx + 34, hy - 14], INK, 13); if (t > tax + .3) S.at(g, 0, 0, 1, 0, () => notes(hx + 10, hy + 60, .95, 3));
    S.rect(g, 520, 1590, 900, 1000, 40, '#7a3a4c', 10);
  });
  S.at(g, 770, 745, back(seg(t, tax, tax + .3)) * (1 - seg(t, now - .2, now)), -.03, () => S.text(g, '₹10,000', 0, 0, { size: 140, col: '#ffd23f' }));
  const q = seg(t, now, now + .3); if (q > 0) { const jt = Math.sin(t * 50) * 5 * pan; S.at(g, 790 + jt, 815, back(q), 0, () => { S.ell(g, 0, 0, 140, 140, '#fff', 13); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 118, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - seg(t, now + .2, D - .2))); g.closePath(); g.fillStyle = '#ff4d5e'; g.fill(); S.ell(g, 0, 0, 16, 16, INK, 0); S.rect(g, -26, -176, 52, 34, 8, '#ffd23f', 8); }); S.tag(g, 'ഇന്ന് തന്നെ!', 330, 780, q, { size: 82, rot: -.05 }); }
  S.stamp(g, 'റദ്ദാകും!', 480, 1310, t, can + .3, { size: 96 });
  S.finish(g, t, { badge: BADGE, vig: .34 });
};
