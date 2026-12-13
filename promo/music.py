# /// script
# dependencies = ["numpy", "scipy"]
# ///
"""Original 15 s soundtrack for the Open Mobile UI launch video.

Everything is synthesized here (no samples): a dark, funky electro-pop groove at 120 BPM,
with hits placed on the video's cuts (see promo/index.html):
  0-3 s    muffled, "bland" groove under the default AI card
  3.0      folder drop (pluck) -> riser + snare roll
  4,5,6,7  the four re-skins: drop + one chord stab each
  8.0      pull-back into the wall of 76: impact
  10.5     "Make your AI a design god": breakdown + build
  13.0     wordmark: final hit, ring out

Run:  uv run promo/music.py out.wav
"""
import sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 48000
DUR = 15.0
N = int(SR * DUR)
BEAT = 0.5          # 120 BPM
S16 = BEAT / 4
rng = np.random.default_rng(117)   # fixed seed: same track every run


def t_(d):
    return np.arange(int(SR * d)) / SR


def lp(x, f, o=2):
    return sosfilt(butter(o, min(f, SR / 2 * .95), 'low', fs=SR, output='sos'), x)


def hp(x, f, o=2):
    return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)


def bp(x, lo, hi, o=2):
    return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)


def saw(f, d, detune=0.0):
    t = t_(d)
    out = 2 * ((f * t) % 1) - 1
    if detune:
        out = .5 * out + .5 * (2 * ((f * (1 + detune) * t) % 1) - 1)
    return out


def env(d, a=.003, r=.2, hold=0.0):
    t = t_(d)
    e = np.minimum(1, t / max(a, 1e-4))
    return e * np.where(t > a + hold, np.exp(-(t - a - hold) / r), 1)


def note(m):  # midi -> Hz
    return 440 * 2 ** ((m - 69) / 12)


def moving_filter(x, cutoff_at, kind='low', width=2.2, blk=480):
    """Filter with a cutoff that changes over time (cutoff_at(sample) -> Hz)."""
    y = np.zeros_like(x)
    zi = None
    for s in range(0, len(x), blk):
        c = cutoff_at(s)
        wn = c if kind == 'low' else [c, min(c * width, 20000)]
        sos = butter(2, wn, 'low' if kind == 'low' else 'band', fs=SR, output='sos')
        if zi is None:
            zi = np.zeros((sos.shape[0], 2))
        y[s:s + blk], zi = sosfilt(sos, x[s:s + blk], zi=zi)
    return y


class Bus:
    def __init__(self):
        self.L = np.zeros(N)
        self.R = np.zeros(N)

    def add(self, at, sig, gain=1.0, pan=0.0):
        i = int(round(at * SR))
        if i >= N:
            return
        sig = sig[:N - i] * gain
        self.L[i:i + len(sig)] += sig * np.sqrt((1 - pan) / 2) * 1.414
        self.R[i:i + len(sig)] += sig * np.sqrt((1 + pan) / 2) * 1.414


drums, bass, keys, fx = Bus(), Bus(), Bus(), Bus()
kick_times = []

# ---------------- instruments ----------------


def kick(v=1.0):
    t = t_(.45)
    f = 45 + 110 * np.exp(-t / .045)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .16)
    click = hp(rng.standard_normal(len(t)), 2500) * np.exp(-t / .004) * .25
    return np.tanh((body + click) * 1.6) * v


def clap(v=1.0):
    t = t_(.35)
    e = sum(np.where(t >= o, np.exp(-(t - o) / .008), 0) for o in (0, .011, .022))
    e = e + np.where(t >= .03, .55 * np.exp(-(t - .03) / .09), 0)
    return bp(rng.standard_normal(len(t)), 900, 5200) * e * v


def snare(v=1.0):
    t = t_(.22)
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t / .05)
    nz = bp(rng.standard_normal(len(t)), 1500, 9000) * np.exp(-t / .07)
    return (tone * .5 + nz) * v


def hat(v=1.0, open_=False):
    t = t_(.32 if open_ else .06)
    return hp(rng.standard_normal(len(t)), 7000, 4) * np.exp(-t / (.09 if open_ else .014)) * v


