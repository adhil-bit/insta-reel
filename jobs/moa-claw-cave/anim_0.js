// HOOK · Macro, museum-specimen look: the dry three-toed foot lies on the cave floor, complete at frame 1. A lamp beam finds it, a red ring on the skin, "yesterday?" is crossed out, 3300 rolls up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.285, T2 = D * 0.569, T3 = D * 0.74, T4 = D * 0.821, SK = '#b98f5c', SK2 = '#7d5c38', HORN = '#2a221c', BONE = '#eadfc6';
function limb(pts, ws, k = 1) { const L = [], Rr = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], e = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1, nx = -(e[1] - a[1]) / d, ny = (e[0] - a[0]) / d, w = ws[i] * k; L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); } return L.concat(Rr.reverse()); }
function foot(b, x, y, s = 1, rot = 0) {      // (x, y) = the pad where the three toes meet; the leg runs up to the left
  b.push(x, y, s, rot);
  const shaft = [[-330, -330], [-225, -215], [-110, -105], [10, 4]], sw = [52, 46, 52, 84];
  const toes = [[-0.36, 300], [0.16, 360], [0.74, 280]].map(([a, len]) => { const fr = [0, .2, .4, .6, .8, 1], p = fr.map(f => [30 + Math.cos(a + f * 0.16) * len * f, Math.sin(a + f * 0.16) * len * f]); return { a: a + 0.16, p, w: [50, 37, 43, 31, 36, 23] }; });
  // skin
  b.fill(limb(shaft, sw), { col: SK, smooth: true, L: 60 });
  toes.forEach(T => b.fill(limb(T.p, T.w), { col: SK, smooth: true, L: 40 }));
  b.fill(limb(shaft.map(p => [p[0] + 10, p[1] + 20]), sw, 0.5), { col: SK2, a: 0.42, smooth: true, L: 20 });
  toes.forEach(T => b.fill(limb(T.p.map(p => [p[0] + 4, p[1] + 15]), T.w, 0.5), { col: SK2, a: 0.42, smooth: true, L: 20 }));
  b.fill(limb(shaft.map(p => [p[0] + 8, p[1] - 16]), sw, 0.3), { col: '#d8b684', a: 0.55, smooth: true, L: 20 });
  // bone end (clean, pale) and the ragged edge of the dry skin
  b.push(110, -68); b.disc(-462, -250, 34, { col: BONE, L: 14 }); b.disc(-436, -296, 30, { col: BONE, L: 14 }); b.circle(-462, -250, 34, { w: 4.5 }); b.circle(-436, -296, 30, { w: 4.5 });
  b.arc(-466, -256, 16, 3.4, 5.2, { w: 2.2, col: 'gray', prof: 'flat' });
  b.poly([[-470, -212], [-452, -226], [-446, -206], [-428, -232], [-418, -250], [-400, -262], [-408, -284], [-392, -300], [-400, -318]], { w: 5 }); b.pop();
  // outlines
  b.loop(limb(shaft, sw), { w: 6 }); toes.forEach(T => b.loop(limb(T.p, T.w), { w: 6 }));
  // scutes across the top of every toe, scales on the leg, wrinkles at the joints
  toes.forEach(T => { for (let i = 1; i < 26; i++) { const f = i / 26 * 5, k = Math.floor(f), u = f - k, p = [T.p[k][0] + (T.p[k + 1][0] - T.p[k][0]) * u, T.p[k][1] + (T.p[k + 1][1] - T.p[k][1]) * u], w = T.w[k] + (T.w[k + 1] - T.w[k]) * u, dx = T.p[k + 1][0] - T.p[k][0], dy = T.p[k + 1][1] - T.p[k][1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d;
      b.curve([[p[0] - nx * w * 0.93, p[1] - ny * w * 0.93], [p[0] - nx * w * 0.4 + dx / d * 7, p[1] - ny * w * 0.4 + dy / d * 7], [p[0] + nx * w * 0.12, p[1] + ny * w * 0.12]], { w: 2.4, col: '#4d3822', prof: 'flat', amp: .5 }); } });
  for (let i = 0; i < 34; i++) { const u = 0.06 + b.R() * 0.9, v = (b.R() - 0.5) * 1.5, px = -330 + 340 * u - v * 32, py = -330 + 334 * u + v * 32; b.arc(px, py, 9, 3.6, 5.9, { w: 2.2, col: '#4d3822', prof: 'flat', amp: .4 }); }
  b.hatch(-80, -70, 120, 110, 9, { dx: 16, dy: -14, col: '#4d3822', w: 2.2 });
  // claws: dark horn, curved down, a thin light along the ridge
  const tips = toes.map(T => { const t0 = T.p[5], cp = [], cw = [22, 21, 17, 11, 2]; for (let k = 0; k < 5; k++) { const a = T.a + k * 0.3; cp.push(k ? [cp[k - 1][0] + Math.cos(a) * 33, cp[k - 1][1] + Math.sin(a) * 33] : [t0[0] - Math.cos(a) * 8, t0[1] - Math.sin(a) * 8]); }
    b.fill(limb(cp, cw), { col: HORN, smooth: true, L: 20 }); b.loop(limb(cp, cw), { w: 4.5 }); b.curve(cp.slice(0, 4).map((p, k) => [p[0] + 5, p[1] - cw[k] * 0.5]), { w: 2.4, col: '#a08a70', prof: 'tip', amp: .3 }); return b.pt(cp[4][0], cp[4][1]); });
  const out = { tips, skin: b.pt(-200, -195), pad: b.pt(0, 0) }; b.pop(); return out;
}
const S = NBX.scene({ seed: 811, tone: ['#1c2633', 0.62] });
S.cam([[0, 540, 1075, 1.0], [T1, 548, 1085, 1.05], [T4, 552, 1060, 1.03], [D, 556, 1050, 1.06]]); S.shake(T4 + 0.45, 10, 0.3);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.6);
far.wash({ e: [560, 1130, 520, 300] }, '#d9a654', 0.34, { t0: -1, dur: 0.5, blur: 40 });
far.wash({ e: [150, 860, 260, 300] }, '#33404f', 0.42, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [1000, 1330, 240, 240] }, '#33404f', 0.4, { t0: -1, dur: 0.5, blur: 40 });
// cave floor: a cracked rock ledge, pebbles, old dust
mid.ink(-3, -2, b => { b.curve([[-100, 1372], [140, 1352], [330, 1378], [560, 1404], [800, 1388], [1180, 1408]], { w: 6 }); b.curve([[250, 1404], [420, 1432], [640, 1440]], { w: 3, col: 'gray' }); b.poly([[700, 1398], [740, 1436], [724, 1470]], { w: 3, col: 'gray' });
  for (const [x, y, r] of [[170, 1340, 16], [212, 1352, 9], [880, 1376, 13], [930, 1386, 7], [610, 1416, 8]]) { b.disc(x, y, r, { col: '#8f8676', L: 6 }, r * 0.7); b.circle(x, y, r, { w: 3 }, r * 0.7); }
  b.hatch(120, 1380, 800, 50, 14, { dx: 26, dy: 3, col: 'pale' }); }, { pen: false });
