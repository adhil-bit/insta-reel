const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L, cl } = ST, INK = S.INK, TAU = Math.PI * 2;
const B = [0, .121, .433, .723].map(f => f * (D - .2));
const bake = (w, h, ox, oy, fn) => { const cv = S.mk(w, h), x = cv.getContext('2d'); x.translate(ox, oy); fn(x); return cv; };
S.WHO.amma = { skin: '#c98d61', dark: '#a56c46', hair: '#2e1f2a', hs: 'bun', top: '#e8457a', top2: '#c22f62', fem: 1, legs: '#e8457a' };
// inside the head: a little stage for the brain
const SET = bake(1480, 2120, 200, 100, G => {
  G.fillStyle = S.grad(G, -100, 2020, ['#2a0f5c', '#5a1a86', '#a82a8e', '#e8527a', '#ff8a6a']); G.fillRect(-200, -100, 1480, 2120);
  const R = S.rnd(14), N = []; for (let i = 0; i < 46; i++) N.push([-180 + R() * 1440, -80 + R() * 1400, 5 + R() * 9]);
  G.save(); G.globalAlpha = .2; for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const d = Math.hypot(N[i][0] - N[j][0], N[i][1] - N[j][1]); if (d < 250) S.curve(G, [N[i][0], N[i][1], (N[i][0] + N[j][0]) / 2 + 20, (N[i][1] + N[j][1]) / 2 - 24, N[j][0], N[j][1]], '#ffc2e8', 4); } G.globalAlpha = .5; for (const n of N) S.ell(G, n[0], n[1], n[2], n[2], '#ffd6f0', 0); G.restore();
  G.save(); G.globalAlpha = .13; S.poly(G, [[400, -100], [680, -100], [900, 1260], [180, 1260]], '#fff', 0); G.restore();
  for (const d of [-1, 1]) { S.shape(G, () => { const x = 540 + d * 560; G.moveTo(x + d * 300, -100); G.lineTo(x - d * 40, -100); G.quadraticCurveTo(x + d * 30, 700, x - d * 10, 1500); G.lineTo(x + d * 300, 1560); G.closePath(); }, '#7a123f', 8); for (const q of [60, 130, 200]) S.curve(G, [540 + d * (560 + q), -100, 540 + d * (590 + q), 700, 540 + d * (566 + q), 1540], '#4f0a2a', 6); }
  S.ell(G, 540, 1290, 560, 110, '#3a0f4f', 8); S.ell(G, 540, 1262, 560, 110, '#ffb347', 8); S.ell(G, 540, 1256, 470, 84, '#ffd06a', 0); G.fillStyle = S.grad(G, 1400, 2020, ['#4a1466', '#2a0f4c']); G.fillRect(-200, 1420, 1480, 700); for (let i = 0; i < 9; i++) { S.glow(G, -100 + i * 160, 1436, 90, 'rgba(255,220,120,.9)', .8); S.ell(G, -100 + i * 160, 1436, 16, 12, '#fff3a0', 5); } });
const disc = (col, fn) => bake(260, 260, 130, 130, G => { S.ell(G, 0, 0, 112, 112, col, 9); G.save(); G.beginPath(); G.arc(0, 0, 107, 0, TAU); G.clip(); fn(G); G.globalAlpha = .3; S.ell(G, -46, -62, 40, 20, '#fff', 0, INK, -.6); G.restore(); S.ell(G, 0, 0, 112, 112, null, 9); });
const grey = cv => { const o = S.mk(cv.width, cv.height), x = o.getContext('2d'); x.filter = 'grayscale(1) brightness(1.1)'; x.drawImage(cv, 0, 0); return o; };
const ITEMS = [
  disc('#ffd9a0', G => { S.rect(G, -80, 70, 160, 80, 30, '#e8457a', 7); S.at(G, 0, 6, .62, 0, () => { S.head(G, 'amma', 'happy', { t: 0, seed: 2 }); S.ell(G, 0, -60, 8, 8, '#e5383b', 0); }); }),
  disc('#8fd6f2', G => { S.cloud(G, 0, -22, .46, '#fff', 7); for (let i = 0; i < 5; i++) S.line(G, [[-56 + i * 28, 36 + (i % 2) * 10], [-64 + i * 28, 66 + (i % 2) * 10]], '#2f8fd0', 9); S.shape(G, () => { G.moveTo(-110, 110); G.quadraticCurveTo(-40, 50, 40, 100); G.quadraticCurveTo(-30, 120, -110, 110); }, '#3f9b57', 6); }),
  disc('#ffe08a', G => { S.shape(G, () => { G.moveTo(-44, -40); G.lineTo(44, -40); G.lineTo(34, 70); G.lineTo(-34, 70); G.closePath(); }, '#fff8', 7); S.poly(G, [[-41, -14], [41, -14], [34, 70], [-34, 70]], '#b9682e', 0); S.rect(G, -42, -22, 84, 18, 8, '#f6dcb8', 0); S.shape(G, () => { G.moveTo(-44, -40); G.lineTo(44, -40); G.lineTo(34, 70); G.lineTo(-34, 70); G.closePath(); }, null, 7); for (const d of [-16, 14]) S.curve(G, [d, -52, d - 14, -72, d + 4, -94], '#fff', 8); S.ell(G, 0, 78, 62, 10, '#d9dde6', 6); })];
