"""explain.the.planet-style reels ("design": "planet"): every scene lives on one real 3D satellite terrain.

script.json:
  "design": "planet",
  "planet": {            # one tile; or {"tiles": [{"name": "route", ...same keys...}, {"name": "local", ...}]}
                         # and each anim_*.js picks one with a comment line  // tile: local
                         # "ex": vertical exaggeration (default 1.8; use 1.0-1.3 for a flat map look)
    "center": {"q": "Valapattanam, Kannur, Kerala"} | {"lat": 11.93, "lon": 75.35},   # optional when paths/pins given
    "km": 24,                                    # minimum tile size (km); grows to fit every path and pin
    "paths": [{"stops": [{"en": "KANNUR", "ml": "കണ്ണൂർ", "q": "Kannur, Kerala"}, ...],
               "profile": "driving" | "foot" | "line", "color": "#FF5A36", "label": "BY ROAD"}],
    "pins":  [{"en": "VELLIKKEEL", "ml": "വെള്ളിക്കീൽ", "lat": 11.965, "lon": 75.345}]
  }

Build (GitHub runner, internet):  python -m pipeline.planet jobs/<slug>   (workflow planet-build.yml)
  - places: OpenStreetMap Nominatim; roads: OSRM (driving: router.project-osrm.org, foot: routing.openstreetmap.de)
  - imagery: cloud-free Copernicus Sentinel-2 mosaic; heights: Copernicus DEM GLO-30
  -> jobs/<slug>/planet/{sat.jpg, sat_h.png (16-bit height in R,G), planet.json}
At render time apply() gives every anim_*.js that uses PLANET the data (PL) and the two images.
"""
from __future__ import annotations

import base64
import json
import math
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

TEX_MAX = 3072
HM = 512
CREDIT = "Contains modified Copernicus Sentinel data · Copernicus DEM · © OpenStreetMap contributors"


def _loc(p: dict) -> dict:
    """Geocode p["q"] when given (lat/lon then only a fallback), else use lat/lon."""
    from pipeline.route import geocode
    if p.get("q"):
        try:
            q = {k: v for k, v in p.items() if k not in ("lat", "lon")}
            if "lat" in p and "near" not in q:
                q["near"] = [p["lat"], p["lon"], 25]   # the rough position keeps a same-name place elsewhere from winning
            la, lo = geocode(q)
            print(f"geocoded {p['q']!r} -> {la:.4f}, {lo:.4f}")
            return dict(p, lat=la, lon=lo, geocoded=True)
        except Exception as e:
            if "lat" not in p:
                raise
            print(f"geocode failed for {p['q']!r} ({e}); using given {p['lat']}, {p['lon']}")
    return dict(p)


def tiles(P: dict) -> list:
    """[(name, spec)]: one terrain tile, or several under "tiles" (a wide one for a long route, a close one for the place)."""
    if "tiles" in P:
        return [(t["name"], t) for t in P["tiles"]]
    return [(None, P)]


def _foot(points):
    from pipeline.route import _get
    coords = ";".join(f"{lo},{la}" for la, lo in points)
    js = _get(f"https://routing.openstreetmap.de/routed-foot/route/v1/foot/{coords}", {"overview": "full", "geometries": "geojson"})
    r = js["routes"][0]
    return [(la, lo) for lo, la in r["geometry"]["coordinates"]], r["distance"] / 1000


def _line(points, n=24):
    """Smooth line through the stops (for footpaths, sea routes, historic marches with no road data)."""
    out = []
    for (a1, b1), (a2, b2) in zip(points, points[1:]):
        for k in range(n):
            f = k / n
            out.append((a1 + (a2 - a1) * f, b1 + (b2 - b1) * f))
    out.append(points[-1])
    km = sum(math.hypot((a2 - a1) * 110.57, (b2 - b1) * 111.32 * math.cos(math.radians(a1))) for (a1, b1), (a2, b2) in zip(points, points[1:]))
    return out, km


def build(job: Path, force=False) -> Path:
    script = json.loads((job / "script.json").read_text(encoding="utf-8"))
    last = None
    for name, P in tiles(script["planet"]):
        last = build_tile(job / "planet" / name if name else job / "planet", P, force)
    return last


