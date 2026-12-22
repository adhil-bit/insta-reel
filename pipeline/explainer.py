"""'Explainer' reel template, modelled on popular map/explainer pages:
full-bleed visuals, a punchy English headline that pops in at the top of every scene,
Malayalam subtitles that follow the narration word by word, labelled pins, a tiny
sources line, and a big bold headline on the cover."""
import html
import json
import re

from pathlib import Path

import config

F = config.FONTS_DIR.resolve()


def _accent_html(text: str, accent_words: list[str]) -> str:
    out = []
    for w in text.split():
        bare = re.sub(r"[^\w']", "", w).upper()
        hit = any(bare == re.sub(r"[^\w']", "", a).upper() for a in accent_words)
        out.append(f'<b>{html.escape(w)}</b>' if hit else html.escape(w))
    return " ".join(out)


def _chunks(text: str, speech_secs: float, start: float = 0.08) -> list[dict]:
    """Split narration into short subtitle chunks and estimate when each word is spoken
    (proportional to word length; close enough for phrase-level captions)."""
    words = text.split()
    if not words:
        return []
    weights = [len(w) + 2 for w in words]
    total = sum(weights)
    span = max(0.5, speech_secs - start - 0.1)
    times, acc = [], start
    for w in weights:
        times.append(acc)
        acc += span * w / total
    chunks, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if len(cur) >= 3 or re.search(r"[.,?!:;]$", w):
            chunks.append(cur); cur = []
    if cur:
        chunks.append(cur)
    out = []
    for ci, idx in enumerate(chunks):
        end = times[chunks[ci + 1][0]] if ci + 1 < len(chunks) else start + span + 0.3
        out.append({"w": [words[i] for i in idx], "ts": [round(times[i], 3) for i in idx],
                    "a": round(times[idx[0]], 3), "b": round(end, 3)})
    return out


