// Top view of the desk: fan-fold computer printout runs past (columns of small numbers), stops on one column, 6EQUJ5. A red pen circles it and writes one word in the margin.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI;
const B1 = D * 0.417, B2 = D * 0.622, B3 = D * 0.937, INK = '#1b1b1b', RED = '#b5281f', PAPER = '#f8f3e6', SAGE = '#8fa07a';
const PX0 = 210, PX1 = 870, RH = 76, COLS = [524, 582, 640, 698, 756], SIGC = 2, SIG = '6EQUJ5', SIGROW = 40, TOPY = 872, PY0 = 668, PY1 = 1416;
const S = NBX.scene({ seed: 773, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1040, 0.97], [B1 - 0.3, 540, 1040, 0.98], [B1 + 0.5, 548, 1044, 1.0, 'out'], [D, 544, 1044, 1.02]]); S.shake(B1, 9, 0.3);
const far = S.layer(0.7), mid = S.layer(1);
far.wash({ r: [-200, 600, 1500, 900] }, '#b98d5a', 0.34, { t0: 0, dur: 0.5, blur: 30 });
far.ink(-0.5, 0.2, b => { for (const y of [700, 985, 1270]) b.curve([[-100, y], [300, y + 8], [700, y - 6], [1200, y + 4]], { w: 2.4, col: 'gray', prof: 'flat' }); b.hatch(0, 660, 1080, 800, 22, { dx: 60, dy: 3, col: 'pale' }); }, { pen: false });
const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const cell = (r, k) => { if (k === SIGC && r >= SIGROW && r < SIGROW + 6) return SIG[r - SIGROW]; const h = hsh(r, k); if (Math.abs(r - SIGROW - 2.5) < 5 && Math.abs(k - SIGC) === 1) return h < 0.5 ? '1' : ''; return h < 0.36 ? '' : h < 0.72 ? '1' : h < 0.88 ? '2' : h < 0.96 ? '3' : '4'; };
// row r sits at y = TOPY + (r - SIGROW) * RH + off(t); off runs from far below to 0 at B1
const off = t => { const u = cl(t / B1); return (1 - (u < 0.7 ? u * 1.18 * (0.75 + 0.25 * u / 0.7) / 1 : 0.826 + (1 - 0.826) * eout((u - 0.7) / 0.3))) * RH * 30; };
mid.live((g, t) => {
  const o = off(t), rot = -0.025; g.save(); g.translate(540, 1040); g.rotate(rot); g.translate(-540, -1040);
  // paper with shadow
  g.fillStyle = 'rgba(40,30,20,0.22)'; g.fillRect(PX0 + 14, PY0 + 16, PX1 - PX0, PY1 - PY0); g.fillStyle = PAPER; g.fillRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
  g.save(); g.beginPath(); g.rect(PX0, PY0, PX1 - PX0, PY1 - PY0); g.clip();
  const r0 = Math.floor(SIGROW + (PY0 - TOPY - o) / RH) - 1;
  for (let r = r0; r < r0 + 13; r++) { const y = TOPY + (r - SIGROW) * RH + o;
    if (((r % 6) + 6) % 6 < 3) { g.fillStyle = 'rgba(143,160,122,0.2)'; g.fillRect(PX0 + 56, y - RH * 0.72, PX1 - PX0 - 112, RH); }
    if (((r % 11) + 11) % 11 === 0) { g.strokeStyle = 'rgba(40,36,32,0.35)'; g.lineWidth = 2; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(PX0, y - RH * 0.72); g.lineTo(PX1, y - RH * 0.72); g.stroke(); g.setLineDash([]); }
    for (const x of [PX0 + 28, PX1 - 28]) { g.fillStyle = '#b98d5a'; g.beginPath(); g.arc(x, y - 22, 10, 0, 6.3); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); }
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    COLS.forEach((x, k) => { const ch = cell(r, k); if (!ch) return; const sig = k === SIGC && r >= SIGROW && r < SIGROW + 6; g.font = `${sig ? 800 : 600} ${sig ? 68 : 46}px "Courier New", Courier, monospace`; g.fillStyle = sig ? INK : 'rgba(27,27,27,0.62)'; g.fillText(ch, x + (sig ? 0 : 3 * Math.sin(r * 3 + k)), y + (sig ? 2 : 0)); });
    g.font = '600 26px "Courier New", Courier, monospace'; g.fillStyle = 'rgba(27,27,27,0.32)'; g.fillText(String(100 + ((r * 7) % 900 + 900) % 900), PX0 + 100, y - 8); }
  g.strokeStyle = 'rgba(27,27,27,0.3)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(PX0 + 56, PY0); g.lineTo(PX0 + 56, PY1); g.moveTo(PX1 - 56, PY0); g.lineTo(PX1 - 56, PY1); g.stroke();
  g.restore(); g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(PX0, PY0); g.lineTo(PX0, PY1); g.moveTo(PX1, PY0); g.lineTo(PX1, PY1); g.stroke();
  g.lineWidth = 3.5; for (const y of [PY0, PY1]) { g.beginPath(); for (let x = PX0; x <= PX1; x += 15) g.lineTo(x, y + ((x / 15 | 0) % 2 ? 4 : -3)); g.stroke(); }
  // speed streaks while the paper runs
  const sp = cl(1 - t / (B1 * 0.8)); if (sp > 0) { g.strokeStyle = 'rgba(27,27,27,0.35)'; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = i < 3 ? 150 + i * 18 : 896 + (i - 3) * 18, y = 760 + ((i * 173 + t * 900) % 560); g.globalAlpha = sp; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 70); g.stroke(); } g.globalAlpha = 1; }
  // ring, pen, the word
  const RX = COLS[SIGC], RY = TOPY + 2.5 * RH - 24, rx = 62, ry = 268, rp = cl((t - B2) / 0.75), e = eio(rp);
  NBX.hilite(g, RX - 44, RY + 4, 88, 0, {}); NBX.ring(g, RX, RY, rx, ry, rp, { w: 9 });
  const wp = cl((t - B3 + 0.3) / 0.45), WX = 372, WY = 1010;
  if (wp > 0) { g.save(); g.translate(WX, WY); g.rotate(-0.2); g.font = '124px Hand, Chilanka'; g.textAlign = 'left'; g.save(); g.beginPath(); g.rect(-116, -130, 260 * eio(wp), 190); g.clip(); g.fillStyle = RED; g.fillText('Wow!', -110, 0); g.restore(); NBX.underline(g, -108, 26, 222, cl((t - B3 - 0.18) / 0.3), { w: 6, single: true }); g.restore(); }
  let px = null, py = null, pa = 0;
  if (t > B2 - 0.5 && rp < 1) { const i = 40 * 1.12 * e, a = -2.3 + i / 40 * 2 * PI, k = 1 + 0.05 * Math.sin(i * 0.5) + i / 40 * 0.05; px = RX + Math.cos(a) * rx * k; py = RY + Math.sin(a) * ry * k; pa = cl((t - B2 + 0.5) / 0.3); if (rp <= 0) { const u = eout(cl((t - B2 + 0.5) / 0.5)); px += (1 - u) * 260; py += (1 - u) * 300; } }
  else if (rp >= 1) { const u = eio(cl((t - B2 - 0.75) / Math.max(0.2, B3 - 0.3 - B2 - 0.75))), x0 = RX - 40, y0 = RY - ry, ew = eio(wp), d = eio(cl((t - B3 - 0.18) / 0.35)); px = x0 + (WX - 104 - x0) * u + 200 * ew * (1 - d) + 330 * d; py = y0 + (WY + 16 - y0) * u + 9 * Math.sin(wp * 20) - 44 * ew * (1 - d) + 300 * d; pa = 1; }
  if (px != null) { g.save(); g.globalAlpha = pa; g.translate(px, py); g.rotate(-0.62 + 0.05 * Math.sin(t * 9)); g.fillStyle = 'rgba(40,30,20,0.2)'; g.fillRect(16, 22, 30, 330); g.fillStyle = RED; g.beginPath(); g.moveTo(0, 0); g.lineTo(-9, 34); g.lineTo(9, 34); g.closePath(); g.fill(); g.fillStyle = '#e9e1cf'; g.fillRect(-13, 34, 26, 26); g.fillStyle = RED; g.fillRect(-15, 60, 30, 250); g.fillStyle = '#7d1b15'; g.fillRect(-15, 292, 30, 40); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(-9, 64, 6, 224); g.strokeStyle = INK; g.lineWidth = 3.5; g.lineJoin = 'round'; g.strokeRect(-15, 60, 30, 272); g.strokeRect(-13, 34, 26, 26); g.beginPath(); g.moveTo(0, 0); g.lineTo(-9, 34); g.lineTo(9, 34); g.closePath(); g.stroke(); g.restore(); }
  g.restore();
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };
