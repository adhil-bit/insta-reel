// HOOK · deep green forest on the paper at frame 1, and a railway line running straight through it. No train: only its dashed ghost glides past, and ferns sway.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 261 });
S.cam([[0, 500, 1050, 1.0], [1.4, 540, 1080, 1.06, 'out'], [D, 580, 1090, 1.09]]);
const sky = S.layer(0.2), far = S.layer(0.5), mid = S.layer(1), near = S.layer(1.6);
NBX.backdrop(sky, '#cfe8d8', '#a8c890', 1300, { top: 620, bottom: 1480 });
far.ridge(1010, 150, 'rgba(60,110,70,0.5)', { seed: 6, t0: -1 }); far.ridge(1090, 110, 'rgba(50,100,60,0.5)', { seed: 15, t0: -1 });
far.ink(-2, 0, b => { for (const [x, s, c2] of [[160, 0.8, '#3f7a45'], [400, 0.95, '#2f6a3a'], [680, 0.85, '#4f8a4a'], [920, 0.95, '#3f7a45']]) NBX.tree(b, x, 1300, s, { col: c2 }); }, { pen: false });
mid.ink(-2.4, 0.2, b => { NBX.railTrack(b, -200, 1280, 1340); for (let i = 0; i < 9; i++) { const x = 60 + i * 120; for (const d of [-14, 0, 14]) b.curve([[x + d * 0.3, 1372], [x + d, 1340], [x + d * 2, 1316]], { w: 4, prof: 'tip', col: '#3f7a45', amp: 0.5 }); } });
mid.ink(-2, -1, b => { b.push(0, 1340, 1.0); const d = [10, 12]; b.poly([[-130, -40], [-130, -150], [-20, -150], [-20, -118], [120, -118], [140, -96], [140, -40], [-130, -40]], { w: 5, dash: d, col: 'gray' }); b.rect(84, -170, 26, 52, { w: 4, dash: d, col: 'gray' }); for (const wx of [-94, -10, 80]) b.circle(wx, -26, 26, { w: 4, dash: d, col: 'gray' }); b.pop(); }, { pivot: [0, 1340], ghost: 0, pen: false, boil: false, fn: t => ({ dx: -260 + 1500 * ((t * 0.16 + 0.12) % 1), a: 0.55 + 0.25 * Math.sin(t * 3) }) });
near.ink(-1, 0.3, b => NBX.tree(b, 40, 1540, 1.5, { col: '#2f5a34' }), { pivot: [40, 1540], sway: 0.008, pen: false });
mid.live((g, t) => NBX.birds(g, t, { n: 4, y: 690, speed: 36 }));
mid.ink(2.0, 2.5, b => NBX.qmark(b, 600, 1150, 0.45), { ghost: 0, pivot: [600, 1150], breathe: 0.06, hz: 0.8 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'ട്രെയിനില്ല', 640, 760, t, 1.5, { size: 80, rot: -0.06 }); NBX.ticks(g, 0, 6, t); }); };