def build_tile(out: Path, P: dict, force=False) -> Path:
    from pipeline.relief import dem
    from pipeline.route import osrm, sentinel_mosaic, grade
    out.mkdir(parents=True, exist_ok=True)
    if (out / "planet.json").exists() and not force:
        return out
    paths = []
    for p in P.get("paths", []):
        stops = [_loc(s) for s in p["stops"]]
        pts = [(s["lat"], s["lon"]) for s in stops]
        prof = p.get("profile", "driving")
        try:
            line, km = (osrm(pts)[:2] if prof == "driving" else _foot(pts) if prof == "foot" else _line(pts))
        except Exception as e:
            print(f"routing failed ({e}); straight line instead"); line, km = _line(pts)
        paths.append({"stops": stops, "line": [[round(a, 6), round(b, 6)] for a, b in line[::max(1, len(line) // 1500)]],
                      "km": round(km, 1), "color": p.get("color", "#FF5A36"), "label": p.get("label", ""), "profile": prof})
    pins = [_loc(p) for p in P.get("pins", [])]
    lats, lons = [], []
    for p in paths:
        lats += [a for a, _ in p["line"]]; lons += [b for _, b in p["line"]]
    lats += [p["lat"] for p in pins]; lons += [p["lon"] for p in pins]
    if P.get("center"):
        c = _loc(P["center"]); lats.append(c["lat"]); lons.append(c["lon"])
    cla, clo = (min(lats) + max(lats)) / 2, (min(lons) + max(lons)) / 2
    cl = math.cos(math.radians(cla))
    half = max(P.get("km", 24) / 2, (max(lats) - min(lats)) * 110.57 * 0.75, (max(lons) - min(lons)) * 111.32 * cl * 0.75)
    s, n = cla - half / 110.57, cla + half / 110.57
    w, e = clo - half / (111.32 * cl), clo + half / (111.32 * cl)
    size = (P.get("tex", TEX_MAX),) * 2   # "tex": 6144 for a wide tile that the camera dives through
    img, used = sentinel_mosaic((w, s, e, n), size)
    grade(img).save(out / "sat.jpg", quality=88, optimize=True)
    z = dem((w, s, e, n), (HM, HM), 30)
    zmax = float(max(50.0, np.percentile(z, 99.8)))
    q = np.clip(z / zmax * 65535, 0, 65535).astype(np.uint32)
    rgb = np.stack([(q >> 8).astype(np.uint8), (q & 255).astype(np.uint8), np.zeros_like(q, np.uint8)], -1)
    Image.fromarray(rgb, "RGB").save(out / "sat_h.png", optimize=True)
    meta = {"b": [w, s, e, n], "zmax_km": zmax / 1000.0, "ex": P.get("ex", 1.8), "bright": P.get("bright", 1.08), "paths": paths, "pins": pins, "scenes_used": used, "credit": CREDIT}
    (out / "planet.json").write_text(json.dumps(meta, ensure_ascii=False))
    print(json.dumps({"tile_km": round(2 * half, 1), "paths": [(p["label"], p["km"]) for p in paths],
                      "pins": [(p["en"], p["lat"], p["lon"]) for p in pins]}, ensure_ascii=False))
    return out


def _uri(p: Path, mime):
    return f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode()


def apply(job: Path, script: dict, codes: list) -> None:
    """Give every scene that calls PLANET.* the terrain data (built earlier by planet-build.yml, or now)."""
    if not script.get("planet") or not codes:
        return
    try:
        build(job)
    except Exception as e:
        print(f"planet terrain skipped ({e})"); return
    names = [n for n, _ in tiles(script["planet"])]
    heads = {}
    for n in names:
        out = job / "planet" / n if n else job / "planet"
        meta = json.loads((out / "planet.json").read_text())
        imgs = (f'<img id="pl_sat" src="{_uri(out / "sat.jpg", "image/jpeg")}" style="display:none">'
                f'<img id="pl_h" src="{_uri(out / "sat_h.png", "image/png")}" style="display:none">')
        heads[n] = "document.write(" + json.dumps(imgs) + ");\nwindow.PL = " + json.dumps(meta, ensure_ascii=False) + ";\n"
    for i, c in enumerate(codes):
        if c and "PLANET." in c:
            m = re.search(r"//\s*tile:\s*([\w-]+)", c)   # a scene picks its tile with a line like  // tile: local
            codes[i] = heads.get(m.group(1) if m else names[0], heads[names[0]]) + c


if __name__ == "__main__":
    build(Path(sys.argv[1]), force="--force" in sys.argv)
