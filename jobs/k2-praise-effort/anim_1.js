const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L, cl } = ST, INK = S.INK, TAU = Math.PI * 2;
const bake = (w, h, ox, oy, fn) => { const cv = S.mk(w, h), x = cv.getContext('2d'); x.translate(ox, oy); fn(x); return G => G.drawImage(cv, -ox, -oy); };
const H0 = S.hat; S.hat = (G, k, dx) => typeof k === 'function' ? k(G, dx) : H0(G, k, dx);
// the two children: identical in every scene. Appu = blue shirt, spiky hair. Meenu = yellow top, pigtails with red ribbons.
S.WHO.appu = { ...S.WHO.kid, top: '#3f8fe8', top2: '#2a68c0', legs: '#2c3566' };
S.WHO.meenu = { ...S.WHO.kid, skin: '#c98a5a', dark: '#a5683e', hair: '#22151d', hs: 'none', fem: 1, top: '#ffc933', top2: '#e09a1a', legs: '#3d4a9a' };
const pig = t => (G, dx) => { G.save(); G.scale(1.12, 1.12); const sw = Math.sin(t * 2.2) * 6, hc = '#22151d';
  for (const s of [-1, 1]) { S.shape(G, () => { G.moveTo(s * 90, -74); G.bezierCurveTo(s * 176, -116, s * 200 + sw, -6, s * 150 + sw * 1.6, 78); G.bezierCurveTo(s * 134 + sw, 24, s * 130, -18, s * 94, -34); G.closePath(); }, hc); for (const d of [-1, 1]) S.ell(G, s * 106 + d * 15, -62 + d * 9 * s, 17, 11, '#ff4d6d', 5, INK, d * s * .5); S.ell(G, s * 106, -62, 8, 8, '#ff8fa3', 4); }
  S.shape(G, () => { G.moveTo(-102, -4); G.bezierCurveTo(-122, -152, 122, -152, 102, -4); G.bezierCurveTo(94, -52, 62, -82, 6 + dx, -92); G.bezierCurveTo(-46, -78, -92, -50, -102, -4); }, hc); G.globalAlpha = .22; S.curve(G, [-58, -90, -20, -114, 30, -108], '#fff', 9); G.globalAlpha = 1; S.line(G, [[4 + dx, -92], [2, -122]], 'rgba(255,255,255,.18)', 4); G.restore(); };
const tw4 = (G, x, y, r, a = 1, col = '#fff') => { if (a <= 0 || r <= 0) return; G.save(); G.globalAlpha *= cl(a); G.beginPath(); for (let i = 0; i < 8; i++) { const q = i / 8 * TAU, d = i % 2 ? r * .3 : r; G.lineTo(x + Math.cos(q) * d, y + Math.sin(q) * d); } G.closePath(); G.fillStyle = col; G.fill(); G.lineWidth = Math.max(2, r * .1); G.strokeStyle = INK; G.lineJoin = 'round'; G.stroke(); G.restore(); };
// shiny crown, origin = centre of its base, ~190 wide and 135 tall at s=1
const crown = (G, x, y, s, rot = 0, t = 0, o = {}) => S.at(G, x, y, s, rot, () => { const body = () => { G.moveTo(-92, 0); G.lineTo(-110, -104); G.lineTo(-56, -58); G.lineTo(0, -134); G.lineTo(56, -58); G.lineTo(110, -104); G.lineTo(92, 0); G.closePath(); };
  S.shape(G, body, o.col || '#ffd033', 8); G.save(); G.beginPath(); body(); G.clip(); G.fillStyle = 'rgba(214,120,10,.45)'; G.fillRect(30, -140, 100, 150); const q = ((t * .55) % 1.5) * 380 - 190; G.globalAlpha = .6; G.fillStyle = '#fff'; G.beginPath(); G.moveTo(q, -140); G.lineTo(q + 34, -140); G.lineTo(q - 16, 10); G.lineTo(q - 50, 10); G.fill(); G.restore();
  S.rect(G, -98, -30, 196, 38, 10, o.band || '#f29f1c', 7); for (const [a, b] of [[-110, -104], [0, -134], [110, -104]]) S.ell(G, a, b, 15, 15, '#ff4d6d', 6); for (const [a, cc] of [[-56, '#5fd3ff'], [0, '#ff4d6d'], [56, '#7be08a']]) S.ell(G, a, -11, 11, 11, cc, 5);
  if (!o.dull) { tw4(G, -74, -116 + Math.sin(t * 3) * 4, 20 * (.6 + .4 * Math.sin(t * 5)), 1); tw4(G, 86, -52, 15 * (.6 + .4 * Math.sin(t * 4 + 2)), 1); } });
