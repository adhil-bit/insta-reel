// The top shelf at home: things bought at 99 and never opened, tags still on, a cobweb in the corner, dust in the light. Then the replies.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix;
const B1 = D * 0.746, SY = 1262;
const OCH = '#d9b25a', TER = '#c0704a', SAGE = '#8fa07a', SLATE = '#6f8fa6', CREAM = '#f6efdc', KRAFT = '#c9a878', TAGC = '#f3e2b3';
function ptag(g, x, y, s, rot, txt, o = {}) { if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.a ?? 1; g.translate(x, y); g.rotate(rot); g.scale(s * (o.sx ?? 1), s); const w = 520, h = 330, ink = NB.style.ink, lw = Math.min(20, 7 / s);
  const path = d => { g.beginPath(); g.moveTo(-w / 2 + 70 + d, -44 + d); g.lineTo(w / 2 - 70 + d, -44 + d); g.lineTo(w / 2 + d, 26 + d); g.lineTo(w / 2 + d, h + d); g.lineTo(-w / 2 + d, h + d); g.lineTo(-w / 2 + d, 26 + d); g.closePath(); };
  g.fillStyle = 'rgba(40,30,20,0.16)'; path(Math.min(26, 10 / s)); g.fill(); g.fillStyle = o.col ?? TAGC; path(0); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = 'rgba(43,36,32,0.28)'; g.lineWidth = lw * .4; g.strokeRect(-w / 2 + 24, 50, w - 48, h - 74);
  g.fillStyle = '#efe6d2'; g.beginPath(); g.arc(0, 0, 18, 0, 6.3); g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke();
  if (txt) { const size = o.size ?? 210, ch = String(txt).split(''), fs = c2 => c2 === '₹' ? size * .58 : size, ws = ch.map(c2 => { g.font = `800 ${fs(c2)}px Baloo, Inter`; return g.measureText(c2).width + (c2 === '₹' ? 14 : 0); }), tot = ws.reduce((a, b2) => a + b2, 0); let cx = -tot / 2; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    ch.forEach((c2, i) => { g.save(); g.translate(cx + ws[i] / 2, o.by ?? 276); const k = o.scl ? o.scl[i] ?? 1 : 1; g.scale(k, k); g.globalAlpha *= o.al ? o.al[i] ?? 1 : 1; g.font = `800 ${fs(c2)}px Baloo, Inter`; g.fillStyle = (o.cols && o.cols[i]) || ink; g.fillText(c2, 0, c2 === '₹' ? -size * .14 : 0); g.restore(); cx += ws[i]; }); }
  g.restore(); }
function hang(g, nx, ny, len, sw) { g.save(); g.translate(nx, ny); g.rotate(sw); g.strokeStyle = NB.style.ink; g.lineWidth = 3.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, len); g.stroke(); g.restore(); g.fillStyle = NB.style.ink; g.beginPath(); g.arc(nx, ny, 9, 0, 6.3); g.fill(); return [nx - len * Math.sin(sw), ny + len * Math.cos(sw)]; }
function item(g, k, x, y, s = 1, rot = 0, col = OCH, a = 1) { if (a <= 0) return; const ink = NB.style.ink; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.strokeStyle = ink; g.lineWidth = 4.5; g.lineJoin = 'round'; g.fillStyle = col;
  if (k === 0) { g.beginPath(); g.rect(-36, -92, 72, 92); g.fill(); g.stroke(); g.fillStyle = CREAM; g.fillRect(-24, -66, 48, 26); g.lineWidth = 2.5; g.strokeRect(-24, -66, 48, 26); g.beginPath(); g.moveTo(-36, -80); g.lineTo(36, -80); g.stroke(); }
  else if (k === 1) { g.beginPath(); g.roundRect(-24, -78, 48, 78, 10); g.fill(); g.stroke(); g.beginPath(); g.rect(-10, -104, 20, 28); g.fill(); g.stroke(); g.fillStyle = ink; g.fillRect(-13, -114, 26, 12); g.fillStyle = CREAM; g.fillRect(-22, -52, 44, 24); }
  else if (k === 2) { g.beginPath(); g.roundRect(-33, -66, 66, 66, 14); g.fill(); g.stroke(); g.fillStyle = ink; g.fillRect(-28, -80, 56, 15); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, -52); g.lineTo(-20, -18); g.stroke(); }
  else { g.beginPath(); g.rect(-26, -74, 52, 74); g.fill(); g.stroke(); g.fillStyle = CREAM; g.fillRect(-26, -54, 52, 30); g.lineWidth = 2.5; g.beginPath(); g.moveTo(-26, -54); g.lineTo(26, -54); g.moveTo(-26, -24); g.lineTo(26, -24); g.stroke(); g.beginPath(); g.ellipse(0, -74, 26, 6, 0, 0, 6.3); g.fillStyle = '#cfc8b8'; g.fill(); g.lineWidth = 3.5; g.stroke(); }
  g.restore(); }
