// A red line is ruled down the page: old crossed-out days stay grey on the left, a clean chapter opens on the right, and a stair begins with one small lit step.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 105 });
const LN = D * 0.2, ST = D * 0.5; S.cam([[0, 440, 1050, 1.04], [ST, 560, 1050, 1.04], [D, 620, 1090, 1.1]]);
const mid = S.layer(1);
mid.ink(-0.5, 0.8, b => { for (let i = 0; i < 6; i++) { const x = 90 + (i % 3) * 110, y = 880 + Math.floor(i / 3) * 120; b.rect(x, y, 84, 84, { w: 5, col: 'gray' }); b.line(x + 14, y + 14, x + 70, y + 70, { w: 6, col: 'gray' }); b.line(x + 70, y + 14, x + 14, y + 70, { w: 6, col: 'gray' }); } }, { fn: t => ({ a: 1 - 0.55 * cl((t - LN - 0.5) / 0.6) }), pen: false });
mid.wash({ r: [470, 760, 520, 660] }, NB.GOLD, 0.2, { t0: LN + 0.4, dur: 1 });
const steps = [[520, 1380], [520, 1310], [640, 1310], [640, 1220], [760, 1220], [760, 1110], [880, 1110], [880, 980], [1100, 980]];
mid.ink(ST - 0.4, ST + 0.8, b => { b.poly(steps, { w: 8 }); b.line(-200, 1382, 520, 1382, { w: 6 }); }, { ghost: 0.12 });
mid.live((g, t) => { const p = NBX.eio(cl((t - LN) / 0.5)); if (p > 0) { g.strokeStyle = NB.style.accent; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(440, 740); g.lineTo(440, 740 + 660 * p); g.stroke(); }
  const a = cl((t - ST - 0.7) / 0.4); if (a > 0) { g.fillStyle = `rgba(217,162,58,${0.75 * a * (0.8 + 0.2 * Math.sin(t * 4))})`; g.fillRect(522, 1312, 116, 68); NB.glow(g, 580, 1300, 150, 'rgba(240,190,90,0.6)', a); }
  NBX.footprints(g, [[260, 1420], [420, 1410], [560, 1300]], cl((t - ST - 0.2) / 1.2), { n: 4, s: 1.1, col: 'accent' });
  const u = NBX.eout(cl((t - ST - 1.1) / 0.5)); if (u > 0) { g.globalAlpha = u; NBX.now(g, b => NBX.person(b, 580, 1310 - 30 * (1 - u), 190, { pose: 'walk', kind: 'pants' }), 4); g.globalAlpha = 1; }
  NBX.tag(g, 'പഴയ തോൽവികൾ', 250, 800, cl((t - 0.4) / 0.3) * (1 - cl((t - ST) / 0.5)), { size: 42 }); NBX.tag(g, 'പുതിയ അധ്യായം', 730, 800, cl((t - LN - 0.5) / 0.3), { size: 50, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'ഒരു ചെറിയ പടി', 330, 960, t, ST + 1.6, { size: 60, rot: -0.06 }); NBX.ticks(g, 4, 6, t); }); };
