// TWIST · top view of a survey sheet on a clipboard: a hundred small circles, 84 of them fill in one by one while the number rolls up beside it. Then a little note with the seed-to-tree story is pinned on, and the red stamp lands on it.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
// NBX.scene drives its own parallax camera, so the global push-in is skipped (same switch as CINE.layer scenes).
const S = NBX.scene({ seed: 314, wipeIn: true, wipeDur: 0.13 });
const T2 = D * 0.119, T3 = D * 0.65, TS = T3 + 1.7;
S.cam([[0, 500, 1000, 1.06], [T2 + 0.6, 540, 1000, 1.0], [T3, 552, 1006, 1.02], [D, 566, 1016, 1.045]]); S.shake(TS, 12, 0.4);
const far = S.layer(0.5), mid = S.layer(1);
const FL = '#c8604a', G1 = '#6c8f4e', G2 = '#4f7442', TR = '#6a4c2e', ROT = -0.035, CX = 370, CY = 950;
far.wash({ e: [370, 960, 330, 380] }, NB.BROWN, 0.2, { t0: -1, dur: 0.6 }); far.wash({ e: [850, 730, 190, 130] }, NB.GOLD, 0.3, { t0: T2, dur: 0.8 });
mid.ink(-1.4, 0.5, b => { b.push(CX, CY, 1, ROT);
  b.fill([[-282, -340], [282, -340], [282, 350], [-282, 350]], { col: '#b08a5e', L: 60 }); b.rect(-282, -340, 564, 690, { w: 7 });                    // board
  b.fill([[-250, -300], [250, -300], [250, 322], [-250, 322]], { col: '#fbf7ee', L: 60 }); b.rect(-250, -300, 500, 622, { w: 4.5 });                  // sheet
  b.fill([[-70, -372], [70, -372], [84, -312], [-84, -312]], { col: '#8d9198', L: 20 }); b.poly([[-70, -372], [70, -372], [84, -312], [-84, -312], [-70, -372]], { w: 5.5 }); b.circle(0, -346, 12, { w: 4 });   // clip
  b.text('2013', -150, -238, { size: 60, font: 'Baloo, Inter', weight: '800' }); b.scribble(-50, -262, 250, { col: 'gray' }); b.scribble(-50, -234, 180, { col: 'gray' }); b.line(-226, -206, 226, -206, { w: 3, prof: 'flat' });
  b.pop(); });
mid.ink(0.2, 0.9, b => { b.push(700, 1272, 1, -0.5); b.fill([[-150, -11], [110, -11], [110, 11], [-150, 11]], { col: NB.GOLD, L: 20 }); b.poly([[-150, -11], [110, -11], [150, 0], [110, 11], [-150, 11], [-150, -11]], { w: 4 }); b.fill([[128, -6], [150, 0], [128, 6]], { L: 6 }); b.box(-150, -11, 26, 22, { col: FL, L: 6 }); b.pop(); }, { pen: false });   // pencil
const cnt = t => 84 * NBX.eio(cl((t - T2 - 0.2) / (T3 - T2 - 0.9)));
mid.live((g, t) => { g.translate(CX, CY); g.rotate(ROT); const n = cnt(t), a0 = cl((t - 0.25) / 0.4); g.lineWidth = 3;
  for (let i = 0; i < 100; i++) { const x = -207 + (i % 10) * 46, y = -160 + Math.floor(i / 10) * 46, u = cl(n - i), j = Math.sin(i * 12.9898) * 2.2;
    g.globalAlpha = a0; g.strokeStyle = 'rgba(40,36,32,0.55)'; g.beginPath(); g.arc(x + j, y - j, 15, 0, 6.283); g.stroke();
    if (u > 0) { g.fillStyle = FL; g.beginPath(); g.arc(x + j, y - j, 15 * NBX.back(u) * 0.92, 0, 6.283); g.fill(); g.strokeStyle = '#1b1b1b'; g.beginPath(); g.arc(x + j, y - j, 15, 0, 6.283); g.stroke(); } }
  g.globalAlpha = 1; const k = Math.floor(n); if (n > 0.5 && n < 83.9) { const x = -207 + (k % 10) * 46, y = -160 + Math.floor(k / 10) * 46; g.rotate(-ROT); const c2 = Math.cos(ROT), s2 = Math.sin(ROT); NB.tool(g, x * c2 - y * s2 + 8, x * s2 + y * c2 - 4); }
});
// the note with the story everybody was told
const NT = { pivot: [850, 930], fn: t => ({ rot: 0.05 + 0.012 * Math.sin(t * 1.3) }), ghost: 0 };
mid.ink(T3 - 0.1, T3 + 1.3, b => { b.push(850, 1080, 1);
  const P = [[-150, -150], [150, -156], [156, 150], [-146, 156]]; b.fill(P, { col: '#f6efdf', L: 50 }); b.poly([...P, P[0]], { w: 5 }); b.fill([[-34, -172], [34, -172], [30, -132], [-30, -132]], { col: 'rgba(181,40,31,0.55)', L: 10 });   // tape
  b.fill([[-110, 70], [-94, 92], [-100, 116], [-118, 120], [-128, 100], [-122, 80]], { smooth: true, L: 14 });                                         // seed
  b.curve([[-74, 96], [-40, 84], [-8, 96]], { w: 5, col: 'accent' }); b.poly([[-22, 82], [-8, 96], [-26, 106]], { w: 5, col: 'accent' });
  b.curve([[60, 124], [66, 60], [60, -10]], { w: 16, prof: 'root', col: TR }); b.curve([[62, 40], [100, 10], [118, -10]], { w: 7, prof: 'tip', col: TR }); b.curve([[62, 60], [26, 30], [10, 20]], { w: 7, prof: 'tip', col: TR });
  for (const [x, y, r] of [[20, -30, 50], [96, -50, 54], [58, -92, 50], [60, -30, 44]]) b.disc(x, y, r, { col: G1, a: 0.92, L: 16 }, r * 0.8); b.arc(56, -60, 84, Math.PI * 1.1, Math.PI * 1.9, { w: 3.5, col: G2 }, 64);
  b.line(10, 128, 120, 128, { w: 4 }); b.pop(); }, NT);
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const p = cl((t - T2 - 0.2) / (T3 - T2 - 1.0)); NBX.hilite(g, 720, 760, 270, cl((t - T3 + 0.7) / 0.4), { h: 120 });
  NBX.roll(g, '84%', 852, 760, p, { size: 140, font: 'Baloo, Inter' });
  NBX.tag(g, 'മാതാപിതാക്കളും', 850, 806, cl((t - T2 - 1.2) / 0.3), { size: 44 });
  NBX.stamp(g, 'നുണ!', 810, 1100, t, TS, { size: 104, rot: -0.1 });
  NBX.ticks(g, 3, 6, t);
}); };
