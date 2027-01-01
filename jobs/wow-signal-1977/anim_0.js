// HOOK · Night field: the flat radio telescope (tilted flat reflector, steel ground plane, standing curved reflector) under a star sky. One star sends a red wave for 72 seconds (stopwatch), then the line goes quiet; a red question stays on the star.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, PI = Math.PI;
const B2 = D * 0.4, B3 = D * 0.652, B4 = D * 0.881, NIGHT = '#27344a', SL = '#8a9aab', OC = '#d6ad68', CREAM = '#f4eee0', INK = '#1b1b1b', RED = '#b5281f';
const STX = 800, STY = 716, CX = 262, CY = 832, CR = 112;
const S = NBX.scene({ seed: 771 });
S.cam([[0, 540, 1040, 1.0], [B2, 545, 1032, 1.03], [D, 550, 1026, 1.06]]); S.shake(B2, 7, 0.3);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ p: [[-300, 700], [120, 668], [420, 690], [700, 664], [1000, 684], [1400, 670], [1400, 1200], [-300, 1200]] }, NIGHT, 0.82, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ e: [760, 760, 420, 130] }, NIGHT, 0.5, { t0: -1, dur: 0.5, blur: 44 });
far.wash({ e: [300, 900, 380, 200] }, '#4a5f86', 0.3, { t0: -1, dur: 0.5, blur: 40 });
far.live((g, t) => { const R = NBX.rng(91); for (let i = 0; i < 70; i++) { const x = -60 + R() * 1200, y = 650 + R() * 500, r = 2 + R() * R() * 5, tw = 0.55 + 0.45 * Math.sin(t * (1 + R() * 3) + i); g.globalAlpha = tw * (y > 1080 ? 0.4 : 0.95); g.fillStyle = i % 9 ? '#f6f0df' : '#e9cf8f'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); if (r > 4) { g.strokeStyle = '#f6f0df'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - r * 2.6, y); g.lineTo(x + r * 2.6, y); g.moveTo(x, y - r * 2.6); g.lineTo(x, y + r * 2.6); g.stroke(); } } g.globalAlpha = 1; });
far.ridge(1232, 46, 'rgba(24,30,38,0.75)', { t0: -1, dur: 0.4, seed: 5, freq: 90, depth: 120 });
mid.wash({ r: [-300, 1262, 1700, 200] }, OC, 0.3, { t0: -1, dur: 0.5, blur: 18 });
// geometry: oblique view, depth vector (130, -74)
const P0 = [190, 1340], P1 = [820, 1340], DV = [130, -74], TV = [-70, -300];
const fl = (u, v) => [P0[0] + DV[0] * u + TV[0] * v, P0[1] + DV[1] * u + TV[1] * v];
const pr = (u, h) => [P1[0] + DV[0] * u - 112 * h * h + 18 * h, P1[1] + DV[1] * u - 400 * h];
mid.ink(-2.6, -0.6, b => {
  // ground plane
  const G = [P0, P1, [P1[0] + DV[0], P1[1] + DV[1]], [P0[0] + DV[0], P0[1] + DV[1]]];
  b.fill(G, { col: '#c9cfd0', L: 40 }); b.fill([[P0[0], P0[1]], [P1[0], P1[1]], [P1[0], P1[1] + 14], [P0[0], P0[1] + 14]], { col: '#5d6975', L: 20 });
  for (let i = 1; i < 5; i++) b.line(P0[0] + DV[0] * i / 5, P0[1] + DV[1] * i / 5, P1[0] + DV[0] * i / 5, P1[1] + DV[1] * i / 5, { w: 2, col: 'gray', prof: 'flat', amp: .5 });
  for (let i = 1; i < 9; i++) b.line(P0[0] + 630 * i / 9, P0[1], P0[0] + 630 * i / 9 + DV[0], P0[1] + DV[1], { w: 1.8, col: 'pale', prof: 'flat', amp: .4 });
  b.poly([...G, P0], { w: 6 });
  NBX.ground(b, -200, 176, 1346, { tufts: 2 }); NBX.ground(b, 960, 1280, 1300, { tufts: 2 });
  // feed-horn hut on the plane
  b.box(600, 1262, 70, 50, { L: 14 }); b.fill([[596, 1262], [636, 1238], [676, 1262]], { L: 8 }); b.fill([[670, 1276], [716, 1258], [716, 1312], [670, 1298]], { col: '#5d6975', L: 8 }); b.poly([[670, 1276], [716, 1258], [716, 1312], [670, 1298]], { w: 4 }); b.box(616, 1282, 16, 30, { col: OC, L: 4 });
}, { pen: false });
mid.ink(-2.0, -0.1, b => {
  // flat tilting reflector (left): supports, then the mesh panel
  for (const u of [0, 0.5, 1]) { const top = fl(u, 1), mid2 = fl(u, 0.5), foot = [P0[0] + DV[0] * u - 150, P0[1] + DV[1] * u]; b.line(top[0], top[1], foot[0], foot[1], { w: 5 }); b.line(mid2[0], mid2[1], foot[0], foot[1], { w: 3.5, prof: 'flat' }); b.line(mid2[0], mid2[1], (top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2, { w: 3, prof: 'flat' }); }
  b.line(P0[0] - 150, P0[1], P0[0] - 150 + DV[0], P0[1] + DV[1], { w: 4 });
  const F = [fl(0, 0), fl(1, 0), fl(1, 1), fl(0, 1)]; b.fill(F, { col: SL, a: 0.82, L: 40 }); b.fill([fl(0, 0), fl(0.45, 0), fl(0.3, 1), fl(0, 1)], { col: '#b9c4cc', a: 0.6, L: 30 });
  for (let i = 1; i < 8; i++) { const a = fl(0, i / 8), z = fl(1, i / 8); b.line(a[0], a[1], z[0], z[1], { w: 2.2, prof: 'flat', amp: .4 }); }
  for (let i = 1; i < 5; i++) { const a = fl(i / 5, 0), z = fl(i / 5, 1); b.line(a[0], a[1], z[0], z[1], { w: 2.2, prof: 'flat', amp: .4 }); }
  b.poly([...F, F[0]], { w: 6.5 });
});
mid.ink(-1.6, 0.5, b => {
  // standing curved reflector (right): back frame, then the curved mesh wall
  for (const u of [0, 0.5, 1]) { const top = pr(u, 1), m2 = pr(u, 0.55), foot = [P1[0] + DV[0] * u + 120, P1[1] + DV[1] * u]; b.line(top[0], top[1], foot[0], foot[1], { w: 5 }); b.line(m2[0], m2[1], foot[0], foot[1], { w: 3.5, prof: 'flat' }); b.line(m2[0], m2[1], (top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2, { w: 3, prof: 'flat' }); b.line(pr(u, 0.25)[0], pr(u, 0.25)[1], foot[0], foot[1], { w: 3, prof: 'flat' }); }
  b.line(P1[0] + 120, P1[1], P1[0] + 120 + DV[0], P1[1] + DV[1], { w: 4 });
  const prof = u => { const p = []; for (let i = 0; i <= 10; i++) p.push(pr(u, i / 10)); return p; };
  const A = prof(0), Z = prof(1); b.fill([...A, ...Z.slice().reverse()], { col: SL, a: 0.86, L: 50 }); b.fill([...A.slice(5), ...prof(0.5).slice(5).reverse()], { col: '#b9c4cc', a: 0.6, L: 30 });
  for (let i = 1; i < 10; i++) { const a = pr(0, i / 10), z = pr(1, i / 10); b.line(a[0], a[1], z[0], z[1], { w: 2.2, prof: 'flat', amp: .4 }); }
  for (let i = 1; i < 5; i++) b.curve(prof(i / 5), { w: 2.2, prof: 'flat', amp: .4 });
  b.curve(A, { w: 7 }); b.curve(Z, { w: 6 }); b.line(A[10][0], A[10][1], Z[10][0], Z[10][1], { w: 6.5 }); b.line(A[0][0], A[0][1], Z[0][0], Z[0][1], { w: 6 });
});
// stopwatch
mid.ink(-1.2, 0.2, b => { b.box(CX - 16, CY - CR - 34, 32, 30, { L: 8 }); b.box(CX - 28, CY - CR - 46, 56, 16, { L: 8 }); b.disc(CX, CY, CR + 8, { col: INK, L: 30 }); b.disc(CX, CY, CR - 6, { col: CREAM, L: 40 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, r0 = i % 3 ? CR - 22 : CR - 30; b.line(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0, CX + Math.cos(a) * (CR - 12), CY + Math.sin(a) * (CR - 12), { w: i % 3 ? 2.6 : 5, prof: 'flat', amp: .2 }); } }, { pen: false, pivot: [CX, CY], fn: t => ({ rot: 0.02 * Math.sin(t * 40) * cl((t - B2) / 0.1) * (1 - cl((t - B2 - 0.5) / 0.3)) }) });
const F0 = fl(0.5, 0.55), PM = pr(0.5, 0.5), HN = [716, 1285];
mid.live((g, t) => {
  const on = cl((t - B2) / 0.25) * (1 - cl((t - B3) / 0.45)), head = cl((t - B2) / 0.5), q = cl((t - B3) / 0.5);
  // the star
  const sa = 1 - 0.55 * q; NB.glow(g, STX, STY, 110 + 50 * on + 8 * Math.sin(t * 3), 'rgba(226,74,52,0.9)', 0.55 * sa + 0.3 * on); g.fillStyle = '#fff3dc'; g.beginPath(); g.arc(STX, STY, 9 + 3 * on, 0, 6.3); g.fill();
  g.strokeStyle = '#fff3dc'; g.lineWidth = 2.5; g.globalAlpha = sa; g.beginPath(); g.moveTo(STX - 30, STY); g.lineTo(STX + 30, STY); g.moveTo(STX, STY - 30); g.lineTo(STX, STY + 30); g.stroke(); g.globalAlpha = 1;
  NBX.pulse(g, STX, STY, 90, t, { a: on * 0.9, n: 2, w: 5, col: '#e86a50' });
  // silent path afterwards
  if (q > 0) { g.save(); g.globalAlpha = 0.5 * q; g.strokeStyle = '#d9d2c2'; g.lineWidth = 4; g.setLineDash([4, 16]); g.lineCap = 'round'; g.beginPath(); g.moveTo(STX, STY); g.lineTo(F0[0], F0[1]); g.stroke(); g.restore(); }
  if (on > 0) { const dx = F0[0] - STX, dy = F0[1] - STY, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    for (const [w, col, al] of [[15, 'rgba(226,74,52,0.35)', 1], [6.5, '#ee5a40', 1]]) { g.strokeStyle = col; g.lineWidth = w; g.globalAlpha = on * al; g.beginPath(); const n = Math.round(90 * head); for (let i = 0; i <= n; i++) { const u = i / 90, am = 26 * Math.sin(PI * u) * (0.6 + 0.4 * Math.sin(u * 7 - t * 3)), s = Math.sin(u * 46 - t * 16) * am, x = STX + dx * u + nx * s, y = STY + dy * u + ny * s; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    const b2 = cl((t - B2 - 0.45) / 0.3); g.globalAlpha = on * b2; g.strokeStyle = '#ee5a40'; g.lineWidth = 4.5; g.setLineDash([16, 12]); g.lineDashOffset = -t * 160; g.beginPath(); g.moveTo(F0[0], F0[1]); g.lineTo(PM[0], PM[1]); g.lineTo(HN[0], HN[1]); g.stroke(); g.restore();
    NBX.pulse(g, HN[0], HN[1], 60, t, { a: on * b2, n: 2, w: 4, speed: 1.4 }); }
  // stopwatch: red sweep, hand, 72
  const p = cl((t - B2) / Math.max(0.3, B3 - B2)), a1 = -PI / 2 + p * 2 * PI;
  if (p > 0) { g.save(); g.globalAlpha = 0.8; g.strokeStyle = RED; g.lineWidth = 13; g.beginPath(); g.arc(CX, CY, CR - 19, -PI / 2, a1); g.stroke(); g.restore(); }
  g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 5; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + Math.cos(a1) * (CR - 36), CY + Math.sin(a1) * (CR - 36)); g.stroke();
  const rp = cl((t - B2 + 0.1) / 0.8); if (rp > 0) { g.fillStyle = 'rgba(244,238,224,0.9)'; g.beginPath(); g.arc(CX, CY, 62, 0, 6.3); g.fill(); NBX.roll(g, '72', CX, CY + 32, rp, { size: 92, col: 'accent' }); } else { g.fillStyle = INK; g.beginPath(); g.arc(CX, CY, 8, 0, 6.3); g.fill(); }
  NBX.tag(g, 'സെക്കൻഡ്', 505, 846, cl((t - B2 - 0.5) / 0.3), { size: 46 });
  NBX.tag(g, 'പിന്നെ വന്നില്ല', 545, 1080, cl((t - B3 - 0.25) / 0.25), { size: 46, col: RED, rot: -0.05 });
});
mid.ink(B4 - 0.05, B4 + 0.4, b => NBX.qmark(b, STX + 96, STY + 40, 0.42, { col: '#e8523a' }), { ghost: 0, pivot: [STX + 96, STY + 60], fn: t => ({ s: 1 + 0.06 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 0, 6, t); }); };
