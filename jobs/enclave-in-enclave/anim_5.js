// QUESTION · An empty cot under a window. The night outside turns to morning, and the door plate on the wall has flipped to the other colour. A red question mark, then a comment bubble.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio;
const B1 = D * 0.511, B2 = D * 0.8, SL = '#8ea3b3', OC = '#d6ad68', INK = '#1b1b1b', TW = D * 0.26;
const S = NBX.scene({ seed: 506, wipeIn: true });
S.cam([[0, 560, 1040, 1.05], [B1, 545, 1025, 1.0], [D, 540, 1015, 0.97]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [-300, 640, 1700, 560] }, '#b9ac93', 0.22, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ p: [[-200, 1250], [1300, 1250], [1300, 1460], [-200, 1460]] }, '#9a7a52', 0.3, { t0: -1, dur: 0.5, blur: 14 });
const WN = [570, 690, 320, 320];
mid.ink(-0.6, 0.1, b => { b.curve([[-200, 1252], [300, 1248], [800, 1252], [1300, 1248]], { w: 5 }); for (let i = 0; i < 5; i++) b.line(-100 + i * 300, 1256, -180 + i * 330, 1460, { w: 2, prof: 'flat', col: 'gray' }); }, { pen: false });
mid.ink(-1.5, 0.1, b => { const [x, y, w, h] = WN; b.rect(x - 16, y - 16, w + 32, h + 32, { w: 8 }); b.rect(x, y, w, h, { w: 4, prof: 'flat' }); b.line(x + w / 2, y, x + w / 2, y + h, { w: 6, prof: 'flat' }); b.line(x, y + h / 2, x + w, y + h / 2, { w: 6, prof: 'flat' }); b.box(x - 34, y + h + 16, w + 68, 16, { L: 10 }); });
// the cot
mid.ink(-2.0, 0.15, b => { b.push(430, 1372, 1);
  for (const x of [-300, 330]) { b.box(x - 10, -70, 20, 110, { L: 8 }); }
  b.fill([[-320, -150], [-290, -150], [-290, -40], [-320, -40]], { L: 10 }); b.fill([[-335, -160], [-275, -160], [-275, -146], [-335, -146]], { L: 6 });
  b.fill([[-300, -92], [340, -92], [340, -58], [-300, -58]], { col: '#8a6a44', L: 30 }); b.rect(-300, -92, 640, 34, { w: 6 });
  const mat = [[-296, -92], [-290, -128], [330, -128], [338, -92]]; b.fill(mat, { col: '#efe6d2', L: 30 }); b.poly(mat, { w: 5 });
  const pil = [[-284, -128], [-290, -168], [-250, -186], [-170, -182], [-140, -160], [-146, -128]]; b.fill(pil, { col: '#fbf7ee', smooth: true, L: 20 }); b.loop(pil, { w: 5 }); b.curve([[-250, -160], [-215, -150], [-180, -162]], { w: 2.4, prof: 'flat', col: 'gray' });
  const bl = [[-10, -132], [334, -134], [340, -92], [318, -30], [150, -22], [10, -34], [-4, -92]]; b.fill(bl, { col: SL, a: 0.85, L: 50 }); b.poly([...bl, bl[0]], { w: 6 }); const fl = [[-10, -132], [120, -134], [60, -84], [-70, -70]]; b.fill(fl, { col: '#c9d4dc', L: 20 }); b.poly([...fl, fl[0]], { w: 5 });
  b.curve([[150, -120], [170, -80], [156, -34]], { w: 2.6, prof: 'flat' }); b.curve([[250, -124], [262, -84], [250, -40]], { w: 2.6, prof: 'flat' }); b.hatch(20, -70, 280, 20, 6, { dx: 20, dy: 6, col: 'gray' });
  b.pop(); });
