// TWIST · Cut-away, tall: the spiral pit in section, stepped and stone-lined, opening into the tunnel. Wind streams in, coils down the funnel and drives the water along.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.125, B2 = D * 0.485, OCH = '#d9b676', SLATE = '#3f6b86', GY = 800, TR = 1222, TF = 1322, CX = 540;
// left wall of the pit, rim to tunnel roof: four sloping faces with a ledge after each
const LW = [[150, GY]]; for (let i = 0; i < 4; i++) { const x = 188 + i * 73, y = GY + i * 105.5; LW.push([x, y], [x + 42, y + 105.5]); } LW.push([480, TR]);
const RW = LW.map(([x, y]) => [1080 - x, y]);
const half = y => { const v = cl((y - GY) / (TR - GY)); return 352 - 292 * v; };       // half-width of the pit at height y
const S = NBX.scene({ seed: 414, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 980, 1.0], [B1, 540, 990, 1.0], [B2 + 1, 550, 1050, 1.03], [D, 560, 1060, 1.04]]);
const sky = S.layer(0.3), mid = S.layer(1);
sky.wash({ e: [300, 700, 380, 80] }, '#9fb2bd', 0.22, { t0: B1 - 0.3, dur: 1.2, blur: 30, m: { drift: 30, hz: 0.25 } });
mid.wash({ r: [-400, GY + 6, 1900, 760] }, OCH, 0.48, { t0: -1, dur: 0.5, blur: 18 });
mid.ink(-2.5, -0.2, b => {
  // air inside the pit and the tunnel bore
  b.fill([...LW, ...RW.slice().reverse()], { col: '#f4ecd8', L: 60 });
  b.fill([[-400, TR + 14], [1500, TR - 20], [1500, TF - 20], [-400, TF + 14]], { col: '#f4ecd8', L: 60 });
  // far wall: one shade per terrace and the back edge of each ledge (the ramp winding round)
  for (let i = 0; i < 4; i++) { const y = GY + (i + 1) * 105.5, h = half(y) + 6; b.fill([[CX - h - 36, y - 105], [CX + h + 36, y - 105], [CX + h, y], [CX - h, y]], { col: ['#ead7ab', '#e0c690', '#d3b377', '#c5a062'][i], L: 20 }); }
  for (let i = 0; i < 4; i++) { const y = GY + (i + 1) * 105.5, h = half(y) + 2, p = []; for (let k = 0; k <= 20; k++) { const a = PI + k / 20 * PI; p.push([CX + Math.cos(a) * h, y - 4 + Math.sin(a) * h * 0.13]); } b.poly(p, { w: 3.4, prof: 'flat', amp: .7 });
    const n = Math.round(h / 24); for (let k = -n; k <= n; k++) { const x = CX + k * 25 + (i % 2) * 12; if (Math.abs(x - CX) > h - 14) continue; b.line(x, y - 100 + 12, x + 2, y - 100 + 40, { w: 2, prof: 'flat', col: '#8c6a3e', amp: .4 }); b.line(x + 12, y - 52, x + 13, y - 24, { w: 2, prof: 'flat', col: '#8c6a3e', amp: .4 }); }
    b.line(CX - h - 14, y - 58, CX + h + 14, y - 58, { w: 2, prof: 'flat', col: '#8c6a3e' }); }
  // cut walls in heavy line, cobble lining set into the earth behind them
  for (const Wl of [LW, RW]) { const sgn = Wl === LW ? -1 : 1; b.poly(Wl, { w: 7.5 });
    for (let i = 1; i < Wl.length - 1; i += 2) { const [x0, y0] = Wl[i], [x1, y1] = Wl[i + 1]; for (let k = 0; k < 4; k++) { const u = (k + .5) / 4, x = x0 + (x1 - x0) * u + sgn * 17, y = y0 + (y1 - y0) * u + 4; b.disc(x, y, 15, { col: k % 2 ? '#cdbb9c' : '#a89474', L: 5 }, 12); b.arc(x, y, 15, 0, TAU, { w: 2.4, prof: 'flat', amp: .4 }, 12); } } }
  // ground line either side with rim stones, and the tunnel roof / floor
  b.curve([[-400, GY + 3], [-100, GY - 2], [150, GY]], { w: 7 }); b.curve([[930, GY], [1200, GY - 3], [1500, GY + 2]], { w: 7 });
  for (const x of [118, 86, 962, 996]) { b.disc(x, GY - 10, 17, { col: '#cdbb9c', L: 5 }, 12); b.arc(x, GY - 10, 17, 0, TAU, { w: 2.6, prof: 'flat' }, 12); }
  b.line(-400, TR + 14, 480, TR, { w: 6.5 }); b.line(600, TR, 1500, TR - 20, { w: 6.5 }); b.line(-400, TF + 14, 1500, TF - 20, { w: 6.5 });
  for (let i = 0; i < 44; i++) { const x = -380 + i * 43, y0 = TR + 14 - (x + 400) * 0.0179; if (x < 470 || x > 610) { b.disc(x, y0 - 14, 18, { col: i % 3 ? '#cdbb9c' : '#a89474', L: 5 }, 11); b.arc(x, y0 - 14, 18, 0, TAU, { w: 2.4, prof: 'flat', amp: .4 }, 11); } b.disc(x + 20, y0 + 114, 18, { col: i % 3 ? '#a89474' : '#cdbb9c', L: 5 }, 11); b.arc(x + 20, y0 + 114, 18, 0, TAU, { w: 2.4, prof: 'flat', amp: .4 }, 11); }
  for (let i = 0; i < 40; i++) { const x = -300 + b.R() * 1700, y = 850 + b.R() * 560; if (Math.abs(x - CX) < half(y) + 60 || (y > TR - 50 && y < TF + 50)) continue; b.arc(x, y, 6 + b.R() * 9, b.R() * 6, b.R() * 6 + 3.6, { w: 2.2, col: '#8c6a3e', prof: 'flat', amp: .5 }, 5 + b.R() * 4); }
  // dry tufts on the surface
  for (const x of [20, 250 - 190, 1010]) for (const d of [-9, 0, 9]) b.curve([[x + d * .4, GY], [x + d * .7, GY - 18], [x + d * 1.6, GY - 34]], { w: 3, prof: 'tip', amp: .5 });
}, { pen: false });
// the path the wind takes: in from the left, a coil down the funnel, out along the tunnel
const wind = (v, k) => { if (v < 0.22) { const u = v / 0.22; return [-160 + 500 * u, 700 + k * 22 + (42 - k * 12) * u * u, 1]; }
  if (v < 0.8) { const u = (v - 0.22) / 0.58, y = 742 + k * 10 + (TR + 40 - 742) * u, r = Math.max(26, half(Math.max(GY, y)) * 0.72) * (y < GY ? 0.8 : 1), a = PI * 1.05 + u * TAU * 3.1 + k; return [CX + Math.cos(a) * r, y + Math.sin(a) * r * 0.2, Math.sin(a) > 0 ? 1 : 0.4]; }
  const u = (v - 0.8) / 0.2; return [CX + 30 + 640 * u, TR + 44 + k * 6 - 9 * u, 1]; };
