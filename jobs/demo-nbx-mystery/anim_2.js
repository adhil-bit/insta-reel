// recipe "The Door": one object, one event in the same shot. The door creaks open (camera shake), bats leave, footprints appear.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 13, wipeIn: true, wipeOut: true, tone: ['#1f2a3a', 0.6] });
const T0 = D * 0.3; S.cam([[0, 540, 1050, 1.0], [T0, 540, 1050, 1.03], [D, 540, 1090, 1.15]]); S.shake(T0, 16, 0.5);
const wall = S.layer(0.8), mid = S.layer(1);
wall.ink(-1, -0.5, b => { for (let r = 0; r < 9; r++) for (let k = 0; k < 6; k++) { if (b.R() < 0.45) continue; const x = -60 + k * 210 + (r % 2) * 100, y = 660 + r * 78; b.line(x, y, x + 110 + b.R() * 60, y, { w: 3, col: 'pale', prof: 'flat' }); if (b.R() < 0.5) b.line(x, y, x, y + 74, { w: 3, col: 'pale', prof: 'flat' }); } });
mid.ink(-0.4, 0.8, b => { NBX.doorFrame(b, 430, 1350, 1.2); NBX.ground(b, -160, 1240, 1352, { tufts: 3, stones: 5 }); });
const step = { pivot: [790, 1350], fn: t => ({ dx: 24 * NBX.eout(cl((t - T0) / 0.3)), rot: 0.03 * NBX.eout(cl((t - T0) / 0.3)) }), t1: 0 };
let P; mid.ink(0.2, 1.2, b => { P = NBX.person(b, 790, 1350, 340, { pose: 'carry', flip: true }); NBX.lantern(b, P.hand[0], P.hand[1] + 70, 0.36); }, step);
mid.live((g, t) => NBX.flame(g, P.hand[0], P.hand[1] + 48, 0.66, t, { glow: 380, a: cl((t - 0.9) / 0.4) }), step);
mid.live((g, t) => {
  const u = cl((t - T0) / 0.55), open = 0.62 * NBX.eout(u) + (u >= 1 ? 0.03 * Math.sin((t - T0) * 2.2) : 0);
  NBX.doorLeaf(g, 430, 1350, 264, 480, open, { light: false });
  NBX.eyes(g, 470, 1090, 1.5, t, { a: cl((t - T0 - 1.6) / 0.4) * 0.9 });
  const ba = cl((t - T0) / 0.2) * cl(1 - (t - T0 - 1.5) / 0.6); if (ba > 0) NBX.birds(g, (t - T0) * 3.2, { bat: true, n: 6, y: 860, speed: 150, s: 1.3, a: ba, x0: 380 });
  NBX.footprints(g, [[720, 1428], [620, 1436], [530, 1418], [468, 1376]], cl((t - D * 0.52) / (D * 0.26)), { n: 7, s: 0.95, shrink: 0.35 });
  NBX.tag(g, 'കാൽപ്പാടുകൾ', 300, 1250, cl((t - D * 0.78) / 0.3), { to: [520, 1410], size: 44, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };
