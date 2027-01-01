// HOOK · Two tea glasses on one table with a brick wall between them. A gift bounces off the wall. A small request slips through one loosened brick, and the wall starts to come apart.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, eio = NBX.eio, eout = NBX.eout, PI = Math.PI;
const B1 = D * 0.231, B2 = D * 0.403, B3 = D * 0.485, B4 = D * 0.769, INK = '#1b1b1b', RED = '#b5281f', TER = '#c0704a', OC = '#d6ad68', SAGE = '#8fa07a', PAPER = '#f8f3e6', TY = 1300, BH = 60;
const S = NBX.scene({ seed: 881 });
S.cam([[0, 540, 1040, 1.0], [B3, 540, 1036, 1.02], [D, 545, 1030, 1.04]]); S.shake(B2 - 0.25, 8, 0.3); S.shake(B4 + 0.1, 10, 0.4);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [230, 1080, 230, 250] }, OC, 0.28, { t0: -1, dur: 0.5, blur: 30 }); far.wash({ e: [850, 1080, 230, 250] }, '#7d93a8', 0.22, { t0: -1, dur: 0.5, blur: 30 });
mid.ink(-1.4, -0.3, b => { b.box(60, TY, 960, 34, { col: '#b98d5a', L: 50 }); b.rect(60, TY, 960, 34, { w: 6.5 }); b.line(80, TY + 12, 560, TY + 14, { w: 2, col: 'gray', prof: 'flat' }); b.line(620, TY + 20, 990, TY + 18, { w: 2, col: 'gray', prof: 'flat' }); b.line(130, TY + 34, 112, TY + 150, { w: 10, prof: 'flat' }); b.line(950, TY + 34, 968, TY + 150, { w: 10, prof: 'flat' }); }, { pen: false });
mid.ink(-1.8, 0.1, b => NBX.teaGlass(b, 230, TY, 1.45));
mid.ink(-1.4, 0.5, b => NBX.teaGlass(b, 850, TY, 1.45), { pivot: [850, TY], fn: t => ({ dx: -46 * eio(cl((t - B4 - 0.3) / 0.8)) }) });
// bricks: [row, x0, x1]; special ones move
const BR = []; for (let r = 0; r < 9; r++) { if (r % 2 === 0) { BR.push([r, 440, 540], [r, 540, 640]); } else { BR.push([r, 440, 490], [r, 490, 590], [r, 590, 640]); } }
const HOLE = BR.findIndex(q => q[0] === 3 && q[1] === 490), FALL = { [BR.findIndex(q => q[0] === 8 && q[1] === 540)]: [0, 1, 655, TY - 2 * BH], [BR.findIndex(q => q[0] === 8 && q[1] === 440)]: [0.18, -1, 318, TY - BH], [BR.findIndex(q => q[0] === 7 && q[1] === 590)]: [0.3, 1, 690, TY - 3 * BH], [BR.findIndex(q => q[0] === 5 && q[1] === 490)]: [0.45, -1, 332, TY - 2 * BH] };
function brick(g, x, y, w, rot, i, a = 1) { g.save(); g.globalAlpha = a; g.translate(x + w / 2, y + BH / 2); g.rotate(rot); g.fillStyle = ['#c0704a', '#b8653f', '#c97c55', '#b56a48'][i % 4]; g.fillRect(-w / 2, -BH / 2, w, BH); g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(-w / 2 + 5, -BH / 2 + 5, w - 10, 9); g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeRect(-w / 2, -BH / 2, w, BH); g.strokeStyle = 'rgba(27,27,27,0.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 12, 8 + (i % 3) * 4); g.lineTo(-w / 2 + 12 + w * 0.4, 10 + (i % 3) * 4); g.stroke(); g.restore(); }
function gift(g, x, y, rot, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.fillStyle = SAGE; g.fillRect(-52, -84, 104, 84); g.fillStyle = '#7d8f69'; g.fillRect(-58, -100, 116, 24); g.fillStyle = RED; g.fillRect(-9, -100, 18, 100); g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeRect(-52, -84, 104, 84); g.strokeRect(-58, -100, 116, 24); g.beginPath(); g.moveTo(0, -100); g.bezierCurveTo(-46, -150, -66, -104, 0, -100); g.bezierCurveTo(46, -150, 66, -104, 0, -100); g.fillStyle = RED; g.fill(); g.stroke(); g.restore(); }
mid.live((g, t) => {
  NBX.steam(g, 230, TY - 236, 1.3, t, { h: 150 }); NBX.steam(g, 850 - 46 * eio(cl((t - B4 - 0.3) / 0.8)), TY - 236, 1.3, t + 1.3, { h: 150 });
  // hole glow behind
  const hp = eio(cl((t - B3 - 0.1) / 0.45)); if (hp > 0) { g.fillStyle = INK; g.fillRect(490, TY - 4 * BH, 100, BH); NB.glow(g, 540, TY - 3.5 * BH, 130, 'rgba(245,197,66,0.9)', 0.8 * hp); g.fillStyle = '#f6e3a8'; g.fillRect(496, TY - 4 * BH + 6, 88, BH - 12); }
  // the note (the request) through the hole
  const np = cl((t - B3 - 0.35) / (D * 0.16)); if (np > 0) { const x = 330 + 400 * eio(np), y = TY - 3.5 * BH + 4 * Math.sin(t * 5) + (np >= 1 ? 0 : 0); g.save(); g.translate(x, y); g.rotate(-0.05 + 0.04 * Math.sin(t * 4)); g.fillStyle = 'rgba(40,30,20,0.2)'; g.fillRect(-36, -16, 84, 44); g.fillStyle = PAPER; g.fillRect(-42, -22, 84, 44); g.strokeStyle = INK; g.lineWidth = 3.5; g.strokeRect(-42, -22, 84, 44); g.font = '800 40px Baloo, Inter'; g.textAlign = 'center'; g.fillStyle = RED; g.fillText('?', 0, 14); g.restore(); }
  BR.forEach(([r, x0, x1], i) => { const y = TY - (r + 1) * BH; let x = x0, yy = y, rot = 0;
    if (i === HOLE) { const u = cl((t - B3 - 0.1) / 0.7); if (u > 0) { const e = eio(Math.min(1, u * 1.6)), f = cl((u - 0.5) / 0.5); x = x0 + 50 * e * 0 ; g.save(); g.restore(); const px = x0 + 6 * e, zx = 640 + 40 * f; x = x0 + 150 * e + 10 * f; yy = y + (TY - BH - y) * f * f; rot = f * 0.5 * (f < 1 ? 1 : 1); if (f >= 1) { rot = 0.12; } } }
    else if (FALL[i]) { const [dl, dir, tx, land] = FALL[i], u = cl((t - B4 - dl) / 0.7); if (u > 0) { x = x0 + (tx - x0) * eout(u); yy = y - 60 * Math.sin(PI * Math.min(1, u * 1.2)) * (1 - u) + (land - y) * u * u; rot = dir * PI * u + 0.05 * dir * (i % 3) * u; } }
    else if (t > B4) { const k = cl((t - B4) / 0.3) * (1 - cl((t - B4 - 0.5) / 0.5)); rot = 0.02 * Math.sin(t * 40 + i) * k; }
    brick(g, x, yy, x1 - x0, rot, i); });
  // cracks after B4
  const cp = cl((t - B4 - 0.15) / 0.5); if (cp > 0) { g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round'; for (const P of [[[470, TY - 5 * BH], [486, TY - 4.2 * BH], [462, TY - 3.4 * BH], [480, TY - 2.5 * BH], [466, TY - 1.8 * BH]], [[600, TY - 2.8 * BH], [580, TY - 2 * BH], [606, TY - 1.2 * BH], [590, TY - 0.3 * BH]]]) { g.beginPath(); const n = (P.length - 1) * cp; for (let k = 0; k <= Math.floor(n); k++) g.lineTo(P[k][0], P[k][1]); const k = Math.floor(n); if (k < P.length - 1) g.lineTo(P[k][0] + (P[k + 1][0] - P[k][0]) * (n - k), P[k][1] + (P[k + 1][1] - P[k][1]) * (n - k)); g.stroke(); } }
  for (let i = 0; i < 8; i++) { const u = cl((t - B4 - 0.1 - i * 0.05) / 0.9); if (u > 0 && u < 1) { g.fillStyle = 'rgba(150,90,60,0.5)'; g.globalAlpha = 1 - u; g.beginPath(); g.arc(540 + (i - 3.5) * 30 * (1 + u), TY - 8 * BH + 200 * u * u + (i % 3) * 30, 6 - 3 * u, 0, 6.3); g.fill(); g.globalAlpha = 1; } }
  // the gift: arcs to the wall, bounces back, crossed out
  const gu = cl((t - B1) / Math.max(0.5, B2 - B1 - 0.2)), ga = cl((t - B1) / 0.15) * (1 - cl((t - B3 + 0.1) / 0.3));
  if (ga > 0) { let x, y, rot; if (gu < 0.6) { const u = gu / 0.6; x = 300 + 84 * u; y = TY - 40 - 330 * Math.sin(PI * 0.5 * u); rot = 0.5 * u; } else { const u = (gu - 0.6) / 0.4; x = 384 - 40 * u; y = TY - 370 + 370 * u * u; rot = 0.5 - 0.85 * u; } if (gu >= 1) { x = 344; y = TY; rot = -0.12; }
    gift(g, x, y, rot, ga); NBX.burst(g, 430, TY - 380, 70, cl((gu - 0.58) / 0.25), { n: 7, w: 6, col: INK }); NBX.cross(g, 344, TY - 56, 70, cl((t - B2 + 0.05) / 0.3), { w: 14 }); }
  NBX.tag(g, 'ചെറിയ സഹായം', 540, 690, cl((t - B3 - 0.1) / 0.3), { size: 58, col: RED });
});
mid.ink(B4 + 0.5, B4 + 0.95, b => NBX.qmark(b, 850, 840, 0.5), { ghost: 0, pivot: [850, 900], fn: t => ({ s: 1 + 0.06 * Math.sin(t * 5) }) });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.ticks(g, 0, 6, t); }); };
