// Garden bench view: a sapling in a pot (the child). Sealed "?" boxes pile up beside it: nobody can open every one alone. A watering can leans in and pours (the grown-ups' word); the sapling shoots up into a young tree.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
// NBX.scene drives its own parallax camera, so the global push-in is skipped (same switch as CINE.layer scenes).
const S = NBX.scene({ seed: 315 });
const T2 = D * 0.176, T3 = D * 0.49, T4 = D * 0.752;
S.cam([[0, 660, 1100, 1.14], [T2 + 0.5, 540, 1010, 1.0], [T4, 545, 1000, 1.015], [D, 540, 990, 1.035]]);
const far = S.layer(0.5), mid = S.layer(1);
const FL = '#c8604a', G1 = '#6c8f4e', G2 = '#4f7442', TR = '#6a4c2e', PX = 690, GY = 1250;
const leaf = (b, x, y, a, s, col) => { b.push(x, y, s, a); b.fill([[0, 0], [22, -15], [52, -13], [72, 0], [52, 13], [22, 15]], { col: col ?? G1, smooth: true, L: 14 }); b.line(4, 0, 62, 0, { w: 2.2, prof: 'flat', col: G2, amp: .5 }); b.pop(); };
far.wash({ e: [PX, 1080, 260, 260] }, NB.GREEN, 0.2, { t0: -1, dur: 0.6 }); far.wash({ e: [260, 1090, 220, 200] }, NB.GOLD, 0.22, { t0: T2, dur: 0.8 });
far.ridge(1190, 60, 'rgba(70,100,80,0.2)', { seed: 8 });
mid.ink(-0.6, 0.2, b => NBX.ground(b, -200, 1300, GY, { tufts: 5, stones: 2 }), { pen: false });
// pot and sapling
mid.ink(-1.3, 0.3, b => { const P = [[PX - 78, GY - 112], [PX + 78, GY - 112], [PX + 56, GY], [PX - 56, GY]]; b.fill(P, { col: FL, L: 40 }); b.poly([...P, P[0]], { w: 6.5 }); b.fill([[PX - 88, GY - 136], [PX + 88, GY - 136], [PX + 84, GY - 108], [PX - 84, GY - 108]], { col: '#b3523e', L: 20 }); b.rect(PX - 88, GY - 136, 176, 28, { w: 6 });
  b.curve([[PX - 40, GY - 80], [PX - 30, GY - 30]], { w: 3, col: 'rgba(90,30,20,0.5)', prof: 'flat' }); b.hatch(PX - 70, GY - 150, 130, 10, 6, { dx: 12, dy: -4, col: TR }); });
const gr = t => NBX.eio(cl((t - T4 + 0.1) / 1.2));
mid.ink(-1.0, 0.5, b => { b.curve([[PX, GY - 138], [PX + 6, GY - 200], [PX - 2, GY - 262]], { w: 9, prof: 'root', col: TR }); leaf(b, PX - 2, GY - 250, -2.5, 1.0); leaf(b, PX, GY - 240, -0.5, 1.05, G2); leaf(b, PX - 2, GY - 262, -1.5, 0.7); },
  { pivot: [PX, GY - 138], sway: 0.03, hz: 0.5, fn: t => ({ a: 1 - cl((t - T4 - 0.2) / 0.4) }) });
mid.ink(T4, T4 + 1.5, b => {
  b.curve([[PX, GY - 138], [PX + 8, GY - 260], [PX - 6, GY - 380], [PX + 2, GY - 500]], { w: 22, prof: 'root', col: TR });
  b.curve([[PX + 2, GY - 330], [PX - 70, GY - 400], [PX - 130, GY - 420]], { w: 10, prof: 'tip', col: TR }); b.curve([[PX, GY - 380], [PX + 70, GY - 440], [PX + 136, GY - 452]], { w: 10, prof: 'tip', col: TR }); b.curve([[PX + 2, GY - 470], [PX - 40, GY - 540], [PX - 60, GY - 590]], { w: 8, prof: 'tip', col: TR }); b.curve([[PX + 2, GY - 500], [PX + 40, GY - 560], [PX + 50, GY - 610]], { w: 8, prof: 'tip', col: TR });
  for (const [x, y, r, k] of [[-80, -470, 96, 0], [70, -500, 104, 1], [-10, -580, 100, 0], [10, -440, 80, 1], [120, -430, 60, 0], [-130, -410, 56, 1]]) b.disc(PX + x, GY + y, r, { col: k ? G1 : '#7d9c5c', a: 0.9, L: 30 }, r * 0.8);
  b.arc(PX - 6, GY - 520, 150, Math.PI * 1.08, Math.PI * 1.92, { w: 4, col: G2 }, 120);
  const L = [[-130, -420, 3.3], [-150, -440, 4.2], [136, -452, -0.2], [150, -470, -1.0], [-60, -590, 4.0], [50, -610, -1.2], [0, -640, -1.6], [-170, -500, 3.6], [180, -520, -0.5], [90, -600, -0.9], [-110, -560, 3.9]];
  L.forEach(([x, y, a], i) => leaf(b, PX + x, GY + y, a, 0.8, i % 2 ? G2 : G1));
}, { pivot: [PX, GY - 138], sway: 0.012, hz: 0.4, ghost: 0, pen: false });
// the "?" boxes drop in one by one
const BX = [[176, 0, 0.02], [334, 0, -0.03], [202, 1, -0.04], [356, 1, 0.03], [276, 2, 0.05], [288, 3, -0.06]];
BX.forEach(([x, row, r], i) => { const t0 = T2 + 0.05 + i * 0.27, y = GY - row * 124;
  mid.ink(-9, -8, b => { b.push(x, y, 1, r); const w = 146, h = 122; b.fill([[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0]], { col: i % 2 ? '#d8b26a' : '#cfa25a', L: 30 }); b.rect(-w / 2, -h, w, h, { w: 6 }); b.box(-13, -h, 26, h, { col: 'rgba(120,80,40,0.35)', L: 10 }); b.line(-w / 2, -h + 30, w / 2, -h + 30, { w: 3, prof: 'flat', col: 'rgba(60,40,20,0.5)' });
    b.text('?', 0, -22, { size: 82, font: 'Baloo, Inter', weight: '800', col: i === 5 ? 'accent' : null }); b.pop(); },
    { pivot: [x, y], t1: 0, boil: false, fn: t => { const u = cl((t - t0) / 0.38); if (u <= 0) return { a: 0 }; const e = u * u; return { dy: -700 * (1 - e), rot: 0.2 * (1 - e) * (i % 2 ? 1 : -1), a: 1 }; } }); });
