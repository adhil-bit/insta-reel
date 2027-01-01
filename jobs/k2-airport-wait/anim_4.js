// TWO TRICKS · A lift with a tall mirror beside its doors; a banana leaf on which the pappadam lands first. Then the waiting clock between them shrinks.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const T1 = D * 0.612, TP = D * 0.4, FY = 1150, LEAF = '#7f9f68';
const INK = '#1b1b1b', OCH = '#d9b25a', TER = '#c0704a', SAGE = '#8fa07a', SLATE = '#6f8fa6', CREAM = '#f6efdc', KRAFT = '#c9a878', RED = '#b5281f', TAU = Math.PI * 2;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); }, ln = (g, a, b, c2, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d); g.stroke(); };
// bag(g, x, y, s, col, kind, rot, o): (x, y) = base centre. kind 0 upright shell with a pull handle, 1 wide trunk with straps, 2 carton tied with rope
function bag(g, x, y, s, col, kind = 0, rot = 0, o = {}) { if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  g.fillStyle = 'rgba(30,26,22,0.16)'; g.beginPath(); g.ellipse(6, 2, kind === 0 ? 92 : 130, 12, 0, 0, TAU); g.fill();
  if (kind === 0) { g.lineWidth = 6; g.beginPath(); g.moveTo(-34, -204); g.lineTo(-34, -266); g.lineTo(34, -266); g.lineTo(34, -204); g.stroke(); g.lineWidth = 11; ln(g, -30, -266, 30, -266);
    g.fillStyle = '#2a2a2a'; for (const wx of [-50, 50]) { g.beginPath(); g.arc(wx, -10, 13, 0, TAU); g.fill(); }
    g.fillStyle = col; rr(g, -80, -212, 160, 198, 24); g.fill(); g.fillStyle = 'rgba(0,0,0,0.15)'; rr(g, 34, -212, 46, 198, 22); g.fill(); g.fillStyle = 'rgba(255,255,255,0.32)'; rr(g, -68, -198, 13, 150, 6); g.fill();
    g.lineWidth = 6; rr(g, -80, -212, 160, 198, 24); g.stroke(); g.lineWidth = 3; g.strokeStyle = 'rgba(27,27,27,0.5)'; for (const rx of [-40, -13, 14, 41]) ln(g, rx, -192, rx, -34); g.strokeStyle = INK; g.lineWidth = 4; ln(g, -80, -112, 80, -112);
    g.fillStyle = '#e9dfc8'; rr(g, -16, -124, 32, 22, 4); g.fill(); g.lineWidth = 3; g.stroke(); }
  else if (kind === 1) { g.lineWidth = 8; g.beginPath(); g.arc(0, -152, 34, Math.PI, 0); g.stroke();
    g.fillStyle = col; rr(g, -124, -152, 248, 146, 20); g.fill(); g.fillStyle = 'rgba(0,0,0,0.14)'; rr(g, -124, -56, 248, 50, 18); g.fill(); g.fillStyle = 'rgba(255,255,255,0.28)'; rr(g, -110, -140, 200, 12, 6); g.fill();
    for (const sx of [-66, 66]) { g.fillStyle = '#5a4030'; g.fillRect(sx - 11, -152, 22, 146); g.fillStyle = OCH; g.fillRect(sx - 15, -96, 30, 22); g.lineWidth = 3; g.strokeRect(sx - 15, -96, 30, 22); }
    g.lineWidth = 6; rr(g, -124, -152, 248, 146, 20); g.stroke(); g.lineWidth = 3; for (const [cx2, cy2] of [[-112, -140], [112, -140], [-112, -18], [112, -18]]) { g.beginPath(); g.arc(cx2, cy2, 5, 0, TAU); g.stroke(); } }
  else { g.fillStyle = KRAFT; g.fillRect(-104, -156, 208, 152); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(40, -156, 64, 152); g.fillStyle = '#b39468'; g.beginPath(); g.moveTo(-104, -156); g.lineTo(-84, -180); g.lineTo(124, -180); g.lineTo(104, -156); g.fill(); g.lineWidth = 6; g.stroke(); g.strokeRect(-104, -156, 208, 152);
    g.fillStyle = CREAM; g.fillRect(-84, -62, 84, 44); g.lineWidth = 2.5; g.strokeRect(-84, -62, 84, 44); g.strokeStyle = 'rgba(27,27,27,0.5)'; ln(g, -74, -48, -14, -48); ln(g, -74, -34, -34, -34);
    g.strokeStyle = '#6b4a2a'; g.lineWidth = 5; ln(g, -104, -92, 104, -92); ln(g, 14, -156, 14, -4); ln(g, 14, -156, 34, -180); g.beginPath(); g.ellipse(6, -100, 12, 7, -0.5, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(24, -100, 12, 7, 0.5, 0, TAU); g.stroke(); }
  if (o.tag != null) { const hx = kind === 0 ? 34 : kind === 1 ? 34 : 14, hy = kind === 0 ? -250 : kind === 1 ? -160 : -176; g.save(); g.translate(hx, hy); g.rotate(o.tag); g.strokeStyle = INK; g.lineWidth = 3; ln(g, 0, 0, 0, 40); g.fillStyle = CREAM; g.beginPath(); g.moveTo(-22, 52); g.lineTo(0, 36); g.lineTo(22, 52); g.lineTo(22, 112); g.lineTo(-22, 112); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke();
    if (o.q) { g.fillStyle = RED; g.font = '800 50px Baloo, Inter'; g.textAlign = 'center'; g.fillText('?', 0, 104); } else { g.strokeStyle = 'rgba(27,27,27,0.5)'; g.lineWidth = 3; ln(g, -12, 72, 12, 72); ln(g, -12, 88, 6, 88); } g.restore(); }
  g.restore(); }
// baggage carousel seen from above at an angle. bags: [[phase, colour, kind]]
function carousel(g, cx, cy, s, t, bags, o = {}) { g.save(); g.translate(cx, cy); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; const RX = 360, RY = 132, IX = 236, IY = 66, sp = o.speed ?? 0.09;
  g.fillStyle = 'rgba(30,26,22,0.14)'; g.beginPath(); g.ellipse(10, 58, RX + 14, RY + 8, 0, 0, TAU); g.fill();
  g.fillStyle = '#8b9299'; g.beginPath(); g.ellipse(0, 40, RX, RY, 0, 0, TAU); g.fill(); g.lineWidth = 6; g.stroke();
  for (let i = 0; i < 9; i++) { const a = 0.25 + i * 0.33; g.lineWidth = 3; ln(g, Math.cos(a) * RX, Math.sin(a) * RY + 2, Math.cos(a) * RX, Math.sin(a) * RY + 40); }
  g.fillStyle = '#4e5964'; g.beginPath(); g.ellipse(0, 0, RX, RY, 0, 0, TAU); g.fill(); g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(240,236,226,0.32)'; g.lineWidth = 3; for (let i = 0; i < 30; i++) { const a = (i / 30 + t * sp) * TAU; ln(g, Math.cos(a) * (IX + 8), Math.sin(a) * (IY + 6), Math.cos(a) * (RX - 8), Math.sin(a) * (RY - 6)); }
  g.strokeStyle = INK; g.fillStyle = '#e9dfc8'; g.beginPath(); g.ellipse(0, 0, IX, IY, 0, 0, TAU); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#cfc4ac'; g.beginPath(); g.ellipse(0, 8, IX - 26, IY - 18, 0, 0, TAU); g.fill();
  g.lineWidth = 3; g.strokeStyle = 'rgba(27,27,27,0.4)'; for (let i = -3; i <= 3; i++) ln(g, i * 52 - 12, -16, i * 52 + 12, 26);
  g.strokeStyle = INK; g.fillStyle = '#6f7a84'; g.beginPath(); g.moveTo(-70, -42); g.lineTo(-54, -104); g.lineTo(54, -104); g.lineTo(70, -42); g.closePath(); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#2b2f33'; g.beginPath(); g.moveTo(-50, -44); g.lineTo(-40, -88); g.lineTo(40, -88); g.lineTo(50, -44); g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(240,236,226,0.5)'; for (let i = -2; i <= 2; i++) ln(g, i * 16, -86, i * 18, -46);
  const L = bags.map(([ph, col, kind]) => { const u = ((t * sp + ph) % 1 + 1) % 1, a = -Math.PI / 2 + u * TAU; return { u, col, kind, x: Math.cos(a) * (RX + IX) / 2, y: Math.sin(a) * (RY + IY) / 2 }; }).sort((p, q) => p.y - q.y);
  for (const b of L) bag(g, b.x, b.y + 18, 0.5 + 0.1 * (b.y / 100), b.col, b.kind, 0.03 * Math.sin(t * 5 + b.x), { a: Math.min(1, b.u * 14, (1 - b.u) * 14) });
  g.restore(); }
function slip(g, x, y, s, rot, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = 'rgba(30,26,22,0.16)'; g.fillRect(-50, -64, 112, 142); g.fillStyle = CREAM; g.fillRect(-56, -72, 112, 142); g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeRect(-56, -72, 112, 142);
  g.strokeStyle = 'rgba(27,27,27,0.45)'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 4; i++) ln(g, -38, -4 + i * 19, 38 - (i % 2) * 22, -4 + i * 19); g.fillStyle = RED; g.font = '800 58px Baloo, Inter'; g.textAlign = 'center'; g.fillText('!', 0, -18); g.restore(); }
