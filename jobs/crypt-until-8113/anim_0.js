// HOOK · Object Hero: a heavy riveted steel door in a stone wall. A welding torch runs round its edge (glowing bead, sparks), a brass plate rolls up 8113, a red stamp, a red question.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.139, T2 = D * 0.545, T3 = D * 0.802, WS = 0.3, WE = T2 - 0.15;
const X0 = 300, Y0 = 730, DW = 480, DH = 662, PER = 2 * (DW + DH);
const S = NBX.scene({ seed: 411 });
S.cam([[0, 540, 1045, 1.0], [T2, 546, 1035, 1.04], [D, 552, 1030, 1.07]]); S.shake(T2 + 0.9, 12, 0.35);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1040, 500, 430] }, '#5f7286', 0.24, { t0: -1, dur: 0.6, blur: 30 });
far.wash({ e: [540, 1420, 420, 60] }, '#2c2622', 0.22, { t0: -1, dur: 0.6, blur: 20 });
// the wall: dressed stone courses, lintel, floor and a worn step
mid.ink(-3, -2, b => {
  for (let r = 0; r < 8; r++) { const y = 690 + r * 88; for (const [xa, xb] of [[66, 248], [832, 1014]]) { if (r && b.R() > 0.12) b.line(xa + b.R() * 30, y, xb - b.R() * 20, y + 2, { w: 2.6, col: 'gray', prof: 'flat' }); const xj = xa + 50 + ((r * 67) % 90); b.line(xj, y + 4, xj + 2, y + 84, { w: 2.4, col: 'gray', prof: 'flat' }); } }
  b.hatch(80, 720, 150, 620, 9, { dx: 12, dy: 6, col: 'pale' }); b.hatch(850, 720, 150, 620, 9, { dx: 12, dy: 6, col: 'pale' });
  b.fill([[226, 640], [854, 640], [832, 692], [248, 692]], { col: '#d8cdb6', L: 30 }); b.poly([[226, 640], [854, 640], [832, 692], [248, 692], [226, 640]], { w: 6 }); b.line(540, 644, 540, 688, { w: 2.6, col: 'gray', prof: 'flat' });
  NBX.ground(b, -200, 232, 1396, { tufts: 0, stones: 2 }); NBX.ground(b, 848, 1280, 1396, { tufts: 0, stones: 2 });
  b.fill([[212, 1394], [868, 1394], [884, 1430], [196, 1430]], { col: '#cfc4ae', L: 30 }); b.poly([[212, 1394], [868, 1394], [884, 1430], [196, 1430], [212, 1394]], { w: 6 });
}, { pen: false });
// the door: dark frame, steel leaf with light falling across it, rivets, hinges, stiffening ribs, a brass plate
mid.ink(-2.5, -1.5, b => {
  b.box(252, 692, 576, 702, { col: '#3f4852', L: 60 }); b.rect(252, 692, 576, 702, { w: 8 });
  b.box(X0, Y0, DW, DH, { col: '#93a0ab', L: 60 });
  b.fill([[340, Y0], [470, Y0], [360, Y0 + DH], [X0, Y0 + DH], [X0, Y0 + 300]], { col: '#b4bec6', a: 0.75, L: 30 }); b.fill([[560, Y0], [610, Y0], [470, Y0 + DH], [420, Y0 + DH]], { col: '#b4bec6', a: 0.5, L: 30 });
  b.fill([[X0, Y0 + DH - 90], [X0 + DW, Y0 + DH - 130], [X0 + DW, Y0 + DH], [X0, Y0 + DH]], { col: '#6d7a86', a: 0.6, L: 30 }); b.box(X0 + DW - 46, Y0, 46, DH, { col: '#6d7a86', a: 0.5, L: 30 });
  b.rect(X0, Y0, DW, DH, { w: 7 });
  for (const y of [884, 1170, 1290]) { b.box(X0 + 6, y, DW - 12, 16, { col: '#5d6975', L: 20 }); b.line(X0 + 4, y, X0 + DW - 4, y, { w: 4.5 }); b.line(X0 + 4, y + 17, X0 + DW - 4, y + 17, { w: 2.6, prof: 'flat' }); }
  for (let i = 0; i < 7; i++) for (const y of [Y0 + 30, 860, 1146, 1344]) { const x = X0 + 34 + i * 68.6; b.disc(x, y, 8, { col: '#39424b', L: 6 }); b.arc(x - 2, y - 2, 4, PI, PI * 1.6, { w: 2, col: '#d7dee3', prof: 'flat', amp: .3 }); }
  for (const y of [962, 1052, 1232]) for (const x of [X0 + 34, X0 + DW - 34]) { b.disc(x, y, 8, { col: '#39424b', L: 6 }); }
  for (const y of [800, 1300]) { b.box(262, y, 96, 40, { L: 20 }); b.disc(344, y + 20, 6, { col: '#93a0ab', L: 4 }); b.disc(318, y + 20, 6, { col: '#93a0ab', L: 4 }); b.box(266, y - 12, 22, 64, { col: '#20252a', L: 10 }); }
  b.box(352, 930, 376, 150, { col: '#d9b56a', L: 40 }); b.box(364, 942, 352, 126, { col: '#f3ead6', L: 30 }); b.rect(352, 930, 376, 150, { w: 6 }); b.rect(364, 942, 352, 126, { w: 2.6, prof: 'flat' });
  for (const [x, y] of [[358, 936], [722, 936], [358, 1074], [722, 1074]]) b.disc(x, y, 4.5, { L: 4 });
  for (let i = 0; i < 10; i++) { const x = X0 + 60 + b.R() * 360, y = Y0 + 470 + b.R() * 170; b.line(x, y, x + 20 + b.R() * 30, y + 2, { w: 2, col: '#5d6975', prof: 'flat', amp: .4 }); }
}, { pen: false });
const wpos = u => { const s = cl(u) * PER; return s < DW ? [X0 + s, Y0, 0, 1] : s < DW + DH ? [X0 + DW, Y0 + s - DW, -1, 0] : s < 2 * DW + DH ? [X0 + DW - (s - DW - DH), Y0 + DH, 0, -1] : [X0, Y0 + DH - (s - 2 * DW - DH), 1, 0]; };
const wu = t => cl((t - WS) / (WE - WS)), fr = x => x - Math.floor(x);
mid.live((g, t) => {
  const u = wu(t), head = wpos(u), n = Math.floor(u * PER / 13), hot = t < WE + 0.1;
  for (let i = 0; i <= n; i++) { const s = i * 13, p = wpos(s / PER), heat = hot ? Math.exp(-(u * PER - s) / 230) : Math.exp(-(u * PER - s) / 230) * Math.max(0, 1 - (t - WE) / 0.8), r = 8 + 2.5 * Math.sin(i * 1.9);
    g.fillStyle = `rgb(${Math.round(52 + 200 * heat)},${Math.round(46 + 110 * heat * heat + 40 * heat)},${Math.round(42 + 20 * heat)})`; g.beginPath(); g.ellipse(p[0] + Math.sin(i * 2.3) * 2, p[1] + Math.cos(i * 1.7) * 2, r, r * 0.8, i, 0, 6.283); g.fill();
    if (i % 2 === 0) { g.strokeStyle = 'rgba(20,18,16,0.55)'; g.lineWidth = 1.6; g.beginPath(); g.arc(p[0], p[1], r * 0.8, i, i + 2.2); g.stroke(); } }
  const ha = cl((t + 1) / 0.2) * (1 - cl((t - WE) / 0.35));
  if (ha > 0) { const [hx, hy, nx, ny] = head, fl = 0.8 + 0.2 * Math.sin(t * 43);
    g.save(); g.globalAlpha = ha; g.translate(hx, hy); g.rotate(Math.atan2(ny, nx) + 0.5);                                    // the torch: nozzle, body, hose
    g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; g.lineWidth = 20; g.beginPath(); g.moveTo(64, 0); g.lineTo(210, 0); g.stroke(); g.strokeStyle = '#c9963f'; g.lineWidth = 11; g.beginPath(); g.moveTo(22, 0); g.lineTo(66, 0); g.stroke(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 3; g.beginPath(); g.moveTo(22, -6); g.lineTo(66, -6); g.moveTo(22, 6); g.lineTo(66, 6); g.stroke();
    g.lineWidth = 7; g.beginPath(); g.moveTo(210, 0); g.bezierCurveTo(260, 6, 280, 60, 330, 74); g.stroke(); g.fillStyle = '#b5281f'; g.fillRect(120, -11, 26, 22); g.restore();
    NB.glow(g, hx, hy, 150 * fl, 'rgba(255,214,120,0.95)', 0.9 * ha); NB.glow(g, hx, hy, 46, 'rgba(255,255,255,1)', ha);
    g.lineCap = 'round';
    for (let i = 0; i < 44; i++) { const q = t * 1.9 + i * 0.137, k = Math.floor(q), ph = q - k, te = (k - i * 0.137) / 1.9; if (te > WE) continue; const o = wpos(wu(te)), a = fr(Math.sin(i * 12.9898 + k * 78.233) * 43758.5), sp = 190 + 330 * fr(a * 57.3), ang = a * 6.283, vx = Math.cos(ang) * sp + o[2] * 120, vy = Math.sin(ang) * sp + o[3] * 120 - 70;
      const x = o[0] + vx * ph, y = o[1] + vy * ph + 380 * ph * ph, x2 = o[0] + vx * (ph - 0.06), y2 = o[1] + vy * (ph - 0.06) + 380 * (ph - 0.06) * (ph - 0.06);
      g.globalAlpha = ha * (1 - ph) * (1 - ph); g.strokeStyle = i % 3 ? '#f4a62c' : '#fff3c4'; g.lineWidth = i % 3 ? 5.5 : 3.5; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x, y); g.stroke(); }
    g.globalAlpha = 1; }
  NBX.hilite(g, 388, 1052, 304, cl((t - T2 - 0.8) / 0.35), { h: 104 });
  NBX.roll(g, '8113', 540, 1052, cl((t - T2 + 0.1) / 0.9), { size: 128, col: 'accent', font: 'Baloo, Inter' });
  NBX.stamp(g, 'തുറക്കരുത്!', 560, 808, t, T2 + 0.9, { size: 58, rot: -0.07 });
  NBX.pulse(g, 545, 1250, 110, t, { a: cl((t - T3 - 0.3) / 0.4) * 0.6, n: 2 });
});
mid.ink(T3 - 0.05, T3 + 0.45, b => NBX.qmark(b, 540, 1222, 0.6), { ghost: 0, pivot: [540, 1290], fn: t => ({ s: 1 + 0.05 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 0, 6, t); }); };
