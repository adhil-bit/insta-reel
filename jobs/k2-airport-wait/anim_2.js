// PLAN VIEW · The carousel is picked up and set down at the far end of the hall; a long dotted walk appears. Footprints walk it while the suitcase rides its own conveyor, and they arrive together. The bar below is rebuilt: same eight cells, mostly walking.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const T1 = D * 0.2, T2 = D * 0.504, T3 = D * 0.822, BX0 = 150, BW = 775;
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
function bar(g, x, y, w, h, f, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; const cw = w / 8; for (let i = 0; i < 8; i++) { const [k, col] = f(i); g.fillStyle = CREAM; g.fillRect(x + i * cw, y, cw, h); if (k > 0) { g.fillStyle = col; g.fillRect(x + i * cw, y, cw * Math.min(1, k), h); } } g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = "round"; g.strokeRect(x, y, w, h); g.lineWidth = 3.5; for (let i = 1; i < 8; i++) ln(g, x + i * cw, y, x + i * cw, y + h); g.restore(); }
const S = NBX.scene({ seed: 923, wipeIn: true, wipeOut: true });
S.cam([[0, 500, 1080, 1.06], [T1 + 0.9, 538, 1010, 0.97], [T3, 538, 1010, 0.97], [D, 538, 1015, 0.985]]); S.shake(T3 + 0.05, 9, 0.3);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [560, 940, 460, 330] }, SAGE, 0.16, { t0: -1, dur: 0.5, blur: 44 }); far.wash({ e: [735, 790, 230, 160] }, OCH, 0.26, { t0: T1 + 0.5, dur: 0.8, blur: 36 });
// the hall in plan: walls, the arrival door with its swing, pillars, a bench
mid.ink(-0.8, 0.4, b => { b.poly([[150, 1040], [150, 660], [925, 660]], { w: 9 }); b.poly([[150, 1140], [150, 1200], [925, 1200], [925, 660]], { w: 9 });
  b.line(150, 1140, 236, 1100, { w: 5 }); b.arc(150, 1140, 100, -PI / 2, -0.45, { w: 2.6, col: 'gray', prof: 'flat', dash: [10, 10] });
  for (const [x, y] of [[470, 1010], [300, 880], [600, 840]]) { b.box(x - 20, y - 20, 40, 40, { col: '#8b9299', L: 6 }); b.rect(x - 20, y - 20, 40, 40, { w: 4 }); }
  b.rect(660, 1100, 150, 40, { w: 4 }); b.line(710, 1100, 710, 1140, { w: 2.6, prof: 'flat' }); b.line(760, 1100, 760, 1140, { w: 2.6, prof: 'flat' });
  b.hatch(190, 700, 680, 460, 16, { dx: 26, dy: 0, col: 'pale' }); });
const PATH = [[215, 1108], [360, 1120], [520, 1090], [580, 980], [480, 930], [380, 870], [400, 760], [530, 730], [625, 772]], CONV = [[872, 1150], [872, 1000], [872, 860], [822, 800]];
const along = (P, u) => { const f = cl(u) * (P.length - 1), k = Math.min(P.length - 2, Math.floor(f)), v = f - k; return [mix(P[k][0], P[k + 1][0], v), mix(P[k][1], P[k + 1][1], v)]; };
const walk = t => cl((t - T2 - 0.3) / ((T3 - T2 - 0.3) * 0.8)), ride = t => cl((t - T2 - 0.3) / (T3 - T2 - 0.3));
mid.live((g, t) => { const m = eio(cl((t - T1) / 0.9)), lift = Math.sin(PI * m), cx = mix(400, 735, m), cy = mix(1050, 790, m) - 40 * lift;
  g.save(); g.globalAlpha = 0.55 * m; g.strokeStyle = 'rgba(40,36,32,0.55)'; g.lineWidth = 4; g.setLineDash([14, 12]); g.beginPath(); g.ellipse(400, 1050, 112, 42, 0, 0, TAU); g.stroke(); g.restore();
  // dotted route
  g.save(); g.strokeStyle = 'rgba(27,27,27,0.42)'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([2, 16]); g.beginPath(); const np = 80, ne = Math.floor(np * (t < T1 ? 0.1 : 0.1 + 0.9 * m)); for (let i = 0; i <= ne; i++) { const q = along(PATH, i / np); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.restore();
  // the bag's own conveyor
  const ca = cl((t - T1 - 0.7) / 0.4); if (ca > 0) { g.save(); g.globalAlpha = ca; g.strokeStyle = INK; g.lineWidth = 4; for (const d of [-15, 15]) { g.beginPath(); g.moveTo(872 + d, 1170); g.lineTo(872 + d, 850 - d * 0.5); g.lineTo(826 + d * 0.3, 800 - d); g.stroke(); } g.lineWidth = 2.5; for (let i = 0; i < 12; i++) { const y = 1160 - ((i * 28 + t * 40) % 310); ln(g, 859, y, 885, y); } g.restore(); }
  carousel(g, cx, cy, 0.31 + 0.03 * lift, t, t < T3 ? [] : [[0.42 - (t - T3) * 0.09 + 0.0, TER, 0]], { speed: 0.09 });
  NBX.arrow(g, [[470, 1010], [640, 1000], [720, 870]], cl((t - T1 + 0.5) / 0.5) * (1 - cl((t - T1 - 1.0) / 0.3) * 1) > 0 ? cl((t - T1 + 0.5) / 0.5) : 0, { w: 8 });
  NBX.footprints(g, PATH, walk(t), { col: INK });
  const rb = ride(t); if (t > T2 + 0.3 && rb < 1) { const q = along(CONV, rb); bag(g, q[0], q[1] + 26, 0.26, TER, 0); }
  NBX.burst(g, 735, 790, 150, cl((t - T3) / 0.4), { n: 14 }); NBX.pulse(g, 735, 790, 120, t, { a: 0.5 * cl((t - T3) / 0.3), n: 2 });
  // the bar: first the old split (1 + 7), then emptied and rebuilt as the walk goes
  const dr = cl((t - T2) / 0.3), w8 = walk(t) * 6, s8 = cl((t - T2 - 0.3 - (T3 - T2 - 0.3) * 0.8) / ((T3 - T2 - 0.3) * 0.2)) * 2;
  bar(g, BX0, 1238, BW, 60, i => t < T2 ? [i === 0 ? 1 : 1, i === 0 ? SAGE : TER] : dr < 1 ? [(1 - dr) * 8 - (7 - i) > 0 ? 1 : 0, i === 0 ? SAGE : TER] : i < 6 ? [w8 - i, SAGE] : [s8 - (i - 6), TER], cl((t - 0.1) / 0.3));
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ദൂരേക്ക്', 660, 940, cl((t - T1 - 0.5) / 0.3) * (1 - cl((t - T2 - 0.2) / 0.3)), { size: 52, rot: -0.03 });
  NBX.stamp(g, 'അതേ എട്ട് മിനിറ്റ്!', 540, 1356, t, T3 + 0.25, { size: 52, rot: -0.04 });
  NBX.ticks(g, 2, 6, t);
}); };
