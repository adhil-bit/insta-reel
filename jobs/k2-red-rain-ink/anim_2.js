// The theory: a meteor crosses, strange round cells fall out of it; newspaper clippings pop up one after another and the story rings out over a crowd.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 83, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1010, 1.0], [D, 540, 1040, 1.04]]);
const back = S.layer(0.5), mid = S.layer(1);
back.live((g, t) => { for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(60,50,40,${0.25 + 0.25 * Math.sin(t * 2 + i)})`; g.beginPath(); g.arc(60 + (i * 197) % 980, 630 + (i * 83) % 200, 3, 0, 6.283); g.fill(); } });
back.ink(0.3, 1.2, b => NBX.crowd(b, -40, 1120, 1450, 8, 220, { col: 'gray' }), { pivot: [540, 1450], bob: 5, hz: 0.5, pen: false });
mid.live((g, t) => { const u = (t * 0.22) % 1, x = 1150 - 1300 * u, y = 640 + 230 * u; NBX.meteor(g, x, y, Math.atan2(230, -1300), 0.9, t);
  for (let i = 0; i < 9; i++) { const ph = ((t * 0.3 + i * 0.13) % 1), cx = 150 + ((i * 211) % 800), cy = 760 + ph * 380, a = Math.sin(Math.PI * ph) * cl((t - 0.5) / 0.5); g.globalAlpha = a; g.fillStyle = 'rgba(194,40,31,0.8)'; g.strokeStyle = '#2b2420'; g.lineWidth = 3.5; g.beginPath(); g.arc(cx, cy, 20 + (i % 3) * 5, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#fbf7ee'; g.beginPath(); g.arc(cx - 6, cy - 6, 6, 0, 6.283); g.fill(); } g.globalAlpha = 1;
  const T0 = D * 0.36; NB.clipping(g, 'അന്യഗ്രഹ കോശങ്ങൾ?', 3, 370, 1010, 420, NBX.back(cl((t - T0) / 0.3)) > 0 ? cl((t - T0) / 0.2) : 0, -0.06);
  NB.clipping(g, 'ഉൽക്കയിൽ നിന്ന്?', 3, 690, 1150, 400, cl((t - T0 - 0.6) / 0.2), 0.05); NB.clipping(g, 'ചുവന്ന മഴ: രഹസ്യം', 2, 470, 1290, 420, cl((t - T0 - 1.2) / 0.2), -0.03);
  NBX.pulse(g, 540, 1130, 520, t, { a: cl((t - T0 - 1.2) / 0.5) * 0.7, n: 3, speed: 0.5, squash: 0.55 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ലോകം മുഴുവൻ', 560, 800, t, D * 0.74, { size: 70, rot: 0.06 });
  NBX.ticks(g, 2, 6, t);
}); };
