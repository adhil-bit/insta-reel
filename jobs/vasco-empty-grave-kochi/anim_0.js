// HOOK · the gravestone inside a dim church: stone and rail on the paper at frame 1, a shaft of window light, push-in, a red question over the slab.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 41, tone: ['#2a2a30', 0.5] });
S.cam([[0, 540, 1040, 1.0], [1.2, 540, 1100, 1.08, 'out'], [D, 540, 1120, 1.13]]);
const wall = S.layer(0.7), mid = S.layer(1);
wall.ink(-2, -1, b => { for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) { if (b.R() < 0.4) continue; const x = -40 + k * 200 + (r % 2) * 100, y = 660 + r * 70; b.line(x, y, x + 120, y, { w: 3, col: 'pale', prof: 'flat' }); } });
wall.ink(-1.5, 0.2, b => { const win = [[690, 960], [690, 760], [720, 700], [760, 680], [800, 700], [830, 760], [830, 960]]; b.fill(win, { col: '#f1e3b6', L: 60 }); b.poly([...win, win[0]], { w: 7 }); b.line(760, 684, 760, 960, { w: 3, prof: 'flat' }); b.line(690, 830, 830, 830, { w: 3, prof: 'flat' }); });
wall.live((g, t) => { const a = 0.85 + 0.15 * Math.sin(t * 1.3); g.fillStyle = `rgba(240,200,110,${0.22 * a})`; g.beginPath(); g.moveTo(690, 760); g.lineTo(830, 760); g.lineTo(640, 1300); g.lineTo(240, 1300); g.closePath(); g.fill(); });
mid.ink(-0.3, 0.5, b => { b.line(-200, 1005, 1280, 1005, { w: 5 }); for (let i = 0; i < 7; i++) b.line(-100 + i * 200, 1005, -260 + i * 260, 1460, { w: 2.4, col: 'pale', prof: 'flat' }); for (const y of [1090, 1210, 1370]) b.line(-200, y, 1280, y, { w: 2.4, col: 'pale', prof: 'flat' }); }, { pen: false });
mid.ink(-2.2, 0.5, b => NBX.tomb(b, 520, 1240, 1.35));
mid.ink(1.2, 1.8, b => NBX.qmark(b, 500, 1135, 0.5), { pivot: [500, 1135], breathe: 0.06, hz: 0.8, ghost: 0 });
mid.live((g, t) => NB.glow(g, 500, 1130, 170, 'rgba(181,40,31,0.28)', cl((t - 1.5) / 0.5) * (0.6 + 0.4 * Math.sin(t * 5))));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'കൊച്ചി', 300, 720, cl((t - 0.3) / 0.3), { size: 56 });
  NBX.stamp(g, 'ആരുടേത്?', 600, 1385, t, 2.2, { size: 84, rot: -0.06 });
  NBX.ticks(g, 0, 6, t);
}); };
