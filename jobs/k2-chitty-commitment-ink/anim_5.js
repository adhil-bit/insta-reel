// Closing question: an open chitty passbook, instalments ticked off row by row, the very first row ringed in red; replies start typing.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 316 });
const B1 = D * 0.723;
S.cam([[0, 500, 1010, 1.14], [D, 540, 1000, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [470, 1010, 400, 300] }, NB.GOLD, 0.24, { t0: -0.5, dur: 0.8 }); far.wash({ e: [880, 1220, 160, 130] }, '#8fa07a', 0.24, { t0: 0, dur: 0.8 });
const X0 = 110, X1 = 790, YT = 790, YB = 1250, XM = 450;
mid.ink(-1.4, 0.2, b => { b.fill([[X0 - 14, YT + 16], [X1 + 14, YT + 16], [X1 + 14, YB + 16], [X0 - 14, YB + 16]], { col: '#55708a', L: 60 });
  b.fill([[X0, YT], [XM, YT + 14], [XM, YB + 6], [X0, YB]], { col: '#fbf7ee', L: 40 }); b.fill([[XM, YT + 14], [X1, YT], [X1, YB], [XM, YB + 6]], { col: '#f6f0e0', L: 40 });
  b.poly([[X0, YT], [XM, YT + 14], [X1, YT], [X1, YB], [XM, YB + 6], [X0, YB], [X0, YT]], { w: 7 }); b.line(XM, YT + 14, XM, YB + 6, { w: 4 }); b.poly([[X0 - 14, YT + 16], [X0 - 14, YB + 16], [X1 + 14, YB + 16], [X1 + 14, YT + 16]], { w: 5 });
  b.box(X0 + 30, YT + 40, 250, 46, { col: '#8fa07a', a: 0.8, L: 16 }); b.text('₹', X0 + 60, YT + 76, { size: 38, font: 'Inter', weight: '800', L: 6 }); b.scribble(X0 + 100, YT + 64, 150, { col: 'paper' });
  for (let i = 0; i < 5; i++) { b.scribble(X0 + 34, YT + 140 + i * 62, 120 + (i % 2) * 40, { col: 'gray' }); b.line(X0 + 30, YT + 162 + i * 62, XM - 30, YT + 160 + i * 62, { w: 2, prof: 'flat', col: 'pale' }); }
  for (let i = 0; i < 6; i++) { b.line(XM + 30, YT + 100 + i * 62, X1 - 30, YT + 96 + i * 62, { w: 2, prof: 'flat', col: 'pale' }); b.scribble(XM + 36, YT + 80 + i * 62, 90, { col: 'gray' }); b.rect(X1 - 96, YT + 50 + i * 62, 40, 40, { w: 3, prof: 'flat' }); }
});
mid.ink(-0.6, 0.4, b => { NBX.coins(b, 890, 1290, 0.95, { n: 5 }); NBX.coins(b, 960, 1300, 0.8, { n: 3, sym: '' }); });
mid.live((g, t) => { g.strokeStyle = '#2f6b3a'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < 6; i++) { const u = cl((t - 0.1 - i * 0.22) / 0.2); if (u <= 0) continue; const x = X1 - 90, y = YT + 72 + i * 62; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 12 * Math.min(1, u * 2), y + 14 * Math.min(1, u * 2)); if (u > 0.5) g.lineTo(x + 12 + 26 * (u - 0.5) * 2, y + 14 - 40 * (u - 0.5) * 2); g.stroke(); }
  NBX.ring(g, 620, YT + 68, 190, 48, cl((t - 0.9) / 0.5), { w: 8 });
  NBX.bubbles(g, [{ x: 600, y: 660, w: 150, h: 84, t0: B1 - 0.5, side: 'r', text: '?', size: 54 }, { x: 800, y: 730, w: 190, h: 78, t0: B1, typing: true }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 5, 6, t); }); };
