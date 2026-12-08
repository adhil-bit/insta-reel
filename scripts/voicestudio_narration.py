"""Voice a job's narration on your own computer with VoiceStudio, e.g. when the Gemini voice limit is out.

  python3 scripts/voicestudio_narration.py jobs/<slug>                                   # OmniVoice, default voice
  python3 scripts/voicestudio_narration.py jobs/<slug> --ref-audio me.wav --ref-text "the clip's exact words"
  python3 scripts/voicestudio_narration.py jobs/<slug> --engine indic-parler-tts --voice anjali --style excited

Needs VoiceStudio running (the desktop app, or `python backend/main.py` in VoiceStudio-malayalam) at
http://127.0.0.1:3900 unless VOICESTUDIO_URL is set (OMNIVOICE_API_KEY if it has a key), and ffmpeg.
Writes jobs/<slug>/narration.mp3 (one line per hook/scene, joined with a short pause) and "narration_cuts"
in script.json, the same as a recorded narration (scripts/narration_cuts.py). Then render the job as usual.
Licences: OmniVoice and MMS-TTS weights are CC-BY-NC (non-commercial); Indic Parler-TTS is Apache-2.0.
"""
import argparse, json, os, subprocess, tempfile, urllib.error, urllib.request, uuid
from pathlib import Path

SERVER = os.environ.get("VOICESTUDIO_URL", "http://127.0.0.1:3900").rstrip("/")
STYLES = {"clear": "a clear, natural and friendly tone at a moderate pace",
          "excited": "an excited, energetic and expressive tone at a moderately fast pace",
          "calm": "a calm, soft and warm tone at a slow pace",
          "news": "a confident, serious newsreader tone at a steady pace"}


def multipart(fields: dict, files: dict) -> tuple[bytes, str]:
    b = uuid.uuid4().hex; out = []
    for k, v in fields.items():
        out.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    for k, (name, data) in files.items():
        out.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{name}"\r\n'
                   f'Content-Type: application/octet-stream\r\n\r\n'.encode() + data + b"\r\n")
    out.append(f"--{b}--\r\n".encode())
    return b"".join(out), f"multipart/form-data; boundary={b}"


def speak(text: str, a) -> bytes:
    fields = {"text": text, "language": "ml", "engine": a.engine, "speed": a.speed, "effect_preset": "broadcast"}
    files = {}
    if a.ref_audio:
        files["ref_audio"] = (Path(a.ref_audio).name, Path(a.ref_audio).read_bytes()); fields["ref_text"] = a.ref_text or ""
    elif a.engine == "indic-parler-tts":
        fields["instruct"] = (f"{a.voice.capitalize()} speaks Malayalam with {STYLES[a.style]}, with clear pronunciation. "
                              "The recording is very clear, close to the microphone, with no background noise.")
    body, ctype = multipart(fields, files)
    req = urllib.request.Request(SERVER + "/generate", data=body, headers={"Content-Type": ctype}, method="POST")
    if os.environ.get("OMNIVOICE_API_KEY"):
        req.add_header("Authorization", f"Bearer {os.environ['OMNIVOICE_API_KEY']}")
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            return r.read()
    except urllib.error.URLError as e:
        raise SystemExit(f"VoiceStudio did not answer at {SERVER} ({e}). Start it first, or set VOICESTUDIO_URL.")


def seconds(f: Path) -> float:
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                                capture_output=True, text=True, check=True).stdout.strip())


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("job"); p.add_argument("--engine", default="omnivoice")
    p.add_argument("--ref-audio"); p.add_argument("--ref-text", default="")
    p.add_argument("--voice", default="anjali", choices=["anjali", "anju", "harish"]); p.add_argument("--style", default="excited", choices=list(STYLES))
    p.add_argument("--speed", type=float, default=1.0); p.add_argument("--gap", type=float, default=0.45, help="pause between lines (s)")
    a = p.parse_args()
    job = Path(a.job); sp = job / "script.json"; script = json.loads(sp.read_text(encoding="utf-8"))
    lines = [script["hook_voiceover"]] + [s["voiceover"] for s in script["scenes"]]
    with tempfile.TemporaryDirectory() as tmp:
        wavs = []
        for i, line in enumerate(lines):
            print(f"[{i + 1}/{len(lines)}] {line[:60]}…", flush=True)
            f = Path(tmp) / f"line_{i}.wav"; f.write_bytes(speak(line, a)); wavs.append(f)
        durs = [seconds(f) for f in wavs]
        chains = "".join(f"[{i}:a]aresample=44100,aformat=channel_layouts=mono{',apad=pad_dur=' + str(a.gap) if i < len(wavs) - 1 else ''}[a{i}];" for i in range(len(wavs)))
        graph = chains + "".join(f"[a{i}]" for i in range(len(wavs))) + f"concat=n={len(wavs)}:v=0:a=1[out]"
        cmd = ["ffmpeg", "-y", "-loglevel", "error"] + sum((["-i", str(f)] for f in wavs), []) + ["-filter_complex", graph, "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", str(job / "narration.mp3")]
        subprocess.run(cmd, check=True)
    cuts, t = [], 0.0
    for d in durs[:-1]:
        t += d + a.gap; cuts.append(round(t - a.gap / 2, 2))   # each cut sits in the middle of the pause after a line
    script["narration_cuts"] = cuts; script.pop("voice_status", None)
    sp.write_text(json.dumps(script, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {job / 'narration.mp3'} ({sum(durs) + a.gap * (len(durs) - 1):.1f}s), cuts {cuts}")


if __name__ == "__main__":
    main()