def _css(accent: str) -> str:
    return f"""
@font-face {{ font-family: Archivo; src: url('{(F / "ArchivoBlack-Regular.ttf").as_uri()}'); }}
@font-face {{ font-family: Noto; src: url('{(F / "NotoSansMalayalam.ttf").as_uri()}'); font-weight: 100 900; }}
@font-face {{ font-family: Inter; src: url('{(F / "Inter.ttf").as_uri()}'); font-weight: 100 900; }}
@font-face {{ font-family: Cinzel; src: url('{(F / "Cinzel.ttf").as_uri()}'); font-weight: 400 900; }}
@font-face {{ font-family: Baloo; src: url('{(F / "BalooChettan2.ttf").as_uri()}'); font-weight: 400 800; }}
.ov {{ position:absolute; inset:0; z-index:50; pointer-events:none; }}
.vig {{ position:absolute; inset:0; background:
   linear-gradient(180deg, rgba(0,0,0,.62) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 58%, rgba(0,0,0,.72) 86%, rgba(0,0,0,.85) 100%); }}
.head {{ position:absolute; top:210px; left:56px; right:56px; text-align:center; font:800 88px/1.08 Cinzel, Baloo, Noto, Archivo; color:#fff;
        text-transform:uppercase; letter-spacing:1px; text-shadow:0 6px 28px rgba(0,0,0,.7); will-change:transform,opacity; }}
.head b {{ font-weight:400; color:{accent}; }}
.claim {{ position:absolute; left:56px; right:56px; top:640px; text-align:center; font:800 92px/1.16 Baloo, Noto; color:#fff;
          text-shadow:0 6px 30px rgba(0,0,0,.9), 0 0 2px rgba(0,0,0,.9); animation:pop .35s cubic-bezier(.2,1.4,.4,1) both; }}
.claim b {{ color:{accent}; font-weight:800; }}
@keyframes pop {{ from {{ transform:scale(.6); opacity:0; }} to {{ transform:scale(1); opacity:1; }} }}
.sub {{ position:absolute; left:70px; right:70px; bottom:400px; text-align:center; font:700 56px/1.38 Noto, Inter; color:#fff;
       text-shadow:0 3px 14px rgba(0,0,0,.9); }}
.sub span {{ transition:none; }}
.kicker {{ display:block; margin-top:14px; font:800 26px Inter, Baloo, Noto; letter-spacing:{0 if config.ACCOUNT == '2' else 4}px; color:rgba(255,255,255,.75); text-transform:uppercase; text-shadow:none; }}
.sub span.on {{ color:{accent}; }}
.pill {{ position:absolute; transform:translate(-50%,-50%) scale(0); background:rgba(12,12,16,.78); border:3px solid {accent};
        color:#fff; font:800 30px Inter, Baloo, Noto; padding:10px 22px 8px; border-radius:40px; letter-spacing:1.5px; white-space:nowrap;
        box-shadow:0 0 30px {accent}55; }}
.pill i {{ display:inline-block; width:14px; height:14px; border-radius:50%; background:{accent}; margin-right:12px; vertical-align:1px; font-style:normal; }}
.disc {{ position:absolute; bottom:300px; left:60px; right:60px; text-align:center; font:700 26px/1.3 Noto, Inter; color:#ffd27a; text-shadow:0 2px 8px rgba(0,0,0,.9); }}
.src {{ position:absolute; bottom:330px; left:60px; right:60px; text-align:center; font:500 20px Inter; color:rgba(255,255,255,.42); }}
.brand {{ position:absolute; top:150px; left:64px; font:800 28px Inter, Baloo, Noto; letter-spacing:{0 if config.ACCOUNT == '2' else 3}px; color:rgba(255,255,255,.85); }}
.brand em {{ font-style:normal; color:{accent}; margin-left:14px; border:2px solid {accent}; border-radius:20px; padding:2px 14px; font-size:22px; }}
.cover {{ position:absolute; left:60px; right:60px; bottom:420px; text-align:center; }}
.cover .kick {{ font:800 112px/1.18 Baloo, Noto; color:#fff; margin-bottom:26px; text-shadow:0 6px 30px rgba(0,0,0,.85); }}
.cover .kick b {{ font-weight:800; color:{accent}; }}
.cover .big {{ font:800 44px/1.2 Cinzel, Baloo, Noto, Archivo; color:#f2ece0; text-transform:uppercase; letter-spacing:3px; text-shadow:0 4px 18px rgba(0,0,0,.8); }}
.cover .big b {{ font-weight:400; color:{accent}; }}
.bar {{ width:120px; height:10px; background:{accent}; border-radius:5px; margin:0 auto 26px; }}
"""


GLOBE = r'''
<style>.ov.onglobe .claim, .ov.onglobe .head, .ov.onglobe .cover .kick, .ov.onglobe .brand {color:#fff !important; text-shadow:0 4px 26px rgba(0,0,0,.85), 0 0 3px rgba(0,0,0,.7) !important;}
.ov.onglobe .claim .eng, .ov.onglobe .kicker {text-shadow:0 2px 14px rgba(0,0,0,.9) !important;}</style>
<canvas id="globe" width="1080" height="1920" style="position:absolute;inset:0;width:100%;height:100%"></canvas>
<script>
(function(){
  /* 3D opening (three.js, G3 kit in pipeline/lib/globe3d.js): whole Earth -> dive to the place -> pin + label */
  const O = %(OPEN)s, D = %(D)s, GD = Math.min(D * 0.62, 2.8), c = document.getElementById('globe'), g = c.getContext('2d');
  const prev = window.overlayFrame;
  window.overlayFrame = function (t) {
    const fade = 1 - Math.min(1, Math.max(0, (t - GD) / 0.55));
    c.style.opacity = fade;
    c.parentNode.classList.toggle('onglobe', fade > 0.45);      /* light-paper designs: white text while the globe shows */
    if (fade > 0) G3.opening(g, t, GD * 1.05, O);
    if (prev) prev(t);
  };
})();
</script>'''