const GREYS = ITEMS.map(grey), POS = [[226, 800], [540, 742], [854, 800]];
const heart = (G, x, y, s, col = '#ff5d73') => S.shape(G, () => { G.moveTo(x, y + 18 * s); G.bezierCurveTo(x - 40 * s, y - 8 * s, x - 18 * s, y - 34 * s, x, y - 12 * s); G.bezierCurveTo(x + 18 * s, y - 34 * s, x + 40 * s, y - 8 * s, x, y + 18 * s); }, col, 5);
// brain person: e = {joy 0..1, bored 0..1, yawn 0..1}, hands in local space
const brain = (G, x, y, s, t, e, LH, RH, look) => S.at(G, x, y, s, 0, () => { const bob = Math.sin(t * 3) * 4;
  for (const d of [-1, 1]) { S.line(G, [[d * 44, 70], [d * 50, 150]], INK, 24); S.line(G, [[d * 44, 70], [d * 50, 150]], '#ff9db0', 12); S.ell(G, d * 62, 156, 34, 18, '#3f8fe0', 7); }
  const arm = (sx, h) => { const mx = (sx + h[0]) / 2 + (sx > 0 ? 26 : -26), my = (20 + h[1]) / 2 + 30; S.curve(G, [sx, 20 + bob, mx, my, h[0], h[1]], INK, 24); S.curve(G, [sx, 20 + bob, mx, my, h[0], h[1]], '#ff9db0', 12); S.ell(G, h[0], h[1], 22, 22, '#fff', 7); };
  arm(-118, LH); S.brain(G, 0, bob, 1, t); arm(118, RH);
  const lid = L(.08, .55, e.bored) * (1 - e.yawn) + e.yawn * .9, bl = (t % 3.3) < .12 ? 1 : lid;
  for (const d of [-1, 1]) { const ex = d * 40, ey = -16 + bob; if (bl > .85) S.curve(G, [ex - 22, ey, ex, ey + 12, ex + 22, ey], INK, 8); else { G.save(); G.beginPath(); G.ellipse(ex, ey, 24, 28, 0, 0, TAU); G.fillStyle = '#fff'; G.fill(); G.clip(); G.fillStyle = INK; G.beginPath(); G.arc(ex + look[0] * 9, ey + look[1] * 10, 12, 0, TAU); G.fill(); G.fillStyle = '#fff'; G.beginPath(); G.arc(ex + look[0] * 9 - 4, ey + look[1] * 10 - 5, 4.5, 0, TAU); G.fill(); G.fillStyle = '#ff9db0'; G.fillRect(ex - 30, ey - 30, 60, 56 * bl); G.restore(); S.ell(G, ex, ey, 24, 28, null, 6); S.line(G, [[ex - 26, ey - 28 + 56 * bl], [ex + 26, ey - 28 + 56 * bl]], INK, bl > .2 ? 7 : 0.01); }
    S.curve(G, [ex - d * 22, ey - 44 - e.joy * 10 + e.bored * 10, ex, ey - 54 - e.joy * 12 + e.bored * 6, ex + d * 22, ey - 44 - e.joy * 8 + e.bored * 2], INK, 8); }
  const my = 34 + bob; if (e.yawn > .1) S.ell(G, 0, my + 6, 20 + 8 * e.yawn, 12 + 24 * e.yawn, '#6b1f36', 7); else if (e.joy > .4) { S.shape(G, () => { G.moveTo(-34, my - 6); G.quadraticCurveTo(0, my + 4, 34, my - 6); G.bezierCurveTo(30, my + 40 * e.joy, -30, my + 40 * e.joy, -34, my - 6); }, '#6b1f36', 7); S.ell(G, 0, my + 20 * e.joy, 14, 8, '#ff7a86', 0); } else S.curve(G, [-26, my, 0, my + L(14, -6, e.bored), 26, my], INK, 8);
  G.globalAlpha = .45 * (1 - e.bored); for (const d of [-1, 1]) S.ell(G, d * 78, 22 + bob, 20, 12, '#ff5d73', 0); G.globalAlpha = 1; });