function openHand(g, x, y, s, rot, a = 1) { if (a <= 0) return; const ink = NB.style.ink; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.fillStyle = ink; g.strokeStyle = ink; g.beginPath(); g.ellipse(0, 0, 44, 36, 0, 0, 6.3); g.fill(); g.lineWidth = 16; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-26, -22 + i * 15); g.lineTo(-98 + Math.abs(i - 1.4) * 10, -32 + i * 21); g.stroke(); } g.lineWidth = 17; g.beginPath(); g.moveTo(-2, -26); g.lineTo(-34, -68); g.stroke(); g.restore(); }
const S = NBX.scene({ seed: 516 });
S.cam([[0, 580, 1090, 1.1], [D, 540, 1040, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.3);
far.wash({ p: [[620, 640], [1000, 640], [760, 1260], [300, 1260]] }, OCH, 0.26, { t0: -1, dur: 0.5, blur: 40 }); far.wash({ e: [300, 1120, 260, 170] }, SLATE, 0.16, { t0: -1, dur: 0.5 });
mid.ink(-0.3, 1.0, b => { b.box(150, SY, 780, 38, { col: '#b98d5a', L: 40 }); b.rect(150, SY, 780, 38, { w: 6 }); b.poly([[220, SY + 38], [220, SY + 120], [300, SY + 38]], { w: 6 }); b.poly([[860, SY + 38], [860, SY + 120], [780, SY + 38]], { w: 6 });
  // a boxed kettle-jug, a wrapped box, a tall flask
  b.push(320, SY, 1); b.fill([[-78, 0], [-88, -150], [-60, -196], [56, -196], [84, -150], [76, 0]], { col: SLATE, smooth: false, L: 40 }); b.poly([[-78, 0], [-88, -150], [-60, -196], [56, -196], [84, -150], [76, 0], [-78, 0]], { w: 6 }); b.box(-52, -222, 100, 26, { L: 10 }); b.curve([[84, -150], [150, -140], [146, -60], [80, -40]], { w: 12 }); b.curve([[-88, -150], [-126, -168], [-134, -196]], { w: 9 }); b.line(-50, -120, -54, -30, { w: 4, col: 'rgba(255,255,255,0.5)', prof: 'flat' }); b.pop();
  b.push(560, SY, 1); b.box(-96, -150, 192, 150, { col: TER, L: 40 }); b.rect(-96, -150, 192, 150, { w: 6 }); b.box(-14, -150, 28, 150, { col: CREAM, L: 20 }); b.box(-96, -88, 192, 26, { col: CREAM, L: 20 }); b.curve([[0, -150], [-50, -200], [-70, -160], [0, -150]], { w: 5 }); b.curve([[0, -150], [50, -204], [74, -162], [0, -150]], { w: 5 }); b.pop();
  b.push(790, SY, 1); b.fill([[-44, 0], [-44, -190], [-24, -226], [24, -226], [44, -190], [44, 0]], { col: SAGE, L: 40 }); b.poly([[-44, 0], [-44, -190], [-24, -226], [24, -226], [44, -190], [44, 0], [-44, 0]], { w: 6 }); b.box(-28, -262, 56, 36, { L: 10 }); b.box(-44, -130, 88, 60, { col: CREAM, L: 14 }); b.line(-44, -130, 44, -130, { w: 3, prof: 'flat' }); b.line(-44, -70, 44, -70, { w: 3, prof: 'flat' }); b.pop();
  // dust lying on top
  for (const [x0, x1, y] of [[264, 372, SY - 200], [470, 650, SY - 154], [770, 812, SY - 266]]) b.scribble(x0, y, x1 - x0, { col: 'gray', h: 3, w: 2.5 }); b.hatch(170, SY - 12, 720, 6, 12, { dx: 14, dy: 1, col: 'gray' }); }, { ghost: 0.3 });
// cobweb in the corner
mid.ink(0.5, 1.5, b => { const O = [110, 700]; for (const a of [0.08, 0.42, 0.78, 1.14, 1.5]) b.line(O[0], O[1], O[0] + Math.cos(a) * 300, O[1] + Math.sin(a) * 300, { w: 2.4, prof: 'flat', col: 'gray', amp: .5 });
  for (const r of [90, 160, 230, 290]) for (let i = 0; i < 4; i++) { const a0 = [0.08, 0.42, 0.78, 1.14, 1.5][i], a1 = [0.08, 0.42, 0.78, 1.14, 1.5][i + 1], am = (a0 + a1) / 2; b.curve([[O[0] + Math.cos(a0) * r, O[1] + Math.sin(a0) * r], [O[0] + Math.cos(am) * r * .86, O[1] + Math.sin(am) * r * .86], [O[0] + Math.cos(a1) * r, O[1] + Math.sin(a1) * r]], { w: 2, prof: 'flat', col: 'gray', amp: .4 }); } }, { pivot: [110, 700], sway: 0.004, hz: 0.3 });
mid.live((g, t) => { g.strokeStyle = NB.style.ink; g.lineWidth = 3; g.lineCap = 'round';
  [[412, SY - 150, 0], [640, SY - 96, 1.4], [828, SY - 150, 2.6]].forEach(([x, y, ph], i) => { const sw = 0.14 * Math.sin(t * 1.5 + ph), hx = x - 62 * Math.sin(sw), hy = y + 62 * Math.cos(sw); g.beginPath(); g.moveTo(x, y); g.lineTo(hx, hy); g.stroke(); ptag(g, hx, hy, 0.22, sw, '99', { size: 230, by: 280, cols: [NB.style.accent, NB.style.accent] }); });
  NBX.ring(g, 640, SY - 2, 80, 62, cl((t - D * 0.34) / 0.5), { w: 7 });
  NBX.tag(g, 'ഉപയോഗിക്കാത്ത സാധനം', 560, 700, cl((t - D * 0.3) / 0.3), { size: 44 });
  NBX.bubbles(g, [{ x: 600, y: 800, w: 250, h: 88, t0: B1 + 0.1, typing: true, side: 'r' }, { x: 250, y: 860, w: 210, h: 76, t0: B1 + 0.5 }], t); });
near.live((g, t) => { for (let i = 0; i < 16; i++) { const u = (t * 0.04 + i / 16) % 1, x = 380 + (i * 137 % 520) + 30 * Math.sin(t * 0.5 + i), y = 700 + ((i * 89) % 520) + 40 * u; g.fillStyle = 'rgba(150,120,60,0.5)'; g.globalAlpha = 0.6 * Math.sin(u * PI); g.beginPath(); g.arc(x, y, 3 + (i % 3) * 1.5, 0, 6.3); g.fill(); } g.globalAlpha = 1; });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 5, 6, t);
}); };
