// TWIST · Macro on the letter: the quill dates it from Kannur, then writes the one sentence that matters. A cloth rubs across the page: the scrawl fades, that line stays, and is stamped.
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl, PI = Math.PI;
const T1 = D * 0.108, T2 = D * 0.418, T3 = D * 0.741, LX = 540, LY = 1075, KY = LY - 6, KEY = 'ആരാധനയോളം പോന്ന ബഹുമാനം';
const S = NBX.scene({ seed: 305, wipeIn: true, wipeDur: 0.13 });
S.cam([[0, 560, 1010, 1.1], [T1 + 1.2, 580, 1000, 1.1], [T2 + 0.4, 540, 1090, 1.03], [T3, 540, 1100, 1.0], [D, 540, 1105, 1.03]]);
const far = S.layer(0.6), mid = S.layer(1);
far.wash({ r: [-300, 640, 1700, 900] }, '#5f7a8a', 0.24, { t0: -1, dur: 0.5, blur: 30 });
far.wash({ e: [110, 760, 260, 220] }, NB.GOLD, 0.4, { t0: -1, dur: 0.5, blur: 30, m: { breathe: 0.04, hz: 1.3 } });
mid.ink(-2, -0.3, b => { b.push(LX, LY);
  const sh = [[-408, -378], [400, -386], [410, 300], [356, 362], [-400, 366]]; b.fill(sh.map(p => [p[0] + 12, p[1] + 14]), { col: 'rgba(40,50,60,0.22)' }); b.fill(sh, { col: '#f6efdc', L: 80 }); b.poly([...sh, sh[0]], { w: 6 });
  b.fill([[410, 300], [356, 362], [350, 296]], { col: '#ddd0b0', L: 10 }); b.poly([[410, 300], [350, 296], [356, 362]], { w: 4 });
  b.line(-400, -130, 402, -134, { w: 2, col: 'pale', prof: 'flat' }); b.line(-400, 120, 404, 116, { w: 2, col: 'pale', prof: 'flat' });
  b.disc(250, 262, 44, { col: 'accent', a: .92, L: 30 }); b.circle(250, 262, 29, { w: 3, col: 'paper', prof: 'flat' }); b.line(234, 262, 266, 262, { w: 3, col: 'paper', prof: 'flat' }); b.line(250, 246, 250, 278, { w: 3, col: 'paper', prof: 'flat' });
  b.pop(); }, { pen: false });
const fade = { ghost: 0, pen: false, t1: 0, fn: t => ({ a: 1 - 0.8 * cl((t - T3 - 0.25) / 1.0) }) };
const G1 = [[-330, -200, 660], [-330, -152, 520]], G2 = [[-330, 78, 660], [-330, 126, 660], [-330, 174, 400]];
mid.ink(0.1, T1 - 0.05, b => { b.push(LX, LY); G1.forEach(([x, y, w]) => b.scribble(x, y, w, { h: 6, w: 3.4 })); b.pop(); }, fade);
mid.ink(T1 + 1.45, T2 - 0.15, b => { b.push(LX, LY); G2.forEach(([x, y, w]) => b.scribble(x, y, w, { h: 6, w: 3.4 })); b.scribble(-20, 262, 170, { h: 9, w: 3.4 }); b.pop(); }, fade);
const quill = (g, x, y, rot, s) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  g.fillStyle = '#f7f2e4'; g.strokeStyle = '#1b1b1b'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(0, -84); g.bezierCurveTo(-58, -130, -52, -250, -6, -330); g.bezierCurveTo(8, -336, 14, -330, 12, -318); g.bezierCurveTo(54, -240, 44, -140, 0, -84); g.closePath(); g.fill(); g.stroke();
  g.lineWidth = 2.2; for (let i = 0; i < 9; i++) { const yy = -110 - i * 24; g.beginPath(); g.moveTo(1, yy); g.lineTo(-34 + i * 2.4, yy - 26); g.moveTo(1, yy); g.lineTo(30 - i * 1.8, yy - 24); g.stroke(); }
  g.lineWidth = 5; g.beginPath(); g.moveTo(0, -4); g.lineTo(2, -322); g.stroke(); g.fillStyle = '#1b1b1b'; g.beginPath(); g.moveTo(0, 2); g.lineTo(-7, -30); g.lineTo(7, -30); g.closePath(); g.fill(); g.restore(); };
