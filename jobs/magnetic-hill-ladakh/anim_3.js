// TWIST · first what the eye sees (road climbing, magnet in the hill). The magnet is struck out. Then a true level line is drawn
// and the whole picture swings to its real tilt: against the level line the road runs gently DOWN. The car was rolling downhill all along.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const A = -0.14, PV = [540, 1230], TM = D * 0.2, TL = D * 0.36, TR = D * 0.5, SW = 0.3;
const S = NBX.scene({ seed: 64, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1090, 1.08]]); S.shake(TM, 12, 0.35); S.shake(TR, 10, 0.5);
const th = t => { const u = t - TR; return u <= 0 ? 0 : SW * (1 - Math.exp(-3.2 * u) * Math.cos(6.5 * u)); };      // swing to the true tilt, with a settle
const WM = { pivot: PV, t1: 0, fn: t => ({ rot: th(t) }) };
const far = S.layer(1), mid = S.layer(1);
far.wash({ r: [-200, 900, 1500, 330] }, NB.BROWN, 0.26, { t0: 0, dur: 0.8, blur: 24, m: WM });
far.ink(-0.4, 0.8, b => { NBX.peaks(b, -320, 1400, 1180, { n: 5, h: 330 }); b.line(-320, 1180, 1400, 1180, { w: 3.5, prof: 'flat', col: 'gray' }); }, { ...WM, pen: false });
far.ink(0.3, 0.9, b => NBX.magnet(b, 830, 960, 0.8, { rot: -2.2, dash: true, col: 'accent' }), { pivot: PV, t1: 0, ghost: 0, pen: false, fn: t => ({ rot: th(t), a: 1 - cl((t - TM - 0.5) / 0.4) }) });
mid.ink(-0.4, 0.7, b => { b.push(PV[0], PV[1], 1, A); b.line(-700, 0, 700, 0, { w: 9 }); b.line(-700, 36, 700, 36, { w: 5, col: 'gray' }); for (let x = -660; x < 680; x += 92) b.line(x, 18, x + 44, 18, { w: 3.5, prof: 'flat', col: 'gray' }); b.pop(); }, WM);
const d = t => -330 + 520 * NBX.eio(cl((t - 0.4) / (D * 0.98)));
mid.ink(-0.3, 0.6, b => { b.push(PV[0], PV[1], 1, A); NBX.car(b, 0, -3, 0.9); b.pop(); }, { pivot: PV, t1: 0, boil: false, fn: t => ({ rot: th(t), dx: d(t) * Math.cos(A + th(t)), dy: d(t) * Math.sin(A + th(t)) }) });
mid.live((g, t) => {
  g.globalAlpha = 1 - cl((t - TM - 0.9) / 0.4); NBX.cross(g, 830, 950, 95, cl((t - TM) / 0.25), { w: 15 }); g.globalAlpha = 1; if (t < TM + 0.9) NBX.burst(g, 830, 950, 190, cl((t - TM) / 0.45), { n: 12 });
  const p = NBX.eio(cl((t - TL) / (TR - TL - 0.1)));                                      // the true level line, with a spirit-level vial
  if (p > 0) { g.save(); g.strokeStyle = NB.style.accent; g.lineWidth = 6; g.setLineDash([22, 14]); g.beginPath(); g.moveTo(-60, PV[1]); g.lineTo(-60 + 1200 * p, PV[1]); g.stroke(); g.setLineDash([]);
    const a = cl((t - TR + 0.2) / 0.3); if (a > 0) { g.globalAlpha = a; g.fillStyle = '#e9f0c8'; g.strokeStyle = NB.style.ink; g.lineWidth = 5; g.beginPath(); g.roundRect(120, PV[1] - 26, 190, 52, 26); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(215 + Math.sin(t * 2.2) * 5 * Math.exp(-(t - TR)), PV[1], 26, 16, 0, 0, 6.283); g.fill(); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(183, PV[1] - 26); g.lineTo(183, PV[1] + 26); g.moveTo(247, PV[1] - 26); g.lineTo(247, PV[1] + 26); g.stroke(); }
    g.restore(); }
  const ang = A + th(t); if (ang > 0.005) { g.save(); g.fillStyle = 'rgba(181,40,31,0.22)'; g.strokeStyle = NB.style.accent; g.lineWidth = 5; g.beginPath(); g.moveTo(PV[0], PV[1]); g.arc(PV[0], PV[1], 430, 0, ang); g.closePath(); g.fill(); g.beginPath(); g.arc(PV[0], PV[1], 430, 0, ang); g.stroke(); g.restore(); }
  NBX.tag(g, 'കണ്ണ് കാണുന്നത്: കയറ്റം', 400, 760, cl((t - 0.5) / 0.3) * (1 - cl((t - TR + 0.2) / 0.3)), { size: 46 });
  NBX.tag(g, 'ശരിക്കുള്ള ചരിവ്', 400, 760, cl((t - TR - 0.5) / 0.3), { size: 50 });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ഇറക്കം!', 330, 1415, t, D * 0.76, { size: 96, rot: -0.06 });
  NBX.ticks(g, 3, 6, t);
}); };
