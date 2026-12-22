const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const BADGE = 'സത്യം #32', RAH = { wear: { top: '#ff8f2e', top2: '#d86d14' } };
const heart = (x, y, s, col = '#ff4d6d') => S.at(g, x, y, s, 0, () => S.shape(g, () => { g.moveTo(0, 34); g.bezierCurveTo(-64, -6, -44, -56, 0, -24); g.bezierCurveTo(44, -56, 64, -6, 0, 34); }, col, 7));
const bell = (x, y, s, t, on = 1) => S.at(g, x, y, s, Math.sin(t * 26) * .28 * on, () => { S.ell(g, 0, 62, 20, 18, '#e09a1a', 7); S.shape(g, () => { g.moveTo(-74, 50); g.quadraticCurveTo(-50, 20, -50, -20); g.bezierCurveTo(-46, -92, 46, -92, 50, -20); g.quadraticCurveTo(50, 20, 74, 50); g.closePath(); }, '#ffd23f', 9); S.ell(g, 0, -82, 13, 13, '#ffd23f', 7); });
const reel = (h, i, y) => { const cs = [['#ff6f59', '#ffc233'], ['#3f7be0', '#9be4f5'], ['#7a4fd0', '#ff9db0'], ['#2fa7a0', '#ffe59a']][((i % 4) + 4) % 4]; h.fillStyle = cs[0]; h.fillRect(-134, y, 268, 544); h.fillStyle = cs[1]; h.beginPath(); h.arc(0, y + 470, 210, 0, 7); h.fill(); const w = ['kid', 'uncle', 'maya', 'ammamma'][((i % 4) + 4) % 4]; S.person(h, 0, y + 340, .74, w, { t: performance ? i + y * .004 : 0, seed: i + 3, exp: 'laugh', L: [-190, -110], R: [190, -110] }); S.poly(h, [[-108, y + 500], [-108, y + 528], [-84, y + 514]], '#fff', 0); S.rect(h, -70, y + 506, 170, 14, 7, 'rgba(255,255,255,.85)', 0); };
const room = (cam, a, b, d) => S.layer(g, cam, .35, () => { S.sky(g, [a, b, d]); for (let i = 0; i < 9; i++) S.rect(g, -60 + i * 140, -200, 64, 2400, 0, 'rgba(255,255,255,.05)', 0); });
const sofa = (x, y, w, col, d2) => { S.rect(g, x, y, w, 640, 90, col, 10); S.rect(g, x + 50, y + 50, w / 2 - 60, 300, 50, d2, 0); S.rect(g, x + w / 2 + 10, y + 50, w / 2 - 60, 300, 50, d2, 0); };
window.renderFrame = t => {
  const n1 = 1.4, n2 = 2.1, n3 = 2.8, sw = 5.6, X = 540, Y = 1045, R = 255, cam = { x: 540, y: 1000, z: 1.02 + io(seg(t, 0, D)) * .05 }, chg = back(seg(t, sw, sw + .4));
  S.layer(g, cam, .3, () => { S.sky(g, [S.mixCol('#3a2a86', '#0f7f74', seg(t, sw, sw + .6)), S.mixCol('#6a4fc0', '#2fb09a', seg(t, sw, sw + .6)), S.mixCol('#b9a0ee', '#c9efb8', seg(t, sw, sw + .6))]); S.rays(g, X, Y, 18, t * 2); });
  S.layer(g, cam, 1, () => {
    S.ell(g, X, Y, R, R, null, 54); S.ell(g, X, Y, R, R, null, 36, '#fff'); g.save(); g.setLineDash([30, 34]); g.lineDashOffset = -t * 170; S.ell(g, X, Y, R, R, null, 14, t > sw ? '#2fa7a0' : '#ff6f59'); g.restore();
    const P = a => [X + Math.cos(a) * R, Y + Math.sin(a) * R], nd = (a, t0, col, lab, ly, fn) => { const k = back(seg(t, t0, t0 + .35)), [x, y] = P(a); if (k <= 0) return; S.at(g, x, y, k, 0, () => { S.ell(g, 0, 0, 104, 104, col, 10); fn(); S.alpha(g, ly > 0 ? 1 - seg(t, sw + .4, sw + .7) : 1, () => S.text(g, lab, 0, ly, { size: 64 })); }); };
    const A = -Math.PI / 2;
    nd(A, n1, '#ffe59a', 'സൂചന', -142, () => bell(0, 0, .82, t, .5));
    nd(A + 2.094, n2, t > sw ? '#c9f5d9' : '#ffc9cf', 'പതിവ്', 146, () => { const f = Math.abs(1 - 2 * seg(t, sw, sw + .4)); S.at(g, 0, 0, [Math.max(.08, f), 1], 0, () => { if (t < sw + .2) { S.phoneBack(g, 0, 0, 1.02, .1); S.poly(g, [[-10, -14], [-10, 22], [20, 4]], '#ff6f59', 6); } else { for (const [x, y, c2] of [[-14, -22, '#3f7be0'], [14, 28, '#ff6f59']]) S.at(g, x, y, .92, -.05, () => { S.shape(g, () => { g.moveTo(-56, -24); g.quadraticCurveTo(-24, -10, -8, -26); g.quadraticCurveTo(24, 2, 60, 6); g.quadraticCurveTo(70, 24, 56, 26); g.lineTo(-56, 26); g.closePath(); }, c2, 7); S.line(g, [[-56, 26], [58, 26]], '#fff', 9); }); } }); });
    nd(A + 4.189, n3, '#c9f0ff', 'പ്രതിഫലം', 146, () => S.at(g, 0, 0, .72, 0, () => { S.ell(g, 0, 0, 86, 86, '#ffd23f', 9); S.ell(g, -28, -18, 9, 14, INK, 0); S.ell(g, 28, -18, 9, 14, INK, 0); S.shape(g, () => { g.moveTo(-44, 16); g.quadraticCurveTo(0, 80, 44, 16); g.closePath(); }, '#fff', 7); }));
    const p = P(A + t * 2.4); if (t > .3) { S.glow(g, p[0], p[1], 90, 'rgba(255,240,150,.9)'); S.ell(g, p[0], p[1], 24, 24, '#ffd23f', 8); }
    S.at(g, X, Y + 6, .9, Math.sin(t * 2) * .05, () => S.head(g, Object.assign({}, S.WHO.boy, RAH.wear), t > sw ? S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 5)) : 'think', { t, seed: 4, look: [Math.cos(A + t * 2.4), Math.sin(A + t * 2.4)] })); S.burst(g, ...P(A + 2.094), t, sw + .2, '#fff', 14, 170);
  });
  S.stamp(g, 'പതിവ് മാത്രം മാറ്റൂ', 540, 1330, t, sw + .7, { size: 70, col: '#0f7f74' });
  S.finish(g, t, { badge: BADGE, vig: .26 });
};
