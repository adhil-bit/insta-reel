// Top view of the open chronicle: two quills write two pages; a margin sketch for each explanation; then the red stamp across the spine.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const B1 = D * 0.259, B2 = D * 0.629, B3 = D * 0.859;
const S = NBX.scene({ seed: 85, wipeOut: true, wipeDur: 0.13 });
S.cam([[0, 540, 990, 1.0], [B1, 540, 1030, 0.94], [B2, 545, 1050, 0.9], [D, 540, 1055, 0.86]]);
const back = S.layer(0.7), mid = S.layer(1);
back.wash({ e: [540, 1090, 540, 360] }, NB.BROWN, 0.26, { t0: -0.5, dur: 0.8 });
mid.wash({ e: [770, 1215, 170, 100] }, '#8d86a8', 0.4, { t0: B2, dur: 1.2 });
mid.ink(-0.9, 0.2, b => { const cv = [[92, 812], [540, 836], [988, 812], [996, 1362], [540, 1384], [84, 1362]]; b.fill(cv, { col: '#6a4c2e', L: 40 }); b.poly([...cv, cv[0]], { w: 7 });
  const lp = [[118, 826], [300, 812], [540, 842], [540, 1356], [300, 1330], [112, 1342]], rp = [[540, 842], [780, 812], [962, 826], [968, 1342], [780, 1330], [540, 1356]];
  b.fill(lp, { col: '#f6efdc', L: 40 }); b.fill(rp, { col: '#f1e8d2', L: 40 }); b.poly([...lp, lp[0]], { w: 5 }); b.poly([...rp, rp[0]], { w: 5 });
  for (let i = 1; i <= 3; i++) { b.line(112 + i * 2, 1342 + i * 6, 540, 1356 + i * 6, { w: 2, prof: 'flat', col: 'gray', amp: .3 }); b.line(540, 1356 + i * 6, 968 - i * 2, 1342 + i * 6, { w: 2, prof: 'flat', col: 'gray', amp: .3 }); }
  b.curve([[540, 842], [534, 1100], [540, 1356]], { w: 6 }); b.fill([[548, 1356], [572, 1356], [576, 1424], [560, 1408], [546, 1424]], { col: 'accent', L: 10 });
  b.box(160, 866, 64, 64, { col: 'accent', L: 10 }); b.rect(160, 866, 64, 64, { w: 4 }); b.arc(192, 898, 18, 0, 6.28, { w: 4, col: 'paper' }); }, { pen: false });
mid.ink(0.25, B1 - 0.2, b => { for (let r = 0; r < 5; r++) b.scribble(r < 2 ? 244 : 164, 882 + r * 44, r < 2 ? 250 : (r === 4 ? 210 : 330), { h: 6, w: 3.4 }); });
mid.ink(0.6, B1 + 0.1, b => { for (let r = 0; r < 5; r++) b.scribble(586, 876 + r * 44, r === 4 ? 180 : 330, { h: 6, w: 3.4 }); });
mid.ink(B1 + 0.2, B1 + 1.5, b => { const bw = [[330, 1220], [346, 1262], [384, 1280], [436, 1280], [474, 1262], [490, 1220]]; b.curve(bw, { w: 5 }); b.circle(410, 1220, 80, { w: 5 }, 20); b.line(380, 1300, 440, 1300, { w: 3, prof: 'flat', col: 'gray' }); b.hatch(360, 1232, 100, 30, 5, { dx: 10, dy: 4, col: 'gray' }); }, { ghost: 0 });
mid.ink(B2 + 0.2, B2 + 1.5, b => { b.arc(700, 1180, 46, 0.9, 5.2, { w: 5.5 }); b.arc(722, 1172, 40, 1.35, 4.75, { w: 3.5 }); for (const [x, y, s] of [[800, 1130, 12], [870, 1200, 9], [770, 1250, 8], [900, 1120, 7]]) { b.line(x - s, y, x + s, y, { w: 3, prof: 'flat' }); b.line(x, y - s, x, y + s, { w: 3, prof: 'flat' }); }
  b.curve([[620, 1290], [700, 1270], [760, 1292], [840, 1268], [930, 1290]], { w: 4, col: 'gray' }); b.curve([[640, 1312], [760, 1300], [900, 1314]], { w: 3, col: 'pale' }); }, { ghost: 0 });
mid.live((g, t) => {
  NBX.footprints(g, [[160, 1150], [230, 1110], [300, 1160], [250, 1230], [170, 1260], [220, 1300], [300, 1290]], cl((t - B1 - 0.1) / 2.4), { s: 0.55 });
  NBX.tag(g, 'പോഷകക്കുറവ്', 300, 1412, cl((t - B1 - 1.3) / 0.3), { size: 54 });
  NBX.tag(g, 'നാടോടിക്കഥ', 770, 1412, cl((t - B2 - 0.5) / 0.3), { size: 54, lineCol: 'accent' });
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'രണ്ട് എഴുത്തുകാർ', 540, 720, cl((t - 0.7) / 0.3) * (1 - cl((t - B1 - 0.2) / 0.4)), { size: 54 });
  NBX.ring(g, 290, 1205, 215, 120, cl((t - B1 - 1.6) / 0.6) * (1 - cl((t - B2) / 0.3)), { w: 7 });
  NBX.stamp(g, 'ഉറപ്പില്ല', 540, 1010, t, B3 + 0.1, { size: 112, rot: -0.09 });
  NBX.ticks(g, 4, 6, t);
}); };
