const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #32', RAH = { wear: { top: '#ff8f2e', top2: '#d86d14' } };
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const bell = (x, y, s, t, on = 1) => S.at(g, x, y, s, Math.sin(t * 26) * .28 * on, () => { S.ell(g, 0, 62, 20, 18, '#e09a1a', 7); S.shape(g, () => { g.moveTo(-74, 50); g.quadraticCurveTo(-50, 20, -50, -20); g.bezierCurveTo(-46, -92, 46, -92, 50, -20); g.quadraticCurveTo(50, 20, 74, 50); g.closePath(); }, '#ffd23f', 9); S.ell(g, 0, -82, 13, 13, '#ffd23f', 7); });
const reel = (h, i, y) => { const cs = [['#ff6f59', '#ffc233'], ['#3f7be0', '#9be4f5'], ['#7a4fd0', '#ff9db0'], ['#2fa7a0', '#ffe59a']][((i % 4) + 4) % 4]; h.fillStyle = cs[0]; h.fillRect(-134, y, 268, 544); h.fillStyle = cs[1]; h.beginPath(); h.arc(0, y + 470, 210, 0, 7); h.fill(); const w = ['kid', 'uncle', 'maya', 'ammamma'][((i % 4) + 4) % 4]; S.person(h, 0, y + 340, .74, w, { t: performance ? i + y * .004 : 0, seed: i + 3, exp: 'laugh', L: [-190, -110], R: [190, -110] }); S.poly(h, [[-108, y + 500], [-108, y + 528], [-84, y + 514]], '#fff', 0); S.rect(h, -70, y + 506, 170, 14, 7, 'rgba(255,255,255,.85)', 0); };
const room = (cam, a, b, d) => S.layer(g, cam, .35, () => { S.sky(g, [a, b, d]); for (let i = 0; i < 9; i++) S.rect(g, -60 + i * 140, -200, 64, 2400, 0, 'rgba(255,255,255,.05)', 0); });
const sofa = (x, y, w, col, d2) => { S.rect(g, x, y, w, 640, 90, col, 10); S.rect(g, x + 50, y + 50, w / 2 - 60, 300, 50, d2, 0); S.rect(g, x + w / 2 + 10, y + 50, w / 2 - 60, 300, 50, d2, 0); };
window.renderFrame = t => {
  const no = 3.75, cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .06 }, idx = t / 1.05, i0 = Math.floor(idx), f = io(Math.min(1, (idx - i0) / .3));
  S.layer(g, cam, .3, () => { S.sky(g, ['#ff5d73', '#ff8f6a', '#ffd08a']); S.rays(g, 330, 1050, 18, t * 6, 'rgba(255,255,255,.09)'); });
  S.layer(g, cam, 1, () => {
    S.phone(g, 330, 1040, 1.24, -.05, h => { reel(h, i0 - 1, -272 - f * 544); reel(h, i0, -272 + (1 - f) * 544); }, { bg: '#000' });
    const th = f < 1 ? Math.sin(f * Math.PI) : 0; S.hand(g, 470, 1400 - th * 150, -1.3, '#cf8f60');
    S.person(g, 805, 1270, 1.08, 'boy', { t: 1.2, seed: 4, ...RAH, exp: t > no ? 'wideawake' : S.mix('happy', 'laugh', th), look: [-1, .1 + th * .4], tilt: -.05, L: [-150, 240], R: [120, 260] });
    if (t > no - .4) for (const s2 of [-1, 1]) { g.save(); g.translate(805 + s2 * 43 - 14, 1270 - 141); g.beginPath(); for (let a = 0; a < 15; a += .3) { const q = a * 1.75; g.lineTo(Math.cos(a + t * 7) * q, Math.sin(a + t * 7) * q); } g.strokeStyle = '#7a2a8c'; g.lineWidth = 6; g.stroke(); g.restore(); }
    S.rect(g, 540, 1610, 900, 900, 80, '#7a2a6a', 10); S.rect(g, -300, 1690, 900, 900, 80, '#8f3a7c', 10);
  });
  for (let i = 0; i < 9; i++) { const u = (t - i * .55) / 1.5; if (u > 0 && u < 1) S.alpha(g, 1 - u, () => heart(560 + Math.sin(i * 2) * 60 + u * 70, 960 - u * 260, .8 + u * .5)); }
  const n = Math.min(99, Math.floor(1 + t * t * 1.6)); S.at(g, 800, 770, 1 + Math.max(0, .2 - (idx - i0)) * 1, -.04, () => { S.rect(g, -150, -70, 300, 140, 40, '#fff', 9); S.text(g, 'റീൽ ' + n, 0, 6, { size: 78, col: INK, stroke: 0 }); });
  S.stamp(g, 'തീരുമാനിച്ചതല്ല!', 540, 1365, t, no, { size: 84 });
  S.finish(g, t, { badge: BADGE, vig: .24 });
};