mid.wash({ e: [520, 1376, 400, 34] }, '#2c2622', 0.3, { t0: -1, dur: 0.4, blur: 18 });
let F; mid.ink(-3, -0.4, b => { F = foot(b, 520, 1096, 0.88, 0.03); }, { pen: false, pivot: [520, 1096] });
near.ink(-3, -2, b => { b.fill([[-160, 1560], [-160, 1180], [-40, 1150], [40, 1260], [120, 1300], [170, 1420], [300, 1470], [330, 1560]], { col: '#262220', smooth: true, L: 40 }); b.fill([[1240, 1560], [1240, 1290], [1130, 1300], [1060, 1400], [960, 1440], [900, 1560]], { col: '#262220', smooth: true, L: 40 }); }, { pen: false });
const fr = x => x - Math.floor(x);
mid.live((g, t) => {
  const set = NBX.eout(cl((t + 0.2) / 1.1)), ang = 2.33 + (1 - set) * 0.5 + 0.02 * Math.sin(t * 1.3), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 23);
  g.save(); g.globalCompositeOperation = 'screen'; NBX.beam(g, 1040, 560, ang, 0.62, 1050, 0.55 * fl, '255,214,140'); g.restore(); NBX.beam(g, 1040, 560, ang, 0.5, 1000, 0.3 * fl);
  for (let i = 0; i < 26; i++) { const a = ang + (fr(i * 0.618) - 0.5) * 0.5, r = 160 + fr(i * 0.377 + t * (0.02 + 0.015 * fr(i * 0.71))) * 760; g.fillStyle = `rgba(255,236,190,${0.5 * Math.sin(PI * fr(i * 0.377 + t * 0.03))})`; g.beginPath(); g.arc(1040 + Math.cos(a) * r + 6 * Math.sin(t + i), 560 + Math.sin(a) * r + 5 * Math.cos(t * 0.8 + i * 2), 2 + 2.4 * fr(i * 0.29), 0, 6.3); g.fill(); }
  F.tips.forEach((p, i) => { const k = fr(t * 0.45 + i * 0.33); NB.glow(g, p[0] - 30, p[1] - 26, 30, 'rgba(255,244,214,0.9)', 0.5 * Math.sin(PI * k)); });
  NBX.ring(g, F.skin[0], F.skin[1], 112, 84, cl((t - T1) / 0.4), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'തൊലിയും മാംസവും!', 400, 1396, cl((t - T1 - 0.2) / 0.3), { size: 40, rot: -0.02 });
  NBX.tag(g, 'ഇന്നലെ?', 470, 690, cl((t - T2) / 0.25), { size: 60, rot: -0.04 }); NBX.cross(g, 470, 672, 56, cl((t - T3) / 0.3), { w: 12 });
  NBX.hilite(g, 525, 856, 330, cl((t - T4 - 0.55) / 0.35), { h: 112 });
  NBX.roll(g, '3300', 690, 856, cl((t - T4) / 0.7), { size: 132, col: 'accent', font: 'Baloo, Inter' });
  NBX.tag(g, 'വർഷം മുമ്പ്', 690, 940, cl((t - T4 - 0.5) / 0.3), { size: 48, rot: 0.02 });
  NBX.ticks(g, 0, 6, t);
}); };
