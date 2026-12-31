// The tape measure is in our yard, but its blade runs over the wall to the neighbour's roof: our own house stays grey and unmeasured. Then the tape snaps back and a paper window is held up: through it the same house is in warm colour.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const B1 = D * 0.348, B2 = D * 0.526, GY = 1378, HX = 335, TERRA = '#b5633a', TX = 520, TY = GY - 78, EX = 792, EY = 872;
function home(b, x, y, s, grey) { b.push(x, y, s); const C = grey ? { wall: '#eee9dc', band: '#c9c4b6', roof: '#cfcabd', tile: 'rgba(40,36,32,0.3)', door: '#b9b3a6', win: '#e4e2da', ln: 'gray' } : { wall: '#f3dfae', band: '#c9a25a', roof: TERRA, tile: '#7a3a20', door: '#7a5632', win: '#f6cf6a', ln: null };
  b.box(-150, -172, 300, 172, { col: C.wall, L: 50 }); b.fill([[-150, -172], [150, -172], [150, -130], [-150, -130]], { col: C.band, a: 0.4, L: 10 });
  const roof = [[-196, -168], [-112, -290], [112, -290], [196, -168]]; b.fill(roof, { col: C.roof, L: 50 }); b.poly([...roof, roof[0]], { w: 6.5, col: C.ln });
  for (let r = 1; r < 5; r++) b.line(-196 + r * 18, -168 - r * 25 + 2, 196 - r * 18, -168 - r * 25 + 2, { w: 2.4, col: C.tile, prof: 'flat' }); for (let i = -7; i <= 7; i++) b.line(i * 24, -286, i * 26.5, -172, { w: 2, col: C.tile, prof: 'flat', amp: 0.5 });
  b.poly([[-150, -168], [-150, 0], [150, 0], [150, -168]], { w: 6, col: C.ln }); b.box(-168, 0, 336, 14, { col: '#c9c1ad', L: 10 }); b.rect(-168, 0, 336, 14, { w: 4.5, col: C.ln });
  b.box(-30, -124, 60, 124, { col: C.door, L: 14 }); b.rect(-30, -124, 60, 124, { w: 4.5, col: C.ln }); b.line(0, -124, 0, 0, { w: 2.4, prof: 'flat', col: C.ln });
  for (const wx of [-98, 98]) { b.box(wx - 28, -122, 56, 62, { col: C.win, L: 8 }); b.rect(wx - 28, -122, 56, 62, { w: 4, col: C.ln }); b.line(wx, -122, wx, -60, { w: 2.4, prof: 'flat', col: C.ln }); b.line(wx - 28, -92, wx + 28, -92, { w: 2.4, prof: 'flat', col: C.ln }); }
  if (!grey) { for (const [bx, r] of [[-190, 34], [-226, 22], [200, 28]]) { b.disc(bx, -r * 0.7, r, { col: '#7d8f62', L: 8 }, r * 0.8); b.arc(bx, -r * 0.7, r, 3.3, 6.2, { w: 3.5 }, r * 0.8); } for (const [fx, fy] of [[-204, -44], [-176, -30], [208, -40]]) b.disc(fx, fy, 6, { col: '#c2412d', L: 3 }); }
  b.pop(); }
