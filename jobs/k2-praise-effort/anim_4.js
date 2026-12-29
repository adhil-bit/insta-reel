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
S.WHO.amma = { ...S.WHO.maya, top: '#1fa99a', top2: '#168377', legs: '#fff4dd' };
const B = [0, .322, .585].map(f => f * (D - .2));
const TY = 1250;
const ROOM = bake(1680, 2500, 300, 200, G => {
  G.fillStyle = S.grad(G, -200, 1500, ['#7a5ad8', '#9a7cf0', '#c9a8ff', '#ffc9de']); G.fillRect(-300, -200, 1680, 2500);
  G.globalAlpha = .1; for (let x = -280; x < 1380; x += 84) S.rect(G, x, -200, 40, 1700, 0, '#fff', 0); G.globalAlpha = 1;
  // window, late evening
  const wx = 60, wy = 250, ww = 420, wh = 520; G.save(); G.beginPath(); G.rect(wx, wy, ww, wh); G.clip(); G.fillStyle = S.grad(G, wy, wy + wh, ['#2b2a8c', '#7a3fb0', '#ff7a6b', '#ffd08a']); G.fillRect(wx, wy, ww, wh); S.ell(G, wx + 300, wy + 150, 50, 50, '#fff2c9', 0); S.glow(G, wx + 300, wy + 150, 190, 'rgba(255,240,190,.9)', .7); S.shape(G, () => { G.moveTo(wx, wy + wh); G.lineTo(wx, wy + 400); G.quadraticCurveTo(wx + 200, wy + 330, wx + ww, wy + 420); G.lineTo(wx + ww, wy + wh); G.closePath(); }, '#3a2a70', 6); S.palm(G, wx + 90, wy + 470, 300, 30, 0, '#2a1f66'); S.palm(G, wx + 360, wy + 500, 220, -24, 0, '#33267a'); G.restore();
  G.save(); G.lineJoin = 'round'; G.strokeStyle = INK; G.lineWidth = 36; G.strokeRect(wx, wy, ww, wh); G.strokeStyle = '#fff0c0'; G.lineWidth = 22; G.strokeRect(wx, wy, ww, wh); G.restore(); S.line(G, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], INK, 12); S.line(G, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], INK, 12); S.rect(G, wx - 30, wy + wh + 12, ww + 60, 30, 8, '#fff0c0', 8);
  for (const d of [0, 1]) S.shape(G, () => { const x0 = d ? wx + ww + 26 : wx - 26, s = d ? -1 : 1; G.moveTo(x0, wy - 40); G.lineTo(x0 + s * 120, wy - 40); G.quadraticCurveTo(x0 + s * 130, wy + 300, x0 + s * 30, wy + 400); G.quadraticCurveTo(x0 + s * 60, wy + 480, x0, wy + 560); G.closePath(); }, '#ff7a8f', 8); S.rect(G, wx - 60, wy - 62, ww + 120, 26, 10, '#8a4a2e', 7);
  // shelf on the right: books, bag, the hook the crown ends on
  S.rect(G, 720, 600, 420, 26, 6, '#8a4a2e', 8); for (let i = 0; i < 6; i++) S.rect(G, 890 + i * 30, 510 + (i % 3) * 10, 26, 90 - (i % 3) * 10, 3, ['#e5533d', '#ffd23f', '#3fb6a8', '#4a9ce8', '#ff8fab', '#7be08a'][i], 5); S.rect(G, 720, 880, 420, 26, 6, '#8a4a2e', 8);
  S.rect(G, 930, 770, 130, 112, 26, '#ef4f4f', 8); S.rect(G, 950, 820, 90, 46, 12, '#ffb347', 6); S.curve(G, [960, 772, 995, 720, 1030, 772], INK, 9);
  // floor
  G.fillStyle = S.grad(G, 1500, 2300, ['#8a4f7a', '#5a2f66']); G.fillRect(-300, 1500, 1680, 900);
});
const TABLE = bake(1680, 1200, 300, -1180, G => { S.poly(G, [[-60, TY], [1140, TY], [1260, 1400], [-180, 1400]], '#ffb86b', 9); G.globalAlpha = .22; for (const y of [1296, 1350]) S.line(G, [[-120, y], [1220, y]], '#9a5a37', 5); G.globalAlpha = 1; S.rect(G, -220, 1400, 1540, 60, 0, '#e08a3c', 9); S.rect(G, -220, 1460, 1540, 900, 0, '#b9623a', 9); for (const x of [-40, 380, 800]) { S.rect(G, x, 1500, 380, 300, 14, '#a85232', 7); S.ell(G, x + 190, 1580, 20, 20, '#ffd23f', 6); }
  const x = 300; S.poly(G, [[x - 150, 1282], [x + 4, 1290], [x - 6, 1384], [x - 180, 1374]], '#fffdf2', 6); S.poly(G, [[x + 4, 1290], [x + 158, 1282], [x + 184, 1374], [x - 6, 1384]], '#fffdf2', 6); S.text(G, '347 × 68', x - 84, 1312, { size: 30, col: '#3d4a9a', stroke: 0, font: 'Baloo, Inter' });
  // lamp
  S.rect(G, 0, 1300, 110, 22, 8, '#ef4f4f', 7); S.line(G, [[54, 1300], [30, 1150], [110, 1050]], INK, 20); S.line(G, [[54, 1300], [30, 1150], [110, 1050]], '#ef4f4f', 9); S.poly(G, [[70, 1010], [150, 1070], [190, 1010], [124, 960]], '#ffcf33', 8); });