JS = """
<script>
(function(){
  const S = %(STATE)s;
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const back = x => { x = Math.min(1, Math.max(0, x)); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  window.overlayFrame = function (t) {
    const head = document.getElementById('head');
    if (head) { const k = ease(t / 0.45); head.style.opacity = k; head.style.transform = `translateY(${(1 - k) * 40}px) scale(${0.86 + 0.14 * back(t / 0.5)})`; }
    const cov = document.getElementById('cov');
    if (cov) { const k = ease(t / 0.5); cov.style.opacity = k; cov.style.transform = `translateY(${(1 - k) * 60}px)`; }
    const sub = document.getElementById('sub');
    if (sub) {
      const c = S.chunks.find(c => t >= c.a && t < c.b) || null;
      if (!c) { sub.innerHTML = ''; }
      else {
        let h = '';
        c.w.forEach((w, i) => { const on = t >= c.ts[i] && (i + 1 >= c.ts.length || t < c.ts[i + 1]); h += `<span class="${on ? 'on' : ''}">${w}</span> `; });
        sub.innerHTML = h;
        const k = ease((t - c.a) / 0.18); sub.style.opacity = k; sub.style.transform = `translateY(${(1 - k) * 16}px)`;
      }
    }
    if (S.beat) {            // punch-in at the midpoint: a new frame without a cut
      const D = S.beat, h = t - D * 0.5, k = h > 0 ? ease(h / 0.35) : 0;
      const sc = 1 + 0.025 * (t / D) + 0.09 * k, dy = -24 * k;
      document.querySelectorAll('body > canvas').forEach(cv => { cv.style.transformOrigin = '50% 42%'; cv.style.transform = `translateY(${dy}px) scale(${sc})`; });
    }
    S.pills.forEach((p, i) => { const el = document.getElementById('pill' + i); if (!el) return;
      const k = back((t - p.at) / 0.35); el.style.transform = `translate(-50%,-50%) scale(${t < p.at || t > p.until ? 0 : k})`; });
  };
})();
</script>"""


NB_INK, NB_RED = "#2b2420", "#c2412d"
# genre themes: (ink, accent). Light papers get dark text; retro puts text on cream paper labels; manim keeps the dark overlay.
THEMES = {"notebook": ("#2b2420", "#c2412d"), "inkwash": ("#1b1b1b", "#b5281f"), "whiteboard": ("#1f2a44", "#2a6fdb"),
          "retro": ("#141414", "#8f1d12"), "manim": ("#ececec", "#58c4dd"), "studio": ("#ffffff", "#ffd23f")}
LIGHT = {"notebook", "inkwash", "whiteboard", "retro"}


def _theme(script: dict):
    t = script.get("theme") or ("inkwash" if not script.get("design") else None)   # owner's rule 16 Dec 2026: ink notebook by default
    return t if t in THEMES else None