const sh = (G, x, y, rx, a = .26) => { G.save(); G.globalAlpha = a; S.ell(G, x, y, rx, rx * .15, '#2a0c2c', 0); G.restore(); };
// pot plant: k 0 = bare soil, 1 = sprout, 2 = four leaves, 3 = in flower. origin = bottom centre of the pot
const leaf = (G, x, y, dir, z, col) => { if (z > .02) S.at(G, x, y, z, dir > 0 ? -.5 : Math.PI + .5, () => S.shape(G, () => { G.moveTo(0, 0); G.quadraticCurveTo(34, -30, 76, 0); G.quadraticCurveTo(34, 24, 0, 0); }, col, 6)); };
const plant = (G, x, y, s, k, t, pot = '#e0663e') => S.at(G, x, y, s, 0, () => { const h = 26 + 84 * cl(k) + 70 * cl(k - 1) + 50 * cl(k - 2), sw = Math.sin(t * 2.3) * 5 * cl(k), P = u => [sw * u * u * 3 + Math.sin(u * 3) * 10 * cl(k - 1), -84 - h * u];
  if (k > .02) { const a = P(.5), b = P(1); S.curve(G, [0, -80, a[0] * 1.4, a[1], b[0], b[1]], INK, 19); S.curve(G, [0, -80, a[0] * 1.4, a[1], b[0], b[1]], '#3fa34d', 9);
    [[1, 1, .15, 1], [1, -1, .15, 1], [.55, 1, 1.1, .9], [.55, -1, 1.3, .9], [.8, -1, 2.1, .7], [.3, 1, 2.2, .8]].forEach(([u, d, k0, z], i) => { const q = P(u * (k0 > 1 ? 1 : 1)); leaf(G, q[0] * (u < 1 ? .6 : 1), q[1] + (u < 1 ? 0 : 6), d, z * back(cl((k - k0) * 2.2)), i % 2 ? '#58c060' : '#7ad66a'); });
    const f = back(cl((k - 2.4) * 1.8)); if (f > 0) { const b2 = P(1); for (let i = 0; i < 6; i++) { const q = i / 6 * TAU + t * .4; S.ell(G, b2[0] + Math.cos(q) * 30 * f, b2[1] - 8 + Math.sin(q) * 30 * f, 21 * f, 21 * f, i % 2 ? '#ff6f91' : '#ff8fab', 5); } S.ell(G, b2[0], b2[1] - 8, 19 * f, 19 * f, '#ffd23f', 5); } }
  S.poly(G, [[-60, -74], [60, -74], [44, 0], [-44, 0]], pot, 7); S.rect(G, -70, -92, 140, 28, 9, S.mixCol(pot, '#ffffff', .22), 7); G.globalAlpha = .25; S.rect(G, 16, -66, 22, 58, 6, '#000', 0); G.globalAlpha = 1; });
