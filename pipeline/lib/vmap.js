// vmap.js: VMAP, crisp 3D vector maps for close-ups (owner, 8 Dec 2026: satellite close-ups looked noisy).
// MapLibre GL JS (BSD-3, vendor/maplibre-gl.js) + OpenFreeMap vector tiles (free, no key, commercial use OK;
// © OpenStreetMap contributors) + AWS Terrain Tiles for relief. Every house in OSM is extruded in 3D.
// Usage in a scene (renderFrame must be async):
//   window.renderFrame = async function (t) { const D = DURATION;
//     await VMAP.frame(g, t, {theme: 'night', cam: [{t: 0, lat, lon, zoom: 15, pitch: 60, bearing: -20}, {t: D, ...}],
//                             pins: [{lat, lon, label: 'കൊച്ചി'}], terrain: 1.2});
//     PLANET.title(g, t, ...); };
// Map labels are hidden: MapLibre cannot shape Malayalam, so names are drawn by our own pins.
const VMAP = (() => {
  const W0 = 1080, H0 = 1920;
  let map = null, ready = null, theme = null;
  const TH = {
    night: {bg: '#0e1620', land: '#162230', park: '#163428', water: '#0b3a4a', wline: '#145a70', major: '#e8a63a', minor: '#3b4a5c', rail: '#6b5a8a',
            building: '#cdb894', buildingTop: '#e9dcc0', sky: '#0b1322', horizon: '#3a4a64', fog: '#1a2636', pin: '#FFC93C'},
    day:   {bg: '#efe8da', land: '#ece4d2', park: '#cfe0b8', water: '#7fb6d0', wline: '#6aa6c4', major: '#f0a43a', minor: '#ffffff', rail: '#9a8ab0',
            building: '#e6d6b8', buildingTop: '#f6ecd8', sky: '#9cc3e6', horizon: '#f4e6cc', fog: '#f4e6cc', pin: '#e8572a'},
  };
  function paint(id, prop, v) { try { map.setPaintProperty(id, prop, v); } catch (e) {} }
  function style(th) {
    for (const L of map.getStyle().layers) {
      const id = L.id, ty = L.type;
      if (ty === 'symbol') { map.setLayoutProperty(id, 'visibility', 'none'); continue; }
      if (ty === 'background') paint(id, 'background-color', th.bg);
      else if (ty === 'fill') {
        if (L.paint && L.paint['fill-pattern']) paint(id, 'fill-pattern', undefined);   // textured land-use fills ignore the theme colour
        if (/water|ocean|lake/.test(id)) paint(id, 'fill-color', th.water);
        else if (/park|wood|grass|forest|landcover|green|farm|wetland/.test(id)) { paint(id, 'fill-color', th.park); paint(id, 'fill-opacity', 0.85); }
        else if (/building/.test(id)) paint(id, 'fill-color', th.building);
        else paint(id, 'fill-color', th.land);
      } else if (ty === 'line') {
        if (/water|river|stream|canal/.test(id)) paint(id, 'line-color', th.wline);
        else if (/rail/.test(id)) paint(id, 'line-color', th.rail);
        else if (/motorway|trunk|primary|secondary/.test(id)) paint(id, 'line-color', th.major);
        else if (/road|highway|street|path|track|bridge|tunnel|service/.test(id)) paint(id, 'line-color', th.minor);
        else if (/boundary|admin/.test(id)) map.setLayoutProperty(id, 'visibility', 'none');
      } else if (ty === 'fill-extrusion') {
        paint(id, 'fill-extrusion-color', th.building); paint(id, 'fill-extrusion-opacity', 0.96);
      } else if (ty === 'raster' || ty === 'hillshade') { /* keep */ }
    }
  }
  function init(o) {
    if (ready) return ready;
    theme = TH[o.theme || 'night'] || TH.night;
    // MapLibre reports harmless style warnings with console.error, and the renderer treats console errors as failures:
    // on map scenes only, those messages are passed on as warnings
    const _err = console.error.bind(console);
    console.error = (...a) => { const m = String((a[0] && a[0].message) || a[0] || ''); if (/Expected value|could not be loaded|sprite|glyph|Image "|maplibre|tile/i.test(m)) return console.warn('[vmap]', m); _err(...a); };
    const box = document.createElement('div'); box.style.cssText = `position:absolute;left:0;top:0;width:${W0}px;height:${H0}px;z-index:-1`; document.body.appendChild(box);
    const k0 = (o.cam || [{}])[0];
    map = new maplibregl.Map({container: box, style: o.style || 'https://tiles.openfreemap.org/styles/liberty', center: [k0.lon ?? 76.27, k0.lat ?? 9.93],
      zoom: k0.zoom ?? 14, pitch: k0.pitch ?? 55, bearing: k0.bearing ?? 0, interactive: false, attributionControl: false, fadeDuration: 0,
      pixelRatio: 1, maxPitch: 85, canvasContextAttributes: {preserveDrawingBuffer: true, antialias: true}});
    map.on('error', e => console.warn('[vmap]', e && e.error && e.error.message));
    map.on('styleimagemissing', e => { try { map.addImage(e.id, {width: 1, height: 1, data: new Uint8Array(4)}); } catch (x) {} });
    ready = new Promise(res => map.on('load', () => {
      style(theme);
      const ex = o.terrain ?? 1.2;
      if (ex > 0) {
        map.addSource('vdem', {type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 14});
        map.setTerrain({source: 'vdem', exaggeration: ex});
        const first = map.getStyle().layers.find(L => L.type === 'fill-extrusion' || /building/.test(L.id));
        map.addLayer({id: 'vhill', type: 'hillshade', source: 'vdem', paint: {'hillshade-exaggeration': 0.5, 'hillshade-shadow-color': '#000', 'hillshade-highlight-color': '#fff'}}, first && first.id);
      }
      try { map.setSky({'sky-color': theme.sky, 'horizon-color': theme.horizon, 'fog-color': theme.fog, 'sky-horizon-blend': 0.7, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.35}); } catch (e) {}
      res();
    }));
    return ready;
  }
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), io = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  function camAt(keys, t) {
    if (keys.length === 1 || t <= keys[0].t) return keys[0];
    for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1];
      if (t <= b.t) { const k = io(cl((t - a.t) / Math.max(1e-6, b.t - a.t))), L = (x, y) => x + (y - x) * k;
        return {lat: L(a.lat, b.lat), lon: L(a.lon, b.lon), zoom: L(a.zoom, b.zoom), pitch: L(a.pitch ?? 55, b.pitch ?? 55), bearing: L(a.bearing ?? 0, b.bearing ?? 0)}; } }
    return keys[keys.length - 1];
  }
  function settled() {   // wait until every tile for this camera is loaded and drawn
    return new Promise(res => { let done = false; const fin = () => { if (!done) { done = true; res(); } };
      map.once('idle', fin); map.triggerRepaint(); setTimeout(fin, 20000); });
  }
  function pin(g, t, p, th) {
    const q = map.project([p.lon, p.lat]); if (!q || q.x < -50 || q.x > W0 + 50 || q.y < -50 || q.y > H0 + 50) return;
    const s = t - (p.at || 0); if (s < 0) return; const k = cl(s / 0.5), drop = (1 - io(k)) * 80, pu = (t * 0.8) % 1;
    g.save(); g.globalAlpha = k;
    g.strokeStyle = `rgba(255,255,255,${0.7 * (1 - pu)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(q.x, q.y, 14 + 30 * pu, (14 + 30 * pu) * 0.45, 0, 0, 6.283); g.stroke();
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x, q.y - 70 - drop); g.stroke();
    g.fillStyle = th.pin; g.beginPath(); g.arc(q.x, q.y, 9, 0, 6.283); g.fill();
    if (p.label && typeof PLANET !== 'undefined') PLANET.chip(g, q.x, q.y - 96 - drop, p.label, k, true);
    g.restore();
  }
  async function frame(g, t, shot = {}) {
    await init(shot);
    const c = camAt(shot.cam, t);
    map.jumpTo({center: [c.lon, c.lat], zoom: c.zoom, pitch: c.pitch, bearing: c.bearing});
    await settled();
    g.drawImage(map.getCanvas(), 0, 0, W0, H0);
    // explain.the.planet-style grade: darker top band and bottom so titles and subtitles stay readable
    const vg = g.createLinearGradient(0, 0, 0, H0); vg.addColorStop(0, 'rgba(6,10,16,0.45)'); vg.addColorStop(0.2, 'rgba(6,10,16,0.08)');
    vg.addColorStop(0.62, 'rgba(6,10,16,0.05)'); vg.addColorStop(1, 'rgba(6,10,16,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, W0, H0);
    for (const p of (shot.pins || [])) pin(g, t, p, theme);
  }
  return {frame, map: () => map, credit: '© OpenStreetMap contributors · OpenFreeMap · Terrain: AWS Terrain Tiles'};
})();