def _nb_css(theme: str = "notebook") -> str:
    """Text overlay for the genre themes (the animation draws the paper)."""
    ink, acc = THEMES[theme]
    if theme == "studio":
        return ""                              # full-colour scenes: see _design_css
    if theme == "manim":
        return f"""
.head {{ font:800 76px/1.12 Baloo, Noto, Inter; text-transform:none; letter-spacing:0; text-shadow:0 0 24px {acc}66; }}
.head b, .claim b, .sub span.on {{ color:{acc}; }}
.kicker {{ color:rgba(236,236,236,.6); }}
.vig {{ background:linear-gradient(180deg, rgba(0,0,0,.4) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 70%, rgba(0,0,0,.6) 100%); }}
"""
    css = f"""
@font-face {{ font-family: Chilanka; src: url('{(F / "Chilanka-Regular.ttf").as_uri()}'); }}
.vig {{ display:none; }}
.head {{ top:190px; color:{ink}; text-shadow:none; font:800 74px/1.14 Baloo, Noto, Inter; text-transform:none; letter-spacing:0; }}
.head b {{ font-weight:800; color:{acc}; }}
.claim {{ top:190px; color:{ink}; text-shadow:none; font:800 96px/1.16 Baloo, Noto; }}
.claim b {{ color:{acc}; }}
.kcover .head {{ display:none; }}
.sub {{ bottom:330px; color:{ink}; text-shadow:none; font:700 54px/1.36 Baloo, Noto, Inter; }}
.sub span.on {{ color:{acc}; }}
.kicker {{ color:{ink}a0; letter-spacing:1px; font:400 34px Chilanka, Inter; text-transform:none; }}
.pill {{ background:#f3ead6; color:{ink}; border:3px solid {ink}; box-shadow:none; font:400 38px Chilanka, Inter; }}
.pill i {{ background:{acc}; }}
.disc {{ color:{acc}; text-shadow:none; }}
.src {{ color:{ink}73; bottom:250px; }}
.brand {{ color:{ink}b8; letter-spacing:1px; }}
.brand em {{ color:{acc}; border-color:{acc}; }}
.shade {{ display:none; }}
.cover {{ top:180px; bottom:auto; }}
.cover .kick {{ color:{ink}; text-shadow:none; }}
.cover .kick b {{ color:{acc}; }}
.cover .big {{ color:{ink}b0; text-shadow:none; font:400 46px Chilanka, Inter; text-transform:none; letter-spacing:0; }}
.cover .big b {{ color:{acc}; }}
.bar {{ background:{acc}; }}
"""
    if theme == "retro":                       # text sits on torn cream paper strips over red paper
        css += f"""
.head, .claim, .sub {{ left:90px; right:90px; background:#f2e6c9; padding:14px 26px 10px; transform:rotate(-1.2deg); box-shadow:0 10px 24px rgba(0,0,0,.35); }}
.sub {{ transform:rotate(.8deg); }}
.kicker {{ color:#141414b0; }}
.brand {{ color:#f2e6c9; }} .brand em {{ color:#f2e6c9; border-color:#f2e6c9; }}
.src {{ color:#f2e6c9a0; }}
.cover .kick {{ background:#f2e6c9; padding:12px 24px; transform:rotate(-1.5deg); box-shadow:0 10px 24px rgba(0,0,0,.35); }}
.cover .big {{ color:#f2e6c9; }}
"""
    return css



KERALA_BOX = (8.0, 12.9, 74.7, 77.6)


def globe_opening(script: dict) -> dict | None:
    """Every reel opens on the three.js globe (owner's rule, 28 Nov 2026): whole Earth, a dive to the story's place,
    a pin with its name. The place comes from opening lat/lon, else the relief map's place, else Kerala.
    "opening": {"type": "none"} turns it off for one reel."""
    o = script.get("opening") or {}
    if o.get("type") != "globe" or script.get("design") == "planet":   # owner's rule 16 Dec 2026: no maps unless a reel asks for one
        return None
    r = script.get("relief") or {}
    lat, lon = o.get("lat", r.get("lat")), o.get("lon", r.get("lon"))
    if lat is None or lon is None:
        lat, lon = 10.35, 76.3
    label = o.get("label") or r.get("district") or "KERALA"
    in_kerala = KERALA_BOX[0] <= lat <= KERALA_BOX[1] and KERALA_BOX[2] <= lon <= KERALA_BOX[3]
    reg = (r.get("region") or {}).get("en")
    sub = o.get("sub") or (reg if reg else ("KERALA · INDIA" if in_kerala and label != "KERALA" else "INDIA" if label == "KERALA" else None))
    out = {"lat": lat, "lon": lon, "label": label.split(" · ")[0].upper(), "sub": sub, "kerala": in_kerala}
    if o.get("arcs"):
        out["arcs"] = o["arcs"]
    return out


