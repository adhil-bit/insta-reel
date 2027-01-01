// TWIST · The six characters are not a locked message: the padlock is struck out, the characters drop under an axis and each one grows into a bar. Strength rose, peaked, fell. A red line rides the tops.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI, mix = NBX.mix;
const B1 = D * 0.138, B2 = D * 0.415, INK = '#1b1b1b', RED = '#b5281f', SL = '#7d93a8', OC = '#d6ad68', PAPER = '#f8f3e6';
const CH = ['6', 'E', 'Q', 'U', 'J', '5'], VAL = [6, 14, 26, 30, 19, 5], XS = [215, 345, 475, 605, 735, 865], AY = 1300, UN = 13.4, BW = 88;
const S = NBX.scene({ seed: 774, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1030, 1.0], [B2, 540, 1040, 1.0], [D, 545, 1050, 1.03]]); S.shake(B1 + 0.12, 9, 0.3);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1040, 470, 330] }, SL, 0.18, { t0: 0, dur: 0.6, blur: 40 }); far.wash({ e: [640, 1260, 380, 120] }, OC, 0.22, { t0: B2, dur: 0.8 });
// padlock (the "secret code" idea), struck out at B1 and dropped
mid.ink(-0.6, 0.3, b => { NBX.padlock(b, 540, 850, 0.95); b.fill([[478, 812], [602, 812], [604, 828], [476, 828]], { col: '#5d6975', L: 6 }); }, { pivot: [540, 850], t1: 0.3, fn: t => { const u = cl((t - B1 - 0.75) / 0.5); return { rot: 0.05 * Math.sin(t * 30) * cl((t - B1 - 0.1) / 0.1) * (1 - cl((t - B1 - 0.5) / 0.2)) + u * 0.5, dy: 260 * u * u, a: 1 - u, s: 1 - 0.3 * u }; } });
// axis and guide lines
mid.ink(B2 - 0.1, B2 + 0.6, b => { b.line(130, AY, 960, AY, { w: 6.5 }); b.line(140, AY + 6, 140, 820, { w: 5 }); for (let v = 10; v <= 30; v += 10) { b.line(128, AY - v * UN, 152, AY - v * UN, { w: 4, prof: 'flat' }); b.line(160, AY - v * UN, 950, AY - v * UN, { w: 2, col: 'pale', prof: 'flat', dash: [6, 14] }); } b.poly([[126, 842], [140, 812], [154, 842]], { w: 5 }); }, { ghost: 0 });
mid.live((g, t) => {
  const mv = eio(cl((t - B2 + 0.25) / 0.55)), cy = mix(1110, AY + 96, mv), size = mix(128, 84, mv), strip = 1 - mv;
  // the strip of printout the characters sit on
  if (strip > 0) { g.save(); g.globalAlpha = strip; g.translate(540, 1070); g.rotate(-0.02); g.fillStyle = 'rgba(40,30,20,0.2)'; g.fillRect(-418, -92, 850, 190); g.fillStyle = PAPER; g.fillRect(-425, -100, 850, 190); g.fillStyle = 'rgba(143,160,122,0.22)'; g.fillRect(-380, -100, 760, 64); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-425, -100, 850, 190); for (const x of [-402, 402]) for (const y of [-62, -5, 52]) { g.fillStyle = '#cdbf9f'; g.beginPath(); g.arc(x, y, 10, 0, 6.3); g.fill(); g.lineWidth = 2.5; g.stroke(); } g.restore(); }
  // bars
  CH.forEach((ch, i) => { const p = cl((t - B2 - 0.35 - i * (D * 0.036)) / 0.6); if (p <= 0) return; const h = VAL[i] * UN * NBX.back(cl(p)) , x = XS[i] - BW / 2, y = AY - h, pk = i === 3;
    g.fillStyle = pk ? '#c98a4a' : SL; g.globalAlpha = 0.9; g.fillRect(x, y, BW, h); g.globalAlpha = 1; g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(x + 8, y + 6, 14, Math.max(0, h - 10));
    g.strokeStyle = 'rgba(27,27,27,0.35)'; g.lineWidth = 2.2; for (let k = 1; k * 44 < h; k++) { g.beginPath(); g.moveTo(x + 4, AY - k * 44); g.lineTo(x + BW - 4, AY - k * 44 + 3); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 5.5; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 1, AY); g.lineTo(x + 1, y + 2); g.lineTo(x + BW + 1, y - 1); g.lineTo(x + BW - 1, AY); g.stroke();
    const na = cl((p - 0.7) / 0.3); if (na > 0) { g.globalAlpha = na; g.font = '800 46px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = pk ? RED : INK; g.fillText(String(VAL[i]), XS[i], y - 16); g.globalAlpha = 1; } });
  // the characters
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; CH.forEach((ch, i) => { const hop = cl((t - B2 - 0.35 - i * (D * 0.036)) / 0.3), j = Math.sin(PI * hop) * 14; g.font = `800 ${size}px "Courier New", Courier, monospace`; g.fillStyle = INK; g.fillText(ch, mix(540 + (i - 2.5) * 124, XS[i], mv), cy - j + (1 - mv) * 4 * Math.sin(t * 2 + i)); });
  // red cross on the lock
  NBX.cross(g, 540, 850, 86, cl((t - B1 - 0.05) / 0.3) * (1 - cl((t - B1 - 0.85) / 0.3)) > 0 ? cl((t - B1 - 0.05) / 0.3) : 0, { w: 15 });
  NBX.tag(g, 'രഹസ്യ സന്ദേശമല്ല', 540, 700, cl((t - B1 - 0.3) / 0.3), { size: 50, col: RED });
  // red line over the tops, then the two words
  const T3 = B2 + D * 0.27, lp = cl((t - T3) / (D * 0.09));
  if (lp > 0) { const P = [[150, AY - 2 * UN], ...XS.map((x, i) => [x, AY - VAL[i] * UN - 96]), [940, AY - 2 * UN - 20]]; g.save(); g.strokeStyle = RED; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const n = Math.round(70 * eio(lp)); for (let k = 0; k <= n; k++) { const f = k / 70 * (P.length - 1), a = Math.min(P.length - 2, Math.floor(f)), u = f - a, p0 = P[Math.max(0, a - 1)], p1 = P[a], p2 = P[a + 1], p3 = P[Math.min(P.length - 1, a + 2)];
      const cr = d => 0.5 * ((2 * p1[d]) + (-p0[d] + p2[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u * u + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * u * u * u); k ? g.lineTo(cr(0), cr(1)) : g.moveTo(cr(0), cr(1)); } g.stroke(); g.restore(); }
  NBX.arrow(g, [[236, 1090], [262, 1010], [330, 950]], cl((t - T3 - D * 0.06) / 0.35), { w: 6, head: 22, col: INK }); NBX.tag(g, 'കൂടി', 250, 900, cl((t - T3 - D * 0.06) / 0.3), { size: 50 });
  NBX.arrow(g, [[836, 960], [900, 1020], [926, 1100]], cl((t - T3 - D * 0.13) / 0.35), { w: 6, head: 22, col: INK }); NBX.tag(g, 'കുറഞ്ഞു', 850, 905, cl((t - T3 - D * 0.13) / 0.3), { size: 50 });
  NBX.pulse(g, XS[3], AY - 30 * UN - 96, 60, t, { a: cl((t - T3 - D * 0.09) / 0.3) * 0.8, n: 2, w: 4 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 3, 6, t); }); };
