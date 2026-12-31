// HOOK · Object Hero: a huge stone-lined spiral pit in the desert, seen from above at an angle. Complete on frame 1; the camera sinks into it; water wakes at the bottom.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI, TAU = PI * 2;
const B1 = D * 0.395, B2 = D * 0.645, B3 = D * 0.863;
const CX = 540, CY = 1030, RX = 385, RY = 228, TURNS = 3.4, OCH = '#d9b676', SLATE = '#3f6b86';
// a point on the spiral ramp: u 0 (rim) -> 1 (water)
const sp = (u, dy = 0) => { const a = -2.2 + u * TURNS * TAU, k = 1 - 0.8 * u; return [CX + Math.cos(a) * RX * k, CY + 130 * u + Math.sin(a) * RY * k + dy * k, a, k]; };
const WX = CX, WY = CY + 130, WR = RX * 0.2;
const S = NBX.scene({ seed: 411 });
S.cam([[0, 540, 1010, 1.04], [B2, 540, 1000, 1.06], [D, 540, 990, 1.08]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [540, 1020, 620, 430] }, OCH, 0.36, { t0: -1, dur: 0.6, blur: 40 });
far.ridge(742, 46, 'rgba(170,128,70,0.26)', { seed: 14, t0: -1, dur: 0.5, freq: 260 });
// the pit: nested sand shades going down, the spiral ramp, masonry on the far wall, cobbles on the rim
mid.ink(-3, -0.2, b => {
  const shades = ['#e8cf9c', '#dfc088', '#d3af74', '#c59c60', '#b4884e', '#a0743f', '#8c6234'];
  shades.forEach((col, i) => { const u = i / 7.6, k = 1 - 0.8 * u; b.disc(CX, CY + 130 * u, RX * k, { col, L: 26 }, RY * k); });
  // shadow side (left / near wall) for depth
  for (let i = 0; i < 6; i++) { const u = (i + 0.3) / 7.6, k = 1 - 0.8 * u, p = []; for (let j = 0; j <= 12; j++) { const a = PI * 0.62 + j / 12 * PI * 0.72; p.push([CX + Math.cos(a) * RX * k, CY + 130 * u + Math.sin(a) * RY * k]); } const k2 = 1 - 0.8 * (u + 0.1); for (let j = 12; j >= 0; j--) { const a = PI * 0.62 + j / 12 * PI * 0.72; p.push([CX + Math.cos(a) * RX * k2, CY + 130 * (u + 0.1) + Math.sin(a) * RY * k2]); } b.fill(p, { col: 'rgba(70,48,26,0.2)', L: 14 }); }
  // far-wall masonry: a wall face under each ramp edge, with stone joints
  for (let i = 0; i < 150; i++) { const u = i / 150 * 0.93, [x, y, a, k] = sp(u); if (Math.sin(a) > 0.15) continue; const hgt = 34 * k + 6; if (i % 2 === 0) b.line(x, y + 3, x + (b.R() - .5) * 3, y + hgt, { w: 2.2, prof: 'flat', amp: .4, col: '#6b4a26' }); if (i % 3 === 0) { const [x2, y2] = sp(u + 1 / 150 * 1.6); b.line(x, y + hgt * (0.4 + 0.2 * (i % 2)), x2, y2 + hgt * (0.4 + 0.2 * (i % 2)), { w: 2, prof: 'flat', amp: .4, col: '#6b4a26' }); } }
  const pts = []; for (let i = 0; i <= 230; i++) { const q = sp(i / 230 * 0.95); pts.push([q[0], q[1]]); } b.poly(pts, { w: 6.5, amp: 1.2 });
  const low = []; for (let i = 0; i <= 230; i++) { const q = sp(i / 230 * 0.93); if (Math.sin(q[2]) <= 0.15) low.push([q[0], q[1] + 34 * q[3] + 6]); else if (low.length > 1) { b.poly(low.splice(0), { w: 3, prof: 'flat', amp: .8 }); } else low.length = 0; } if (low.length > 1) b.poly(low, { w: 3, prof: 'flat', amp: .8 });
  // rim: outline and river cobbles
  b.arc(CX, CY, RX + 6, -2.3, -2.3 + TAU * 1.01, { w: 7 }, RY + 4);
  for (let i = 0; i < 44; i++) { const a = i / 44 * TAU + 0.07 * Math.sin(i * 3), r = 1.05 + 0.035 * (i % 3), x = CX + Math.cos(a) * RX * r, y = CY + Math.sin(a) * RY * r, s = 11 + (i * 7 % 9); b.disc(x, y, s, { col: i % 4 ? '#cdbb9c' : '#a89474', L: 5 }, s * 0.62); b.arc(x, y, s, 0, TAU, { w: 2.4, prof: 'flat', amp: .5 }, s * 0.62); }
  // dark water at the bottom
  b.disc(WX, WY, WR, { col: '#274a61', L: 20 }, WR * 0.56); b.arc(WX, WY, WR, 0, TAU, { w: 5 }, WR * 0.56);
  // desert floor: stones, wind-scratches
  for (let i = 0; i < 16; i++) { const x = -60 + b.R() * 1200, y = (i % 2 ? 1330 : 770) + b.R() * 120; if (Math.hypot((x - CX) / (RX + 50), (y - CY) / (RY + 40)) < 1) continue; b.arc(x, y, 9 + b.R() * 10, PI, TAU, { w: 2.6, prof: 'flat', col: 'gray' }, 6); b.line(x + 26, y + 2, x + 60 + b.R() * 40, y + 2, { w: 2, prof: 'flat', col: 'pale' }); }
}, { pen: false });
mid.ink(-1, -0.2, b => { NBX.person(b, 790, 896, 62, { pose: 'stand' }); b.fill([[790, 896], [840, 906], [836, 912], [790, 902]], { col: 'rgba(40,30,20,0.35)', L: 6 }); }, { pen: false });
mid.live((g, t) => {
  // water wakes: it brightens, swells, ripples (B2)
  const w = NBX.eio(cl((t - B2) / 0.9)), r = WR * (0.9 + 0.5 * w);
  g.save(); g.globalAlpha = 0.35 + 0.65 * w; g.fillStyle = SLATE; g.beginPath(); g.ellipse(WX, WY, r, r * 0.56, 0, 0, TAU); g.fill();
  g.globalAlpha = 1; g.strokeStyle = 'rgba(245,250,252,0.8)'; g.lineCap = 'round'; g.lineWidth = 3.5;
  for (let i = 0; i < 3; i++) { const ph = (t * 0.45 + i / 3) % 1; g.globalAlpha = (0.25 + 0.75 * w) * (1 - ph); g.beginPath(); g.ellipse(WX, WY, r * (0.2 + 0.75 * ph), r * 0.56 * (0.2 + 0.75 * ph), 0, PI * 1.1, PI * 1.9); g.stroke(); }
  g.restore(); g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.beginPath(); g.ellipse(WX, WY, r, r * 0.56, 0, 0, TAU); g.stroke();
  // sand grains trickle down the ramp all the time
  for (let i = 0; i < 9; i++) { const u = ((t * 0.09 + i / 9) % 1) * 0.9, q = sp(u, 10); g.fillStyle = 'rgba(90,62,30,0.6)'; g.globalAlpha = Math.min(1, u * 12, (0.9 - u) * 10); g.beginPath(); g.arc(q[0], q[1], 4.5 * q[3] + 2, 0, TAU); g.fill(); }
  g.globalAlpha = 1;
  // drops jump from the water (B2)
  for (let i = 0; i < 6; i++) { const u = ((t - B2 - 0.5) * 0.9 + i / 6) % 1; if (t < B2 + 0.5) continue; const x = WX + (i - 2.5) * 22, y = WY - 90 * Math.sin(PI * u); g.fillStyle = SLATE; g.globalAlpha = Math.sin(PI * u); g.beginPath(); g.ellipse(x, y, 6, 9, 0, 0, TAU); g.fill(); }
  g.globalAlpha = 1;
  NBX.tag(g, 'ഇന്നും വെള്ളം', 700, 690, cl((t - B2 - 0.3) / 0.3), { to: [WX + 20, WY - 20], size: 54, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.birds(g, t, { n: 2, y: 660, s: 0.8, speed: 30, a: 0.6 });
  NBX.tag(g, 'ആയിരത്തിലധികം വർഷം', 400, 668, cl((t - B1) / 0.3) * (1 - cl((t - B2) / 0.3)), { size: 46 });
  NBX.write(g, '?', 850, 1420, cl((t - B3) / 0.3), { size: 220, font: 'Baloo, Inter', weight: 800, col: 'accent' });
  NBX.ticks(g, 0, 6, t);
}); };
