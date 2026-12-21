// HOOK · the new gym card is on the paper at frame 1 under a "1 January" page; the page flips to February and the card slides into a drawer that shuts.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const gymCard = (b, x, y, s = 1, rot = 0) => { b.push(x, y, s, rot); b.box(-190, -115, 380, 230, { col: '#f6efdc', L: 50 }); b.rect(-190, -115, 380, 230, { w: 8 }); b.box(-190, -115, 380, 56, { L: 30 }); b.text('ജിം കാർഡ്', 0, -74, { size: 40, col: 'paper', font: 'Baloo, Noto', weight: '800', L: 20 });
  b.line(-120, 20, 0, 20, { w: 12, prof: 'flat' }); for (const dx of [-140, -116, -4, 20]) b.box(dx - 10, dx === -140 || dx === 20 ? -14 : -30, 20, dx === -140 || dx === 20 ? 68 : 100, { L: 8 }); b.scribble(50, -4, 110, { h: 4 }); b.scribble(50, 34, 80, { h: 4 }); b.circle(140, 76, 18, { w: 4, col: 'accent', prof: 'flat' }); b.pop(); };
const S = NBX.scene({ seed: 101 });
const FEB = Math.min(2.0, D * 0.45); S.cam([[0, 540, 1000, 1.03], [FEB, 540, 1020, 1.06], [D, 540, 1110, 1.02]]); S.shake(FEB + 1.3, 12, 0.35);
const back = S.layer(0.6), mid = S.layer(1);
back.wash({ e: [560, 1000, 400, 260] }, NB.GOLD, 0.28, { t0: -1, dur: 0.6 });
mid.ink(-0.6, 0.4, b => { b.rect(250, 1250, 600, 190, { w: 8 }); b.line(250, 1250, 850, 1250, { w: 10, prof: 'flat' }); b.line(200, 1250, 900, 1250, { w: 12, prof: 'flat' }); }, { pen: false });
const slide = t => NBX.eio(cl((t - FEB - 0.3) / 0.9)), cm = { pivot: [600, 1010], t1: 0, fn: t => ({ dy: 330 * slide(t), s: 1 - 0.42 * slide(t), rot: -0.04 + 0.1 * slide(t), dx: -40 * slide(t) }) };
mid.ink(-2.4, 0.2, b => gymCard(b, 600, 1010, 1.15), cm);
const dm = { pivot: [550, 1345], t1: 0, ghost: 0, pen: false, fn: t => ({ dy: 120 * (1 - NBX.eout(cl((t - FEB - 1.1) / 0.3))) - 0 , a: 1 }) };
mid.ink(-2, -1, b => { b.box(270, 1262, 560, 166, { col: '#b5835a', L: 40 }); b.rect(270, 1262, 560, 166, { w: 7 }); b.box(500, 1330, 100, 24, { L: 10 }); }, { pivot: [550, 1345], t1: 0, ghost: 0, pen: false, boil: false, fn: t => ({ dy: 0, a: cl((t - FEB - 1.15) / 0.12) }) });
mid.ink(-3, -0.3, b => NBX.calendar(b, 220, 790, 0.72, { head: 'ജനുവരി', big: 1, rot: -0.05 }), { pivot: [220, 790], t1: 0, fn: t => ({ a: 1 - cl((t - FEB) / 0.2), rot: -0.6 * cl((t - FEB) / 0.25), dy: -60 * cl((t - FEB) / 0.25) }) });
mid.ink(-2, -1, b => NBX.calendar(b, 220, 790, 0.72, { head: 'ഫെബ്രുവരി', headSize: 38, big: 1, rot: 0.03 }), { pivot: [220, 790], t1: 0, ghost: 0, pen: false, fn: t => ({ a: cl((t - FEB) / 0.2), s: 0.9 + 0.1 * NBX.back(cl((t - FEB) / 0.3)) }) });
mid.live((g, t) => { for (let i = 0; i < 3; i++) NBX.firework(g, 520 + i * 190, 720 + (i % 2) * 60, 110, cl((t - 0.1 - i * 0.35) / 1.1), { rot: i, rise: 200 }); NBX.burst(g, 550, 1345, 260, cl((t - FEB - 1.3) / 0.45), { n: 14 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'മേശവലിപ്പിൽ', 600, 1050, t, FEB + 1.5, { size: 84, rot: -0.07 });
  NBX.ticks(g, 0, 6, t);
}); };
