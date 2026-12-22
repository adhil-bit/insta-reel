const c = makeCanvas(), g = c.getContext("2d"), D = DURATION, S = ST, { seg, io, out, back, lerp: L } = ST, BADGE = "സത്യം #30";
const cast = ['uncle', 'maya', 'boy', 'ammamma', 'anu', 'man', 'kid', 'appuppan', 'maya', 'boy', 'uncle', 'anu', 'man', 'ammamma', 'kid'];
const tops = ['#ff6f59', '#ffc233', '#2fa7a0', '#8f7bea', '#5fae5b', '#4d7be0', '#ff8fb0'];
window.renderFrame = t => {
  const swap = 4.55, half = 6.1, els = 7.35;
  if (t < swap) {
    const cam = { x: 540, y: 1010, z: 1.5 - io(seg(t, .1, 3.2)) * .48 };
    S.layer(g, cam, .5, () => { S.sky(g, ['#0f7f86', '#19a79f', '#7fd9b8']); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + t * .06; S.poly(g, [[540, 1000], [540 + Math.cos(a) * 1700, 1000 + Math.sin(a) * 1700], [540 + Math.cos(a + .2) * 1700, 1000 + Math.sin(a + .2) * 1700]], 'rgba(255,255,255,.06)', 0); } });
    S.layer(g, cam, 1, () => { for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const i = r * 5 + q, w = cast[i % cast.length], dl = Math.hypot(q - 2, r - 1.2) * .22, k = back(seg(t, -.45 + dl, -.1 + dl)), x = 540 + (q - 2) * 228 + (r % 2 ? 60 : -40), y = 1080 + r * 215; if (k <= 0) continue; const old = w === 'ammamma' || w === 'appuppan';
      S.person(g, x, y + (1 - k) * 260, .74 + r * .05, w, { t: t + i * .4, seed: i + 1, exp: ['calm', 'happy', 'think', 'calm', 'smug'][i % 5], look: [Math.sin(t + i) * .5, 0], wear: old ? {} : { top: tops[i % 7], top2: S.mixCol(tops[i % 7], '#2a1838', .22) } }); } });
    S.tag(g, '2010', 225, 700, seg(t, .7, 1.05), { size: 84, rot: -.06 });
    S.tag(g, Math.round(L(0, 2250, out(seg(t, 2.6, 4)))).toLocaleString('en-IN') + ' പേർ', 720, 705, seg(t, 2.5, 2.85), { size: 72, bg: '#fff', rot: .04 });
    S.finish(g, t, { badge: BADGE, fade: Math.max(1 - seg(t, 0, .18), 0) });
  } else {
    const u = t - swap, fl = io(seg(t, swap + .5, half + .5)), cam = { x: 540, y: 1000, z: 1.02 + io(seg(u, 0, D - swap)) * .07 };
    S.layer(g, cam, .3, () => { S.sky(g, ['#ffb36b', '#ffd08a', '#ffe9c2']); });
    S.layer(g, cam, .55, () => {   // two worlds: desk side, dream side
      g.save(); g.beginPath(); g.moveTo(560, -400); g.lineTo(1700, -400); g.lineTo(1700, 2400); g.lineTo(430, 2400); g.closePath(); g.clip(); S.sky(g, ['#4a4fc4', '#7a78e0', '#c9b8f5']); S.stars(g, t, 30, 3, 480, 560, 700, 700); g.restore();
      S.line(g, [[572, -400], [418, 2400]], '#fff', 14, [40, 30]);
      S.rect(g, 60, 700, 300, 230, 18, '#8fd8ee', 9); S.line(g, [[210, 700], [210, 930]], S.INK, 8); S.cloud(g, 130 + (u * 14) % 120, 800, .22, '#fff', 0);
    });
    S.layer(g, cam, 1, () => {
      const px = 285, py = 1215, by = L(py - 260, 860, fl) + Math.sin(t * 1.8) * 12, bx = L(px, 775, fl);
      S.person(g, px, py, 1.05, 'boy', { t, seed: 5, exp: S.mix('calm', 'think', fl), look: [fl * 1, -fl * .8], tilt: fl * .06, L: [-120, 250], R: [130, 240] });
      S.curve(g, [px + 6, py - 250, L(px, 560, fl), py - 260 - fl * 40, L(px, 560, fl), by + 130, bx, by + 92], '#fff', 9);
      S.rect(g, -160, 1478, 590, 900, 0, '#9a5a37', 9); for (let i = 0; i < 2; i++) { S.rect(g, -120 + i * 270, 1560, 240, 210, 14, '#b06a3f', 8); S.ell(g, i * 270, 1665, 13, 13, '#ffd86b', 5); } S.rect(g, -190, 1424, 650, 62, 14, '#c47c4d', 9);
      S.rect(g, 176, 1286, 236, 144, 16, '#d8d3ea', 8); S.ell(g, 294, 1356, 15, 15, '#fff', 0); S.rect(g, 20, 1352, 74, 76, 12, '#ff6f59', 7); S.curve(g, [94, 1370, 124, 1388, 94, 1408], S.INK, 8); for (const q of [0, 1]) S.curve(g, [44 + q * 26, 1336, 30 + q * 26 + Math.sin(t * 3 + q) * 10, 1306, 48 + q * 26, 1276], 'rgba(255,255,255,.75)', 7);
      if (fl > .02) { S.glow(g, bx, by, 330, 'rgba(255,190,210,.55)', fl); S.brain(g, bx, by, .5 + fl * .72, t);
        const k = seg(t, els - .5, els); [['ok?', 915, 700, 0], ['🏖', 620, 715, .15], ['🍛', 965, 990, .3]].forEach(([w, x, y, d]) => { const kk = seg(t, half - .1 + d, half + .25 + d); if (w === 'ok?') S.bubble(g, w, x, y + Math.sin(t * 2 + x) * 8, kk, { size: 50, noTail: 1 }); else if (kk > 0) S.at(g, x, y + Math.sin(t * 2 + x) * 8, back(kk), 0, () => { S.ell(g, 0, 0, 62, 62, '#fff', 7); if (w === '🏖') { S.rect(g, -44, 14, 88, 26, 8, '#ffd98a', 5); S.shape(g, () => { g.moveTo(-40, -6); g.quadraticCurveTo(0, -58, 40, -6); g.closePath(); }, '#ff5d73', 6); S.line(g, [[0, -30], [8, 22]], S.INK, 6); } else { S.shape(g, () => { g.moveTo(-42, 0); g.lineTo(42, 0); g.quadraticCurveTo(34, 38, 0, 38); g.quadraticCurveTo(-34, 38, -42, 0); }, '#3fb6a8', 6); S.shape(g, () => { g.moveTo(-34, 0); g.quadraticCurveTo(0, -44, 34, 0); }, '#fff8e2', 6); } }); }); }
    });
    const n = Math.round(47 * out(seg(t, half - .15, half + .75))); if (t > half - .15) { S.at(g, 745, 1215, back(seg(t, half - .15, half + .15)), -.04, () => { S.text(g, n + '%', 0, 0, { size: 210, col: '#ffd23f' }); }); S.burst(g, 745, 1210, t, half + .7, '#fff', 14, 240); }
    S.tag(g, 'ഇവിടെ', 205, 1010 - 60, 0, {}); S.tag(g, 'മറ്റെവിടെയോ', 760, 1340, seg(t, els, els + .3), { size: 58, bg: '#fff' });
    S.finish(g, t, { badge: BADGE, vig: .24, scrim: .34, fade: 1 - seg(u, 0, .16) });
  }
};
