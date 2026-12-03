"""Estimate a music track's tempo so slide cuts can land on the beat.

    python3 bpm.py track.wav     ->  prints BPM, length, and seconds per 8-beat slide

Needs ffmpeg (to decode any format) and numpy. Onset-envelope autocorrelation, refined with an 8-beat comb;
good enough for most pop/electronic tracks. If the track's source states a BPM, prefer that.
"""

import subprocess
import sys

import numpy as np

SR = 22050
HOP = 64


def decode(path):
    raw = subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
        check=True,
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32)


def bpm(x, lo=70.0, hi=180.0):
    frames = len(x) // HOP
    energy = np.add.reduceat(x[: frames * HOP] ** 2, np.arange(0, frames * HOP, HOP))
    onset = np.maximum(0, np.diff(np.log(energy + 1e-9)))
    onset -= onset.mean()
    fps = SR / HOP

    def score(b):
        lag = fps * 60 / b
        return sum(float(np.dot(onset[: -int(k * lag) - 1], onset[int(k * lag) : -1])) for k in range(1, 9))

    coarse = max(np.arange(lo, hi, 1.0), key=score)
    fine = max(np.arange(coarse - 1, coarse + 1, 0.1), key=score)
    return float(fine)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    audio = decode(sys.argv[1])
    tempo = bpm(audio)
    print(f"bpm {tempo:.1f}")
    print(f"length {len(audio) / SR:.1f}s")
    print(f"8-beat slide {8 * 60 / tempo:.2f}s")
