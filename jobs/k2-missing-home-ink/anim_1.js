// At home: a barred window with rain, a bulb that goes out, a covered plate on the table, and the list of complaints written line by line.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const SL = '#5f7f95', B1 = D * 0.413, BC = D * 0.57, BA = D * 0.7, B2 = D * 0.846;
const S = NBX.scene({ seed: 312 });
S.cam([[0, 550, 1105, 0.94], [D, 566, 1112, 0.955]]);
const far = S.layer(0.6), mid = S.layer(1);
function rainIn(g, t, x0, x1, y0, y1, n, col, a, seed) { const R = NBX.rng(seed); g.save(); g.strokeStyle = col; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const v = .6 + R() * .8, px = x0 + R() * (x1 - x0), ph = (R() + t * 1.6 * v) % 1, y = y0 + ph * (y1 - y0), x = px - ph * 40; g.globalAlpha = a * (.4 + .4 * v); g.lineWidth = 2 + 1.8 * v; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6 * v, y + 44 * v); g.stroke(); } g.restore(); }
const on = t => t < BC ? 1 : t < BC + 0.45 ? (Math.sin(t * 55) > 0 ? 0.75 : 0.12) : 0;
far.wash({ r: [100, 740, 320, 380] }, SL, 0.42, { t0: -0.5, dur: 0.6, blur: 10 });
far.live((g, t) => { g.save(); g.beginPath(); g.rect(104, 744, 312, 372); g.clip(); rainIn(g, t, 100, 470, 700, 1130, 14 + Math.round(22 * cl((t - B1) / 0.5)), '#3f5f78', 1, 6); g.restore(); });
mid.live((g, t) => { const a = on(t); if (a <= 0) return; const gr = g.createRadialGradient(535, 872, 10, 535, 872, 330); gr.addColorStop(0, `rgba(238,186,80,${0.62 * a})`); gr.addColorStop(1, 'rgba(238,186,80,0)'); g.fillStyle = gr; g.fillRect(180, 540, 720, 680); });
mid.ink(-1.1, 0.25, b => { b.rect(104, 744, 312, 372, { w: 11 }); for (const x of [166, 229, 291, 354]) b.line(x, 750, x, 1110, { w: 7, prof: 'flat' }); b.line(110, 930, 410, 930, { w: 5, prof: 'flat' });
  b.box(80, 1116, 360, 20, { L: 30 }); b.line(100, 1150, 100, 1470, { w: 3, col: 'pale', prof: 'flat' }); }, { pen: false });
mid.ink(-0.8, 0.15, b => { b.line(535, 640, 535, 808, { w: 3.5, prof: 'flat' }); b.box(520, 806, 30, 30, { L: 12 }); b.disc(535, 874, 40, { col: '#f7f1df', L: 20 }); b.circle(535, 874, 40, { w: 5 }); b.curve([[520, 846], [524, 872], [530, 862], [536, 878], [542, 862], [548, 872], [550, 846]], { w: 2.6, prof: 'flat', amp: .3 }); }, { pivot: [535, 640], sway: 0.012, hz: 0.5, pen: false });
mid.ink(-0.9, 0.1, b => { b.fill([[636, 694], [1016, 688], [1020, 1034], [632, 1040]], { col: '#fbf7ee', L: 50 }); b.poly([[636, 694], [1016, 688], [1020, 1034], [632, 1040], [636, 694]], { w: 4 }); b.disc(826, 706, 12, { col: 'accent', L: 8 });
  b.text('പരാതി', 826, 782, { size: 56, font: 'Baloo, Noto', weight: '800', L: 30 }); b.line(672, 806, 984, 802, { w: 3.5, prof: 'flat' }); }, { pivot: [826, 700], sway: 0.006, hz: 0.3, pen: false });
mid.ink(-0.5, 0.8, b => { b.fill([[430, 1296], [1120, 1296], [1140, 1330], [406, 1330]], { col: '#b58a55', L: 60 }); b.poly([[430, 1296], [1120, 1296]], { w: 6 }); b.poly([[406, 1330], [1140, 1330]], { w: 7 }); b.line(430, 1296, 406, 1330, { w: 6 });
  b.box(424, 1330, 700, 26, { col: '#8c6a40', L: 30 }); b.line(424, 1358, 1124, 1358, { w: 4, prof: 'flat' }); b.line(470, 1360, 462, 1480, { w: 16, prof: 'flat' });
  b.disc(740, 1296, 180, { col: '#d9d5cb', L: 30 }, 20); b.arc(740, 1296, 180, 0, 6.3, { w: 5 }, 20);                                              // plate
  const lid = [[-156, -8], [-140, -40], [-92, -66], [92, -66], [140, -40], [156, -8]].map(p => [740 + p[0], 1296 + p[1]]); b.fill(lid, { col: '#ebe7dc', L: 40 }); b.curve(lid, { w: 6 }); b.line(584, 1288, 896, 1288, { w: 5 });
  b.box(700, 1218, 80, 14, { col: '#ebe7dc', L: 8 }); b.rect(700, 1218, 80, 14, { w: 4 }); b.curve([[620, 1262], [650, 1244], [700, 1238]], { w: 2.6, col: 'gray', prof: 'flat' });
  b.fill([[940, 1206], [1010, 1206], [1002, 1298], [948, 1298]], { col: '#cfcbc1', L: 20 }); b.poly([[940, 1206], [948, 1298], [1002, 1298], [1010, 1206]], { w: 5 }); b.arc(975, 1206, 35, 0, 6.3, { w: 4 }, 8); });
mid.ink(0.2, 1.1, b => { b.curve([[196, 1196], [250, 1330], [300, 1462]], { w: 30, prof: 'tip' }); b.curve([[196, 1196], [186, 1168], [160, 1160], [146, 1182]], { w: 8 }); b.line(262, 1290, 236, 1300, { w: 3, col: 'paper', prof: 'flat' }); }, { pen: false });
mid.live((g, t) => { for (let i = 0; i < 2; i++) { const ph = (t * 0.8 + i / 2) % 1; g.save(); g.globalAlpha = Math.min(1, ph * 6, (1 - ph) * 6); g.fillStyle = '#4f7896'; g.beginPath(); g.ellipse(236 + i * 26, 1330 + ph * 120, 5, 9, 0, 0, 6.3); g.fill(); g.restore(); }
  const F = { font: 'Baloo, Noto', weight: 700, align: 'left' }; NBX.write(g, 'മഴ', 668, 872, cl((t - B1) / 0.35), { size: 50, ...F }); NBX.write(g, 'കറന്റ് പോകൽ', 668, 942, cl((t - BC) / 0.5), { size: 46, ...F }); NBX.write(g, 'അമ്മയുടെ ചോദ്യം', 672, 1010, cl((t - BA) / 0.5), { size: 33, ...F, col: 'accent' });
  NBX.ring(g, 258, 930, 196, 232, cl((t - B1 - 0.1) / 0.5), { w: 7 });
  NBX.steam(g, 700, 1206, 1.1, t, { a: cl((t - BA) / 0.5) }); NBX.steam(g, 790, 1206, 0.9, t + 1.3, { a: cl((t - BA - 0.2) / 0.5) });
  NBX.bubbles(g, [{ x: 620, y: 1070, w: 340, h: 104, t0: B2 - 0.25, side: 'r', text: 'നീ കഴിച്ചോ?', size: 54, col: '#fbf7ee' }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const d = 1 - on(t); if (d > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(120,118,128,${0.2 * d})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  NBX.ticks(g, 1, 6, t);
}); };
