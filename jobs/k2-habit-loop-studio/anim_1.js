const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #32', RAH = { wear: { top: '#ff8f2e', top2: '#d86d14' } };
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const bell = (x, y, s, t, on = 1) => S.at(g, x, y, s, Math.sin(t * 26) * .28 * on, () => { S.ell(g, 0, 62, 20, 18, '#e09a1a', 7); S.shape(g, () => { g.moveTo(-74, 50); g.quadraticCurveTo(-50, 20, -50, -20); g.bezierCurveTo(-46, -92, 46, -92, 50, -20); g.quadraticCurveTo(50, 20, 74, 50); g.closePath(); }, '#ffd23f', 9); S.ell(g, 0, -82, 13, 13, '#ffd23f', 7); });
const reel = (h, i, y) => { const cs = [['#ff6f59', '#ffc233'], ['#3f7be0', '#9be4f5'], ['#7a4fd0', '#ff9db0'], ['#2fa7a0', '#ffe59a']][((i % 4) + 4) % 4]; h.fillStyle = cs[0]; h.fillRect(-134, y, 268, 544); h.fillStyle = cs[1]; h.beginPath(); h.arc(0, y + 470, 210, 0, 7); h.fill(); const w = ['kid', 'uncle', 'maya', 'ammamma'][((i % 4) + 4) % 4]; S.person(h, 0, y + 340, .74, w, { t: performance ? i + y * .004 : 0, seed: i + 3, exp: 'laugh', L: [-190, -110], R: [190, -110] }); S.poly(h, [[-108, y + 500], [-108, y + 528], [-84, y + 514]], '#fff', 0); S.rect(h, -70, y + 506, 170, 14, 7, 'rgba(255,255,255,.85)', 0); };
const room = (cam, a, b, d) => S.layer(g, cam, .35, () => { S.sky(g, [a, b, d]); for (let i = 0; i < 9; i++) S.rect(g, -60 + i * 140, -200, 64, 2400, 0, 'rgba(255,255,255,.05)', 0); });
const sofa = (x, y, w, col, d2) => { S.rect(g, x, y, w, 640, 90, col, 10); S.rect(g, x + 50, y + 50, w / 2 - 60, 300, 50, d2, 0); S.rect(g, x + w / 2 + 10, y + 50, w / 2 - 60, 300, 50, d2, 0); };
window.renderFrame = t => {
  const bore = 1.9, reach = 3.2, r = io(seg(t, reach, reach + .7)), ring = t < 1.7 ? 1 : (t > reach ? .6 : 0), cam = { x: 540, y: 1000, z: 1.02 + r * .08 }; room(cam, '#5a3f9a', '#8a62c4', '#c9a8ea');
  S.layer(g, cam, .5, () => { S.rect(g, 640, 700, 330, 330, 20, '#8fd8ee', 11); S.cloud(g, 700 + (t * 20) % 220, 830, .3, '#fff', 0); S.line(g, [[805, 700], [805, 1030]], INK, 9); });
  S.layer(g, cam, 1, () => {
    const mind = Math.max(0, Math.sin(t * 6)) * r;
    S.person(g, 270, 1130, 1.22, 'boy', { t, seed: 4, ...RAH, exp: t < bore ? S.mix('calm', 'shock', seg(t, .1, .3) * .5) : t < reach ? { bh: 2, bt: .2, lid: .55, mc: -.1, mo: .9 * Math.sin(seg(t, bore + .2, reach) * Math.PI), mw: 44 } : S.mix('calm', 'happy', r), look: t < bore ? [1, .5] : t < reach ? [-.2, -.6] : [1, .7], tilt: t > bore && t < reach ? -.1 : r * .06, L: [-110, 260], R: [130, 240] });
    S.rect(g, -300, 1450, 1700, 1100, 0, '#c4623c', 10); S.rect(g, -300, 1400, 1700, 66, 16, '#e58a5c', 10);
    const px = 800, py = 1365, jx = ring * Math.sin(t * 60) * 7; S.glow(g, px, py, 260, 'rgba(255,235,150,.8)', ring);
    S.at(g, px + jx, py, 1, 0, () => { S.poly(g, [[-120, 20], [110, 20], [150, -34], [-80, -34]], '#2b2140', 9); S.poly(g, [[-96, 8], [100, 8], [130, -24], [-66, -24]], ring ? '#ffe9a0' : '#5a5480', 0); });
    if (ring) for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; S.alpha(g, (1 - u) * ring, () => S.ell(g, px, py - 10, 110 + u * 190, 40 + u * 80, null, 9, '#fff')); } if (t < 1.8) bell(px, 1160 - Math.abs(Math.sin(t * 9)) * 16, 1.15, t);
    if (r > 0) { const hx = L(420, 700, r), hy = L(1320, 1325, r) - Math.sin(r * Math.PI) * 90; g.lineCap = 'round'; const p = [380, 1210, L(420, 560, r), L(1260, 1130, r), hx, hy]; S.curve(g, p, INK, 68); S.curve(g, p, '#cf8f60', 52); S.hand(g, hx + 8, hy, .3, '#cf8f60'); }
  });
  if (t < 1.8) S.bubble(g, 'ടിങ്!', 850, 965, seg(t, .1, .35), { size: 78, bg: '#ffd23f', tx: -30, ty: 110 }); 
  if (t > bore && t < reach) [0, 1, 2].forEach(i => S.at(g, 470 + i * 70, 800 - i * 66, back(seg(t, bore + .2 + i * .2, bore + .5 + i * .2)), 0, () => S.text(g, 'z', 0, 0, { size: 90 + i * 26 })));
  S.tag(g, 'കൈ തനിയെ!', 650, 1030, seg(t, reach + .45, reach + .75), { size: 72, rot: -.05 });
  S.finish(g, t, { badge: BADGE, vig: .26 });
};