// shoe, side view, toe to the right; (x, y) = under the sole's middle
function shoe(g, x, y, s, col, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; g.fillStyle = col; g.beginPath(); g.moveTo(-56, -10); g.lineTo(-58, -52); g.quadraticCurveTo(-40, -66, -22, -54); g.lineTo(-6, -50); g.quadraticCurveTo(30, -40, 56, -26); g.quadraticCurveTo(70, -18, 66, -8); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#efe6d2'; rr(g, -62, -12, 132, 14, 6); g.fill(); g.lineWidth = 5; g.stroke(); g.lineWidth = 3; for (let i = 0; i < 3; i++) ln(g, -2 + i * 14, -50 + i * 5, 6 + i * 14, -36 + i * 5); g.restore(); }
// wall clock; sx stretches the face sideways, k = hour-hand turns
function clock(g, x, y, r, k, o = {}) { const sx = o.sx ?? 1, rx = r * sx; g.save(); g.translate(x, y); g.lineCap = 'round'; g.fillStyle = 'rgba(30,26,22,0.15)'; g.beginPath(); g.ellipse(8, 10, rx, r, 0, 0, TAU); g.fill(); g.fillStyle = o.rim ?? OCH; g.beginPath(); g.ellipse(0, 0, rx, r, 0, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(4, r * 0.055); g.stroke();
  g.fillStyle = CREAM; g.beginPath(); g.ellipse(0, 0, rx - r * 0.13, r * 0.87, 0, 0, TAU); g.fill(); g.lineWidth = Math.max(3, r * 0.035); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, big = i % 3 === 0; g.lineWidth = Math.max(2, r * (big ? 0.05 : 0.025)); ln(g, Math.sin(a) * (rx - r * 0.22), -Math.cos(a) * r * 0.78, Math.sin(a) * (rx - r * (big ? 0.38 : 0.3)), -Math.cos(a) * r * (big ? 0.62 : 0.7)); }
  const hand = (a, len, w, col) => { g.strokeStyle = col; g.lineWidth = w; ln(g, 0, 0, Math.sin(a) * len * sx, -Math.cos(a) * len); }; hand(k * TAU, r * 0.42, Math.max(4, r * 0.07), INK); hand(k * 12 * TAU, r * 0.66, Math.max(3, r * 0.045), INK); if (o.sec != null) hand(o.sec * TAU, r * 0.7, Math.max(2, r * 0.02), RED);
  g.fillStyle = RED; g.beginPath(); g.arc(0, 0, Math.max(4, r * 0.06), 0, TAU); g.fill(); g.restore(); }
const S = NBX.scene({ seed: 925, wipeIn: true, wipeOut: true });
S.cam([[0, 430, 980, 1.1], [TP - 0.3, 470, 1000, 1.06], [TP + 0.7, 560, 1060, 1.02, 'out'], [T1, 556, 1040, 0.95], [D, 556, 1035, 0.94]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [330, 950, 270, 300] }, SLATE, 0.2, { t0: -1, dur: 0.5, blur: 44 }); far.wash({ e: [650, 1290, 320, 150] }, OCH, 0.26, { t0: TP - 0.6, dur: 0.8, blur: 40 });
// lift: frame, floor indicator, two steel doors, call button
mid.ink(-0.8, 0.3, b => { b.box(150, 800, 230, FY - 800, { col: '#aab4bb', L: 50 }); b.box(150, 800, 50, FY - 800, { col: '#c6ced3', a: 0.8, L: 20 }); b.box(268, 800, 46, FY - 800, { col: '#c6ced3', a: 0.8, L: 20 }); b.box(340, 800, 40, FY - 800, { col: '#7f8a93', a: 0.6, L: 20 });
  b.poly([[132, FY], [132, 716], [398, 716], [398, FY]], { w: 8 }); b.rect(150, 800, 230, FY - 800, { w: 5 }); b.line(265, 800, 265, FY, { w: 5 }); b.line(132, 790, 398, 790, { w: 5 });
  b.box(216, 730, 98, 50, { col: '#2b2f33', L: 10 }); b.rect(216, 730, 98, 50, { w: 4 });
  b.box(414, 930, 30, 64, { col: '#e6dcc6', L: 8 }); b.rect(414, 930, 30, 64, { w: 3.4 }); b.disc(429, 950, 6, { col: 'accent', L: 3 }); b.disc(429, 974, 6, { col: '#8b9299', L: 3 });
  NBX.ground(b, 60, 640, FY + 2, { tufts: 0, stones: 0 }); });
// mirror
mid.ink(-0.4, 0.6, b => { b.box(470, 790, 130, 330, { col: OCH, L: 40 }); b.box(484, 804, 102, 302, { col: '#d5e3e8', L: 30 }); b.rect(470, 790, 130, 330, { w: 6 }); b.rect(484, 804, 102, 302, { w: 3.4, prof: 'flat' }); b.line(535, 760, 535, 790, { w: 3.4, col: 'gray' }); b.disc(535, 758, 7, { L: 4 }); });
// banana leaf
mid.ink(TP - 1.3, TP - 0.5, b => { b.push(-50, 0); const P = [[430, 1300], [520, 1216], [700, 1186], [880, 1200], [952, 1262], [890, 1344], [700, 1384], [520, 1366]]; b.fill(P, { col: LEAF, smooth: true, L: 80 }); b.fill([[450, 1306], [700, 1300], [940, 1270], [890, 1344], [700, 1384], [520, 1366]], { col: '#5f8050', a: 0.45, smooth: true, L: 30 }); b.loop(P, { w: 6 });
  b.curve([[436, 1300], [600, 1296], [800, 1282], [946, 1264]], { w: 5 }); for (let i = 0; i < 9; i++) { const x = 500 + i * 48; b.curve([[x, 1297 - i * 2], [x + 20, 1250 - i], [x + 44, 1216 + (i > 6 ? (i - 6) * 12 : 0)]], { w: 2.4, col: '#3f5a36', prof: 'tip' }); b.curve([[x, 1299 - i * 2], [x + 22, 1340], [x + 40, 1366 - (i > 6 ? (i - 6) * 14 : 0)]], { w: 2.4, col: '#3f5a36', prof: 'tip' }); }
  b.disc(500, 1282, 13, { col: TER, L: 6 }, 8); b.disc(536, 1262, 9, { col: '#f6f1e4', L: 6 }, 6); b.pop(); }, { ghost: 0.14 });
const fr = x => x - Math.floor(x), PX = 650, PY = 1286;
mid.live((g, t) => {
  // floor indicator: the number crawls down
  const n = 9 - Math.min(5, Math.floor(t / (D / 5.5))); g.fillStyle = '#f2b54a'; g.font = '800 40px Baloo, Inter'; g.textAlign = 'center'; g.fillText(String(n), 252, 770); g.beginPath(); g.moveTo(282, 746); g.lineTo(302, 746); g.lineTo(292, 764 + 3 * Math.sin(t * 5)); g.fill();
  // mirror glints
  g.save(); g.beginPath(); g.rect(486, 806, 98, 298); g.clip(); const k = (t * 0.3) % 1; g.fillStyle = 'rgba(255,255,255,0.7)'; for (const [o, w] of [[0, 26], [44, 10]]) { g.beginPath(); g.moveTo(420 + k * 300 + o, 1110); g.lineTo(420 + k * 300 + o + w, 1110); g.lineTo(520 + k * 300 + o + w, 800); g.lineTo(520 + k * 300 + o, 800); g.fill(); } g.restore();
  NBX.pulse(g, 535, 955, 120, t, { a: 0.35 * cl((t - D * 0.1) / 0.3) * (1 - cl((t - TP) / 0.4)), n: 2 });
  // pappadam: drops, bounces, later cracks
  const p = cl((t - TP) / 0.5); if (p > 0) { const e = p < 0.7 ? Math.pow(p / 0.7, 2) : 1 - 0.1 * Math.sin((p - 0.7) / 0.3 * PI), y = PY - 340 * (1 - e), ck = cl((t - T1 - 0.5) / 0.3);
    g.save(); g.translate(PX, y); g.rotate(0.3 * (1 - p)); g.fillStyle = 'rgba(30,40,20,0.25)'; g.beginPath(); g.ellipse(6, 340 * (1 - e) + 10, 100 * (0.5 + 0.5 * e), 50 * (0.5 + 0.5 * e), 0, 0, TAU); g.fill();
    g.fillStyle = '#e6bd55'; g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 36; i++) { const a = i / 36 * TAU, rr2 = 1 + 0.045 * Math.sin(a * 7) + 0.03 * Math.sin(a * 13); i ? g.lineTo(Math.cos(a) * 104 * rr2, Math.sin(a) * 56 * rr2) : g.moveTo(104 * rr2, 0); } g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,240,190,0.75)'; g.strokeStyle = 'rgba(120,80,20,0.6)'; g.lineWidth = 2.5; for (let i = 0; i < 13; i++) { const a = i * 2.4, r = 14 + fr(i * 0.37) * 66; g.beginPath(); g.ellipse(Math.cos(a) * r, Math.sin(a) * r * 0.52, 7 + fr(i * 0.61) * 9, 4 + fr(i * 0.61) * 5, 0, 0, TAU); g.fill(); g.stroke(); }
    if (ck > 0) { g.strokeStyle = INK; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-20, -54); g.lineTo(-4, -20 * ck - 10); g.lineTo(-30 * ck, 10 * ck); g.moveTo(-4, -22); g.lineTo(40 * ck, 4 * ck); g.lineTo(60 * ck, 40 * ck); g.stroke(); }
    g.restore();
    const cf = cl((t - T1 - 0.5) / 0.7); if (cf > 0 && cf < 1) for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.36; g.fillStyle = '#e6bd55'; g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.arc(PX + Math.cos(a) * 150 * cf, PY - 30 + Math.sin(a) * 110 * cf + 160 * cf * cf, 7 * (1 - cf) + 2, 0, TAU); g.fill(); g.stroke(); } }
  NBX.steam(g, PX, PY - 56, 1.1, t, { a: 0.5 * cl((t - TP - 0.6) / 0.5) });
  // the waiting clock, which shrinks
  const r = mix(96, 50, eio(cl((t - T1 - 0.1) / 0.8))), ca = cl((t - 0.3) / 0.4); g.save(); g.globalAlpha = ca; clock(g, 740, 830, r, 0.3 + t * 0.01, { sec: t * (t > T1 ? 0.9 : 0.12), rim: TER }); g.restore();
  const a2 = cl((t - T1 - 0.1) / 0.5); NBX.arrow(g, [[612, 830], [640, 824], [740 - r - 22, 830]], a2, { w: 8, head: 24 }); NBX.arrow(g, [[868, 830], [840, 824], [740 + r + 22, 830]], a2, { w: 8, head: 24 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'കണ്ണാടി', 540, 690, cl((t - D * 0.1) / 0.3), { size: 50, rot: -0.03 });
  NBX.tag(g, 'പപ്പടം', 800, 1118, cl((t - TP - 0.4) / 0.3), { size: 52, rot: 0.03 });
  NBX.stamp(g, 'ചുരുങ്ങും', 770, 1000, t, T1 + 0.9, { size: 56, rot: -0.04 });
  NBX.ticks(g, 4, 6, t);
}); };
