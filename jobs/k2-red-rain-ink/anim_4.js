// Occam's razor: a tangled, exciting explanation hangs between the question and the answer. The razor swings, the tangle drops away, one straight line is left.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 85 });
const CUT = D * 0.48; S.cam([[0, 540, 1020, 1.0], [D, 540, 1040, 1.08]]); S.shake(CUT, 14, 0.4);
const mid = S.layer(1);
mid.wash({ e: [540, 960, 420, 230] }, NB.GOLD, 0.2, { t0: 0, dur: 1 });
const fall = { pivot: [540, 950], t1: 0, ghost: 0.08, fn: t => { const u = cl((t - CUT) / 0.9); return { dy: 520 * u * u, rot: 0.25 * u, a: 1 - u }; } };
mid.ink(0.1, D * 0.3, b => { const p = []; for (let i = 0; i <= 90; i++) { const u = i / 90; p.push([190 + 700 * u + Math.sin(u * 37) * 110 * Math.sin(Math.PI * u), 950 + Math.cos(u * 29) * 170 * Math.sin(Math.PI * u) + Math.sin(u * 53) * 50]); } b.curve(p, { w: 6 });
  b.circle(430, 860, 34, { w: 5 }); b.disc(430, 860, 12, {}); b.curve([[610, 1060], [650, 1010], [700, 1050], [660, 1090]], { w: 5 }); b.text('?', 560, 900, { size: 90, font: 'Baloo', weight: '800' }); b.text('?', 700, 960, { size: 60, font: 'Baloo', weight: '800' }); }, fall);
mid.ink(-0.3, 0.4, b => { b.disc(170, 950, 22, { col: 'accent' }); b.disc(910, 950, 22, { col: '#4c6a44' }); }, { pen: false });
mid.live((g, t) => { const p = NBX.eio(cl((t - CUT - 0.5) / 0.6)); if (p > 0) { g.strokeStyle = NB.style.accent; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(170, 950); g.lineTo(170 + 740 * p, 950); g.stroke(); }
  const sw = NBX.eio(cl((t - CUT + 0.35) / 0.4)), ang = -1.1 + 1.9 * sw - (t > CUT ? 2.1 * NBX.eio(cl((t - CUT - 0.25) / 0.7)) : 0), a = cl((t - D * 0.26) / 0.3); if (a > 0) { g.save(); g.globalAlpha = a * (1 - cl((t - CUT - 1.3) / 0.5) * 0.0); g.translate(540, 640); g.rotate(ang);
    g.fillStyle = '#5b4630'; g.strokeStyle = NB.style.ink; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.roundRect(-34, -150, 68, 190, 26); g.fill(); g.stroke(); g.fillStyle = '#d7dbe0'; g.beginPath(); g.moveTo(-26, 30); g.lineTo(30, 30); g.lineTo(46, 330); g.quadraticCurveTo(10, 360, -30, 322); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-18, 60); g.lineTo(-22, 300); g.stroke(); g.restore(); }
  NBX.burst(g, 540, 950, 260, cl((t - CUT) / 0.45), { n: 14 });
  NBX.tag(g, 'ചുവന്ന മഴ', 200, 1060, cl((t - 0.3) / 0.3), { size: 44 }); NBX.tag(g, 'ഉത്തരം', 880, 1060, cl((t - 0.5) / 0.3), { size: 44 });
  NBX.tag(g, 'അത്ഭുത ഉത്തരം', 540, 1220, cl((t - D * 0.2) / 0.3) * (1 - cl((t - CUT) / 0.3)), { size: 48 });
  NBX.tag(g, 'ലളിതമായ ഉത്തരം', 540, 860, cl((t - CUT - 1.0) / 0.3), { size: 52, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'ഓക്കാമിന്റെ കത്തി', 540, 1330, t, CUT + 1.4, { size: 70, rot: -0.05 });
  NBX.ticks(g, 4, 6, t);
}); };
