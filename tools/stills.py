"""True-to-render stills: scene + title/subtitle overlay at real scene lengths.
  python3 tools/stills.py jobs/<slug> out.jpg [scene,scene] [f,f,f]      (f = fraction of the scene, default .04,.35,.65,.95)"""
import sys, os, json, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]; sys.path.insert(0, str(ROOT)); os.chdir(ROOT)
job, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
script = json.loads((job / "script.json").read_text())
os.environ.setdefault("IG_ACCOUNT", "2" if job.name.startswith("k2-") else "1")
import config
from pipeline import animate, cine, explainer
from playwright.sync_api import sync_playwright
from PIL import Image
scenes = [dict(voiceover=script["hook_voiceover"], cover=True)] + script["scenes"]
ru = script.get("reuse_audio"); fr = (ru["starts"] + [ru["endcard"]]) if ru else [i * 210 for i in range(len(scenes) + 1)]
pick = [int(x) for x in sys.argv[3].split(",")] if len(sys.argv) > 3 and sys.argv[3] else range(len(scenes))
fs = [float(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 else [.04, .35, .65, .95]
script["category"] = script["category"].upper(); tiles = []; tmp = Path(tempfile.mkdtemp())
with sync_playwright() as p:
    b = p.chromium.launch(args=["--enable-unsafe-swiftshader"])
    for i in pick:
        D = (fr[i + 1] - fr[i]) / 30; code = cine.wrap((job / f"anim_{i}.js").read_text(), script, i, fr[i] / 30, len(scenes))
        doc = animate.TEMPLATE % {"W": 1080, "H": 1920, "THREE": "", "EARTH": "", "SCENES": animate.SCENES_JS, "ACCENT": "#ffd23f", "DURATION": D, "SEED": 1}
        doc = doc.replace("<body>", "<body>" + explainer.page("cover" if i == 0 else "scene", script, scenes[i], D, D - config.SCENE_PADDING), 1).replace("/*CODE*/", code)
        hp = tmp / f"s{i}.html"; hp.write_text(doc, encoding="utf-8"); pg = b.new_page(viewport={"width": 1080, "height": 1920}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(hp.as_uri()); pg.wait_for_timeout(400)
        ms = 0
        for f in fs:
            ms = pg.evaluate("async t => { const a = performance.now(); for (let k = 0; k < 4; k++) await window.renderFrame(t + k / 30); await window.renderFrame(t); if (window.overlayFrame) window.overlayFrame(t); return (performance.now() - a) / 5; }", f * D)
            fn = tmp / f"{i}_{f}.png"; pg.screenshot(path=str(fn)); tiles.append(fn)
        print(f"scene {i} D={D:.2f}s {ms:.0f} ms/frame errors: {errs[:2]}"); pg.close()
    b.close()
n = len(fs); w, h = (360, 640); S = Image.new("RGB", (n * (w + 6), (len(tiles) // n) * (h + 6)), "white")
for k, f in enumerate(tiles): S.paste(Image.open(f).convert("RGB").resize((w, h), Image.LANCZOS), ((k % n) * (w + 6), (k // n) * (h + 6)))
S.save(out, quality=90); print("saved", out)
