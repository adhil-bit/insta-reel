// Closing question: the open suitcase, and what went into it from home. Pull-back camera, comment bubbles.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const TE = '#b5623f', B1 = D * 0.76;
const S = NBX.scene({ seed: 316 });
S.cam([[0, 550, 1160, 1.08], [D, 540, 1120, 0.98]]);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [540, 1120, 430, 250] }, NB.GOLD, 0.26, { t0: -0.5, dur: 0.6, blur: 30 }); far.wash({ e: [540, 1440, 520, 40] }, '#5f7f95', 0.25, { t0: -0.5, dur: 0.6 });
mid.ink(-0.8, 0.1, b => { const lid = [[250, 1206], [830, 1206], [800, 960], [280, 960]]; b.fill(lid, { col: '#8c6a40', L: 80 }); b.fill([[282, 1200], [798, 1200], [774, 986], [306, 986]], { col: '#e6d6ad', L: 60 }); b.poly([...lid, lid[0]], { w: 7 }); b.poly([[282, 1200], [306, 986], [774, 986], [798, 1200]], { w: 3.5, prof: 'flat' });
  b.curve([[330, 1060], [540, 1084], [750, 1060]], { w: 4, col: 'gray', prof: 'flat' }); }, { pen: false });
mid.ink(-0.5, 0.35, b => { b.push(400, 1250, 1, -0.2); b.curve([[0, 0], [0, -250]], { w: 34, prof: 'root' }); b.line(0, -250, 0, -292, { w: 6, prof: 'tip' }); b.curve([[0, 0], [0, 36], [24, 52], [46, 36], [46, 18]], { w: 9 }); b.line(-14, -120, 14, -128, { w: 3, col: 'paper', prof: 'flat' }); b.pop();            // folded umbrella
  b.push(590, 1100, 1, 0.07); b.fill([[-110, -90], [110, -90], [110, 90], [-110, 90]], { col: '#9a7446', L: 30 }); b.fill([[-90, -70], [90, -70], [90, 70], [-90, 70]], { col: '#f6f0e0', L: 20 }); b.rect(-110, -90, 220, 180, { w: 6 }); b.rect(-90, -70, 180, 140, { w: 3 });
  b.fill([[-70, 10], [-36, -36], [36, -36], [70, 10]], { col: TE, L: 16 }); b.poly([[-70, 10], [-36, -36], [36, -36], [70, 10], [-70, 10]], { w: 4 }); b.rect(-52, 10, 104, 44, { w: 4 }); b.box(-10, 22, 20, 32, { L: 6 }); b.line(-84, 56, 84, 56, { w: 3.5 }); b.pop();
  b.fill([[748, 1100], [816, 1100], [808, 1210], [756, 1210]], { col: '#cfcbc1', L: 16 }); b.poly([[748, 1100], [756, 1210], [808, 1210], [816, 1100]], { w: 5 }); b.arc(782, 1100, 34, 0, 6.3, { w: 4 }, 8); b.line(764, 1124, 768, 1190, { w: 2.5, col: 'paper', prof: 'flat' }); });
mid.ink(-0.9, 0.2, b => { b.fill([[230, 1206], [850, 1206], [850, 1420], [230, 1420]], { col: '#b58a55', L: 90 }); b.rect(230, 1206, 620, 214, { w: 8 }); b.box(300, 1206, 26, 214, { col: '#6f5231', L: 14 }); b.box(754, 1206, 26, 214, { col: '#6f5231', L: 14 });
  for (const [x, y] of [[230, 1206], [822, 1206], [230, 1392], [822, 1392]]) b.box(x, y, 28, 28, { L: 8 }); b.box(452, 1226, 176, 24, { col: '#6f5231', L: 12 }); b.rect(452, 1226, 176, 24, { w: 5 }); b.disc(466, 1238, 5, { col: '#d9a23a', L: 4 }); b.disc(614, 1238, 5, { col: '#d9a23a', L: 4 });
  b.fill([[620, 1300], [720, 1294], [724, 1356], [624, 1362]], { col: '#fbf7ee', L: 10 }); b.poly([[620, 1300], [720, 1294], [724, 1356], [624, 1362], [620, 1300]], { w: 3 }); b.scribble(636, 1320, 66, { col: 'gray' }); b.scribble(636, 1340, 48, { col: 'gray' }); b.hatch(250, 1290, 180, 110, 6, { col: '#6f5231' });
  b.line(120, 1424, 960, 1424, { w: 7 }); });
mid.live((g, t) => { NBX.steam(g, 782, 1086, 0.9, t, { a: 0.9 });
  NBX.bubbles(g, [{ x: 720, y: 868, w: 170, h: 88, t0: D * 0.42, side: 'r', text: 'മഴ', size: 52 }, { x: 150, y: 890, w: 190, h: 80, t0: B1 - 0.15, typing: true }], t); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  const w = NBX.write(g, 'മിസ്സ് ചെയ്തത് എന്ത്?', 540, 650, cl((t - 0.15) / 0.7), { size: 84, font: 'Baloo, Noto', weight: 800 });
  NBX.underline(g, 540 - w / 2, 676, w, cl((t - 0.8) / 0.4));
  NBX.ticks(g, 5, 6, t);
}); };
