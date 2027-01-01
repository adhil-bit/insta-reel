// TWIST · inside a plain head outline stands a watch-post with a bell and a lamp, looking out for a message. A loose thread on a cloth twitches: the bell rings. The phone goes to sleep in a drawer: the bell rests.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, mix = NBX.mix, eio = NBX.eio;
const B1 = D * 0.301, B2 = D * 0.613, HX = 520, HY = 930, TWX = 566, TWY = 1106, K = 1.15, CLX = 250, CLY = 1300, DRX = 770, DRY = 1260;
const SLATE = '#6f8fa6', SLATEL = '#9db3c4', SLATED = '#4c6a80', OCH = '#d9b25a', CREAM = '#f4ecd8', DARK = '#262320', SAGE = '#8fa07a', TER = '#c0704a';
// phone, front view. (x, y) = centre, 250 x 480 at s = 1. o.dash = only a dashed outline (a phone that is not there); o.draw(g) paints the screen in phone coordinates
function phoneG(g, x, y, s = 1, o = {}) { if ((o.a ?? 1) <= 0) return; const ink = NB.style.ink; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); g.globalAlpha *= o.a ?? 1; g.lineJoin = 'round';
  if (o.dash) { g.strokeStyle = o.col ?? ink; g.lineWidth = Math.min(14, 6 / s); g.setLineDash([20, 15]); g.lineCap = 'round'; g.beginPath(); g.roundRect(-125, -240, 250, 480, 36); g.stroke(); g.setLineDash([]); g.restore(); return; }
  g.fillStyle = 'rgba(40,30,20,0.16)'; g.beginPath(); g.roundRect(-115, -228, 250, 480, 36); g.fill();
  g.fillStyle = o.body ?? DARK; g.beginPath(); g.roundRect(-125, -240, 250, 480, 36); g.fill(); g.strokeStyle = ink; g.lineWidth = Math.min(12, 6 / s); g.stroke();
  g.fillStyle = o.screen ?? '#f1ead9'; g.beginPath(); g.roundRect(-108, -214, 216, 428, 18); g.fill(); g.fillStyle = o.body ?? DARK; g.beginPath(); g.roundRect(-28, -206, 56, 13, 6); g.fill();
  if (o.draw) o.draw(g); g.restore(); }
// vibration marks: red brackets pulsing on both sides of (x, y)
function buzz(g, x, y, r, t, a = 1, o = {}) { if (a <= 0) return; g.save(); g.strokeStyle = o.col ?? NB.style.accent; g.lineCap = 'round'; const sp = o.spread ?? 0.55; for (const d of [-1, 1]) for (let i = 0; i < (o.n ?? 3); i++) { const ph = (t * (o.speed ?? 2.2) + i * 0.33) % 1, rad = r * (1 + 0.16 * i + 0.1 * ph), c0 = d > 0 ? 0 : Math.PI; g.globalAlpha = a * (1 - 0.6 * ph) * (1 - i * 0.24); g.lineWidth = (o.w ?? 10) * (1 - i * 0.22); g.beginPath(); g.arc(x, y, rad, c0 - sp, c0 + sp); g.stroke(); } g.restore(); }
// patch pocket. (x, y) = centre of the top edge. o.cut 0..1 opens a round cutaway showing the inside
function pocket(g, x, y, w, h, o = {}) { const ink = NB.style.ink, k = w / 380; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.lineJoin = 'round'; g.lineCap = 'round';
  const path = (d = 0) => { g.beginPath(); g.moveTo(-w / 2 + d, d); g.lineTo(w / 2 - d, d); g.lineTo(w / 2 - d, h * 0.8 - d * 0.4); g.lineTo(0, h - d * 1.2); g.lineTo(-w / 2 + d, h * 0.8 - d * 0.4); g.closePath(); };
  g.save(); g.translate(9 * k, 11 * k); g.fillStyle = 'rgba(40,30,20,0.15)'; path(); g.fill(); g.restore();
  g.fillStyle = o.col ?? SLATEL; path(); g.fill(); g.save(); path(); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 2; for (let i = -w; i < w; i += 15 * k) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h * 0.5, h); g.stroke(); } g.fillStyle = 'rgba(40,60,80,0.12)'; g.fillRect(-w / 2, 0, w, h * 0.14); g.restore();
  g.strokeStyle = ink; g.lineWidth = 7 * Math.max(0.6, k); path(); g.stroke(); g.lineWidth = 3.5 * Math.max(0.7, k); g.beginPath(); g.moveTo(-w / 2, h * 0.14); g.lineTo(w / 2, h * 0.14); g.stroke();
  g.strokeStyle = 'rgba(250,246,236,0.95)'; g.lineWidth = 3.2 * Math.max(0.7, k); g.setLineDash([13 * k, 10 * k]); path(17 * k); g.stroke(); g.beginPath(); g.moveTo(-w / 2 + 12 * k, h * 0.075); g.lineTo(w / 2 - 12 * k, h * 0.075); g.stroke(); g.setLineDash([]);
  if (o.button !== false) { g.fillStyle = CREAM; g.strokeStyle = ink; g.lineWidth = 3.5; g.beginPath(); g.arc(0, h * 0.075, 13 * k, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = ink; for (const d of [-4, 4]) { g.beginPath(); g.arc(d * k, h * 0.075, 2.2 * k, 0, 6.3); g.fill(); } }
  const cut = o.cut ?? 0; if (cut > 0) { const r = w * 0.36 * cut, cy = h * 0.52; g.save(); g.beginPath(); g.arc(0, cy, r, 0, 6.3); g.clip(); g.fillStyle = '#e9ecea'; g.fillRect(-w, 0, 2 * w, 2 * h); g.strokeStyle = 'rgba(76,106,128,0.25)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-w / 2, h * 0.2 + i * h * 0.13); g.quadraticCurveTo(0, h * 0.26 + i * h * 0.13, w / 2, h * 0.2 + i * h * 0.13); g.stroke(); } if (o.inside) o.inside(g, cy, r); g.restore(); g.strokeStyle = ink; g.lineWidth = 5; g.setLineDash([16, 12]); g.beginPath(); g.arc(0, cy, r, 0, 6.3); g.stroke(); g.setLineDash([]); }
  g.restore(); }
function envIcon(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeRect(-34, -24, 68, 48); g.beginPath(); g.moveTo(-34, -24); g.lineTo(0, 6); g.lineTo(34, -24); g.stroke(); g.restore(); }
function callIcon(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.6); g.strokeStyle = col; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.arc(0, 26, 40, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.lineWidth = 20; g.beginPath(); g.moveTo(-36, -2); g.lineTo(-30, 8); g.moveTo(36, -2); g.lineTo(30, 8); g.stroke(); g.restore(); }
const S = NBX.scene({ seed: 715, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 530, 960, 1.08], [B1, 500, 1020, 1.03], [B2, 545, 1040, 1.0], [D, 560, 1050, 1.03]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ e: [HX + 30, HY - 10, 340, 320] }, SLATE, 0.26, { t0: -1, dur: 0.5, blur: 30 }); far.wash({ e: [CLX, CLY + 40, 190, 120] }, TER, 0.18, { t0: B1 - 0.5, dur: 0.8 }); far.wash({ e: [DRX, DRY + 80, 220, 140] }, OCH, 0.2, { t0: B2 - 0.5, dur: 0.8 });
// the head: one confident outline, no features
const HEAD = [[-150, 250], [-150, 170], [-196, 150], [-214, 112], [-206, 84], [-246, 40], [-228, 14], [-222, -40], [-210, -110], [-160, -190], [-70, -240], [40, -250], [140, -214], [210, -140], [236, -40], [222, 60], [180, 130], [150, 180], [150, 250]];
mid.ink(-0.7, 0.5, b => { b.push(HX, HY, K); b.fill(HEAD, { col: '#f1ead9', a: 0.75, smooth: true, L: 60 }); b.curve(HEAD, { w: 8 }); b.pop(); });
// the watch-post
mid.ink(-0.3, 1.1, b => { b.push(TWX, TWY, K); b.line(-70, 0, -48, -170, { w: 7, prof: 'flat' }); b.line(70, 0, 48, -170, { w: 7, prof: 'flat' }); b.line(-62, -60, 58, -120, { w: 3.5, prof: 'flat' }); b.line(62, -60, -58, -120, { w: 3.5, prof: 'flat' }); b.line(-90, 0, 90, 0, { w: 5 });
  b.box(-84, -184, 168, 16, { col: '#b08a5e', L: 10 }); b.rect(-84, -184, 168, 16, { w: 5 }); b.line(-76, -184, -76, -236, { w: 4.5, prof: 'flat' }); b.line(76, -184, 76, -236, { w: 4.5, prof: 'flat' }); b.line(-76, -212, 76, -212, { w: 3.5, prof: 'flat' }); for (const x of [-38, 0, 38]) b.line(x, -212, x, -184, { w: 2.6, prof: 'flat' });
  b.line(-60, -236, -60, -300, { w: 5, prof: 'flat' }); b.line(60, -236, 60, -300, { w: 5, prof: 'flat' }); const rf = [[-104, -296], [0, -362], [104, -296]]; b.fill(rf, { col: TER, L: 14 }); b.poly([...rf, rf[0]], { w: 5.5 }); b.line(0, -300, 0, -284, { w: 3, prof: 'flat' });
  for (let i = 0; i < 5; i++) b.line(-20 + (i % 2) * 8, -10 - i * 32, 12 + (i % 2) * 8, -10 - i * 32, { w: 3, prof: 'flat' }); b.pop(); });
mid.live((g, t) => { const ink = NB.style.ink, acc = NB.style.accent; g.lineCap = 'round'; g.lineJoin = 'round';
  const rest = eio(cl((t - B2 - 1.0) / 0.8)), ring = cl((t - B1 - 0.9) / 0.3) * (1 - cl((t - B2 - 0.6) / 0.6));
  // searching beam (waiting for a message)
  const ba = (1 - rest) * cl((t - 0.5) / 0.5); NBX.beam(g, TWX, TWY - 260 * K, PI + 0.25 * Math.sin(t * 1.3) + 0.5 * ring, 0.5, 290, ba * 0.8);
  const ea = ba * (1 - ring) * (0.5 + 0.3 * Math.sin(t * 3)); if (ea > 0) { g.save(); g.globalAlpha = ea; g.setLineDash([7, 7]); envIcon(g, HX - 170, HY - 96, 0.7, ink); g.setLineDash([]); g.font = '800 44px Baloo, Inter'; g.fillStyle = acc; g.fillText('?', HX - 134, HY - 130); g.restore(); }
  // bell under the roof
  const sw = (0.1 * Math.sin(t * 2.2) * (1 - ring) + 0.55 * Math.sin(t * 17) * ring) * (1 - rest); g.save(); g.translate(TWX, TWY - 284 * K); g.rotate(sw); g.scale(K, K); g.fillStyle = OCH; g.strokeStyle = ink; g.lineWidth = 4.5; g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-12, 26, -26, 40); g.lineTo(26, 40); g.quadraticCurveTo(12, 26, 9, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(-sw * 14, 46, 6, 0, 6.3); g.fill(); g.restore();
  buzz(g, TWX, TWY - 258 * K, 74, t, ring, { w: 7, n: 3, spread: 0.7 });
  // lamp on the platform
  const la = 1 - 0.85 * rest; g.fillStyle = ink; g.fillRect(TWX + 40, TWY - 234, 20, 22); NBX.flame(g, TWX + 50, TWY - 238, 0.48, t, { a: la });
  // the cloth with a loose thread
  const ca = cl((t - B1 + 0.45) / 0.4); if (ca > 0) { g.save(); g.globalAlpha = ca; g.translate(CLX, CLY); g.rotate(-0.05); g.fillStyle = '#d9c3ae'; g.strokeStyle = ink; g.lineWidth = 5.5; g.beginPath(); g.moveTo(-120, -70); for (let k = 0; k <= 12; k++) g.lineTo(-120 + k * 20, -70 + (k % 2) * 7); g.lineTo(120, 86); g.lineTo(-120, 86); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(122,80,52,0.45)'; g.lineWidth = 2.5; for (let k = 1; k < 8; k++) { g.beginPath(); g.moveTo(-120 + k * 30, -60); g.lineTo(-120 + k * 30, 84); g.stroke(); } for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(-118, -66 + k * 30); g.lineTo(118, -66 + k * 30); g.stroke(); }
    const tw = cl((t - B1) / 0.3) * (1 - rest); g.strokeStyle = acc; g.lineWidth = 5; g.beginPath(); g.moveTo(40, -66); for (let k = 1; k <= 12; k++) { const u = k / 12; g.lineTo(40 + u * 64 + Math.sin(u * 7 + t * 12) * 14 * u * (0.3 + tw), -66 - u * 78 + Math.cos(u * 5 + t * 9) * 8 * u * (0.3 + tw)); } g.stroke(); g.restore(); }
  // the tiny rub travels up the nerve to the watch-post
  const NV = [[CLX + 104, CLY - 146], [CLX + 150, 1110], [HX - 90, 1180], [HX - 40, 1110], [TWX - 96, TWY - 110]], na = cl((t - B1 - 0.1) / 0.3) * (1 - rest); if (na > 0) { g.save(); g.globalAlpha = na * 0.7; g.strokeStyle = ink; g.lineWidth = 3.5; g.setLineDash([4, 12]); g.beginPath(); for (let k = 0; k <= 30; k++) { const f = k / 30 * (NV.length - 1), i = Math.min(NV.length - 2, Math.floor(f)), q = f - i, x = mix(NV[i][0], NV[i + 1][0], q), y = mix(NV[i][1], NV[i + 1][1], q); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
    for (let j = 0; j < 3; j++) { const u = ((t - B1) * 0.9 + j / 3) % 1, f = u * (NV.length - 1), i = Math.min(NV.length - 2, Math.floor(f)), q = f - i; g.globalAlpha = na * Math.min(1, u * 6, (1 - u) * 6); g.fillStyle = acc; g.beginPath(); g.arc(mix(NV[i][0], NV[i + 1][0], q), mix(NV[i][1], NV[i + 1][1], q), 9, 0, 6.3); g.fill(); } g.restore(); }
  NBX.tag(g, 'തുണിയുടെ ഉരസൽ', 670, 1320, cl((t - B1 - 0.4) / 0.3) * (1 - cl((t - B2 + 0.7) / 0.25)), { size: 46 });
  // the drawer: the phone drops in and the drawer shuts
  const da = cl((t - B2 + 0.35) / 0.35); if (da > 0) { const open = eio(cl((t - B2 + 0.2) / 0.4)) * (1 - eio(cl((t - B2 - 1.0) / 0.5))), drop = eio(cl((t - B2 - 0.3) / 0.6)); g.save(); g.globalAlpha = da; g.translate(DRX, DRY);
    g.fillStyle = '#b08a5e'; g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.rect(-150, 0, 300, 150); g.fill(); g.stroke(); g.beginPath(); g.rect(-164, -14, 328, 16); g.fill(); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(-130, 150); g.lineTo(-136, 172); g.moveTo(130, 150); g.lineTo(136, 172); g.stroke();
    g.fillStyle = '#3a2c1e'; g.fillRect(-128, 22, 256, 100); g.save(); g.beginPath(); g.rect(-128, -400, 256, 522); g.clip(); phoneG(g, 0, mix(-150, 66, drop), 0.3, { rot: PI / 2 + 0.08 * (1 - drop), a: cl((t - B2 - 0.25) / 0.2) }); g.restore();
    const fy = 22 + 56 * open; g.fillStyle = '#c29a6c'; g.beginPath(); g.rect(-134, fy - 6, 268, 112 - 56 * open + 6); g.fill(); g.lineWidth = 5; g.stroke(); g.fillStyle = OCH; g.beginPath(); g.arc(0, fy + 28 - 10 * open, 11, 0, 6.3); g.fill(); g.lineWidth = 3.5; g.stroke(); g.restore();
    const za = cl((t - B2 - 1.5) / 0.4); if (za > 0) { g.save(); g.font = '800 44px Baloo, Inter'; g.fillStyle = SLATED; for (let k = 0; k < 3; k++) { const u = (t * 0.35 + k / 3) % 1; g.globalAlpha = za * Math.sin(PI * u); g.font = `800 ${30 + 22 * u}px Baloo, Inter`; g.fillText('z', DRX + 40 + 50 * u, DRY - 80 - 90 * u); } g.restore(); } }
  NBX.tag(g, 'വിശ്രമം', 790, 1186, cl((t - B2 - 1.6) / 0.3), { size: 52 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 4, 6, t); }); };
