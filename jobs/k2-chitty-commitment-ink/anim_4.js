// Macro: a big brass padlock snaps shut today; its key is carried off and hung out of reach; a chitty paper slides in and gets the "registered" stamp.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const S = NBX.scene({ seed: 315 });
const B1 = D * 0.281, B2 = D * 0.596, TC = 0.5;
S.cam([[0, 420, 1060, 1.12], [B1, 480, 1040, 1.05], [B2 + 0.6, 550, 1020, 0.96], [D, 560, 1020, 0.98]]); S.shake(TC + 0.1, 12, 0.4); S.shake(B2 + 1.05, 9, 0.35);
const far = S.layer(0.5), mid = S.layer(1);
far.wash({ e: [330, 1060, 280, 320] }, NB.GOLD, 0.26, { t0: -0.5, dur: 0.8 }); far.wash({ e: [800, 1100, 230, 280] }, '#5f7f96', 0.18, { t0: B2, dur: 1 });
const PX = 330, PY = 1010;                               // top centre of the lock body
// shackle (drawn behind the body); open at first, drops and clicks at TC
mid.ink(-1.2, -0.2, b => { b.curve([[PX - 86, PY + 40], [PX - 86, PY - 110], [PX - 60, PY - 176], [PX, PY - 196], [PX + 60, PY - 176], [PX + 86, PY - 110], [PX + 86, PY + 6]], { w: 34, prof: 'flat', col: '#3a3d42' });
  b.curve([[PX - 78, PY - 20], [PX - 76, PY - 108], [PX - 52, PY - 164], [PX - 6, PY - 182]], { w: 5, prof: 'flat', col: '#9aa0a8' }); },
  { pivot: [PX - 86, PY + 40], t1: -1, fn: t => { const u = NBX.eout(cl((t - TC) / 0.12)); return { dy: -74 * (1 - u), rot: -0.2 * (1 - u) }; } });
mid.ink(-1.6, 0, b => { const body = [[PX - 160, PY], [PX + 160, PY], [PX + 172, PY + 30], [PX + 172, PY + 250], [PX + 150, PY + 280], [PX - 150, PY + 280], [PX - 172, PY + 250], [PX - 172, PY + 30]];
  b.fill(body, { col: '#c9973f', L: 120 }); b.fill([[PX - 172, PY + 190], [PX + 172, PY + 190], [PX + 172, PY + 250], [PX + 150, PY + 280], [PX - 150, PY + 280], [PX - 172, PY + 250]], { col: '#a87a2c', a: 0.7, L: 30 }); b.poly([...body, body[0]], { w: 9 });
  b.line(PX - 164, PY + 44, PX + 164, PY + 44, { w: 3.5, prof: 'flat' }); b.line(PX - 164, PY + 236, PX + 164, PY + 236, { w: 3.5, prof: 'flat' }); for (const x of [-136, 136]) for (const y of [22, 258]) b.disc(PX + x, PY + y, 8, { L: 4 });
  b.disc(PX, PY + 120, 34, { L: 12 }); b.fill([[PX - 13, PY + 130], [PX + 13, PY + 130], [PX + 22, PY + 206], [PX - 22, PY + 206]], { L: 10 }); b.circle(PX, PY + 140, 66, { w: 3, prof: 'flat' }, 84);
  b.curve([[PX - 140, PY + 70], [PX - 146, PY + 130], [PX - 140, PY + 200]], { w: 6, col: '#f0d48a' }); b.hatch(PX + 60, PY + 60, 80, 150, 7, { dx: 16, dy: 8, col: '#8a6524' }); });
mid.ink(-0.3, 0.3, b => { b.curve([[-200, PY + 290], [300, PY + 284], [700, PY + 288], [1280, PY + 282]], { w: 6 }); b.hatch(120, PY + 298, 420, 20, 9, { dx: 26, dy: 4, col: 'gray' }); }, { pen: false });
// nail high on the right, and the key that ends up hanging from it
const NXY = [850, 700];
mid.ink(B1 - 0.3, B1 + 0.1, b => { b.poly([[NXY[0] - 14, NXY[1] - 16], [NXY[0] + 4, NXY[1] + 2]], { w: 7 }); b.disc(NXY[0] - 16, NXY[1] - 18, 8, { L: 3 }); }, { ghost: 0, pen: false });
mid.ink(-1, -0.5, b => NBX.key(b, NXY[0], NXY[1] + 90, 1.05, { rot: Math.PI / 2, w: 11 }), { pivot: NXY, t1: -1, boil: false, fn: t => { const u = NBX.eio(cl((t - B1 - 0.15) / 1.1)), pull = NBX.eio(cl((t - B1 + 0.25) / 0.4)), sw = u >= 1 ? 0.16 * Math.sin((t - B1 - 1.25) * 4.2) * Math.exp(-(t - B1 - 1.25) * 0.5) : 0;
  return { dx: (PX + 222 + 60 * pull - NXY[0]) * (1 - u), dy: (PY + 150 - NXY[1]) * (1 - u) - 170 * Math.sin(Math.PI * u), rot: Math.PI / 2 * (1 - u) + sw }; } });
// the paper
const pin = t => NBX.eout(cl((t - B2) / 0.6)), pm = { pivot: [745, 1140], t1: 0, ghost: 0, fn: t => ({ dx: 520 * (1 - pin(t)), rot: 0.05 + 0.25 * (1 - pin(t)), a: cl((t - B2 + 0.05) / 0.1) }) };
mid.ink(B2, B2 + 0.1, b => { b.push(745, 1140, 1); b.fill([[-150, -190], [150, -190], [150, 190], [-150, 190]], { col: '#fbf7ee', L: 60 }); b.fill([[96, 190], [150, 136], [150, 190]], { col: '#d8cfba', L: 8 }); b.rect(-150, -190, 300, 380, { w: 6 }); b.poly([[96, 190], [96, 136], [150, 136]], { w: 3.5 });
  b.box(-120, -164, 240, 44, { col: '#8fa07a', a: 0.8, L: 20 }); b.text('₹', -96, -130, { size: 38, font: 'Inter', weight: '800', L: 6 }); b.line(-60, -142, 100, -142, { w: 5, prof: 'flat', col: 'paper' });
  for (let i = 0; i < 4; i++) b.scribble(-116, -84 + i * 40, 150 + (i % 2) * 70, { col: 'gray' }); b.scribble(-116, 150, 110, {}); b.line(-116, 164, 10, 164, { w: 2.5, prof: 'flat' }); b.pop(); }, pm);
mid.live((g, t) => {
  NBX.burst(g, PX + 86, PY - 4, 90, cl((t - TC - 0.02) / 0.35), { n: 9, w: 6 });
  NBX.tag(g, 'കമ്മിറ്റ്മെന്റ് ഡിവൈസ്', 420, 725, cl((t - 0.8) / 0.3), { size: 46 });
  const da = cl((t - B1 - 1.3) / 0.4); if (da > 0) { g.save(); g.globalAlpha = da * 0.8; g.strokeStyle = NB.style.accent; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([4, 16]); g.beginPath(); g.moveTo(PX + 200, PY + 110); g.quadraticCurveTo(700, 720, NXY[0] - 50, NXY[1] + 60); g.stroke(); g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'രജിസ്റ്റർ ചെയ്ത', 725, 1150, t, B2 + 1.0, { size: 46, rot: -0.12 });
  NBX.ticks(g, 4, 6, t);
}); };