mid.live((g, t) => {
  const [x, y, w, h] = WN, k = eio(cl((t - TW * 0.4) / (TW * 1.2))); g.save(); g.beginPath(); g.rect(x + 2, y + 2, w - 4, h - 4); g.clip();
  g.fillStyle = NBX.mixCol([63, 79, 102], [236, 208, 150], k); g.globalAlpha = 0.9; g.fillRect(x, y, w, h); g.globalAlpha = 1;
  g.fillStyle = '#f6efd8'; g.globalAlpha = 1 - k; g.beginPath(); g.arc(x + 240 + 60 * k, y + 80 - 120 * k, 34, 0, 6.3); g.fill(); for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(x + 30 + ((i * 83) % 280), y + 30 + ((i * 59) % 200), 3.5 + (i % 2), 0, 6.3); g.fill(); }
  g.globalAlpha = k; g.fillStyle = '#d8572a'; g.beginPath(); g.arc(x + 110, y + h + 40 - 190 * k, 54, 0, 6.3); g.fill(); g.strokeStyle = '#d8572a'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + t * 0.4; g.beginPath(); g.moveTo(x + 110 + Math.cos(a) * 70, y + h + 40 - 190 * k + Math.sin(a) * 70); g.lineTo(x + 110 + Math.cos(a) * 96, y + h + 40 - 190 * k + Math.sin(a) * 96); g.stroke(); }
  g.globalAlpha = 1; g.fillStyle = 'rgba(40,60,45,0.55)'; g.beginPath(); g.moveTo(x, y + h); for (let i = 0; i <= 10; i++) g.lineTo(x + w * i / 10, y + h - 46 - 22 * Math.sin(i * 1.3 + 1)); g.lineTo(x + w, y + h); g.fill(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h / 2); g.lineTo(x + w, y + h / 2); g.stroke();
  // curtain
  g.fillStyle = 'rgba(251,247,238,0.92)'; g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; const sw = 10 * Math.sin(t * 1.5); g.beginPath(); g.moveTo(x - 30, y - 22); g.lineTo(x + 70, y - 22); g.quadraticCurveTo(x + 60 + sw, y + 180, x + 20 + sw * 1.6, y + h + 30); g.lineTo(x - 36 + sw, y + h + 34); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 2.4; g.beginPath(); g.moveTo(x + 20, y - 18); g.quadraticCurveTo(x + 22 + sw * 0.6, y + 180, x - 6 + sw * 1.3, y + h + 30); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(x - 50, y - 24); g.lineTo(x + w + 50, y - 24); g.stroke();
  // door plate on the wall: flips colour at waking
  const fk = cl((t - TW) / 0.6), sx = Math.cos(fk * Math.PI * 3), px = 300, py = 830; g.save(); g.translate(px, py + -18 * Math.sin(Math.PI * fk)); g.rotate(-0.03); g.scale(Math.max(0.06, Math.abs(sx)), 1);
  g.fillStyle = 'rgba(20,20,20,0.25)'; g.fillRect(-150 + 8, -62 + 10, 300, 124); g.fillStyle = fk < 0.5 ? SL : OC; g.fillRect(-150, -62, 300, 124); g.strokeStyle = INK; g.lineWidth = 7; g.strokeRect(-150, -62, 300, 124); g.lineWidth = 2.6; g.strokeRect(-138, -50, 276, 100);
  g.lineWidth = 6; g.lineCap = 'round'; for (const [yy, ww] of [[-18, 190], [20, 140]]) { g.beginPath(); for (let i = 0; i <= 16; i++) { const xx = -ww / 2 + ww * i / 16, y2 = yy + (i % 2 ? -6 : 6) * (0.5 + 0.5 * Math.sin(i * 1.7 + yy)); i ? g.lineTo(xx, y2) : g.moveTo(xx, y2); } g.stroke(); } g.restore();
  NBX.burst(g, px, py, 190, cl((t - TW - 0.45) / 0.4), { n: 12 });
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(px, py - 66); g.lineTo(px, py - 110); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(px, py - 112, 7, 0, 6.3); g.fill();
  NBX.write(g, '?', 300, 1160, cl((t - B1) / 0.3), { size: 250, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.bubbles(g, [{ x: 610, y: 1082, w: 230, h: 96, t0: B2, side: 'r', typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };
