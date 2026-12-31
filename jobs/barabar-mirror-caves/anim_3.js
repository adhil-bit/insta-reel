// Looking down the length of the polished barrel vault. One pebble is tossed in; where it lands a ring of sound runs to the far wall, comes back, goes again... and the word repeats, smaller each time.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.212, B2 = D * 0.613, HIT = D * 0.3, VX = 520, VY = 1165, KS = [1, 0.74, 0.54, 0.39, 0.28, 0.2];
const fr = (k, n = 18) => { const p = [[VX - 410 * k, VY + 245 * k], [VX - 410 * k, VY - 150 * k]]; for (let i = 1; i < n; i++) { const a = PI + PI * i / n; p.push([VX + Math.cos(a) * 410 * k, VY - 150 * k + Math.sin(a) * 310 * k]); } p.push([VX + 410 * k, VY - 150 * k], [VX + 410 * k, VY + 245 * k]); return p; };
const S = NBX.scene({ seed: 414, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 560, 1070, 1.0], [HIT, 540, 1085, 1.05], [B2, 530, 1090, 1.09], [D, 524, 1094, 1.13]]); S.shake(HIT, 7, 0.3);
const mid = S.layer(1), near = S.layer(1.25);
mid.wash({ e: [VX, VY - 60, 470, 420] }, '#5f7a8a', 0.16, { t0: -1, dur: 0.5, blur: 30 });
mid.ink(-2.2, 0.1, b => {
  const cols = ['#d9d8d0', '#c3c6c6', '#a9b0b6', '#8b949e', '#6d7783', '#4a515c'];
  KS.forEach((k, i) => { b.fill(fr(k), { col: cols[i], L: 200 * k }); });
  // floor: paler, it catches the light from the door behind us
  b.fill([[VX - 410, VY + 245], [VX + 410, VY + 245], [VX + 82, VY + 49], [VX - 82, VY + 49]], { col: '#e6e2d6', a: 0.75, L: 60 });
  b.fill([[VX - 120, VY + 245], [VX + 60, VY + 245], [VX + 14, VY + 49], [VX - 22, VY + 49]], { col: '#fbf6e6', a: 0.7, L: 30 });
  KS.forEach((k, i) => { const f = fr(k); b.poly(f, { w: Math.max(2.6, 8 * k + 1), col: i === 0 ? null : i === KS.length - 1 ? null : 'gray', prof: i === 0 ? 'brush' : 'flat', amp: 1 }); if (i === KS.length - 1) b.line(f[0][0], f[0][1], f[f.length - 1][0], f[f.length - 1][1], { w: 3 }); });
  for (const s of [-1, 1]) { b.line(VX + s * 410, VY + 245, VX + s * 82, VY + 49, { w: 6 }); b.line(VX + s * 410, VY - 150, VX + s * 82, VY - 30, { w: 3, col: 'gray', prof: 'flat' }); b.line(VX + s * 300, VY - 362, VX + s * 60, VY - 72, { w: 2.4, col: 'pale', prof: 'flat' }); }
  b.line(VX, VY - 460, VX, VY - 92, { w: 2.4, col: 'pale', prof: 'flat' });
  b.line(VX - 410, VY + 247, VX + 410, VY + 247, { w: 9 });
  // tool-free smoothness: only a few long reflections on the walls
  for (const [s, k0, k1, h] of [[-1, 0.96, 0.62, 0.2], [1, 0.9, 0.5, 0.5], [-1, 0.6, 0.34, 0.6], [1, 0.46, 0.26, 0.15]]) b.line(VX + s * 410 * k0, VY - 150 * k0 + 395 * k0 * h, VX + s * 410 * k1, VY - 150 * k1 + 395 * k1 * h, { w: 5, col: 'rgba(255,255,255,0.6)', prof: 'tip' });
}, { pen: false });
mid.ink(-0.6, 1.0, b => { for (const k of [0.87, 0.64]) b.poly(fr(k), { w: 2.2, col: 'pale', prof: 'flat', dash: [10, 16] }); b.hatch(VX - 380, VY + 200, 300, 36, 6, { dx: 30, dy: -3, col: 'gray', w: 2.6 }); b.hatch(VX + 120, VY + 190, 260, 44, 6, { dx: 30, dy: 3, col: 'gray', w: 2.6 }); });
const PX = VX + 40, PK = 0.78, PY = VY + 245 * PK - 8;
function ringAt(g, k, col, a, w) { if (a <= 0.01) return; const f = fr(k, 14); g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); f.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
mid.live((g, t) => {
  // sheen bands drifting along both walls
  for (let i = 0; i < 5; i++) { const u = ((t * 0.16 + i / 5) % 1), k0 = 1 - u * 0.78, k1 = k0 - 0.07, s = i % 2 ? 1 : -1; g.fillStyle = `rgba(255,255,255,${0.3 * Math.sin(PI * u)})`; g.beginPath(); g.moveTo(VX + s * 410 * k0, VY - 150 * k0); g.lineTo(VX + s * 410 * k1, VY - 150 * k1); g.lineTo(VX + s * 410 * k1, VY + 245 * k1); g.lineTo(VX + s * 410 * k0, VY + 245 * k0); g.fill(); }
  // the sound: wave fronts leave the pebble, hit the end wall, return, and go on doing so while they fade
  const e = t - HIT; if (e > 0) { const fade = 0.3 + 0.7 * Math.exp(-e * 0.22); for (let i = 0; i < 4; i++) { const ph = e * 0.62 - i * 0.26; if (ph < 0) continue; const tri = ph % 2, out = tri < 1, k = out ? NBX.mix(PK, 0.2, tri) : NBX.mix(0.2, 1.06, tri - 1), lap = Math.floor(ph / 2); ringAt(g, k, out ? '#2b2420' : '#c2412d', fade * (1 - i * 0.2) * (out ? 0.75 : 0.9) * Math.min(1, ph * 6) * Math.pow(0.86, lap), 3 + 9 * k); }
    const fl = cl(1 - ((e * 0.62) % 2 - 1) * ((e * 0.62) % 2 - 1) * 30); if (e * 0.62 > 0.5 && fl > 0) { const f = fr(0.2); g.save(); g.globalAlpha = 0.5 * fl; g.fillStyle = '#c2412d'; g.beginPath(); f.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.fill(); g.restore(); }
    for (let i = 0; i < 3; i++) { const u = ((e * 0.9 + i / 3) % 1); g.strokeStyle = `rgba(43,36,32,${0.6 * (1 - u) * Math.exp(-e * 0.5)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(PX, PY + 8, 30 + 150 * u, 7 + 30 * u, 0, 0, 6.3); g.stroke(); } }
  // the pebble: tossed in from the right, two small bounces, then it lies still
  let x, y, sh = 1; const v = cl((t - B1 + 0.15) / (HIT - B1 + 0.15));
  if (t < HIT) { x = NBX.mix(980, PX, v); y = NBX.mix(760, PY, v * v) - 150 * Math.sin(PI * v) * (1 - v); sh = v; } else { const q = e, b1 = cl(q / 0.36), b2 = cl((q - 0.36) / 0.24); x = PX - 26 * cl(q / 0.6); y = PY - 70 * Math.sin(PI * b1) * (b1 < 1 ? 1 : 0) - 24 * Math.sin(PI * b2) * (b2 < 1 && b2 > 0 ? 1 : 0); }
  if (t > B1 - 0.15) { g.fillStyle = `rgba(40,36,32,${0.28 * sh})`; g.beginPath(); g.ellipse(t < HIT ? PX : x, PY + 12, 26, 7, 0, 0, 6.3); g.fill(); g.save(); g.translate(x, y); g.rotate(t < HIT + 0.6 ? t * 7 : (HIT + 0.6) * 7); NBX.now(g, b => { const p = [[-20, 2], [-12, -13], [6, -16], [20, -4], [14, 12], [-8, 14]]; b.fill(p, { col: '#8f7a5c', smooth: true }); b.loop(p, { w: 4.5 }); b.arc(-2, -3, 8, 3.4, 5.4, { w: 2.2, prof: 'flat' }); }, 7); g.restore(); }
  NBX.burst(g, PX, PY, 70, cl(e / 0.35), { n: 8, w: 6 });
});
near.live((g, t) => { for (let i = 0; i < 7; i++) { const u = ((t * 0.06 + i / 7) % 1); g.fillStyle = `rgba(255,255,255,${0.5 * Math.sin(PI * u)})`; g.beginPath(); g.arc(160 + ((i * 173) % 760), 1330 - ((i * 97) % 520) - u * 60, 3, 0, 6.3); g.fill(); } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'ചെറിയ ശബ്ദം', 760, 1420, cl((t - HIT - 0.1) / 0.3) * (1 - cl((t - B2 + 0.2) / 0.3)), { size: 50, lineCol: 'accent' });
  const sz = [66, 54, 46], ys = [800, 900, 986], al = [1, 0.8, 0.6]; for (let i = 0; i < 3; i++) NBX.tag(g, 'മുഴങ്ങും', 540 + i * 6, ys[i], cl((t - B2 - i * (D - B2) * 0.24) / 0.3) * al[i], { size: sz[i], rot: -0.02 - i * 0.012, col: i ? '#2b2420' : '#c2412d' });
  NBX.ticks(g, 3, 6, t);
}); };
