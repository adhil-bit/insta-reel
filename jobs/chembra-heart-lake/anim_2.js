// Close, from above: tall grass parts, the pen draws a heart-shaped hollow in the meadow, blue wash pours in from above and fills it; a red line confirms the shape; chisel and mallet are crossed out.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#6f8f5a', SLATE = '#4f7896', LEAF = '#3f5f3a', B1 = D * 0.333, B2 = D * 0.52, B3 = D * 0.74;
const hp = (cx, cy, s, sq = 1, n = 56) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; p.push([cx + s * Math.pow(Math.sin(a), 3), cy - s * sq * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]); } return p; };
const pth = (g, P) => { g.beginPath(); P.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); };
const LK = [520, 1010, 250, 0.74], HP = hp(...LK), TOP = LK[1] - 0.76 * LK[2] * LK[3], BOT = LK[1] + 1.07 * LK[2] * LK[3], OUT = hp(LK[0], LK[1] - 2, LK[2] + 34, LK[3]);
const S = NBX.scene({ seed: 503 });
S.cam([[0, 540, 1060, 1.1], [B1, 540, 1040, 1.0, 'out'], [D, 550, 1050, 1.04]]);
const mid = S.layer(1), near = S.layer(1.5);
mid.wash({ e: [540, 1040, 560, 420] }, SAGE, 0.34, { t0: -1, dur: 0.5, blur: 30 });
mid.wash({ e: [520, 1020, 330, 250] }, '#8fae6a', 0.34, { t0: -1, dur: 0.5 });
mid.ink(-0.6, 0.2, b => { for (let i = 0; i < 90; i++) { const a = b.R() * 6.2832, r = 330 + b.R() * 300, x = 540 + Math.cos(a) * r * 1.0, y = 1040 + Math.sin(a) * r * 0.72; if (y < 650 || y > 1440) continue; const l = 10 + b.R() * 14; b.line(x, y, x + (b.R() - .5) * 10, y - l, { w: 2.4, prof: 'tip', col: i % 3 ? LEAF : 'gray', amp: .3 }); b.line(x + 8, y + 1, x + 14, y - l * .8, { w: 2.2, prof: 'tip', col: LEAF, amp: .3 }); }
  for (const [x, y] of [[190, 760], [860, 800], [900, 1120], [150, 1180]]) { b.fill([[x - 24, y + 8], [x - 12, y - 14], [x + 14, y - 16], [x + 26, y + 6]], { col: '#8d8a80', L: 6 }); b.poly([[x - 24, y + 8], [x - 12, y - 14], [x + 14, y - 16], [x + 26, y + 6], [x - 24, y + 8]], { w: 3.2 }); } }, { pen: false });
// the hollow: drawn live
mid.ink(0.1, Math.max(1.0, B1 * 0.6), b => { b.fill(HP, { col: '#e3dcc6', a: 0.9, L: 200 }); b.loop(HP, { w: 8, amp: 1.2 });
  const IN = hp(LK[0], LK[1] + 16, LK[2] - 26, LK[3]); b.curve(IN.slice(44).concat(IN.slice(0, 13)), { w: 4, col: 'gray', prof: 'flat' });
  for (let i = 0; i < 22; i++) { const q = HP[(i * 5 + 2) % 56], ox = (q[0] - LK[0]) * 0.09, oy = (q[1] - LK[1]) * 0.1 + 6; b.line(q[0] + ox, q[1] + oy, q[0] + ox * 1.25 + 3, q[1] + oy - 20, { w: 2.8, prof: 'tip', col: LEAF, amp: .3 }); } });
