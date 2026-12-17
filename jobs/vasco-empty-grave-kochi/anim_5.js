// Closing question: visitors stand at the railed stone inside the church; chat bubbles answer. Pull-back camera.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 46 });
S.cam([[0, 540, 1120, 1.12], [D, 540, 1070, 1.0]]);
const wall = S.layer(0.7), mid = S.layer(1);
wall.ink(-1, 0.3, b => { const win = [[130, 1080], [130, 900], [160, 850], [200, 830], [240, 850], [270, 900], [270, 1080]]; b.fill(win, { col: '#f1e3b6', L: 60 }); b.poly([...win, win[0]], { w: 7 }); b.line(200, 834, 200, 1080, { w: 3, prof: 'flat' }); b.line(-200, 1130, 1280, 1130, { w: 5 }); });
wall.live((g, t) => { g.fillStyle = `rgba(240,200,110,${0.18 + 0.03 * Math.sin(t * 1.3)})`; g.beginPath(); g.moveTo(130, 900); g.lineTo(270, 900); g.lineTo(620, 1400); g.lineTo(260, 1400); g.closePath(); g.fill(); });
mid.ink(-0.5, 0.9, b => NBX.tomb(b, 470, 1330, 1.0));
mid.ink(0.8, 1.6, b => NBX.person(b, 800, 1400, 330, { pose: 'point', kind: 'pants', flip: true }), { pivot: [800, 1400], sway: 0.01, hz: 0.5 });
mid.ink(1.1, 1.9, b => NBX.person(b, 930, 1410, 300, { kind: 'woman', flip: true }), { pivot: [930, 1410], breathe: 0.01, hz: 0.4 });
mid.live((g, t) => NBX.bubbles(g, [{ x: 560, y: 940, w: 330, h: 88, t0: D * 0.42, side: 'r', text: 'ഞാൻ കണ്ടിട്ടുണ്ട്!', size: 38 }, { x: 330, y: 1050, w: 200, h: 80, t0: D * 0.62, side: 'r', typing: true }], t));
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'കണ്ടിട്ടുണ്ടോ?', 560, 740, cl((t - D * 0.1) / 0.7), { size: 92, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 560 - w / 2, 770, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
