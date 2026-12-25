const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const B = [0, .108, .418, .741].map(f => f * (D - .2));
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
const PW = 760, PH = 664;
// tiny lamp bearer, drawn in ink then lit
const bearer = (x, y, s, k, i, t) => S.at(g, x, y + Math.sin(t * 3 + i) * 3, s, 0, () => { const col = S.mixCol('#3b2450', ['#c8323f', '#2f8f83', '#d98a1e', '#7a4ab0'][i % 4], k); S.shape(g, () => { g.moveTo(-17, 0); g.quadraticCurveTo(-22, -50, 0, -56); g.quadraticCurveTo(22, -50, 17, 0); g.closePath(); }, col, 5); S.ell(g, 0, -72, 15, 16, S.mixCol('#3b2450', '#a86f48', k), 5); S.line(g, [[10, -42], [26, -52]], INK, 6); if (k > 0) { S.glow(g, 28, -64, 60, 'rgba(255,200,90,.95)', k * (.75 + .25 * Math.sin(t * 8 + i))); S.ell(g, 28, -62, 6, 10 * k, '#ffb02e', 3); } S.ell(g, 28, -52, 10, 5, '#e8b84a', 3); });
window.renderFrame = t => {
  const un = io(seg(t, B[1], B[1] + 1.1)), wr = seg(t, B[1] + .7, B[2] + .2), pe = seg(t, B[2], B[2] + 1.8), rub = seg(t, B[3] + .15, D - .5), gl = io(seg(t, B[3] + .4, D - .3)), hum = io(seg(t, B[3] + .9, D - .4));
  const cam = { x: L(540, 540, un), y: L(960, 1000, un), z: 1.04 + .03 * io(seg(t, B[2], D)) };
  // room in Kannur: window on the sea, evening
  S.layer(g, cam, .5, () => {
    S.sky(g, ['#2a2350', '#3d3470', '#4a3a78']);
    for (let i = 0; i < 9; i++) S.line(g, [[-100 + i * 165, -200], [-100 + i * 165, 2200]], 'rgba(20,10,40,.2)', 6);
    S.rect(g, 610, 640, 400, 480, 200, '#f0b070', 12); g.save(); g.beginPath(); g.roundRect(610, 640, 400, 480, 200); g.clip(); S.sky(g, ['#f0704a', '#f8a85a', '#ffe09a'], 640, 980); S.ell(g, 810, 960, 80, 80, '#fff3c0', 0); S.glow(g, 810, 960, 300, 'rgba(255,240,170,.9)', .9); S.sea(g, 980, t, ['#3f8fb0', '#2f78a0', '#205f8a'], 8); for (const [x, y] of [[700, 800], [760, 770], [900, 820]]) S.curve(g, [x - 22, y, x, y - 14, x + 22, y], INK, 5); g.restore(); S.rect(g, 610, 640, 400, 480, 200, null, 12); S.line(g, [[810, 640], [810, 1120]], INK, 10); S.rect(g, 580, 1112, 460, 34, 8, '#6a4a8a', 9);
    S.glow(g, 810, 900, 760, 'rgba(255,190,110,.8)', .45);
    S.rect(g, -300, 1250, 1700, 900, 0, '#33285c', 0); S.rect(g, -300, 1236, 1700, 26, 0, '#241a48', 0);
  });
  S.layer(g, cam, 1, () => {
    // desk
    S.poly(g, [[-400, 1420], [1500, 1420], [1700, 2500], [-600, 2500]], '#7a4428', 10); S.poly(g, [[-400, 1420], [1500, 1420], [1502, 1444], [-402, 1444]], '#a8663a', 0);
    S.rect(g, 60, 1440, 84, 70, 14, '#2b2233', 8); S.ell(g, 102, 1440, 34, 12, '#51406a', 6); { const fl = 1 + .05 * Math.sin(t * 9); S.ell(g, 940, 1600, 70, 20, '#e8b84a', 8); S.rect(g, 912, 1470, 56, 124, 10, '#fff1cf', 8); S.glow(g, 940, 1420, 300, 'rgba(255,200,100,.95)', .8 * fl); S.shape(g, () => { const w = Math.sin(t * 11) * 8; g.moveTo(918, 1452); g.quadraticCurveTo(912, 1400, 940 + w, 1360); g.quadraticCurveTo(972, 1404, 964, 1452); g.quadraticCurveTo(940, 1470, 918, 1452); }, '#ffb02e', 7); }
    // the officer: proud, then humbled
    const exp = S.mix(S.mix('smug', 'think', seg(t, B[2], B[2] + .6)), S.mix('worry', 'sad', hum), seg(t, B[3] + .1, B[3] + .6));
    const px = L(330, 205, un), ps = L(.9, .7, un), py = L(1230, 1305, un);
    const rt = rub > 0 && rub < 1 ? [L(150, 250, .5 + .5 * Math.sin(t * 15)), -250 + Math.cos(t * 11) * 30] : rub >= 1 ? [130, 250] : [L(110, 150, un), L(270, 150, un)];
    if (un < 1) S.person(g, px, py, ps, 'off', { t, seed: 3, exp, look: [.3, .6], hat: 'bic', sleeve: 1, prop: coat, L: [-130, 230], R: [110, 232], under: 'rgba(255,170,80,.6)' });
    // the letter
    const lx = L(560, 580, un), ly = L(1390, 1035, un), ls = L(.34, 1, un), lr = L(0, -.035, un) + Math.sin(t * 1.3) * .006 * un;
    S.at(g, lx, ly, [ls, ls * L(.5, 1, un)], lr, () => {
      const h = PH * L(.3, 1, un), y0 = -PH / 2, y1 = y0 + h;
      S.rect(g, -PW / 2 + 14, y0 + 18, PW, h, 10, 'rgba(20,6,40,.35)', 0); S.rect(g, -PW / 2, y0, PW, h, 10, '#f8e8bf', 10);
      g.save(); g.beginPath(); g.rect(-PW / 2, y0, PW, h); g.clip();
      g.globalAlpha = .5; S.glow(g, 0, 0, 520, 'rgba(255,214,130,.9)', .5, 'source-over'); g.globalAlpha = 1;
      // the king, drawn in ink, glows when rubbed
      S.glow(g, 10, -20, 280 + 220 * gl, 'rgba(255,200,70,1)', gl, 'source-over'); if (gl > 0) { g.save(); g.globalAlpha = gl; S.rays(g, 0, -60, 16, t * 3, 'rgba(255,196,60,.28)'); g.restore(); }
      const ka = seg(wr, .0, .35); if (ka > 0) { g.save(); g.globalAlpha = ka; if (gl > 0) for (const [dx, dy] of [[-6, 0], [6, 0], [0, -6], [0, 6]]) king(g, 14 + dx, 186 + dy, .55, '#fff3b0', { pose: 'side' }); king(g, 14, 186, .55, S.mixCol('#3b2450', '#b8501a', gl), { pose: 'side' }); g.restore(); }
      // lines of ink that turn into a river of people with lamps
      const rows = [-290, -236, 224, 280];
      rows.forEach((yy, r) => { const R = S.rnd(r + 20), k = seg(wr, .25 + r * .13, .45 + r * .13); if (k <= 0) return; const n = 13, pk = seg(pe, r * .1, .45 + r * .1);
        g.save(); g.globalAlpha = 1 - pk; g.beginPath(); for (let u = 0; u <= 640 * k; u += 14) g.lineTo(-320 + u, yy + (R() - .5) * 12); g.strokeStyle = '#3b2450'; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.stroke(); g.restore();
        if (pk > 0) for (let i = 0; i < n; i++) { const q = seg(pk, i / n * .7, i / n * .7 + .3); if (q <= 0) continue; const x = -320 + ((i * 640 / n + t * 14 * (r % 2 ? -1 : 1) + 6400) % 640); S.alpha(g, Math.min(1, Math.min(x + 320, 320 - x) / 30), () => bearer(x, yy + 26, .78 * back(q), seg(pe, .35 + r * .08, .7 + r * .08), i + r * 3, t)); } });
      // side columns of people beside the king
      for (let i = 0; i < 8; i++) { const sd = i % 2 ? 1 : -1, q = seg(pe, .3 + i * .05, .55 + i * .05); if (q > 0) bearer(sd * (215 + (i >> 1) % 2 * 84) + 8, -30 + (i >> 2) * 150 + ((i >> 1) % 2) * 30, .84 * back(q), seg(pe, .6, .9), i + 17, t); }
      g.restore();
      // curled ends
      S.rect(g, -PW / 2 - 16, y0 - 26, PW + 32, 44, 22, '#e6cf98', 9); S.rect(g, -PW / 2 - 16, y1 - 18, PW + 32, 44, 22, '#e6cf98', 9);
    });
    if (un >= 1) { S.person(g, px, py, ps, 'off', { t, seed: 3, exp, look: [.6, L(-.6, -.1, hum)], tilt: hum * .1, hat: 'bic', sleeve: 1, prop: () => { coat(); }, frontArms: 1, L: [-120, 260], R: rt, lean: 0 });
      if (rub > 0 && rub < 1) { const hx = px + rt[0] * ps, hy = py + rt[1] * ps; S.at(g, hx + 6, hy - 6, 1, Math.sin(t * 15) * .2, () => S.rect(g, -34, -24, 68, 48, 12, '#fff8ea', 7)); for (let i = 0; i < 3; i++) S.curve(g, [hx - 60 + i * 20, hy - 50 - i * 8, hx - 30 + i * 20, hy - 66 - i * 8, hx + i * 20, hy - 50 - i * 8], 'rgba(255,255,255,.7)', 5); } }
  });
  S.burst(g, 575, 960, t, B[3] + .5, '#ffd23f', 16, 260);
  S.finish(g, t, { vig: .28 });
};
