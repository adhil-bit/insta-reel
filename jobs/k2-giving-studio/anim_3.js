const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #31';
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const pot = (x, y, s, r = 0) => S.at(g, x, y, s, r, () => { S.shape(g, () => { g.moveTo(-50, -190); g.bezierCurveTo(-190, -170, -170, 10, -70, 14); g.lineTo(70, 14); g.bezierCurveTo(170, 10, 190, -170, 50, -190); g.closePath(); }, '#c4623c', 9); S.ell(g, 0, -192, 56, 20, '#a34c2c', 8); S.rect(g, -34, -198, 68, 11, 5, INK, 0); g.globalAlpha = .3; S.ell(g, -74, -120, 22, 44, '#fff', 0, INK, .3); g.globalAlpha = 1; for (let i = 0; i < 6; i++) S.ell(g, -100 + i * 40, -70, 8, 8, '#ffd98a', 0); });
const lantern = (x, y, r, t) => { S.line(g, [[x, y - 500], [x, y - r]], INK, 5); S.glow(g, x, y, r * 3, 'rgba(255,210,110,.9)', .75 + .25 * Math.sin(t * 3 + x)); S.star5(g, x, y, r, '#ff5d5d', 8, Math.sin(t * 1.2 + x) * .06); S.star5(g, x, y, r * .55, '#ffe08a', 0, Math.sin(t * 1.2 + x) * .06); };
const night = (cam, t) => { S.layer(g, cam, .2, () => { S.sky(g, ['#14164a', '#2c2f7c', '#5a4a9c']); S.stars(g, t, 44, 5, -100, 200, 1300, 1000); }); };
const shawl = h => { S.shape(h, () => { h.moveTo(-60, 6); h.bezierCurveTo(-150, 20, -170, 90, -160, 250); h.lineTo(-40, 330); h.quadraticCurveTo(-24, 160, 0, 90); h.quadraticCurveTo(24, 160, 40, 330); h.lineTo(160, 250); h.bezierCurveTo(170, 90, 150, 20, 60, 6); h.quadraticCurveTo(0, 70, -60, 6); }, '#e5383b', 8); for (let i = 0; i < 4; i++) for (const d of [-1, 1]) S.ell(h, d * (104 - i * 8), 90 + i * 52, 9, 9, '#ffd23f', 0); for (let i = 0; i < 5; i++) for (const d of [-1, 1]) S.line(h, [[d * (50 + i * 24), 322 - i * 14], [d * (50 + i * 24), 348 - i * 14]], '#ffd23f', 6); };
const env = (x, y, k, t) => S.at(g, x, y, back(k), Math.sin(t * 3 + x) * .05, () => { S.rect(g, -70, -92, 140, 80, 8, '#8fd6a0', 7); S.text(g, '$', 0, -54, { size: 54, col: '#1d6b3f', stroke: 0 }); S.rect(g, -96, -60, 192, 126, 12, '#fff3d9', 8); S.poly(g, [[-96, -52], [0, 24], [96, -52]], null, 7, INK, false); });
window.renderFrame = t => {
  const give = 2.0, me = 3.7, oth = 5.7, cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .05 };
  S.layer(g, cam, .3, () => { S.sky(g, ['#f4793b', '#ffa35c', '#ffd49a']); g.save(); g.beginPath(); g.rect(540, -600, 1400, 3400); g.clip(); S.sky(g, ['#176f86', '#2c9ea0', '#9adbb8']); g.restore(); S.line(g, [[540, -400], [540, 2400]], '#fff', 14, [40, 30]); });
  S.layer(g, cam, 1, () => {
    const a = seg(t, me, me + .4), b = seg(t, oth, oth + .4);
    S.person(g, 262, 1210, 1.06, 'man', { t, seed: 4, wear: { top: '#7a4fd0', top2: '#5d38ad' }, exp: t < give ? 'calm' : t < me ? S.mix('calm', 'happy', seg(t, give, give + .3)) : 'smug', look: [t > me ? .7 : 0, t > me ? -.2 : .5], R: [L(120, 176, a), L(220, 28, a)], rotR: -1.2 * a, L: [-120, 260], legs: 'stand' });
    S.person(g, 730, 1230, 1.02, 'anu', { t, seed: 2, wear: { top: '#ffc233', top2: '#dd9b1c', legs: '#7a3a62' }, exp: t < give ? 'calm' : 'happy', look: [t > oth ? 1 : 0, t > oth ? .4 : .5], R: [L(116, 196, b), L(220, 150, b)], L: [L(-116, 40, b), L(260, 200, b)], legs: 'stand' });
    if (a > 0) S.at(g, 455, 1140, back(a), .1, () => { S.poly(g, [[-34, 0], [34, 0], [0, 120]], '#e8a55a', 8); S.ell(g, 0, -20, 44, 40, '#ff9db0', 8); S.ell(g, -6, -66, 34, 32, '#fff3d9', 8); S.ell(g, 0, -104, 12, 12, '#e5383b', 6); });
    if (b > 0) { S.person(g, L(1300, 975, out(b)), 1360, .78, 'kid', { t, seed: 7, exp: 'laugh', look: [-.8, -.2], L: [-130, 110], R: [-40, 160], legs: 'stand', wear: { top: '#5fd38d', top2: '#3ba866' } }); S.gift(g, 905, 1440, .72 * back(b)); }
    S.shape(g, () => { g.moveTo(-300, 1900); g.lineTo(1500, 1900); g.lineTo(1500, 2600); g.lineTo(-300, 2600); }, 'rgba(30,12,40,.25)', 0);
  });
  if (t < me + .1) env(262, L(560, 1420, io(seg(t, give - .3, give + .4))), seg(t, give - .3, give), t); if (t < oth + .1) env(730, L(560, 1430, io(seg(t, give - .1, give + .6))), seg(t, give - .1, give + .2), t);
  S.tag(g, '2008', 540, 740, seg(t, .75, 1.05) * (1 - seg(t, me - .3, me - .05)), { size: 110 });
  S.tag(g, 'എനിക്ക്', 262, 800, seg(t, me, me + .3), { size: 70, bg: '#fff' }); S.tag(g, 'മറ്റൊരാൾക്ക്', 790, 800, seg(t, oth, oth + .3), { size: 66 });
  S.finish(g, t, { badge: BADGE, vig: .24 });
};
