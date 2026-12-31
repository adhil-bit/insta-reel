// Closing: evening at the arched doorway. One small figure stands before the huge rock; a word goes in as a blank speech bubble and comes back out three times, smaller and smaller. What would you call out?
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.739, GY = 1392, AX = 690;
const TOP = [[-260, 1130], [0, 1010], [300, 930], [640, 900], [940, 925], [1160, 990], [1340, 1080]];
const arch = (hw, top, n = 14) => { const p = [[AX - hw, GY]]; for (let i = 0; i <= n; i++) { const a = PI + PI * i / n; p.push([AX + Math.cos(a) * hw, top + hw * 1.15 + Math.sin(a) * hw * 1.15]); } p.push([AX + hw, GY]); return p; };
const S = NBX.scene({ seed: 416, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 600, 1075, 1.1], [B1, 560, 1070, 1.03], [D, 548, 1060, 1.0]]);
const sky = S.layer(0.2), mid = S.layer(1);
sky.wash({ e: [250, 860, 250, 190] }, NB.GOLD, 0.34, { t0: -1, dur: 0.6, blur: 30, m: { breathe: 0.03, hz: 0.3 } }); sky.wash({ e: [800, 760, 320, 110] }, '#8a7fa0', 0.16, { t0: -1, dur: 0.6, blur: 30 });
sky.live((g, t) => NBX.birds(g, t, { n: 4, y: 720, speed: 28, x0: 300, s: 0.8 }));
mid.wash({ e: [540, GY + 40, 700, 50] }, '#b9a06a', 0.4, { t0: -1, dur: 0.5 });
mid.ink(-2.4, -0.1, b => {
  b.fill([...TOP, [1340, GY], [-260, GY]], { col: '#9aa0a6', L: 160 });
  b.fill([[0, 1016], [300, 936], [640, 906], [940, 931], [1160, 996], [1000, 990], [640, 960], [300, 990], [40, 1070]], { col: '#e3d2b0', a: 0.7, L: 40 });
  b.fill([[-260, 1290], [1340, 1290], [1340, GY], [-260, GY]], { col: '#5d6470', a: 0.3, L: 40 });
  b.curve(TOP, { w: 9 });
  b.curve([[80, 1100], [240, 1060], [360, 1130], [420, 1300]], { w: 3, col: 'gray', prof: 'flat' }); b.curve([[960, 990], [1000, 1120], [1100, 1200], [1180, 1330]], { w: 3, col: 'gray', prof: 'flat' });
  b.hatch(-60, 1010, 1260, 370, 70, { dx: 5, dy: 3, col: 'gray', w: 3 }); b.hatch(-60, 1310, 420, 70, 9, { dx: 16, dy: 9, col: 'gray', w: 2.6 }); b.hatch(900, 1310, 360, 70, 9, { dx: -16, dy: 9, col: 'gray', w: 2.6 });
  // the arched doorway: plain curved bands cut into the rock, side posts, the dark opening
  const a0 = arch(170, 1010), a1 = arch(136, 1048), a2 = arch(98, 1092), a3 = [[AX - 66, GY], [AX - 58, 1150], [AX + 58, 1150], [AX + 66, GY]];
  b.fill(a0, { col: '#858b92', L: 60 }); b.fill(a1, { col: '#737980', L: 50 }); b.fill(a2, { col: '#62676e', L: 40 }); b.fill(a3, { L: 60 });
  b.poly(a0, { w: 7 }); b.poly(a1, { w: 4.5 }); b.poly(a2, { w: 4 }); b.poly(a3, { w: 3.5 });
  for (let i = 0; i < 9; i++) { const a = PI + PI * (i + 0.5) / 9; b.line(AX + Math.cos(a) * 140, 1010 + 196 + Math.sin(a) * 161, AX + Math.cos(a) * 166, 1010 + 196 + Math.sin(a) * 191, { w: 3, prof: 'flat' }); }
  b.box(AX - 190, GY - 2, 380, 18, { col: '#bdb8ac', L: 20 }); b.rect(AX - 190, GY - 2, 380, 18, { w: 5 });
  NBX.ground(b, -260, AX - 192, GY + 2, { tufts: 5, stones: 3 }); NBX.ground(b, AX + 192, 1340, GY + 2, { tufts: 3, stones: 2 });
  for (const [x, r] of [[60, 34], [104, 22], [1000, 28]]) { b.disc(x, GY - r * 0.7, r, { col: '#7d8f62', a: 0.9, L: 10 }, r * 0.8); b.arc(x, GY - r * 0.7, r, 3.3, 6.2, { w: 3.5 }, r * 0.8); }
}, { pen: false });
mid.ink(-0.6, 0.25, b => NBX.person(b, 330, GY + 4, 250, { pose: 'point' }), { pivot: [330, GY], breathe: 0.008, hz: 0.4 });
mid.ink(0.2, 1.0, b => { b.curve([[250, GY + 18], [330, GY + 26], [420, GY + 20]], { w: 3, col: 'gray', prof: 'flat' }); for (const x of [480, 530]) for (const d of [-8, 0, 8]) b.curve([[x + d * 0.4, GY + 2], [x + d, GY - 22], [x + d * 1.8, GY - 36]], { w: 3, prof: 'tip', amp: 0.5 }); });
mid.live((g, t) => {
  // the call: a blank bubble leaves the figure and slides into the dark
  const T0 = D * 0.12, u = NBX.eio(cl((t - T0 - 0.5) / 0.7)), a0 = cl((t - T0) / 0.25) * (1 - cl((u - 0.75) / 0.25));
  if (a0 > 0) { g.save(); g.globalAlpha = a0; const s = 1 - 0.55 * u; g.translate(NBX.mix(400, AX - 40, u), NBX.mix(1050, 1230, u)); g.scale(s, s); NBX.bubbles(g, [{ x: 0, y: 0, w: 170, h: 84, t0: T0, side: 'l' }], t); g.restore(); }
  // ...and the rock answers, again and again
  const E = [[AX + 40, 1100, 1.0, 0.34], [AX + 120, 1000, 0.8, 0.46], [AX + 190, 922, 0.62, 0.58]];
  E.forEach(([x, y, s, f], i) => { const t0 = D * f, k = cl((t - t0) / 0.5), e = NBX.eout(k); if (k <= 0) return; g.save(); g.globalAlpha = (1 - i * 0.22); g.translate(NBX.mix(AX, x, e), NBX.mix(1260, y, e) + Math.sin(t * 2 + i) * 5); g.scale(s * (0.4 + 0.6 * e), s * (0.4 + 0.6 * e)); NBX.bubbles(g, [{ x: 0, y: 0, w: 190, h: 88, t0: t0, side: 'l', typing: true, col: i ? '#f4ecd8' : '#ffffff' }], t); g.restore(); });
  for (let i = 0; i < 3; i++) { const ph = ((t * 0.5 + i / 3) % 1), a = cl((t - D * 0.3) / 0.4); g.strokeStyle = `rgba(194,65,45,${0.7 * a * (1 - ph)})`; g.lineWidth = 6 * (1 - ph * 0.5); g.beginPath(); g.ellipse(AX, 1270, 70 + 150 * ph, (70 + 150 * ph) * 1.2, 0, PI * 1.08, PI * 1.92); g.stroke(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'ആദ്യം എന്ത് വാക്ക്?', 470, 760, cl((t - 0.2) / 0.7), { size: 66, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 470 - w / 2, 786, w, cl((t - 0.8) / 0.5));
  NBX.bubbles(g, [{ x: 150, y: 890, w: 210, h: 80, t0: B1, side: 'l', typing: true }, { x: 230, y: 985, w: 170, h: 72, t0: B1 + 0.35, side: 'l', typing: true, col: '#dcebd0' }], t);
  NBX.ticks(g, 5, 6, t);
}); };
