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
S.WHO.res = { ...S.WHO.anu, hs: 'bun', glasses: 1, top: '#f6f7fb', top2: '#cfd6e6' }; S.WHO.mama = { ...S.WHO.uncle, top: '#3fae6a', top2: '#2a8a52' };
const B = [0, .265, .704].map(f => f * (D - .2));
const FL = 1240, WX = 726, WY = 650, WW = 290, WH = 340;
const ROOM = bake(1680, 2500, 300, 200, G => {
  G.fillStyle = S.grad(G, -200, FL, ['#ff7f66', '#ff9a70', '#ffc489']); G.fillRect(-300, -200, 1680, FL + 200);
  G.globalAlpha = .13; for (let y = 40, r = 0; y < 1040; y += 104, r++) for (let x = -280 + (r % 2) * 70; x < 1380; x += 140) S.poly(G, [[x, y - 18], [x + 14, y], [x, y + 18], [x - 14, y]], '#fff', 0); G.globalAlpha = 1;
  S.rect(G, -300, 1056, 1680, FL - 1056, 0, '#25998c', 0); S.rect(G, -300, 1056, 1680, 20, 0, '#63cdb9', 0); S.line(G, [[-300, 1056], [1380, 1056]], INK, 8);
  G.fillStyle = S.grad(G, FL, 2100, ['#d6523c', '#a93334', '#6a2038']); G.fillRect(-300, FL, 1680, 1100); S.line(G, [[-300, FL], [1380, FL]], INK, 9);
  G.globalAlpha = .13; for (const [a, b] of [[-120, 120], [420, 90], [900, 150]]) S.poly(G, [[a, FL + 6], [a + b, FL + 6], [a + b - 260, 2100], [a - 420, 2100]], '#fff', 0); G.globalAlpha = 1;
  // outside the window
  G.save(); G.beginPath(); G.rect(WX, WY, WW, WH); G.clip(); G.fillStyle = S.grad(G, WY, WY + WH, ['#38b6f0', '#9fe3f5', '#f6fbd0']); G.fillRect(WX, WY, WW, WH); S.glow(G, WX + 70, WY + 80, 200, 'rgba(255,250,190,.95)', .9); S.ell(G, WX + 70, WY + 80, 34, 34, '#ffe45e', 6); S.cloud(G, WX + 210, WY + 70, .26, '#fff', 5);
  S.shape(G, () => { G.moveTo(WX - 20, WY + WH); G.lineTo(WX - 20, WY + 250); G.quadraticCurveTo(WX + 140, WY + 180, WX + 320, WY + 260); G.lineTo(WX + 320, WY + WH); G.closePath(); }, '#58b86a', 7); S.palm(G, WX + 36, WY + 300, 190, 18, 0); S.palm(G, WX + 262, WY + 310, 150, -16, 0, '#3a9a62'); G.restore();
  // showcase with trophies
  S.rect(G, -150, 664, 300, 400, 10, '#8a4a2e', 9); S.rect(G, -130, 684, 260, 360, 6, '#ffe6b8', 6); for (const y of [800, 920]) S.rect(G, -130, y, 260, 16, 0, '#8a4a2e', 6);
  const cup = (x, y, z, col) => S.at(G, x, y, z, 0, () => { S.rect(G, -22, -14, 44, 14, 3, '#7a4a2c', 5); S.rect(G, -6, -40, 12, 28, 0, col, 5); for (const d of [-1, 1]) S.curve(G, [d * 26, -84, d * 52, -80, d * 22, -52], INK, 6); S.shape(G, () => { G.moveTo(-30, -92); G.lineTo(30, -92); G.quadraticCurveTo(28, -44, 0, -40); G.quadraticCurveTo(-28, -44, -30, -92); }, col, 6); });
  cup(-40, 800, 1, '#ffd23f'); cup(50, 800, .8, '#d9dfe8'); cup(90, 920, 1, '#ffb347'); for (let i = 0; i < 5; i++) S.rect(G, -116 + i * 24, 842 + (i % 2) * 8, 20, 78 - (i % 2) * 8, 3, ['#e5533d', '#4d7be0', '#ffd23f', '#5fae5b', '#b45fd0'][i], 5); S.ell(G, 20, 1000, 44, 34, '#5fd3c0', 6); S.rect(G, 0, 950, 40, 22, 6, '#5fd3c0', 6);
  // frames + clock (behind the title band)
  S.rect(G, 250, 330, 240, 180, 8, '#8a4a2e', 9); S.rect(G, 270, 350, 200, 140, 4, '#bfe8f0', 5); for (const [x, r, cc] of [[330, 26, '#e5533d'], [384, 32, '#4d7be0'], [432, 22, '#ffc233']]) { S.ell(G, x, 430, r * .7, r * .7, '#c98d61', 5); S.rect(G, x - r, 452, r * 2, 50, 12, cc, 5); }
  S.clock(G, 620, 440, 62, 4.3);
  // sofa under the window
  S.rect(G, 640, 1010, 470, 190, 34, '#f2a922', 9); for (let i = 0; i < 3; i++) S.rect(G, 664 + i * 142, 1030, 128, 130, 22, '#ffc94d', 6); S.rect(G, 610, 1130, 520, 96, 26, '#ffbe3b', 9); S.rect(G, 596, 1070, 66, 170, 26, '#e08f14', 9); for (const x of [640, 1080]) S.rect(G, x, 1222, 26, 40, 5, '#7a4a2c', 7); S.rect(G, 770, 1060, 110, 90, 20, '#ff6f91', 7, INK); S.star5(G, 825, 1104, 22, '#fff', 4);
  // rug
  S.ell(G, 520, 1420, 520, 120, '#ffcf5a', 9); S.ell(G, 520, 1420, 440, 92, '#3fb6a8', 7); S.ell(G, 520, 1420, 330, 62, '#ffe7a8', 6);
});
const winFrame = () => { g.save(); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 34; g.strokeRect(WX, WY, WW, WH); g.strokeStyle = '#9a5a37'; g.lineWidth = 20; g.strokeRect(WX, WY, WW, WH); g.restore(); S.poly(g, [[WX - 16, WY - 14], [WX - 104, WY + 16], [WX - 104, WY + WH - 16], [WX - 16, WY + WH + 14]], '#2f8f83', 8); for (let i = 1; i < 6; i++) S.line(g, [[WX - 92, WY + 20 + i * 50], [WX - 28, WY + 6 + i * 54]], '#1f6f66', 6); S.rect(g, WX - 46, WY + WH + 10, WW + 150, 30, 8, '#8a4a2e', 8); };
const fan = t => S.at(g, 800, 96, 1, 0, () => { S.rect(g, -8, -140, 16, 130, 4, '#6b5a66', 6); for (let i = 0; i < 3; i++) { const a = t * 9 + i * TAU / 3; S.ell(g, Math.cos(a) * 130, Math.sin(a) * 30, 120 * Math.abs(Math.cos(a)) + 26, 20, '#fff4dd', 7); } S.ell(g, 0, 0, 44, 22, '#d8573f', 7); });
const fgPlant = t => { for (let i = 0; i < 7; i++) { const a = -2.5 + i * .34 + Math.sin(t * 1.3 + i) * .03, len = 330 + (i % 3) * 50, x = -30, y = 1640, ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len; S.shape(g, () => { g.moveTo(x, y); g.quadraticCurveTo((x + ex) / 2 - Math.sin(a) * 70, (y + ey) / 2 + Math.cos(a) * 70, ex, ey); g.quadraticCurveTo((x + ex) / 2 + Math.sin(a) * 50, (y + ey) / 2 - Math.cos(a) * 50, x, y); }, i % 2 ? '#1f7a52' : '#2a9460', 8); } };
const AX = 548, AY = 1040, AS = .62, UX = 262, UY = 936, US = .9;
window.renderFrame = t => {
  const e = io(seg(t, 0, D)), p2 = io(seg(t, B[2] - .1, B[2] + 1)), sk = S.shake(t, 1.02, 9, .3), cam = { x: L(500, 540, e) + 46 * p2 + sk[0], y: L(1000, 980, e) + sk[1], z: 1.04 + .03 * e + .05 * p2 };
  const place = out(seg(t, .5, 1.02)), hvT = seg(t, B[1] + .1, B[2] + .6), hv = io(hvT), pulse = Math.max(0, Math.sin(t * 6.5)) * .05 * hv * (1 - seg(t, B[2] + .6, B[2] + 1.2)),
    cs = 1.05 * (1 + .72 * hv + pulse), lift = 150 * (1 - place) + Math.sin(t * 4) * 8 * (1 - place), sink = 44 * hv, wob = Math.sin(t * 6.3) * hv, rise = back(seg(t, B[2] + .05, B[2] + .7));
  const cwx = AX + wob * 5, cwy = AY + sink - (250 + lift) * AS;   // crown base in the world
  S.layer(g, cam, 1, () => { ROOM(g);
    g.save(); g.globalCompositeOperation = 'screen'; S.poly(g, [[WX, WY], [WX + WW, WY + WH], [520, 1640], [-140, 1500]], 'rgba(255,236,170,.17)', 0); g.restore(); fan(t);
    if (rise > 0) { g.save(); g.beginPath(); g.rect(WX, WY, WW, WH); g.clip(); S.person(g, WX + 150, L(1320, 934, rise), .62, 'res', { t, seed: 9, exp: Object.assign({}, S.EXP.think, { side: 14 + 9 * Math.sin(t * 5), bh: 12 }), look: [-.9, .35], tilt: -.1 + Math.sin(t * 1.5) * .02, R: [56, 8], frontArms: 1, sleeve: 1 }); g.restore(); }
    winFrame();
    // glory behind the crown, fading as it gets heavy
    const gl = (1 - hv) * (.55 + .45 * place); if (gl > 0) { S.glow(g, cwx, cwy - 60, 330, 'rgba(255,236,140,.95)', gl * .8); g.save(); g.globalAlpha = gl * .5; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .5; S.poly(g, [[cwx, cwy - 60], [cwx + Math.cos(a) * 300, cwy - 60 + Math.sin(a) * 300], [cwx + Math.cos(a + .16) * 300, cwy - 60 + Math.sin(a + .16) * 300]], '#fff3b0', 0); } g.restore(); }
    sh(g, UX + 10, UY + 524 * US, 190); sh(g, AX, AY + sink * .2 + 586 * AS, 120 + 60 * hv, .26 + .14 * hv);
    const clap = seg(t, 1.05, 1.4) * (1 - seg(t, B[1] - .1, B[1] + .3)), cp = Math.abs(Math.sin(t * 13)) * 34, held = 1 - seg(t, 1.0, 1.3), hx = (cwx - 96 * cs * AS - 6 - UX) / US, hy = (cwy - 18 - UY) / US, proud = seg(t, B[1], B[1] + .5);
    S.person(g, UX, UY, US, 'mama', { t, seed: 2, legs: 'stand', exp: S.mix('happy', 'laugh', .3 + .7 * clap + .5 * proud * (.5 + .5 * Math.sin(t * 3))), look: [.85, .45], tilt: .09, frontArms: 1,
      R: [L(L(L(150, 48 + cp, clap), 132, proud), hx, held), L(L(L(60, 150, clap), 20 + Math.sin(t * 5) * 14, proud), hy, held)], L: [L(L(-128, -10 - cp, clap), -150, proud), L(L(296, 150, clap), 250, proud)] });
    const wr = seg(t, B[1] + .4, B[1] + 1.5), up = seg(t, B[1] + .5, B[1] + 1.2), hop = Math.abs(Math.sin(t * 9)) * 16 * seg(t, 1.05, 1.3) * (1 - seg(t, B[1] - .3, B[1]));
    kidA(AX + wob * 4, AY + sink - hop, AS, { t, exp: S.mix(S.mix('happy', 'laugh', .6 * seg(t, 1.0, 1.3)), 'worry', wr), look: [L(-.3, 0, place) + wob * .3, L(-.9, -.75, wr)], tilt: wob * .05, lean: wob * .012, sweat: hv > .45, frontArms: 1,
      L: [L(-150, -(96 * cs + 6), up), L(L(150, 96, place), -236, up)], R: [L(150, 96 * cs + 6, up), L(L(150, 96, place), -236, up)],
      hat: G => crown(G, wob * 8, -118 - lift, cs, wob * .09 + .03 * hv, t, { dull: hv > .8 }) });
    S.burst(g, cwx, cwy - 40, t, 1.02, '#fff', 14, 150);
    for (let i = 0; i < 5; i++) { const q = seg(t, 1.02 + i * .05, 1.7 + i * .05); if (q > 0 && q < 1) S.star5(g, cwx + (i - 2) * 80 * out(q), cwy - 60 - 190 * out(q) + 240 * q * q + Math.abs(i - 2) * 30, 22 * (1 - q), ['#ffd23f', '#ff6f91', '#5fd3ff'][i % 3], 5, q * 4); }
    if (hv > .15) for (const d of [-1, 1]) { const r0 = 118 * cs * AS + 22, a = d > 0 ? 0 : Math.PI, q = Math.abs(Math.sin(t * 6.3)); g.save(); g.globalAlpha = hv * (.4 + .6 * q); for (const dr of [0, 22]) { g.beginPath(); g.arc(cwx, cwy - 50 * cs * AS, r0 + dr, a - .32, a + .32); g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; g.stroke(); } g.restore(); }
    if (hv > .3) for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i * .33) % 1, x = cwx + (i - 1) * 78 * cs * AS; S.alpha(g, hv * (1 - q), () => S.line(g, [[x, cwy - 172 * cs * AS - 60 + q * 44], [x, cwy - 172 * cs * AS - 22 + q * 44]], '#fff', 9)); }
  });
  S.layer(g, cam, 1.35, () => fgPlant(t));
  S.layer(g, cam, 1, () => S.bubble(g, '?', WX + 208, 712, seg(t, B[2] + .55, B[2] + .85), { size: 84, w: 124, h: 116, tx: -50, ty: 96, col: '#e5383b' }));
  S.finish(g, t, { vig: .24 });
};
