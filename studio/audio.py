import numpy as np, json, sys, wave
SR = 44100
cfg = json.load(open(sys.argv[1]))
T = cfg['dur']
N = int(SR * (T + 0.5))
out = np.zeros(N)

def note_freq(m): return 440.0 * 2 ** ((m - 69) / 12)

def pluck(f, dur, amp=0.25, bright=1.0):
    n = int(SR * dur); t = np.arange(n) / SR
    s = np.zeros(n)
    for h, a in [(1, 1), (2, .5 * bright), (3, .28 * bright), (4, .14 * bright), (5, .08 * bright)]:
        s += a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (3.2 + h * 1.6))
    s *= np.minimum(1, t / 0.004)
    return amp * s

def add(sig, at):
    i = int(at * SR); j = min(N, i + len(sig))
    if i < N: out[i:j] += sig[:j - i]

# --- music bed: cheerful pluck arps, 104 bpm, C - G - Am - F
bpm = 104; beat = 60 / bpm
prog = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
bass = [36, 43, 45, 41]
music = np.zeros(N)
def madd(sig, at):
    i = int(at * SR); j = min(N, i + len(sig))
    if i < N: music[i:j] += sig[:j - i]
t = 0.0; bar = 0
pattern = [0, 1, 2, 1, 0, 2, 1, 2]
while t < T:
    ch = prog[bar % 4]
    for k in range(8):
        tt = t + k * beat / 2
        if tt >= T: break
        m = ch[pattern[k]] + 12
        madd(pluck(note_freq(m), 0.6, 0.11), tt)
        if k % 2 == 1:  # shaker
            n = int(SR * 0.05); sh = np.random.randn(n) * np.exp(-np.arange(n) / SR * 70) * 0.025
            madd(sh, tt)
    madd(pluck(note_freq(bass[bar % 4]), 1.6, 0.22, 0.4), t)
    madd(pluck(note_freq(bass[bar % 4]), 0.8, 0.15, 0.4), t + 2 * beat)
    for kb in (0, 2):  # soft kick
        n = int(SR * 0.18); tk = np.arange(n) / SR
        kick = np.sin(2 * np.pi * (50 + 90 * np.exp(-tk * 30)) * tk) * np.exp(-tk * 18) * 0.25
        madd(kick, t + kb * beat)
    t += 4 * beat; bar += 1
# duck music under tense intro & choices handled by global level
env = np.ones(N)
fade = int(SR * 1.2); env[int(T * SR) - fade:int(T * SR)] *= np.linspace(1, 0, fade); env[int(T * SR):] = 0
if 'music_env' in cfg:
    pts = np.array(cfg['music_env']); tt = np.arange(N) / SR
    env *= np.interp(tt, pts[:, 0], pts[:, 1])
music *= env * cfg.get('music_gain', 0.55)
out += music

# --- sfx
def pop(at, pitch=1.0):
    n = int(SR * 0.12); tt = np.arange(n) / SR
    f = 500 * pitch + 900 * pitch * np.exp(-tt * 40)
    add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 30) * 0.35, at)
def whoosh(at):
    n = int(SR * 0.35); tt = np.arange(n) / SR
    noise = np.random.randn(n)
    # simple lowpass via cumulative moving average
    k = 12; noise = np.convolve(noise, np.ones(k) / k, 'same')
    e = np.sin(np.pi * tt / tt[-1]) ** 2
    add(noise * e * 0.35, at - 0.15)
def ding(at, m=84):
    add(pluck(note_freq(m), 1.2, 0.22, 0.3) + pluck(note_freq(m + 7), 1.2, 0.12, 0.3), at)
def hit(at):
    n = int(SR * 1.4); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * 55 * tt) + 0.6 * np.sin(2 * np.pi * 58.3 * tt) + 0.4 * np.sin(2 * np.pi * 110 * tt)) * np.exp(-tt * 2.5)
    s += np.random.randn(n) * np.exp(-tt * 25) * 0.3
    add(s * 0.45, at)
def heart(at):
    for d, a in ((0, 1), (0.22, 0.7)):
        n = int(SR * 0.2); tt = np.arange(n) / SR
        add(np.sin(2 * np.pi * (45 + 30 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 14) * 0.6 * a, at + d)
for ev in cfg['sfx']:
    kind, at = ev[0], ev[1]
    {'pop': pop, 'whoosh': whoosh, 'ding': ding, 'hit': hit, 'heart': heart}[kind](at, *ev[2:])

out = out[:int(T * SR)]
out = np.tanh(out * 1.2) * 0.8
pk = np.max(np.abs(out)); out = out / pk * 0.85
data = (out * 32767).astype(np.int16)
st = np.stack([data, data], 1)
with wave.open(cfg['out'], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print('wrote', cfg['out'], T)
