// planet.js: PLANET, explain.the.planet-style 3D satellite terrain + on-screen cards (loaded into every animation page).
// Data comes from pipeline/planet.py: window.PL (bounds, heights scale, paths, pins) + <img id="pl_sat"> + <img id="pl_h">.
// Every value is driven by t (Remotion rule), so frames never flicker.
//
//   PLANET.frame(g, t, shot)   draw the terrain shot onto the 2D context g
//     shot = { cam: [{t, at: [lat, lon] | {path: 0, p: 0.4} | 'PIN NAME', dist: km, pitch: deg, yaw: deg}],
//              paths: [{i: 0, from: 0, to: 1, at: 0, dur: 2}],   // routes drawing themselves on (omit = none)
//              marker: {i: 0, at: 0, dur: 2},                    // glowing traveller along a path
//              pins: ['PAMBA', {en: 'ERUMELI', at: 1.2}],        // names from PL.pins / path stops
//              clouds: 1, night: 0..1, haze: 0..1,
//              shadows: 0..1 (drifting cloud shadows, default 1), sharp: 0..1.5 (detail pass, default 0.9), drift: 0..1 (drone sway, default 1) }
//   PLANET.title(g, t, 'ERUMELI → PAMBA', {at, accent: ['PAMBA'], y, size})   words type in one by one
//   PLANET.stats(g, t, [{label: 'BY ROAD', value: '≈1-1.5 HR'}, ...], {at, y, caption})
//   PLANET.big(g, t, '≈40-50 KM ON FOOT', {at, y, accent: ['KM']})
//   PLANET.source(g, 'OSRM / OPENSTREETMAP · KERALA TOURISM', {y})
//   PLANET.note(g, t, "1 LINE SHOWN ALONG TODAY'S ROAD · ROUTE APPROXIMATE", {at, y})   small monospace strip
//   Look (explain.the.planet): warm hazy sky + fog, golden low sun, dashed white routes (paths: [{i, dash: false}] for a glowing tube)
//   Renderer: one terrain shader does everything in a single pass (fast on software WebGL, no MSAA / 2D filter pass):
//     auto exposure + white balance per tile, unsharp detail from the mip chain, hillshade from the height-map normals (sun from the SE like the
//     imagery, shading-only steepening: geometry keeps PL.ex), cloud shadows, water (sea-level mask: sky reflection + sun glitter),
//     aerial perspective (exp distance + height falloff, warmer toward the sun) into a matching sky dome, then the colour grade.
//   Camera: keys are joined by a monotone spline (no stop-and-go, no overshoot); a long descent keeps looking down and swoops to the low
//     oblique at the end; a slow drone sway is added. Pins with at > 0 drop in and ripple; at <= 0 are already standing.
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
  // ---- shaders: sky + aerial perspective + relief light + grade share one chunk, so land melts into the sky without a seam ----
  const GLSL = `
    uniform vec3 uSun, uSunC, uSkyC, uHzn, uZen, uGlow, uGrade;
    uniform vec4 uHz;                // haze: start km, scale km, base amount, height scale km
    uniform float uNight, uT;
    uniform sampler2D uNoise;
    vec3 skyCol(vec3 d) {            // pale bright band at the horizon, bluer above, warm glow around the sun
      float e = max(d.y, 0.0);
      vec3 c = mix(uHzn, uZen, smoothstep(0.0, 0.5, e));
      float s = max(dot(normalize(vec3(d.x, e, d.z)), uSun), 0.0);
      float s2 = s * s, s4 = s2 * s2, s16 = s4 * s4 * s4 * s4; c += uGlow * (0.30 * s4 * s + 0.55 * s16 * s16);
      return c * mix(vec3(1.0), vec3(0.10, 0.13, 0.24), uNight);
    }
    vec3 haze(vec3 c, vec3 V, float d, float y) {   // transmittance = exp(-dist * beta(height)); inscatter = horizon colour, warmer toward the sun
      float f = 1.0 - exp(-max(d - uHz.x, 0.0) / uHz.y * exp(-max(y, 0.0) / uHz.w));
      f = uHz.z + (1.0 - uHz.z) * f;
      return mix(c, skyCol(normalize(vec3(V.x, 0.0, V.z))) * 0.97, clamp(f, 0.0, 1.0));
    }
    vec3 grade(vec3 c) {             // linear -> display: soft highlight shoulder, gentle S-curve, saturation
      c = sqrt(max(c * uGrade.x, 0.0));
      c = mix(c, 0.78 + 0.22 * (1.0 - exp(-(c - 0.78) / 0.22)), step(0.78, c));
      c = mix(c, c * c * (3.0 - 2.0 * c), uGrade.y);
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      return clamp(mix(vec3(l), c, uGrade.z), 0.0, 1.0);
    }`;
  const VERT = `varying vec2 vUv; varying vec3 vN, vW;
    void main() { vUv = uv; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
  const LAND = `varying vec2 vUv; varying vec3 vN, vW;
    uniform sampler2D map, uWater;
    uniform vec3 uGain, uSea, uFlat;
    uniform vec4 uP;                 // sharpen, relief strength, relief normal gain, cloud-shadow amount
    uniform float uWl, uTex;` + GLSL + `
    void main() {
      vec3 V = vW - cameraPosition; float d = length(V); V /= d;
      // satellite colour + unsharp mask against a coarser mip (real detail only, no invented texture)
      vec3 s0 = texture2D(map, vUv).rgb, s1 = texture2D(map, vUv, 2.2).rgb;
      vec3 c = s0 + clamp((s0 - s1) * uP.x, -0.14, 0.14);
      c = max(c, 0.0); c = c * c * uGain;
      // relief: hillshade from the height-map normals (shading only is steepened; the geometry keeps its natural height)
      vec3 n = normalize(vN), ns = normalize(vec3(n.x * uP.z, n.y, n.z * uP.z));
      float nl = min(max(dot(ns, uSun), 0.0) / uSun.y, 1.55);
      vec3 lit = uSunC * nl * 0.56 + uSkyC * (0.32 + 0.12 * ns.y);
      lit = mix(uSunC * 0.56 + uSkyC * 0.44, lit, uP.y);
      // soft cloud shadows drifting over the land
      vec2 cp = vW.xz * 0.043 + uT * vec2(0.011, 0.0045);
      lit *= 1.0 - uP.w * smoothstep(0.50, 0.68, texture2D(uNoise, cp).r) * 0.26;
      // water (sea-level + dark or blue pixels): even colour, sky reflection, sun glitter on moving ripples
      vec2 wm2 = texture2D(uWater, vec2(vUv.x, 1.0 - vUv.y)).rg; float wm = wm2.r;
      vec4 rip = texture2D(uNoise, vW.xz * 0.8 + uT * vec2(0.021, 0.013));
      c *= lit;
      if (wm * uTex > 0.3) {
        float lum = dot(s1, vec3(0.299, 0.587, 0.114));
        float wc = max(1.0 - smoothstep(uWl * 1.0, uWl * 1.5, lum), smoothstep(0.70, 0.86, s1.b / max(s1.g, 0.02)) * step(s1.r, 0.92 * max(s1.g, s1.b)));
        float w = max(smoothstep(0.30, 0.62, wm) * wc, smoothstep(0.15, 0.95, wm2.g));
        vec3 rn = normalize(vec3((rip.g - 0.5) * 0.16, 1.0, (rip.b - 0.5) * 0.16));
        vec3 R = reflect(V, rn); R.y = abs(R.y);
        float sd = max(dot(R, uSun), 0.0), fr = 1.0 - max(dot(-V, rn), 0.0), f2 = fr * fr; fr = 0.03 + 0.97 * f2 * f2 * fr;
        float g4 = sd * sd * sd * sd, g16 = g4 * g4 * g4 * g4, g64 = g16 * g16 * g16 * g16;
        vec3 wcol = mix(c, uSea * lit, 0.62 + 0.2 * wm2.g) * (1.0 - fr) + skyCol(R) * fr * 0.55 + uSunC * (g64 * g64 * 1.6 + g16 * 0.10) * (1.0 - uNight);
        c = mix(c, wcol, w);
      }
      c *= mix(vec3(1.0), vec3(0.34, 0.40, 0.62), uNight);
      gl_FragColor = vec4(grade(haze(c, V, d, vW.y)), 1.0);
    }`;
  const FLAT = `varying vec3 vW; uniform vec3 uGain, uFlat;` + GLSL + `
    void main() { vec3 V = vW - cameraPosition; float d = length(V); V /= d; vec3 c = (uFlat * uFlat * 1.9 + 0.035) * uGain * (uSunC * 0.56 + uSkyC * 0.44)   /* brighter: the squared average read as a dark slab past the tile edge */ * mix(vec3(1.0), vec3(0.34, 0.40, 0.62), uNight); gl_FragColor = vec4(grade(haze(c, V, d, 0.0)), 1.0); }`;
  const SKY = `varying vec3 vW;` + GLSL + `
    void main() {
      vec3 d = normalize(vW - cameraPosition), c = skyCol(d);
      vec2 q = d.xz / max(d.y, 0.02) * 0.06 + uT * vec2(0.004, 0.0015);          // faint high cloud streaks
      float n = texture2D(uNoise, q * vec2(1.0, 2.6)).r * 0.6 + texture2D(uNoise, q * 3.1).r * 0.4;
      c = mix(c, mix(uHzn, vec3(1.0), 0.5) * (1.0 - 0.85 * uNight), smoothstep(0.52, 0.80, n) * 0.32 * smoothstep(0.015, 0.12, d.y));
      gl_FragColor = vec4(grade(c), 1.0);
    }`;
  const lin = hex => new THREE.Color(hex).convertSRGBToLinear();
  function noiseTex() {            // seeded, tileable value-noise fbm (R: broad cloud field, G: fine ripples)
    const n = 256, d = new Uint8Array(n * n * 4), r = srand(77);
    const layer = (cells, ch, amp) => { const gr = new Float32Array(cells * cells); for (let i = 0; i < gr.length; i++) gr[i] = r();
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const fx = x / n * cells, fy = y / n * cells, x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = (x0 + 1) % cells, y1 = (y0 + 1) % cells;
        let ax = fx - x0, ay = fy - y0; ax = ax * ax * (3 - 2 * ax); ay = ay * ay * (3 - 2 * ay);
        acc[ch][y * n + x] += amp * ((gr[y0 * cells + x0] * (1 - ax) + gr[y0 * cells + x1] * ax) * (1 - ay) + (gr[y1 * cells + x0] * (1 - ax) + gr[y1 * cells + x1] * ax) * ay); } };
    const acc = [0, 1, 2].map(() => new Float32Array(n * n));
    [[4, 0.50], [8, 0.26], [16, 0.14], [32, 0.07], [64, 0.03]].forEach(([c, a]) => layer(c, 0, a));
    [1, 2].forEach(ch => [[16, 0.45], [32, 0.30], [64, 0.25]].forEach(([c, a]) => layer(c, ch, a)));
    for (let i = 0; i < n * n; i++) { d[i * 4] = cl(acc[0][i]) * 255; d[i * 4 + 1] = cl(acc[1][i]) * 255; d[i * 4 + 2] = cl(acc[2][i]) * 255; d[i * 4 + 3] = 255; }
    const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  }
  function init() {
    const G = geo(), B = G.B; EX = PL.ex ?? 1.8;
    const im = document.getElementById('pl_h'), k = document.createElement('canvas'); k.width = im.naturalWidth; k.height = im.naturalHeight;
    const x = k.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, k.width, k.height).data;
    const hw = k.width, hh = k.height, Hm = new Float32Array(hw * hh);
    for (let i = 0; i < hw * hh; i++) Hm[i] = (d[i * 4] * 256 + d[i * 4 + 1]) / 65535 * PL.zmax_km * EX;
    const gl = document.createElement('canvas'); gl.width = W; gl.height = H;
    const r = new THREE.WebGLRenderer({canvas: gl, antialias: false, preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(W, H, false); r.outputEncoding = THREE.sRGBEncoding;
    const sc = new THREE.Scene();
    const img = document.getElementById('pl_sat'), tex = new THREE.Texture(img); tex.needsUpdate = true;
    tex.anisotropy = Math.min(4, r.capabilities.getMaxAnisotropy()); tex.minFilter = THREE.LinearMipmapLinearFilter;
    // sea-level mask (height 0) for the water shading: R = soft shoreline mask, G = open water (4+ cells from any land)
    const wd = new Uint8Array(hw * hh * 4), z0 = new Uint8Array(hw * hh), z1 = new Uint8Array(hw * hh), z2 = new Uint8Array(hw * hh), RW = 4;
    for (let i = 0; i < hw * hh; i++) z0[i] = Hm[i] <= 0 ? 1 : 0;
    const box = (src, dst, dx, dy, rad, min) => { for (let y = 0; y < hh; y++) for (let xx = 0; xx < hw; xx++) { let a = min ? 1 : 0, nn = 0;
      for (let j = -rad; j <= rad; j++) { const X = xx + j * dx, Y = y + j * dy; if (X < 0 || Y < 0 || X >= hw || Y >= hh) continue; nn++; if (min) a = Math.min(a, src[Y * hw + X]); else a += src[Y * hw + X]; }
      dst[y * hw + xx] = min ? a : a / nn; } };
    box(z0, z1, 1, 0, RW, true); box(z1, z2, 0, 1, RW, true);                       // erode -> open water
    for (let i = 0; i < hw * hh; i++) z1[i] = z2[i] * 255;
    box(z1, z2, 1, 0, 4, false); for (let i = 0; i < hw * hh; i++) z1[i] = z2[i]; box(z1, z2, 0, 1, 4, false);   // feather it
    for (let i = 0; i < hw * hh; i++) { wd[i * 4 + 1] = z2[i]; z1[i] = z0[i] * 255; }
    box(z1, z0, 1, 0, 2, false); box(z0, z1, 0, 1, 2, false);
    for (let i = 0; i < hw * hh; i++) { wd[i * 4] = z1[i]; wd[i * 4 + 3] = 255; }
    const wtex = new THREE.DataTexture(wd, hw, hh, THREE.RGBAFormat); wtex.minFilter = wtex.magFilter = THREE.LinearFilter; wtex.needsUpdate = true;
    // auto exposure + white balance from the land pixels: every tile lands on the same bright, warm-green daylight look
    const sn = 96, sk = document.createElement('canvas'); sk.width = sk.height = sn; const sx = sk.getContext('2d'); sx.drawImage(img, 0, 0, sn, sn);
    const sd = sx.getImageData(0, 0, sn, sn).data, lum = [], mean = [0, 0, 0], all = [0, 0, 0]; let nl = 0;
    for (let y = 0; y < sn; y++) for (let xx = 0; xx < sn; xx++) { const o = (y * sn + xx) * 4, land = Hm[Math.min(hh - 1, Math.floor((y + 0.5) / sn * hh)) * hw + Math.min(hw - 1, Math.floor((xx + 0.5) / sn * hw))] > 0;
      for (let c = 0; c < 3; c++) all[c] += sd[o + c] / 255 / (sn * sn);
      if (!land) continue; nl++; lum.push((0.299 * sd[o] + 0.587 * sd[o + 1] + 0.114 * sd[o + 2]) / 255); for (let c = 0; c < 3; c++) mean[c] += Math.pow(sd[o + c] / 255, 2); }
    lum.sort((a, b) => a - b); const med = Math.max(0.04, lum.length ? lum[lum.length >> 1] : 0.2), p90 = lum.length ? lum[Math.floor(lum.length * 0.9)] : 0.3;
    const mg = Math.max(1e-4, mean[1] / Math.max(1, nl)), rg = mean[0] / Math.max(1, nl) / mg, bg = mean[2] / Math.max(1, nl) / mg;
    const e0 = cl(Math.pow(0.41 / med, 2), 1, 6), expo = Math.max(1, Math.min(e0, Math.pow(0.80 / Math.max(p90, 0.1), 2))) * Math.pow((PL.bright ?? 1.08) / 1.08, 1.2);
    const gain = new THREE.Vector3(expo * cl(Math.pow(0.70 / Math.max(rg, 0.05), 0.5), 0.85, 1.14), expo, expo * cl(Math.pow(0.36 / Math.max(bg, 0.05), 0.9), 0.74, 1.25));
    const gw = (B[2] - B[0]) * G.KX, gh = (B[3] - B[1]) * G.KY;
    const U = {map: {value: tex}, uWater: {value: wtex}, uNoise: {value: noiseTex()}, uGain: {value: gain}, uSea: {value: new THREE.Color(0.030, 0.085, 0.115)}, uFlat: {value: new THREE.Color(all[0], all[1], all[2])},
      uP: {value: new THREE.Vector4(0.9, 0.85, 1.9, 1)}, uWl: {value: med}, uTex: {value: 1},
      uSun: {value: new THREE.Vector3(0.62, 0.50, 0.60).normalize()},   // from the south-east, like the Sentinel-2 morning pass: our relief light agrees with the shadows baked in the imagery
      uSunC: {value: new THREE.Color(1.30, 1.10, 0.84)}, uSkyC: {value: new THREE.Color(0.62, 0.74, 1.0)},
      uHzn: {value: lin('#f6e8cc')}, uZen: {value: lin('#6b9ccb')}, uGlow: {value: new THREE.Color(1.0, 0.72, 0.38)},
      uHz: {value: new THREE.Vector4(10, 30, 0.05, 1.2)}, uGrade: {value: new THREE.Vector3(1, 0.30, 1.04)}, uNight: {value: 0}, uT: {value: 0}};
    const pg = new THREE.PlaneGeometry(gw, gh, hw - 1, hh - 1); pg.rotateX(-Math.PI / 2);
    const pos = pg.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, Hm[i]); pg.computeVertexNormals();
    const mat = new THREE.ShaderMaterial({uniforms: U, vertexShader: VERT, fragmentShader: LAND}); const mesh = new THREE.Mesh(pg, mat); sc.add(mesh);
    // the world beyond the tile: a flat plane in the tile's average colour, under the same light and haze
    const skirt = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.ShaderMaterial({uniforms: U, vertexShader: VERT, fragmentShader: FLAT})); skirt.renderOrder = 1; skirt.rotation.x = -Math.PI / 2; skirt.position.y = -0.3; sc.add(skirt);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), new THREE.ShaderMaterial({uniforms: U, vertexShader: VERT, fragmentShader: SKY, side: THREE.BackSide, depthWrite: false})); dome.renderOrder = 2;   // drawn after the land: only the visible sky pixels are shaded
     dome.frustumCulled = false; sc.add(dome);
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.02, 3000);
    // soft cloud sprites (drei <Cloud>-like), drifting with t
    const cc = document.createElement('canvas'); cc.width = cc.height = 256; const cx = cc.getContext('2d'), rr = srand(5);
    for (let i = 0; i < 26; i++) { const px = 60 + rr() * 136, py = 90 + rr() * 76, rad = 28 + rr() * 52, gr = cx.createRadialGradient(px, py, 0, px, py, rad);
      gr.addColorStop(0, 'rgba(255,255,255,0.32)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 256, 256); }
    const ctex = new THREE.CanvasTexture(cc), clouds = [], r3 = srand(9);
    for (let i = 0; i < 46; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: ctex, transparent: true, depthWrite: false, opacity: 0.55, fog: false}));
      const s = gw * (0.06 + r3() * 0.09); sp.scale.set(s, s * 0.5, 1);
      sp.userData = {x: (r3() - 0.5) * gw * 1.3, z: (r3() - 0.5) * gh * 1.3, y: PL.zmax_km * EX + 0.35 + r3() * 1.4, v: 0.08 + r3() * 0.12}; sc.add(sp); clouds.push(sp); }
    // diorama block walls (shot.block): the tile as a slab of land cut out of the earth, soil and rock strata on its sides
    const DEP = Math.max(gw, gh) * 0.07, wv = [], wi = [], ws = [], wsea = [];
    const edge = (n, at, shade) => { const b0 = wv.length / 3;
      for (let j = 0; j < n; j++) { const [x, z, h] = at(j), top = Math.max(h, 0); wv.push(x, top, z, x, -DEP, z); ws.push(shade, shade); wsea.push(h <= 0 ? 1 : 0, h <= 0 ? 1 : 0); }
      for (let j = 0; j < n - 1; j++) { const a = b0 + j * 2; wi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } };
    const sxw = gw / (hw - 1), szw = gh / (hh - 1);
    edge(hw, j => [-gw / 2 + j * sxw, -gh / 2, Hm[j]], 0.72);                                   // north
    edge(hw, j => [-gw / 2 + j * sxw, gh / 2, Hm[(hh - 1) * hw + j]], 1.0);                   // south (sunlit)
    edge(hh, j => [-gw / 2, -gh / 2 + j * szw, Hm[j * hw]], 0.84);                            // west
    edge(hh, j => [gw / 2, -gh / 2 + j * szw, Hm[j * hw + hw - 1]], 0.95);                    // east
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wv, 3));
    wg.setAttribute('shade', new THREE.Float32BufferAttribute(ws, 1)); wg.setAttribute('sea', new THREE.Float32BufferAttribute(wsea, 1)); wg.setIndex(wi);
    const walls = new THREE.Mesh(wg, new THREE.ShaderMaterial({side: THREE.DoubleSide, uniforms: {uD: {value: DEP}},
      vertexShader: 'attribute float shade; attribute float sea; varying float vS; varying float vSea; varying vec3 vP; void main(){ vS = shade; vSea = sea; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uD; varying float vS; varying float vSea; varying vec3 vP;
        float h1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ float d = clamp(-vP.y / uD, 0.0, 1.0); vec3 c;
          if (vP.y > 0.0) c = vec3(0.44, 0.24, 0.13);
          else if (vSea > 0.5 && d < 0.10) c = vec3(0.10, 0.30, 0.40);
          else if (d < 0.20) c = vec3(0.56, 0.31, 0.17);
          else if (d < 0.45) c = vec3(0.74, 0.60, 0.40);
          else if (d < 0.72) c = vec3(0.46, 0.44, 0.42);
          else c = vec3(0.26, 0.23, 0.21);
          float g = h1(floor(vec2(vP.x + vP.z, vP.y) * vec2(9.0, 60.0))); c *= 0.9 + 0.12 * g;
          float b = min(fract(d * 3.6), 1.0 - fract(d * 3.6)); c *= 0.82 + 0.18 * smoothstep(0.0, 0.03, b);
          c *= 0.9 + 0.1 * smoothstep(0.0, 1.0, 1.0 - d);
          gl_FragColor = vec4(c * vS, 1.0); }`}));
    walls.visible = false; sc.add(walls);
    // lights for the diorama props and the water (the land has its own shader light)
    sc.add(new THREE.HemisphereLight(0xdfe9ff, 0x3a4a2a, 0.9));
    const sun = new THREE.DirectionalLight(0xfff0d6, 1.05); sun.position.set(31, 25, 30); sc.add(sun);
    S = {r, gl, sc, cam, Hm, hw, hh, G, mat, U, dome, clouds, paths: [], gw, gh, props: {}, waters: {}, walls, skirt};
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
    curve.arcLengthDivisions = Math.min(4000, Math.max(200, pts.length * 2)); const sp = curve.getSpacedPoints(Math.min(1200, Math.max(120, pts.length)));   // evenly spaced samples for the dashed 2D line
    const col = new THREE.Color(p.color || '#FF5A36').convertSRGBToLinear();
    const core = new THREE.Mesh(new THREE.TubeGeometry(curve, seg, 0.02, 6, false), new THREE.MeshBasicMaterial({color: col, fog: false}));
    const glow = new THREE.Mesh(new THREE.TubeGeometry(curve, seg, 0.05, 6, false), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.35, depthWrite: false, fog: false}));
    S.sc.add(glow); S.sc.add(core);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({color: 0xffffff, fog: false})); S.sc.add(dot);
    return {p, curve, core, glow, dot, seg, sp, n: core.geometry.index.count};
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
  // camera keys -> smooth flight: monotone cubic (PCHIP) through every key, so the motion never stops dead between keys and never overshoots
  function pchip(xs, ys, t) {
    const n = xs.length; if (n === 1 || t <= xs[0]) return ys[0]; if (t >= xs[n - 1]) return ys[n - 1];
    const h = [], dl = []; for (let i = 0; i < n - 1; i++) { h.push(Math.max(1e-6, xs[i + 1] - xs[i])); dl.push((ys[i + 1] - ys[i]) / h[i]); }
    const m = new Array(n); m[0] = dl[0] * (n === 2 ? 0.55 : 0.4); m[n - 1] = dl[n - 2] * (n === 2 ? 0.55 : 0.4);   // soft ease in/out, still drifting at both ends
    for (let i = 1; i < n - 1; i++) m[i] = dl[i - 1] * dl[i] <= 0 ? 0 : (h[i - 1] + h[i]) * 3 / ((2 * h[i] + h[i - 1]) / dl[i - 1] + (h[i] + 2 * h[i - 1]) / dl[i]);
    let i = 0; while (i < n - 2 && t > xs[i + 1]) i++;
    const u = (t - xs[i]) / h[i], u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h[i] * m[i] + (-2 * u3 + 3 * u2) * ys[i + 1] + (u3 - u2) * h[i] * m[i + 1];
  }
  function camAt(keys, t, drift = 1) {
    const K = []; let pd = 8, pp = 48, py = 0;
    for (const k of keys) { pd = k.dist || pd; pp = k.pitch ?? pp; py = k.yaw ?? py; K.push({t: k.t || 0, v: target(k.at), ld: Math.log(pd), pitch: pp, yaw: py}); }
    const xs = K.map(k => k.t), ch = f => pchip(xs, K.map(f), t);
    // dive-in: while the camera drops a long way it keeps looking down, then swoops up to the low oblique as it arrives (Google-Earth style arc)
    let tp = t; for (let i = 0; i < K.length - 1; i++) if (t > xs[i] && t < xs[i + 1] && K[i].ld - K[i + 1].ld > 0.6 && K[i].pitch > K[i + 1].pitch) { const u = (t - xs[i]) / (xs[i + 1] - xs[i]); tp = xs[i] + (xs[i + 1] - xs[i]) * Math.pow(u, 1.45); }
    const c = {tgt: new THREE.Vector3(ch(k => k.v.x), ch(k => k.v.y), ch(k => k.v.z)), dist: Math.exp(ch(k => k.ld)), pitch: pchip(xs, K.map(k => k.pitch), tp), yaw: ch(k => k.yaw)};
    // slow drone drift: never a perfectly locked-off frame
    c.yaw += drift * (0.55 * Math.sin(t * 0.43 + 0.6) + 0.22 * Math.sin(t * 1.07 + 2.1)); c.pitch += drift * (0.28 * Math.sin(t * 0.61 + 1.9) + 0.10 * Math.sin(t * 1.31)); c.dist *= 1 + drift * 0.006 * Math.sin(t * 0.52 + 4.0);
    c.pitch = cl(c.pitch, 4, 89.5); return c;
  }

  // ---- diorama layer (explain.the.planet-style "3D illustration, not to scale"): low-poly props stood on the terrain ----
  // shot.props: [{kind: 'house' | 'palm' | 'temple' | 'boat', at: 'PIN' | [lat, lon], n, r (km radius), size, t0, seed}]
  const PM = {};
  function pmat(c) { return PM[c] || (PM[c] = new THREE.MeshStandardMaterial({color: c, roughness: 0.85, metalness: 0, flatShading: true})); }
  function propMesh(kind, sz, rnd) {
    const o = new THREE.Group(), walls = ['#f3eee2', '#f2d9a6', '#e9e4d8', '#d8e6ee', '#f0c9a8'], roofs = ['#b4492c', '#8f3a22', '#c0632a'];
    if (kind === 'house') {
      const w = 0.11 * sz, h = 0.07 * sz, d = 0.08 * sz;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), pmat(walls[Math.floor(rnd() * walls.length)])); b.position.y = h / 2; o.add(b);
      const r = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * 0.62, h * 0.9, 4), pmat(roofs[Math.floor(rnd() * roofs.length)])); r.position.y = h + h * 0.45; r.rotation.y = Math.PI / 4; o.add(r);
    } else if (kind === 'palm') {
      const h = (0.16 + rnd() * 0.06) * sz, tr = new THREE.Mesh(new THREE.CylinderGeometry(0.005 * sz, 0.009 * sz, h, 5), pmat('#6b4a2c')); tr.position.y = h / 2; tr.rotation.z = (rnd() - 0.5) * 0.25; o.add(tr);
      for (let i = 0; i < 7; i++) { const lg = new THREE.BoxGeometry(0.085 * sz, 0.004 * sz, 0.024 * sz); lg.translate(0.0425 * sz, 0, 0);   // a frond pivots at the crown and droops
        const piv = new THREE.Group(); piv.position.set(Math.sin(tr.rotation.z) * -h * 0.5, h, 0); piv.rotation.y = i * 0.9 + rnd() * 0.3;
        const f = new THREE.Mesh(lg, pmat(i % 2 ? '#3f7a3a' : '#2f6a2e')); f.rotation.z = -0.35 - rnd() * 0.3; piv.add(f); o.add(piv); }
    } else if (kind === 'temple') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.2 * sz, 0.08 * sz, 0.2 * sz), pmat('#e9dcc0')); base.position.y = 0.04 * sz; o.add(base);
      [[0.26, 0.08, 0.12], [0.18, 0.07, 0.19]].forEach(([wd, ht, y]) => { const r = new THREE.Mesh(new THREE.ConeGeometry(wd * sz * 0.75, ht * sz, 4), pmat('#7a3a1c')); r.position.y = y * sz; r.rotation.y = Math.PI / 4; o.add(r); });
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.012 * sz, 0.06 * sz, 6), pmat('#e0b040')); fin.position.y = 0.26 * sz; o.add(fin);
    } else if (kind === 'boat') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.16 * sz, 0.025 * sz, 0.045 * sz), pmat('#5a3a22')); hull.position.y = 0.012 * sz; o.add(hull);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * sz, 0.03 * sz, 0.07 * sz, 8, 1, false, 0, Math.PI), pmat('#c9a45a')); roof.rotation.z = Math.PI / 2; roof.position.y = 0.03 * sz; o.add(roof);
    }
    return o;
  }
  function propsFor(spec) {
    const key = JSON.stringify(spec); if (S.props[key]) return S.props[key];
    const rnd = srand(spec.seed || 11), c = typeof spec.at === 'string' ? findPin(spec.at) : {lat: spec.at[0], lon: spec.at[1]};
    const grp = new THREE.Group(), items = [], n = spec.n || 8, R = spec.r ?? 0.6, sz = spec.size || 1;
    for (let i = 0, tries = 0; i < n && tries < n * 20; tries++) {
      const a = rnd() * 6.283, rr = R * Math.sqrt(rnd()), lat = c.lat - Math.sin(a) * rr / S.G.KY, lon = c.lon + Math.cos(a) * rr / S.G.KX;
      const h = hAt(lat, lon); if ((spec.kind !== 'boat') === (h <= 0.0005)) continue;   // boats on water only, everything else on land only
      const m = propMesh(spec.kind, sz, rnd); m.position.set(S.G.wx(lon), spec.kind === 'boat' ? 0.002 : h, S.G.wz(lat)); m.rotation.y = rnd() * 6.283;
      m.userData.d = i * (spec.stagger ?? 0.06); grp.add(m); items.push(m); i++; }
    grp.userData.items = items; S.sc.add(grp); S.props[key] = grp; return grp;
  }
  // shot.water: {at: 'PIN' | [lat, lon], size (km), from (km), to (km), t0, dur}: a wave surface with sun glints that can rise
  function waterFor(spec) {
    const key = JSON.stringify([spec.at, spec.size]); if (S.waters[key]) return S.waters[key];
    const c = typeof spec.at === 'string' ? findPin(spec.at) : {lat: spec.at[0], lon: spec.at[1]}, sz = spec.size || 3;
    const geo = new THREE.PlaneGeometry(sz, sz, 80, 80); geo.rotateX(-Math.PI / 2);
    if (!S.wAlpha) { const ac = document.createElement('canvas'); ac.width = ac.height = 256; const ax = ac.getContext('2d'), ag = ax.createRadialGradient(128, 128, 60, 128, 128, 127);
      ag.addColorStop(0, '#fff'); ag.addColorStop(0.75, '#fff'); ag.addColorStop(1, '#000'); ax.fillStyle = ag; ax.fillRect(0, 0, 256, 256); S.wAlpha = new THREE.CanvasTexture(ac); }   // soft round shore, no square sheet
    const mat = new THREE.MeshPhongMaterial({color: 0x0a2c36, emissive: 0x041418, specular: 0xfff1d0, shininess: 220, reflectivity: 1, transparent: true, opacity: 0.95, alphaMap: S.wAlpha, flatShading: true, depthWrite: false});
    const m = new THREE.Mesh(geo, mat); m.position.set(S.G.wx(c.lon), 0, S.G.wz(c.lat)); m.renderOrder = 3; S.sc.add(m);
    m.userData.base = Float32Array.from(geo.attributes.position.array); S.waters[key] = m; return m;
  }
  function frame(g, t, shot = {}) {
    if (typeof PL === 'undefined' || !document.getElementById('pl_sat')) { g.fillStyle = '#0c1520'; g.fillRect(0, 0, W, H); return; }
    if (!S) init();
    const keys = shot.cam || [{t: 0, at: [(PL.b[1] + PL.b[3]) / 2, (PL.b[0] + PL.b[2]) / 2], dist: 14, pitch: 50, yaw: -8}, {t: DURATION, at: [(PL.b[1] + PL.b[3]) / 2, (PL.b[0] + PL.b[2]) / 2], dist: 12, pitch: 46, yaw: 6}];
    const c = camAt(keys, t, shot.drift ?? 1), pr = c.pitch * Math.PI / 180, yw = c.yaw * Math.PI / 180, cam = S.cam, nt = shot.night || 0, U = S.U;
    cam.position.set(c.tgt.x + c.dist * Math.cos(pr) * Math.sin(yw), c.tgt.y + c.dist * Math.sin(pr), c.tgt.z + c.dist * Math.cos(pr) * Math.cos(yw));
    cam.near = Math.max(0.02, c.dist * 0.08); cam.far = c.dist * 40 + 200;   // depth range follows height: no flicker with the backdrop when high up
    cam.lookAt(c.tgt); cam.setViewOffset(W, H, 0, shot.yShift ?? -60, W, H); cam.updateProjectionMatrix();
    S.pitch = pr; S.dist = c.dist;
    // block shot: the whole tile seen from outside as a slab of land on a clean backdrop (no outer ground, sky dome or clouds)
    const blk = shot.block || 0; S.walls.visible = blk > 0; S.skirt.visible = !blk; S.dome.visible = !blk;
    if (blk) S.r.setClearColor(shot.bg ?? 0x0e1620, 1);
    // aerial perspective scales with the camera height: clear foreground, land dissolving into the pale horizon
    const hz = shot.haze || 0;
    U.uHz.value.set(c.dist * (blk ? 2.6 : 0.9 - 0.3 * hz), c.dist * (blk ? 5 : 2.2 - 1.0 * hz), blk ? 0.02 : 0.045 + 0.08 * hz, Math.max(0.5, PL.zmax_km * EX * 1.4));
    U.uT.value = t; U.uNight.value = nt; U.uP.value.w = shot.shadows ?? 1; U.uP.value.x = shot.sharp ?? 0.9;
    S.dome.position.copy(cam.position); S.dome.scale.setScalar(cam.far * 0.9);
    // routes drawing themselves on
    const on = {}; for (const d of (shot.paths || [])) on[d.i] = d;
    S.paths.forEach((P, i) => {
      const d = on[i]; if (!d) { P.core.visible = P.glow.visible = P.dot.visible = false; P.f = 0; return; }
      const k = cl((t - (d.at || 0)) / (d.dur || 1.6)), f = (d.from || 0) + ((d.to ?? 1) - (d.from || 0)) * io(k);
      const cnt = Math.floor(P.n * f / 36) * 36; P.core.visible = P.glow.visible = cnt > 0 && !(d.dash ?? shot.dash ?? true); P.f = f; P.moving = k > 0 && k < 1;
      P.core.geometry.setDrawRange(0, cnt); P.glow.geometry.setDrawRange(0, cnt);
      P.glow.material.opacity = 0.28 + 0.08 * Math.sin(t * 3 + i);
      const m = shot.marker && shot.marker.i === i ? shot.marker : null;
      if (m) { const mk = cl((t - (m.at ?? d.at ?? 0)) / (m.dur || d.dur || 1.6)); P.dot.visible = true; P.dot.position.copy(P.curve.getPointAt(cl((d.from || 0) + ((d.to ?? 1) - (d.from || 0)) * io(mk)))); P.dot.position.y += 0.05; P.dot.scale.setScalar(c.dist / 9); }
      else P.dot.visible = false;
    });
    // dashed white routes on top
    S.dashes = (shot.paths || []).filter(d => (d.dash ?? shot.dash ?? true)).map(d => d.i);
    // clouds drift across the valleys
    const dens = blk ? 0 : (shot.clouds ?? 1);
    S.clouds.forEach((s, i) => { const u = s.userData; s.visible = i < 46 * dens; s.position.set(((u.x + t * u.v + S.gw) % (S.gw * 1.3)) - S.gw * 0.65, u.y, u.z); s.material.opacity = 0.22 * (1 - 0.6 * (shot.night || 0)); });
    // diorama props pop up one by one with a small bounce; props and water not named in this shot are hidden
    const showP = new Set();
    for (const sp of (shot.props || [])) { const grp = propsFor(sp); showP.add(grp); const t0 = sp.t0 || 0;
      for (const m of grp.userData.items) { const k = eo(cl((t - t0 - m.userData.d) / 0.45)); m.visible = k > 0; m.scale.setScalar(Math.max(0.001, k * (1 + 0.15 * Math.sin(Math.PI * k)))); } }
    for (const grp of Object.values(S.props)) grp.visible = showP.has(grp);
    const showW = new Set();
    if (shot.water) { const w = shot.water, m = waterFor(w), f0 = w.from ?? 0.01; showW.add(m);
      m.position.y = f0 + ((w.to ?? f0) - f0) * io(cl((t - (w.t0 || 0)) / (w.dur || 3)));
      const p = m.geometry.attributes.position, b = m.userData.base;
      for (let i = 0; i < p.count; i++) { const x = b[i * 3], z = b[i * 3 + 2]; const k = (w.wave ?? 1) * 0.006; p.array[i * 3 + 1] = k * Math.sin(x * 14 + t * 1.6) + k * 0.7 * Math.sin(z * 19 - t * 1.2) + k * 0.5 * Math.sin((x + z) * 31 + t * 2.3); }
      p.needsUpdate = true; m.geometry.computeVertexNormals(); }
    for (const m of Object.values(S.waters)) m.visible = showW.has(m);
    S.r.render(S.sc, cam);
    // lens pass (owner, 8 Dec 2026: the map looked flat and noisy): a small contrast/saturation lift; shot.dof blurs the whole
    // map behind a card; otherwise a tilt-shift focus band (soft far top and near bottom) makes the terrain read as a 3D model
    // and hides the 10 m pixel noise. tilt: 0 turns it off.
    const dof = shot.dof || 0, tilt = shot.tilt ?? 1;
    g.save(); g.filter = `contrast(1.07) saturate(1.14)${dof ? ` blur(${dof}px)` : ''}`; g.drawImage(S.gl, 0, 0); g.restore();
    if (tilt > 0 && dof < 3) {
      if (!S.tb) { S.tb = document.createElement('canvas'); S.tb.width = W; S.tb.height = H; }
      const b = S.tb.getContext('2d'); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, W, H); b.filter = 'blur(8px) contrast(1.07) saturate(1.14)'; b.drawImage(S.gl, 0, 0); b.filter = 'none';
      const m = b.createLinearGradient(0, 0, 0, H); m.addColorStop(0, '#000'); m.addColorStop(0.18, 'rgba(0,0,0,0.85)'); m.addColorStop(0.36, 'rgba(0,0,0,0)');
      m.addColorStop(0.6, 'rgba(0,0,0,0)'); m.addColorStop(0.8, 'rgba(0,0,0,0.85)'); m.addColorStop(1, '#000');
      b.globalCompositeOperation = 'destination-in'; b.fillStyle = m; b.fillRect(0, 0, W, H); b.globalCompositeOperation = 'source-over';
      g.save(); g.globalAlpha = Math.min(1, tilt); g.drawImage(S.tb, 0, 0); g.restore();
    }
    // light dust drifting up through the frame: constant gentle motion and depth (shot.dust: 0 turns it off)
    const du = shot.dust ?? 1;
    if (du > 0) { if (!S.dust) { const rd = srand(21); S.dust = Array.from({length: 26}, () => ({x: rd(), y: rd(), r: 2 + rd() * 6, v: 0.4 + rd(), p: rd() * 6.28, a: 0.05 + rd() * 0.12})); }
      g.save(); g.globalCompositeOperation = 'lighter';
      for (const d of S.dust) { const px = d.x * W + Math.sin(t * 0.35 + d.p) * 40, py = ((d.y * H - t * d.v * 38) % H + H) % H, rr = d.r * (1 + 0.3 * Math.sin(t * 1.7 + d.p));
        const gd = g.createRadialGradient(px, py, 0, px, py, rr * 3); gd.addColorStop(0, `rgba(255,236,200,${d.a * du})`); gd.addColorStop(1, 'rgba(255,236,200,0)');
        g.fillStyle = gd; g.beginPath(); g.arc(px, py, rr * 3, 0, 6.283); g.fill(); }
      g.restore(); }
    // sun shafts falling from the top of the frame (shot.rays: 0..1)
    const ry = shot.rays || 0;
    if (ry > 0) { g.save(); g.globalCompositeOperation = 'screen';
      for (let i = 0; i < 5; i++) { const x0 = W * (0.12 + i * 0.17) + Math.sin(t * 0.3 + i) * 30, sp = 60 + i * 20, a = ry * (0.07 + 0.04 * Math.sin(t * 0.7 + i * 1.3));
        const gr = g.createLinearGradient(0, 0, 0, H * 0.78); gr.addColorStop(0, `rgba(255,226,170,${a})`); gr.addColorStop(1, 'rgba(255,226,170,0)');
        g.fillStyle = gr; g.beginPath(); g.moveTo(x0 - 24, 0); g.lineTo(x0 + 24, 0); g.lineTo(x0 + sp * 2 + 90, H * 0.78); g.lineTo(x0 + sp * 2 - 90, H * 0.78); g.closePath(); g.fill(); }
      g.restore(); }
    if (nt > 0) { g.fillStyle = `rgba(14,30,70,${0.35 * nt})`; g.fillRect(0, 0, W, H); }
    // explain.the.planet vignette: darker top band and bottom so white titles and subtitles stay readable over the pale haze
    const vg = g.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, 'rgba(40,28,14,0.24)'); vg.addColorStop(0.19, 'rgba(40,28,14,0.20)'); vg.addColorStop(0.32, 'rgba(30,22,14,0.03)'); vg.addColorStop(0.62, 'rgba(4,8,14,0.04)'); vg.addColorStop(1, 'rgba(4,8,14,0.74)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    for (const i of (S.dashes || [])) { const P = S.paths[i]; if (!P || !(P.f > 0)) continue; const N = P.sp.length - 1, runs = [[]], v = new THREE.Vector3();
      const prj = q => { v.copy(q); v.y += 0.02; v.project(S.cam); return v.z < 1 && Math.abs(v.x) < 3 && Math.abs(v.y) < 3 ? [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H] : null; };
      for (let k = 0; k <= Math.floor(N * P.f); k++) { const q = prj(P.sp[k]); if (q) runs[runs.length - 1].push(q); else if (runs[runs.length - 1].length) runs.push([]); }
      const e = prj(P.curve.getPointAt(cl(P.f))); if (e && runs[runs.length - 1].length) runs[runs.length - 1].push(e);
      const draw = () => { g.beginPath(); for (const pts of runs) pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = 'rgba(0,0,0,0.30)'; g.lineWidth = 12; g.setLineDash([]); draw();                                   // soft dark casing: the line reads on bright land too
      g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.setLineDash([16, 13]); g.lineDashOffset = P.moving ? 0 : -t * 14; draw();
      g.setLineDash([]);
      if (e) { const pu = (t * 0.9) % 1;                                                                                  // moving head: glow, pulse ring, bright core
        const hg = g.createRadialGradient(e[0], e[1], 0, e[0], e[1], 46); hg.addColorStop(0, 'rgba(255,236,170,0.75)'); hg.addColorStop(0.35, 'rgba(255,201,60,0.28)'); hg.addColorStop(1, 'rgba(255,201,60,0)');
        g.fillStyle = hg; g.beginPath(); g.arc(e[0], e[1], 46, 0, 6.283); g.fill();
        g.strokeStyle = `rgba(255,255,255,${0.7 * (1 - pu)})`; g.lineWidth = 3; g.beginPath(); g.arc(e[0], e[1], 12 + 26 * pu, 0, 6.283); g.stroke();
        g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.arc(e[0], e[1], 13, 0, 6.283); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(e[0], e[1], 10, 0, 6.283); g.fill(); }
      g.restore(); }
    for (const p of (shot.pins || [])) { const o = typeof p === 'string' ? {en: p} : p, P = findPin(o.en); if (!P) continue; pin(g, P.lat, P.lon, o.label || P.en, (o.at || 0) <= 0 ? t + 9 : t - o.at, t); }
    return c;
  }
  function screen(lat, lon, lift) { const v = v3(lat, lon, lift).project(S.cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
  // pin: drops in from above, lands with a ground ripple, then keeps pulsing (s = seconds since it appeared)
  function pin(g, lat, lon, label, s, t) {
    if (s <= 0) return; const p = screen(lat, lon, 0.02); if (p[2] > 1) return;
    const k = cl(s / 0.5), land = k * k * k, bounce = k < 1 ? 0 : Math.exp(-(s - 0.5) * 7) * Math.abs(Math.sin((s - 0.5) * 14)) * 22;
    const fall = (1 - land) * 300 + bounce, up = 64, sq = cl(Math.sin(S.pitch || 0.5), 0.28, 1), x = p[0], y = p[1];
    g.save(); g.globalAlpha = cl(s / 0.18);
    const ell = (rx, a, w) => { if (a <= 0) return; g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, rx * sq, 0, 0, 6.283); g.stroke(); };
    g.fillStyle = `rgba(0,0,0,${0.32 * land})`; g.beginPath(); g.ellipse(x, y + 2, 15 * (0.5 + 0.5 * land), 15 * sq * (0.5 + 0.5 * land), 0, 0, 6.283); g.fill();   // ground shadow
    if (k >= 1) { const im = cl((s - 0.5) / 0.7); ell(12 + 70 * eo(im), 0.75 * (1 - im), 4);                                 // landing ripple
      for (const ph of [0, 0.5]) { const pu = (t * 0.55 + ph) % 1; ell(10 + 34 * pu, 0.55 * (1 - pu) * cl(s - 0.9), 3); } }
    const yy = y - fall;
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, yy); g.lineTo(x, yy - up); g.stroke();
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, yy); g.lineTo(x, yy - up); g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.4)'; g.beginPath(); g.arc(x, yy, 12, 0, 6.283); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x, yy, 9, 0, 6.283); g.fill(); g.fillStyle = YELLOW; g.beginPath(); g.arc(x, yy, 4.5, 0, 6.283); g.fill();
    chip(g, x, yy - up - 30, label, 1, true); g.restore();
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
      g.globalAlpha = wk; const wy = y + (1 - eo(wk)) * 26; g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowBlur = 26; g.shadowOffsetY = 3; g.lineJoin = 'round'; g.lineWidth = Math.max(3, size * 0.05); g.strokeStyle = 'rgba(8,12,18,0.38)'; g.strokeText(w, cx, wy); g.shadowBlur = 10; g.fillStyle = (accent || []).some(a => w.replace(/[^\wഀ-ൿ≈→-]/g, '').toUpperCase() === a.toUpperCase()) ? YELLOW : '#fff';
      g.fillText(w, cx, wy); } cx += widths[i]; });
    g.restore();
  }
  // ---- explain.the.planet "plaque" look: cream/gold serif on a navy panel with a thin gold frame and corner marks ----
  const GOLD = '#D9B46A', CREAM = '#F4EAD2', NAVY = 'rgba(12,20,40,0.86)';
  const isMal = s => /[ഀ-ൿ]/.test(s);
  function plaque(g, text, accent, x, y, size, k) {
    if (k <= 0) return; const mal = isMal(text), fam = mal ? 'Noto, Baloo' : 'Cinzel, serif';
    const ws = text.split(' '); g.save(); g.textBaseline = 'middle'; g.textAlign = 'left';
    let fs = size; const setF = () => { g.font = `800 ${fs}px ${fam}`; }; setF();
    const gap = () => fs * 0.28; const tw = () => ws.reduce((a, w) => a + g.measureText(w).width + gap(), 0) - gap();
    while (fs > 30 && tw() > W - 320) { fs -= 3; setF(); }
    const padX = fs * 0.55, padY = fs * 0.42, bw = tw() + padX * 2, bh = fs * 1.18 + padY, bx = x - bw / 2, by = y - bh / 2;
    const open = eo(cl(k * 1.6)), tk = cl(k * 1.6 - 0.45);
    g.save(); g.beginPath(); g.rect(x - bw / 2 * open, by - 8, bw * open, bh + 16); g.clip();
    g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 30; g.fillStyle = NAVY; g.fillRect(bx, by, bw, bh); g.shadowBlur = 0;
    g.strokeStyle = GOLD; g.lineWidth = 2.2; g.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
    g.globalAlpha = 0.45; g.lineWidth = 1; g.strokeRect(bx + 7, by + 7, bw - 14, bh - 14); g.globalAlpha = 1;
    for (const [cx, cy] of [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]]) { g.fillStyle = GOLD; g.beginPath(); g.moveTo(cx, cy - 7); g.lineTo(cx + 7, cy); g.lineTo(cx, cy + 7); g.lineTo(cx - 7, cy); g.fill(); }
    g.restore();
    if (tk > 0) { let cx = x - tw() / 2; const acc = (accent || []).map(a => a.toUpperCase());
      ws.forEach((w, i) => { const wk = cl(tk * ws.length - i * 0.6); if (wk > 0) { g.globalAlpha = wk;
        const hot = acc.includes(w.toUpperCase());
        if (hot) { const gr = g.createLinearGradient(0, y - fs / 2, 0, y + fs / 2); gr.addColorStop(0, '#F6D98E'); gr.addColorStop(1, '#C8953F'); g.fillStyle = gr; } else g.fillStyle = CREAM;
        g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 8; g.fillText(w, cx, y + fs * 0.04 + (1 - eo(wk)) * 10); }
        cx += g.measureText(w).width + gap(); }); }
    g.restore();
  }
  function plaqueStats(g, t, items, o = {}) {
    const k = eo(cl((t - (o.at || 0)) / 0.5)); if (k <= 0) return; const n = items.length, gap = 24, w = Math.min(420, (W - 140 - gap * (n - 1)) / n), h = 150, tot = n * w + (n - 1) * gap, y = (o.y || 900) + (1 - k) * 30;
    g.save(); g.globalAlpha = k;
    items.forEach((it, i) => { const x = W / 2 - tot / 2 + i * (w + gap);
      g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 24; g.fillStyle = NAVY; g.fillRect(x, y, w, h); g.shadowBlur = 0; g.strokeStyle = GOLD; g.lineWidth = 2; g.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = GOLD; g.font = `700 22px ${isMal(it.label) ? 'Noto' : 'Cinzel, serif'}`; g.fillText(isMal(it.label) ? it.label : it.label.toUpperCase(), x + w / 2, y + 40);
      let fs = 64; const fam = isMal(it.value) ? 'Noto, Baloo' : 'Cinzel, serif'; g.font = `800 ${fs}px ${fam}`; while (fs > 28 && g.measureText(it.value).width > w - 30) { fs -= 3; g.font = `800 ${fs}px ${fam}`; }
      const gr = g.createLinearGradient(0, y + 60, 0, y + 125); gr.addColorStop(0, '#F6D98E'); gr.addColorStop(1, '#C8953F'); g.fillStyle = gr; g.fillText(it.value, x + w / 2, y + 115); });
    g.restore();
  }
  let STYLE = 'plaque';   // 'plaque' = explain.the.planet look (default); 'bold' = old white sans
  function title(g, t, text, o = {}) { const k = cl((t - (o.at || 0)) / (o.dur || 0.6)); if (k <= 0) return; if (STYLE === 'plaque') return plaque(g, isMal(text) ? text : text.toUpperCase(), o.accent, W / 2, o.y || 560, Math.min(o.size || 92, 72), k); words(g, text.toUpperCase(), o.accent, W / 2, o.y || 560, o.size || 92, k); }
  function big(g, t, text, o = {}) { const k = cl((t - (o.at || 0)) / (o.dur || 0.5)); if (k <= 0) return; if (STYLE === 'plaque') return plaque(g, isMal(text) ? text : text.toUpperCase(), o.accent, W / 2, o.y || 520, Math.min(o.size || 112, 96), k); words(g, text.toUpperCase(), o.accent, W / 2, o.y || 520, o.size || 112, k); }
  function stats(g, t, items, o = {}) {
    if (STYLE === 'plaque') return plaqueStats(g, t, items, o);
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
  // a printed photo card: flips up into view (rotation about its horizontal axis, faked with a squash and skew), floats,
  // tilts gently, casts a deep soft shadow that moves with it, and catches one light sweep after it lands
  function photo(g, t, draw, caption, o = {}) {
    const s = t - (o.at || 0), k = eo(cl(s / 0.7)); if (k <= 0) return; const w = o.w || 640, h = o.h || 420, x = o.x ?? W / 2 - w / 2;
    const fl = Math.sin(s * 1.3) * 7 * k, y = (o.y || 560) + (1 - k) * 110 + fl;
    const key = caption + w + 'x' + h; if (!PH[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; PH[key] = c; }
    const pc = PH[key], q = pc.getContext('2d'); q.save(); q.clearRect(0, 0, w, h); draw(q, w, h, t); q.restore();
    g.save(); g.globalAlpha = cl(k * 1.5); g.translate(x + w / 2, y + h / 2);
    g.rotate((o.rot || -0.02) * k + Math.sin(s * 0.8) * 0.01 * k);
    g.transform(1, 0, -0.22 * (1 - k), 1, 0, 0); g.scale(1 + 0.06 * (1 - k), 0.18 + 0.82 * k);
    g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 46; g.shadowOffsetX = 10; g.shadowOffsetY = 26 + fl * 0.6;
    g.fillStyle = '#f7f5ef'; g.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 86); g.shadowColor = 'transparent'; g.drawImage(pc, -w / 2, -h / 2);
    const gl = g.createLinearGradient(0, -h / 2, 0, -h / 2 + h * 0.45); gl.addColorStop(0, 'rgba(255,255,255,0.16)'); gl.addColorStop(1, 'rgba(255,255,255,0)');   // glass top light
    g.fillStyle = gl; g.fillRect(-w / 2, -h / 2, w, h * 0.45);
    const sw = cl((s - 0.55) / 0.9); if (sw > 0 && sw < 1) { g.save(); g.beginPath(); g.rect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 86); g.clip();
      const bx = -w + sw * w * 2.2, sg = g.createLinearGradient(bx - 90, -h / 2, bx + 90, h / 2); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.38)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
      g.globalCompositeOperation = 'lighter'; g.fillStyle = sg; g.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 86); g.restore(); }
    g.fillStyle = '#111'; let cf = 32; g.font = `800 ${cf}px Inter, Noto`; while (cf > 16 && g.measureText(caption.toUpperCase()).width > w) { cf -= 2; g.font = `800 ${cf}px Inter, Noto`; } g.textAlign = 'center'; g.fillText(caption.toUpperCase(), 0, h / 2 + 50); g.restore();
  }
  function cta(g, t, line1, line2, o = {}) { const k = cl((t - (o.at || 0)) / 0.5); if (k <= 0) return; words(g, line1.toUpperCase(), o.accent, W / 2, o.y || 560, 84, k); if (line2) words(g, line2.toUpperCase(), [], W / 2, (o.y || 560) + 96, 64, cl(k * 1.4 - 0.4)); }
  return {frame: (g, t, s) => { t_now = t; return frame(g, t, s); }, setStyle: s => { STYLE = s; }, plaque: (g, t, text, o = {}) => plaque(g, text, o.accent, W / 2, o.y || 560, o.size || 72, cl((t - (o.at || 0)) / (o.dur || 0.6))), title, big, stats, source, note, clock, photo, cta, chip, ORANGE, YELLOW};
})();
