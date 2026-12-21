// January on a wall chart: seven green ticks, then a red cross, then two; the rest of the month stays empty and the card drifts to the corner.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const gymCard = (b, x, y, s = 1, rot = 0) => { b.push(x, y, s, rot); b.box(-190, -115, 380, 230, { col: '#f6efdc', L: 50 }); b.rect(-190, -115, 380, 230, { w: 8 }); b.box(-190, -115, 380, 56, { L: 30 }); b.text('ജിം കാർഡ്', 0, -74, { size: 40, col: 'paper', font: 'Baloo, Noto', weight: '800', L: 20 });
  b.line(-120, 20, 0, 20, { w: 12, prof: 'flat' }); for (const dx of [-140, -116, -4, 20]) b.box(dx - 10, dx === -140 || dx === 20 ? -14 : -30, 20, dx === -140 || dx === 20 ? 68 : 100, { L: 8 }); b.scribble(50, -4, 110, { h: 4 }); b.scribble(50, 34, 80, { h: 4 }); b.circle(140, 76, 18, { w: 4, col: 'accent', prof: 'flat' }); b.pop(); };
const S = NBX.scene({ seed: 103, wipeOut: true, wipeDur: 0.13 });
const X0 = 190, Y0 = 800, CW = 100, CH = 96, MISS = D * 0.45; S.cam([[0, 480, 960, 1.1], [MISS, 520, 1000, 1.05], [D, 540, 1060, 1.0]]); S.shake(MISS, 12, 0.35);
const mid = S.layer(1);
mid.wash({ r: [X0, Y0 - 90, 700, 90] }, NB.GOLD, 0.3, { t0: 0, dur: 0.8 });
mid.ink(-0.5, 1.0, b => { b.box(X0, Y0 - 84, 7 * CW, 84, { col: 'accent', L: 40 }); b.text('ജനുവരി', X0 + 350, Y0 - 24, { size: 56, col: 'paper', font: 'Baloo, Noto', weight: '800', L: 30 }); b.rect(X0, Y0 - 84, 7 * CW, 84 + 5 * CH, { w: 8 }); for (let i = 1; i < 7; i++) b.line(X0 + i * CW, Y0, X0 + i * CW, Y0 + 5 * CH, { w: 3, prof: 'flat', col: 'gray' }); for (let j = 0; j < 5; j++) b.line(X0, Y0 + j * CH, X0 + 7 * CW, Y0 + j * CH, { w: 3, prof: 'flat', col: 'gray' }); });
mid.live((g, t) => { for (let d = 0; d < 31; d++) { const x = X0 + (d % 7) * CW + CW / 2, y = Y0 + Math.floor(d / 7) * CH + CH / 2; g.fillStyle = 'rgba(40,36,32,0.45)'; g.font = '800 24px Inter'; g.textAlign = 'left'; g.globalAlpha = cl((t - 0.8) / 0.4); g.fillText(String(d + 1), x - 42, y - 22); g.globalAlpha = 1;
    if (d < 7) { const p = cl((t - 1.0 - d * (MISS - 1.2) / 7) / 0.16); if (p > 0) { g.strokeStyle = '#3f6a3a'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 22, y + 4); g.lineTo(x - 6, y + 20); if (p > 0.5) g.lineTo(x + 26, y + 20 - 44 * (p - 0.5) * 2); g.stroke(); } }
    else if (d < 10) NBX.cross(g, x, y + 6, 24, cl((t - MISS - (d - 7) * 0.45) / 0.2), { w: 10 });
    else { const a = cl((t - MISS - 1.5 - (d - 10) * 0.05) / 0.2); if (a > 0) { g.strokeStyle = 'rgba(40,36,32,0.35)'; g.lineWidth = 6; g.lineCap = 'round'; g.globalAlpha = a; g.beginPath(); g.moveTo(x - 16, y + 8); g.lineTo(x + 16, y + 8); g.stroke(); g.globalAlpha = 1; } } }
  NBX.burst(g, X0 + CW / 2, Y0 + CH * 1.5, 130, cl((t - MISS) / 0.45), { n: 12 }); });
mid.ink(-2, -1, b => gymCard(b, 760, 1390, 0.42, 0.12), { pivot: [760, 1390], t1: 0, ghost: 0, pen: false, fn: t => ({ a: cl((t - MISS - 1.6) / 0.3), dy: -40 * (1 - NBX.eout(cl((t - MISS - 1.6) / 0.5))), rot: 0.1 * Math.sin(t * 1.2) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'മുടങ്ങി', 400, 1370, t, MISS + 1.0, { size: 84, rot: -0.07 }); NBX.ticks(g, 2, 6, t); }); };