// watering can
const CP = [905, 800], canIn = t => NBX.eout(cl((t - T3 + 0.3) / 0.6)), tilt = t => -0.5 * NBX.eio(cl((t - T3 - 0.1) / 0.5)) * (1 - NBX.eio(cl((t - T4 - 0.1) / 0.5))), canOut = t => NBX.eio(cl((t - T4 - 0.2) / 0.6));
mid.ink(-9, -8, b => { b.push(CP[0], CP[1], 1);
  const B = [[-70, -60], [78, -60], [86, 70], [-78, 70]]; b.fill(B, { col: '#8fa3b5', L: 30 }); b.poly([...B, B[0]], { w: 6.5 }); b.line(-74, -30, 82, -30, { w: 3, prof: 'flat', col: 'rgba(30,40,60,0.5)' });
  b.fill([[-74, 30], [-190, -46], [-176, -66], [-70, -14]], { col: '#8fa3b5', L: 20 }); b.poly([[-74, 30], [-190, -46], [-176, -66], [-70, -14]], { w: 6 }); b.fill([[-206, -30], [-170, -84], [-158, -76], [-194, -22]], { L: 10 });
  b.curve([[80, -40], [150, -50], [160, 20], [86, 50]], { w: 11, prof: 'flat' }); b.curve([[-40, -60], [0, -110], [50, -60]], { w: 8, prof: 'flat' }); b.pop(); },
  { pivot: CP, t1: 0, fn: t => ({ a: canIn(t) > 0 ? 1 - canOut(t) : 0, dx: 380 * (1 - canIn(t)) + 260 * canOut(t), dy: -120 * canOut(t), rot: tilt(t) }) });
mid.live((g, t) => {
  const k = cl((t - T3 - 0.45) / 0.3) * (1 - cl((t - T4 - 0.15) / 0.3)); if (k > 0) { const r = tilt(t), tx = CP[0] + Math.cos(r) * -196 - Math.sin(r) * -52, ty = CP[1] + Math.sin(r) * -196 + Math.cos(r) * -52;
    for (let i = 0; i < 16; i++) { const u = ((t * 1.5 + i / 16) % 1), x = tx - 90 * u + (i % 4 - 1.5) * 9 * u, y = ty + (GY - 150 - ty) * u * u + 10 * u; g.globalAlpha = k * Math.min(1, u * 8, (1 - u) * 5); g.fillStyle = '#3d6b8c'; g.beginPath(); g.ellipse(x, y, 5, 10, 0.3, 0, 6.283); g.fill(); } g.globalAlpha = 1;
    NBX.ripples(g, PX, GY - 140, 110, t, { col: '#3d6b8c', a: k }); }
  NBX.tag(g, 'കുട്ടികൾ', 900, 930, cl((t - 0.35) / 0.3) * (1 - cl((t - T3 + 0.4) / 0.3)), { size: 50, to: [PX + 44, GY - 240], free: true });
  if (t > T4 + 0.3) for (let i = 0; i < 5; i++) { const u = ((t * 0.3 + i / 5) % 1); g.globalAlpha = Math.min(1, u * 6, (1 - u) * 4) * 0.8; NBX.now(g, b => leaf(b, PX - 200 + i * 100 + Math.sin(u * 6 + i) * 30, GY - 480 + u * 420, u * 5 + i, 0.5, i % 2 ? G1 : G2), 2 + i); } g.globalAlpha = 1;
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'എല്ലാം സ്വയം?', 280, 640, cl((t - T2 - 1.3) / 0.3) * (1 - cl((t - T3 - 0.2) / 0.3)), { size: 50, lineCol: 'accent' });
  NBX.tag(g, 'മുതിർന്നവരെ വിശ്വസിക്കും', 390, 610, cl((t - T3 - 0.6) / 0.3) * (1 - cl((t - T4 - 0.3) / 0.3)), { size: 44 });
  NBX.stamp(g, 'വേഗം!', 300, 640, t, T4 + 1.0, { size: 84, rot: -0.07 });
  NBX.ticks(g, 4, 6, t);
}); };