mid.live((g, t) => {
  const lv = NBX.eio(cl((t - B1 - 0.25) / 1.3)); if (lv <= 0 && t < B1) return;
  // the pour from above
  const pa = cl((t - B1) / 0.2) * (1 - cl((t - B1 - 1.35) / 0.3)); if (pa > 0) { g.save(); g.globalAlpha = pa * 0.8; g.fillStyle = SLATE; g.filter = 'blur(2px)'; const y1 = Math.min(BOT - 20 - (BOT - TOP) * lv * 0.8, 640 + 1700 * (t - B1)); g.beginPath(); for (let y = 600; y <= y1; y += 20) g.lineTo(520 - (7 + 9 * (y - 600) / 500) - 5 * Math.sin(y / 46 + t * 9), y); for (let y = y1; y >= 600; y -= 20) g.lineTo(520 + (7 + 9 * (y - 600) / 500) + 5 * Math.sin(y / 38 - t * 8), y); g.closePath(); g.fill(); g.restore(); }
  g.save(); pth(g, HP); g.clip(); const ys = BOT - (BOT - TOP + 20) * lv; g.fillStyle = SLATE; g.globalAlpha = 0.92; g.beginPath(); g.moveTo(200, BOT + 10); for (let x = 200; x <= 840; x += 20) g.lineTo(x, ys + (1 - lv) * 9 * Math.sin(x / 40 + t * 6)); g.lineTo(840, BOT + 10); g.closePath(); g.fill();
  g.fillStyle = 'rgba(20,44,66,0.3)'; g.globalAlpha = lv; pth(g, hp(LK[0], LK[1] + 40, LK[2] - 70, LK[3])); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3.5; g.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const x = LK[0] + Math.sin(i * 2.4 + 1) * 150 + Math.sin(t * 0.6 + i) * 14, y = LK[1] - 30 + Math.cos(i * 1.7) * 80, l = 26 + i * 5; if (y < ys) continue; g.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.7 + i * 2); g.beginPath(); g.moveTo(x - l / 2, y); g.quadraticCurveTo(x, y - 5, x + l / 2, y); g.stroke(); }
  for (let i = 0; i < 3; i++) { const u = ((t - B1) * 0.6 + i / 3) % 1; g.globalAlpha = (1 - u) * 0.7 * cl((t - B1 - 0.3) / 0.3); g.lineWidth = 4 - 2 * u; g.beginPath(); g.ellipse(520, Math.max(ys + 20, 900), 16 + 150 * u, (16 + 150 * u) * 0.5, 0, 0, 6.2832); g.stroke(); }
  g.restore();
});
mid.ink(B1 + 1.2, B1 + 1.25, b => b.loop(HP, { w: 8, amp: 1.2 }), { ghost: 0, pen: false });
mid.live((g, t) => {
  const p = NBX.eio(cl((t - B2) / Math.max(0.7, (B3 - B2) * 0.6))); if (p > 0) { const n = Math.round(p * 56); g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash([22, 16]); g.beginPath(); for (let i = 0; i <= n; i++) { const q = OUT[i % 56]; i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.restore(); }
  NBX.tag(g, 'ഹൃദയ സരസ്സ്', 440, 730, cl((t - B1 - 0.4) / 0.3), { size: 52 });
});
// chisel and mallet, crossed out
mid.ink(B3 - 0.1, B3 + 0.5, b => { b.push(690, 1290, 0.8, -0.5); b.fill([[-13, -70], [13, -70], [13, 40], [0, 66], [-13, 40]], { col: '#5a5d63', L: 14 }); b.poly([[-13, -70], [13, -70], [13, 40], [0, 66], [-13, 40], [-13, -70]], { w: 5 }); b.line(-18, -72, 18, -72, { w: 8, prof: 'flat' }); b.pop();
  b.push(760, 1252, 0.8, 0.5); b.fill([[-50, -34], [50, -34], [50, 30], [-50, 30]], { col: '#8a6238', L: 14 }); b.rect(-50, -34, 100, 64, { w: 5.5 }); b.line(-40, -12, 40, -10, { w: 2.2, prof: 'flat', col: 'gray' }); b.line(-40, 10, 40, 12, { w: 2.2, prof: 'flat', col: 'gray' }); b.fill([[-9, 30], [9, 30], [9, 130], [-9, 130]], { col: '#6f4e2c', L: 10 }); b.rect(-9, 30, 18, 100, { w: 4.5 }); b.pop(); }, { ghost: 0 });
mid.live((g, t) => { NBX.cross(g, 728, 1280, 70, cl((t - B3 - 0.55) / 0.4), { w: 15 }); NBX.tag(g, 'ആരും വെട്ടിയുണ്ടാക്കിയതല്ല', 460, 1405, cl((t - B3 - 0.7) / 0.3), { size: 44 }); });
// foreground grass that parts
const blades = (b, x, y, n, h, lean) => { for (let i = 0; i < n; i++) { const sx = x + (i - n / 2) * 22 + (b.R() - .5) * 14, hh = h * (0.6 + b.R() * 0.5), ln = lean * (0.4 + b.R()) + (b.R() - .5) * 60; b.curve([[sx, y], [sx + ln * 0.3, y - hh * 0.55], [sx + ln, y - hh]], { w: 9 + b.R() * 5, prof: 'root', col: i % 3 ? '#35542f' : '#4c7a3a', amp: .8 }); } };
const part = (dir, k = 1) => ({ pen: false, t1: 0, boil: false, fn: t => { const u = NBX.eio(cl((t - 0.05) / Math.max(0.9, B1 * 0.8))); return { dx: dir * (40 + 430 * u) * k, rot: dir * 0.08 * u + 0.012 * Math.sin(t * 2.2 + dir) }; } });
near.ink(-1, -0.5, b => blades(b, 360, 1520, 13, 620, -90), { ...part(-1), pivot: [360, 1520] });
near.ink(-1, -0.5, b => blades(b, 720, 1520, 13, 640, 90), { ...part(1), pivot: [720, 1520] });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };
