// The sand moved: a stone lion rises out of the beach as the sand level sinks; red survey strings are pegged over it and a researcher brushes it clean.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 125 });
const GR = D * 0.55; S.cam([[0, 540, 1090, 1.0], [D, 560, 1070, 1.08]]);
const sky = S.layer(0.15), far = S.layer(0.45), mid = S.layer(1), top = S.layer(1);
sky.wash({ e: [240, 740, 95, 95] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 });
far.ink(0.3, 1.2, b => NBX.stepTower(b, 860, 1080, 0.42, { tiers: 4 }), { pen: false }); far.live((g, t) => NBX.seaEdge(g, 300, 1050, 1090, t, { slant: 0, col: 'rgba(61,107,140,0.4)' }));
mid.ink(-1.5, 0.3, b => NBX.stoneLion(b, 520, 1420, 1.35), { boil: false });
top.live((g, t) => { const d = NBX.eio(cl((t - 0.5) / (D * 0.45))), L = 1100 + 290 * d; g.fillStyle = '#dccba8'; g.beginPath(); g.moveTo(-300, L + 10); for (let x = -300; x <= 1400; x += 40) g.lineTo(x, L + Math.sin(x * 0.012 + 1) * 14 + Math.sin(x * 0.05) * 5); g.lineTo(1400, 2500); g.lineTo(-300, 2500); g.closePath(); g.fill();
  g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); for (let x = -300; x <= 1400; x += 40) { const y = L + Math.sin(x * 0.012 + 1) * 14 + Math.sin(x * 0.05) * 5; x === -300 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  g.fillStyle = 'rgba(120,100,70,0.5)'; for (let i = 0; i < 10; i++) { const ph = ((t * 0.9 + i * 0.1) % 1); if (d >= 1) break; g.globalAlpha = (1 - ph) * 0.7; g.beginPath(); g.arc(380 + (i * 37) % 300, L - ph * 40, 6, 0, 6.283); g.fill(); } g.globalAlpha = 1;
  const p = NBX.eio(cl((t - GR) / 0.9)); if (p > 0) { g.strokeStyle = NB.style.accent; g.lineWidth = 4; for (let i = 0; i < 4; i++) { const x = 300 + i * 150; g.beginPath(); g.moveTo(x, 1010); g.lineTo(x, 1010 + 400 * p); g.stroke(); } for (let j = 0; j < 3; j++) { const y = 1060 + j * 130; g.beginPath(); g.moveTo(280, y); g.lineTo(280 + 490 * p, y); g.stroke(); } g.fillStyle = '#5b4630'; for (const [x, y] of [[300, 1010], [750, 1010], [300, 1410], [750, 1410]]) g.fillRect(x - 6, y - 14, 12, 28); }
  const a = cl((t - GR - 0.5) / 0.4); if (a > 0) { g.globalAlpha = a; NBX.now(g, b => { const P = NBX.person(b, 850, 1400, 230, { pose: 'hold', kind: 'pants', flip: true }); b.push(P.hand[0], P.hand[1], 1, Math.sin(t * 6) * 0.3); b.line(0, 0, -50, 10, { w: 6, prof: 'flat', col: '#5b4630' }); b.fill([[-50, -4], [-74, -10], [-76, 22], [-50, 22]], {}); b.pop(); }, 4); g.globalAlpha = 1; }
  NBX.tag(g, 'കൽസിംഹം', 300, 920, cl((t - D * 0.4) / 0.3), { to: [430, 1100], size: 50, lineCol: 'accent' }); NBX.tag(g, 'പുരാവസ്തു ഗവേഷകർ', 760, 960, cl((t - GR - 0.8) / 0.3), { size: 40 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.tag(g, 'മണൽ നീങ്ങി', 540, 720, cl((t - 0.6) / 0.3), { size: 56 }); NBX.ticks(g, 4, 6, t); }); };
