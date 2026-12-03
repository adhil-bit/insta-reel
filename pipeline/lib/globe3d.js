// globe3d.js: G3, the three.js globe-and-map kit (loaded into every animation page).
// Design references: explain.the.planet style satellite maps, and React Three Fiber / drei patterns
// (Stars, Sparkles, fresnel atmosphere, Float), ported to plain three.js r128.
// Rule (same as Remotion's): nothing animates by itself; every value comes from t, so frames never flicker.
//
//   G3.draw(g, t, shot)            draw a 3D globe/map shot onto the 2D context g
//   G3.opening(g, t, D, {lat, lon, label, sub})   space -> dive to the place, pin + label (the reel opening)
//   G3.place(g, t, D, {lat, lon, label, pins, arcs})  slow orbit over a place (a mid-reel location beat)
//
// shot = { keys:[{t, lat, lon, alt, tilt, head}], pins:[{lat, lon, label, sub, at}],
//          arcs:[{from:[lat,lon], to:[lat,lon], at, dur}], kerala:{at, dur} | false, coast:true,
//          stars:true, sparkles:true, accent:'#FFB23E', bg:'space' | 'none' }
//   alt = camera height above the surface in globe radii (4.5 = whole Earth, 0.5 = a state, 0.25 = a district)
//   tilt = degrees from straight down (0 = top view, 50 = flying view); head = compass heading in degrees
const G3 = (() => {
  const D2R = Math.PI / 180;
  let R = null, cv = null, scene, cam, globe, atmo, rim, stars, sparks, coast, kerala, sun, amb;
  const pinCache = {}, arcCache = {};
  function srand(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ll(lat, lon, r = 1) {
    const p = (90 - lat) * D2R, th = (lon + 180) * D2R;
    return new THREE.Vector3(-r * Math.sin(p) * Math.cos(th), r * Math.cos(p), r * Math.sin(p) * Math.sin(th));
  }
  const fresnelV = `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
  const fresnelF = (pow, k) => `uniform vec3 c; uniform float a; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(${k} - dot(vN, vV), ${pow}); gl_FragColor = vec4(c, clamp(f,0.0,1.0) * a); }`;

  function init() {
    cv = document.createElement('canvas'); cv.width = W; cv.height = H;          // offscreen: never added to the page
    R = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true});
    R.setPixelRatio(1); R.setSize(W, H, false); R.outputEncoding = THREE.sRGBEncoding;
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(35, W / H, 0.005, 200);
    const img = document.getElementById('earthTex');
    const tex = new THREE.Texture(img); tex.needsUpdate = true; tex.encoding = THREE.sRGBEncoding; tex.anisotropy = R.capabilities.getMaxAnisotropy();
    globe = new THREE.Mesh(new THREE.SphereGeometry(1, 192, 128),
      new THREE.MeshPhongMaterial({map: tex, specular: new THREE.Color(0x000000), shininess: 1, emissive: new THREE.Color(0x061018), emissiveIntensity: 0.5}));
    scene.add(globe);
    // atmosphere: a soft radial halo sprite behind the globe (drei-style glow), plus a thin fresnel rim
    const hc = document.createElement('canvas'); hc.width = hc.height = 512; const hx = hc.getContext('2d'), hg = hx.createRadialGradient(256, 256, 0, 256, 256, 256);
    hg.addColorStop(0, 'rgba(90,170,255,0)'); hg.addColorStop(0.70, 'rgba(90,170,255,0)'); hg.addColorStop(0.765, 'rgba(120,190,255,.55)'); hg.addColorStop(0.80, 'rgba(80,150,255,.22)'); hg.addColorStop(1, 'rgba(40,90,200,0)');
    hx.fillStyle = hg; hx.fillRect(0, 0, 512, 512);
    atmo = new THREE.Sprite(new THREE.SpriteMaterial({map: new THREE.CanvasTexture(hc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}));
    atmo.scale.set(2.62, 2.62, 1);
    rim = new THREE.Mesh(new THREE.SphereGeometry(1.004, 96, 64), new THREE.ShaderMaterial({vertexShader: fresnelV, fragmentShader: fresnelF('3.5', '1.0'),
      uniforms: {c: {value: new THREE.Color(0x8fd0ff)}, a: {value: 0.45}}, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false}));
    scene.add(atmo); scene.add(rim);
    amb = new THREE.AmbientLight(0x9fb0c8, 0.55); scene.add(amb);
    sun = new THREE.DirectionalLight(0xfff4e6, 1.15); scene.add(sun); scene.add(sun.target);
    // drei-style <Stars>: a deterministic shell of points
    const r1 = srand(7), sp = [], sc = [];
    for (let i = 0; i < 4200; i++) { const v = new THREE.Vector3(r1() * 2 - 1, r1() * 2 - 1, r1() * 2 - 1).normalize().multiplyScalar(60 + r1() * 40); sp.push(v.x, v.y, v.z);
      const w = 0.55 + r1() * 0.45, tint = r1(); sc.push(w * (tint < .2 ? .8 : 1), w * .92, w * (tint > .8 ? .8 : 1)); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3));
    stars = new THREE.Points(sg, new THREE.PointsMaterial({size: 0.22, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false})); scene.add(stars);
    // drei-style <Sparkles>: dust near the globe, twinkle driven by t
    const r2 = srand(11), pp = [];
    for (let i = 0; i < 260; i++) { const v = new THREE.Vector3(r2() * 2 - 1, r2() * 2 - 1, r2() * 2 - 1).normalize().multiplyScalar(1.25 + r2() * 1.6); pp.push(v.x, v.y, v.z); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3));
    sparks = new THREE.Points(pg, new THREE.PointsMaterial({size: 0.012, color: 0xffe2a8, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending})); scene.add(sparks);
    // coastlines (Natural Earth 1:50m); no national borders are drawn
    const cp = [];
    for (const line of (window.G3GEO ? G3GEO.coast : [])) for (let i = 1; i < line.length; i++) { const a = ll(line[i - 1][1], line[i - 1][0], 1.0015), b = ll(line[i][1], line[i][0], 1.0015); cp.push(a.x, a.y, a.z, b.x, b.y, b.z); }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
    coast = new THREE.LineSegments(cg, new THREE.LineBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.28, depthWrite: false})); scene.add(coast);
    const kp = []; for (const [lon, lat] of (window.G3GEO ? G3GEO.kerala : [])) { const v = ll(lat, lon, 1.0025); kp.push(v.x, v.y, v.z); }
    const kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.Float32BufferAttribute(kp, 3));
    kerala = new THREE.Line(kg, new THREE.LineBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false})); scene.add(kerala);
  }

  const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  function camAt(keys, t) {
    let a = keys[0], b = keys[keys.length - 1];
    for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i].t && t <= keys[i + 1].t) { a = keys[i]; b = keys[i + 1]; break; }
    if (t > keys[keys.length - 1].t) a = b = keys[keys.length - 1];
    const k = a === b ? 1 : io(cl((t - a.t) / (b.t - a.t)));
    let dl = (b.lon - a.lon); dl = ((dl + 540) % 360) - 180;
    const L = (x, y) => x + (y - x) * k;
    return {lat: L(a.lat, b.lat), lon: a.lon + dl * k, alt: Math.exp(L(Math.log(a.alt), Math.log(b.alt))), tilt: L(a.tilt || 0, b.tilt || 0), head: L(a.head || 0, b.head || 0)};
  }
  function place(c) {
    const P = ll(c.lat, c.lon), n = P.clone().normalize();
    let N = ll(c.lat + 0.5, c.lon).sub(P); N.sub(n.clone().multiplyScalar(N.dot(n))).normalize();
    const E = new THREE.Vector3().crossVectors(N, n).normalize(), h = c.head * D2R;
    N = N.clone().multiplyScalar(Math.cos(h)).add(E.multiplyScalar(Math.sin(h)));
    const tl = c.tilt * D2R, back = n.clone().multiplyScalar(Math.cos(tl)).sub(N.clone().multiplyScalar(Math.sin(tl)));
    cam.position.copy(P).add(back.multiplyScalar(c.alt));
    cam.up.copy(n.clone().multiplyScalar(Math.sin(tl)).add(N.clone().multiplyScalar(Math.cos(tl))));
    cam.lookAt(P);
    // the sun sits above-left of the camera, so the place is always in daylight
    sun.position.copy(cam.position).add(new THREE.Vector3().crossVectors(cam.up, back).multiplyScalar(-2)).add(cam.up.clone().multiplyScalar(1.5)).multiplyScalar(3);
    sun.target.position.set(0, 0, 0);
  }
  function pinObj(p, accent) {
    const key = p.lat + ',' + p.lon + accent; if (pinCache[key]) return pinCache[key];
    const grp = new THREE.Group(), n = ll(p.lat, p.lon).normalize(), base = ll(p.lat, p.lon, 1.001);
    const col = new THREE.Color(accent);
    const head = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({color: col}));
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1, 12), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.85}));
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 48), new THREE.MeshBasicMaterial({color: col, transparent: true, side: THREE.DoubleSide, depthWrite: false}));
    grp.add(head, stalk, ring); grp.position.copy(base); grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    ring.rotation.x = Math.PI / 2; scene.add(grp);
    return pinCache[key] = {grp, head, stalk, ring, n, base};
  }
  function arcObj(a, accent) {
    const key = a.from + '>' + a.to + accent; if (arcCache[key]) return arcCache[key];
    const A = ll(a.from[0], a.from[1]), B = ll(a.to[0], a.to[1]), d = A.distanceTo(B), pts = [];
    for (let i = 0; i <= 120; i++) { const s = i / 120, v = A.clone().lerp(B, s).normalize().multiplyScalar(1.003 + Math.sin(Math.PI * s) * d * 0.35); pts.push(v); }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({color: new THREE.Color(accent), transparent: true, depthWrite: false}));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({color: 0xffffff}));
    scene.add(line); scene.add(dot); return arcCache[key] = {line, dot, pts};
  }
  function screen(v) { const p = v.clone().project(cam); return {x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H, front: p.z < 1}; }
  function facing(v) { return v.clone().normalize().dot(cam.position.clone().sub(v).normalize()) > 0.05; }

  function chip(g, x, y, label, sub, accent, k) {
    if (k <= 0) return; g.save(); g.globalAlpha = k;
    const lh = 110 * (1 - (1 - k) * 0.4);                        // leader line up from the pin
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x, y - lh); g.stroke();
    g.font = '800 40px Inter, Baloo, Noto'; const w1 = g.measureText(label).width;
    g.font = '600 26px Inter, Noto'; const w2 = sub ? g.measureText(sub).width : 0;
    const w = Math.max(w1, w2) + 76, h = sub ? 108 : 72, bx = cl(x - w / 2, 40, W - 40 - w), by = y - lh - h;
    g.fillStyle = 'rgba(8,14,24,.78)'; g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2;
    g.beginPath(); g.roundRect ? g.roundRect(bx, by, w, h, 18) : g.rect(bx, by, w, h); g.fill(); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.arc(bx + 30, by + 36, 9, 0, 6.283); g.fill();
    g.fillStyle = '#fff'; g.font = '800 40px Inter, Baloo, Noto'; g.textBaseline = 'middle'; g.fillText(label, bx + 52, by + 37);
    if (sub) { g.fillStyle = 'rgba(255,255,255,.7)'; g.font = '600 26px Inter, Noto'; g.fillText(sub, bx + 52, by + 80); }
    g.restore();
  }

  function draw(g, t, s) {
    if (!R) init();
    const accent = s.accent || (typeof ACCENT !== 'undefined' ? ACCENT : '#FFB23E');
    const c = camAt(s.keys, t); place(c);
    cam.near = Math.max(0.002, c.alt * 0.05);
    const yo = s.yShift ?? 230;                 // the place sits ~60% down the frame, below the headline zone
    if (yo) cam.setViewOffset(W, H, 0, -yo, W, H); else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    stars.visible = s.stars !== false; sparks.visible = s.sparkles !== false;
    sparks.material.opacity = 0.35 + 0.25 * Math.sin(t * 2.1); sparks.rotation.y = t * 0.02;
    coast.visible = s.coast !== false; coast.material.opacity = cl(0.12 + 0.3 * (1 - c.alt / 4.5), 0.12, 0.42);
    // Kerala outline draws itself on, then glows in the accent colour
    const kd = s.kerala === false ? null : (s.kerala || {at: 0, dur: 1.2}), cnt = kerala.geometry.attributes.position.count;
    kerala.visible = false; if (false) { const k = cl((t - kd.at) / kd.dur); kerala.geometry.setDrawRange(0, Math.floor(cnt * io(k)));
      kerala.material.color.set(k >= 1 ? accent : '#ffffff'); kerala.material.opacity = 0.65 + 0.35 * Math.sin(t * 3) * (k >= 1 ? 1 : 0); }
    // pins
    const pinScale = cl(c.alt * (s.pinK || 0.006), 0.0015, 0.02);
    for (const k in pinCache) pinCache[k].grp.visible = false;
    for (const p of (s.pins || [])) { const o = pinObj(p, accent), k = cl((t - (p.at || 0)) / 0.45); o.grp.visible = k > 0;
      const pop = k < 1 ? 1 + Math.sin(k * Math.PI) * 0.6 : 1, hgt = pinScale * 5;
      o.head.scale.setScalar(pinScale * pop); o.head.position.set(0, hgt, 0); o.stalk.scale.set(pinScale * 0.35, hgt, pinScale * 0.35); o.stalk.position.set(0, hgt / 2, 0);
      const ph = (t * 0.9) % 1; o.ring.scale.setScalar(pinScale * (1.1 + ph * 2.6)); o.ring.material.opacity = 0.7 * (1 - ph) * k; }
    // arcs
    for (const k in arcCache) { arcCache[k].line.visible = arcCache[k].dot.visible = false; }
    for (const a of (s.arcs || [])) { const o = arcObj(a, accent), k = cl((t - (a.at || 0)) / (a.dur || 1.5)), n = Math.floor(io(k) * 120);
      o.line.visible = k > 0; o.line.geometry.setDrawRange(0, n + 1); o.dot.visible = k > 0 && k < 1; o.dot.position.copy(o.pts[n]); o.dot.scale.setScalar(pinScale * 0.8); }
    R.setClearColor(0x000000, 0); R.clear(); R.render(scene, cam);
    if (s.bg !== 'none') { const bg = g.createRadialGradient(W / 2, H * 0.45, 50, W / 2, H * 0.45, H * 0.75);
      bg.addColorStop(0, '#0b1830'); bg.addColorStop(0.6, '#050b18'); bg.addColorStop(1, '#010309'); g.fillStyle = bg; g.fillRect(0, 0, W, H); }
    g.drawImage(cv, 0, 0);
    if (kd && window.G3GEO) { const k = io(cl((t - kd.at) / kd.dur)), pts = G3GEO.kerala, n = Math.floor(pts.length * k);
      if (n > 1) { g.save(); g.lineJoin = g.lineCap = 'round'; g.beginPath(); let on = false;
        for (let i = 0; i < n; i++) { const v = ll(pts[i][1], pts[i][0], 1.002); if (!facing(v)) { on = false; continue; } const q = screen(v); on ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); on = true; }
        const glow = k >= 1 ? 0.75 + 0.25 * Math.sin(t * 3) : 1;
        g.shadowColor = accent; g.shadowBlur = 24 * glow; g.strokeStyle = k >= 1 ? accent : '#ffffff'; g.lineWidth = cl(9 - c.alt * 2.2, 3, 7); g.stroke();
        g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.6; g.stroke();
        if (k >= 1) { g.globalAlpha = 0.16 * glow; g.fillStyle = accent; g.fill(); } g.restore(); } }
    for (const p of (s.pins || [])) { if (!p.label) continue; const o = pinObj(p, accent), top = o.base.clone().add(o.n.clone().multiplyScalar(pinScale * 5));
      if (!facing(o.base)) continue; const q = screen(top); chip(g, q.x, q.y, p.label, p.sub, accent, cl((t - (p.at || 0) - 0.25) / 0.4)); }
    return c;
  }

  // the reel opening: whole Earth, spin, dive to the place, tilt into a flying view; Kerala outline + pin + label
  function opening(g, t, D, o) {
    const lat = o.lat ?? 10.35, lon = o.lon ?? 76.3, d = D || 4;
    return draw(g, t, {accent: o.accent, keys: [
        {t: 0, lat: lat - 6, lon: lon - 75, alt: 5.4, tilt: 0},
        {t: d * 0.62, lat: lat - 0.6, lon, alt: o.alt || 0.62, tilt: 34},
        {t: d * 1.4, lat: lat - 0.8, lon: lon + 0.6, alt: (o.alt || 0.62) * 0.8, tilt: 42, head: 8}],
      pins: [{lat, lon, label: o.label || 'KERALA', sub: o.sub, at: d * 0.5}],
      kerala: o.kerala === false ? false : {at: d * 0.3, dur: d * 0.35}, arcs: o.arcs});
  }
  // a mid-reel location beat: slow orbit over the place with its pins and arcs
  function placeShot(g, t, D, o) {
    const lat = o.lat ?? 10.35, lon = o.lon ?? 76.3, alt = o.alt || 0.32, d = D || 5;
    return draw(g, t, {accent: o.accent, keys: [
        {t: 0, lat: lat - 0.4, lon: lon - 0.6, alt: alt * 1.3, tilt: 30, head: -12},
        {t: d, lat: lat - 0.9, lon: lon + 0.4, alt, tilt: 48, head: 10}],
      pins: o.pins || [{lat, lon, label: o.label, sub: o.sub, at: 0.4}], arcs: o.arcs, kerala: o.kerala === false ? false : {at: 0, dur: 0.01}});
  }
  return {draw, opening, place: placeShot, ll};
})();