def rim(v=1.0):
    t = t_(.08)
    x = np.sin(2 * np.pi * 1700 * t) + .6 * rng.standard_normal(len(t))
    return bp(x, 1200, 4000) * np.exp(-t / .012) * v


def bass_note(m, d, cutoff=1400, v=1.0):
    f = note(m)
    t = t_(d)
    x = saw(f, d, .006) + .6 * np.sin(2 * np.pi * f * t)
    sweep = cutoff * (0.35 + 0.65 * np.exp(-t / .08))          # pluck "wow"
    y = moving_filter(x, lambda s: sweep[min(s, len(sweep) - 1)])
    return np.tanh(y * 1.8) * env(d, .004, .09, d * .55) * v


def stab(chord, d=.32, v=1.0, bright=4200):
    out = sum(saw(note(m), d, .009) for m in chord) / len(chord)
    return lp(out, bright) * env(d, .004, .11, .02) * v


def clav(m, v=1.0):
    t = t_(.14)
    f = note(m)
    x = np.sign(np.sin(2 * np.pi * f * t)) * .5 + np.sin(4 * np.pi * f * t) * .5
    return bp(x, 500, 3800) * np.exp(-t / .045) * v


def pad(chord, d, v=1.0):
    out = sum(saw(note(m), d, .004) + .4 * saw(note(m + 12), d, .011) for m in chord) / len(chord)
    return lp(out, 1800) * env(d, .35, .6, max(d - 1.0, 0)) * v


def riser(d, v=1.0):
    t = t_(d)
    n = rng.standard_normal(len(t))
    y = moving_filter(n, lambda s: 300 + 9000 * (s / len(n)) ** 2, 'band', blk=960)
    return y * (t / d) ** 2 * v


def impact(v=1.0):
    t = t_(1.8)
    f = 30 + 70 * np.exp(-t / .12)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .55)
    nz = lp(rng.standard_normal(len(t)), 5000) * np.exp(-t / .35) * .5
    return np.tanh((sub + nz) * 1.5) * v


def pluck(m, v=1.0):
    t = t_(.4)
    f = note(m)
    return np.sin(2 * np.pi * f * t + 1.5 * np.sin(4 * np.pi * f * t) * np.exp(-t / .05)) * np.exp(-t / .12) * v


# ---------------- arrangement ----------------
CH = {'Am': [57, 60, 64, 67, 71], 'F': [53, 57, 60, 64], 'C': [52, 55, 60, 64], 'G': [55, 59, 62, 64]}
ROOT = {'Am': 33, 'F': 29, 'C': 36, 'G': 31}            # bass roots (midi, A1 = 33)
KICK16 = [0, 6, 8, 11]
HATV = [1, .35, .6, .35]
BASS8 = [(0, 0, 2), (3, 0, 1), (5, 12, 1), (6, 10, 1), (7, 7, 1)]   # (16th, semitones, length) per 1 s


def groove_bar(t0, full=True, muffled=False):
    """One bar (2 s) of drums from t0."""
    for k in KICK16:
        if muffled and k not in (0, 8):
            continue
        at = t0 + k * S16
        drums.add(at, kick(.95 if full else .6))
        kick_times.append(at)
    for k in (4, 12):
        drums.add(t0 + k * S16, clap(.8) if full else rim(.5), pan=.05)
    for k in range(0, 16, 1 if full else 2):
        drums.add(t0 + k * S16 + (.012 if k % 2 else 0), hat(HATV[k % 4] * (.5 if full else .3)), pan=.35)
    if full:
        drums.add(t0 + 14 * S16, hat(.35, True), pan=-.3)


def bass_half(t0, chord, cutoff=1500, v=.8):
    for k, semi, ln in BASS8:
        bass.add(t0 + k * S16, bass_note(ROOT[chord] + semi, ln * S16 * .95, cutoff, v))


# A: 0-3 s, muffled "default" groove under the bland card
groove_bar(0.0, full=False, muffled=True)
groove_bar(2.0, full=False, muffled=True)
for t0, ch in [(0, 'Am'), (1, 'Am'), (2, 'F'), (3, 'G')]:
    bass_half(t0, ch, cutoff=420 + t0 * 120, v=.55)

