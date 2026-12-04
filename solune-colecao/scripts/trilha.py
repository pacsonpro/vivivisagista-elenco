"""Original soundtrack for the Solune collection story (18s). Writes out/trilha.wav."""
import numpy as np, wave

sr = 44100; T = 18.0
t = np.arange(int(sr * T)) / sr
out = np.zeros_like(t)
rng = np.random.default_rng(7)

def env_at(t0, attack, decay):
    x = t - t0
    e = np.where(x < 0, 0, np.minimum(1, x / attack) * np.exp(-np.maximum(x, 0) / decay))
    return e

# deep pad (A minor 9 -> F maj7 at the signature)
def pad(freqs, a, b, amp):
    m = (t >= a) & (t < b)
    x = t[m]
    fade = np.clip((x - a) / 1.2, 0, 1) * np.clip((b - x) / 1.2, 0, 1)
    s = sum(np.sin(2 * np.pi * (f + d) * x) for f in freqs for d in (-0.5, 0.5))
    out[m] += amp * s * fade
pad([110, 164.81, 246.94, 261.63], 0, 13.6, 0.020)
pad([87.31, 130.81, 220, 329.63], 13.0, 18, 0.022)

# soft pulse (96 bpm) from the gold scene on
beat = 60 / 96
for k in range(40):
    t0 = 2.4 + k * beat
    if t0 > 16.5: break
    x = t - t0; m = x >= 0
    out[m] += 0.32 * np.sin(2 * np.pi * (52 + 40 * np.exp(-x[m] * 25)) * x[m]) * np.exp(-x[m] * 7)

# riser into the eclipse + whooshes on cuts
noise = rng.standard_normal(len(t))
hp = noise - np.convolve(noise, np.ones(40) / 40, "same")
riser = np.clip(t / 1.9, 0, 1) ** 3 * (t < 2.0)
out += 0.05 * hp * riser
for c in (5.9, 9.95, 13.2):
    out += 0.07 * hp * np.exp(-((t - c) / 0.18) ** 2)

# chimes / shimmer hits
def chime(t0, f, amp=0.09, dec=1.8):
    x = t - t0; m = x >= 0; x = x[m]
    s = np.sin(2*np.pi*f*x) + .4*np.sin(2*np.pi*f*2.76*x)*np.exp(-x*3) + .2*np.sin(2*np.pi*f*5.4*x)*np.exp(-x*6)
    out[m] += amp * s * np.exp(-x * dec) * np.minimum(1, x * 400)
for t0, f in [(2.05, 1760), (2.1, 2637), (2.4, 880), (6.0, 1318.5), (6.1, 1975.5), (10.0, 1567.98),
              (10.2, 2093), (10.45, 2349.3), (13.3, 1046.5), (13.45, 1318.5), (13.6, 1567.98),
              (14.0, 2093), (15.4, 2637), (16.3, 1975.5)]:
    chime(t0, f)

# stereo space
L = out.copy(); R = out.copy()
for d, g in [(0.029, .35), (0.051, .3), (0.087, .25), (0.131, .2), (0.223, .14), (0.347, .1)]:
    k = int(d * sr); k2 = int(k * 1.17)
    L[k:] += g * out[:-k]; R[k2:] += g * out[:-k2]
st = np.stack([L, R], 1)
st *= np.clip((T - t) / 0.8, 0, 1)[:, None]
st /= np.abs(st).max() / 0.8
with wave.open("out/trilha.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((st * 32767).astype("<i2").tobytes())
