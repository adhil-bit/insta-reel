const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #32', RAH = { wear: { top: '#ff8f2e', top2: '#d86d14' } };
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const bell = (x, y, s, t, on = 1) => S.at(g, x, y, s, Math.sin(t * 26) * .28 * on, () => { S.ell(g, 0, 62, 20, 18, '#e09a1a', 7); S.shape(g, () => { g.moveTo(-74, 50); g.quadraticCurveTo(-50, 20, -50, -20); g.bezierCurveTo(-46, -92, 46, -92, 50, -20); g.quadraticCurveTo(50, 20, 74, 50); g.closePath(); }, '#ffd23f', 9); S.ell(g, 0, -82, 13, 13, '#ffd23f', 7); });
const reel = (h, i, y) => { const cs = [['#ff6f59', '#ffc233'], ['#3f7be0', '#9be4f5'], ['#7a4fd0', '#ff9db0'], ['#2fa7a0', '#ffe59a']][((i % 4) + 4) % 4]; h.fillStyle = cs[0]; h.fillRect(-134, y, 268, 544); h.fillStyle = cs[1]; h.beginPath(); h.arc(0, y + 470, 210, 0, 7); h.fill(); const w = ['kid', 'uncle', 'maya', 'ammamma'][((i % 4) + 4) % 4]; S.person(h, 0, y + 340, .74, w, { t: performance ? i + y * .004 : 0, seed: i + 3, exp: 'laugh', L: [-190, -110], R: [190, -110] }); S.poly(h, [[-108, y + 500], [-108, y + 528], [-84, y + 514]], '#fff', 0); S.rect(h, -70, y + 506, 170, 14, 7, 'rgba(255,255,255,.85)', 0); };
const room = (cam, a, b, d) => S.layer(g, cam, .35, () => { S.sky(g, [a, b, d]); for (let i = 0; i < 9; i++) S.rect(g, -60 + i * 140, -200, 64, 2400, 0, 'rgba(255,255,255,.05)', 0); });
const sofa = (x, y, w, col, d2) => { S.rect(g, x, y, w, 640, 90, col, 10); S.rect(g, x + 50, y + 50, w / 2 - 60, 300, 50, d2, 0); S.rect(g, x + w / 2 + 10, y + 50, w / 2 - 60, 300, 50, d2, 0); };
window.renderFrame = t => {
  const why = 1.1, tw = 2.9, late = io(seg(t, tw, D)), cam = { x: 540, y: 1010, z: 1.03 + io(seg(t, 0, D)) * .1 }; room(cam, S.mixCol('#ff9a5a', '#1f2358', late), S.mixCol('#ffbf7a', '#34386f', late), S.mixCol('#ffe0a8', '#5a4f8c', late));
  S.layer(g, cam, .5, () => { S.clock(g, 880, 830, 100, 7 + late * .334); if (late > 0) S.at(g, 850, 985, back(seg(t, tw + .5, tw + .8)), 0, () => S.text(g, '+20 മിനിറ്റ്', 0, 0, { size: 58, col: '#ffd23f' })); S.rect(g, 80, 760, 210, 260, 14, '#fff3d9', 9); S.house(g, 185, 1000, .24); });
  S.layer(g, cam, 1, () => {
    sofa(120, 1180, 840, '#2f8f83', '#267568'); S.glow(g, 540, 1420, 480, 'rgba(120,220,255,.6)', .3 + late * .6);
    const e = t < why ? 'calm' : t < tw ? S.mix('think', 'shock', seg(t, why, why + .2) * .5) : S.mix('calm', 'tired', late);
    S.person(g, 540, 1220, 1.35, 'boy', { t, seed: 4, ...RAH, exp: e, look: t < why ? [0, .8] : t < tw ? [Math.sin(t * 4) * .6, -.8] : [Math.sin(t * 5) * .15, 1], tilt: t > why && t < tw ? .12 : late * .05, L: [-56, 222], R: [64, 226], frontArms: 1, under: `rgba(120,225,255,${.35 + late * .5})` });
    S.rect(g, 150, 1690, 780, 900, 60, '#267568', 10);
    S.phoneBack(g, 545, 1530, 1.65, .02); S.rect(g, 60, 1500, 170, 500, 70, '#3fa99a', 10); S.rect(g, 850, 1500, 170, 500, 70, '#3fa99a', 10);
    if (t > tw) for (let i = 0; i < 6; i++) { const u = (t * .85 + i / 6) % 1; S.alpha(g, Math.min(1, (1 - u) * 2) * late, () => S.at(g, 545 + Math.sin(i * 2.6) * 300 * u, 1480 - u * 560, .5 + u * .5, Math.sin(i + t) * .2, () => { S.rect(g, -50, -80, 100, 160, 16, ['#ff6f59', '#3f7be0', '#7a4fd0', '#2fa7a0'][i % 4], 8); S.poly(g, [[-16, -24], [-16, 24], [24, 0]], '#fff', 0); })); }
  });
  const k = seg(t, why, why + .3) * (1 - seg(t, tw - .2, tw)); if (k > 0) for (const [x, y, z, r] of [[300, 900, 200, -.2], [790, 960, 150, .2], [540, 790, 130, 0]]) S.at(g, x, y + Math.sin(t * 5 + x) * 10, back(k), r, () => S.text(g, '?', 0, 0, { size: z, col: '#ffd23f' }));
  S.finish(g, t, { vig: .3 + late * .16 });
};