# 3.0 folder drop -> riser + snare roll into 4.0
fx.add(3.0, pluck(81, .5), pan=.2)
fx.add(3.0, pluck(88, .3), pan=-.2)
fx.add(3.0, riser(1.0, .35))
for i, at in enumerate(np.arange(3.5, 4.0 - 1e-6, S16 / 2)):
    drums.add(at, snare(.25 + .5 * i / 8))

# B: 4-8 s, full groove, one chord per re-skin
groove_bar(4.0)
groove_bar(6.0)
for t0, ch in [(4, 'Am'), (5, 'F'), (6, 'C'), (7, 'G')]:
    bass_half(t0, ch)
    keys.add(t0, stab(CH[ch], .45, .55))
    keys.add(t0 + 3 * S16, stab(CH[ch], .18, .3, 3000), pan=-.4)
    keys.add(t0 + 6 * S16, clav(CH[ch][1] + 12, .35), pan=.45)
fx.add(4.0, impact(.55))
for i, at in enumerate(np.arange(7.5, 8.0 - 1e-6, S16)):
    drums.add(at, snare(.3 + .12 * i))

# C: 8-10.5 s, the wall of 76: impact + open groove
fx.add(8.0, impact(.9))
drums.add(8.0, hat(.6, True), pan=.3)
groove_bar(8.0)
for t0, ch in [(8, 'Am'), (9, 'F')]:
    bass_half(t0, ch, 1900)
    keys.add(t0 + 2 * S16, clav(CH[ch][2] + 12, .3), pan=.45)
    keys.add(t0 + 6 * S16, clav(CH[ch][1] + 12, .3), pan=-.45)
for k in KICK16[:3]:
    drums.add(10.0 + k * S16, kick(.9))
    kick_times.append(10.0 + k * S16)
bass_half(10.0, 'Am', 1600, .7)

# D: 10.5-13 s, "Make your AI a design god": breakdown + build
keys.add(10.5, pad(CH['F'], 1.4, .45))
keys.add(11.5, pad(CH['G'], 1.6, .45))
keys.add(11.5, stab(CH['G'], .5, .35, 5000))       # under the "god" pulse
for at in (10.5, 11.5, 12.0, 12.5):
    drums.add(at, kick(.7))
    kick_times.append(at)
fx.add(11.9, riser(1.1, .45))
for i, at in enumerate(np.arange(12.5, 13.0 - 1e-6, S16 / 2)):
    drums.add(at, snare(.2 + .6 * i / 8))

# E: 13-15 s, wordmark: final hit, ring out
fx.add(13.0, impact(1.0))
drums.add(13.0, kick(1.0))
kick_times.append(13.0)
drums.add(13.0, hat(.5, True), pan=.3)
keys.add(13.0, stab(CH['Am'], 1.6, .7, 3600))
keys.add(13.0, pad(CH['Am'], 2.0, .3))
bass.add(13.0, bass_note(21, 1.2, 600, .9))
fx.add(13.5, pluck(76, .25), pan=-.3)
fx.add(13.75, pluck(81, .22), pan=.3)

# ---------------- mix ----------------
t = np.arange(N) / SR
duck = np.ones(N)
for kt in kick_times:                      # sidechain: bass + keys dip under each kick
    m = t >= kt
    duck[m] *= 1 - .55 * np.exp(-(t[m] - kt) / .11)

ir_t = t_(1.3)
ir = lp(rng.standard_normal(len(ir_t)) * np.exp(-ir_t / .35), 6000)
ir /= np.sqrt(np.sum(ir ** 2))


def verb(x, amt):
    return fftconvolve(x, ir)[:N] * amt


L = drums.L + (bass.L + keys.L) * duck + fx.L
R = drums.R + (bass.R + keys.R) * duck + fx.R
L += verb(keys.L + drums.L * .3 + fx.L, .22)
R += verb(keys.R + drums.R * .3 + fx.R, .22)
mix = np.stack([hp(L, 28), hp(R, 28)], 1)
fade = np.ones(N)
fade[-int(.35 * SR):] = np.linspace(1, 0, int(.35 * SR))
mix *= fade[:, None]
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.4) / np.tanh(1.4) * .89

out = sys.argv[1] if len(sys.argv) > 1 else 'music.wav'
wavfile.write(out, SR, (mix * 32767).astype(np.int16))
print('wrote', out)
