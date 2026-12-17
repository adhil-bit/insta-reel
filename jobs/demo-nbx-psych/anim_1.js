// recipe "Character + Thought": a person in a real Kerala place; what he hopes for grows in a thought cloud.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 22, wipeIn: true, wipeOut: true });
S.cam([[0, 500, 1030, 1.02], [D, 575, 990, 1.09]]);
const far = S.layer(0.4), mid = S.layer(1);
far.wash({ e: [200, 700, 110, 110] }, NB.GOLD, 0.5, { t0: 0, dur: 0.8 }); far.ridge(1090, 110, 'rgba(70,100,80,0.28)', { seed: 9 });
far.ink(0.2, 1.0, b => NBX.palm(b, 60, 1160, 0.66, { lean: 60 }), { pivot: [60, 1160], sway: 0.016, pen: false });
mid.wash({ e: [420, 1320, 460, 70] }, NB.BROWN, 0.25, { t0: 0.4, dur: 1 });
let A; mid.ink(0.1, 1.4, b => { A = NBX.teaShop(b, 350, 1345, 0.9); NBX.ground(b, -160, 1240, 1350, { tufts: 6 }); });
let P; mid.ink(1.0, 1.8, b => { P = NBX.person(b, 800, 1345, 340, { pose: 'hold' });
  b.push(P.hand[0] + 26, P.hand[1] - 8, 1, -0.12); b.box(-40, -26, 80, 52, { col: '#f6efdc', L: 10 }); b.rect(-40, -26, 80, 52, { w: 3.5 }); b.line(-22, -26, -22, 26, { w: 2, dash: [4, 6] }); b.scribble(-12, 0, 40, { h: 3, w: 2.4 }); b.pop(); }, { pivot: [800, 1345], breathe: 0.01, hz: 0.4 });
const tm = { pivot: [790, 800], bob: 7, hz: 0.3, t1: D * 0.45 };
mid.ink(D * 0.3, D * 0.45, b => NBX.thought(b, 790, 800, 0.9), tm);
mid.ink(D * 0.45, D * 0.62, b => { NBX.coins(b, 720, 850, 0.72, { n: 4 }); NBX.notes(b, 850, 800, 0.5); }, { ...tm, pen: false, ghost: 0 });
mid.live((g, t) => { NBX.steam(g, A.spout[0], A.spout[1], 0.9, t, { a: cl((t - 1.4) / 0.5) });
  NBX.tag(g, 'രാജു ചേട്ടൻ', 800, 1410, cl((t - 2.0) / 0.3), { size: 46 });
  NBX.burst(g, 790, 800, 230, cl((t - D * 0.62) / 0.5), { n: 14, col: NB.GOLD }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 1, 6, t); }); };
