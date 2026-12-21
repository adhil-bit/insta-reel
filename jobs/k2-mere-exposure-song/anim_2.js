// Three weeks, three faces: scowl, shrug, grin. A meter under them fills from red to green and the tune lands at number one.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 133, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 1040, 1.0], [D, 540, 1050, 1.03]]);
const mid = S.layer(1), XS = [270, 540, 810], TS = [0.4, D * 0.3, D * 0.56], MO = [-1, 0, 1], LB = ['ശല്യം', 'കുഴപ്പമില്ല', 'ഒന്നാമത്!'];
mid.wash({ e: [540, 980, 460, 200] }, NB.GOLD, 0.22, { t0: 0, dur: 1 });
mid.ink(0.1, 0.9, b => { b.rect(150, 1230, 780, 60, { w: 7 }); for (let i = 1; i < 3; i++) b.line(150 + i * 260, 1230, 150 + i * 260, 1290, { w: 3, prof: 'flat' }); });
mid.live((g, t) => { const f = cl((t - 0.5) / (D * 0.62)); g.fillStyle = NBX.mixCol([194, 65, 45], [90, 143, 90], f); g.fillRect(156, 1236, 768 * NBX.eio(f), 48);
  XS.forEach((x, i) => { const p = cl((t - TS[i]) / 0.3); if (p <= 0) return; const s = NBX.back(p); g.save(); g.translate(x, 980); g.scale(s, s); NBX.face(g, 0, 0, 110, MO[i], t + i); g.restore();
    NBX.tag(g, 'ആഴ്ച ' + (i + 1), x, 790, p, { size: 44 }); NBX.tag(g, LB[i], x, 1170, cl((t - TS[i] - 0.3) / 0.3), { size: 42, lineCol: i === 2 ? null : 'accent' }); });
  NBX.musicNotes(g, 880, 900, t, { n: 3, reach: 100, rise: 160, s: 0.6, col: 'accent', a: cl((t - TS[2] - 0.3) / 0.3) });
  NBX.arrow(g, [[370, 1000], [405, 965], [440, 1000]], cl((t - TS[1] + 0.3) / 0.3), { w: 8 }); NBX.arrow(g, [[640, 1000], [675, 965], [710, 1000]], cl((t - TS[2] + 0.3) / 0.3), { w: 8 }); });
mid.ink(D * 0.66, D * 0.78, b => { b.box(360, 1330, 360, 96, { col: '#fbf7ee' }); b.rect(360, 1330, 360, 96, { w: 6 }); b.text('1', 410, 1400, { size: 64, font: 'Baloo, Inter', weight: '800', col: 'accent' }); b.scribble(470, 1368, 200, { h: 4 }); b.scribble(470, 1400, 130, { h: 4 }); }, { ghost: 0, pivot: [540, 1378], bob: 3, hz: 0.4 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 2, 6, t); }); };