def page(kind: str, script: dict, scene: dict, duration: float, speech: float) -> str:
    th = _theme(script)
    accent = THEMES[th][1] if th else config.BRAND["categories"].get(script.get("category", ""), "#FACC15")
    pills = []
    opening = script.get("opening") or {}
    gopen = globe_opening(script) if kind == "cover" else None
    globe_on = gopen is not None
    for p in (script.get("cover_labels", []) if kind == "cover" else scene.get("labels", [])):
        at = p.get("at", 0.6)
        until = p.get("until", 99)
        pills.append({"text": p["text"], "x": p.get("x", 0.5), "y": p.get("y", 0.45), "at": at if at > 1 else at * duration,
                      "until": until if until > 1 else until * duration})
    if kind == "cover":
        # story-style opening: the English title at the top, the hook spoken as short Malayalam beats
        title = " ".join(script.get("headline", []))
        body = (f'<div class="brand">{html.escape(config.BRAND["name"])}<em>{html.escape(config.BRAND.get('category_labels', {}).get(script.get('category', ''), script.get('category', '')))}</em></div>'
                + (f'<div class="head" id="head">{_accent_html(title, script.get("accent_words", []))}</div>' if script.get("english_title") else '') + '<div class="sub" id="sub"></div>')
        if script.get("claim_first", True) and script.get("thumbnail_ml"):     # the surprise, big, from frame 1
            claim = html.escape(script["thumbnail_ml"].split(" · ")[0])
            for a in script.get("thumbnail_accent", []):
                claim = claim.replace(html.escape(a), f"<b>{html.escape(a)}</b>")
            if script.get("style") == "naadu":
                eng = html.escape(script.get("english_sub") or " ".join(script.get("headline", [])))
                claim += f'<span class="eng">{eng}</span>'
            body += f'<div class="claim">{claim}</div>'
        chunks = _chunks(scene.get("voiceover", ""), speech)
    else:
        head = scene.get("caption", "")
        kick = f'<span class="kicker">{html.escape(scene["kicker"])}</span>' if scene.get("kicker") else ""
        body = f'<div class="head" id="head">{_accent_html(head, [scene.get("highlight", "")])}{kick}</div><div class="sub" id="sub"></div>'
        chunks = _chunks(scene.get("voiceover", ""), speech)
    src = " · ".join((script.get("topic", {}).get("sources") or script.get("sources") or [])[:2])
    if script.get("disclaimer"):
        body += f'<div class="disc">{html.escape(script["disclaimer"])}</div>'
    body += "".join(f'<div class="pill" id="pill{i}" style="left:{p["x"] * 100}%;top:{p["y"] * 100}%"><i></i>{html.escape(p["text"])}</div>'
                    for i, p in enumerate(pills))
    state = json.dumps({"chunks": chunks, "pills": pills, "beat": round(duration, 3) if kind != "cover" and duration > 4.5 and th != "studio" else 0},
                       ensure_ascii=False)
    globe_html = (GLOBE.replace("%(OPEN)s", json.dumps(dict(gopen, accent=accent), ensure_ascii=False))
                  .replace("%(D)s", f"{duration:.3f}")) if globe_on else ""
    globe_mark, globe_js = (globe_html.split("<script>", 1)[0], "<script>" + globe_html.split("<script>", 1)[1]) if globe_on else ("", "")
    return (f'<style>{_css(accent)}{_nb_css(th) if th else ""}{_naadu_css() if script.get("style") == "naadu" else ""}{_design_css(script)}</style><div class="ov{' kcover' if kind == 'cover' else ''}">{globe_mark}<div class="vig"></div>{body}'
            f'<div class="src">{("Sources: " + html.escape(src) + " · ") if src else ""}Animated illustration</div></div>' + JS.replace("%(STATE)s", state) + globe_js)


def clean_frame(code: str, accent: str, duration: float, out: Path, at: float = 0.8) -> Path:
    """The cover animation alone (no text), for building the thumbnail."""
    from pipeline import animate
    from playwright.sync_api import sync_playwright
    doc = (animate.TEMPLATE % {"W": 1080, "H": 1920, "THREE": animate.THREE_JS, "EARTH": animate.EARTH_TEX, "SCENES": animate.SCENES_JS,
                                "ACCENT": accent, "DURATION": duration, "SEED": 1000}).replace("/*CODE*/", code)
    hp = out.with_suffix(".html"); hp.write_text(doc, encoding="utf-8")
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--enable-unsafe-swiftshader"]); pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto(hp.resolve().as_uri()); pg.wait_for_timeout(300); pg.evaluate("t => window.renderFrame(t)", duration * at)
        pg.screenshot(path=str(out), type="jpeg", quality=92); b.close()
    return out


