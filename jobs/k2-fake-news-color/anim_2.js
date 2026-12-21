// Next day: two phones. The red rumour keeps sending planes and its counter climbs; the green correction sits still at zero with a cobweb.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 203, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1050, 1.05]]);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ r: [120, 700, 400, 760] }, '#f2b8a0', 0.7, { t0: -1, dur: 0.5, blur: 26, flat: true }); back.wash({ r: [560, 700, 400, 760] }, '#b9dcc0', 0.7, { t0: -1, dur: 0.5, blur: 26, flat: true });
mid.ink(-0.5, 0.7, b => NBX.phone(b, 320, 1100, 0.62, { body: '#c2412d' }), { pivot: [320, 1100], fn: t => ({ rot: 0.03 * Math.sin(t * 40) * (Math.sin(t * 4) > 0 ? 1 : 0) }) });
mid.ink(0.5, 1.4, b => NBX.phone(b, 760, 1100, 0.62, { body: '#5a8f5a' }), { pivot: [760, 1100], breathe: 0.004, hz: 0.3 });
mid.ink(D * 0.5, D * 0.62, b => { for (let i = 0; i < 5; i++) b.line(850, 890, 850 + 90 * Math.cos(0.3 + i * 0.3), 890 + 90 * Math.sin(0.3 + i * 0.3), { w: 2, prof: 'flat', col: 'gray' }); for (const r of [30, 55, 80]) b.arc(850, 890, r, 0.3, 1.5, { w: 2, prof: 'flat', col: 'gray' }); }, { ghost: 0, pen: false });
mid.live((g, t) => { NBX.bubbles(g, [{ x: 236, y: 960, w: 168, h: 90, t0: 0.4, text: 'നിരോധനം!', size: 26, col: '#f7c9bd' }, { x: 676, y: 960, w: 168, h: 90, t0: 1.3, text: 'അത് വ്യാജം', size: 26, col: '#dcebd0' }], t);
  for (let i = 0; i < 6; i++) { const ph = (t * 0.6 + i / 6) % 1, an = -2.6 + i * 0.42; NBX.envelope(g, 320 + Math.cos(an) * (120 + ph * 190), 1000 + Math.sin(an) * (120 + ph * 190), 0.8, { rot: an, a: Math.sin(Math.PI * ph) * cl((t - 0.8) / 0.4) }); }
  NBX.face(g, 760, 1215, 44, -0.6, t, { a: cl((t - D * 0.5) / 0.3) });
  NBX.tag(g, 'പിറ്റേന്ന്', 540, 740, cl((t - 0.3) / 0.3), { size: 48 }); NBX.tag(g, 'തിരുത്ത്', 760, 840, cl((t - 1.4) / 0.3), { size: 42 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.roll(g, '50', 320, 1420, cl((t - 0.8) / (D * 0.5)), { size: 110, col: 'accent' }); NBX.roll(g, '0', 760, 1420, cl((t - 1.8) / 0.6), { size: 110, col: '#3f6a3a' });
  NBX.ticks(g, 2, 6, t);
}); };
