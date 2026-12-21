// TWIST · the experiment: four cards with made-up symbols. Each is flashed a different number of times; the bar of liking under it grows with the count.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 134, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1070, 1.06]]);
const mid = S.layer(1), XS = [210, 430, 650, 870], CNT = [1, 5, 10, 25], T0 = D * 0.18, T1 = D * 0.72;
mid.ink(-0.4, 0.8, b => { XS.forEach((x, i) => { b.box(x - 84, 850, 168, 210, { col: '#fbf7ee' }); b.rect(x - 84, 850, 168, 210, { w: 7 }); NBX.sign(b, [4, 8, 1, 6][i], x, 955, 2.2, { w: 6 }); }); b.line(110, 1400, 970, 1400, { w: 6 }); });
mid.live((g, t) => { const p = cl((t - T0) / (T1 - T0)); XS.forEach((x, i) => { const n = Math.floor(p * CNT[i] + 0.0001), fl = (p * CNT[i]) % 1, on = p > 0 && p < 1 && fl < 0.5;
    if (on) { g.strokeStyle = NB.style.accent; g.lineWidth = 10; g.strokeRect(x - 92, 842, 184, 226); }
    const h = 250 * Math.min(1, n / 25 * 0.75 + (n > 0 ? 0.2 : 0)); g.fillStyle = NBX.mixCol([200, 190, 170], [90, 143, 90], Math.min(1, n / 25 + 0.2)); g.fillRect(x - 50, 1396 - h, 100, h); g.strokeStyle = '#2b2420'; g.lineWidth = 5; g.strokeRect(x - 50, 1396 - h, 100, h);
    g.fillStyle = NB.style.ink; g.font = '800 44px Baloo, Inter'; g.textAlign = 'center'; if (p > 0) g.fillText('×' + Math.min(n + (p < 1 ? 1 : 0), CNT[i]), x, 1120); });
  NBX.tag(g, 'കണ്ട തവണ', 200, 790, cl((t - T0) / 0.3), { size: 40 }); NBX.tag(g, 'ഇഷ്ടം ↑', 690, 1210, cl((t - T1) / 0.3), { size: 46, lineCol: 'accent', to: [822, 1190] });
  NBX.ring(g, 870, 955, 120, 140, cl((t - T1) / 0.4), { w: 9, col: '#3f6a3a' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '1968', 760, 740, cl((t - 0.3) / 1.0), { size: 84, col: 'accent' }); NBX.ticks(g, 3, 6, t); }); };