const can = (x, y, s, rot) => S.at(g, x, y, s, rot, () => { S.curve(g, [60, -40, 150, -50, 150, 20], INK, 30); S.curve(g, [60, -40, 150, -50, 150, 20], '#ff8f2e', 15); S.curve(g, [150, 20, 150, 60, 70, 50], INK, 30); S.curve(g, [150, 20, 150, 60, 70, 50], '#ff8f2e', 15); S.poly(g, [[-70, 30], [-190, -60], [-176, -84], [-66, -10]], '#ff8f2e', 8); S.poly(g, [[-170, -96], [-214, -52], [-198, -40], [-158, -80]], '#ffd23f', 7); S.rect(g, -84, -66, 168, 132, 22, '#ffa53d', 9); S.rect(g, -84, -66, 168, 26, 10, '#ffcf6b', 6); S.star5(g, 0, 16, 26, '#fff', 5); });
const pencil = (x, y, rot, s = 1, col = '#4a9ce8') => S.at(g, x, y, s, rot, () => { S.rect(g, -8, -92, 16, 76, 3, col, 5); S.rect(g, -8, -104, 16, 14, 3, '#ff8fa3', 5); S.poly(g, [[-8, -16], [8, -16], [0, 4]], '#ffe6b8', 5); S.poly(g, [[-3, -3], [3, -3], [0, 4]], INK, 0); });
const AX = 330, AY = 1108, AS = .6, MX = 700, MY = 968, MS = .78, PX = 540, PY = 1352;
window.renderFrame = t => {
  const e = io(seg(t, 0, D)), cam = { x: L(560, 520, e), y: L(1000, 1020, e), z: 1.03 + .05 * e };
  const grab = io(seg(t, .15, .6)), liftK = io(seg(t, .6, 1.15)), fly = seg(t, 1.15, 1.9), pour = io(seg(t, B[1] + .1, B[1] + .6)) * (1 - io(seg(t, B[2] + .2, B[2] + .7))), grow = seg(t, B[1] + .5, B[2] + .4), wr = io(seg(t, B[2] + .1, B[2] + .55)), fl = seg(t, B[2] + .5, D - .3);
  // crown: on the head -> lifted by amma -> arcs to the shelf
  const hx = AX, hy = AY - 250 * AS, lx = AX + 110, ly = 800, sx = 800, sy = 598, fk = io(fly), cx = fly > 0 ? L(lx, sx, fk) : L(hx, lx, liftK), cy = fly > 0 ? L(ly, sy, fk) - Math.sin(fk * Math.PI) * 150 : L(hy, ly, liftK), crot = fly > 0 ? fk * TAU + L(.3, 0, fk) : L(.04, .3, liftK), cs = L(1.05 * AS, .5, fk);
  S.layer(g, cam, .5, () => { g.fillStyle = '#9a7cf0'; g.fillRect(-400, -400, 1900, 2800); });
  S.layer(g, cam, 1, () => { ROOM(g);
    S.glow(g, 150, 1100, 820, 'rgba(255,214,120,.95)', .55); S.glow(g, 560, 1150, 520, 'rgba(255,240,170,.9)', .3 + .3 * seg(t, B[1], B[2]));
    if (fly >= 1) { crown(g, sx, sy, .5, 0, t, { dull: 1 }); }
    // amma
    const hL = fly > 0 ? [L((lx + 70 - MX) / MS, -128, io(seg(fly, .1, .7))), L((ly - 20 - MY) / MS, 250, io(seg(fly, .1, .7)))] : [L(-128, (cx + 66 - MX) / MS, grab), L(250, (cy - 20 - MY) / MS, grab)];
    const canX = L(1250, PX + 196, pour), canY = L(1040, 1070, pour), canR = -.62 * io(seg(pour, .6, 1)), hc = [(canX + 150 * .8 * Math.cos(canR) - MX) / MS, (canY + 150 * .8 * Math.sin(canR) + 14 - MY) / MS], clap = 0, cp = 0;
    const aR = pour > .02 ? [L(128, hc[0], seg(pour, 0, .4)), L(250, hc[1], seg(pour, 0, .4))] : [L(128, 40 - cp, clap), L(250, 130, clap)], aL = pour > .02 || fly <= 0 || fly < 1 ? hL : hL;
    S.person(g, MX, MY, MS, 'amma', { t, seed: 5, legs: 'stand', exp: Object.assign({}, S.EXP.happy, { lid: 0, bh: 12, mo: .3 + .25 * Math.max(0, Math.sin(t * 8)) * seg(t, B[1], B[1] + .3) * (1 - seg(t, B[2] - .3, B[2])) }), look: [-.75, .25], tilt: -.08, frontArms: 1, L: clap > 0 && pour <= .02 ? [L(aL[0], -40 + cp, clap), L(aL[1], 130, clap)] : aL, R: aR });
    // Appu
    const sur = seg(t, .5, .9) * (1 - seg(t, 1.5, 2)), glad = seg(t, B[1] + .3, B[1] + .9), look = wr > .5 ? [.1, .9] : [L(L(.2, .7, sur), .9, glad * (1 - wr)), L(L(.1, -.7, sur), L(-.5, .4, seg(grow, .2, .5)), glad)];
    kidA(AX, AY, AS, { t, legs: 'none', exp: S.mix(S.mix(S.mix('sad', 'shock', sur), 'happy', glad), 'laugh', .45 * seg(t, B[2] + .9, B[2] + 1.4)), look, tilt: L(-.05, .05, glad), frontArms: 1, L: [-112, 176], R: [L(120, 30 + Math.sin(t * 11) * 34 * wr, wr), L(180, 186, wr)], hat: liftK <= 0 ? G => crown(G, 0, -118, 1.05, .04, t, { dull: 1 }) : null });
    TABLE(g);
    if (wr > 0) { const px = AX + (30 + Math.sin(t * 11) * 34) * AS, py = AY + 186 * AS; for (let i = 0; i < 4; i++) { const k = seg(t, B[2] + .5 + i * .3, B[2] + .85 + i * .3); if (k > 0) S.line(g, [[AX - 10, 1316 + i * 17], [AX - 10 + (130 - (i % 2) * 30) * k, 1318 + i * 17]], '#3d4a9a', 5); } pencil(px - 22, py + 80, -.45 + Math.sin(t * 11) * .1, 1.05); S.hand(g, px, py, 0, S.WHO.appu.skin); } else pencil(AX + 190, 1330, Math.PI / 2 + .1, 1);
    // the plant, watered
    plant(g, PX, PY, 1.1, .9 + 1.25 * io(grow) + .85 * out(fl), t);
    if (pour > .02) { can(canX, canY, .8, canR); S.hand(g, MX + aR[0] * MS, MY + aR[1] * MS, 0, S.WHO.amma.skin); const rx = canX + (-192 * Math.cos(canR) + 68 * Math.sin(canR)) * .8, ry = canY + (-192 * Math.sin(canR) - 68 * Math.cos(canR)) * .8; if (pour > .8) for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const q = ((t * 1.8 + i / 6 + j * .13) % 1), x = rx - 14 - q * (30 + j * 22), y = ry + q * q * (PY - 150 - ry) + q * 20; S.ell(g, x, y, 7, 10, '#8fe0ff', 4); } }
    if (grow > 0 && grow < 1) for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i * .25) % 1; tw4(g, PX + Math.sin(i * 2.1) * 90, PY - 120 - q * 160, 18 * Math.sin(q * Math.PI), 1, '#eaffc2'); }
    S.burst(g, PX, PY - 300, t, B[2] + .9, '#fff', 12, 120);
    if (fly < 1 && liftK > 0) crown(g, cx, cy, cs, crot, t, { dull: fly > .3 }); if (fly > 0 && fly < 1) for (let i = 1; i < 4; i++) { const k2 = io(Math.max(0, fly - i * .06)); tw4(g, L(lx, sx, k2), L(ly, sy, k2) - Math.sin(k2 * Math.PI) * 150, 16 - i * 3, .8 - i * .2, '#fff7c2'); }
  });
  const z = 46, s = 'നീ എത്ര നന്നായി ശ്രമിച്ചു!', w = S.textW(g, s, z) + z * 1.3; S.bubble(g, s, 76 + w / 2, 706, seg(t, B[1] + .05, B[1] + .35), { size: z, tx: w / 2 - 10, ty: 86, bg: '#eaffd8' });
  S.finish(g, t, { vig: .26 });
};
