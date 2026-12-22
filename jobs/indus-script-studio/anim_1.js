const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, INK = S.INK;
const brick = (x, y, w, h, col, win = 2) => { S.rect(g, x, y, w, h, 8, col, 8); S.rect(g, x - 14, y - 26, w + 28, 36, 8, S.mixCol(col, '#ffffff', .25), 8); g.save(); g.globalAlpha = .28; for (let r = 1; r < h / 44; r++) S.line(g, [[x + 8, y + r * 44], [x + w - 8, y + r * 44]], '#7a3b20', 4); g.restore(); for (let i = 0; i < win; i++) S.rect(g, x + (i + .5) * w / win - 22, y + 46, 44, 62, 8, '#5a2c3c', 6); };
window.renderFrame = t => {   // the city, then the drain, then the bath
  const cam = { x: L(300, 640, io(seg(t, 0, 5.2))), y: 1000, z: 1.02 + io(seg(t, 5.4, D)) * .07 };
  S.layer(g, cam, .2, () => { S.sky(g, ['#ff9d5c', '#ffc77a', '#ffeab5']); S.ell(g, 700, 760, 110, 110, '#fff3b8', 0); S.glow(g, 700, 760, 420, 'rgba(255,240,170,.7)'); });
  S.layer(g, cam, .45, () => { for (let i = 0; i < 9; i++) brick(-200 + i * 180, 900 - (i * 67) % 150, 170, 600, '#e0a070', 1); });
  S.layer(g, cam, .75, () => { for (let i = 0; i < 6; i++) brick(-260 + i * 290, 1000 - (i * 91) % 130, 260, 600, i % 2 ? '#d98a58' : '#cf7a4c', 2); for (let i = 0; i < 3; i++) S.palm(g, 60 + i * 470, 1290, 250, 26, t); });
  S.layer(g, cam, 1, () => {
    S.rect(g, -500, 1270, 2300, 1300, 0, '#e8b67e', 9); 
    // drain along the street
    S.rect(g, -500, 1330, 2300, 74, 0, '#8f4d30', 8); S.rect(g, -500, 1346, 2300, 44, 0, '#3fa9c9', 0); for (let i = 0; i < 16; i++) { const x = ((i * 150 + t * 260) % 2300) - 500; S.curve(g, [x, 1368, x + 26, 1358, x + 56, 1368], '#d8f6ff', 6); }
    // bath
    S.poly(g, [[560, 1470], [1240, 1470], [1370, 1830], [430, 1830]], '#b5673f', 9); S.poly(g, [[606, 1500], [1196, 1500], [1290, 1790], [510, 1790]], '#2f9fc0', 8); for (let i = 0; i < 9; i++) { const x = 600 + (i * 83 + t * 30) % 580, y = 1540 + (i % 4) * 62; S.curve(g, [x, y, x + 34, y - 12, x + 70, y], '#bfeefa', 7); }
    for (let i = 0; i < 4; i++) S.rect(g, 470 + i * 14, 1820 - i * 26, 170, 30, 4, '#d98a58', 6);
    // people
    const wk = (x0, v, who, wear, seed) => { const x = x0 + t * v; S.person(g, x, 1000, .56, who, { t, seed, wear, exp: 'happy', look: [Math.sign(v) * .8, 0], legs: 'run', ph: t * 5 + seed, L: [-70 + Math.sin(t * 5 + seed) * 60, 180], R: [70 - Math.sin(t * 5 + seed) * 60, 180] }); };
    wk(140, 46, 'man', { top: '#fff4e0', top2: '#e0cba4', legs: '#fff4e0' }, 3); wk(1000, -40, 'anu', { top: '#d8475a', top2: '#ad3247', legs: '#d8475a' }, 5); wk(470, 28, 'kid', { top: '#ffc233', top2: '#dc9a1a', legs: '#a05a34' }, 7);
  });
  S.tag(g, 'ഹാരപ്പ', 210, 700, seg(t, 2, 2.3), { size: 66, rot: -.04 }); S.tag(g, 'മോഹൻജൊദാരോ', 700, 815, seg(t, 2.8, 3.1), { size: 66, bg: '#fff', rot: .03 });
  S.tag(g, 'ഓട', 230, 1250, seg(t, 5.1, 5.4), { size: 60, bg: '#9be4f5' }); S.tag(g, 'കുളം', 800, 1320, seg(t, 6.1, 6.4), { size: 60, bg: '#9be4f5' });
  S.finish(g, t, { vig: .2 });
};
