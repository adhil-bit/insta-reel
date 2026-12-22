const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, BADGE = "സത്യം #30";
window.renderFrame = t => {
  const ok = 2.45, late = seg(t, 3.0, 4.6), sh = S.shake(t, ok, 20), push = io(seg(t, 0, 2.6)) * .1 + io(seg(t, 2.6, D)) * .16;
  const cam = { x: 540 + sh[0], y: 1010 + sh[1], z: 1.04 + push };
  S.layer(g, cam, .35, () => {   // room
    S.sky(g, ['#1c1a4a', '#2b2766', '#3a2f74']);
    for (let i = 0; i < 9; i++) S.rect(g, -60 + i * 140, -200, 70, 2400, 0, 'rgba(255,255,255,.028)', 0);
    S.rect(g, 640, 600, 330, 430, 18, '#0f1838', 12, '#120c2e'); g.save(); g.beginPath(); g.roundRect(640, 600, 330, 430, 18); g.clip(); S.stars(g, t, 26, 4, 640, 600, 330, 430); S.moon(g, 740 + late * 130, 760 - late * 60, 52); g.restore();
    S.line(g, [[805, 600], [805, 1030]], '#120c2e', 12); S.line(g, [[640, 815], [970, 815]], '#120c2e', 12);
    for (const [x, d] of [[600, 1], [1010, -1]]) S.shape(g, () => { const w = Math.sin(t * 1.1) * 8; g.moveTo(x - 60, 560); g.lineTo(x + 60, 560); g.quadraticCurveTo(x + 40 + d * 20 + w, 850, x + 70 + w, 1110); g.lineTo(x - 70 + w, 1110); g.quadraticCurveTo(x - 40 + w, 850, x - 60, 560); }, '#6a4fc0', 8, '#120c2e');
    S.clock(g, 210, 760, 92, 1 + late * 3.4);
  });
  S.layer(g, cam, .7, () => {   // headboard, pillow
    S.rect(g, -120, 1090, 1320, 420, 70, '#5a3a78', 10, '#120c2e'); S.rect(g, -70, 1130, 1220, 340, 50, '#6d4a8f', 0);
    S.rect(g, 210, 1110, 640, 330, 120, '#c9c2ee', 9, '#120c2e'); S.curve(g, [270, 1180, 520, 1120, 790, 1180], '#a99fd8', 8);
  });
  S.layer(g, cam, 1, () => {
    const e = t < ok ? S.mix('happy', 'think', seg(t, .6, 1.8)) : S.mix(S.mix('shock', 'worry', seg(t, ok + .25, ok + .8)), 'wideawake', seg(t, 3.3, 3.9));
    S.glow(g, 520, 1420, 620, 'rgba(120,220,255,.55)', .8);
    S.person(g, 510, 1215, 1.5, 'anu', { t, seed: 2, exp: e, look: t < ok + .5 ? [.15, 1] : [Math.sin(t * 2.6) * .8, -.1], tilt: Math.sin(t * .9) * .03, wear: { top: '#8f7bea', top2: '#6f5bd0' }, sleeve: 1, under: 'rgba(120,225,255,.85)', L: [-62, 236], R: [70, 240], frontArms: 1 });
    // blanket
    S.shape(g, () => { g.moveTo(-200, 1580); g.bezierCurveTo(140, 1500, 330, 1600, 540, 1560); g.bezierCurveTo(760, 1520, 940, 1590, 1300, 1530); g.lineTo(1300, 2300); g.lineTo(-200, 2300); g.closePath(); }, '#ff8f7a', 10, '#120c2e');
    for (let i = 0; i < 6; i++) S.ell(g, 60 + i * 200, 1720 + (i % 2) * 110, 26, 26, '#ffd7a8', 0);
    S.phoneBack(g, 512, 1530, 1.75, .04);
  });
  S.layer(g, cam, 1, () => {
    const k = seg(t, ok, ok + .32); S.bubble(g, 'ok', 800, 1085, k, { size: 140, w: 290, h: 210, tx: -170, ty: 250, rot: .05 + Math.sin(t * 3) * .02 }); S.burst(g, 800, 1085, t, ok + .05, '#ffd23f', 14, 210);
  });
  S.finish(g, t, { vig: .5, scrim: .2 });
};
