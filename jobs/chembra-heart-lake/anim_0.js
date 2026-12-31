// HOOK · the hill is on the paper at frame 1 with a blue heart lying on its shoulder; a red trail climbs to it, a pebble proves it is water, then the red question.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#6f8f5a', SLATE = '#4f7896', LEAF = '#3f5f3a', B1 = D * 0.225, B2 = D * 0.578, B3 = D * 0.784;
const hp = (cx, cy, s, sq = 1, n = 48) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; p.push([cx + s * Math.pow(Math.sin(a), 3), cy - s * sq * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]); } return p; };
const pth = (g, P) => { g.beginPath(); P.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); };
const RID = [[-240, 1340], [40, 1240], [180, 1100], [290, 975], [370, 940], [450, 915], [520, 800], [596, 706], [660, 730], [740, 835], [860, 965], [990, 1095], [1300, 1235]];
const ry = x => { for (let i = 1; i < RID.length; i++) if (x <= RID[i][0]) { const a = RID[i - 1], q = RID[i]; return a[1] + (q[1] - a[1]) * (x - a[0]) / (q[0] - a[0]); } return 1300; };
const LK = [430, 1100, 150, 0.6], HP = hp(...LK);
const S = NBX.scene({ seed: 501 });
S.cam([[0, 540, 1040, 1.0], [B1, 530, 1050, 1.03, 'out'], [D, 520, 1060, 1.06]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1);
sky.wash({ e: [850, 760, 110, 110] }, NB.GOLD, 0.34, { t0: -1, dur: 0.6 });
sky.live((g, t) => NBX.birds(g, t + 4, { n: 3, y: 690, speed: 26 }));
far.ridge(1090, 150, 'rgba(79,120,150,0.2)', { seed: 9, freq: 300, t0: -1, dur: 0.5 });
far.ridge(1190, 90, 'rgba(90,120,90,0.24)', { seed: 15, freq: 210, t0: -1, dur: 0.5 });
mid.wash({ p: [...RID, [1300, 1500], [-240, 1500]] }, SAGE, 0.36, { t0: -1, dur: 0.5, blur: 14 });
mid.wash({ e: [430, 1110, 230, 130] }, '#8fae6a', 0.3, { t0: -1, dur: 0.5 });
mid.ink(-2.6, 0, b => {
  b.curve(RID, { w: 8 });
  b.curve([[450, 915], [470, 990], [540, 1040], [640, 1060]], { w: 3.4, col: 'gray' }); b.curve([[660, 730], [650, 820], [700, 930], [790, 1010]], { w: 3.4, col: 'gray' }); b.curve([[290, 975], [250, 1060], [170, 1150]], { w: 3, col: 'gray' });
  for (const [x, y, s] of [[604, 742, 1], [574, 792, 0.8], [652, 800, 0.7]]) { b.push(x, y, s); b.fill([[-22, 6], [-10, -16], [14, -18], [26, 4]], { col: '#8d8a80', L: 6 }); b.poly([[-22, 6], [-10, -16], [14, -18], [26, 4]], { w: 3.4 }); b.pop(); }   // rock at the summit
  for (let i = 0; i < 70; i++) { const x = -80 + b.R() * 1240, y0 = ry(x) + 40, y = y0 + b.R() * (1290 - y0); if (y > 1290 || (Math.abs(x - 430) < 190 && Math.abs(y - 1110) < 130)) continue; const l = 8 + b.R() * 12; b.line(x, y, x + (b.R() - .5) * 8, y - l, { w: 2.4, prof: 'tip', col: i % 3 ? LEAF : 'gray', amp: .3 }); b.line(x + 7, y + 1, x + 12, y - l * .8, { w: 2.2, prof: 'tip', col: LEAF, amp: .3 }); }
  for (const [x, y, r] of [[60, 1262, 24], [96, 1248, 30], [136, 1262, 26], [20, 1276, 20], [960, 1190, 22], [996, 1178, 28], [1036, 1192, 24]]) { b.disc(x, y, r, { col: LEAF, a: 0.85, L: 6 }, r * .8); b.arc(x, y, r, 3.4, 6.1, { w: 2.6, col: null, prof: 'flat' }, r * .8); }   // a shola patch in the fold
  // the heart: hollow rim, water, darker inner edge
  b.fill(hp(LK[0], LK[1] - 9, LK[2] + 12, LK[3]), { col: '#51683f', a: 0.55, L: 30 }); b.fill(HP, { col: SLATE, a: 0.92, L: 60 }); b.loop(HP, { w: 6, amp: 1 });
  b.curve(hp(LK[0], LK[1] + 12, LK[2] - 14, LK[3]).slice(40).concat(hp(LK[0], LK[1] + 12, LK[2] - 14, LK[3]).slice(0, 9)), { w: 4, col: 'rgba(20,40,60,0.45)', prof: 'flat' });
  for (let i = 0; i < 13; i++) { const q = HP[(i * 4 + 2) % 48], ox = (q[0] - LK[0]) * 0.13, oy = (q[1] - LK[1]) * 0.16 + 8; b.line(q[0] + ox, q[1] + oy, q[0] + ox * 1.2 + 3, q[1] + oy - 16, { w: 2.6, prof: 'tip', col: LEAF, amp: .3 }); }
}, { pen: false });
// tea rows at the foot
mid.wash({ r: [-300, 1300, 1800, 170] }, '#55803f', 0.34, { t0: -1, dur: 0.5, blur: 16 });
mid.ink(-1.6, 0, b => { for (let r = 0; r < 4; r++) { const sp = 44 + r * 6, rr = 16 + r * 2.4; for (let x = -260 + r * 19; x <= 1330; x += sp) { const y = 1322 + r * 36 + Math.sin(x / 260 + r) * 9; b.disc(x, y, rr, { col: r % 2 ? '#4c7a3a' : '#3f6a34', a: 0.9, L: 3 }, rr * .62); b.arc(x, y, rr, 3.3, 6.15, { w: 2.6, prof: 'flat', amp: .4, col: '#24381f' }, rr * .62); } } }, { pen: false });
mid.live((g, t) => {
  // glints on the water
  g.save(); pth(g, HP); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const x = LK[0] + Math.sin(i * 2.4 + 1) * 90 + Math.sin(t * 0.6 + i) * 12, y = LK[1] - 20 + Math.cos(i * 1.7) * 44, l = 22 + i * 5; g.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.7 + i * 2); g.beginPath(); g.moveTo(x - l / 2, y); g.quadraticCurveTo(x, y - 4, x + l / 2, y); g.stroke(); }
  for (let i = 0; i < 4; i++) { const u = (t - B2 - 0.36 - i * 0.5) / 1.5; if (u <= 0 || u >= 1) continue; g.globalAlpha = (1 - u) * 0.9; g.lineWidth = 5 - 3 * u; g.beginPath(); g.ellipse(LK[0], LK[1] - 4, 20 + 150 * u, (20 + 150 * u) * 0.42, 0, 0, 6.2832); g.stroke(); }
  g.restore();
  // the trail climbs
  const P = [[150, 1420], [250, 1350], [180, 1290], [300, 1255], [240, 1215], [320, 1190]], p = cl((t - 0.25) / Math.max(0.6, B1 + 0.5)); let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(l); L += l; }
  g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([4, 17]); let rem = L * p; g.beginPath(); g.moveTo(P[0][0], P[0][1]); let tip = P[0];
  for (let i = 1; i < P.length && rem > 0; i++) { const k = Math.min(1, rem / seg[i - 1]); tip = [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; g.lineTo(tip[0], tip[1]); rem -= seg[i - 1]; } g.stroke(); g.setLineDash([]);
  if (p > 0) { g.fillStyle = NB.style.accent; g.beginPath(); g.arc(tip[0], tip[1], 9, 0, 6.2832); g.fill(); } g.restore();
  // the pebble
  const u = cl((t - B2) / 0.36); if (u > 0 && u < 1) { const x = 640 - 200 * u, y = 800 + 290 * u * u; g.save(); g.translate(x, y); g.rotate(u * 5); g.fillStyle = '#4a4640'; g.beginPath(); g.moveTo(-13, 4); g.lineTo(-6, -10); g.lineTo(9, -9); g.lineTo(14, 5); g.lineTo(2, 11); g.closePath(); g.fill(); g.restore(); }
  const sp = cl((t - B2 - 0.36) / 0.45); if (sp > 0 && sp < 1) { g.save(); g.strokeStyle = '#eef4f6'; g.lineWidth = 5; g.lineCap = 'round'; g.globalAlpha = 1 - sp; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(LK[0] + i * 9, LK[1] - 8); g.quadraticCurveTo(LK[0] + i * 22 * sp, LK[1] - 70 * sp - 10, LK[0] + i * 34 * sp, LK[1] - 60 * sp + 50 * sp * sp); g.stroke(); } g.restore(); }
  NBX.ring(g, LK[0], LK[1] + 12, 196, 130, cl((t - B1 - 0.35) / 0.5), { w: 8 });
  NBX.tag(g, 'വെള്ളം', 740, 1250, cl((t - B2 - 0.5) / 0.3), { size: 54, to: [520, 1120], lineCol: 'accent' });
});
mid.wash({ e: [760, 900, 330, 44] }, '#f1ece0', 0.75, { t0: -1, dur: 0.5, blur: 26, flat: true, m: { drift: 46, hz: 0.16 } });
mid.wash({ e: [250, 1010, 260, 34] }, '#f1ece0', 0.62, { t0: -1, dur: 0.5, blur: 24, flat: true, m: { drift: -38, hz: 0.2, phase: 2 } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'വയനാട്', 800, 720, cl((t + 0.2) / 0.3), { size: 56 });
  NBX.stamp(g, 'ഹൃദയം!', 270, 790, t, B1 + 0.7, { size: 70, rot: -0.07 });
  NBX.write(g, '?', 850, 1130, cl((t - B3) / 0.3), { size: 230, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };
