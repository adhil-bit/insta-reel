// Why: the shocked face and the urge to be first (a medal). The robot is crossed out; the ring lands on the person holding the phone.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 205 });
const T2 = D * 0.5; S.cam([[0, 540, 1040, 1.0], [D, 540, 1050, 1.05]]);
const back = S.layer(0.6), mid = S.layer(1);
NBX.backdrop(back, '#f6d9a0', '#e8c9a0', 1380, { top: 640, bottom: 1470, t0: 0 });
mid.ink(-0.3, 0.5, b => b.line(-200, 1380, 1280, 1380, { w: 6 }), { pen: false });
mid.ink(T2, T2 + 0.6, b => { b.box(650, 1000, 200, 180, { col: '#b8c0c8' }); b.rect(650, 1000, 200, 180, { w: 7 }); b.disc(700, 1070, 20, { col: '#fbf7ee' }); b.disc(800, 1070, 20, { col: '#fbf7ee' }); b.disc(700, 1070, 8, {}); b.disc(800, 1070, 8, {}); b.rect(700, 1125, 100, 24, { w: 4 }); for (let i = 1; i < 4; i++) b.line(700 + i * 25, 1125, 700 + i * 25, 1149, { w: 3, prof: 'flat' }); b.line(750, 1000, 750, 950, { w: 6 }); b.disc(750, 940, 14, { col: 'accent' }); b.box(680, 1190, 140, 150, { col: '#9aa3ad' }); b.rect(680, 1190, 140, 150, { w: 7 }); b.line(680, 1230, 630, 1300, { w: 8 }); b.line(820, 1230, 870, 1300, { w: 8 }); }, { pivot: [750, 1380], fn: t => ({ rot: 0.02 * Math.sin(t * 5) }), ghost: 0 });
mid.live((g, t) => { const sh = cl((t - 0.5) / 0.4), P = NBX.pal(g, 320, 1380, 340, t, { pose: t > D * 0.26 ? 'wave' : 'phone', mood: t < D * 0.26 ? -0.4 : 1, shirt: '#c2412d', bottom: 'pants', hair: 'short' });
  NBX.miniPhone(g, P.hand[0] + 8, P.hand[1] - 34, 0.75, { col: '#2a9d8f', msg: '#c2412d' }); NBX.burst(g, 320, 1040, 190, cl((t - 0.5) / 0.5), { n: 14 });
  NBX.tag(g, 'ഞെട്ടൽ!', 320, 800, sh * (1 - cl((t - D * 0.26) / 0.3)), { size: 52 });
  const md = cl((t - D * 0.28) / 0.35); if (md > 0) { g.save(); g.translate(470, 900); g.scale(NBX.back(md), NBX.back(md)); g.fillStyle = '#c2412d'; g.beginPath(); g.moveTo(-22, -70); g.lineTo(22, -70); g.lineTo(10, -20); g.lineTo(-10, -20); g.fill(); g.fillStyle = '#d9a23a'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.beginPath(); g.arc(0, 20, 48, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = '#2b2420'; g.font = '800 54px Baloo, Inter'; g.textAlign = 'center'; g.fillText('1', 0, 40); g.restore(); NBX.tag(g, 'ആദ്യം ഞാൻ!', 330, 760, md, { size: 46 }); }
  NBX.cross(g, 750, 1150, 130, cl((t - T2 - 0.9) / 0.3), { w: 18 }); NBX.tag(g, 'റോബോട്ടല്ല', 760, 860, cl((t - T2 - 0.6) / 0.3), { size: 46 });
  NBX.ring(g, 320, 1150, 190, 280, cl((t - T2 - 1.5) / 0.4), { w: 10 }); });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'പരത്തുന്നത് നമ്മൾ', 560, 1420, t, T2 + 1.9, { size: 62, rot: -0.04 }); NBX.ticks(g, 4, 6, t); }); };
