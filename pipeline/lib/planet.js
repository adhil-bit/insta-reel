// planet.js: PLANET, explain.the.planet-style 3D satellite terrain + on-screen cards (loaded into every animation page).
// Data comes from pipeline/planet.py: window.PL (bounds, heights scale, paths, pins) + <img id="pl_sat"> + <img id="pl_h">.
// Every value is driven by t (Remotion rule), so frames never flicker.
//
//   PLANET.frame(g, t, shot)   draw the terrain shot onto the 2D context g
//     shot = { cam: [{t, at: [lat, lon] | {path: 0, p: 0.4} | 'PIN NAME', dist: km, pitch: deg, yaw: deg}],
//              paths: [{i: 0, from: 0, to: 1, at: 0, dur: 2}],   // routes drawing themselves on (omit = none)
//              marker: {i: 0, at: 0, dur: 2},                    // glowing traveller along a path
//              pins: ['PAMBA', {en: 'ERUMELI', at: 1.2}],        // names from PL.pins / path stops
//              clouds: 1, night: 0..1, haze: 0..1 }
//   PLANET.title(g, t, 'ERUMELI → PAMBA', {at, accent: ['PAMBA'], y, size})   words type in one by one
//   PLANET.stats(g, t, [{label: 'BY ROAD', value: '≈1-1.5 HR'}, ...], {at, y, caption})
//   PLANET.big(g, t, '≈40-50 KM ON FOOT', {at, y, accent: ['KM']})
//   PLANET.source(g, 'OSRM / OPENSTREETMAP · KERALA TOURISM', {y})
//   PLANET.note(g, t, "1 LINE SHOWN ALONG TODAY'S ROAD · ROUTE APPROXIMATE", {at, y})   small monospace strip
//   Look (explain.the.planet): warm hazy sky + fog, golden low sun, dashed white routes (paths: [{i, dash: false}] for a glowing tube)
//   PLANET.clock(g, t, {time: '1:30 PM', hour: 13.5, label: 'FOREST CHECK POST', at, y})
//   PLANET.photo(g, t, draw(q, w, h), 'VAVAR MOSQUE, ERUMELI', {at, x, y, w, h, rot})   our own illustration on a card
//   PLANET.cta(g, t, 'BUS OR FOREST PATH?', 'COMMENT 👇', {at})
//   PLANET.chip(g, x, y, 'SOUTH KERALA', a)
const PLANET = (() => {
  const ORANGE = '#FF8A2A', YELLOW = '#FFC93C', INK = 'rgba(10,14,20,0.86)';
  let S = null, EX = 1.8;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const eo = x => 1 - Math.pow(1 - cl(x), 3);
  function srand(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function geo() {
    const B = PL.b, LAT0 = (B[1] + B[3]) / 2, LON0 = (B[0] + B[2]) / 2, KX = 111.32 * Math.cos(LAT0 * Math.PI / 180), KY = 110.57;
    return {B, KX, KY, wx: lon => (lon - LON0) * KX, wz: lat => -(lat - LAT0) * KY};
  }
  function init() {
    const G = geo(), B = G.B; EX = PL.ex ?? 1.8;
    const im = document.getElementById('pl_h'), k = document.createElement('canvas'); k.width = im.naturalWidth; k.height = im.naturalHeight;
    const x = k.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, k.width, k.height).data;
    const hw = k.width, hh = k.height, Hm = new Float32Array(hw * hh);
    for (let i = 0; i < hw * hh; i++) Hm[i] = (d[i * 4] * 256 + d[i * 4 + 1]) / 65535 * PL.zmax_km * EX;
    const gl = document.createElement('canvas'); gl.width = W; gl.height = H;
    const r = new THREE.WebGLRenderer({canvas: gl, antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(W, H, false); r.outputEncoding = THREE.sRGBEncoding;
    const sc = new THREE.Scene();
    // explain.the.planet look: warm hazy daylight sky; distant land fades into it, so tile edges never show
    const sky = document.createElement('canvas'); sky.width = 4; sky.height = 256; const skx = sky.getContext('2d'), sg = skx.createLinearGradient(0, 0, 0, 256);
    sg.addColorStop(0, '#3f6f99'); sg.addColorStop(0.5, '#9db8c8'); sg.addColorStop(1, '#dcd4bf'); skx.fillStyle = sg; skx.fillRect(0, 0, 4, 256);
    sc.background = new THREE.CanvasTexture(sky); sc.fog = new THREE.Fog(0xdcd2bb, 20, 90);
    const img = document.getElementById('pl_sat'), tex = new THREE.Texture(img); tex.needsUpdate = true; tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = r.capabilities.getMaxAnisotropy(); tex.minFilter = THREE.LinearMipmapLinearFilter;
    const gw = (B[2] - B[0]) * G.KX, gh = (B[3] - B[1]) * G.KY;
    const pg = new THREE.PlaneGeometry(gw, gh, hw - 1, hh - 1); pg.rotateX(-Math.PI / 2);
    const pos = pg.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, Hm[i]); pg.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({map: tex}); const mesh = new THREE.Mesh(pg, mat); sc.add(mesh);
    const skirt = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshBasicMaterial({color: 0xdcd2bb})); skirt.rotation.x = -Math.PI / 2; skirt.position.y = -0.3; sc.add(skirt);
    const amb = new THREE.HemisphereLight(0xe8f0ff, 0x3a3020, 0.78); sc.add(amb);
    const sun = new THREE.DirectionalLight(0xffe0b0, 0.95); sun.position.set(-50, 22, -30); sc.add(sun);
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.02, 3000);
    // soft cloud sprites (drei <Cloud>-like), drifting with t
    const cc = document.createElement('canvas'); cc.width = cc.height = 256; const cx = cc.getContext('2d'), rr = srand(5);
    for (let i = 0; i < 26; i++) { const px = 60 + rr() * 136, py = 90 + rr() * 76, rad = 28 + rr() * 52, gr = cx.createRadialGradient(px, py, 0, px, py, rad);
      gr.addColorStop(0, 'rgba(255,255,255,0.32)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 256, 256); }
    const ctex = new THREE.CanvasTexture(cc), clouds = [], r3 = srand(9);
    for (let i = 0; i < 46; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: ctex, transparent: true, depthWrite: false, opacity: 0.55, fog: false}));
      const s = gw * (0.06 + r3() * 0.09); sp.scale.set(s, s * 0.5, 1);
      sp.userData = {x: (r3() - 0.5) * gw * 1.3, z: (r3() - 0.5) * gh * 1.3, y: PL.zmax_km * EX + 0.35 + r3() * 1.4, v: 0.08 + r3() * 0.12}; sc.add(sp); clouds.push(sp); }
    S = {r, gl, sc, cam, Hm, hw, hh, G, mat, clouds, paths: [], gw, gh};
    for (const p of (PL.paths || [])) S.paths.push(buildPath(p));
  }
  function hAt(lat, lon) {
    const B = S.G.B, u = (lon - B[0]) / (B[2] - B[0]), v = (B[3] - lat) / (B[3] - B[1]);
    if (u < 0 || u > 1 || v < 0 || v > 1) return 0;
    const fx = u * (S.hw - 1), fy = v * (S.hh - 1), x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(S.hw - 1, x0 + 1), y1 = Math.min(S.hh - 1, y0 + 1), ax = fx - x0, ay = fy - y0;
    const A = S.Hm[y0 * S.hw + x0], Bv = S.Hm[y0 * S.hw + x1], C = S.Hm[y1 * S.hw + x0], D = S.Hm[y1 * S.hw + x1];
    return (A * (1 - ax) + Bv * ax) * (1 - ay) + (C * (1 - ax) + D * ax) * ay;
  }
  function v3(lat, lon, lift = 0.02) { return new THREE.Vector3(S.G.wx(lon), hAt(lat, lon) + lift, S.G.wz(lat)); }
  function buildPath(p) {
    const pts = p.line.map(([a, b]) => v3(a, b, 0.03)), cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), seg = Math.min(1600, pts.length * 3);
    const col = new THREE.Color(p.color || '#FF5A36').convertSRGBToLinear();
    const core = new THREE.Mesh(new THREE.TubeGeometry(curve, seg, 0.02, 6, false), new THREE.MeshBasicMaterial({color: col, fog: false}));
    const glow = new THREE.Mesh(new THREE.TubeGeometry(curve, seg, 0.05, 6, false), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.35, depthWrite: false, fog: false}));
    S.sc.add(glow); S.sc.add(core);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({color: 0xffffff, fog: false})); S.sc.add(dot);
    return {p, curve, core, glow, dot, seg, n: core.geometry.index.count};
  }
  function target(at) {
    if (Array.isArray(at)) return v3(at[0], at[1], 0);
    if (at && typeof at === 'object' && 'path' in at) { const P = S.paths[at.path]; return P.curve.getPointAt(cl(at.p)); }
    const pin = findPin(at); return pin ? v3(pin.lat, pin.lon, 0) : new THREE.Vector3(0, 0, 0);
  }
  function findPin(name) {
    const all = [...(PL.pins || []), ...(PL.paths || []).flatMap(p => p.stops)];
    return all.find(p => p.en === name || p.ml === name);
  }
  function camAt(keys, t) {
    let a = keys[0], b = keys[keys.length - 1];
    for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i].t && t <= keys[i + 1].t) { a = keys[i]; b = keys[i + 1]; break; }
    if (t > b.t) a = b; if (t < keys[0].t) b = a = keys[0];
    const k = a === b ? 1 : io(cl((t - a.t) / (b.t - a.t))), L = (x, y) => x + (y - x) * k;
    const A = target(a.at), Bt = target(b.at);
    return {tgt: A.clone().lerp(Bt, k), dist: Math.exp(L(Math.log(a.dist || 8), Math.log(b.dist || a.dist || 8))), pitch: L(a.pitch ?? 48, b.pitch ?? a.pitch ?? 48), yaw: L(a.yaw || 0, b.yaw ?? a.yaw ?? 0)};
  }

  function frame(g, t, shot = {}) {
    if (typeof PL === 'undefined' || !document.getElementById('pl_sat')) { g.fillStyle = '#0c1520'; g.fillRect(0, 0, W, H); return; }
    if (!S) init();
    const keys = shot.cam || [{t: 0, at: [(PL.b[1] + PL.b[3]) / 2, (PL.b[0] + PL.b[2]) / 2], dist: 14, pitch: 50, yaw: -8}, {t: DURATION, at: [(PL.b[1] + PL.b[3]) / 2, (PL.b[0] + PL.b[2]) / 2], dist: 12, pitch: 46, yaw: 6}];
    const c = camAt(keys, t), pr = c.pitch * Math.PI / 180, yw = c.yaw * Math.PI / 180, cam = S.cam;
    cam.position.set(c.tgt.x + c.dist * Math.cos(pr) * Math.sin(yw), c.tgt.y + c.dist * Math.sin(pr), c.tgt.z + c.dist * Math.cos(pr) * Math.cos(yw));
    cam.near = Math.max(0.02, c.dist * 0.08); cam.far = c.dist * 40 + 200;   // depth range follows height: no flicker with the backdrop when high up
    cam.lookAt(c.tgt); cam.setViewOffset(W, H, 0, shot.yShift ?? -60, W, H); cam.updateProjectionMatrix();
    S.sc.fog.near = c.dist * 1.3; S.sc.fog.far = c.dist * (4.2 - 2 * (shot.haze || 0));
    // routes drawing themselves on
    const on = {}; for (const d of (shot.paths || [])) on[d.i] = d;
    S.paths.forEach((P, i) => {
      const d = on[i]; if (!d) { P.core.visible = P.glow.visible = P.dot.visible = false; return; }
      const k = cl((t - (d.at || 0)) / (d.dur || 1.6)), f = (d.from || 0) + ((d.to ?? 1) - (d.from || 0)) * io(k);
      const cnt = Math.floor(P.n * f / 36) * 36; P.core.visible = P.glow.visible = cnt > 0 && !(d.dash ?? shot.dash ?? true); P.f = f;
      P.core.geometry.setDrawRange(0, cnt); P.glow.geometry.setDrawRange(0, cnt);
      P.glow.material.opacity = 0.28 + 0.08 * Math.sin(t * 3 + i);
      const m = shot.marker && shot.marker.i === i ? shot.marker : null;
      if (m) { const mk = cl((t - (m.at ?? d.at ?? 0)) / (m.dur || d.dur || 1.6)); P.dot.visible = true; P.dot.position.copy(P.curve.getPointAt(cl((d.from || 0) + ((d.to ?? 1) - (d.from || 0)) * io(mk)))); P.dot.position.y += 0.05; P.dot.scale.setScalar(c.dist / 9); }
      else P.dot.visible = false;
    });
    // dashed white routes on top
    S.dashes = (shot.paths || []).filter(d => (d.dash ?? shot.dash ?? true)).map(d => d.i);
    // clouds drift across the valleys
    const dens = shot.clouds ?? 1;
    S.clouds.forEach((s, i) => { const u = s.userData; s.visible = i < 46 * dens; s.position.set(((u.x + t * u.v + S.gw) % (S.gw * 1.3)) - S.gw * 0.65, u.y, u.z); s.material.opacity = 0.22 * (1 - 0.6 * (shot.night || 0)); });
    const nt = shot.night || 0;
    S.mat.color.setRGB(1 - 0.55 * nt, 1 - 0.5 * nt, 1 - 0.25 * nt);
    S.r.render(S.sc, cam);
    g.fillStyle = '#0c1520'; g.fillRect(0, 0, W, H);
    g.filter = `brightness(${(PL.bright ?? 1.16) - 0.25 * nt}) contrast(1.05) saturate(${1.14 - 0.4 * nt}) sepia(0.04)`; g.drawImage(S.gl, 0, 0); g.filter = 'none';
    g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,200,130,0.18)'; g.fillRect(0, 0, W, H); g.restore();
    if (nt > 0) { g.fillStyle = `rgba(14,30,70,${0.35 * nt})`; g.fillRect(0, 0, W, H); }
    // explain.the.planet vignette: dark top and bottom for the text
    const vg = g.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, 'rgba(4,8,14,0.38)'); vg.addColorStop(0.22, 'rgba(4,8,14,0.0)'); vg.addColorStop(0.62, 'rgba(4,8,14,0.05)'); vg.addColorStop(1, 'rgba(4,8,14,0.78)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    for (const i of (S.dashes || [])) { const P = S.paths[i]; if (!P || !(P.f > 0)) continue; const n = 260, pts = [];
      for (let k = 0; k <= n * P.f; k++) { const v = P.curve.getPointAt(Math.min(1, k / n)).clone(); v.y += 0.02; const q = v.project(S.cam); if (q.z < 1) pts.push([(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]); }
      if (pts.length < 2) continue; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 11; g.setLineDash([2, 22]); g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.setLineDash([16, 12]); g.lineDashOffset = -t * 40; g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
      const e = pts[pts.length - 1]; g.setLineDash([]); g.fillStyle = '#fff'; g.beginPath(); g.arc(e[0], e[1], 10, 0, 6.283); g.fill(); g.restore(); }
    for (const p of (shot.pins || [])) { const o = typeof p === 'string' ? {en: p} : p, P = findPin(o.en); if (!P) continue; pin(g, P.lat, P.lon, o.label || P.en, cl((t - (o.at || 0)) / 0.35)); }
    return c;
  }
  function screen(lat, lon, lift) { const v = v3(lat, lon, lift).project(S.cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
  function pin(g, lat, lon, label, k) {
    if (k <= 0) return; const p = screen(lat, lon, 0.02); if (p[2] > 1) return;
    g.save(); g.globalAlpha = k; const up = 64 * eo(k);
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0], p[1] - up); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1], 9, 0, 6.283); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 3; g.beginPath(); g.arc(p[0], p[1], 9 + 22 * ((t_now * 0.8) % 1), 0, 6.283); g.stroke();
    chip(g, p[0], p[1] - up - 30, label, 1, true); g.restore();
  }
  let t_now = 0;
  function chip(g, x, y, text, a = 1, center = false) {
    if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = '800 30px Inter, Noto'; const w = g.measureText(text).width + 64, h = 52, bx = center ? x - w / 2 : x;
    g.fillStyle = INK; g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2; g.beginPath(); g.roundRect(bx, y - h / 2, w, h, h / 2); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(bx + 26, y, 7, 0, 6.283); g.fill();
    g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(text, bx + 44, y + 1); g.restore();
  }
  function words(g, text, accent, x, y, size, k, align = 'center') {
    const ws = text.split(' '); g.save(); g.font = `800 ${size}px Inter, Noto`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    const gap = () => size * 0.3;
    while (size > 40 && ws.reduce((a, w) => a + g.measureText(w).width + gap(), 0) > W - 260) { size -= 4; g.font = `800 ${size}px Inter, Noto`; }
    const widths = ws.map(w => g.measureText(w).width + gap()), total = widths.reduce((a, b) => a + b, 0) - gap();
    let cx = align === 'center' ? x - total / 2 : x;
    ws.forEach((w, i) => { const wk = cl(k * ws.length - i); if (wk > 0) {
      g.globalAlpha = wk; g.shadowColor = 'rgba(0,0,0,0.65)'; g.shadowBlur = 22; g.fillStyle = (accent || []).some(a => w.replace(/[^\wഀ-ൿ≈→-]/g, '').toUpperCase() === a.toUpperCase()) ? YELLOW : '#fff';
      g.fillText(w, cx, y + (1 - eo(wk)) * 26); } cx += widths[i]; });
    g.restore();
  }
  function title(g, t, text, o = {}) { const k = cl((t - (o.at || 0)) / (o.dur || 0.6)); if (k <= 0) return; words(g, text.toUpperCase(), o.accent, W / 2, o.y || 560, o.size || 92, k); }
  function big(g, t, text, o = {}) { const k = cl((t - (o.at || 0)) / (o.dur || 0.5)); if (k <= 0) return; words(g, text.toUpperCase(), o.accent, W / 2, o.y || 520, o.size || 112, k); }
  function stats(g, t, items, o = {}) {
    const k = eo(cl((t - (o.at || 0)) / 0.45)); if (k <= 0) return; const n = items.length, gap = 26, w = (W - 120 - gap * (n - 1)) / n, h = 150, y = (o.y || 900) + (1 - k) * 40;
    g.save(); g.globalAlpha = k;
    items.forEach((it, i) => { const x = 60 + i * (w + gap);
      g.fillStyle = INK; g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2.5; g.beginPath(); g.roundRect(x, y, w, h, 18); g.fill(); g.stroke();
      g.textAlign = 'center'; g.fillStyle = ORANGE; g.font = '700 24px "JetBrains Mono", Inter, monospace'; g.fillText(it.label.toUpperCase(), x + w / 2, y + 42);
      g.fillStyle = '#fff'; let fs = 66; g.font = `800 ${fs}px Inter, Baloo, Noto`; while (fs > 30 && g.measureText(it.value).width > w - 36) { fs -= 4; g.font = `800 ${fs}px Inter, Baloo, Noto`; } g.fillText(it.value, x + w / 2, y + 112); });
    if (o.caption) { g.font = '700 24px Inter'; const cw = g.measureText(o.caption).width + 40; g.fillStyle = INK; g.beginPath(); g.roundRect(W / 2 - cw / 2, y + h + 18, cw, 40, 8); g.fill();
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(o.caption, W / 2, y + h + 46); }
    g.restore();
  }
  function source(g, text, o = {}) {
    const y = o.y || 1210; g.save(); g.font = '700 22px "JetBrains Mono", "DejaVu Sans Mono", monospace'; text = text.toUpperCase(); const tw = g.measureText(text).width, tag = 'SOURCE', gw = g.measureText(tag).width + 26, w = gw + tw + 30, x = W / 2 - w / 2;
    g.fillStyle = INK; g.beginPath(); g.roundRect(x, y, w, 38, 6); g.fill(); g.fillStyle = ORANGE; g.beginPath(); g.roundRect(x, y, gw, 38, 6); g.fill();
    g.fillStyle = '#10151c'; g.textBaseline = 'middle'; g.fillText(tag, x + 13, y + 20); g.fillStyle = '#fff'; g.fillText(text, x + gw + 15, y + 20); g.restore();
  }
  // small monospace caption strip, e.g. "1 LINE SHOWN ALONG TODAY'S ROAD · ROUTE APPROXIMATE"
  function note(g, t, text, o = {}) { const k = cl((t - (o.at || 0)) / 0.4); if (k <= 0) return; const y = o.y || 1160; g.save(); g.globalAlpha = k;
    g.font = '700 21px "JetBrains Mono", "DejaVu Sans Mono", monospace'; const tx = text.toUpperCase().split('').join(String.fromCharCode(8202)), w = g.measureText(tx).width + 28;
    g.fillStyle = 'rgba(0,0,0,0.82)'; g.fillRect(W / 2 - w / 2, y, w, 34); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tx, W / 2, y + 18); g.restore(); }
  function clock(g, t, o = {}) {
    const k = eo(cl((t - (o.at || 0)) / 0.45)); if (k <= 0) return; const w = 700, h = 190, x = W / 2 - w / 2, y = (o.y || 620) + (1 - k) * 30;
    g.save(); g.globalAlpha = k; g.fillStyle = INK; g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, w, h, 20); g.fill(); g.stroke();
    const cx = x + 100, cy = y + h / 2, R = 66; g.fillStyle = '#f3f1ea'; g.beginPath(); g.arc(cx, cy, R, 0, 6.283); g.fill();
    g.strokeStyle = '#111'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(cx + Math.sin(a) * R * 0.82, cy - Math.cos(a) * R * 0.82); g.lineTo(cx + Math.sin(a) * R * 0.94, cy - Math.cos(a) * R * 0.94); g.stroke(); }
    const hr = (o.hour ?? 12) % 12, ha = hr / 12 * 6.283, ma = (hr % 1) * 6.283;
    g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ha) * R * 0.5, cy - Math.cos(ha) * R * 0.5); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ma) * R * 0.78, cy - Math.cos(ma) * R * 0.78); g.stroke();
    g.fillStyle = '#fff'; g.font = '800 86px "JetBrains Mono", Inter, monospace'; g.textBaseline = 'alphabetic'; g.fillText(o.time || '', x + 200, y + 112);
    if (o.label) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.font = '700 24px Inter'; g.fillText(o.label.toUpperCase(), x + 204, y + 156); }
    g.restore();
  }
  const PH = {};
  function photo(g, t, draw, caption, o = {}) {
    const k = eo(cl((t - (o.at || 0)) / 0.5)); if (k <= 0) return; const w = o.w || 640, h = o.h || 420, x = o.x ?? W / 2 - w / 2, y = (o.y || 560) + (1 - k) * 60;
    const key = caption + w + 'x' + h; if (!PH[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; PH[key] = c; }
    const pc = PH[key], q = pc.getContext('2d'); q.save(); q.clearRect(0, 0, w, h); draw(q, w, h, t); q.restore();
    g.save(); g.globalAlpha = k; g.translate(x + w / 2, y + h / 2); g.rotate((o.rot || -0.02) * k); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 30; g.shadowOffsetY = 14;
    g.fillStyle = '#f7f5ef'; g.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 86); g.shadowColor = 'transparent'; g.drawImage(pc, -w / 2, -h / 2);
    g.fillStyle = '#111'; let cf = 32; g.font = `800 ${cf}px Inter, Noto`; while (cf > 16 && g.measureText(caption.toUpperCase()).width > w) { cf -= 2; g.font = `800 ${cf}px Inter, Noto`; } g.textAlign = 'center'; g.fillText(caption.toUpperCase(), 0, h / 2 + 50); g.restore();
  }
  function cta(g, t, line1, line2, o = {}) { const k = cl((t - (o.at || 0)) / 0.5); if (k <= 0) return; words(g, line1.toUpperCase(), o.accent, W / 2, o.y || 560, 84, k); if (line2) words(g, line2.toUpperCase(), [], W / 2, (o.y || 560) + 96, 64, cl(k * 1.4 - 0.4)); }
  return {frame: (g, t, s) => { t_now = t; return frame(g, t, s); }, title, big, stats, source, note, clock, photo, cta, chip, ORANGE, YELLOW};
})();