// marks sheet with a tick and a star
const sheet = (G, x, y, s, rot = 0) => S.at(G, x, y, s, rot, () => { S.rect(G, -78, -100, 156, 200, 8, '#fffdf2', 7); for (let i = 0; i < 4; i++) S.rect(G, -56, -74 + i * 26, 70 - (i % 2) * 18, 9, 4, '#b9c4dc', 0); S.line(G, [[-50, 52], [-26, 76], [22, 24]], '#e5383b', 13); S.star5(G, 40, -52, 30, '#ffd23f', 5); });
const kidA = (x, y, s, o) => S.person(g, x, y, s, 'appu', Object.assign({ seed: 3, legs: 'stand' }, o));
const kidM = (x, y, s, o) => S.person(g, x, y, s, 'meenu', Object.assign({ seed: 7, legs: 'stand', hat: pig(o.t || 0) }, o));
S.WHO.tr = { ...S.WHO.anu, top: '#e8497f', top2: '#bf2f62', hs: 'bun' };
const B = [0, .152, .428, .69].map(f => f * (D - .2));
const FL = 1300;
const win = (G, x, y, w, h) => { G.save(); G.beginPath(); G.rect(x, y, w, h); G.clip(); G.fillStyle = S.grad(G, y, y + h, ['#35b2ee', '#a6e6f5', '#eafccb']); G.fillRect(x, y, w, h); S.shape(G, () => { G.moveTo(x - 10, y + h); G.lineTo(x - 10, y + h * .72); G.quadraticCurveTo(x + w / 2, y + h * .5, x + w + 10, y + h * .74); G.lineTo(x + w + 10, y + h); G.closePath(); }, '#58b86a', 6); S.palm(G, x + w * .35, y + h * .9, h * .62, 16, 0); S.cloud(G, x + w * .7, y + h * .2, .2, '#fff', 4); G.restore(); G.save(); G.lineJoin = 'round'; G.strokeStyle = INK; G.lineWidth = 30; G.strokeRect(x, y, w, h); G.strokeStyle = '#3d7fd0'; G.lineWidth = 17; G.strokeRect(x, y, w, h); G.restore(); for (let i = 1; i < 4; i++) S.line(G, [[x + w * i / 4, y], [x + w * i / 4, y + h]], INK, 9); };
const ROOM = bake(1680, 2500, 300, 200, G => {
  G.fillStyle = S.grad(G, -200, FL, ['#ffc23a', '#ffd960', '#fff0a6']); G.fillRect(-300, -200, 1680, FL + 200);
  S.rect(G, -300, 1100, 1680, FL - 1100, 0, '#4a9ce8', 0); S.rect(G, -300, 1100, 1680, 18, 0, '#8cc6ff', 0); S.line(G, [[-300, 1100], [1380, 1100]], INK, 8);
  G.fillStyle = S.grad(G, FL, 2200, ['#e9c9a0', '#cfa47c', '#a87a5e']); G.fillRect(-300, FL, 1680, 1100); S.line(G, [[-300, FL], [1380, FL]], INK, 9);
  G.globalAlpha = .2; for (let i = 0; i < 9; i++) S.line(G, [[540 + (i - 4) * 150, FL + 6], [540 + (i - 4) * 520, 2200]], '#7a4a3a', 5); for (const y of [1380, 1520, 1740]) S.line(G, [[-300, y], [1380, y]], '#7a4a3a', 5); G.globalAlpha = 1;
  win(G, -150, 640, 250, 380); win(G, 980, 640, 250, 380);
  // blackboard
  S.rect(G, 196, 596, 688, 400, 10, 'rgba(60,30,20,.3)', 0); S.rect(G, 186, 584, 688, 400, 10, '#9a5a37', 9); S.rect(G, 208, 606, 644, 356, 4, '#1f6b54', 6); G.globalAlpha = .1; for (let i = 0; i < 5; i++) S.ell(G, 300 + i * 120, 700 + (i % 2) * 140, 120, 46, '#fff', 0, INK, .2); G.globalAlpha = .9;
  S.text(G, '7 × 8 = 56', 330, 660, { size: 46, col: '#f4fff0', stroke: 0, font: 'Baloo, Inter' }); S.text(G, '12 + 9 = 21', 740, 668, { size: 42, col: '#ffe9a0', stroke: 0, font: 'Baloo, Inter' }); S.text(G, '45 ÷ 5 = 9', 330, 910, { size: 42, col: '#bfeaff', stroke: 0, font: 'Baloo, Inter' }); S.poly(G, [[690, 930], [800, 930], [800, 850]], null, 6, '#ffc9d6'); G.globalAlpha = 1;
  S.rect(G, 186, 978, 688, 22, 6, '#7a4a2c', 7); S.rect(G, 250, 962, 60, 18, 4, '#fff', 5); S.rect(G, 760, 962, 70, 22, 5, '#f2a65a', 5);
  // paper chain + charts (behind the title)
  for (let i = 0; i < 12; i++) S.poly(G, [[-240 + i * 140, 250 + Math.sin(i * .9) * 14], [-140 + i * 140, 250 + Math.sin(i * .9 + .9) * 14], [-190 + i * 140, 340 + Math.sin(i * .9) * 14]], ['#ff5d73', '#3fb6a8', '#ffffff', '#4a9ce8'][i % 4], 6);
  S.rect(G, 40, 400, 150, 130, 8, '#fff', 7); S.star5(G, 115, 465, 40, '#ff5d73', 5); S.rect(G, 890, 400, 150, 130, 8, '#fff', 7); S.ell(G, 965, 465, 40, 40, '#3fb6a8', 5);
  // teacher's desk
  S.rect(G, 372, 1090, 336, 34, 8, '#b9733a', 9); S.rect(G, 390, 1122, 300, 190, 6, '#9a5a37', 9); S.rect(G, 410, 1142, 260, 70, 6, '#b9733a', 6); S.ell(G, 540, 1178, 10, 10, '#ffd23f', 5);
  for (let i = 0; i < 4; i++) S.rect(G, 596, 1066 - i * 12, 90 - i * 6, 14, 3, ['#e5533d', '#3fb6a8', '#ffd23f', '#b45fd0'][i], 5); S.ell(G, 420, 1076, 22, 20, '#e5383b', 6); S.line(G, [[420, 1058], [426, 1046]], INK, 5);
});
const backKid = (x, y, s, col, hair, t, i) => S.at(g, x, y + Math.sin(t * 1.4 + i) * 6, s, 0, () => { S.rect(g, -150, 60, 300, 420, 70, col, 9); S.rect(g, -44, 10, 88, 90, 10, '#b87849', 8); S.ell(g, 0, -70, 112, 118, hair, 9); for (const d of [-1, 1]) S.ell(g, d * 110, -50, 18, 26, '#b87849', 7); if (i % 2) for (const d of [-1, 1]) { S.ell(g, d * 118, 30, 40, 70, hair, 8); S.ell(g, d * 112, -30, 20, 14, '#ff4d6d', 6); } });
const AX = 222, MX = 858, KY = 1064, KS = .6;
window.renderFrame = t => {
  const e = io(seg(t, 0, D)), cam = { x: L(520, 560, e), y: L(1010, 990, e), z: 1.03 + .04 * e };
  const in0 = back(seg(t, .0, .4)), in1 = back(seg(t, .2, .6)), up = io(seg(t, B[1], B[1] + .4)) * (1), k2 = seg(t, B[2], B[2] + .4), k3 = seg(t, B[3], B[3] + .4), drop = out(seg(t, B[2] + .25, B[2] + .7)), land = B[2] + .7, pk = seg(t, B[3] + .3, D) ;
  S.layer(g, cam, 1, () => { ROOM(g);
    g.save(); g.globalCompositeOperation = 'screen'; for (const x of [-150, 980]) S.poly(g, [[x, 640], [x + 250, 640], [x + 250 + (540 - x) * .9, 1700], [x + (540 - x) * .9 - 260, 1700]], 'rgba(255,244,190,.13)', 0); g.restore();
    const g2 = seg(t, B[2], B[2] + .5), g3 = seg(t, B[3], B[3] + .5); S.glow(g, AX, 1050, 420, 'rgba(255,214,90,.95)', g2 * .55); S.glow(g, MX, 1050, 420, 'rgba(150,255,150,.9)', g3 * .5);
    // teacher behind her desk
    const pl = io(k2) * (1 - io(k3)), pr = io(k3);
    S.person(g, 540, 902, .7, 'tr', { t, seed: 5, exp: Object.assign({}, S.EXP.happy, { lid: 0, mo: .4 + .2 * Math.sin(t * 7) * Math.max(pl, pr) }), look: [L(L(0, -.9, pl), .9, pr), .3], tilt: L(L(0, -.08, pl), .08, pr), frontArms: 1, L: [L(-128, -236, pl), L(250, 30 + Math.sin(t * 6) * 10, pl)], R: [L(128, 236, pr), L(250, 30 + Math.sin(t * 6) * 10, pr)] });
    S.rect(g, 372, 1090, 336, 34, 8, '#b9733a', 9); S.rect(g, 390, 1122, 300, 190, 6, '#9a5a37', 9); S.rect(g, 410, 1142, 260, 70, 6, '#b9733a', 6); S.ell(g, 540, 1178, 10, 10, '#ffd23f', 5); for (let i = 0; i < 4; i++) S.rect(g, 596, 1066 - i * 12, 90 - i * 6, 14, 3, ['#e5533d', '#3fb6a8', '#ffd23f', '#b45fd0'][i], 5); S.ell(g, 420, 1076, 22, 20, '#e5383b', 6);
    sh(g, AX, KY + 586 * KS, 120); sh(g, MX, KY + 586 * KS, 120);
    const hopA = Math.abs(Math.sin(t * 9)) * 18 * seg(t, B[1], B[1] + .2) * (1 - seg(t, B[1] + .7, B[1] + 1)), hopM = Math.abs(Math.sin(t * 9 + 1)) * 18 * seg(t, B[1] + .1, B[1] + .3) * (1 - seg(t, B[1] + .8, B[1] + 1.1)), dnA = io(seg(t, B[2] - .1, B[2] + .3)), dnM = io(seg(t, B[3] - .1, B[3] + .3)), sA = up * (1 - dnA), sM = up * (1 - dnM), crowned = t >= land, cs = 1.05 * (crowned ? 1 + .12 * Math.sin(Math.min(1, (t - land) * 3) * Math.PI) : 1);
    kidA(L(-200, AX, in0), KY - hopA, KS, { t, exp: S.mix(S.mix('happy', 'laugh', sA * .3), 'smug', seg(t, land, land + .4)), look: [L(.5, .3, dnA), L(-.1, -.5, k2 * (1 - seg(t, land + .5, land + 1)))], tilt: .04 + .05 * seg(t, land, land + .4), frontArms: 1,
      R: [L(L(128, 206, sA), 150, dnA), L(L(296, -50, sA), 250, dnA)], L: [L(-128, -150, seg(t, land, land + .4)), L(296, 190, seg(t, land, land + .4))], bendL: 1,
      prop: G => sheet(G, L(L(140, 226, sA), 178, dnA), L(L(330, -150, sA), 300, dnA), L(.8, 1.05, sA), L(L(.2, .08, sA), .35, dnA)), hat: crowned ? G => crown(G, 0, -118, cs, .04, t) : null });
    if (k2 > 0 && !crowned) crown(g, AX, L(760, KY - 250 * KS, drop * drop), 1.05 * KS * Math.min(1, k2 * 3), L(-.4, .04, drop), t);
    const pot = back(seg(t, B[3] + .25, B[3] + .6));
    kidM(L(1280, MX, in1), KY - hopM, KS, { t, exp: S.mix(Object.assign({}, S.EXP.happy, { lid: 0 }), 'laugh', sM * .3), look: [L(-.5, -.25, dnM), L(-.1, .5, pot * (1 - seg(t, B[3] + 1.4, B[3] + 1.9)))], tilt: -.04, frontArms: 1,
      R: [L(L(128, 206, sM), 150, dnM), L(L(296, -50, sM), 256, dnM)], L: [L(-128, -72, pot), L(296, 196, pot)], bendL: 1,
      prop: G => { sheet(G, L(L(140, 226, sM), 180, dnM), L(L(330, -150, sM), 306, dnM), L(.8, 1.05, sM), L(L(.2, .08, sM), .35, dnM)); if (pot > 0) plant(G, -40, 216, 1.05 * pot, 1.25 * out(seg(pk, .05, .6)) + .15 * Math.sin(t * 2) * 0, t); } });
    S.burst(g, AX, KY - 300 * KS, t, land, '#fff', 14, 130); S.burst(g, MX - 24, KY + 60 * KS, t, B[3] + .3, '#c8ffb0', 12, 110);
    for (let i = 0; i < 4; i++) { const q = (t * .7 + i * .25) % 1; if (t > B[1] && t < B[2]) for (const x of [AX + 110, MX + 110]) tw4(g, x + Math.sin(i * 2.4) * 70, KY - 120 - q * 90 + (i % 2) * 40, 20 * Math.sin(q * Math.PI), 1, '#fff7c2'); }
  });
  S.layer(g, cam, 1.3, () => { [[90, 1640, '#ff8f2e', '#241820'], [420, 1700, '#3fb6a8', '#33202e'], [720, 1680, '#b45fd0', '#22151d'], [1020, 1650, '#e5533d', '#2a1a1c']].forEach(([x, y, col, h], i) => backKid(x, y, .78, col, h, t, i)); });
  const nA = seg(t, .3, .55) * (1 - seg(t, B[2] - .25, B[2])), nM = seg(t, .5, .75) * (1 - seg(t, B[2] - .25, B[2]));
  S.tag(g, 'അപ്പു', AX + 6, 800, nA, { size: 62, bg: '#8cc6ff', rot: -.04 }); S.tag(g, 'മീനു', MX - 6, 800, nM, { size: 62, bg: '#ffd23f', rot: .04 });
  const z = 44, w2 = S.textW(g, 'നന്നായി ശ്രമിച്ചു!', z) + z * 1.3, w1 = S.textW(g, 'ബുദ്ധിമാൻ!', 56) + 56 * 1.3;
  S.bubble(g, 'ബുദ്ധിമാൻ!', 76 + w1 / 2, 696, seg(t, B[2] + .05, B[2] + .35), { size: 56, tx: w1 * .5 + 30, ty: 70, bg: '#fff3c4' }); S.bubble(g, 'നന്നായി ശ്രമിച്ചു!', 1006 - w2 / 2, 696, seg(t, B[3] + .05, B[3] + .35), { size: z, tx: -w2 * .5 - 20, ty: 76, bg: '#dcffd2' });
  S.finish(g, t, { vig: .24 });
};
