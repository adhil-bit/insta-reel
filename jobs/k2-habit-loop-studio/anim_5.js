const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #32', RAH = { wear: { top: '#ff8f2e', top2: '#d86d14' } };
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const bell = (x, y, s, t, on = 1) => S.at(g, x, y, s, Math.sin(t * 26) * .28 * on, () => { S.ell(g, 0, 62, 20, 18, '#e09a1a', 7); S.shape(g, () => { g.moveTo(-74, 50); g.quadraticCurveTo(-50, 20, -50, -20); g.bezierCurveTo(-46, -92, 46, -92, 50, -20); g.quadraticCurveTo(50, 20, 74, 50); g.closePath(); }, '#ffd23f', 9); S.ell(g, 0, -82, 13, 13, '#ffd23f', 7); });
const reel = (h, i, y) => { const cs = [['#ff6f59', '#ffc233'], ['#3f7be0', '#9be4f5'], ['#7a4fd0', '#ff9db0'], ['#2fa7a0', '#ffe59a']][((i % 4) + 4) % 4]; h.fillStyle = cs[0]; h.fillRect(-134, y, 268, 544); h.fillStyle = cs[1]; h.beginPath(); h.arc(0, y + 470, 210, 0, 7); h.fill(); const w = ['kid', 'uncle', 'maya', 'ammamma'][((i % 4) + 4) % 4]; S.person(h, 0, y + 340, .74, w, { t: performance ? i + y * .004 : 0, seed: i + 3, exp: 'laugh', L: [-190, -110], R: [190, -110] }); S.poly(h, [[-108, y + 500], [-108, y + 528], [-84, y + 514]], '#fff', 0); S.rect(h, -70, y + 506, 170, 14, 7, 'rgba(255,255,255,.85)', 0); };
const room = (cam, a, b, d) => S.layer(g, cam, .35, () => { S.sky(g, [a, b, d]); for (let i = 0; i < 9; i++) S.rect(g, -60 + i * 140, -200, 64, 2400, 0, 'rgba(255,255,255,.05)', 0); });
const sofa = (x, y, w, col, d2) => { S.rect(g, x, y, w, 640, 90, col, 10); S.rect(g, x + 50, y + 50, w / 2 - 60, 300, 50, d2, 0); S.rect(g, x + w / 2 + 10, y + 50, w / 2 - 60, 300, 50, d2, 0); };
window.renderFrame = t => {
  const cam = { x: 540, y: 1000, z: 1 + io(seg(t, 0, D)) * .07 };
  S.layer(g, cam, .25, () => { S.sky(g, ['#3aa9d0', '#93dcea', '#fff0c4']); S.ell(g, 850, 790, 80, 80, '#fff6c8', 0); S.cloud(g, 200 + t * 12, 760, .5, '#fff', 0); });
  S.layer(g, cam, .55, () => { for (let i = 0; i < 5; i++) S.tree(g, -20 + i * 270, 1340 + (i % 2) * 20, 1.25, i % 2 ? '#4fae63' : '#3f9b57', t); });
  S.layer(g, cam, 1, () => { S.rect(g, -400, 1345, 1900, 1300, 0, '#7cc36a', 10); S.poly(g, [[430, 1350], [650, 1350], [1000, 2400], [80, 2400]], '#f0cf8a', 9);
    S.person(g, 540, 1265 - Math.abs(Math.sin(t * 5)) * 14, .92, 'boy', { t, seed: 4, ...RAH, exp: 'laugh', look: [0, 0], legs: 'run', ph: t * 5, L: [-60 + Math.sin(t * 5) * 100, 170], R: [60 - Math.sin(t * 5) * 100, 170] }); });
  [['നഖം കടിക്കൽ?', 262, 925, .35, '#fff'], ['രാത്രി സ്ക്രോളിങ്?', 540, 750, .7, '#ffd23f'], ['വൈകി ഉറക്കം?', 822, 915, 1.05, '#ffc9cf']].forEach(([w, x, y, a, bg], i) => S.bubble(g, w, x, y + Math.sin(t * 2 + i * 2) * 8, seg(t, a, a + .3), { size: 54, bg, tx: [110, 0, -110][i], ty: 96, rot: (i - 1) * .03 }));
  S.finish(g, t, { badge: BADGE, vig: .2 });
};
