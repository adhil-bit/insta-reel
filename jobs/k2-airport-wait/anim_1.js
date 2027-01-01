// SIDE VIEW · Arrival door on the left, the empty belt on the right. A pair of shoes walks the short way (1 cell of the bar turns green), then stands and taps while seven cells fill one by one; a red scrawl of temper rises.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const T1 = D * 0.186, T2 = D * 0.552, T3 = D * 0.828, GY = 1130, BX0 = 150, BW = 780;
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
const S = NBX.scene({ seed: 922, wipeIn: true, wipeOut: true });
S.cam([[0, 505, 1030, 1.04], [T2, 505, 1030, 0.98], [D, 505, 1030, 0.99]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [740, 980, 300, 260] }, SLATE, 0.2, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [240, 1000, 200, 240] }, OCH, 0.24, { t0: -1, dur: 0.5, blur: 36 });
mid.ink(-0.8, 0.2, b => { NBX.ground(b, -200, 1280, GY + 2, { tufts: 0, stones: 0 }); for (let i = 0; i < 7; i++) b.line(90 + i * 150, GY + 18, 150 + i * 150, GY + 18, { w: 2.4, col: 'pale', prof: 'flat' }); }, { pen: false });
// arrival door
mid.ink(-0.7, 0.35, b => { b.push(40, 0); b.box(140, GY - 330, 130, 330, { col: '#3b4147', L: 40 }); b.fill([[140, GY - 330], [200, GY - 330], [160, GY], [140, GY]], { col: '#59626b', L: 10 }); b.poly([[122, GY], [122, GY - 350], [288, GY - 350], [288, GY]], { w: 8 }); b.rect(140, GY - 330, 130, 330, { w: 4 });
  b.box(150, GY - 420, 110, 50, { col: SAGE, L: 14 }); b.rect(150, GY - 420, 110, 50, { w: 4.5 }); b.poly([[172, GY - 395], [232, GY - 395]], { w: 5, col: 'paper' }); b.poly([[218, GY - 408], [236, GY - 395], [218, GY - 382]], { w: 5, col: 'paper' }); b.pop(); });
// the belt, empty
mid.ink(-0.4, 0.7, b => { b.box(590, GY - 96, 350, 34, { col: '#4e5964', L: 30 }); b.rect(590, GY - 96, 350, 34, { w: 6 }); for (let i = 0; i < 6; i++) { b.disc(618 + i * 59, GY - 79, 9, { col: '#cfc8b8', L: 4 }); }
  for (const x of [620, 780, 910]) { b.line(x, GY - 62, x - 10, GY, { w: 6 }); b.line(x, GY - 62, x + 10, GY, { w: 6 }); }
  b.box(820, GY - 290, 120, 194, { col: '#8b9299', L: 30 }); b.rect(820, GY - 290, 120, 194, { w: 6 }); b.box(834, GY - 200, 92, 104, { col: '#2b2f33', L: 14 }); for (let i = 0; i < 6; i++) b.line(838 + i * 17, GY - 200, 838 + i * 17, GY - 98, { w: 3, col: '#8b9299', prof: 'flat' }); b.line(660, GY - 106, 800, GY - 106, { w: 2.4, col: 'gray', prof: 'flat', dash: [14, 12] }); });
const fr = x => x - Math.floor(x);
const foot = (t, j) => { const p = eio(cl((t - T1 - 0.1) / (T2 - T1 - 0.45))), cyc = p * 2 - j * 0.5, k = Math.floor(Math.max(0, cyc)), f = cyc < 0 ? 1 : cyc - k, mv = f < 0.5 && cyc >= 0 && p < 1; return [300 + ((mv ? k + eio(f * 2) : cyc < 0 ? 0 : k + 1) + j * 1.45) * 64, mv ? Math.sin(f * 2 * PI) * 30 : 0]; };
const nfill = t => cl((t - T2 - 0.1) / (T3 + 0.5 - T2)) * 7;
mid.live((g, t) => {
  const st = t > T2 + 0.2; for (const j of [0, 1]) { const [x, l] = foot(t, j), tap = st && j === 1 ? Math.max(0, Math.sin(t * 10)) : 0; g.save(); g.translate(x - 56, GY - 2 - l); g.rotate(-l * 0.008 - tap * 0.2); shoe(g, 56, 0, 0.78, j ? TER : '#a85d3c'); g.restore(); if (tap > 0.8 && j) { g.strokeStyle = 'rgba(27,27,27,0.5)'; g.lineWidth = 3; ln(g, x + 64, GY - 10, x + 84, GY - 16); ln(g, x + 64, GY - 26, x + 86, GY - 40); } }
  clock(g, 740, 800, 84, 0.1, { sec: t < T2 ? 0 : fr(nfill(t)), rim: SLATE });
  // temper: a red scrawl growing over the shoes
  const a = cl((t - T3) / 0.9); if (a > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const n = Math.floor(70 * a); for (let i = 0; i <= n; i++) { const r = 26 + 64 * fr(i * 0.371), x = 420 + Math.cos(i * 2.31) * r * 1.5 + 3 * Math.sin(t * 17 + i), y = 955 + Math.sin(i * 1.73) * r * 0.75 + 3 * Math.cos(t * 13 + i); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
    for (let i = 0; i < 3; i++) slip(g, 310 + i * 110, 720 - 30 * Math.sin(PI * cl((t - T3 - 0.3 - i * 0.15) / 0.4)), 0.5, (i - 1) * 0.2, cl((t - T3 - 0.3 - i * 0.15) / 0.2)); }
  // the time bar: 1 green cell walked, 7 cells stood
  const wp = eio(cl((t - T1 - 0.1) / (T2 - T1 - 0.45))), nf = nfill(t); bar(g, BX0, 1262, BW, 64, i => i === 0 ? [wp, SAGE] : [nf - (i - 1), TER], cl((t - 0.1) / 0.3));
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഹൂസ്റ്റൺ', 500, 720, cl((t - 0.15) / 0.3) * (1 - cl((t - T2) / 0.3)), { size: 54, rot: -0.03 });
  g.save(); g.font = '800 96px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = '#5d7a52'; g.globalAlpha = cl((t - T1 - 0.2) / 0.3); g.fillText('1', 200, 1246); g.restore();
  NBX.roll(g, String(Math.max(1, Math.min(7, Math.ceil(nfill(t))))), 520, 1246, cl((t - T2) / 0.3), { size: 96, col: 'accent' });
  NBX.tag(g, 'വെറുതെ നിൽപ്പ്', 760, 1205, cl((t - T2 - 0.5) / 0.3), { size: 46, rot: 0.02 });
  NBX.stamp(g, 'ദേഷ്യം', 420, 835, t, T3 + 0.5, { size: 60, rot: -0.07 });
  NBX.ticks(g, 1, 6, t);
}); };
