// HOOK · a bright room with a chair, a table and a window is on the paper at frame 1; their names pop on; the listener scratches his head; "not Malayalam".
NB.use('inkwash'); const c = makeCanvas(), g = c.getContext('2d'), D = DURATION, cl = NBX.cl;
const OBJ = {
  chair: b => { b.box(-50, -120, 16, 230, { col: '#8a5a2e' }); b.rect(-50, -120, 16, 230, { w: 5 }); b.box(-50, -10, 110, 22, { col: '#b5803a' }); b.rect(-50, -10, 110, 22, { w: 5 }); b.box(44, 12, 16, 98, { col: '#8a5a2e' }); b.rect(44, 12, 16, 98, { w: 5 }); b.box(-34, -110, 12, 90, { col: '#d9a23a' }); b.box(-34, -70, 78, 14, { col: '#b5803a' }); b.rect(-34, -70, 78, 14, { w: 4 }); },
  table: b => { b.box(-110, -40, 220, 26, { col: '#b5803a' }); b.rect(-110, -40, 220, 26, { w: 6 }); for (const x of [-96, 80]) { b.box(x, -14, 18, 124, { col: '#8a5a2e' }); b.rect(x, -14, 18, 124, { w: 5 }); } b.box(-30, -84, 60, 44, { col: '#c2412d' }); b.rect(-30, -84, 60, 44, { w: 4 }); },
  window: b => { b.box(-90, -100, 180, 200, { col: '#9fd0e6' }); b.rect(-90, -100, 180, 200, { w: 8, col: '#5b4630' }); b.line(0, -100, 0, 100, { w: 6, col: '#5b4630' }); b.line(-90, 0, 90, 0, { w: 6, col: '#5b4630' }); b.box(-130, -100, 36, 200, { col: '#5a8f5a' }); b.rect(-130, -100, 36, 200, { w: 5 }); b.box(94, -100, 36, 200, { col: '#5a8f5a' }); b.rect(94, -100, 36, 200, { w: 5 }); },
  cupboard: b => { b.box(-80, -120, 160, 230, { col: '#3d8a8a' }); b.rect(-80, -120, 160, 230, { w: 7 }); b.line(0, -120, 0, 110, { w: 5 }); b.disc(-14, 0, 8, { col: '#d9a23a' }); b.disc(14, 0, 8, { col: '#d9a23a' }); b.box(-90, -136, 180, 18, { col: '#2b6a6a' }); b.rect(-90, -136, 180, 18, { w: 5 }); b.box(-70, 110, 20, 16, {}); b.box(50, 110, 20, 16, {}); },
  key: b => NBX.key(b, 0, 0, 1.0, { col: '#b8862a', w: 14 }),
  cup: b => { b.fill([[-60, -50], [60, -50], [46, 70], [-46, 70]], { col: '#f6f1e4' }); b.poly([[-60, -50], [60, -50], [46, 70], [-46, 70], [-60, -50]], { w: 7 }); b.arc(66, 0, 32, -1.3, 1.3, { w: 10 }); b.box(-54, -50, 108, 22, { col: '#8a5a2e' }); b.line(-80, 84, 80, 84, { w: 7 }); },
  towel: b => { b.line(-110, -100, 110, -100, { w: 9, col: '#5b4630' }); b.box(-70, -100, 140, 200, { col: '#f6f1e4' }); b.rect(-70, -100, 140, 200, { w: 6 }); for (const y of [-40, 0, 40]) b.box(-70, y, 140, 16, { col: '#c2412d' }); for (let i = 0; i < 8; i++) b.line(-64 + i * 18, 100, -64 + i * 18, 122, { w: 3, prof: 'flat' }); },
  veranda: b => NBX.house(b, 0, 110, 0.5, { wall: '#f1d9a8', roof: '#a8452f' }),
};
const card = (L, name, ml, pt, x, y, ti, sc = 1) => L.ink(-2, -1, b => { b.push(x, y, sc); b.box(-140, -190, 280, 400, { col: '#fbf7ee' }); b.rect(-140, -190, 280, 400, { w: 7 }); b.push(0, -50, 0.82); OBJ[name](b); b.pop(); b.text(ml, 0, 122, { size: 54, font: 'Baloo, Noto', weight: '800' }); b.box(-124, 142, 248, 54, { col: 'accent' }); b.text(pt, 0, 182, { size: 38, font: 'Baloo, Inter', weight: '800', col: 'paper' }); b.pop(); },
  { pivot: [x, y], ghost: 0, pen: false, boil: false, fn: t => ({ a: cl((t - ti) / 0.12), s: 0.5 + 0.5 * NBX.back(cl((t - ti) / 0.32)), rot: 0.02 * Math.sin(t * 1.5 + x), dy: Math.sin(t * 1.3 + x) * 3 }) });
const S = NBX.scene({ seed: 211 });
S.cam([[0, 540, 1040, 1.0], [1.4, 540, 1050, 1.04, 'out'], [D, 540, 1060, 1.07]]); S.shake(2.2, 9, 0.3);
const back = S.layer(0.8), mid = S.layer(1);
NBX.backdrop(back, '#f3dfae', '#c98f6a', 1330, { top: 640, bottom: 1470 });
mid.ink(-0.5, 0.2, b => b.line(-200, 1330, 1280, 1330, { w: 6 }), { pen: false });
mid.ink(-2.4, 0.1, b => { b.push(660, 900, 1.05); OBJ.window(b); b.pop(); });
mid.ink(-2.0, 0.2, b => { b.push(250, 1210, 1.05); OBJ.chair(b); b.pop(); b.push(520, 1215, 1.05); OBJ.table(b); b.pop(); });
mid.live((g, t) => { NBX.pal(g, 830, 1330, 300, t, { pose: t > 1.6 ? 'think' : 'point', mood: t > 1.6 ? -0.2 : 0.5, shirt: '#3d6b8c', bottom: 'mundu', flip: true });
  NBX.tag(g, 'കസേര', 250, 1040, cl((t - 0.2) / 0.2), { size: 50 }); NBX.tag(g, 'മേശ', 520, 1080, cl((t - 0.6) / 0.2), { size: 50 }); NBX.tag(g, 'ജനാല', 660, 730, cl((t - 1.0) / 0.2), { size: 50 }); });
mid.ink(1.6, 2.1, b => NBX.qmark(b, 420, 860, 0.5), { ghost: 0, pivot: [420, 860], breathe: 0.06, hz: 0.8 });
window.renderFrame = function (t) { S.render(g, t, (g, t) => { NBX.stamp(g, 'മലയാളം അല്ല!', 420, 1410, t, 2.2, { size: 80, rot: -0.06 }); NBX.ticks(g, 0, 6, t); }); };
