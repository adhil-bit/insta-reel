const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #31';
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const pot = (x, y, s, r = 0) => S.at(g, x, y, s, r, () => { S.shape(g, () => { g.moveTo(-50, -190); g.bezierCurveTo(-190, -170, -170, 10, -70, 14); g.lineTo(70, 14); g.bezierCurveTo(170, 10, 190, -170, 50, -190); g.closePath(); }, '#c4623c', 9); S.ell(g, 0, -192, 56, 20, '#a34c2c', 8); S.rect(g, -34, -198, 68, 11, 5, INK, 0); g.globalAlpha = .3; S.ell(g, -74, -120, 22, 44, '#fff', 0, INK, .3); g.globalAlpha = 1; for (let i = 0; i < 6; i++) S.ell(g, -100 + i * 40, -70, 8, 8, '#ffd98a', 0); });
const lantern = (x, y, r, t) => { S.line(g, [[x, y - 500], [x, y - r]], INK, 5); S.glow(g, x, y, r * 3, 'rgba(255,210,110,.9)', .75 + .25 * Math.sin(t * 3 + x)); S.star5(g, x, y, r, '#ff5d5d', 8, Math.sin(t * 1.2 + x) * .06); S.star5(g, x, y, r * .55, '#ffe08a', 0, Math.sin(t * 1.2 + x) * .06); };
const night = (cam, t) => { S.layer(g, cam, .2, () => { S.sky(g, ['#14164a', '#2c2f7c', '#5a4a9c']); S.stars(g, t, 44, 5, -100, 200, 1300, 1000); }); };
const shawl = h => { S.shape(h, () => { h.moveTo(-60, 6); h.bezierCurveTo(-150, 20, -170, 90, -160, 250); h.lineTo(-40, 330); h.quadraticCurveTo(-24, 160, 0, 90); h.quadraticCurveTo(24, 160, 40, 330); h.lineTo(160, 250); h.bezierCurveTo(170, 90, 150, 20, 60, 6); h.quadraticCurveTo(0, 70, -60, 6); }, '#e5383b', 8); for (let i = 0; i < 4; i++) for (const d of [-1, 1]) S.ell(h, d * (104 - i * 8), 90 + i * 52, 9, 9, '#ffd23f', 0); for (let i = 0; i < 5; i++) for (const d of [-1, 1]) S.line(h, [[d * (50 + i * 24), 322 - i * 14], [d * (50 + i * 24), 348 - i * 14]], '#ffd23f', 6); };
window.renderFrame = t => {
  const wrap = 2.3, joy = 4.25;
  const k = io(seg(t, wrap - .1, wrap + .5)), cam = { x: 540, y: 1010, z: 1.02 + io(seg(t, wrap, D)) * .1 };
  S.layer(g, cam, .3, () => { S.sky(g, ['#6b2a4a', '#a8485a', '#e88a62']); for (let i = 0; i < 9; i++) S.rect(g, -60 + i * 140, -200, 66, 2400, 0, 'rgba(255,255,255,.05)', 0); });
  S.layer(g, cam, .6, () => { S.rect(g, 90, 720, 270, 330, 20, '#1d2260', 11); S.stars(g, t, 14, 3, 100, 730, 250, 300); S.line(g, [[225, 720], [225, 1050]], INK, 9); S.line(g, [[90, 885], [360, 885]], INK, 9); S.lights(g, -80, 640, 1160, 640, 60, 12, t); lantern(880, 800, 78, t); });
  S.layer(g, cam, 1, () => {
    S.glow(g, 540, 1200, 700, 'rgba(255,200,120,.45)', .8);
    // armchair + ammamma
    S.rect(g, 440, 1000, 620, 760, 110, '#2f8f83', 10); S.person(g, 740, 1205, 1.16, 'ammamma', { t, seed: 5, exp: t < wrap ? S.mix('calm', 'shock', seg(t, 1.5, 1.8)) : S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 4)), look: [-.8, .3], tilt: Math.sin(t * 1.6) * .04 * k, L: [-96, 236], R: [96, 236], frontArms: 1, prop: h => { if (k > 0) { h.save(); h.globalAlpha = Math.min(1, k * 2); h.translate(0, (1 - k) * -170); shawl(h); h.restore(); } } });
    S.rect(g, 400, 1450, 130, 420, 60, '#3fa99a', 10); S.rect(g, 960, 1450, 130, 420, 60, '#3fa99a', 10);
    // kid arrives
    const x = L(-160, 235, out(seg(t, 0, 1.1))), run = t < 1.1;
    S.person(g, x, 1290 - (t > joy ? Math.abs(Math.sin(t * 7)) * 34 : 0), 1.02, 'kid', { t, seed: 3, exp: t > joy ? 'laugh' : 'happy', look: [.9, -.15], legs: run ? 'run' : 'stand', ph: t * 9, L: t > joy ? [-200, -120] : [L(-60, 120, 1 - k), L(250, 120, 1 - k)], R: t > joy ? [200, -120] : [L(130, 170, 1 - k), L(250, 110, 1 - k)], prop: h => { if (k < .3) { S.rect(h, 40, 30, 220, 120, 22, '#e5383b', 8); for (let i = 0; i < 4; i++) S.ell(h, 76 + i * 50, 90, 9, 9, '#ffd23f', 0); } } });
    S.shape(g, () => { g.moveTo(-300, 1840); g.lineTo(1500, 1840); g.lineTo(1500, 2600); g.lineTo(-300, 2600); }, '#7a3b4a', 9);
  });
  for (let i = 0; i < 8; i++) { const u = (t - joy - i * .2) / 1.6; if (u > 0 && u < 1) S.alpha(g, 1 - u, () => heart(240 + Math.sin(i * 2.3) * 170 + Math.sin(t * 3 + i) * 14, 1080 - u * 330, .8 + (i % 3) * .3, i % 2 ? '#ff4d6d' : '#ffd23f')); }
  S.finish(g, t, { badge: BADGE, vig: .34 });
};
