// Closing question: two cards, the cracked doorway and the dry well; the red ring hops between them; chat bubbles vote. Pull-back camera.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 116 });
S.cam([[0, 540, 1080, 1.1], [D, 540, 1060, 1.0]]);
const mid = S.layer(1);
mid.wash({ e: [300, 1100, 200, 230] }, '#6a5a7a', 0.3, { t0: 0, dur: 0.8 }); mid.wash({ e: [780, 1100, 200, 230] }, NB.BROWN, 0.34, { t0: 0.2, dur: 0.8 });
mid.ink(-0.4, 0.9, b => { b.rect(130, 880, 340, 440, { w: 8 }); NBX.doorFrame(b, 300, 1290, 0.6, { w: 200, h: 420 }); b.poly([[262, 1020], [290, 1070], [272, 1120], [308, 1180]], { w: 5, col: 'accent' }); }, { pivot: [300, 1100], bob: 4, hz: 0.4 });
mid.ink(0.3, 1.3, b => { b.rect(610, 880, 340, 440, { w: 8 }); b.poly([[700, 1010], [700, 1290], [860, 1290], [860, 1010]], { w: 7 }); b.line(640, 1010, 700, 1010, { w: 6 }); b.line(860, 1010, 920, 1010, { w: 6 }); b.poly([[712, 1286], [740, 1262], [766, 1284], [800, 1258], [840, 1284]], { w: 4 }); b.line(684, 1010, 684, 940, { w: 6, prof: 'flat' }); b.line(876, 1010, 876, 940, { w: 6, prof: 'flat' }); b.line(672, 940, 888, 940, { w: 8, prof: 'flat' }); }, { pivot: [780, 1100], bob: 4, hz: 0.4, phase: 2 });
mid.live((g, t) => { const k = Math.floor(t / 1.1) % 2, p = cl(((t / 1.1) % 1) / 0.35); if (t > D * 0.3) NBX.ring(g, k ? 780 : 300, 1100, 205, 250, p, { w: 9 });
  NBX.tag(g, 'ശാപം?', 300, 1375, cl((t - 0.6) / 0.3), { size: 54 }); NBX.tag(g, 'വരൾച്ച?', 780, 1375, cl((t - 0.9) / 0.3), { size: 54 });
  NBX.bubbles(g, [{ x: 200, y: 795, w: 200, h: 70, t0: D * 0.5, text: 'ഞാൻ ഇത്!', size: 34 }, { x: 680, y: 795, w: 200, h: 70, t0: D * 0.64, side: 'r', typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'നിങ്ങൾ ഏത് വിശ്വസിക്കുന്നു?', 540, 680, cl((t - D * 0.1) / 0.7), { size: 62, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 706, w, cl((t - D * 0.1 - 0.6) / 0.5));
  NBX.ticks(g, 5, 6, t);
}); };