const ef = p => p < .5 ? p * (.6 + .8 * p) : 1 - (1 - p) * (.6 + .8 * (1 - p)), eio = NBX.eio;
const along = (rows, f) => { const tot = rows.reduce((s, r) => s + r[2], 0); let d = f * tot; for (const [x, y, w] of rows) { if (d <= w) return [LX + x + d, LY + y]; d -= w; } const r = rows[rows.length - 1]; return [LX + r[0] + r[2], LY + r[1]]; };
const KT0 = T2 + 0.05, KT1 = T2 + 2.0, HT0 = T1 + 0.05, HT1 = T1 + 1.3;
const SEG = [[0.1, T1 - 0.05, p => along(G1, ef(p))], [HT0, HT1, p => p < 0.42 ? [LX + 130 + 200 * eio(p / 0.42), LY - 296] : [LX + 60 + 300 * eio((p - 0.42) / 0.58), LY - 244]], [T1 + 1.45, T2 - 0.15, p => along(G2, ef(p))], [KT0, KT1, p => [LX - 320 + 640 * eio(p), KY]]];
const qpos = t => { let prev = [LX + 300, LY - 120]; for (const [a, b2, fn] of SEG) { if (t < a) return prev; if (t <= b2) { const q = fn((t - a) / (b2 - a)), k = cl((t - a) / 0.14); return [NBX.mix(prev[0], q[0], k), NBX.mix(prev[1], q[1], k)]; } prev = fn(1); } const k = eio(cl((t - KT1) / 0.6)); return [NBX.mix(prev[0], LX + 470, k), NBX.mix(prev[1], LY + 150, k)]; };
mid.live((g, t) => {
  NBX.write(g, 'കണ്ണൂർ', LX + 130, LY - 306, cl((t - HT0) / (0.42 * (HT1 - HT0))), { size: 54, align: 'left' });
  NBX.write(g, '31 · 12 · 1805', LX + 60, LY - 238, cl((t - HT0 - 0.42 * (HT1 - HT0)) / (0.58 * (HT1 - HT0))), { size: 46, align: 'left', col: 'accent' });
  NBX.hilite(g, LX - 335, KY + 6, 670, cl((t - T3 - 1.3) / 0.5), { h: 76 });
  const kw = NBX.write(g, KEY, LX, KY, cl((t - KT0) / (KT1 - KT0)), { size: 40, font: 'Baloo, Noto', weight: 700 });
  NBX.underline(g, LX - 320, KY + 28, 640, cl((t - KT1 - 0.1) / 0.5), { w: 7 });
  // the cloth that tries to rub it out
  const ru = cl((t - T3 - 0.1) / 1.3); if (ru > 0 && ru < 1) { const x = LX + 330 * Math.sin(ru * PI * 5), y = KY - 60 + 150 * ru + 14 * Math.sin(ru * 40), a = Math.min(1, ru * 8, (1 - ru) * 8); g.save(); g.globalAlpha = 0.16 * a; g.fillStyle = '#3a3a3a'; g.fillRect(LX - 360, y - 30, 720, 60); g.globalAlpha = a; g.translate(x, y); g.rotate(0.2 * Math.cos(ru * PI * 5));
    NBX.now(g, b => { const p = [[-96, -30], [-40, -52], [40, -50], [100, -24], [108, 30], [50, 56], [-50, 54], [-104, 26]]; b.fill(p.map(q => [q[0] + 6, q[1] + 10]), { col: 'rgba(40,50,60,0.3)', smooth: true }); b.fill(p, { col: '#8fa3b5', smooth: true }); b.loop(p, { w: 5.5 }); b.curve([[-70, -10], [-20, 10], [40, -6], [84, 12]], { w: 3 }); b.curve([[-50, 26], [0, 36], [50, 24]], { w: 3 }); b.curve([[-30, -34], [10, -26], [50, -36]], { w: 3 }); }, 11); g.restore(); }
  const qa = 1 - cl((t - T3 + 0.2) / 0.3); if (qa > 0) { const q = qpos(t), wr = SEG.some(([a, b2]) => t >= a && t <= b2); g.save(); g.globalAlpha = qa; quill(g, q[0], q[1] + (wr ? 3 * Math.sin(t * 30) : -30), 0.55 + (wr ? 0.08 * Math.sin(t * 22) : 0), 1.0); g.restore(); }
});
window.renderFrame = function (t) { S.render(g, t, (g, t) => {
  NBX.stamp(g, 'മായ്ക്കാനാവില്ല', 440, 1235, t, T3 + 1.7, { size: 66, rot: -0.07 });
  NBX.ticks(g, 4, 6, t);
}); };
