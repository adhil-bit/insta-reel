// Uncle forwards. Aunty forwards. Red messages fly off both phones; the little "is it true?" bubble pops up and gets brushed aside.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 202 });
S.cam([[0, 540, 1060, 1.0], [D, 540, 1050, 1.05]]);
const back = S.layer(0.7), mid = S.layer(1);
NBX.backdrop(back, '#f3e2b8', '#c98f6a', 1380, { top: 640, bottom: 1470, t0: 0 });
back.ink(-0.3, 0.8, b => { b.box(430, 760, 220, 150, { col: '#8fc4d8' }); b.rect(430, 760, 220, 150, { w: 7 }); b.line(540, 760, 540, 910, { w: 3, prof: 'flat' }); b.line(430, 835, 650, 835, { w: 3, prof: 'flat' }); b.line(-200, 1380, 1280, 1380, { w: 6 }); }, { pen: false });
const T1 = 0.9, T2 = D * 0.38, TQ = D * 0.66;
mid.live((g, t) => { const u = NBX.pal(g, 300, 1380, 330, t, { pose: 'phone', mood: 0.5, shirt: '#3d6b8c', bottom: 'mundu', hair: 'grey', glasses: true }); NBX.miniPhone(g, u.hand[0] + 6, u.hand[1] - 34, 0.7, { col: '#2a9d8f', msg: '#c2412d' });
  const a = NBX.pal(g, 780, 1380, 320, t + 1, { pose: 'phone', mood: 0.6, shirt: '#d9a23a', bottom: 'sari', bottomCol: '#7a3a8a', hair: 'bun', flip: true, a: cl((t - T2 + 0.5) / 0.3) }); if (t > T2 - 0.5) NBX.miniPhone(g, a.hand[0] - 6, a.hand[1] - 34, 0.7, { col: '#c2412d', msg: '#c2412d', a: cl((t - T2 + 0.5) / 0.3) });
  for (let i = 0; i < 5; i++) { const ph = ((t - T1) * 0.7 + i / 5) % 1; if (t > T1) NBX.envelope(g, u.hand[0] + 40 + ph * 300, u.hand[1] - 60 - 320 * ph + 60 * Math.sin(ph * 6 + i), 0.9, { rot: -0.8, a: Math.sin(Math.PI * ph) });
    const p2 = ((t - T2) * 0.7 + i / 5) % 1; if (t > T2) NBX.envelope(g, a.hand[0] - 40 - p2 * 300, a.hand[1] - 60 - 320 * p2 + 60 * Math.sin(p2 * 6 + i), 0.9, { rot: -2.3, a: Math.sin(Math.PI * p2) }); }
  NBX.tag(g, 'അമ്മാവൻ', 300, 1432, cl((t - 0.4) / 0.3), { size: 40, free: true }); NBX.tag(g, 'ആന്റി', 780, 1432, cl((t - T2) / 0.3), { size: 40, free: true });
  const q = cl((t - TQ) / 0.3), out = cl((t - TQ - 1.0) / 0.4); g.globalAlpha = 1 - 0.6 * out; NBX.bubbles(g, [{ x: 400, y: 1010, w: 280, h: 84, t0: TQ, text: 'ഇത് സത്യമാണോ?', size: 34 }], t); if (q > 0) NBX.cross(g, 540, 1052, 60, cl((t - TQ - 0.7) / 0.25), { w: 12 }); g.globalAlpha = 1; });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'ആരും ചോദിച്ചില്ല', 540, 690, t, TQ + 1.1, { size: 64, rot: -0.05 }); NBX.ticks(g, 1, 6, t); }); };
