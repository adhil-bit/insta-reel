// Macro on the tag: we read it from the left, a magnifier settles on the first digit, and then the little 99 slides off the "100" shelf down to the "90" shelf where the brain files it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.097, B2 = D * 0.335, B3 = D * 0.642, T1 = B3 + (D - B3) * 0.3, T2 = B3 + (D - B3) * 0.66, UY = 1196, LY = 1404, SL = [250, 440, 630, 820];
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
const S = NBX.scene({ seed: 514 });
S.cam([[0, 540, 900, 1.12], [B1, 540, 960, 1.04], [B3, 540, 1000, 1.0], [B3 + 1.2, 540, 1150, 0.95], [D, 540, 1165, 0.96]]); S.shake(T1 + 0.42, 8, 0.3);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 850, 360, 250] }, OCH, 0.3, { t0: -1, dur: 0.5 }); far.wash({ e: [540, 1310, 480, 150] }, SAGE, 0.22, { t0: B3, dur: 1 }); far.wash({ e: [540, 1090, 480, 120] }, TER, 0.16, { t0: B3, dur: 1 });
// two shelves
mid.ink(B3, B3 + 0.85, b => { for (const [y, col] of [[UY, '#b98d5a'], [LY, '#9a7a52']]) { b.box(140, y, 800, 40, { col, L: 40 }); b.rect(140, y, 800, 40, { w: 6 }); b.line(170, y + 40, 150, y + 76, { w: 6 }); b.line(910, y + 40, 930, y + 76, { w: 6 }); } }, { ghost: 0 });
const P = t => { const k = eio(cl((t - B3 - 0.15) / 0.85)), dn = cl((t - T1) / 0.42), e = dn < 0.75 ? Math.pow(dn / 0.75, 2) : 1, bnc = dn >= 0.75 && dn < 1 ? Math.sin((dn - 0.75) / 0.25 * PI) * 16 : 0, wob = t > T1 - 0.5 && t < T1 ? 0.06 * Math.sin((t - T1) * 26) : 0;
  return { x: mix(540, SL[3], k), y: mix(690, UY - 119, k) + (LY - UY) * e - bnc, s: mix(1, 0.36, k), rot: mix(0.02 * Math.sin(t * 1.5), 0, k) + wob + (dn > 0 && dn < 0.75 ? 0.2 * Math.sin(dn / 0.75 * PI) : 0), k }; };
mid.live((g, t) => { const ink = NB.style.ink, red = NB.style.accent, sa = cl((t - B3 - 0.7) / 0.3); g.lineCap = 'round';
  // shelf names and the tags that live there
  if (sa > 0) { g.save(); g.globalAlpha = sa; g.fillStyle = CREAM; g.font = '800 28px Baloo, Inter'; g.textAlign = 'left'; g.fillText('100 – 109', 164, UY + 30); g.fillText('90 – 99', 164, LY + 30); g.restore();
    ['100', '101', '102'].forEach((n, i) => ptag(g, SL[i], UY - 119 - (1 - NBX.back(cl((t - B3 - 0.7 - i * 0.08) / 0.3))) * 60, 0.36, 0, n, { size: 150, by: 262, a: cl((t - B3 - 0.7 - i * 0.08) / 0.2), col: '#ead9c0' }));
    ['96', '97', '98'].forEach((n, i) => ptag(g, SL[i], LY - 119 - (1 - NBX.back(cl((t - B3 - 0.85 - i * 0.08) / 0.3))) * 60, 0.36, 0, n, { size: 170, by: 268, a: cl((t - B3 - 0.85 - i * 0.08) / 0.2), col: '#dfe3cf' })); }
  // the empty place on the top shelf
  const xa = cl((t - T1 - 0.3) / 0.3); if (xa > 0) { g.save(); g.globalAlpha = xa * 0.8; g.strokeStyle = 'rgba(43,36,32,0.5)'; g.lineWidth = 4; g.setLineDash([10, 12]); g.strokeRect(SL[3] - 90, UY - 126, 180, 118); g.restore(); NBX.cross(g, SL[3], UY - 68, 34, cl((t - T2) / 0.4), { w: 11 }); }
  // the hero tag
  const p = P(t), mg = eio(cl((t - B2) / 0.7)) * (1 - cl((t - B3 + 0.1) / 0.4)), lead = cl((t - B2 - 0.3) / 0.4) * (1 - p.k);
  if (p.k < 1) { const sw = 0.02 * Math.sin(t * 1.5); g.save(); g.globalAlpha = 1 - p.k; hang(g, 540, 628, 62, sw); g.restore(); }
  ptag(g, p.x, p.y, p.s, p.rot, '99', { size: 250, by: 284, cols: [lead > 0.5 || p.k > 0 ? red : null, p.k > 0.5 ? red : null], scl: [1 + 0.16 * lead, 1 - 0.1 * lead], al: [1, 1 - 0.6 * lead] });
  // reading direction
  const ra = 1 - cl((t - B3 + 0.2) / 0.3); if (ra > 0) { g.save(); g.globalAlpha = ra; NBX.arrow(g, [[300, 1096], [540, 1120], [790, 1092]], cl((t - B1) / 0.7), { w: 9, head: 34 }); const sx = mix(330, 760, (t * 0.45) % 1); g.fillStyle = red; g.globalAlpha = ra * cl((t - B1 - 0.7) / 0.2) * 0.5 * Math.sin(((t * 0.45) % 1) * PI); g.beginPath(); g.arc(sx, 1106 + 12 * Math.sin((sx - 300) / 490 * PI), 13, 0, 6.3); g.fill(); g.restore(); }
  NBX.tag(g, 'ഇടത്തുനിന്ന്', 620, 1196, cl((t - B1 - 0.4) / 0.3) * ra, { size: 50 });
  // magnifier on the first digit
  if (mg > 0) { const mx = mix(120, 446, mg), my = mix(1330, 880, mg) + 5 * Math.sin(t * 2.2); g.save(); g.globalAlpha = cl(mg * 3); NBX.magnifier(g, mx, my, 132, { rot: 0.95 }); g.restore(); NBX.pulse(g, 446, 880, 190, t, { a: 0.6 * cl((t - B2 - 0.7) / 0.3) * mg, w: 5, speed: 0.6 }); }
  NBX.tag(g, 'ആദ്യ അക്കം', 330, 1330, cl((t - B2 - 0.6) / 0.3) * ra, { size: 50, lineCol: 'accent' });
  NBX.ring(g, SL[3], LY - 60, 122, 92, cl((t - T1 - 0.5) / 0.5), { w: 8 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.ticks(g, 3, 6, t);
}); };