NAADU_GOLD = "#F5C542"


def _naadu_css() -> str:
    """Naadu-style layout (docs/design-refs/06-naadu-methodology.md): white Malayalam headline top-centre,
    small gold English ALL-CAPS line under it, subtitles mid-lower on a soft dark backing, top third clear."""
    g = NAADU_GOLD
    return f"""
.claim {{ top:300px; font:800 96px/1.14 Baloo, Noto; color:#fff; text-shadow:0 4px 26px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.6); }}
.claim b {{ color:{g}; }}
.claim .eng {{ display:block; margin-top:22px; font:800 30px Inter; letter-spacing:6px; color:{g}; text-transform:uppercase; text-shadow:0 2px 12px rgba(0,0,0,.8); }}
.head {{ top:300px; font:800 76px/1.12 Baloo, Noto; color:#fff; text-shadow:0 4px 22px rgba(0,0,0,.6); }}
.head b {{ font-weight:800; color:{g}; }}
.kicker {{ color:{g} !important; letter-spacing:6px !important; font:800 26px Inter !important; text-transform:uppercase !important; }}
.sub {{ bottom:430px; left:110px; right:110px; font:700 52px/1.34 Baloo, Noto; background:rgba(0,0,0,.42); border-radius:24px; padding:14px 26px; }}
.sub:empty {{ display:none; }}
.sub span.on {{ color:{g}; }}
.cover {{ top:310px; bottom:auto; }}
.brand {{ top:250px; }}
.cover .kick {{ font-size:104px; }}
.cover .kick b {{ color:{g}; }}
.cover .big {{ font:800 32px/1.3 Inter; letter-spacing:7px; color:{g}; }}
.cover .big b {{ font-weight:800; color:{g}; }}
.bar {{ display:none; }}
"""


def thumbnail(script: dict, bg: Path, out: Path) -> Path:
    """Grid cover: big Malayalam headline (the hero), small English line under it."""
    from playwright.sync_api import sync_playwright
    th = _theme(script)
    accent = THEMES[th][1] if th else config.BRAND["categories"].get(script.get("category", ""), "#FACC15")
    kick = html.escape(script.get("thumbnail_ml", ""))
    for a in script.get("thumbnail_accent", []):
        kick = kick.replace(html.escape(a), f"<b>{html.escape(a)}</b>")
    eng = (script.get("english_sub") if script.get("style") == "naadu" else None) or " ".join(script.get("headline", []))
    naadu = script.get("style") == "naadu"
    doc = f"""<!doctype html><meta charset=utf-8><style>{_css(accent)}
body {{ margin:0; width:1080px; height:1920px; background:#000 url('{bg.resolve().as_uri()}') center/cover; }}
.shade {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 48%, rgba(0,0,0,.88) 78%, #000 100%); }}
.cover {{ bottom:300px; }}
{_nb_css(th) if th else ""}{_naadu_css() + '.shade { background:linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 30%, rgba(0,0,0,0) 45%, rgba(0,0,0,0) 80%, rgba(0,0,0,.35) 100%); }' if naadu else ""}{_design_css(script)}</style><div class="shade"></div><div class="brand">{html.escape(config.BRAND["name"])}<em>{html.escape(config.BRAND.get('category_labels', {}).get(script.get('category', ''), script.get('category', '')))}</em></div>
<div class="cover"><div class="bar"></div><div class="kick" id="kick">{kick}</div><div class="big">{_accent_html(eng, script.get('accent_words', []))}</div></div>
<script>/* fitKick: shrink the headline until its longest word fits the width */
document.fonts.ready.then(function fitKick() {{ const k = document.getElementById('kick'); const cs = getComputedStyle(k), cv = document.createElement('canvas').getContext('2d');
  const words = k.textContent.split(/\\s+/).filter(Boolean); let fs = 112;
  const widest = f => {{ cv.font = `800 ${{f}}px ${{cs.fontFamily}}`; return Math.max(...words.map(w => cv.measureText(w).width)); }};
  while (fs > 56 && widest(fs) > k.clientWidth - 8) fs -= 4; k.style.fontSize = fs + 'px'; }});</script>"""
    hp = out.with_suffix(".html"); hp.write_text(doc, encoding="utf-8")
    with sync_playwright() as pw:
        b = pw.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto(hp.resolve().as_uri()); pg.wait_for_timeout(500); pg.screenshot(path=str(out), type="jpeg", quality=92); b.close()
    return out


