// Cut-away through the hill: the hollow is a bowl. Rain falls from a cloud, seepage trickles through the rock from both flanks, the level climbs; last, the view from above shows the heart.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SAGE = '#6f8f5a', SLATE = '#4f7896', LEAF = '#3f5f3a', TERRA = '#b0764a', B1 = D * 0.142, B2 = D * 0.372, B3 = D * 0.743;
const hp = (cx, cy, s, sq = 1, n = 40) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; p.push([cx + s * Math.pow(Math.sin(a), 3), cy - s * sq * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]); } return p; };
const SUR = [[-240, 1010], [-40, 930], [110, 880], [230, 868], [310, 900], [370, 960], [420, 1040], [480, 1096], [540, 1110], [600, 1096], [660, 1040], [710, 960], [770, 900], [850, 872], [960, 890], [1080, 940], [1300, 1020]];
const sm = (() => { let p = SUR; for (let k = 0; k < 3; k++) { const o = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], q = p[i + 1]; o.push([a[0] * .75 + q[0] * .25, a[1] * .75 + q[1] * .25], [a[0] * .25 + q[0] * .75, a[1] * .25 + q[1] * .75]); } o.push(p[p.length - 1]); p = o; } return p; })();
const BOWL = sm.filter(q => q[0] > 300 && q[0] < 780);
const S = NBX.scene({ seed: 505 });
S.cam([[0, 540, 1000, 1.0], [B2, 540, 1050, 1.06], [B3, 545, 1060, 1.06], [D, 560, 1090, 1.03]]);
const sky = S.layer(0.3), mid = S.layer(1);
mid.wash({ p: [...sm, [1300, 1520], [-240, 1520]] }, TERRA, 0.46, { t0: -1, dur: 0.5, blur: 12 });
mid.ink(-1.2, 0.6, b => {
  b.curve(SUR, { w: 8 });
  for (const [x0, x1, y, d] of [[-200, 300, 1090, 40], [-200, 380, 1190, 30], [-200, 1280, 1300, 16], [-200, 1280, 1400, 10], [780, 1280, 1080, -36], [700, 1280, 1190, -26]]) b.curve([[x0, y], [(x0 + x1) / 2, y + d * 0.4], [x1, y + d]], { w: 2.6, col: '#7a4a2a', prof: 'flat', dash: [24, 14] });
  for (let i = 0; i < 40; i++) { const x = -120 + b.R() * 1320, y = 1010 + b.R() * 440; if (Math.abs(x - 540) < 260 - (y - 1000) * 0.6 && y < 1130) continue; b.arc(x, y, 7 + b.R() * 9, b.R() * 6, b.R() * 6 + 3.6, { w: 2.3, col: '#7a4a2a', prof: 'flat', amp: .6 }, 5 + b.R() * 5); }
  for (let i = 0; i < 28; i++) { const q = sm[Math.floor(b.R() * (sm.length - 1))]; if (q[0] > 420 && q[0] < 660) continue; const l = 10 + b.R() * 12; b.line(q[0], q[1] - 2, q[0] + (b.R() - .5) * 10, q[1] - l, { w: 2.6, prof: 'tip', col: LEAF, amp: .3 }); }
  for (const [x, y, r] of [[150, 852, 22], [186, 842, 28], [224, 850, 22], [890, 852, 24], [930, 858, 20]]) { b.disc(x, y, r, { col: LEAF, a: 0.85, L: 5 }, r * .8); b.arc(x, y, r, 3.4, 6.1, { w: 2.4, prof: 'flat' }, r * .8); }
});
// the cloud
const CL = [[-190, 30], [-200, -14], [-150, -52], [-90, -50], [-50, -92], [30, -100], [80, -62], [140, -70], [196, -30], [190, 30]];
sky.wash({ e: [540, 740, 240, 70] }, '#6f7f8c', 0.4, { t0: B2 - 0.9, dur: 1, blur: 24 });
sky.ink(B2 - 0.8, B2 + 0.1, b => { b.push(540, 760, 1.05); b.fill(CL, { col: '#d9dde0', smooth: true, a: 0.9, L: 60 }); b.loop(CL, { w: 6, col: '#3a444e' }); b.curve([[-110, 0], [-60, -22], [-10, -4]], { w: 3, col: 'gray' }); b.curve([[40, -20], [90, -34], [130, -10]], { w: 3, col: 'gray' }); b.pop(); }, { ghost: 0, pivot: [540, 760], bob: 5, hz: 0.25, pen: false });
// seepage paths through the rock
const SP = [[[90, 960], [200, 1040], [300, 1070], [404, 1066]], [[140, 1100], [260, 1150], [380, 1130], [462, 1098]], [[980, 970], [880, 1040], [780, 1068], [676, 1064]], [[960, 1110], [840, 1160], [700, 1130], [620, 1096]]];
const at = (P, u) => { const f = u * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), q = f - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * q, P[i][1] + (P[i + 1][1] - P[i][1]) * q]; };
mid.ink(B2 + 0.3, B2 + 1.3, b => { for (const P of SP) b.curve(P, { w: 4, col: SLATE, prof: 'flat', dash: [5, 12] }); }, { ghost: 0, pen: false });
mid.live((g, t) => {
  const lv = 0.16 + 0.84 * NBX.eio(cl((t - B2 - 0.5) / Math.max(1.5, (B3 - B2) * 0.85))), yw = 1108 - 150 * lv;
  g.save(); g.beginPath(); g.moveTo(BOWL[0][0], 600); BOWL.forEach(q => g.lineTo(q[0], q[1])); g.lineTo(BOWL[BOWL.length - 1][0], 600); g.closePath(); g.clip();
  g.fillStyle = SLATE; g.globalAlpha = 0.9; g.beginPath(); g.moveTo(280, 1130); for (let x = 280; x <= 800; x += 20) g.lineTo(x, yw + 2.5 * Math.sin(x / 34 + t * 3)); g.lineTo(800, 1130); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 3; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x = 540 + Math.sin(i * 2.1 + t * 0.5) * 110, y = yw + 16 + i * 9; g.globalAlpha = 0.3 + 0.3 * Math.sin(t * 2 + i); g.beginPath(); g.moveTo(x - 18, y); g.lineTo(x + 18, y); g.stroke(); } g.restore();
  // rain
  const ra = cl((t - B2) / 0.4); if (ra > 0) { g.save(); g.strokeStyle = SLATE; g.lineWidth = 3.4; g.lineCap = 'round'; for (let i = 0; i < 30; i++) { const x = 370 + ((i * 97) % 350), sp = 0.9 + (i % 5) * 0.12, u = (t * sp * 1.3 + i * 0.37) % 1, y = 800 + u * (yw - 810); g.globalAlpha = ra * (0.35 + 0.4 * ((i * 7) % 5) / 5) * Math.min(1, u * 6); g.beginPath(); g.moveTo(x - u * 14, y); g.lineTo(x - u * 14 - 5, y + 30); g.stroke(); }
    for (let i = 0; i < 5; i++) { const u = (t * 1.4 + i / 5) % 1, x = 420 + ((i * 131) % 240); g.globalAlpha = ra * (1 - u) * 0.8; g.strokeStyle = '#eef4f6'; g.lineWidth = 2.6; g.beginPath(); g.ellipse(x, yw + 3, 6 + 20 * u, 2 + 5 * u, 0, 0, 6.2832); g.stroke(); } g.restore(); }
  // drops creeping along the seepage paths
  const sa = cl((t - B2 - 0.5) / 0.4); if (sa > 0) { g.fillStyle = SLATE; for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { const u = (t * 0.32 + i / 4 + k * 0.13) % 1, q = at(SP[k], u); g.globalAlpha = sa * Math.min(1, u * 5, (1 - u) * 5); g.beginPath(); g.moveTo(q[0], q[1] - 12); g.quadraticCurveTo(q[0] + 9, q[1] + 2, q[0], q[1] + 8); g.quadraticCurveTo(q[0] - 9, q[1] + 2, q[0], q[1] - 12); g.fill(); } g.globalAlpha = 1; }
  // the bowl, traced in red
  const bp = NBX.eio(cl((t - B1) / Math.max(0.7, (B2 - B1) * 0.5))); if (bp > 0) { const n = Math.max(1, Math.round(bp * (BOWL.length - 1))); g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 11; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = 0.9; g.beginPath(); for (let i = 0; i <= n; i++) i ? g.lineTo(BOWL[i][0], BOWL[i][1] + 9) : g.moveTo(BOWL[i][0], BOWL[i][1] + 9); g.stroke(); g.restore(); }
  NBX.tag(g, 'പാത്രം പോലെ', 440, 1215, cl((t - B1 - 0.4) / 0.3), { size: 52 });
  NBX.tag(g, 'മഴ', 830, 730, cl((t - B2 - 0.2) / 0.3), { size: 56 });
  NBX.tag(g, 'ഊറുന്ന വെള്ളം', 320, 1335, cl((t - B2 - 1.0) / 0.3) * (1 - cl((t - B3 + 0.1) / 0.3) * 0), { size: 46, to: [250, 1146], lineCol: SLATE });
});
// seen from above: the gift
mid.ink(B3, B3 + 0.9, b => { b.disc(800, 1270, 112, { col: '#f3ecd9', L: 40 }); b.disc(800, 1270, 96, { col: '#9bb37c', a: 0.6, L: 30 }); b.circle(800, 1270, 112, { w: 6 }); const Hh = hp(800, 1262, 62, 0.9); b.fill(Hh, { col: SLATE, L: 30 }); b.loop(Hh, { w: 5 });
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832 + 0.3; b.line(800 + Math.cos(a) * 84, 1270 + Math.sin(a) * 84, 800 + Math.cos(a) * 84 + 3, 1270 + Math.sin(a) * 84 - 12, { w: 2.4, prof: 'tip', col: LEAF }); } }, { ghost: 0 });
mid.live((g, t) => { NBX.arrow(g, [[640, 1010], [770, 1040], [800, 1140]], cl((t - B3 + 0.1) / 0.5), { w: 7, head: 26 }); NBX.tag(g, 'പ്രകൃതിയുടെ സമ്മാനം', 660, 1410, cl((t - B3 - 0.7) / 0.3), { size: 44 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };
