// The research sheet (2.99 against 3.00) pinned on the left; on the right a 499 tag turns over and shows what it really is: 500. Then the question to ask.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.413, B2 = D * 0.781, TF = B1 + (B2 - B1) * 0.5, PX = 300, PY = 940;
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
const S = NBX.scene({ seed: 515 });
S.cam([[0, 400, 960, 1.14], [B1 - 0.3, 470, 980, 1.06], [B1 + 0.8, 530, 1010, 1.0, 'out'], [D, 524, 1040, 1.03]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [300, 940, 250, 280] }, SLATE, 0.2, { t0: -1, dur: 0.5 }); far.wash({ e: [730, 1000, 230, 210] }, OCH, 0.32, { t0: B1 - 0.2, dur: 0.8 });
mid.ink(-0.7, 0.9, b => { b.push(PX, PY, 1, -0.035);
  b.box(-166, -212, 348, 440, { col: 'rgba(40,30,20,0.12)', L: 20 }); b.box(-176, -222, 348, 440, { col: CREAM, L: 60 }); b.rect(-176, -222, 348, 440, { w: 6 });
  b.line(-146, -176, 60, -176, { w: 8, prof: 'flat' }); b.scribble(-146, -146, 250, { col: 'gray' }); b.scribble(-146, -122, 190, { col: 'gray' });
  b.text('2005', 112, -166, { size: 34, font: 'Baloo, Inter', weight: '800', col: 'gray', L: 30 });
  b.box(-150, -86, 296, 176, { col: '#ebe1c8', L: 40 }); b.rect(-150, -86, 296, 176, { w: 3.5 });
  b.text('2.99', -4, -16, { size: 66, font: 'Baloo, Inter', weight: '800', L: 60 }); b.text('3.00', -4, 62, { size: 66, font: 'Baloo, Inter', weight: '800', col: 'gray', L: 60 });
  for (let i = 0; i < 4; i++) b.scribble(-146, 122 + i * 24, 280 - (i % 2) * 70 - (i === 3 ? 120 : 0), { col: 'gray' });
  b.disc(-2, -222, 13, { col: 'accent', L: 10 }); b.circle(-2, -222, 13, { w: 3.5 }); b.pop(); }, { pivot: [PX, PY - 222], sway: 0.006, hz: 0.3, ghost: 0.3 });
mid.live((g, t) => { const red = NB.style.accent;
  NBX.ring(g, PX - 62, PY - 34, 30, 44, cl((t - D * 0.2) / 0.4), { w: 6 }); NBX.ring(g, PX - 60, PY + 44, 30, 44, cl((t - D * 0.26) / 0.4), { w: 6 });
  NBX.arrow(g, [[PX - 112, PY - 30], [PX - 142, PY + 6], [PX - 110, PY + 42]], cl((t - D * 0.3) / 0.4), { w: 6, head: 20 });
  NBX.tag(g, 'ലെഫ്റ്റ് ഡിജിറ്റ് ഇഫക്റ്റ്', 540, 664, cl((t - D * 0.1) / 0.3), { size: 42 });
  // the tag that turns over
  const dr = cl((t - B1) / 0.45); if (dr > 0) { const e = dr < 0.75 ? Math.pow(dr / 0.75, 2) : 1 - 0.05 * Math.sin((dr - 0.75) / 0.25 * PI), f = cl((t - TF) / 0.55), sx = Math.max(0.03, Math.abs(Math.cos(PI * f))), sw = 0.04 * Math.sin(t * 1.8) * cl((t - B1 - 0.4) / 0.5) + (t > B2 ? 0.03 * Math.sin(t * 4) : 0), ny = mix(340, 770, e);
    const h = hang(g, 730, ny, 80, sw); ptag(g, h[0], h[1], 0.72, sw, f < 0.5 ? '499' : '500', { sx, size: 190, by: 276, col: f < 0.5 ? TAGC : '#f6e7bd', cols: f < 0.5 ? [null, null, null] : [red, red, red] });
    NBX.burst(g, 730, 990, 250, cl((t - TF - 0.3) / 0.5), { n: 14, w: 7 });
    const ea = cl((t - TF - 0.45) / 0.3); if (ea > 0) { g.save(); g.globalAlpha = ea; g.fillStyle = NB.style.ink; g.font = '800 64px Baloo, Inter'; g.textAlign = 'center'; g.fillText('499 = 500', 730, 1210); g.restore(); NBX.underline(g, 580, 1228, 300, cl((t - TF - 0.6) / 0.4), { w: 7 }); } }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ഇത് വേണോ?', 540, 1385, cl((t - B2 - 0.1) / 0.7), { size: 86, font: 'Baloo, Noto', weight: 800, col: 'accent' });
  NBX.ticks(g, 4, 6, t);
}); };