const S = NBX.scene({ seed: 525, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 600, 1060, 1.0], [B1, 620, 1040, 1.03], [B2, 600, 1050, 1.02], [B2 + 1.2, 440, 1085, 1.06], [D, 430, 1090, 1.09]]);
const sky = S.layer(0.25), far = S.layer(0.6), mid = S.layer(1);
sky.wash({ e: [860, 800, 260, 160] }, NB.GOLD, 0.26, { t0: -1, dur: 0.6, blur: 30 }); sky.live((g, t) => NBX.birds(g, t, { n: 3, y: 690, speed: 22, x0: 100, s: 0.8 }));
far.ink(-1.6, 0.2, b => NBX.palm(b, 60, GY + 10, 0.95, { lean: -24 }), { pivot: [60, GY], sway: 0.012, pen: false });
mid.wash({ r: [-300, GY + 6, 1700, 80] }, '#b9a06a', 0.3, { t0: -1, dur: 0.5, blur: 12 });
mid.ink(-0.5, 0.3, b => NBX.ground(b, -260, 1340, GY + 2, { tufts: 6, stones: 3 }), { pen: false });
mid.ink(-1.8, 0.1, b => home(b, HX, GY, 1.0, true), { pen: false });
mid.ink(-0.4, 0.9, b => { b.arc(HX, GY - 150, 230, 3.5, 5.9, { w: 3, col: 'gray', dash: [5, 14] }, 210); });
// the neighbour's house: two floors, a balcony, fresh paint
mid.ink(-2.2, 0.1, b => { b.push(900, GY, 1);
  b.box(-170, -430, 340, 430, { col: '#f0dcae', L: 60 }); const roof = [[-206, -426], [-120, -540], [140, -540], [206, -426]]; b.fill(roof, { col: TERRA, L: 40 }); b.poly([...roof, roof[0]], { w: 6.5 }); for (let r = 1; r < 5; r++) b.line(-206 + r * 20, -426 - r * 23, 206 - r * 16, -426 - r * 23, { w: 2.4, col: '#7a3a20', prof: 'flat' });
  b.poly([[-170, -426], [-170, 0], [170, 0], [170, -426]], { w: 6 }); b.box(-190, -232, 380, 16, { col: '#d9c9a8', L: 10 }); b.rect(-190, -232, 380, 16, { w: 4.5 });
  for (let i = 0; i < 9; i++) b.line(-180 + i * 45, -292, -180 + i * 45, -232, { w: 3, prof: 'flat' }); b.line(-190, -294, 190, -294, { w: 5 });
  for (const [wx, wy] of [[-100, -400], [40, -400], [-100, -180]]) { b.box(wx - 32, wy, 64, 84, { col: '#dfe7e4', L: 8 }); b.rect(wx - 32, wy, 64, 84, { w: 4 }); b.line(wx, wy, wx, wy + 84, { w: 2.4, prof: 'flat' }); }
  b.box(20, -150, 76, 150, { col: '#7a5632', L: 14 }); b.rect(20, -150, 76, 150, { w: 4.5 }); b.pop(); }, { pen: false });
