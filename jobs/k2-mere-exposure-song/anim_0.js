// HOOK · a loudspeaker and Arun's face are on the paper at frame 1. The same tune keeps coming; the week counter runs 1 to 3 and his scowl turns into a hum.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 131 });
const T3 = Math.min(2.4, D * 0.5); S.cam([[0, 540, 1040, 1.0], [T3, 560, 1040, 1.04], [T3 + 0.4, 570, 1035, 1.05, 'out'], [D, 570, 1035, 1.06]]); S.shake(T3, 8, 0.3);
const back = S.layer(0.5), mid = S.layer(1);
back.wash({ e: [540, 1040, 440, 300] }, NB.GOLD, 0.26, { t0: -1, dur: 0.6 });
mid.ink(-2.2, 0.2, b => { b.fill([[150, 960], [250, 960], [360, 860], [360, 1220], [250, 1120], [150, 1120]], {}); b.box(120, 990, 34, 100, {}); b.line(250, 1120, 240, 1380, { w: 10, prof: 'flat' }); b.line(170, 1380, 320, 1380, { w: 9, prof: 'flat' }); }, { pivot: [250, 1040], fn: t => ({ s: 1 + 0.025 * Math.sin(t * 14) }) });
mid.live((g, t) => { const m = -1 + 2 * NBX.eio(cl((t - 0.8) / (T3 - 0.6)));
  NBX.soundWaves(g, 380, 1040, t, { r: 200 }); NBX.musicNotes(g, 400, 1000, t, { n: 6, reach: 520, rise: 260, s: 0.8, col: m > 0 ? 'accent' : 'gray' });
  NBX.face(g, 720, 1090, 170, m, t); if (m > 0.6) NBX.musicNotes(g, 800, 960, t + 0.4, { n: 3, reach: 140, rise: 200, s: 0.6, col: 'accent', a: cl((m - 0.6) / 0.3) });
  if (m < -0.3) { g.strokeStyle = '#2b2420'; g.lineWidth = 7; g.lineCap = 'round'; for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(720 + sx * (200 + k * 26), 1040 + Math.sin(t * 20 + k) * 6); g.lineTo(720 + sx * (212 + k * 26), 1100 + Math.sin(t * 20 + k) * 6); g.stroke(); } } });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const wk = t < T3 * 0.5 ? 1 : t < T3 ? 2 : 3; NBX.tag(g, 'ആഴ്ച ' + wk, 720, 800, cl((t - 0.15) / 0.3), { size: 60, lineCol: 'accent' });
  g.globalAlpha = 1 - cl((t - T3 + 0.2) / 0.3); NBX.stamp(g, 'ഇഷ്ടമല്ല!', 330, 760, t, 0.5, { size: 70, rot: -0.08 }); g.globalAlpha = 1;
  NBX.stamp(g, 'ഫേവറിറ്റ്!', 640, 1360, t, T3 + 0.3, { size: 84, rot: -0.06, col: '#3f6a3a' });
  NBX.ticks(g, 0, 6, t);
}); };
