// Two desks with a gap between them. A request crosses, the pen flies back over the gap and its trail becomes a plank bridge. Next day a question comes the other way, and the two tea glasses meet in the middle.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI, mix = NBX.mix;
const B1 = D * 0.377, B2 = D * 0.833, INK = '#1b1b1b', RED = '#b5281f', OC = '#d6ad68', SL = '#7d93a8', PAPER = '#f8f3e6', TY = 1170, GX0 = 340, GX1 = 740;
const T_ASK = D * 0.06, T_PEN = D * 0.2, T_LAND = D * 0.34;
const S = NBX.scene({ seed: 883, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1030, 0.98], [D, 545, 1040, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [170, 1000, 250, 280] }, OC, 0.26, { t0: 0, dur: 0.5, blur: 30 }); far.wash({ e: [910, 1000, 250, 280] }, SL, 0.24, { t0: 0, dur: 0.5, blur: 30 });
far.wash({ p: [[GX0 + 10, TY + 10], [GX1 - 10, TY + 10], [GX1 - 60, 1420], [GX0 + 60, 1420]] }, '#2c3440', 0.5, { t0: 0, dur: 0.6, blur: 26 });
mid.ink(-1.0, 0.6, b => {
  for (const [x0, x1, f] of [[-120, GX0, 1], [GX1, 1200, -1]]) { b.box(x0, TY, x1 - x0, 40, { col: '#b98d5a', L: 40 }); b.rect(x0, TY, x1 - x0, 40, { w: 6.5 });
    const ix = f > 0 ? x1 - 250 : x0 + 30; b.box(ix, TY + 40, 220, 226, { col: '#a9743f', L: 40 }); b.rect(ix, TY + 40, 220, 226, { w: 5.5 }); for (const y of [TY + 60, TY + 150]) { b.rect(ix + 22, y, 176, 72, { w: 3.5 }); b.disc(ix + 110, y + 36, 8, { L: 4 }); } b.line(ix + 14, TY + 244, ix + 206, TY + 244, { w: 3 }); }
  // papers on her desk, a pen stand and files on his
  b.fill([[120, TY - 4], [280, TY - 4], [292, TY - 18], [132, TY - 18]], { col: PAPER, L: 8 }); b.poly([[120, TY - 4], [280, TY - 4], [292, TY - 18], [132, TY - 18], [120, TY - 4]], { w: 3.5 });
  b.box(958, TY - 92, 64, 92, { col: '#5d6975', L: 20 }); b.rect(958, TY - 92, 64, 92, { w: 5 }); b.line(972, TY - 92, 960, TY - 170, { w: 7 }); b.line(1004, TY - 92, 1020, TY - 160, { w: 6 });
});
const arc = u => [mix(GX0, GX1, u), TY - 46 * Math.sin(PI * u)];
function pen(g, x, y, rot, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 4;
  g.fillStyle = '#e9e1cf'; g.beginPath(); g.moveTo(0, 0); g.lineTo(30, -9); g.lineTo(30, 9); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#25303c'; g.beginPath(); g.roundRect(30, -13, 150, 26, 6); g.fill(); g.stroke(); g.fillStyle = OC; g.fillRect(96, -13, 14, 26); g.strokeRect(96, -13, 14, 26); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(36, -8, 56, 5); g.lineWidth = 3; g.beginPath(); g.moveTo(112, -13); g.lineTo(170, -20); g.stroke(); g.beginPath(); g.moveTo(6, 0); g.lineTo(26, 0); g.stroke(); g.restore(); }
function tea(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#b5703a'; g.beginPath(); g.moveTo(-30, -100); g.lineTo(-25, -4); g.lineTo(25, -4); g.lineTo(30, -100); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-36, -150); g.lineTo(-26, 0); g.lineTo(26, 0); g.lineTo(36, -150); g.stroke(); g.lineWidth = 3; g.beginPath(); g.ellipse(0, -150, 36, 8, 0, 0, 6.3); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.moveTo(-20, -130); g.lineTo(-16, -30); g.stroke(); g.restore(); }
function bub(g, x, y, w, h, side, p, draw) { if (p <= 0) return; const s = NBX.back(cl(p)), left = side === 'l'; g.save(); g.translate(left ? x : x + w, y + h); g.scale(s, s); g.translate(left ? 0 : -w, -h); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 4.5; g.lineJoin = 'round'; g.beginPath(); g.roundRect(0, 0, w, h, 30); g.fill(); g.stroke(); g.beginPath(); if (left) { g.moveTo(40, h - 3); g.lineTo(20, h + 34); g.lineTo(84, h - 3); } else { g.moveTo(w - 40, h - 3); g.lineTo(w - 20, h + 34); g.lineTo(w - 84, h - 3); } g.fill(); g.stroke(); g.fillStyle = PAPER; g.fillRect(left ? 42 : w - 82, h - 8, 40, 8); draw(g, w, h); g.restore(); }
mid.live((g, t) => {
  // bridge: the pen's trail, then planks and posts
  const fl = cl((t - T_PEN) / (T_LAND - T_PEN)), fe = eio(fl), bp = cl((t - B1) / (D * 0.3));
  if (fl > 0) { g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round'; for (const dy of [0, bp > 0 ? 16 : 0]) { g.beginPath(); for (let k = 0; k <= 30; k++) { const u = 1 - fe * k / 30, p = arc(u); k ? g.lineTo(p[0], p[1] + dy) : g.moveTo(p[0], p[1] + dy); } g.stroke(); }
    for (let i = 0; i < 9; i++) { const pp = cl(bp * 9 - (8 - i)); if (pp <= 0) continue; const u0 = i / 9, u1 = (i + 1) / 9, a = arc(u0), b2 = arc(u1), e = NBX.back(pp); g.save(); g.translate((a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2 + 8 - (1 - e) * 50); g.rotate(Math.atan2(b2[1] - a[1], b2[0] - a[0])); g.globalAlpha = cl(pp * 2); g.fillStyle = i % 2 ? '#b98d5a' : '#c79a64'; g.fillRect(-20, -9, 40, 18); g.lineWidth = 4; g.strokeRect(-20, -9, 40, 18); g.restore(); }
    for (const u of [0.25, 0.5, 0.75]) { const pp = cl(bp * 3 - 1.4 - u); if (pp > 0) { const p = arc(u); g.globalAlpha = pp; g.lineWidth = 6; g.beginPath(); g.moveTo(p[0], p[1] + 18); g.lineTo(p[0] + (u - 0.5) * 60, p[1] + 18 + 120 * pp); g.stroke(); g.globalAlpha = 1; } }
    g.restore(); }
  // tea glasses: each on its desk, then walking to the middle at B2
  const mt = eio(cl((t - B2) / (D * 0.1))), lx = mix(230, 500, mt), rx = mix(850, 580, mt), ly = lx > GX0 ? arc((lx - GX0) / 400)[1] - 2 : TY, ry = rx < GX1 ? arc((rx - GX0) / 400)[1] - 2 : TY, cln = Math.sin(PI * cl((t - B2 - D * 0.1) / 0.3));
  tea(g, lx, ly, 1.1, 0.08 * cln + 0.03 * Math.sin(t * 9) * Math.sin(PI * mt)); tea(g, rx, ry, 1.1, -0.08 * cln - 0.03 * Math.sin(t * 9 + 1) * Math.sin(PI * mt)); NBX.steam(g, lx, ly - 176, 1, t, { h: 120 }); NBX.steam(g, rx, ry - 176, 1, t + 1.1, { h: 120 });
  NBX.burst(g, 540, TY - 210, 60, cl((t - B2 - D * 0.1) / 0.4), { n: 8, w: 6 });
  // the pen: on his desk, flies over the gap, rests on her papers
  let px, py, pr; if (fl <= 0) { px = 800; py = TY - 16; pr = 0.02 + 0.05 * Math.sin(t * 24) * cl((t - T_ASK - 0.4) / 0.2); } else if (fl < 1) { const p = arc(1 - fe); px = mix(800, 130, fe); py = mix(TY - 16, TY - 34, fe) - 190 * Math.sin(PI * fe); pr = 0.5 * Math.sin(PI * fe) - 0.1 * fe; } else { px = 130; py = TY - 34; pr = -0.1; }
  pen(g, px, py, pr, 1); if (fl > 0 && fl < 1) { g.strokeStyle = 'rgba(27,27,27,0.3)'; g.lineWidth = 3; g.setLineDash([3, 12]); g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py); g.lineTo(arc(1 - fe)[0], arc(1 - fe)[1]); g.stroke(); g.setLineDash([]); }
  // bubbles: her request (pen?), his question next day (pen + tick?), then tea?
  const a1 = cl((t - T_ASK) / 0.3) * (1 - cl((t - T_LAND - 0.2) / 0.3));
  if (a1 > 0) { g.globalAlpha = Math.min(1, a1 * 2); bub(g, 160, 770, 300, 150, 'l', a1, (g, w, h) => { pen(g, 50, h / 2 + 24, -0.35, 0.95); g.font = '800 84px Baloo, Inter'; g.fillStyle = RED; g.textAlign = 'center'; g.fillText('?', w - 58, h / 2 + 30); }); g.globalAlpha = 1; }
  const a2 = cl((t - B1 - 0.1) / 0.3) * (1 - cl((t - B2 + 0.25) / 0.3));
  if (a2 > 0) { g.globalAlpha = Math.min(1, a2 * 2); bub(g, 560, 780, 320, 150, 'r', a2, (g, w, h) => { pen(g, 40, h / 2 + 30, -0.35, 0.85); g.strokeStyle = INK; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 20; k++) g.lineTo(34 + k * 4.5, h / 2 + 46 + 6 * Math.sin(k * 0.9)); g.stroke(); g.font = '800 84px Baloo, Inter'; g.fillStyle = RED; g.textAlign = 'center'; g.fillText('?', w - 56, h / 2 + 30); }); g.globalAlpha = 1; }
  const a3 = cl((t - B2 - 0.05) / 0.3); if (a3 > 0) bub(g, 590, 760, 280, 150, 'r', a3, (g, w, h) => { tea(g, 82, h - 22, 0.7); g.font = '800 84px Baloo, Inter'; g.fillStyle = RED; g.textAlign = 'center'; g.fillText('?', w - 70, h / 2 + 30); });
  NBX.tag(g, 'അടുത്ത ദിവസം', 540, 690, cl((t - B1 + 0.1) / 0.3), { size: 50 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };
