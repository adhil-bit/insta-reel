// 31 December, night: fireworks over the last page of the year; Rahul cheers; his three promises pop up one by one beside an alarm clock set for 5.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 102, tone: ['#1f2a3a', 0.5] });
S.cam([[0, 540, 1060, 1.0], [D, 540, 1040, 1.06]]);
const sky = S.layer(0.3), mid = S.layer(1);
sky.live((g, t) => { for (let i = 0; i < 7; i++) { const per = 1.7, k = t / per + i * 0.37, p = k % 1, n = Math.floor(k); NBX.firework(g, 200 + ((i * 173 + n * 97) % 700), 680 + ((i * 61 + n * 43) % 170), 100 + (i % 3) * 30, p, { rot: i + n, col: i % 2 ? '#c2412d' : '#d9a23a', col2: '#f3e2a8', rise: 260 }); } });
mid.ink(-0.4, 0.3, b => NBX.ground(b, -200, 1280, 1400, { tufts: 3, stones: 2 }), { pen: false });
mid.ink(-0.8, 0.7, b => NBX.calendar(b, 250, 1060, 0.95, { head: 'ഡിസംബർ', big: 31, rot: -0.04 }), { pivot: [250, 920], sway: 0.012, hz: 0.4 });
mid.ink(0.5, 1.3, b => NBX.person(b, 560, 1400, 340, { pose: 'up', kind: 'pants' }), { pivot: [560, 1400], fn: t => ({ dy: -16 * Math.abs(Math.sin(t * 4.4)) }) });
mid.ink(D * 0.55, D * 0.68, b => { b.fill(Array.from({ length: 20 }, (_, k) => [850 + Math.cos(k / 20 * 6.283) * 80, 1280 + Math.sin(k / 20 * 6.283) * 80]), { col: '#fbf7ee' }); b.circle(850, 1280, 80, { w: 9 }); b.line(850, 1280, 850, 1326, { w: 8, prof: 'flat' }); b.line(850, 1280, 850, 1214, { w: 5, prof: 'flat' }); b.arc(796, 1200, 26, Math.PI * 0.9, Math.PI * 1.9, { w: 9 }); b.arc(904, 1200, 26, Math.PI * 1.1, Math.PI * 2.1, { w: 9 }); b.line(800, 1350, 780, 1392, { w: 8 }); b.line(900, 1350, 920, 1392, { w: 8 }); }, { pivot: [850, 1390], fn: t => ({ rot: 0.05 * Math.sin(t * 40) * (Math.sin(t * 3) > 0.3 ? 1 : 0) }), ghost: 0 });
mid.live((g, t) => { NBX.tag(g, 'ജിം', 800, 900, cl((t - D * 0.3) / 0.25), { size: 54 }); NBX.tag(g, 'ഡയറ്റ്', 830, 1000, cl((t - D * 0.42) / 0.25), { size: 54 }); NBX.tag(g, 'രാവിലെ 5 മണി', 830, 1110, cl((t - D * 0.56) / 0.25), { size: 46, lineCol: 'accent' }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'പുതിയ ഞാൻ!', 300, 1310, t, D * 0.72, { size: 66, rot: -0.06 }); NBX.ticks(g, 1, 6, t); }); };
