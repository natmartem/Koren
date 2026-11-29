# Koren · English translation audio for Listen mode ("Easy, with English").
# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Makes one mp3 per English meaning in course.js (words, phrases, reading lines, principle examples) in audio/en/,
# named by the same hash the app uses (enHash in index.html), plus audio/en/index.json listing them.
# Only new texts are made, so rerun it after adding lessons. Song translations are not made: lyrics stay private.
#
# Voice: Kokoro-82M (Apache-2.0, https://github.com/hexgrad/kokoro), voice af_heart, via kokoro-onnx (MIT).
# Setup, once:
#   pip install kokoro-onnx soundfile
#   curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx
#   curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
# Run from the repo root:  python3 tools/make-en-audio.py /path/to/kokoro-v1.0.int8.onnx /path/to/voices-v1.0.bin
# Needs node (to read course.js) and ffmpeg (to make the mp3s).
import json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "audio", "en")
VOICE = "af_heart"

DUMP = r"""
const vm=require("vm"),fs=require("fs");const c={window:{}};vm.runInNewContext(fs.readFileSync(process.argv[1],"utf8"),c);const C=c.window.COURSE;
const GM=/⟦([^|⟧]*)\|([^⟧]*)⟧/g,both=t=>typeof t!=="string"?[]:t.includes("⟦")?[t.replace(GM,"$1"),t.replace(GM,"$2")]:[t];
const out=[];
C.words.forEach(w=>out.push(...both(w[1])));C.phrases.forEach(p=>out.push(...both(p[1])));
(C.readings||[]).forEach(r=>r.lines.forEach(l=>out.push(...both(l[1]))));
C.principles.forEach(p=>(p.ex||[]).forEach(x=>out.push(...both(x[1]))));
console.log(JSON.stringify(out.filter(Boolean)));
"""

def norm(t):
    return re.sub(r"\s+", " ", t).strip()

def en_hash(t):
    # FNV-1a over UTF-16 code units, exactly like enHash() in index.html
    h = 0x811C9DC5
    b = norm(t).encode("utf-16-le")
    for i in range(0, len(b), 2):
        h ^= b[i] | (b[i + 1] << 8)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"

def speakable(t):
    t = norm(t)
    t = re.sub(r"\s*\(([^)]*)\)", r", \1,", t)          # hello (polite) → hello, polite,
    t = t.replace(" / ", " or ").replace("/", " or ")
    t = re.sub(r",(\s*,)+", ",", t)
    t = re.sub(r",\s*([.?!;:]|$)", r"\1", t).strip(" ,")
    return t

def main():
    model, voices = sys.argv[1], sys.argv[2]
    texts = json.loads(subprocess.check_output(["node", "-e", DUMP, os.path.join(ROOT, "course.js")]))
    want = {}
    for t in texts:
        if norm(t):
            want.setdefault(en_hash(t), t)
    os.makedirs(OUT, exist_ok=True)
    todo = [(h, t) for h, t in want.items() if not os.path.exists(os.path.join(OUT, h + ".mp3"))]
    print(f"{len(want)} texts, {len(todo)} new")
    if todo:
        import soundfile as sf
        from kokoro_onnx import Kokoro
        k = Kokoro(model, voices)
        with tempfile.TemporaryDirectory() as tmp:
            for n, (h, t) in enumerate(todo, 1):
                audio, sr = k.create(speakable(t), voice=VOICE, speed=1.0, lang="en-us")
                wav = os.path.join(tmp, "x.wav")
                sf.write(wav, audio, sr)
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-ar", "24000", "-b:a", "40k",
                                os.path.join(OUT, h + ".mp3")], check=True)
                if n % 50 == 0:
                    print(n, "done")
    have = sorted(f[:-4] for f in os.listdir(OUT) if f.endswith(".mp3"))
    with open(os.path.join(OUT, "index.json"), "w") as f:
        json.dump(have, f, separators=(",", ":"))
    unused = set(have) - set(want)
    if unused:
        print(f"{len(unused)} clips no longer in the course (kept; delete them if you like):", " ".join(sorted(unused)))

if __name__ == "__main__":
    main()
