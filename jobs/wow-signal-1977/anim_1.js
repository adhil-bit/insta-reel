// Side elevation, like a page from a field notebook: sky rays fall on the tilted flat reflector, cross the steel ground plane, bend off the curved reflector and meet at the feed horns. The sky drifts; the horn keeps listening.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.209, B2 = D * 0.487, SL = '#8a9aab', SAGE = '#8fa07a', INK = '#1b1b1b', GY = 1330;
const S = NBX.scene({ seed: 772, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 530, 1030, 1.0], [D, 545, 1040, 1.05]]);
const far = S.layer(0.45), mid = S.layer(1);
far.wash({ p: [[380, 640], [1300, 640], [1300, 1000], [820, 940], [520, 760]] }, '#3d4f6e', 0.5, { t0: -0.5, dur: 0.7, blur: 44 });
far.wash({ r: [-300, GY - 30, 1700, 150] }, SAGE, 0.3, { t0: 0, dur: 0.6, blur: 18 });
far.ridge(1290, 50, 'rgba(70,100,80,0.28)', { seed: 4, t0: 0, dur: 0.5 });
far.live((g, t) => { const R = NBX.rng(17), dr = t * 9; for (let i = 0; i < 26; i++) { const x = 470 + R() * 700 - dr, y = 650 + R() * 250, r = 3 + R() * 5, tw = 0.6 + 0.4 * Math.sin(t * (1 + R() * 3) + i), k = cl((x - 380 - (900 - y) * 0.4) / 120); g.globalAlpha = tw * k * cl(t / 0.5); g.strokeStyle = '#f6f0df'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r * 1.6, y); g.lineTo(x + r * 1.6, y); g.moveTo(x, y - r * 1.6); g.lineTo(x, y + r * 1.6); g.stroke(); g.fillStyle = '#f6f0df'; g.beginPath(); g.arc(x, y, r * 0.55, 0, 6.3); g.fill(); } g.globalAlpha = 1; });
const fp = v => [250 - 110 * v, GY - 10 - 360 * v], pp = h => [880 - 120 * h * h + 20 * h, GY - 430 * h], HN = [742, GY - 44];
mid.ink(-1.5, -0.5, b => {
  NBX.ground(b, -200, 1280, GY + 4, { tufts: 4, stones: 2 });
  b.box(236, GY - 14, 660, 16, { col: '#5d6975', L: 30 }); b.rect(236, GY - 14, 660, 16, { w: 4.5 }); for (let i = 0; i < 16; i++) b.line(262 + i * 40, GY + 2, 262 + i * 40, GY + 18, { w: 3, prof: 'flat' });
  b.hatch(100, GY + 30, 860, 50, 14, { dx: 26, dy: 5, col: 'gray' });
}, { pen: false });
mid.ink(-1.6, 0.25, b => {
  // flat reflector: A-frame truss, then the face
  const top = fp(1), bot = fp(0); for (const [v, fx] of [[1, 70], [0.62, 70], [0.3, 100]]) { const p = fp(v); b.line(p[0], p[1], fx, GY, { w: v === 1 ? 6 : 4 }); }
  b.line(fp(0.62)[0], fp(0.62)[1], 106, GY - 180, { w: 3.5, prof: 'flat' }); b.line(fp(0.3)[0], fp(0.3)[1], 88, GY - 95, { w: 3.5, prof: 'flat' }); b.line(70, GY, 250, GY, { w: 5 });
  b.fill([bot, top, [top[0] + 16, top[1] + 4], [bot[0] + 16, bot[1] + 4]], { col: SL, L: 30 }); b.line(bot[0] + 16, bot[1] + 4, top[0] + 16, top[1] + 4, { w: 8 }); b.line(bot[0], bot[1], top[0], top[1], { w: 4 });
  for (let i = 1; i < 9; i++) { const p = fp(i / 9); b.line(p[0] - 8, p[1] - 2, p[0] + 18, p[1] + 5, { w: 2.6, prof: 'flat', amp: .3 }); }
  b.disc(bot[0] + 6, bot[1] + 8, 11, { L: 6 });
});
mid.ink(-1.0, 0.7, b => {
  // curved reflector: back truss, then the curved face
  const P = []; for (let i = 0; i <= 12; i++) P.push(pp(i / 12));
  for (const h of [1, 0.72, 0.42, 0.18]) { const p = pp(h); b.line(p[0] + 10, p[1], 990, GY, { w: h === 1 ? 6 : 4 }); }
  b.line(pp(0.72)[0] + 10, pp(0.72)[1], 905, GY - 300, { w: 3.5, prof: 'flat' }); b.line(pp(0.42)[0] + 10, pp(0.42)[1], 946, GY - 150, { w: 3.5, prof: 'flat' }); b.line(880, GY, 990, GY, { w: 5 });
  b.fill([...P, ...P.slice().reverse().map(([x, y]) => [x + 18, y + 2])], { col: SL, L: 40 }); b.curve(P, { w: 8 }); b.curve(P.map(([x, y]) => [x + 18, y + 2]), { w: 4 });
  for (let i = 1; i < 12; i++) { const p = pp(i / 12); b.line(p[0] - 2, p[1], p[0] + 20, p[1] + 2, { w: 2.6, prof: 'flat', amp: .3 }); }
  // horn hut
  b.box(640, GY - 74, 78, 60, { L: 16 }); b.fill([[632, GY - 74], [679, GY - 104], [726, GY - 74]], { L: 10 }); b.box(656, GY - 52, 18, 38, { col: '#d6ad68', L: 4 });
  b.fill([[718, GY - 56], [770, GY - 80], [770, GY - 14], [718, GY - 34]], { col: '#5d6975', L: 8 }); b.poly([[718, GY - 56], [770, GY - 80], [770, GY - 14], [718, GY - 34], [718, GY - 56]], { w: 4.5 });
  b.line(679, GY - 104, 679, GY - 150, { w: 3.5 }); b.disc(679, GY - 154, 6, { L: 4 });
});
const RAYS = [0.24, 0.44, 0.64, 0.84].map(v => { const a = fp(v), h = (GY - a[1]) / 430, q = pp(h), k = (a[1] - 656) / 0.78; return [[a[0] + 16 + 0.62 * k, 656], [a[0] + 16, a[1] + 4], [q[0], q[1]], HN]; });
mid.live((g, t) => {
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  RAYS.forEach((P, i) => { const p = cl((t - B1 - i * 0.16) / 1.1); if (p <= 0) return; const Ls = [0, 1, 2].map(k => Math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1])), tot = Ls[0] + Ls[1] + Ls[2]; let left = tot * p;
    g.strokeStyle = i === 1 ? '#3f6f9c' : '#4f7396'; g.lineWidth = 4.5; g.globalAlpha = 0.9; g.setLineDash([22, 13]); g.lineDashOffset = -t * 170; g.beginPath(); g.moveTo(P[0][0], P[0][1]);
    for (let k = 0; k < 3 && left > 0; k++) { const u = Math.min(1, left / Ls[k]); g.lineTo(P[k][0] + (P[k + 1][0] - P[k][0]) * u, P[k][1] + (P[k + 1][1] - P[k][1]) * u); left -= Ls[k]; } g.stroke();
    g.setLineDash([]); g.fillStyle = '#3f6f9c'; for (let k = 1; k < 3; k++) if (p * tot > Ls[0] + (k > 1 ? Ls[1] : 0)) { g.beginPath(); g.arc(P[k][0], P[k][1], 7, 0, 6.3); g.fill(); } });
  g.restore();
  const li = cl((t - B2) / 0.4); NBX.pulse(g, HN[0] + 14, HN[1], 76, t, { a: li, n: 3, w: 5, speed: 0.9 }); NB.glow(g, HN[0], HN[1], 70, 'rgba(226,74,52,0.5)', li * (0.5 + 0.3 * Math.sin(t * 5)));
  g.save(); g.strokeStyle = INK; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; g.globalAlpha = li * (1 - ph); g.beginPath(); g.arc(679, GY - 154, 16 + ph * 46, -PI * 0.85, -PI * 0.15); g.stroke(); } g.restore();
  NBX.tag(g, 'ഒഹായോ', 330, 716, cl((t - 0.3) / 0.3), { size: 52 });
  NBX.tag(g, 'ബിഗ് ഇയർ', 560, 1384, cl((t - B1) / 0.3), { size: 54, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