mid.live((g, t) => {
  // water in the tunnel: slow before the wind arrives, driven hard after (B2)
  const push = NBX.eio(cl((t - B2) / 1.2)), lvl = 34 + 10 * push, pos = t * 50 + 230 * Math.max(0, t - B2 - 0.3) * push;
  const fy = x => TF + 14 - (x + 400) * 0.0179 - 3;
  g.fillStyle = SLATE; g.globalAlpha = 0.93; g.beginPath(); g.moveTo(-400, fy(-400)); for (let x = -400; x <= 1500; x += 20) g.lineTo(x, fy(x) - lvl - (3 + 5 * push) * Math.sin((x - pos) / 46)); g.lineTo(1500, fy(1500)); g.closePath(); g.fill(); g.globalAlpha = 1;
  g.strokeStyle = 'rgba(240,248,252,0.85)'; g.lineCap = 'round'; g.lineWidth = 3.5;
  for (let i = 0; i < 14; i++) { const x = -400 + ((pos + i * 136) % 1900); g.beginPath(); g.moveTo(x, fy(x) - 14 - (i % 2) * 10); g.quadraticCurveTo(x + 22 + 16 * push, fy(x) - 20 - (i % 2) * 10, x + 44 + 34 * push, fy(x) - 14 - (i % 2) * 10); g.stroke(); }
  // wind streamers
  const wa = cl((t - B1 + 0.2) / 0.5); if (wa > 0) { g.save(); g.globalAlpha = wa * 0.4; g.strokeStyle = 'rgba(44,70,90,0.8)'; g.lineWidth = 2.4; g.setLineDash([6, 12]); g.lineDashOffset = -t * 60; g.beginPath(); for (let j = 0; j <= 200; j++) { const q = wind(j / 200, 0); j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.restore();
    for (let k = 0; k < 6; k++) { const head = ((t - B1) * 0.2 + k / 6) % 1, n = 34; for (let j = 0; j < n; j++) { const v0 = head - (j + 1) * 0.0075, v1 = head - j * 0.0075; if (v0 < 0) break; const a = wind(v0, k % 3), b2 = wind(v1, k % 3), f = 1 - j / n; if (Math.abs(a[0] - b2[0]) > 200) continue;
        g.globalAlpha = wa * Math.min(1, f * 1.6) * a[2] * Math.min(1, (1 - head) * 8); g.strokeStyle = '#fbfdfe'; g.lineWidth = 3 + 8 * f; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b2[0], b2[1]); g.stroke(); g.strokeStyle = 'rgba(44,70,90,0.9)'; g.lineWidth = 1.6 + 2.6 * f; g.beginPath(); g.moveTo(a[0], a[1] + 4 * f); g.lineTo(b2[0], b2[1] + 4 * f); g.stroke(); } }
    // dust lifted at the rim
    for (let i = 0; i < 8; i++) { const u = ((t * 0.5 + i / 8) % 1); g.globalAlpha = wa * Math.sin(PI * u) * 0.6; g.fillStyle = '#9a7440'; g.beginPath(); g.arc(120 + 150 * u + (i % 3) * 20, GY - 16 - 30 * Math.sin(PI * u) - (i % 2) * 14 + 60 * u * u, 3.5, 0, TAU); g.fill(); } }
  g.globalAlpha = 1;
  NBX.arrow(g, [[640, 1398], [800, 1410], [950, 1392]], cl((t - B2 - 0.5) / 0.6), { w: 10, head: 36 });
  NBX.tag(g, 'ഒരു പഠനം', 845, 1135, cl((t - D * 0.8) / 0.3), { size: 44 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.tag(g, 'കാറ്റ്', 270, 668, cl((t - B1 - 0.3) / 0.3), { size: 62, lineCol: 'accent' }); NBX.ticks(g, 3, 6, t); }); };
