const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const B = [0, .071, .426, .73].map(f => f * (D - .2));
// generic Company officer: red coat, bicorne hat. No emblems.
S.WHO.off = { skin: '#f0c4a0', dark: '#d39c7c', hair: '#8a5a30', hs: 'short', top: '#c8323f', top2: '#98202e', legs: '#f0e8d8' };
const _hat = S.hat; S.hat = (g2, k, dx = 0) => { if (k !== 'bic') return _hat(g2, k, dx); g2.save(); g2.translate(dx, 0); S.shape(g2, () => { g2.moveTo(-158, -62); g2.bezierCurveTo(-120, -150, -50, -196, 0, -200); g2.bezierCurveTo(50, -196, 120, -150, 158, -62); g2.quadraticCurveTo(0, -112, -158, -62); }, '#2b2233', 8); S.curve(g2, [-140, -76, 0, -128, 140, -76], '#e8b84a', 8); S.ell(g2, 0, -150, 15, 15, '#e8b84a', 5); g2.restore(); };
const coat = () => { for (let i = 0; i < 4; i++) S.ell(g, 0, 100 + i * 58, 10, 10, '#f2c24e', 4); for (const d of [-1, 1]) S.ell(g, d * 104, 40, 34, 16, '#f2c24e', 6, INK, d * .25); S.poly(g, [[-46, 8], [0, 62], [-8, 88], [-68, 30]], '#fff4dd', 5); S.poly(g, [[46, 8], [0, 62], [8, 88], [68, 30]], '#fff4dd', 5); };
// stylised king silhouette: crown, shawl, sword. origin = feet, ~730 tall. pose 'up' | 'side'
const king = (q, x, y, s, col, o = {}) => S.at(q, x, y, s, o.r || 0, () => {
  const sw = o.sw || 0, F = fn => S.shape(q, fn, col, 0), ln = (p, w) => S.line(q, p, col, w);
  F(() => { q.moveTo(-112, -468); q.bezierCurveTo(-200 + sw, -380, -210 + sw * 2, -220, -236 + sw * 3, -90); q.quadraticCurveTo(-170 + sw * 2, -120, -128, -80); q.quadraticCurveTo(-120, -300, -84, -440); q.closePath(); });
  if (o.pose === 'side') { F(() => { q.moveTo(156, -330); q.lineTo(158, -44); q.lineTo(170, 0); q.lineTo(182, -44); q.lineTo(184, -330); q.closePath(); }); ln([[132, -332], [208, -332]], 16); ln([[170, -332], [170, -388]], 18); ln([[108, -452], [156, -436], [170, -392]], 40); }
  else { F(() => { q.moveTo(152, -430); q.lineTo(150, -730); q.lineTo(166, -782); q.lineTo(182, -730); q.lineTo(180, -430); q.closePath(); }); ln([[126, -428], [206, -428]], 16); ln([[166, -428], [166, -372]], 18); ln([[108, -452], [198, -352], [166, -398]], 40); }
  ln([[-108, -452], [-180, -372], [-84, -318]], 40);
  F(() => { q.moveTo(-80, -310); q.lineTo(80, -310); q.quadraticCurveTo(104, -150, 122, 0); q.lineTo(-122, 0); q.quadraticCurveTo(-104, -150, -80, -310); });
  F(() => { q.moveTo(-78, -300); q.quadraticCurveTo(-96, -400, -120, -462); q.quadraticCurveTo(-60, -500, 0, -490); q.quadraticCurveTo(60, -500, 120, -462); q.quadraticCurveTo(96, -400, 78, -300); q.closePath(); });
  q.fillStyle = col; q.fillRect(-22, -524, 44, 44); S.ell(q, 0, -552, 50, 56, col, 0); for (const d of [-1, 1]) S.ell(q, d * 54, -540, 9, 12, col, 0);
  F(() => { q.moveTo(-60, -590); q.lineTo(-74, -652); q.lineTo(-42, -630); q.quadraticCurveTo(-34, -712, 0, -722); q.quadraticCurveTo(34, -712, 42, -630); q.lineTo(74, -652); q.lineTo(60, -590); q.quadraticCurveTo(0, -606, -60, -590); }); S.ell(q, 0, -734, 11, 11, col, 0);
});
// blurred wall shadow, drawn once
const SH = S.mk(720, 1140), sh = SH.getContext('2d'); sh.filter = 'blur(7px)'; king(sh, 370, 1100, 1.3, '#1d0a2c', { pose: 'up' });
const letter = (x, y, s, r, kLines, kQ, sq = 1) => S.at(g, x, y, [s, s * sq], r, () => {
  S.rect(g, -142, -162, 300, 340, 8, 'rgba(20,6,30,.35)', 0); S.rect(g, -150, -170, 300, 340, 8, '#f8e8bf', 8); S.poly(g, [[150, -170], [150, -120], [104, -170]], '#e0c890', 6);
  g.save(); g.globalAlpha = 1 - kQ * .78; const R = S.rnd(7); for (let i = 0; i < 8; i++) { const k = seg(kLines, i / 8, (i + 1) / 8), w = (i === 7 ? 120 : 236) * k, y0 = -126 + i * 32; if (k <= 0) continue; g.beginPath(); for (let u = 0; u <= w; u += 12) g.lineTo(-118 + u, y0 + (R() - .5) * 12); g.strokeStyle = '#3b2450'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; g.stroke(); } g.restore();
  S.ell(g, 96, 128, 24, 22, '#c8323f', 6);
  if (kQ > 0) { S.glow(g, 0, -10, 230, 'rgba(255,214,110,.9)', kQ * .8); S.at(g, 0, -20, back(kQ) * (1 + .05 * Math.sin(kQ * 40)), 0, () => S.text(g, '?', 0, 0, { size: 250, col: '#c8323f', stroke: 26, ink: '#fff6dc' })); }
});
const quill = (x, y, r) => S.at(g, x, y, 1, r, () => { S.shape(g, () => { g.moveTo(0, 0); g.quadraticCurveTo(-34, -90, -6, -190); g.quadraticCurveTo(40, -100, 0, 0); }, '#fff8ea', 6); S.line(g, [[0, 26], [-3, -170]], INK, 4); for (let i = 0; i < 4; i++) S.line(g, [[-2, -50 - i * 30], [-20, -66 - i * 30]], 'rgba(42,24,56,.4)', 3); });
window.renderFrame = t => {
  const fl = 1 + .05 * Math.sin(t * 9) + .03 * Math.sin(t * 23), push = io(seg(t, B[1], B[1] + 1.8)), k2 = io(seg(t, B[2] + .1, B[2] + .9)), k3 = seg(t, B[3], B[3] + .5), wr = seg(t, B[2] + .5, B[3]);
  const cam = { x: L(560, 540, push), y: L(1010, 1000, push), z: 1.02 + .05 * push + t * .004 };
  S.layer(g, cam, .55, () => {
    S.sky(g, ['#24103a', '#6a2446', '#c05a3c']);
    S.glow(g, 640, 1060, 1100, 'rgba(255,170,70,1)', fl); S.glow(g, 760, 1040, 640, 'rgba(255,220,130,.95)', .8 * fl);
    for (let i = 0; i < 9; i++) S.line(g, [[-100 + i * 165, -200], [-100 + i * 165, 1320]], 'rgba(30,8,36,.22)', 6);
    S.rect(g, -300, 1190, 1700, 34, 0, '#3a1630', 0); S.rect(g, -300, 1224, 1700, 500, 0, '#4a1c34', 0);
    // the huge shadow of the king, breathing with the candle
    const gs = 1 + .07 * push + .04 * io(k3) + (fl - 1) * .12;
    S.glow(g, 730, 900, 560, 'rgba(255,205,96,.9)', io(k3) * .6);
    g.save(); g.globalAlpha = .93; g.translate(740 + Math.sin(t * 9) * 2, 1600); g.scale(gs, gs); g.drawImage(SH, -370, -1100); g.restore();
  });
  S.layer(g, cam, 1, () => {
    const lx = L(500, 620, k2), ly = L(1360, 1140, k2) + Math.sin(t * 2.2) * 8 * k2, hx = L(470 + ((t * .55) % 1) * 110, lx - 128, k2), hy = L(1338 + Math.sin(t * 13) * 4, ly + 120, k2), R = [(hx - 330) / .82, (hy - 1130) / .82];
    const exp = S.mix(S.mix('smug', 'think', seg(t, B[2] - .2, B[2] + .3)), 'worry', seg(t, B[3], B[3] + .4)), look = [L(L(.75, .5, k2), .55, k3), L(L(-.35, .75, k2), .3, k3)];
    const o = { t, seed: 3, exp, look, hat: 'bic', sleeve: 1, prop: coat, L: [-140, 250], R, under: 'rgba(255,170,80,.75)', tilt: L(.04, -.05, k2) };
    S.person(g, 330, 1130, .82, 'off', o);
    // desk
    S.poly(g, [[-400, 1292], [1500, 1292], [1700, 2400], [-600, 2400]], '#7a4428', 10); S.poly(g, [[-400, 1292], [1500, 1292], [1502, 1316], [-402, 1316]], '#a8663a', 0);
    for (let i = 0; i < 6; i++) S.line(g, [[-300 + i * 330, 1360 + (i % 3) * 60], [-80 + i * 330, 1366 + (i % 3) * 60]], 'rgba(50,20,20,.3)', 6);
    S.glow(g, 820, 1330, 420, 'rgba(255,190,90,.8)', .5 * fl);
    S.poly(g, [[352, 1314], [640, 1314], [676, 1420], [326, 1420]], '#f8e8bf', 7);
    for (let i = 0; i < 3; i++) { const k = seg(t * .55 + 1 - i * .34, 0, 1); S.line(g, [[388 - i * 5, 1340 + i * 26], [388 - i * 5 + 230 * (i < 2 ? 1 : (t * .55) % 1 * .9 + .1), 1340 + i * 26]], '#3b2450', 5); }
    // inkwell, sealed letters
    S.rect(g, 90, 1300, 84, 70, 14, '#2b2233', 8); S.ell(g, 132, 1300, 34, 12, '#51406a', 6);
    S.at(g, 955, 1360, 1, -.08, () => { for (let i = 0; i < 3; i++) S.rect(g, -110 + i * 8, -40 - i * 18, 200, 60, 6, i % 2 ? '#f0dcae' : '#f8e8bf', 6); S.ell(g, 0, -50, 17, 15, '#c8323f', 5); });
    // candle
    S.ell(g, 820, 1352, 70, 20, '#e8b84a', 8); S.rect(g, 792, 1196, 56, 150, 10, '#fff1cf', 8); S.line(g, [[820, 1196], [820, 1176]], INK, 5);
    S.glow(g, 820, 1140, 330, 'rgba(255,200,100,.95)', .9 * fl);
    S.shape(g, () => { const w = Math.sin(t * 11) * 8; g.moveTo(796, 1176); g.quadraticCurveTo(790, 1120, 820 + w, 1076 - fl * 14); g.quadraticCurveTo(852, 1124, 844, 1176); g.quadraticCurveTo(820, 1196, 796, 1176); }, '#ffb02e', 7); S.ell(g, 820, 1162, 12, 20, '#fff3b0', 0);
    // arms again, in front of the desk
    if (k2 > 0) letter(lx, ly, L(.9, 1, k2), L(0, .07, k2) + Math.sin(t * 1.7) * .02, wr, k3, L(.3, 1, k2));
    g.save(); g.beginPath(); g.rect(-400, 1200, 636, 600); g.rect(424, 1100, 500, 700); g.clip(); S.person(g, 330, 1130, .82, 'off', Object.assign({}, o, { prop: null })); g.restore();
    if (k2 < 1) S.alpha(g, 1 - k2 * 3, () => quill(hx + 6, hy - 12, .5)); if (k2 > .3) quill(700, 1400, 1.25);
    // near things, out of focus
    S.at(g, 150, 1700, 1, -.06, () => { for (let i = 0; i < 3; i++) S.rect(g, -230 + i * 14, -70 - i * 62, 420, 62, 10, ['#5a2440', '#2f5a5a', '#8a3c2a'][i], 9); }); S.at(g, 930, 1690, 1, .3, () => { S.rect(g, -190, -44, 380, 88, 44, '#f0dcae', 9); S.ell(g, 190, 0, 22, 44, '#e0c890', 8); S.rect(g, -30, -46, 44, 92, 0, '#c8323f', 6); });
  });
  S.tag(g, '1805', 215, 730, 1, { size: 104, rot: -.05 });
  S.burst(g, 620, 1130, t, B[3], '#ffd23f', 14, 240);
  S.finish(g, t, { vig: .3 });
};
