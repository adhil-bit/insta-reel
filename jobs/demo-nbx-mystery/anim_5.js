// recipe "Tea-shop Question": the closing question is asked where Kerala asks questions. Pull-back camera, steam, chat bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 16, wipeIn: true });
S.cam([[0, 560, 1040, 1.1], [D, 520, 1020, 1.0]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [850, 690, 110, 110] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 }); far.ridge(1090, 110, 'rgba(70,100,80,0.28)', { seed: 6 });
far.ink(0.2, 1.1, b => NBX.palm(b, 70, 1150, 0.62, { lean: 60 }), { pivot: [70, 1150], sway: 0.016, pen: false });
mid.wash({ e: [400, 1310, 420, 70] }, NB.BROWN, 0.25, { t0: 0.4, dur: 1 });
let A; mid.ink(-0.3, 1.3, b => { A = NBX.teaShop(b, 340, 1345, 1.0); NBX.ground(b, -160, 1240, 1350, { tufts: 6 }); });
let G; mid.ink(1.0, 1.4, b => { G = NBX.teaGlass(b, 370, 1229, 0.42); }, { pen: false });
mid.ink(1.1, 1.9, b => NBX.person(b, 650, 1345, 216, { pose: 'sit', flip: true }), { pivot: [650, 1345], breathe: 0.012, hz: 0.4 });
mid.ink(1.5, 2.3, b => NBX.person(b, 850, 1345, 320, { pose: 'point', flip: true }), { pivot: [850, 1345], sway: 0.012, hz: 0.5 });
mid.live((g, t) => {
  NBX.steam(g, A.spout[0], A.spout[1], 1, t, { a: cl((t - 1.3) / 0.5) }); NBX.steam(g, G.top[0], G.top[1], 0.5, t + 1, { a: cl((t - 1.5) / 0.5), n: 2 });
  NBX.bubbles(g, [{ x: 500, y: 880, w: 400, h: 92, t0: D * 0.34, side: 'r', text: 'എന്റെ നാട്ടിലും ഉണ്ട്!', size: 38 }, { x: 300, y: 960, w: 240, h: 84, t0: D * 0.52, side: 'r', typing: D * 0.18, text: 'എവിടെ?', size: 40 }], t);
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const p = cl((t - D * 0.12) / 0.7), w = NBX.write(g, 'നിങ്ങളുടെ നാട്ടിലോ?', 540, 730, p, { size: 80, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 760, w, cl((t - D * 0.12 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