mid.ink(-1.4, 0.2, b => { b.box(628, 1236, 54, GY - 1236, { col: '#b5835a', L: 30 }); b.box(618, 1220, 74, 18, { col: '#d9c9a8', L: 8 }); b.rect(618, 1220, 74, 18, { w: 4.5 }); b.poly([[628, 1238], [628, GY], [682, GY], [682, 1238]], { w: 6 }); for (let r = 1; r < 5; r++) b.line(630, 1238 + r * 28, 680, 1238 + r * 28, { w: 2.4, col: '#7a4a2a', prof: 'flat' }); }, { pen: false });
const ext = t => t < B2 ? NBX.eout(cl((t - 0.15) / Math.max(0.5, B1 * 0.6))) : 1 - NBX.eio(cl((t - B2) / 0.28));
mid.live((g, t) => {
  const e = ext(t), out = cl((t - B2 - 0.22) / 0.2), ang = Math.atan2(EY - TY, EX - TX), len = Math.hypot(EX - TX, EY - TY) * e;
  if (out < 1) { g.save(); g.globalAlpha = 1 - out; g.translate(TX, TY + out * 50);
    // blade with ticks and numbers
    g.save(); g.rotate(ang); g.fillStyle = '#e2c25a'; g.strokeStyle = '#2b2420'; g.lineWidth = 4; g.beginPath(); g.rect(0, -15, len, 30); g.fill(); g.stroke(); g.lineWidth = 3; for (let x = 24; x < len - 6; x += 24) { g.beginPath(); g.moveTo(x, -15); g.lineTo(x, (x / 24) % 5 === 0 ? 5 : -3); g.stroke(); } if (len > 20) { g.fillStyle = '#c2412d'; g.fillRect(len - 4, -24, 12, 48); g.strokeRect(len - 4, -24, 12, 48); } g.restore();
    // case, and the hand that holds it
    g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; g.lineWidth = 56; g.beginPath(); g.moveTo(-150, 330); g.lineTo(-44, 70); g.stroke(); g.strokeStyle = '#f4ecd8'; g.lineCap = 'butt'; g.lineWidth = 60; g.beginPath(); g.moveTo(-150, 330); g.lineTo(-98, 200); g.stroke();
    NBX.now(g, b => { const cs = [[-62, -58], [50, -58], [66, -42], [66, 58], [-62, 58]]; b.fill(cs, { col: '#c9a25a' }); b.poly([...cs, cs[0]], { w: 6 }); b.circle(0, 0, 30, { w: 4 }); b.disc(0, 0, 9, {}); b.box(40, -20, 30, 40, { col: '#8a8f94' }); }, 17);
    g.fillStyle = '#1b1b1b'; g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; g.lineWidth = 24; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-70, -30 + i * 26); g.lineTo(-22, -34 + i * 26); g.stroke(); } g.beginPath(); g.ellipse(-70, 20, 30, 58, 0.1, 0, 6.3); g.fill(); g.restore(); }
  NBX.ring(g, 900, 890, 250, 110, cl((t - B1) / 0.5) * (t < B2 + 0.2 ? 1 : 0), { w: 8 });
  // the paper window, held up in front of our own house
  const fu = NBX.eio(cl((t - B2 - 0.2) / 0.9)); if (fu > 0) { const ox = (1 - fu) * -760, rot = (1 - fu) * -0.25 + 0.012 * Math.sin(t * 1.6), cx = HX, cy = GY - 190, hw = 236, hh = 190, bd = 40; g.save(); g.translate(cx + ox, cy); g.rotate(rot);
    g.save(); g.beginPath(); g.rect(-hw, -hh, 2 * hw, 2 * hh); g.clip(); g.fillStyle = '#fbf2da'; g.fillRect(-hw, -hh, 2 * hw, 2 * hh); const gl = g.createRadialGradient(40, -110, 10, 40, -110, 330); gl.addColorStop(0, 'rgba(240,180,80,0.6)'); gl.addColorStop(1, 'rgba(240,180,80,0)'); g.fillStyle = gl; g.fillRect(-hw, -hh, 2 * hw, 2 * hh); g.fillStyle = 'rgba(125,143,98,0.5)'; g.fillRect(-hw, 150, 2 * hw, 40);
    g.rotate(-rot); g.translate(-ox, 0); NBX.now(g, b => home(b, 0, 190, 1.0, false), 19);
    for (let i = 0; i < 5; i++) { const q = ((t * 0.5 + i / 5) % 1), s2 = 15 * Math.sin(PI * q), sx = -170 + ((i * 97) % 340), sy = -170 + ((i * 61) % 260); g.fillStyle = 'rgba(255,250,225,0.95)'; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? s2 * 0.25 : s2, a = k * PI / 4; g.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } g.fill(); }
    g.restore();
    g.fillStyle = 'rgba(40,30,20,0.2)'; g.beginPath(); g.rect(-hw - bd + 8, -hh - bd + 12, 2 * (hw + bd), 2 * (hh + bd)); g.rect(-hw, -hh, 2 * hw, 2 * hh); g.fill('evenodd');
    g.fillStyle = '#f6efdc'; g.strokeStyle = '#2b2420'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.rect(-hw - bd, -hh - bd, 2 * (hw + bd), 2 * (hh + bd)); g.rect(-hw, -hh, 2 * hw, 2 * hh); g.fill('evenodd'); g.strokeRect(-hw - bd, -hh - bd, 2 * (hw + bd), 2 * (hh + bd)); g.strokeRect(-hw, -hh, 2 * hw, 2 * hh);
    g.strokeStyle = 'rgba(43,36,32,0.35)'; g.lineWidth = 2.4; g.setLineDash([8, 10]); g.strokeRect(-hw - bd / 2, -hh - bd / 2, 2 * hw + bd, 2 * hh + bd); g.setLineDash([]);
    g.strokeStyle = '#1b1b1b'; g.lineCap = 'round'; g.lineWidth = 54; g.beginPath(); g.moveTo(-hw - 190, hh + 330); g.lineTo(-hw - 6, hh + 60); g.stroke(); g.lineWidth = 26; g.beginPath(); g.moveTo(-hw - 10, hh + 40); g.lineTo(-hw + 26, hh - 4); g.stroke(); g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.tag(g, 'അടുത്തുള്ള ആൾ', 590, 730, cl((t - B1 - 0.3) / 0.3) * (1 - cl((t - B2) / 0.3)), { size: 54, lineCol: 'accent' });
  NBX.tag(g, 'സ്വന്തം വീട്', 560, 760, cl((t - B2 - 1.2) / 0.3), { size: 62 });
  NBX.ticks(g, 4, 6, t);
}); };
