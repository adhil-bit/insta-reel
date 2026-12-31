// HOOK · Object hero: a big ₹99 price tag swinging on its string, the struck-out ₹100 tag beside it; one rupee coin drops out, a hand reaches in. Cover complete at t = 0.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.319, B2 = D * 0.558, B3 = D * 0.85, GY = 1404;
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
const S = NBX.scene({ seed: 511 });
S.cam([[0, 540, 1020, 1.0], [B2, 540, 1030, 1.03], [D, 536, 1040, 1.05]]);
const far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.25);
far.wash({ e: [560, 900, 330, 290] }, OCH, 0.34, { t0: -1, dur: 0.5 }); far.wash({ e: [250, 1010, 170, 150] }, TER, 0.2, { t0: -1, dur: 0.5 });
far.live((g, t) => { for (let i = 0; i < 7; i++) { const u = (t * 0.05 + i / 7) % 1; g.fillStyle = 'rgba(120,90,40,0.25)'; g.beginPath(); g.arc(160 + i * 130 + 30 * Math.sin(t * 0.6 + i), 1380 - u * 700, 4 + (i % 3) * 2, 0, 6.3); g.globalAlpha = Math.min(1, u * 6, (1 - u) * 6); g.fill(); } g.globalAlpha = 1; });
mid.ink(-1, -0.1, b => { b.curve([[-200, GY], [300, GY - 4], [700, GY + 2], [1300, GY - 3]], { w: 6 }); b.hatch(120, GY + 12, 800, 24, 12, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
const reach = t => eio(cl((t - B2) / 0.7));
mid.live((g, t) => { const pop = t < 0.9 ? 1 + 0.05 * Math.sin(cl(t / 0.9) * PI) : 1, sw = 0.05 * Math.sin(t * 1.7) + 0.035 * reach(t) * Math.sin(t * 5), sw2 = 0.07 * Math.sin(t * 1.3 + 1);
  const h2 = hang(g, 250, 836, 78, sw2); ptag(g, h2[0], h2[1], 0.44, sw2 - 0.1, '₹100', { col: '#e9e2d0', size: 170, cols: ['#8b8378', '#8b8378', '#8b8378', '#8b8378'] });
  g.save(); g.translate(h2[0], h2[1]); g.rotate(sw2 - 0.1); g.strokeStyle = NB.style.accent; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-96, 112); g.lineTo(98, 66); g.stroke(); g.restore();
  const h1 = hang(g, 560, 632, 112, sw); ptag(g, h1[0], h1[1], pop, sw, '₹99', { size: 226, cols: [NB.style.accent, null, null] });
  NBX.burst(g, 560, 900, 330, cl((t - 0.1) / 0.6), { n: 14, w: 7, col: OCH });
  // the one rupee
  const u = cl((t - B1) / 0.75); if (u > 0) { const e = u < 0.7 ? Math.pow(u / 0.7, 2) : 1, bnc = u >= 0.7 ? Math.abs(Math.sin((u - 0.7) / 0.3 * PI)) * 46 * (1 - (u - 0.7) / 0.3) : 0; NBX.coin(g, mix(470, 236, cl(u / 0.7)), mix(1090, GY - 50, e) - bnc, 48, u < 1 ? t * 9 : 0.5 * Math.sin(t * 1.4), { sym: '1' }); }
  NBX.arrow(g, [[322, 940], [372, 870], [420, 892]], cl((t - B1 - 0.1) / 0.5), { w: 7, head: 24 });
  NBX.tag(g, 'ഒരു രൂപ', 480, 1366, cl((t - B1 - 0.7) / 0.3), { size: 50 }); });
near.live((g, t) => { const r = reach(t); if (r <= 0) return; const hx = mix(1250, 800, r), hy = mix(1560, 1175, r) + 5 * Math.sin(t * 3), ink = NB.style.ink; g.lineCap = 'round';
  g.strokeStyle = ink; g.lineWidth = 92; g.beginPath(); g.moveTo(hx + 420, hy + 400); g.lineTo(hx + 96, hy + 92); g.stroke(); g.strokeStyle = CREAM; g.lineWidth = 80; g.beginPath(); g.moveTo(hx + 420, hy + 400); g.lineTo(hx + 98, hy + 94); g.stroke();
  g.strokeStyle = ink; g.lineWidth = 56; g.beginPath(); g.moveTo(hx + 70, hy + 66); g.lineTo(hx + 20, hy + 20); g.stroke(); openHand(g, hx, hy, 1.15, 0.72); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'എന്തുകൊണ്ട്?', 380, 1215, t, B3 + 0.1, { size: 54, rot: -0.06 });
  NBX.ticks(g, 0, 6, t);
}); };
