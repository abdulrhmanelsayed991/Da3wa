#!/usr/bin/env python3
"""Generate soft music-box loops (mp3) for the invitations.

Each invitation gets its own key, tempo and progression so the moods differ.
Pure stdlib synthesis -> wav -> ffmpeg mp3.
"""
import math, os, struct, subprocess, tempfile

SR = 44100
OUT = "/workspace/prod/assets/audio"

# note name -> semitone offset from C0-ish base (we use MIDI numbers)
NAMES = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6,
         "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}


def midi(name, octave):
    return 12 * (octave + 1) + NAMES[name]


def hz(m):
    return 440.0 * (2 ** ((m - 69) / 12.0))


def bell(buf, start, freq, dur, gain=0.5):
    """Add a bell/music-box tone into buf starting at sample index start."""
    n = int(dur * SR)
    if start >= len(buf):
        return
    n = min(n, len(buf) - start)
    w = 2 * math.pi * freq / SR
    for i in range(n):
        t = i / SR
        env = math.exp(-3.2 * t) * (1 - math.exp(-400 * t))
        v = (math.sin(w * i) * 1.0
             + 0.45 * math.sin(2 * w * i) * math.exp(-2.0 * t)
             + 0.18 * math.sin(3 * w * i) * math.exp(-3.0 * t))
        buf[start + i] += v * env * gain


def pad(buf, start, freq, dur, gain=0.14):
    n = int(dur * SR)
    if start >= len(buf):
        return
    n = min(n, len(buf) - start)
    w = 2 * math.pi * freq / SR
    fade = int(0.12 * SR)
    for i in range(n):
        env = 1.0
        if i < fade:
            env = i / fade
        elif i > n - fade:
            env = max(0.0, (n - i) / fade)
        buf[start + i] += math.sin(w * i) * 0.6 * env * gain
        buf[start + i] += math.sin(2 * w * i) * 0.15 * env * gain


def render(spec, path):
    bpm = spec["bpm"]
    beat = 60.0 / bpm
    bars = spec["bars"]
    step = beat / 2.0                     # eighth notes
    total = int(round(bars * 4 * step * SR)) + int(1.2 * SR)
    buf = [0.0] * total

    for b, chord in enumerate(spec["prog"] * (bars // len(spec["prog"]))):
        bar_start = b * 4 * step
        root, third, fifth = chord
        # arpeggio pattern (in eighth steps), gentle music-box figure
        pattern = spec["pattern"]
        for k, idx in enumerate(pattern):
            note = chord[idx]
            bell(buf, int((bar_start + k * step) * SR), hz(note),
                 dur=1.6 * step + 0.9, gain=0.30)
        # bass pad on the bar
        pad(buf, int(bar_start * SR), hz(root - 12), 4 * step, gain=0.10)
        # soft chord pad in the middle of the bar
        for n in (root, third, fifth):
            pad(buf, int((bar_start + 1.5 * step) * SR), hz(n), 2 * step, gain=0.05)
        # sparkle top note near the end of the bar
        if spec.get("sparkle"):
            bell(buf, int((bar_start + 3 * step) * SR),
                 hz(chord[2] + 12), dur=1.2, gain=0.16)

    # gentle limiter + fade in/out for a clean loop
    peak = max(1e-9, max(abs(x) for x in buf))
    scale = 0.82 / peak
    fade_n = int(0.6 * SR)
    n = len(buf)
    for i in range(n):
        v = buf[i] * scale
        if i < fade_n:
            v *= i / fade_n
        if i > n - fade_n:
            v *= (n - i) / fade_n
        buf[i] = v

    wav = tempfile.mktemp(suffix=".wav")
    with open(wav, "wb") as f:
        f.write(b"RIFF")
        f.write(struct.pack("<I", 36 + n * 2))
        f.write(b"WAVEfmt ")
        f.write(struct.pack("<IHHIIHH", 16, 1, 1, SR, SR * 2, 2, 16))
        f.write(b"data")
        f.write(struct.pack("<I", n * 2))
        for v in buf:
            s = int(max(-1.0, min(1.0, v)) * 32000)
            f.write(struct.pack("<h", s))
    os.makedirs(OUT, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav,
                    "-codec:a", "libmp3lame", "-b:a", "112k", path], check=True)
    os.remove(wav)
    print("wrote", path, os.path.getsize(path), "bytes")


def chord(root, kind="maj"):
    if kind == "maj":
        return (root, root + 4, root + 7)
    if kind == "min":
        return (root, root + 3, root + 7)
    if kind == "maj7":
        return (root, root + 4, root + 11)
    raise ValueError(kind)


SPECS = {
    # wedding: warm, slow, cinematic in F major
    "wedding-night": dict(
        bpm=66, bars=8, sparkle=True,
        pattern=[0, 2, 1, 2, 0, 2, 1, 2],
        prog=[chord(midi("F", 4)), chord(midi("D", 4), "min"),
              chord(midi("A#", 3)), chord(midi("C", 4))]),
    # engagement: light, airy in G major, quicker
    "engagement-garden": dict(
        bpm=84, bars=8, sparkle=True,
        pattern=[0, 1, 2, 1, 0, 2, 1, 2],
        prog=[chord(midi("G", 4)), chord(midi("E", 4), "min"),
              chord(midi("C", 4)), chord(midi("D", 4))]),
    # birthday: bouncy playful in C major
    "birthday-confetti": dict(
        bpm=104, bars=8, sparkle=True,
        pattern=[0, 2, 1, 2, 1, 2, 0, 2],
        prog=[chord(midi("C", 5)), chord(midi("A", 4), "min"),
              chord(midi("F", 4)), chord(midi("G", 4))]),
    # sebuaa: tender lullaby in D major, very slow
    "sebuaa-moon": dict(
        bpm=58, bars=8, sparkle=False,
        pattern=[0, 2, 1, 0, 2, 1, 2, 1],
        prog=[chord(midi("D", 4)), chord(midi("B", 3), "min"),
              chord(midi("G", 3)), chord(midi("A", 3))]),
    # graduation: stately waltz-ish in E flat, moderate
    "graduation-paper": dict(
        bpm=76, bars=8, sparkle=True,
        pattern=[0, 1, 2, 2, 1, 2, 0, 1],
        prog=[chord(midi("D#", 4)), chord(midi("C", 4), "min"),
              chord(midi("G#", 3)), chord(midi("A#", 3))]),
}

if __name__ == "__main__":
    for slug, spec in SPECS.items():
        render(spec, os.path.join(OUT, "inv-%s.mp3" % slug))
