"""Render an original, deterministic 42-second instrumental score.

Requirements: Python 3 + numpy, FFmpeg. All tones are synthesized from scratch.
No samples, third-party music, recordings or network access are used.
"""
from pathlib import Path
import subprocess
import tempfile
import wave

import numpy as np

SR = 48_000
DURATION = 42
N = SR * DURATION
rng = np.random.default_rng(230)
mix = np.zeros((N, 2), dtype=np.float64)


def add(sig, start, pan=0.0, amp=1.0):
    i = int(start * SR)
    if i >= N:
        return
    n = min(len(sig), N-i)
    if n <= 0:
        return
    mix[i:i+n, 0] += sig[:n] * amp * np.sqrt((1-pan)/2)
    mix[i:i+n, 1] += sig[:n] * amp * np.sqrt((1+pan)/2)


def hz(midi):
    return 440 * 2**((midi-69)/12)


def clock(seconds):
    return np.arange(int(seconds * SR)) / SR


def smooth(x):
    x = np.clip(x, 0, 1)
    return x*x*(3-2*x)


def pad(note, start, length, pan, amp):
    t = clock(length)
    f = hz(note)
    phase = rng.uniform(0, 2*np.pi, 4)
    envelope = smooth(t / 1.55) * smooth((length-t) / 2.05)
    s = (0.60*np.sin(2*np.pi*f*t + phase[0]) +
         0.24*np.sin(2*np.pi*f*1.0017*t + phase[1]) +
         0.17*np.sin(2*np.pi*f*0.9985*t + phase[2]) +
         0.09*np.sin(2*np.pi*2*f*t + phase[3]))
    s *= envelope * (0.91+0.09*np.sin(2*np.pi*.21*t + phase[0]))
    add(s, start, pan, amp)


def key(note, start, amp=0.13, pan=0.0, length=3.0):
    t = clock(length)
    f = hz(note)
    attack = 1-np.exp(-t*115)
    decay = np.exp(-t*1.85) * smooth((length-t)/.25)
    sig = (np.sin(2*np.pi*f*t) +
           .28*np.sin(2*np.pi*2.002*f*t)*np.exp(-t*3.8) +
           .09*np.sin(2*np.pi*3.006*f*t)*np.exp(-t*6.5) +
           .045*np.sin(2*np.pi*4.012*f*t)*np.exp(-t*10))
    sig *= attack*decay
    add(sig, start, pan, amp)
    add(sig, start+.19, -pan*.8, amp*.16)
    add(sig, start+.39, pan*.5, amp*.07)


def low(note, start, amp=.13):
    t = clock(2.2)
    f = hz(note)
    sig = np.sin(2*np.pi*f*t) * smooth(t/.065)*np.exp(-t*2.05)
    add(sig, start, 0, amp)


def swell(cut, amp=.065):
    start = cut-.78
    if start < 0:
        return
    t = clock(1.22)
    # Interpolated noise and pitched, airy overtones. Soft inhale at cut.
    knots = rng.normal(0, 1, int(1.22*950)+2)
    noise = np.interp(t*950, np.arange(len(knots)), knots)
    env = smooth(t/.70) * smooth((1.22-t)/.46)
    s = (noise*.43 + np.sin(2*np.pi*(210*t+92*t*t))*.11)*env
    add(s, start, -.48, amp)
    add(s, start+.028, .45, amp*.7)


# A spacious D-minor/F-major progression, evolving toward an F add9 resolution.
# Section boundaries align exactly with the typography and product reveal.
chords = [
    (0,    7.4, [38, 50, 57, 60, 64]),
    (6,    7.4, [34, 53, 57, 60, 65]),
    (12,   7.4, [41, 53, 57, 60, 67]),
    (18,   7.2, [36, 48, 55, 62, 64]),
    (24,   5.1, [38, 50, 57, 60, 65]),
    (27,   8.6, [34, 53, 57, 60, 65]),
    (34.5, 7.5, [41, 53, 57, 60, 67]),
]
for start, length, notes in chords:
    for k, note in enumerate(notes):
        pad(note, start, length, [-.1, -.48, .52, -.25, .27][k], [.16,.065,.055,.045,.035][k])
    if start:
        low(notes[0], start+.03, .15)

# Sparse, original felt-key motif develops rather than looping mechanically.
for time, note, volume, pan in [
    (.65, 69,.13,-.22),(2.1,72,.09,.25),(3.6,76,.08,-.05),
    (6.1, 65,.13,-.25),(7.65,69,.10,.20),(9.15,72,.08,-.05),(10.7,74,.07,.32),
    (12.06, 77,.15,.05),(13.5,72,.10,-.24),(15.0,69,.1,.28),(16.5,67,.08,-.20),
    (18.05, 64,.14,-.20),(19.2,67,.09,.24),(20.0,72,.09,-.10),
    (21.0, 76,.09,.24),(22.1,72,.07,-.20),(23.1,67,.08,.21),
    (24.03, 69,.11,-.20),(25.0,72,.09,.25),(26.0,76,.09,-.02),
    (27.05, 77,.14,.12),(28.5,72,.09,-.24),(30,69,.08,.22),(31.5,65,.07,-.22),
    (33,67,.08,.20),(34.55, 77,.15,0),(36.0,72,.115,-.18),(37.5,69,.1,.22),
    (39.0, 65,.087,0),
]:
    key(note,time,volume,pan)
for cut in [6,12,18,21,24,27,34.5]:
    swell(cut,.067 if cut in [12,34.5] else .038)

# Gentle stereo room reflection, with headroom and a final 2-second release.
dry = mix.copy()
for d, a in [(.10,.14),(.24,.10),(.43,.055)]:
    delay = int(d*SR)
    mix[delay:] += dry[:-delay,::-1] * a
t = clock(DURATION)
mix *= (smooth(t/.5)*smooth((DURATION-t)/2.0))[:,None]
mix *= .72 / max(1e-9, np.max(np.abs(mix)))
pcm = np.clip(mix * 32767, -32768, 32767).astype("<i2")
out = Path(__file__).resolve().parents[1]/"public"/"cinematic"/"score.mp3"
out.parent.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory(dir=out.parent) as tmp:
    wav = Path(tmp)/"score.wav"
    with wave.open(str(wav),"wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(wav),
                    "-c:a","libmp3lame","-b:a","192k",str(out)],check=True)
print(out)
