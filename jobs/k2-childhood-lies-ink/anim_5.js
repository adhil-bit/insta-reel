// Closing question: a string of blank paper tags sways on a line, one of them red with a question mark; under it the seed from the start sits with a tiny sprout. Handwritten question, chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
// NBX.scene drives its own parallax camera, so the global push-in is skipped (same switch as CINE.layer scenes).
const S = NBX.scene({ seed: 316 });
const T2 = D * 0.71;
S.cam([[0, 560, 1040, 1.1], [D, 540, 1000, 1.0]]);
const far = S.layer(0.5), mid = S.layer(1);
const G1 = '#6c8f4e', G2 = '#4f7442', TR = '#6a4c2e';
far.wash({ e: [540, 1190, 300, 110] }, NB.GREEN, 0.22, { t0: 0, dur: 0.7 }); far.wash({ e: [540, 860, 420, 150] }, NB.GOLD, 0.2, { t0: 0, dur: 0.7 });
const lineY = x => 790 + 70 * Math.sin((x - 40) / 1000 * Math.PI);
mid.ink(-0.8, 0.2, b => { const p = []; for (let x = -100; x <= 1180; x += 80) p.push([x, lineY(x)]); b.curve(p, { w: 4.5 }); }, { pen: false });
[[150, 0.05, 0], [345, -0.04, 0], [540, 0.02, 1], [735, -0.05, 0], [930, 0.04, 0]].forEach(([x, r, red], i) => { const y = lineY(x);
  mid.ink(-0.7 + i * 0.12, 0.1 + i * 0.16, b => { b.push(x, y, red ? 1.12 : 1, r); const P = [[-30, 34], [0, 10], [30, 34], [56, 34], [56, 220], [-56, 220], [-56, 34]];
    b.line(0, 0, 0, 26, { w: 3, prof: 'flat' }); b.fill(P, { col: red ? '#b5281f' : '#f6efdf', L: 40 }); b.poly([...P, P[0]], { w: 5.5 }); b.circle(0, 34, 7, { w: 3, prof: 'flat', col: red ? 'paper' : null });
    if (red) b.text('?', 0, 176, { size: 120, font: 'Baloo, Inter', weight: '800', col: 'paper' }); else { b.scribble(-36, 90, 72, { col: 'gray' }); b.scribble(-36, 124, 60, { col: 'gray' }); b.scribble(-36, 158, 70, { col: 'gray' }); }
    b.pop(); }, { pivot: [x, y], sway: red ? 0.07 : 0.05, hz: 0.5 + i * 0.03, phase: i * 1.3, pen: i === 2 }); });
mid.ink(-0.5, 0.4, b => { NBX.ground(b, 250, 830, 1262, { tufts: 3 }); const sd = [[540, 1218], [562, 1238], [556, 1262], [538, 1268], [522, 1250], [528, 1228]]; b.fill(sd, { smooth: true, L: 20 }); });
mid.ink(0.4, 1.3, b => { b.curve([[542, 1220], [548, 1180], [540, 1140]], { w: 7, prof: 'root', col: TR }); b.push(540, 1146, 1, -2.4); b.fill([[0, 0], [22, -15], [52, -13], [72, 0], [52, 13], [22, 15]], { col: G1, smooth: true, L: 14 }); b.pop(); b.push(542, 1150, 1, -0.6); b.fill([[0, 0], [22, -15], [52, -13], [72, 0], [52, 13], [22, 15]], { col: G2, smooth: true, L: 14 }); b.pop(); }, { pivot: [542, 1220], sway: 0.04, hz: 0.6, ghost: 0 });
mid.live((g, t) => { NBX.bubbles(g, [{ x: 690, y: 1120, w: 220, h: 84, t0: T2, side: 'r', typing: true }, { x: 170, y: 1150, w: 190, h: 78, t0: T2 + 0.35, typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'നുണ ഏത്?', 540, 650, cl((t - 0.25) / 0.7), { size: 110, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 684, w, cl((t - 0.9) / 0.5));
  NBX.tag(g, 'കമന്റിൽ പറയൂ', 540, 1300, cl((t - T2) / 0.3), { size: 50, lineCol: 'accent' });
  NBX.ticks(g, 5, 6, t);
}); };
