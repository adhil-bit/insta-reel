// Summer: the sun swells, the valley floor cracks open and an ordinary pond shrinks to a stain; on its terrace above, the heart stays full to the rim.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#6f8f5a', SLATE = '#4f7896', LEAF = '#3f5f3a', OCH = '#c99a4e', B1 = D * 0.163, B2 = D * 0.798;
const hp = (cx, cy, s, sq = 1, n = 48) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; p.push([cx + s * Math.pow(Math.sin(a), 3), cy - s * sq * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]); } return p; };
const pth = (g, P) => { g.beginPath(); P.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); };
const LK = [410, 880, 170, 0.56], HP = hp(...LK);
const TER = [[-240, 1090], [-40, 800], [120, 742], [330, 736], [560, 760], [640, 830], [670, 960], [700, 1090], [760, 1150]];
const S = NBX.scene({ seed: 504, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 500, 1010, 1.05], [B1, 540, 1040, 1.0, 'out'], [D, 545, 1065, 1.04]]);
const sky = S.layer(0.2), mid = S.layer(1);
sky.wash({ e: [850, 770, 210, 210] }, NB.GOLD, 0.42, { t0: 0, dur: Math.max(1.5, D * 0.7), blur: 30 });
sky.live((g, t) => { const k = 1 + 0.16 * NBX.eio(cl(t / (D * 0.8))); g.save(); g.translate(850, 770); g.strokeStyle = '#a5661c'; g.lineCap = 'round'; g.fillStyle = '#e2ad45'; g.beginPath(); g.arc(0, 0, 62 * k, 0, 6.2832); g.fill(); g.lineWidth = 5; g.stroke();
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832 + t * 0.25, r0 = 82 * k, r1 = (i % 2 ? 112 : 132) * k + 8 * Math.sin(t * 3 + i); g.lineWidth = i % 2 ? 4 : 6; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke(); } g.restore(); });
mid.wash({ r: [-300, 1150, 1800, 330] }, OCH, 0.44, { t0: -0.5, dur: 0.8, blur: 14, flat: true });
mid.wash({ p: [...TER, [-240, 1150]] }, SAGE, 0.38, { t0: -0.5, dur: 0.7, blur: 14 });
mid.ink(-0.8, 0.5, b => {
  b.curve(TER, { w: 8 }); b.curve([[610, 830], [560, 900], [570, 1000], [620, 1100]], { w: 3.2, col: 'gray' }); b.curve([[-40, 800], [10, 900], [-20, 1040]], { w: 3, col: 'gray' });
  b.fill(hp(LK[0], LK[1] - 10, LK[2] + 13, LK[3]), { col: '#51683f', a: 0.55, L: 30 }); b.fill(HP, { col: SLATE, a: 0.93, L: 60 }); b.loop(HP, { w: 6.5, amp: 1 });
  const IN = hp(LK[0], LK[1] + 13, LK[2] - 16, LK[3]); b.curve(IN.slice(40).concat(IN.slice(0, 9)), { w: 4, col: 'rgba(20,40,60,0.45)', prof: 'flat' });
  for (let i = 0; i < 15; i++) { const q = HP[(i * 3 + 2) % 48], ox = (q[0] - LK[0]) * 0.12, oy = (q[1] - LK[1]) * 0.15 + 8; b.line(q[0] + ox, q[1] + oy, q[0] + ox * 1.2 + 3, q[1] + oy - 17, { w: 2.6, prof: 'tip', col: LEAF, amp: .3 }); }
  for (let i = 0; i < 26; i++) { const x = 0 + b.R() * 600, y = 1000 + b.R() * 20; if (x > 540) continue; const l = 8 + b.R() * 10; b.line(x, y, x + (b.R() - .5) * 8, y - l, { w: 2.3, prof: 'tip', col: i % 3 ? LEAF : 'gray', amp: .3 }); }
  NBX.ground(b, 700, 1340, 1152, { tufts: 0, stones: 3 }); b.curve([[-240, 1150], [200, 1146], [520, 1152], [760, 1150]], { w: 3, col: 'gray' });
});
// cracks spread over the valley floor
const CR = [[[760, 1190], [690, 1230], [720, 1290], [640, 1340], [660, 1420]], [[690, 1230], [600, 1220], [530, 1260], [440, 1250]], [[720, 1290], [800, 1310], [850, 1380], [930, 1400]], [[530, 1260], [520, 1330], [450, 1380], [460, 1440]], [[640, 1340], [560, 1350], [520, 1330]], [[440, 1250], [370, 1290], [300, 1280], [230, 1330]], [[370, 1290], [380, 1360], [320, 1420]], [[800, 1310], [860, 1260], [940, 1250], [1010, 1200]], [[230, 1330], [150, 1320], [90, 1370]], [[850, 1380], [840, 1440]], [[300, 1280], [270, 1220], [200, 1200]], [[940, 1250], [980, 1310], [1060, 1330]]];
mid.ink(B1 * 0.6, B1 + Math.max(1.4, (B2 - B1) * 0.6), b => { for (const q of CR) b.poly(q, { w: 4.5, amp: 2.2 }); for (let i = 0; i < 16; i++) { const x = 120 + b.R() * 880, y = 1200 + b.R() * 230; b.poly([[x, y], [x + 14 + b.R() * 16, y + (b.R() - .5) * 20], [x + 30 + b.R() * 20, y + (b.R() - .5) * 26]], { w: 2.4, prof: 'tip', col: '#6b4a22', amp: 1 }); } }, { ghost: 0 });
// a leafless bush
mid.ink(0.2, 1.0, b => { b.push(930, 1200, 1.0); b.curve([[0, 0], [-6, -50], [4, -96]], { w: 7, prof: 'root', col: '#4a3626' }); for (const [x, y, a] of [[-4, -44, -0.9], [0, -62, 0.8], [3, -84, -0.5], [4, -96, 0.5], [4, -96, -0.1]]) { b.push(x, y, 1, a); b.curve([[0, 0], [6, -30], [-2, -58]], { w: 4, prof: 'tip', col: '#4a3626' }); b.line(3, -26, 20, -44, { w: 2.6, prof: 'tip', col: '#4a3626' }); b.pop(); } b.pop(); }, { pivot: [930, 1200], sway: 0.01, hz: 0.3 });
mid.live((g, t) => {
  // the ordinary pond dries to a stain
  const d = NBX.eio(cl((t - B1 * 0.5) / Math.max(1.6, (B2 - B1) * 0.75))); g.save(); g.strokeStyle = 'rgba(90,60,30,0.5)'; g.lineWidth = 3; g.setLineDash([9, 9]); for (let i = 0; i < 3; i++) { const k = 1 - i * 0.26; if (1 - d * 0.95 > k) continue; g.beginPath(); g.ellipse(260, 1262, 150 * k, 52 * k, 0, 0, 6.2832); g.stroke(); } g.restore();
  g.fillStyle = 'rgba(120,84,44,0.25)'; g.beginPath(); g.ellipse(260, 1262, 150, 52, 0, 0, 6.2832); g.fill();
  NBX.pool(g, 260, 1262 + 10 * d, 150 * (1 - d * 0.95), 52 * (1 - d * 0.95), SLATE, 0.9 * (1 - d * 0.6), t, { glints: 3, seed: 3 });
  // heat shimmer over the floor
  const ha = cl((t - B1) / 0.6); NBX.steam(g, 560, 1180, 1.0, t, { a: ha * 0.6, n: 3, col: '#a5661c', h: 120 }); NBX.steam(g, 820, 1170, 0.9, t + 0.8, { a: ha * 0.5, n: 2, col: '#a5661c', h: 110 });
  // the heart keeps its water
  g.save(); pth(g, HP); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.65)'; g.lineWidth = 3.2; g.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const x = LK[0] + Math.sin(i * 2.4 + 1) * 110 + Math.sin(t * 0.6 + i) * 12, y = LK[1] - 20 + Math.cos(i * 1.7) * 48, l = 22 + i * 5; g.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.7 + i * 2); g.beginPath(); g.moveTo(x - l / 2, y); g.quadraticCurveTo(x, y - 4, x + l / 2, y); g.stroke(); }
  for (let i = 0; i < 2; i++) { const u = (t * 0.45 + i / 2) % 1; g.globalAlpha = (1 - u) * 0.6; g.beginPath(); g.ellipse(LK[0] - 30, LK[1], 14 + 120 * u, (14 + 120 * u) * 0.42, 0, 0, 6.2832); g.stroke(); } g.restore();
  NBX.ring(g, LK[0], LK[1] + 14, 212, 138, cl((t - B2 - 0.1) / 0.5), { w: 8 });
  NBX.tag(g, 'വറ്റി', 260, 1392, cl((t - B1 - Math.max(1.4, (B2 - B1) * 0.6)) / 0.3), { size: 46, to: [260, 1290] });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ഒരിക്കലും വറ്റിയിട്ടില്ല', 440, 1078, cl((t - B1 - 0.2) / 0.9), { size: 54, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.underline(g, 440 - w / 2, 1100, w, cl((t - B1 - 1.0) / 0.5), { w: 5 });
  NBX.stamp(g, 'കടുത്ത വേനലിലും', 690, 1392, t, B2 + 0.35, { size: 48, rot: -0.04 });
  NBX.ticks(g, 3, 6, t);
}); };