const page = (G, x, y, r, a) => { if (a <= 0) return; G.save(); G.globalAlpha = a; S.at(G, x, y, 1, r, () => { S.rect(G, -50, -56, 100, 112, 6, '#fff', 6); S.rect(G, -50, -56, 100, 28, 6, '#e5383b', 0); for (let i = 0; i < 3; i++) S.rect(G, -32, -10 + i * 20, 64 - i * 14, 9, 4, '#cfc6d8', 0); }); G.restore(); };
window.renderFrame = t => { const e = io(seg(t, 0, D)), cam = { x: 540, y: L(1000, 1030, e), z: 1.02 + .05 * e }, dz = seg(t, B[1] + .5, B[2] + .3), fade = io(dz), gone = io(seg(t, B[2] - .1, B[2] + .8)), yawn = seg(t, B[2] + .5, B[2] + .9) * (1 - seg(t, B[2] + 1.7, B[2] + 2)), nm = seg(t, B[3] + .05, B[3] + .4), ent = out(seg(t, -.35, .4));
  const days = Math.floor(1 + 364 * Math.pow(seg(t, B[1] + .3, B[3] - .2), 2.2)), BX = 540, BY = L(1500, 1040, back(seg(t, -.4, .45)));
  S.layer(g, cam, .5, () => g.drawImage(SET, -200, -100));
  S.layer(g, cam, 1, () => {
    // the three everyday things
    POS.forEach((p, i) => { const k = back(seg(t, B[1] - .25 + i * .22, B[1] + .1 + i * .22)); if (k <= 0) return; const bobY = Math.sin(t * 2 + i * 2) * 10, wig = gone * Math.sin(t * 9 + i) * .08 * (i === 0 ? 1.6 : 1), a = L(1, .3, gone), x = p[0], y = p[1] + bobY;
      S.glow(g, x, y, 250, 'rgba(255,236,150,.95)', (1 - fade) * (.6 + .2 * Math.sin(t * 5 + i)));
      if (fade < 1) for (let q = 0; q < 6; q++) { const an = q / 6 * TAU + t * .8 + i; S.star5(g, x + Math.cos(an) * 150, y + Math.sin(an) * 150, (12 + 6 * Math.sin(t * 6 + q)) * (1 - fade), '#fff27a', 4, t); }
      S.at(g, x, y, k * L(1, .9, gone), wig, () => { g.save(); g.globalAlpha = a; g.drawImage(ITEMS[i], -130, -130); g.globalAlpha = a * fade; g.drawImage(GREYS[i], -130, -130); g.restore(); if (gone > 0) { g.save(); g.globalAlpha = gone; g.setLineDash([20, 16]); g.lineDashOffset = -t * 30; S.ell(g, 0, 0, 120, 120, null, 7, '#fff'); g.restore(); } });
      if (i === 0 && gone > .9 && Math.sin(t * 3) > 0) { S.text(g, '!', x + 120, y - 96, { size: 70, col: '#ffd23f', stroke: 14 }); } });
    // joy meter
    S.at(g, 196, 1160, 1, 0, () => { const cols = ['#b9b0c4', '#ffd23f', '#ff8a2e', '#ff5d73']; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(0, 0, 96, Math.PI + i * Math.PI / 4, Math.PI + (i + 1) * Math.PI / 4 + .01); g.lineWidth = 40; g.strokeStyle = cols[i]; g.lineCap = 'butt'; g.stroke(); } g.beginPath(); g.arc(0, 0, 116, Math.PI, TAU); g.lineTo(-116, 0); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(0, 0, 76, Math.PI, TAU); g.stroke(); const na = Math.PI + L(.2, .88, back(seg(t, B[1], B[1] + .5))) * Math.PI - fade * .62 * Math.PI + Math.sin(t * 11) * .03; S.line(g, [[0, 0], [Math.cos(na) * 92, Math.sin(na) * 92]], INK, 16); S.line(g, [[0, 0], [Math.cos(na) * 90, Math.sin(na) * 90]], '#fff', 7); S.ell(g, 0, 0, 16, 16, INK, 0); heart(g, 112, -122, 1.1); S.ell(g, -116, -118, 22, 22, '#cfc6d8', 6); S.line(g, [[-126, -112], [-106, -112]], INK, 5); });
    // tear-off calendar
    S.at(g, 884, 1150, 1, .04, () => { S.rect(g, -76, -84, 164, 188, 10, 'rgba(30,12,40,.35)', 0); S.rect(g, -84, -92, 168, 188, 10, '#fff7e2', 8); S.rect(g, -84, -92, 168, 52, 10, '#e5383b', 8); for (const d of [-40, 40]) S.ell(g, d, -92, 9, 14, '#d9dde6', 5); S.text(g, String(days), 0, 34, { size: days > 99 ? 76 : 96, col: INK, stroke: 0 }); });
    const rate = seg(t, B[1] + .3, B[3] - .2); if (rate > 0 && rate < 1) for (let k = 0; k < 4; k++) { const q = (t * (1.2 + rate * 2.4) + k / 4) % 1; page(g, 884 + q * 230 + Math.sin(q * 5 + k) * 30, 1130 - q * 330, q * 3 + k, (1 - q) * .95); }
    // the brain
    const joy = 1 - fade, hi = Math.sin(t * 9) * 16 * joy, LH = [L(-196, -150, fade), L(-110 + hi, 96, fade)], RH0 = [L(196, 150, fade), L(-110 - hi, 96, fade)], RH = [L(L(RH0[0], 30, yawn), 190, nm), L(L(RH0[1], 40, yawn), -20, nm)], LH2 = [L(LH[0], -190, nm), L(LH[1], -20, nm)];
    g.save(); g.globalAlpha = .3; S.ell(g, BX, 1262, 190, 26, '#2a0f3c', 0); g.restore();
    brain(g, BX, BY - Math.abs(Math.sin(t * 9)) * 16 * joy * seg(t, .4, .6), 1.28, t, { joy: Math.max(joy, nm * .7), bored: fade * (1 - nm * .8), yawn }, LH2, RH, [L(Math.sin(t * 1.6) * .8, L(-.9, 0, nm), gone), L(-.9, L(.5, 0, nm), gone)]);
    if (joy > .3) for (let k = 0; k < 3; k++) { const q = (t * .7 + k / 3) % 1; g.save(); g.globalAlpha = (1 - q) * joy; heart(g, BX - 130 + k * 130 + Math.sin(q * 6 + k) * 14, BY - 190 - q * 110, .8 + .3 * k % 1); g.restore(); }
    if (yawn > .2 || (gone > .9 && nm < .2)) for (let k = 0; k < 3; k++) { const q = (t * .5 + k / 3) % 1; S.text(g, 'z', BX + 170 + q * 90, BY - 170 - q * 130, { size: 44 + q * 40, col: '#fff', stroke: 12, ink: INK }); }
    S.burst(g, BX, 1040, t, .05, '#fff27a', 14, 250); });
  S.burst(g, 540, 1342, t, B[3] + .05, '#fff', 14, 300); S.tag(g, 'ഹെഡോണിക് അഡാപ്റ്റേഷൻ', 540, 1326, nm, { size: 58, rot: -.02, bg: '#ffd23f' });
  S.finish(g, t, { vig: .24 }); };
