// Reappraisal: the same racing heart, now wired to a lamp. Each beat sends a pulse down the line, the lamp lights, the marks go up.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 95 });
const ON = D * 0.4; S.cam([[0, 520, 1060, 1.02], [D, 550, 1040, 1.05]]);
const mid = S.layer(1);
mid.wash({ e: [760, 1040, 250, 250] }, NB.GOLD, 0.4, { t0: ON, dur: 1.2 });
const wire = [[330, 1100], [420, 1210], [560, 1240], [680, 1200], [752, 1130]];
mid.ink(0.2, 1.2, b => { b.curve(wire, { w: 6 }); b.line(-200, 1330, 1280, 1330, { w: 6 }); b.rect(700, 1250, 120, 80, { w: 6 }); });
let Ln; mid.ink(0.5, 1.4, b => { Ln = NBX.lantern(b, 760, 1250, 1.3); }, { pen: false });
mid.ink(ON + 0.6, ON + 1.4, b => { b.box(790, 800, 140, 180, { col: '#fbf7ee' }); b.rect(790, 800, 140, 180, { w: 5 }); for (let i = 0; i < 3; i++) b.scribble(808, 838 + i * 34, 100, { h: 3, w: 2.6 }); b.circle(860, 950, 20, { w: 4, col: 'accent' }); }, { pivot: [860, 890], bob: 5, hz: 0.4, ghost: 0, pen: false });
mid.live((g, t) => { NBX.heart(g, 260, 1040, 1.1, t, { bpm: 150, a: cl((t - 0.1) / 0.3) });
  const lit = NBX.eio(cl((t - ON) / 1.0)); for (let i = 0; i < 4; i++) { const u = ((t * 1.3 + i / 4) % 1), k = u * (wire.length - 1), j = Math.min(wire.length - 2, Math.floor(k)), q = k - j, a = cl((t - D * 0.2) / 0.3); g.globalAlpha = a; g.fillStyle = NB.style.accent; g.beginPath(); g.arc(NBX.mix(wire[j][0], wire[j + 1][0], q), NBX.mix(wire[j][1], wire[j + 1][1], q), 11, 0, 6.283); g.fill(); } g.globalAlpha = 1;
  NBX.flame(g, Ln.flame[0], Ln.flame[1] + 20, 2.2, t, { glow: 520, a: lit });
  NBX.arrow(g, [[900, 1100], [950, 1050], [935, 995]], cl((t - ON - 1.2) / 0.4), { w: 8, col: '#3f6a3a' });
  NBX.tag(g, 'ശത്രു', 260, 860, cl((t - 0.6) / 0.3) * (1 - cl((t - ON) / 0.3)), { size: 50 }); NBX.cross(g, 260, 850, 46, cl((t - ON + 0.4) / 0.25) * (1 - cl((t - ON - 0.2) / 0.2)), { w: 10 });
  NBX.tag(g, 'ഇന്ധനം', 260, 860, cl((t - ON - 0.1) / 0.3), { size: 56, lineCol: 'accent' }); NBX.tag(g, 'കൂടുതൽ മാർക്ക്', 760, 720, cl((t - ON - 1.4) / 0.3), { size: 46 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '2010', 250, 720, cl((t - 0.3) / 1.0), { size: 84, col: 'accent' }); NBX.ticks(g, 4, 6, t); }); };
