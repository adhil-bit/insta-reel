const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, BADGE = "സത്യം #30";
const words = ['ok', 'ദേഷ്യം?', 'ok', 'പിണങ്ങിയോ?', 'ok', 'എന്തിന്?', 'ok', 'ഞാൻ?'];
window.renderFrame = t => {
  const cut = 4.5, say = 5.75;
  if (t < cut) {
    const worse = seg(t, 2.2, 4.3), sh = S.shake(t, 3.4, 14), cam = { x: 540 + sh[0], y: 1000 + sh[1], z: 1.12 - io(seg(t, 0, cut)) * .1, r: Math.sin(t * 1.2) * .012 };
    S.layer(g, cam, .4, () => { S.sky(g, [S.mixCol('#2e2a72', '#1a1236', worse), S.mixCol('#4a3f96', '#33204f', worse), S.mixCol('#6e5bb8', '#4f2c5e', worse)]); S.stars(g, t, 34, 8, 0, 200, 1080, 900); });
    S.layer(g, cam, .8, () => {
      S.cloud(g, 540, 850, 1.15 + worse * .95, S.mixCol('#6a5fae', '#2c2140', worse), 9, t);
      if (worse > .45 && Math.sin(t * 23) > .1) S.poly(g, [[560, 900], [500, 1010], [548, 1008], [512, 1104], [620, 978], [566, 980], [604, 900]], '#ffd23f', 7);
      words.forEach((w, i) => { const a = t * (1.1 + worse * 1.3) + i / words.length * 6.283, r = 330, x = 540 + Math.cos(a) * r, y = 880 + Math.sin(a) * 205, d = .72 + .28 * Math.sin(a); S.alpha(g, seg(t, i * .18, i * .18 + .25), () => S.at(g, x, y, d * 1.05, Math.sin(a * 2) * .06, () => { const z = 52, wd = S.textW(g, w, z) + 56; S.rect(g, -wd / 2, -42, wd, 84, 34, w === 'ok' ? '#fff' : '#ff9d92', 7); S.text(g, w, 0, 4, { size: z, col: S.INK, stroke: 0 }); })); });
    });
    S.layer(g, cam, 1, () => {
      S.glow(g, 540, 1500, 480, 'rgba(120,220,255,.5)', .8);
      S.person(g, 540, 1370, 1.12, 'anu', { t, seed: 2, exp: S.mix('worry', 'sad', worse), look: [Math.sin(t * 3) * .5, .9 - worse * 1.5], tilt: Math.sin(t * 2) * .05, wear: { top: '#8f7bea', top2: '#6f5bd0' }, sleeve: 1, under: 'rgba(120,225,255,.7)', L: [-52, 210], R: [58, 214], frontArms: 1 });
      S.phoneBack(g, 543, 1612, 1.4, 0);
      S.shape(g, () => { g.moveTo(-200, 1700); g.quadraticCurveTo(540, 1620, 1300, 1700); g.lineTo(1300, 2300); g.lineTo(-200, 2300); g.closePath(); }, '#ff8f7a', 9);
    });
    S.finish(g, t, { badge: BADGE, vig: .5, fade: seg(t, cut - .16, cut) });
  } else {
    const u = t - cut, cam = { x: 540, y: 1000, z: 1.1 - out(seg(u, 0, .8)) * .06 + io(seg(t, say, D)) * .08 }, road = u * 620;
    S.layer(g, cam, .25, () => { S.sky(g, ['#4fc3e8', '#9fe3ee', '#fff0c2']); S.ell(g, 860, 690, 84, 84, '#fff3b0', 0); S.glow(g, 860, 690, 330, 'rgba(255,240,170,.8)'); for (let i = 0; i < 3; i++) S.cloud(g, ((i * 430 - u * 26) % 1500 + 1500) % 1500 - 200, 690 + i * 60, .5, '#ffffff', 0); });
    S.layer(g, cam, .5, () => { for (let i = 0; i < 8; i++) { const x = ((i * 220 - road * .35) % 1760 + 1760) % 1760 - 300; i % 2 ? S.tree(g, x, 1190, 1.05, i % 4 === 1 ? '#3f9b57' : '#58b364', t) : S.palm(g, x, 1190, 330, 24, t); } S.rect(g, -400, 1180, 1900, 900, 0, '#6cc070', 0); });
    S.layer(g, cam, 1, () => {
      S.rect(g, -400, 1330, 1900, 900, 0, '#6b6580', 9); S.rect(g, -400, 1330, 1900, 26, 0, '#e9dfc8', 6); for (let i = 0; i < 7; i++) { const x = ((i * 300 - road) % 2100 + 2100) % 2100 - 400; S.rect(g, x, 1560, 150, 22, 6, '#ffe9a8', 0); }
      S.bus(g, 520, 1450, 1.5, t, (i, h, x, y) => { if (i === 2) return; S.person(h, x, y + 62, .44, ['uncle', 'boy', null, 'man', 'ammamma'][i], { t: t + i, seed: i + 2, exp: 'calm', look: [i > 2 ? -.4 : .5, 0] }); });
      // Maya leans out of the middle window
      const wx = 520 + (-430 + 2 * 164 + 73) * 1.5, wy = 1450 - 212 * 1.5;
      g.save(); g.beginPath(); g.rect(wx - 260, 0, 520, wy + 4); g.clip(); S.person(g, wx, wy - 18 + Math.sin(t * 17) * 3, 1.02, 'maya', { t, seed: 4, exp: t > say ? S.mix('happy', 'laugh', .5 + .5 * Math.sin(t * 7)) : 'calm', look: [-.3, .2], tilt: Math.sin(t * 2.4) * .05, R: [170, -190 + Math.sin(t * 9) * 26], rotR: -1.3, L: [-110, 120] }); g.restore();
      S.line(g, [[wx - 112, wy + 3], [wx + 112, wy + 3]], S.INK, 11);
    });
    S.layer(g, cam, 1, () => S.bubble(g, 'ഞാൻ ബസ്സിൽ ആയിരുന്നു!', 540, 735, seg(t, say, say + .32), { size: 58, tx: -70, ty: 120, rot: -.02 }));
    S.finish(g, t, { badge: BADGE, vig: .22, scrim: .36, fade: 1 - seg(u, 0, .2) });
  }
};
