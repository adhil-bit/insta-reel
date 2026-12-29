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
S.WHO.a1 = { ...S.WHO.man, top: '#4d7be0', top2: '#345cb5' }; S.WHO.c1 = { ...S.WHO.kid, skin: S.WHO.man.skin, dark: S.WHO.man.dark, top: '#4d7be0', top2: '#345cb5' };
S.WHO.a2 = { ...S.WHO.anu, top: '#ff6f59', top2: '#d94f45' }; S.WHO.c2 = { ...S.WHO.kid, skin: S.WHO.anu.skin, dark: S.WHO.anu.dark, hair: S.WHO.anu.hair, hs: 'long', fem: 1, top: '#ff6f59', top2: '#d94f45', legs: '#4a56b8' };
S.WHO.a3 = { ...S.WHO.uncle, top: '#b45fd0', top2: '#8a3fa8' }; S.WHO.c3 = { ...S.WHO.kid, skin: S.WHO.uncle.skin, dark: S.WHO.uncle.dark, top: '#b45fd0', top2: '#8a3fa8', legs: '#3b3550' };
const B = [0, .769].map(f => f * (D - .2));
const GY = 1250;
const SET = bake(1680, 2500, 300, 200, G => {
  G.fillStyle = S.grad(G, -200, GY, ['#3b2a9c', '#b0409a', '#ff6f6b', '#ffb85c', '#ffe48a']); G.fillRect(-300, -200, 1680, GY + 220);
  S.glow(G, 540, 1040, 700, 'rgba(255,240,170,.95)', .9); S.ell(G, 540, 1060, 150, 150, '#fff0a0', 0); for (const [x, y, s] of [[120, 420, .7], [820, 560, .5], [420, 660, .36]]) S.cloud(G, x, y, s, 'rgba(255,190,200,.75)', 0);
  // school: long tiled building with a veranda
  S.rect(G, -260, 930, 1600, 330, 0, '#ffe9c2', 9); for (let i = 0; i < 9; i++) { const x = -220 + i * 180; if (i % 2) { S.rect(G, x + 30, 1010, 110, 240, 8, '#3d7fd0', 7); S.line(G, [[x + 85, 1010], [x + 85, 1250]], INK, 5); } else { S.rect(G, x + 24, 1010, 124, 110, 8, '#8fd0e0', 7); S.line(G, [[x + 86, 1010], [x + 86, 1120]], INK, 5); } S.rect(G, x - 12, 930, 24, 330, 4, '#fff8e8', 6); }
  S.poly(G, [[-340, 950], [-200, 780], [1280, 780], [1420, 950]], '#d8573f', 9); G.globalAlpha = .4; for (let i = -9; i <= 9; i++) S.line(G, [[540 + i * 82, 784], [540 + i * 92, 946]], '#8c2f2a', 6); G.globalAlpha = 1; S.rect(G, -220, 760, 1520, 30, 10, '#b9433a', 7); S.rect(G, 420, 850, 240, 60, 12, '#fff', 7); for (let i = 0; i < 4; i++) S.rect(G, 446 + i * 50, 872, 36, 14, 6, '#b9c4dc', 0);
  S.palm(G, -60, 1250, 520, 60, 0, '#2a7a5a'); S.palm(G, 1120, 1250, 560, -70, 0, '#2a7a5a'); S.tree(G, 1010, 1256, .9, '#2f8a58', 0); S.tree(G, 60, 1256, .7, '#3a9a62', 0);
  G.fillStyle = S.grad(G, GY, 2300, ['#f2b56b', '#e08f4f', '#b8603e', '#8a3f3a']); G.fillRect(-300, GY, 1680, 1100); S.line(G, [[-300, GY], [1380, GY]], INK, 9);
  const R = S.rnd(3); G.globalAlpha = .22; for (let i = 0; i < 90; i++) { const k = R(), y = GY + 14 + k * k * 900, x = -280 + R() * 1640; S.ell(G, x, y, 10 + k * 26, 3 + k * 7, i % 2 ? '#7a3a2a' : '#ffe6b8', 0); } G.globalAlpha = 1;
  // hopscotch
  for (let i = 0; i < 5; i++) { const y = 1560 + i * 80, w = 120 + i * 26; S.poly(G, [[540 - w, y], [540 + w, y], [540 + w + 26, y + 76], [540 - w - 26, y + 76]], null, 7, 'rgba(255,255,255,.75)'); if (i % 2) S.line(G, [[540, y], [540, y + 76]], 'rgba(255,255,255,.75)', 7); }
});
const PAIRS = [[196, 'a1', 'c1', 2, 4], [540, 'a2', 'c2', 5, 6], [884, 'a3', 'c3', 8, 9]];
window.renderFrame = t => {
  const e = io(seg(t, 0, D)), cam = { x: 540, y: L(1030, 1000, e), z: L(1.0, 1.06, e) }, ask = seg(t, B[1], B[1] + .4);
  S.layer(g, cam, .5, () => { g.fillStyle = '#3b2a9c'; g.fillRect(-400, -400, 1900, 2800); });
  S.layer(g, cam, 1, () => { SET(g); S.lights(g, -80, 560, 540, 580, 30, 7, t); S.lights(g, 540, 580, 1160, 556, 30, 7, t + 1);
    PAIRS.forEach(([x, a, c2, sa, sc], i) => { const inA = back(seg(t, -.5 + i * .14, -.05 + i * .14)), inC = back(seg(t, .25 + i * .22, .65 + i * .22)), ax = x - 52, cx = x + 88, ay = 1006, cy = 1138, AS = .6, CS = .4, th = seg(t, 1 + i * .3, 1.5 + i * .3), wave = seg(t, B[1] + .1 + i * .1, B[1] + .4 + i * .1), wv = Math.sin(t * 9 + i) * 30;
      sh(g, ax, ay + 586 * AS, 130, .3 * inA); S.at(g, ax, ay + 348, inA, 0, () => S.person(g, 0, -348, AS, a, { t, seed: sa, legs: 'stand', exp: S.mix(S.mix('calm', 'happy', .4), 'happy', ask), look: [0, L(0, -.5, th * (1 - ask))], tilt: (i - 1) * -.04, frontArms: 1, R: i === 1 ? [L(128, 150, th), L(296, 250, th)] : undefined, L: [L(-128, i === 2 ? -30 : -60, th * (i !== 1 ? 1 : 0) * (1 - ask)), L(296, i === 2 ? 0 : 20, th * (i !== 1 ? 1 : 0) * (1 - ask))] }));
      if (inC > 0) { S.glow(g, cx, cy + 40, 230, 'rgba(255,250,200,.95)', inC * (.55 + .15 * Math.sin(t * 3 + i))); sh(g, cx, cy + 586 * CS, 90, .22 * inC); S.at(g, cx, cy + 232, inC, 0, () => S.person(g, 0, -232 - Math.abs(Math.sin(t * 8 + i)) * 10 * wave, CS, c2, { t, seed: sc, legs: 'stand', exp: S.mix('happy', 'laugh', wave * .2), look: [0, 0], tilt: (i - 1) * .05, frontArms: 1, R: [L(128, 190, wave), L(296, -60 + wv, wave)], hat: c2 === 'c2' ? null : null }));
        for (let k = 0; k < 3; k++) { const q = (t * .6 + k / 3 + i * .2) % 1; tw4(g, cx + Math.sin(k * 2.3 + i) * 80, cy + 160 - q * 230, 15 * Math.sin(q * Math.PI) * inC, 1, '#fff7c2'); } }
      // empty speech bubble with thinking dots
      const bk = seg(t, 1.1 + i * .3, 1.45 + i * .3), by = 752 + (i === 1 ? -44 : 0) + Math.sin(t * 2 + i) * 6, pulse = 1 + .06 * Math.sin(t * 6 + i) * ask;
      S.bubble(g, '', x - 10, by, bk * pulse, { w: 236, h: 150, tx: -30, ty: 118, bg: ['#fff', '#fff7c2', '#fff'][i], draw: G => { for (let k = 0; k < 3; k++) { const u = Math.max(0, Math.sin(t * 5 - k * .9 + i)); S.ell(G, -56 + k * 56, 4 - u * 16, 17, 17, ['#4d7be0', '#ff6f59', '#b45fd0'][i], 6); } } }); });
  });
  // point down to the comments
  if (ask > 0) { const y = 1590 + Math.abs(Math.sin(t * 5)) * 46; S.at(g, 540, y, back(ask), 0, () => { S.poly(g, [[-44, -150], [44, -150], [44, -20], [110, -20], [0, 110], [-110, -20], [-44, -20]], '#ffd23f', 11); g.globalAlpha = .35; S.poly(g, [[14, -140], [36, -140], [36, -12], [86, -12], [14, 76]], '#f29f1c', 0); g.globalAlpha = 1; }); for (const d of [-1, 1]) S.at(g, 540 + d * 250, 1640, back(ask), d * .12, () => { S.rect(g, -70, -50, 140, 92, 26, '#fff', 8); S.poly(g, [[-30, 38], [-44, 76], [6, 40]], '#fff', 7); S.rect(g, -32, 30, 36, 12, 0, '#fff', 0); for (let k = 0; k < 3; k++) S.ell(g, -36 + k * 36, -4, 10, 10, INK, 0); }); }
  S.finish(g, t, { vig: .26 });
};
