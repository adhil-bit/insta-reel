// 1963: a "closed" board goes up; the rails are lifted away, leaving sleepers. Creepers and saplings take the line back.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 265 });
const LIFT = D * 0.35, GROW = D * 0.55; S.cam([[0, 540, 1080, 1.0], [D, 560, 1070, 1.06]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1);
NBX.backdrop(sky, '#d8e0c8', '#9ab880', 1300, { top: 620, bottom: 1480, t0: 0 });
far.ridge(1050, 130, 'rgba(60,110,70,0.5)', { seed: 6 });
far.ink(-0.3, 0.8, b => { for (const [x, s, c2] of [[120, 0.85, '#3f7a45'], [900, 0.9, '#2f6a3a']]) NBX.tree(b, x, 1290, s, { col: c2 }); }, { pen: false });
mid.ink(-0.4, 0.5, b => { for (let x = 60; x <= 1020; x += 44) b.box(x - 7, 1340, 14, 20, { col: '#6a4c2e', L: 2 }); b.line(-200, 1362, 1280, 1362, { w: 4, col: 'gray' }); }, { pen: false });
mid.ink(-0.4, 0.5, b => b.line(-200, 1340, 1280, 1340, { w: 8 }), { pivot: [540, 1340], t1: 0, fn: t => { const u = NBX.eio(cl((t - LIFT) / 0.9)); return { dy: -260 * u, rot: -0.12 * u, a: 1 - cl((u - 0.7) / 0.3) }; } });
mid.ink(0.5, 1.2, b => NBX.signboard(b, 300, 1340, 1.0, { text: 'അടച്ചു', size: 44, w: 220, h: 100, post: 250, bg: '#f7c9bd' }), { pivot: [300, 1340], sway: 0.01, hz: 0.5 });
[[520, 0.42, 0], [700, 0.55, 0.5], [820, 0.38, 0.9], [620, 0.3, 1.2]].forEach(([x, sc, dt]) => mid.ink(-2, -1, b => NBX.tree(b, x, 1350, sc, { col: '#4f8a4a' }), { pivot: [x, 1350], ghost: 0, pen: false, t1: 0, fn: t => ({ s: NBX.eout(cl((t - GROW - dt) / 1.2)), a: cl((t - GROW - dt) / 0.2), rot: 0.02 * Math.sin(t * 1.4 + x) }) }));
mid.live((g, t) => { const u = cl((t - GROW) / 2); g.strokeStyle = '#3f7a45'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); for (let x = 60; x <= 60 + 960 * u; x += 12) { const y = 1350 + Math.sin(x * 0.05) * 12; x === 60 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.fillStyle = '#4f8a4a'; for (let i = 0; i < 20 * u; i++) { const x = 80 + i * 48, y = 1350 + Math.sin(x * 0.05) * 12; g.beginPath(); g.ellipse(x, y - 12, 12, 7, -0.6, 0, 6.283); g.fill(); }
  NBX.tag(g, 'അടയാളങ്ങൾ ബാക്കി', 700, 1440, cl((t - GROW - 1.6) / 0.3), { size: 42, free: true, lineCol: 'accent' }); NBX.birds(g, t, { n: 3, y: 700, speed: 30 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.roll(g, '1963', 640, 760, cl((t - 0.3) / 1.1), { size: 130, col: 'accent' }); NBX.ticks(g, 4, 6, t); }); };
