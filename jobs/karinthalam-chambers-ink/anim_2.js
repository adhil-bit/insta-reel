// A block of laterite seen at an angle: a chisel cuts the stepped doorway in the front face; the camera pulls back to the foot-wide hole in the roof; a stone lid drops over it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.275, T2 = D * 0.661, LAND = T2 + 0.6, HX = 560, HY = 920;
const S = NBX.scene({ seed: 203, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 470, 1200, 1.14], [T1 - 0.2, 480, 1190, 1.12], [T1 + 0.9, 545, 1050, 1.0], [D, 560, 1040, 1.03]]); S.shake(LAND, 16, 0.4);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1130, 520, 380] }, '#b5633a', 0.2, { t0: -1, dur: 0.6, blur: 30 });
mid.ink(-2, -0.2, b => {
  b.fill([[150, 1000], [790, 1000], [790, 1430], [150, 1430]], { col: '#c27a52', a: .9, L: 60 }); b.fill([[150, 1000], [790, 1000], [940, 840], [300, 840]], { col: '#dba882', a: .9, L: 40 }); b.fill([[790, 1000], [940, 840], [940, 1270], [790, 1430]], { col: '#9c5836', a: .9, L: 40 });
  b.poly([[150, 1430], [150, 1000], [790, 1000], [790, 1430]], { w: 8 }); b.poly([[150, 1000], [300, 840], [940, 840], [790, 1000]], { w: 7 }); b.poly([[940, 840], [940, 1270], [790, 1430]], { w: 7 }); b.line(110, 1432, 830, 1432, { w: 8 });
  for (let i = 0; i < 30; i++) { const x = 170 + b.R() * 600, y = 1020 + b.R() * 390; if (x > 290 && x < 610 && y > 1050) continue; b.arc(x, y, 7 + b.R() * 8, b.R() * 6, b.R() * 6 + 3.4, { w: 2.4, col: '#8a4526', prof: 'flat', amp: .6 }, 5 + b.R() * 4); }
  for (let i = 0; i < 9; i++) { const x = 810 + b.R() * 110, y = 900 + b.R() * 420; b.line(x, y, x + 12, y - 12, { w: 2.4, col: '#6e3a22', prof: 'flat', amp: .5 }); }
  for (let i = 0; i < 8; i++) { const u = b.R(), v = b.R(), x = 190 + u * 600 + v * 130, y = 985 - v * 135; if (Math.hypot((x - HX) / 110, (y - HY) / 48) < 1) continue; b.arc(x, y, 9, 0, 3.4, { w: 2.2, col: '#a5683f', prof: 'flat', amp: .5 }, 4); }
  // the hole in the roof
  b.disc(HX, HY, 78, { col: '#1b1b1b', L: 30 }, 30); b.arc(HX, HY, 78, 0, 6.3, { w: 6 }, 30); b.arc(HX, HY + 12, 70, PI * 1.08, PI * 1.92, { w: 3, col: '#c27a52', prof: 'flat' }, 26);
  NBX.ground(b, -200, 112, 1436, { tufts: 2, stones: 1 }); NBX.ground(b, 836, 1300, 1436, { tufts: 3, stones: 2 });
}, { pen: false });
// stepped, carved doorway: three recessed frames and the dark opening
mid.ink(0.1, T1 - 0.25, b => {
  const fr = [[300, 1066, 300, 334], [334, 1100, 232, 300], [366, 1132, 168, 268]], cols = ['#b36c46', '#a35f3c', '#8f5132'];
  fr.forEach(([x, y, w, h], i) => { b.box(x, y, w, h, { col: cols[i], L: 50 }); b.poly([[x, 1400], [x, y], [x + w, y], [x + w, 1400]], { w: 6 - i }); if (i) { const [px, py, pw] = fr[i - 1]; b.line(px, py, x, y, { w: 3, prof: 'flat' }); b.line(px + pw, py, x + w, y, { w: 3, prof: 'flat' }); } });
  b.box(394, 1162, 112, 238, { L: 80 }); b.line(394, 1162, 366, 1132, { w: 3, prof: 'flat' }); b.line(506, 1162, 534, 1132, { w: 3, prof: 'flat' });
  for (let i = 0; i < 9; i++) b.poly([[312 + i * 32, 1090], [326 + i * 32, 1074], [340 + i * 32, 1090]], { w: 3, prof: 'flat', amp: .5 });                     // notched band on the lintel
  for (const x of [316, 584]) for (let k = 0; k < 6; k++) b.line(x - 8, 1130 + k * 44, x + 8, 1146 + k * 44, { w: 2.6, prof: 'flat', amp: .5 });                 // chisel marks down the jambs
  b.box(280, 1400, 340, 22, { col: '#d0a07c', L: 20 }); b.rect(280, 1400, 340, 22, { w: 5 });                                                                    // threshold
}, { pen: false, ghost: 0.2 });
mid.live((g, t) => {
  // chisel and mallet at the frame; chips fly at every blow
  const ta = (1 - cl((t - T1 + 0.3) / 0.35)) * cl((t + 0.2) / 0.2); if (ta > 0) { const ph = (t * 3.1) % 1, hit = ph < 0.18 ? ph / 0.18 : 1 - (ph - 0.18) / 0.82, cx = 604, cy = 1120 + 230 * cl(t / (T1 - 0.3)); g.save(); g.globalAlpha = ta; g.translate(cx, cy); g.rotate(PI / 2 + 0.2);
    g.fillStyle = '#2a2a2c'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(13, -34); g.lineTo(13, -170); g.lineTo(-13, -170); g.lineTo(-13, -34); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#8c8c90'; g.fillRect(-16, -182, 32, 14); g.strokeRect(-16, -182, 32, 14);
    g.translate(0, -190 - 70 * hit); g.rotate(0.25 * hit); g.fillStyle = '#7a5632'; g.fillRect(-58, -70, 116, 70); g.strokeRect(-58, -70, 116, 70); g.fillRect(58, -44, 150, 20); g.strokeRect(58, -44, 150, 20); g.restore();
    for (let k = 0; k < 5; k++) { const u = (ph + k * 0.07) % 1; g.fillStyle = '#b5633a'; g.globalAlpha = ta * (1 - u); g.beginPath(); const x = cx - 6 - (60 + k * 22) * u, y = cy + 6 - 70 * u + 240 * u * u - k * 8 * u; g.moveTo(x, y); g.lineTo(x + 12, y + 4); g.lineTo(x + 4, y + 12); g.fill(); } g.globalAlpha = 1; }
  // the hole: red ring and its width
  const lid = NBX.eio(cl((t - T2) / 0.6)), ra = 1 - cl((t - T2 - 0.2) / 0.3);
  if (ra > 0) { g.save(); g.globalAlpha = ra; NBX.ring(g, HX, HY, 112, 52, cl((t - T1 - 0.3) / 0.5), { w: 8 }); const p = cl((t - T1 - 0.8) / 0.4); if (p > 0) { g.strokeStyle = '#b5281f'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(HX - 74 * p, HY); g.lineTo(HX + 74 * p, HY); g.moveTo(HX - 74 * p, HY - 14); g.lineTo(HX - 74 * p, HY + 14); g.moveTo(HX + 74 * p, HY - 14); g.lineTo(HX + 74 * p, HY + 14); g.stroke(); } g.restore(); }
  NBX.tag(g, 'ഒരടി', 220, 880, cl((t - T1 - 0.9) / 0.3), { to: [470, 920], size: 58, lineCol: 'accent' });
  // the stone lid
  if (t > T2 - 0.05) { const x = NBX.mix(1010, HX, lid), y = NBX.mix(700, HY - 8, lid) - 150 * Math.sin(PI * lid) * (1 - lid * 0.4), sq = t > LAND ? 1 + 0.08 * Math.exp(-(t - LAND) * 9) * Math.sin((t - LAND) * 30) : 1; g.save(); g.translate(x, y); g.rotate(0.35 * (1 - lid)); g.scale(1, sq);
    NBX.now(g, b => { const top = [[-104, -6], [-70, -34], [10, -44], [84, -30], [108, -4], [70, 22], [-20, 30], [-88, 18]]; b.fill(top.map(p => [p[0], p[1] + 20]), { col: '#5d564d', smooth: true }); b.fill(top, { col: '#a39a8c', smooth: true }); b.loop(top, { w: 6 }); b.curve([[-104, -6], [-102, 16], [-80, 38], [-20, 50], [70, 42], [108, 16], [108, -4]], { w: 6 }); b.hatch(-60, -24, 110, 30, 6, { dx: 16, dy: 5, col: 'gray' }); }, 9); g.restore();
    const du = cl((t - LAND) / 0.8); if (du > 0 && du < 1) for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(150,110,84,${0.3 * (1 - du)})`; g.beginPath(); g.ellipse(HX + (i - 2.5) * 56 * (1 + du), HY + 10 - du * 30 * (i % 2), 30 + du * 40, 14 + du * 16, 0, 0, 6.28); g.fill(); } }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'കല്ലുകൊണ്ട് അടച്ചിരുന്നു', 590, 700, cl((t - LAND - 0.1) / 0.3), { size: 44 });
  NBX.ticks(g, 2, 6, t);
}); };
