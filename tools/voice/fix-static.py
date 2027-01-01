"""Cut the burst of static off voice clips made before make-voice.mjs read Gemini's WAV answers properly.
Usage: python3 tools/voice/fix-static.py app/audio/ja.json    (needs numpy and ffmpeg; safe to run again)"""
import base64, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np

RATE, WIN = 24000, 240  # 10 ms windows
HEADER_END = 1136  # 1105 samples of MP3 encoder delay, then the 22 samples the header made
TRIM = "silenceremove=start_periods=1:start_threshold=-50dB"

def ff(args, data):
    return subprocess.run(["ffmpeg", "-v", "error", *args], input=data, capture_output=True, check=True).stdout

def decode(uri):
    raw = ff(["-i", "pipe:0", "-f", "s16le", "-ac", "1", "-ar", str(RATE), "pipe:1"], base64.b64decode(uri.split(",")[1]))
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def rms(w):
    return 20 * np.log10(np.sqrt((w ** 2).mean()) + 1e-6)

def static_start(x):
    """Sample where the static starts, or None. Static is loud and has a flat spectrum; speech never has both."""
    hits = []
    for e in range(len(x), max(WIN, len(x) - 4800), -120):
        w = x[e - WIN:e]
        s = (np.abs(np.fft.rfft(w * np.hanning(WIN))) ** 2 + 1e-12)[5:80]
        if rms(w) > -12 and np.exp(np.log(s).mean()) / s.mean() > 0.3:
            hits.append(e - WIN)
    if len(hits) < 6:
        return None
    # the first window may begin just before the burst: step to where the level jumps (1 ms steps)
    at = max(0, min(hits) - 240)
    while at < min(hits) + 240 and rms(x[at:at + 24]) < -14:
        at += 24
    return max(0, at - 72)  # 3 ms early: MP3 smears the burst a little

def fix(uri):
    x = decode(uri)
    cut = static_start(x)
    if cut is None:
        return uri
    x = x[HEADER_END:cut].copy()  # the WAV header was played too, as a tick at the very start
    n = min(480, len(x))
    x[-n:] *= np.linspace(1, 0, n)
    pcm = (x * 32767).astype("<i2").tobytes()
    mp3 = ff(["-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0", "-af", f"{TRIM},areverse,{TRIM},areverse",
              "-b:a", "48k", "-f", "mp3", "pipe:1"], pcm)
    return "data:audio/mpeg;base64," + base64.b64encode(mp3).decode()

if __name__ == "__main__":
    for path in sys.argv[1:]:
        clips = json.load(open(path, encoding="utf8"))
        with ThreadPoolExecutor() as ex:
            new = dict(zip(clips, ex.map(fix, clips.values())))
        changed = [k for k in clips if new[k] != clips[k]]
        if changed:
            with open(path, "w", encoding="utf8") as f:
                json.dump(new, f, ensure_ascii=False, separators=(",", ":"))
        print(f"{path}: cleaned {len(changed)} of {len(clips)} clips")
