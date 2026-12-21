// TWIST · a day drawn as a dial: the red slice of "mind somewhere else" sweeps round to almost half, while her thought floats off like a balloon.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 224, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 540, 1050, 1.0], [D, 540, 1050, 1.05]]);
const back = S.layer(0.7), mid = S.layer(1), T0 = D * 0.2, T1 = D * 0.6;
NBX.backdrop(back, '#cfe6f2', '#f3dfae', 1390, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.3, 0.8, b => { b.disc(360, 1040, 236, { col: '#bfe0c8' }); b.circle(360, 1040, 236, { w: 9 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.line(360 + Math.cos(a) * 206, 1040 + Math.sin(a) * 206, 360 + Math.cos(a) * 226, 1040 + Math.sin(a) * 226, { w: 4, prof: 'flat' }); } });
mid.live((g, t) => { const p = NBX.eio(cl((t - T0) / (T1 - T0))) * 0.469; g.fillStyle = 'rgba(194,65,45,0.82)'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.beginPath(); g.moveTo(360, 1040); g.arc(360, 1040, 228, -Math.PI / 2, -Math.PI / 2 + p * 6.283); g.closePath(); if (p > 0) { g.fill(); g.stroke(); }
  NBX.tag(g, 'ഇവിടെ', 250, 1150, cl((t - 0.6) / 0.3), { size: 44 }); NBX.tag(g, 'മറ്റെവിടെയോ', 470, 930, cl((t - T1) / 0.3), { size: 42, lineCol: 'accent' });
  const P = NBX.pal(g, 790, 1390, 300, t, { pose: 'down', mood: -0.1, shirt: '#b58ad0', sad: true, bottom: 'skirt', bottomCol: '#5a4a9a', hair: 'long', flip: true }), u = cl((t - T0) / (D * 0.6)), bx = 790 + 60 * Math.sin(t * 0.8) - 40 * u, by = 1010 - 240 * u;
  g.strokeStyle = '#2b2420'; g.lineWidth = 3; g.beginPath(); g.moveTo(P.head[0], P.head[1] - 60); g.quadraticCurveTo(bx + 30, (by + P.head[1]) / 2, bx, by + 54); g.stroke(); g.fillStyle = '#f7c9bd'; g.lineWidth = 6; g.beginPath(); g.ellipse(bx, by, 62, 56, 0, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#2b2420'; g.font = '800 50px Baloo'; g.textAlign = 'center'; g.fillText('ok?', bx, by + 16); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '47%', 360, 1410, cl((t - T0) / (T1 - T0 + 0.4)), { size: 120, col: 'accent' }); NBX.roll(g, '2010', 250, 740, cl((t - 0.3) / 1.0), { size: 80 }); NBX.ticks(g, 3, 6, t); }); };
