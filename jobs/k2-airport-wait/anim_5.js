// CLOSE · One suitcase alone on the long belt, its tag swinging with a red question mark, under a slow wall clock. "Which one?" and chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const T1 = D * 0.731, BY = 1230;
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
const S = NBX.scene({ seed: 926, wipeIn: true });
S.cam([[0, 560, 1090, 1.12], [T1, 540, 1040, 1.0], [D, 540, 1035, 0.985]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [560, 1120, 420, 260] }, SLATE, 0.2, { t0: -1, dur: 0.5, blur: 44 }); far.wash({ e: [560, 1100, 180, 200] }, OCH, 0.3, { t0: -1, dur: 0.5, blur: 36 });
mid.ink(-0.8, 0.3, b => { b.box(-200, BY, 1500, 44, { col: '#4e5964', L: 60 }); b.line(-200, BY, 1300, BY + 2, { w: 6 }); b.line(-200, BY + 44, 1300, BY + 46, { w: 6 }); b.box(-200, BY + 46, 1500, 26, { col: '#8b9299', L: 30 }); b.line(-200, BY + 72, 1300, BY + 74, { w: 4.5 });
  for (const x of [120, 520, 920]) { b.line(x, BY + 74, x - 14, 1404, { w: 7 }); b.line(x, BY + 74, x + 14, 1404, { w: 7 }); } b.line(-200, 1406, 1300, 1408, { w: 3, col: 'gray', prof: 'flat' }); }, { pen: false });
mid.live((g, t) => { g.fillStyle = '#cfc8b8'; g.strokeStyle = INK; g.lineWidth = 2.5; for (let i = -2; i < 22; i++) { const x = i * 64 + ((t * 30) % 64); g.beginPath(); g.arc(x, BY + 22, 9, 0, TAU); g.fill(); g.stroke(); }
  const x = 400 + t * 18; bag(g, x, BY + 2, 1.2, TER, 0, 0.012 * Math.sin(t * 6), { tag: 0.22 * Math.sin(t * 2.4), q: true });
  clock(g, 800, 800, 100, 0.72 + t * 0.002, { sec: t * 0.06, rim: OCH }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ഏത്?', 290, 800, cl((t - D * 0.4) / 0.25), { size: 96, rot: -0.04, col: RED });
  NBX.bubbles(g, [{ x: 150, y: 900, w: 230, h: 84, t0: T1, side: 'l', typing: true }, { x: 700, y: 990, w: 200, h: 80, t0: T1 + 0.35, side: 'r', typing: true }], t);
  NBX.ticks(g, 5, 6, t);
}); };