def _design_css(script: dict) -> str:
    """Per-reel design template overrides (see pipeline/lib/designs.js and docs/design-methods.md)."""
    if _theme(script) == "studio":           # white text with a thick dark outline: readable on any colour
        o = "#2a1838"
        edge = ", ".join(f"{x}px {y}px 0 {o}" for x, y in [(5,0),(-5,0),(0,5),(0,-5),(4,4),(-4,4),(4,-4),(-4,-4)])
        return f"""
.vig, .shade {{ display:none !important; }}
.claim, .head, .cover .kick {{ color:#fff !important; text-shadow:{edge}, 0 10px 22px rgba(30,10,45,.45) !important; font-family:Baloo, Noto !important; text-transform:none; letter-spacing:0; }}
.claim, .head {{ top:290px !important; }}
.claim {{ font-size:{78 if len(script.get('thumbnail_ml') or '') > 36 else 94}px !important; line-height:1.12 !important; }}
.claim b, .head b, .cover .kick b {{ color:#ffd23f !important; font-weight:800 !important; }}
.claim .eng, .kicker, .cover .big, .cover .big b {{ color:#fff !important; font:800 28px Inter !important; letter-spacing:5px !important; text-transform:uppercase; text-shadow:0 0 6px {o}, 0 0 6px {o}, 0 2px 10px {o} !important; }}
.brand {{ top:232px !important; left:0 !important; right:0; text-align:center; color:#fff !important; text-shadow:0 0 8px {o}, 0 2px 8px {o}; }} .brand em {{ color:{o} !important; background:#ffd23f; border-color:#ffd23f !important; text-shadow:none; }}
.sub {{ left:50% !important; right:auto !important; bottom:420px !important; margin-left:-440px; width:880px; box-sizing:border-box; background:none !important; color:#fff !important; font:800 58px/1.3 Baloo, Noto !important; padding:0 !important; text-shadow:{edge}, 0 6px 16px rgba(30,10,45,.55) !important; }}
.sub span.on {{ color:#ffd23f !important; }}
.src {{ white-space:nowrap; overflow:hidden; text-overflow:ellipsis; left:150px !important; right:150px !important; color:rgba(255,255,255,.72) !important; text-shadow:0 0 5px {o}, 0 1px 4px {o}; bottom:350px !important; }}
"""
    d = script.get("design")
    C = {
        "newsprint": ("#1b1a17", "#C8302B", "none", "#F4EEDD", "#1b1a17", "border-left:12px solid #C8302B; border-radius:0; box-shadow:0 8px 22px rgba(60,40,10,.35);", "Baloo", "rgba(236,228,207,.0)"),
        "casefile":  ("#ffffff", "#E0483E", "0 4px 22px rgba(0,0,0,.7)", "#F2EBDD", "#2a2622", "border-radius:2px; transform:rotate(-1deg); box-shadow:0 10px 24px rgba(0,0,0,.5);", "Baloo", None),
        "album":     ("#EFE6D2", "#D9A35B", "0 3px 18px rgba(0,0,0,.8)", "rgba(10,8,7,.62)", "#EFE6D2", "border-radius:6px;", "Chilanka", None),
        "vhs":       ("#8CFF9E", "#ffffff", "0 0 18px rgba(140,255,158,.55)", "rgba(0,0,0,.72)", "#8CFF9E", "border:2px solid #8CFF9E; border-radius:0;", "Baloo", None),
        "forensic":  ("#ffffff", "#35E0FF", "0 0 20px rgba(53,224,255,.35)", "rgba(7,18,28,.86)", "#ffffff", "border-left:8px solid #35E0FF; border-radius:4px;", "Baloo", None),
        "mural":     ("#140d08", "#B8341F", "none", "#F1DFB8", "#140d08", "border:4px solid #140d08; border-radius:0;", "Baloo", "rgba(0,0,0,0)"),
        "shadow":    ("#FFF1C9", "#FFB347", "0 4px 20px rgba(40,10,0,.85)", "rgba(26,10,4,.72)", "#FFE7B0", "border-radius:40px;", "Baloo", None),
        "blueprint": ("#E8F1FF", "#FFD24A", "0 2px 12px rgba(0,20,60,.6)", "rgba(10,40,85,.88)", "#E8F1FF", "border:2px solid #E8F1FF; border-radius:0;", "Baloo", None),
        "chalk":     ("#F3F1E7", "#FFE27A", "0 2px 10px rgba(0,0,0,.4)", "rgba(20,40,28,.85)", "#F3F1E7", "border:3px dashed rgba(243,241,231,.6); border-radius:10px;", "Chilanka", None),
        "woodcut":   ("#15110d", "#B7281D", "none", "#15110d", "#EFE5CF", "border-radius:0;", "Baloo", "rgba(0,0,0,0)"),
        "route":     ("#ffffff", "#7FC1FF", "0 4px 20px rgba(0,0,0,.75)", "rgba(10,20,30,.72)", "#ffffff", "border-radius:28px;", "Baloo", None),
        "mind":      ("#F4F7FF", "#FFB23E", "0 4px 24px rgba(3,6,16,.8)", "rgba(7,12,30,.90)", "#F4F7FF", "border-radius:18px; border:2px solid rgba(46,123,255,.55);", "Baloo", None),
        "planet":    ("#ffffff", "#FF8A2A", "0 4px 26px rgba(0,0,0,.75)", "rgba(0,0,0,0)", "#ffffff", "padding:0 !important; box-shadow:none !important; text-shadow:0 3px 14px rgba(0,0,0,.95), 0 0 2px rgba(0,0,0,.9) !important; font-weight:800 !important;", "Baloo", None),
        "palmleaf":  ("#F6E2B8", "#E0A84F", "0 3px 16px rgba(0,0,0,.8)", "rgba(217,183,124,.95)", "#2a1a0e", "border-radius:40px; border:3px solid #8a5a2b;", "Chilanka", None),
    }.get(d)
    if not C:
        return ""
    ink, acc, shadow, subbg, subink, subx, font, shade = C
    SUBHI = {"palmleaf": "#8f1d12", "mind": "#7FB2FF", "planet": "#FFC93C"}          # highlight word inside the subtitle box (the leaf-coloured box hides the gold accent)
    css = f"""
.claim, .head, .cover .kick {{ color:{ink} !important; text-shadow:{shadow} !important; font-family:{font}, Baloo, Noto !important; }}
.claim b, .head b, .cover .kick b {{ color:{acc} !important; }}
.claim .eng, .cover .big, .cover .big b, .kicker {{ color:{acc} !important; text-shadow:{shadow} !important; }}
.sub {{ background:{subbg} !important; color:{subink} !important; font-family:{font}, Baloo, Noto !important; text-shadow:none !important; {subx} }}
.sub span.on {{ color:{SUBHI.get(d, acc)} !important; }}
"""
    if shade is not None:
        css += f".shade {{ background:{shade} !important; }}\n"
    if d == "planet":          # explain.the.planet: titles live inside the scene; overlay keeps only the subtitle + hook
        css += ".ov:not(.kcover) .head {{ display:none !important; }} .claim {{ text-transform:uppercase; letter-spacing:0 !important; }}\n".replace("{{", "{").replace("}}", "}")
    return css
