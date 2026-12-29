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
S.WHO.k1 = { ...S.WHO.kid, top: '#ff8f2e', top2: '#d86d14', skin: '#b87849', dark: '#955a35' }; S.WHO.k2 = { ...S.WHO.kid, hs: 'pony', fem: 1, top: '#b45fd0', top2: '#8a3fa8', legs: '#4b3a7a' }; S.WHO.k3 = { ...S.WHO.kid, top: '#ef4f4f', top2: '#c23434', skin: '#e0a273', dark: '#c07c55', legs: '#3b3550' }; S.WHO.k4 = { ...S.WHO.kid, hs: 'pony', fem: 1, top: '#2fb8a6', top2: '#1f8f82', skin: '#b87849', dark: '#955a35', legs: '#39406b' };
const B = [0, .103, .236, .667].map(f => f * (D - .2));
const PATH = [[600, 1322], [790, 1262], [940, 1176], [780, 1092], [630, 1010], [790, 934], [896, 870]], PL = []; let PT = 0; for (let i = 1; i < PATH.length; i++) { const d = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); PL.push(d); PT += d; }
const onPath = u => { let d = cl(u) * PT; for (let i = 0; i < PL.length; i++) { if (d <= PL[i] || i === PL.length - 1) { const k = Math.min(1, d / PL[i]); return [L(PATH[i][0], PATH[i + 1][0], k), L(PATH[i][1], PATH[i + 1][1], k)]; } d -= PL[i]; } };
const door = (G, x, y, s, col, o = {}) => S.at(G, x, y, s, 0, () => { S.shape(G, () => { G.moveTo(-92, 0); G.lineTo(-92, -170); G.quadraticCurveTo(-92, -262, 0, -262); G.quadraticCurveTo(92, -262, 92, -170); G.lineTo(92, 0); G.closePath(); }, o.frame || '#fff0c0', 9); S.shape(G, () => { G.moveTo(-68, 0); G.lineTo(-68, -168); G.quadraticCurveTo(-68, -238, 0, -238); G.quadraticCurveTo(68, -238, 68, -168); G.lineTo(68, 0); G.closePath(); }, col, 7); S.line(G, [[0, -236], [0, 0]], 'rgba(30,12,40,.35)', 5); S.ell(G, 40, -100, 10, 10, '#ffd23f', 5); S.rect(G, -110, -8, 220, 22, 6, o.step || '#c98a5a', 7); });
const SET = bake(1680, 2500, 300, 200, G => {
  G.fillStyle = S.grad(G, -200, 1350, ['#12a5c9', '#49cbd6', '#b5efcf', '#fff6b8']); G.fillRect(-300, -200, 1680, 1700);
  S.glow(G, 900, 640, 620, 'rgba(255,246,170,.95)', .95); for (let i = 0; i < 14; i++) { const a = -Math.PI + i / 13 * Math.PI; S.poly(G, [[900, 660], [900 + Math.cos(a - .05) * 1500, 660 + Math.sin(a - .05) * 1500], [900 + Math.cos(a + .05) * 1500, 660 + Math.sin(a + .05) * 1500]], 'rgba(255,255,255,.16)', 0); } S.ell(G, 900, 640, 92, 92, '#ffe45e', 9);
  S.shape(G, () => { G.moveTo(-300, 1250); G.lineTo(-300, 960); G.quadraticCurveTo(-60, 800, 200, 940); G.quadraticCurveTo(420, 860, 640, 1000); G.lineTo(640, 1250); G.closePath(); }, '#6fcf9a', 8); S.shape(G, () => { G.moveTo(-300, 1260); G.lineTo(-300, 1060); G.quadraticCurveTo(100, 980, 520, 1090); G.lineTo(700, 1260); G.closePath(); }, '#4fbf7a', 8);
  // meadow
  G.fillStyle = S.grad(G, 1130, 2300, ['#8fe070', '#5cc45a', '#2f9a58']); S.shape(G, () => { G.moveTo(-300, 1150); G.quadraticCurveTo(200, 1110, 700, 1190); G.lineTo(1380, 1250); G.lineTo(1380, 2300); G.lineTo(-300, 2300); G.closePath(); }, G.fillStyle, 9);
  // the hill: stepped rock
  const hill = () => { G.moveTo(430, 1420); G.quadraticCurveTo(470, 1240, 560, 1150); G.lineTo(530, 1030); G.quadraticCurveTo(600, 900, 700, 880); G.lineTo(730, 800); G.quadraticCurveTo(850, 770, 1000, 790); G.lineTo(1380, 760); G.lineTo(1380, 1500); G.closePath(); };
  S.shape(G, hill, '#f08a4b', 10); G.save(); G.beginPath(); hill(); G.clip(); G.fillStyle = S.grad(G, 780, 1450, ['#ffb35c', '#f08a4b', '#d8603e', '#b84a3a']); G.fillRect(400, 700, 1000, 800); G.fillStyle = 'rgba(120,30,40,.2)'; G.beginPath(); G.moveTo(1010, 760); G.lineTo(1380, 740); G.lineTo(1380, 1500); G.lineTo(960, 1500); G.quadraticCurveTo(1080, 1100, 1010, 760); G.fill();
  const R = S.rnd(4); for (let i = 0; i < 50; i++) { const x = 440 + R() * 640, y = 800 + R() * 620, r = 8 + R() * 16; G.fillStyle = i % 2 ? 'rgba(120,30,40,.18)' : 'rgba(255,230,170,.25)'; G.beginPath(); G.ellipse(x, y, r * 1.5, r * .5, 0, 0, TAU); G.fill(); } G.restore();
  // zig-zag path with ledges
  G.lineJoin = G.lineCap = 'round'; G.beginPath(); PATH.forEach((p, i) => i ? G.lineTo(p[0], p[1] + 10) : G.moveTo(p[0] - 60, p[1] + 22)); G.strokeStyle = INK; G.lineWidth = 58; G.stroke(); G.strokeStyle = '#ffe2a0'; G.lineWidth = 42; G.stroke(); G.strokeStyle = 'rgba(190,110,50,.45)'; G.lineWidth = 6; G.setLineDash([4, 26]); G.stroke(); G.setLineDash([]);
  for (const [x, y, s] of [[500, 1180, 1], [1000, 1060, .8], [560, 930, .7], [1010, 900, .6]]) for (let i = -2; i <= 2; i++) S.curve(G, [x + i * 6 * s, y, x + i * 10 * s, y - 34 * s, x + i * 20 * s, y - (56 - Math.abs(i) * 12) * s], '#3f9b57', 9 * s);
  // easy side: flat lane, tree, flowers
  G.beginPath(); G.moveTo(520, 1330); G.quadraticCurveTo(360, 1290, 200, 1200); G.strokeStyle = INK; G.lineWidth = 78; G.stroke(); G.strokeStyle = '#ffd98a'; G.lineWidth = 62; G.stroke();
  S.tree(G, 20, 1180, 1.25, '#2f9a5c', 0); S.tree(G, 380, 1130, .6, '#3fae6a', 0);
  const R2 = S.rnd(8); for (let i = 0; i < 26; i++) { const x = -200 + R2() * 760, y = 1230 + R2() * 500; if (Math.abs(y - (1200 + (x - 200) * .42)) > 70) { S.line(G, [[x, y], [x, y - 22]], '#2f8a58', 5); S.ell(G, x, y - 26, 11, 11, ['#ff6f91', '#fff', '#ffd23f'][i % 3], 4); } }
  door(G, 178, 1180, .86, '#4fc47a', { frame: '#fff7d6' }); S.rect(G, 138, 1040, 80, 44, 10, '#fff', 6); S.text(G, '1+1', 178, 1064, { size: 30, col: INK, stroke: 0, font: 'Baloo, Inter' });
  door(G, 912, 868, .74, '#e5484d', { frame: '#ffe9a0', step: '#b84a3a' }); S.star5(G, 912, 760, 22, '#ffd23f', 5); S.rect(G, 836, 618, 152, 48, 10, '#16503f', 6, '#fff0c0'); S.text(G, '347×68', 912, 644, { size: 32, col: '#fff', stroke: 0, font: 'Baloo, Inter' });
  S.line(G, [[1000, 870], [1000, 690]], INK, 14); S.line(G, [[1000, 870], [1000, 690]], '#fff0c0', 6); S.poly(G, [[1000, 692], [1068, 714], [1000, 740]], '#ffd23f', 6);
});
const sprout = (G, y, t) => { S.line(G, [[0, y], [0, y - 34]], INK, 13); S.line(G, [[0, y], [0, y - 34]], '#3fa34d', 6); const w = Math.sin(t * 4) * .12; for (const d of [-1, 1]) S.at(G, 0, y - 32, [d, 1], -.55 + w * d, () => S.shape(G, () => { G.moveTo(0, 0); G.quadraticCurveTo(40, -44, 96, -8); G.quadraticCurveTo(44, 26, 0, 0); }, d > 0 ? '#58c060' : '#7ad66a', 7)); };
const KS = .28, FT = 580 * KS;
const walker = (who, x, y, mv, t, sd, o = {}) => { sh(g, x, y + 6, 70, .22); const run = mv > .02; S.person(g, x, y - FT - (run ? Math.abs(Math.sin(t * 9 + sd)) * 7 : 0), KS, who, Object.assign({ t, seed: sd, legs: run ? 'run' : 'stand', ph: t * 9 + sd, exp: 'happy', look: [0, 0], L: run ? [-140, 230 + Math.sin(t * 9 + sd) * 50] : undefined, R: run ? [140, 230 - Math.sin(t * 9 + sd) * 50] : undefined }, o)); };
window.renderFrame = t => {
  const T2 = B[2], T3 = B[3], d2 = T3 - T2, d3 = D - T3;
  const e = io(seg(t, 0, D)), i0 = io(seg(t, 0, 1.1)), cam = { x: L(540, 556, e), y: L(880, 1000, i0) + 10 * e, z: L(1.0, 1.05, i0) + .03 * e };
  S.layer(g, cam, .25, () => { g.fillStyle = '#12a5c9'; g.fillRect(-400, -400, 1900, 2800); });
  S.layer(g, cam, 1, () => { SET(g); S.cloud(g, 180 + t * 14, 700, .5, '#fff', 6, t); S.cloud(g, 640 - t * 8, 560, .36, '#fff', 5, t);
    S.glow(g, 178, 1090, 190, 'rgba(190,255,170,.9)', .35 + .25 * Math.sin(t * 3)); S.glow(g, 912, 780, 210, 'rgba(255,220,120,.95)', .4 + .3 * Math.sin(t * 3 + 1));
    const list = [];
    // crown group: two take the easy door, one takes the hill
    const eA = io(seg(t, T2 + .15, T2 + d2 * .62)), eK = io(seg(t, T2 + .45, T2 + d2 * .8)), hK = seg(t, T2 + .6, T2 + d2) * .3;
    const pA = [L(440, 286, eA), L(1338, 1228, eA)], pK = [L(350, 96, eK), L(1352, 1262, eK)], pH = hK > 0 ? onPath(hK) : [530, 1348]; if (hK > 0 && hK < .02) { }
    const st = [L(530, 600, seg(hK, 0, .02)), L(1348, 1322, seg(hK, 0, .02))];
    list.push([pA[1], () => walker('appu', pA[0], pA[1], eA * (1 - eA), t, 3, { exp: S.mix('happy', 'smug', eA), look: [L(0, -.5, eA * (1 - eA) * 4), 0], hat: G => crown(G, 0, -118, 1.05, .04, t), R: eA >= 1 ? [200, -30 + Math.sin(t * 6) * 22] : undefined, frontArms: eA >= 1 }) ]);
    list.push([pK[1], () => walker('k1', pK[0], pK[1], eK * (1 - eK), t, 5, { hat: G => crown(G, 0, -118, 1.05, -.04, t) })]);
    const pHH = hK > 0 ? pH : st; list.push([pHH[1], () => walker('k2', pHH[0], pHH[1], (hK > 0 && hK < .299 && (t < T3 || true)) ? 1 : 0, t, 8, { hat: G => crown(G, 0, -124, 1.0, .03, t), exp: S.mix('happy', 'think', seg(hK, .1, .3)) })]);
    // effort group: two climb (Meenu slips once and climbs on), one takes the easy door
    const c = seg(t, T3 + .1, D - .15), uM = c < .42 ? L(0, .56, c / .42) : c < .58 ? L(.56, .42, out((c - .42) / .16)) : L(.42, .8, io((c - .58) / .42)), slip = c > .42 && c < .6, uR = L(0, .97, io(seg(c, .22, .95))), eG = io(seg(t, T3 + .4, T3 + d3 * .8));
    const pM = c > 0 ? onPath(uM) : [680, 1344], pR = c > .22 ? onPath(uR) : [770, 1350], pG = [L(850, 350, eG), L(1338, 1296, eG)];
    list.push([pM[1], () => { const sl = slip ? Math.sin((c - .42) / .18 * Math.PI) : 0; walker('meenu', pM[0], pM[1], c > 0 && c < 1 && !slip ? 1 : 0, t, 7, { hat: G => { pig(t)(G, 0); sprout(G, -138, t); }, exp: S.mix(Object.assign({}, S.EXP.happy, { bt: -.4 }), 'shock', sl), lean: -.3 * sl, L: slip ? [-190, 20] : undefined, R: slip ? [190, 0] : undefined, frontArms: slip });
      if (slip) for (let i = 0; i < 3; i++) S.alpha(g, (1 - sl * .3) * .8, () => S.ell(g, pM[0] + 40 + i * 26, pM[1] - 6 - i * 10, 14 + i * 5, 10 + i * 4, '#fff3d6', 0)); }]);
    list.push([pR[1], () => walker('k3', pR[0], pR[1], c > .22 && uR < .965 ? 1 : 0, t, 11, { hat: G => sprout(G, -166, t), exp: uR > .96 ? 'laugh' : 'happy', L: uR > .96 ? [-200, -40 + Math.sin(t * 8) * 26] : undefined, R: uR > .96 ? [200, -40 - Math.sin(t * 8) * 26] : undefined, frontArms: uR > .96 })]);
    list.push([pG[1], () => walker('k4', pG[0], pG[1], eG * (1 - eG), t, 13, { hat: G => sprout(G, -150, t) })]);
    list.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
    if (c > .58 && c < .75) tw4(g, pM[0] - 50, pM[1] - 250, 30 * Math.sin((c - .58) / .17 * Math.PI), 1, '#fff7c2');
    if (uR > .96) { S.burst(g, pR[0], pR[1] - 250, t, T3 + .1 + .95 * (d3 - .25), '#fff', 12, 110); }
  });
  S.layer(g, cam, 1.3, () => { for (const [x, y, s, c2] of [[300, 1800, 1.5, '#ff6f91'], [760, 1780, 1.7, '#ffd23f'], [930, 1860, 1.3, '#fff'], [520, 1870, 1.2, '#ff8fab']]) { const w = Math.sin(t * 1.4 + x) * 8 * s; S.curve(g, [x, y, x + w * .4, y - 60 * s, x + w, y - 110 * s], INK, 13 * s); S.curve(g, [x, y, x + w * .4, y - 60 * s, x + w, y - 110 * s], '#2f8a58', 7 * s); for (let i = 0; i < 5; i++) S.ell(g, x + w + Math.cos(i * 1.257 + t * .3) * 24 * s, y - 110 * s + Math.sin(i * 1.257 + t * .3) * 24 * s, 17 * s, 17 * s, c2, 5); S.ell(g, x + w, y - 110 * s, 13 * s, 13 * s, '#ffb347', 5); } for (const [x, y, s] of [[-40, 1640, 2.6], [1090, 1700, 2.8], [220, 1760, 2]]) for (let i = -2; i <= 2; i++) { const w = Math.sin(t * 1.5 + x) * 8; S.curve(g, [x + i * 6 * s, y, x + i * 10 * s, y - 34 * s, x + (i * 20 + w) * s, y - (60 - Math.abs(i) * 12) * s], INK, 11 * s); S.curve(g, [x + i * 6 * s, y, x + i * 10 * s, y - 34 * s, x + (i * 20 + w) * s, y - (60 - Math.abs(i) * 12) * s], i % 2 ? '#2f8a58' : '#3fae6a', 8 * s); } });
  // the study, as a clipboard
  const k1 = seg(t, B[1] + .05, B[1] + .4) * (1 - seg(t, T3 + d3 * .55, T3 + d3 * .55 + .25)); if (k1 > 0) S.at(g, 286, 742, back(k1) * .88, -.06 + Math.sin(t * 2) * .012, () => { S.rect(g, -184, -92, 380, 200, 18, 'rgba(30,12,40,.35)', 0); S.rect(g, -190, -100, 380, 200, 18, '#b9733a', 8); S.rect(g, -170, -80, 340, 160, 8, '#fffdf2', 6); S.rect(g, -44, -118, 88, 40, 10, '#cfd6e6', 7); S.text(g, '1998', -44, -2, { size: 96, col: '#e5383b', stroke: 0, font: 'Baloo, Inter' }); for (let i = 0; i < 3; i++) S.rect(g, 84 + i * 26, 34 - (i + 1) * 26, 18, (i + 1) * 26, 3, ['#4a9ce8', '#3fb6a8', '#ffb347'][i], 4); S.line(g, [[76, 36], [160, 36]], INK, 5); });
  S.burst(g, 286, 742, t, B[1] + .05, '#fff', 12, 250);
  S.tag(g, 'എളുപ്പമുള്ളത്', 250, 908, seg(t, T2 + .3, T2 + .6), { size: 50, bg: '#c8ffb0', rot: -.03 });
  S.tag(g, 'പിടിച്ചുനിന്നു', 340, 742, seg(t, T3 + d3 * .7, T3 + d3 * .7 + .3), { size: 64, bg: '#ffd23f', rot: .03 });
  S.finish(g, t, { vig: .24 });
};
