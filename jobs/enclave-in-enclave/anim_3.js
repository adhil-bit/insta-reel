// TOP VIEW · A quilt of two cloths joined by a wandering seam. Patches of the other cloth pop up on both sides, about two hundred. Then a dotted walk from one patch across the other cloth to its own.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const B1 = D * 0.113, B2 = D * 0.53, SL = '#8ea3b3', OC = '#d6ad68', INK = '#1b1b1b';
const S = NBX.scene({ seed: 504, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1020, 0.96], [B2, 548, 1022, 0.98], [B2 + 1.2, 500, 1040, 1.03], [D, 510, 1040, 1.04]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1080, 560, 420] }, '#9c8f78', 0.18, { t0: -1, dur: 0.5, blur: 40 });
const X0 = 130, X1 = 950, Y0 = 835, Y1 = 1340;
const SEAM = [[560, Y0], [520, 860], [590, 930], [500, 1010], [560, 1090], [610, 1150], [530, 1230], [570, Y1]];
const seamX = y => { for (let i = 1; i < SEAM.length; i++) if (y <= SEAM[i][1]) { const a = SEAM[i - 1], b2 = SEAM[i]; return a[0] + (b2[0] - a[0]) * (y - a[1]) / (b2[1] - a[1]); } return 570; };
mid.ink(-1.6, 0.1, b => {
  b.fill([[X0 + 12, Y0 + 16], [X1 + 14, Y0 + 16], [X1 + 14, Y1 + 18], [X0 + 12, Y1 + 18]], { col: 'rgba(40,36,30,0.22)', L: 20 });
  b.fill([[X0, Y0], ...SEAM, [X0, Y1]], { col: SL, L: 80 }); b.fill([[X1, Y0], ...SEAM, [X1, Y1]], { col: OC, L: 80 });
  b.poly([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]], { w: 7 });
  b.poly(SEAM, { w: 5 }); b.poly(SEAM.map(p => [p[0] + 9, p[1]]), { w: 2.4, prof: 'flat', dash: [10, 9], col: 'gray' });
  for (let i = 0; i < 20; i++) { const x = X0 + 18 + i * 42; b.line(x, Y1, x + 3, Y1 + 22, { w: 2.6, prof: 'flat' }); b.line(x + 6, Y0, x + 2, Y0 - 20, { w: 2.6, prof: 'flat' }); }
  for (let i = 0; i < 14; i++) { const x = X0 + 30 + b.R() * 760, y = Y0 + 30 + b.R() * 480; b.curve([[x, y], [x + 30, y + 6], [x + 64, y - 2]], { w: 1.8, prof: 'flat', col: 'pale', amp: .4 }); } });
// patches: deterministic scatter; each lies on the cloth of the other colour
const Rn = NBX.rng(77), PT = [];
for (let i = 0; i < 60 && PT.length < 34; i++) { const x = X0 + 50 + Rn() * (X1 - X0 - 100), y = Y0 + 46 + Rn() * (Y1 - Y0 - 92), sx = seamX(y), w = 24 + Rn() * 26, h = 20 + Rn() * 22, rot = (Rn() - 0.5) * 0.9;
  if (Math.abs(x - sx) < 64) continue; if (PT.some(p => Math.hypot(p.x - x, p.y - y) < 78)) continue; PT.push({ x, y, w, h, rot, left: x < sx, o: Rn() }); }
const HOME = PT.filter(p => p.left && p.x < 330 && p.y > 1000 && p.y < 1240)[0] || PT.find(p => p.left);
const PATH = [[HOME.x + 30, HOME.y - 10], [HOME.x + 90, HOME.y - 70], [HOME.x + 150, HOME.y - 30], [HOME.x + 200, HOME.y - 90], [seamX(HOME.y - 110) - 40, HOME.y - 110], [seamX(HOME.y - 110) + 90, HOME.y - 120]];
function patch(g, p, k) { if (k <= 0) return; const s = NBX.back(cl(k)); g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.scale(s, s); g.fillStyle = 'rgba(40,36,30,0.22)'; g.fillRect(-p.w + 4, -p.h + 5, 2 * p.w, 2 * p.h); g.fillStyle = p.left ? OC : SL; g.fillRect(-p.w, -p.h, 2 * p.w, 2 * p.h); g.strokeStyle = INK; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeRect(-p.w, -p.h, 2 * p.w, 2 * p.h);
  g.lineWidth = 2; g.setLineDash([6, 6]); g.strokeRect(-p.w + 7, -p.h + 7, 2 * p.w - 14, 2 * p.h - 14); g.restore(); }
mid.live((g, t) => {
  const span = Math.max(0.8, (B2 - B1) * 0.72); PT.forEach((p, i) => patch(g, p, (t - B1 - 0.15 - p.o * span) / 0.25));
  const hk = cl((t - B2 - 0.2) / 0.4); NBX.pulse(g, HOME.x, HOME.y, 110, t, { a: hk * 0.8, speed: 0.6, w: 6 }); NBX.ring(g, HOME.x, HOME.y, 66, 56, hk, { w: 8 });
  const wk = cl((t - B2 - 0.7) / Math.max(1, (D - B2) * 0.55)); if (wk > 0) { g.save(); g.strokeStyle = '#b5281f'; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([4, 18]); g.beginPath(); const n = 60, m = Math.round(n * wk); const q = u => { const f = u * (PATH.length - 1), i = Math.min(PATH.length - 2, Math.floor(f)), w = f - i; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * w + 6 * Math.sin(u * 20), PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * w]; };
    for (let i = 0; i <= m; i++) { const [x, y] = q(i / n); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]); const [hx, hy] = q(m / n); g.fillStyle = '#b5281f'; g.beginPath(); g.arc(hx, hy, 13 + 2 * Math.sin(t * 9), 0, 6.3); g.fill(); g.restore(); }
  NBX.burst(g, PATH[5][0], PATH[5][1], 70, cl((t - B2 - 0.7 - Math.max(1, (D - B2) * 0.55)) / 0.4), { n: 9 });
  for (let i = 0; i < 9; i++) { const u = (t * 0.06 + i * 0.11) % 1, x = 160 + ((i * 211) % 760), y = Y1 - u * 500; g.fillStyle = `rgba(60,50,40,${0.14 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(x + 20 * Math.sin(t + i), y, 3, 0, 6.3); g.fill(); }
});
mid.live((g, t) => {
  const rp = cl((t - B1 - 0.3) / 1.2); NBX.roll(g, '200', 300, 738, rp, { size: 108 });
  NBX.write(g, '106 + 92', 300, 786, cl((t - B1 - 1.5) / 0.5), { size: 34, col: 'gray' });
  NBX.tag(g, 'തുണ്ടുഭൂമികൾ', 690, 706, cl((t - B1 - 0.9) / 0.25), { size: 48, rot: 0.02 });
  NBX.tag(g, 'മറ്റൊരു രാജ്യം കടക്കണം', 520, 1404, cl((t - B2 - (D - B2) * 0.5) / 0.3), { size: 44, rot: -0.015, col: '#b5281f' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };
