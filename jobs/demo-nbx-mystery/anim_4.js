// recipe "Evidence Desk": a document, a magnifying glass that reads it line by line, a red mark per line, then the stamp.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 15, wipeIn: true, wipeOut: true });
S.cam([[0, 540, 1010, 1.0], [D, 570, 1000, 1.12]]);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ e: [540, 1010, 470, 330] }, NB.GOLD, 0.22, { t0: 0, dur: 1 });
back.ink(0.1, 1.0, b => NBX.ola(b, 330, 1335, 0.72, { rot: -0.1 }), { pen: false });
let A; mid.ink(-0.3, 1.3, b => { A = NBX.scroll(b, 540, 990, 1.18, { rot: -0.02 }); });
let Ln; mid.ink(0.6, 1.3, b => { Ln = NBX.lantern(b, 880, 1440, 1.1); }, { pen: false });
mid.live((g, t) => {
  NBX.flame(g, Ln.flame[0], Ln.flame[1] + 18, 1.6, t, { glow: 340, a: cl((t - 1.2) / 0.4) });
  const t0 = D * 0.22, per = D * 0.09, n = 5;
  for (let i = 0; i < n; i++) NBX.cross(g, A.line(i)[0] + A.lineW + 6, A.line(i)[1] - 4, 15, cl((t - t0 - (i + 1) * per) / 0.2), { w: 7 });
  const f = cl((t - t0) / (per * n)) * n, i = Math.min(n - 1, Math.floor(f)), q = NBX.eio(f - i), L = A.line(i), x = f >= n ? L[0] + A.lineW * 0.6 : L[0] + A.lineW * q, y = L[1] + Math.sin(t * 2.3) * 4;
  NBX.magnifier(g, NBX.mix(760, x, cl((t - t0 + 0.4) / 0.4)), NBX.mix(1260, y, cl((t - t0 + 0.4) / 0.4)), 92);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'രേഖയില്ല', 560, 720, t, D * 0.74, { size: 92 });
  NBX.ticks(g, 4, 6, t);
}); };
