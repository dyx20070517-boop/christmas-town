/**
 * Synthesizes a charming fairy-tale music-box & brass marching-band
 * Christmas medley ("Jingle Bells" + "We Wish You a Merry Christmas")
 * using Web Audio API, with exact duration matching the Nutcracker parade loop.
 */

const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5, G3: 196.0, A3: 220.0, B3: 246.94, C3: 130.81, F3: 174.61
};

// 48 beats at 120 BPM = exactly 24.0 seconds!
const TEMPO_BPM = 120;
const BEAT_SEC = 60 / TEMPO_BPM; // 0.5s per beat

// [note, durationInBeats]
const MELODY = [
  // Jingle Bells chorus (16 beats)
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5],
  ['E5', 4],
  // Second half (16 beats)
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1],
  ['C5', 4],
  // We Wish You a Merry Christmas finale (16 beats)
  ['G4', 1], ['C5', 1], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5],
  ['A4', 1], ['A4', 1], ['A4', 1], ['D5', 1],
  ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 1], ['G4', 1],
  ['G4', 0.5], ['A4', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 3]
];

const BASS_LINE = [
  ['C3', 2], ['G3', 2], ['C3', 2], ['G3', 2],
  ['C3', 2], ['G3', 2], ['C3', 2], ['G3', 2],
  ['F3', 2], ['C3', 2], ['G3', 2], ['C3', 2],
  ['F3', 2], ['G3', 2], ['C3', 4],
  ['C3', 2], ['F3', 2], ['G3', 2], ['C3', 2],
  ['F3', 2], ['G3', 2], ['C3', 4]
];

export const PARADE_DURATION_SEC = 24.0;

class MarchingBandAudio {
  constructor() {
    this.ctx = null;
    this.activeNodes = [];
  }

  stop() {
    for (const n of this.activeNodes) {
      try {
        n.stop();
      } catch {
        // already stopped
      }
    }
    this.activeNodes = [];
  }

  playParadeMedley() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return PARADE_DURATION_SEC;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.stop();

    const now = this.ctx.currentTime + 0.05;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.28, now);
    master.connect(this.ctx.destination);

    // 1. Bright brass + celesta melody
    let t = now;
    for (const [note, beats] of MELODY) {
      const dur = beats * BEAT_SEC;
      const freq = NOTE_FREQ[note];
      if (freq) {
        // Warm brass voice
        const osc1 = this.ctx.createOscillator();
        const g1 = this.ctx.createGain();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, t);
        g1.gain.setValueAtTime(0.001, t);
        g1.gain.linearRampToValueAtTime(0.32, t + 0.025);
        g1.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.94);
        osc1.connect(g1).connect(master);
        osc1.start(t);
        osc1.stop(t + dur);
        this.activeNodes.push(osc1);

        // Sparkling glockenspiel harmonic an octave higher
        const osc2 = this.ctx.createOscillator();
        const g2 = this.ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, t);
        g2.gain.setValueAtTime(0.001, t);
        g2.gain.linearRampToValueAtTime(0.11, t + 0.01);
        g2.gain.exponentialRampToValueAtTime(0.001, t + Math.min(dur, 0.35));
        osc2.connect(g2).connect(master);
        osc2.start(t);
        osc2.stop(t + Math.min(dur, 0.38));
        this.activeNodes.push(osc2);
      }
      t += dur;
    }

    // 2. Warm tuba/horn oom-pah bass accompaniment
    let tb = now;
    for (const [note, beats] of BASS_LINE) {
      const dur = beats * BEAT_SEC;
      const freq = NOTE_FREQ[note];
      if (freq) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, tb);
        g.gain.setValueAtTime(0.001, tb);
        g.gain.linearRampToValueAtTime(0.24, tb + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, tb + dur * 0.88);
        osc.connect(g).connect(master);
        osc.start(tb);
        osc.stop(tb + dur);
        this.activeNodes.push(osc);
      }
      tb += dur;
    }

    // 3. Crisp marching snare drum & sleigh-bell pulse every beat for 48 beats (24.0s)
    const bufferSize = this.ctx.sampleRate * 0.08;
    const noiseBuf = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    for (let beat = 0; beat < 48; beat++) {
      const bt = now + beat * BEAT_SEC;
      const src = this.ctx.createBufferSource();
      src.buffer = noiseBuf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = beat % 2 === 0 ? 1800 : 3800; // Snare on odd/even beats
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(beat % 2 === 0 ? 0.14 : 0.08, bt);
      g.gain.exponentialRampToValueAtTime(0.001, bt + 0.075);
      src.connect(filter).connect(g).connect(master);
      src.start(bt);
      src.stop(bt + 0.08);
      this.activeNodes.push(src);
    }

    return PARADE_DURATION_SEC;
  }
}

export const marchingBandAudio = new MarchingBandAudio();

/**
 * Sequential "Hello!" sound library using the two uploaded video sound clips:
 * 1st click -> hello1.mp4, 2nd click -> hello2.mp4, 3rd -> hello1.mp4, etc.
 */
const HELLO_CLIPS = ['./assets/audio/hello1.mp4', './assets/audio/hello2.mp4'];
const helloAudioPool = HELLO_CLIPS.map((src) => {
  const a = new Audio(src);
  a.preload = 'auto';
  a.volume = 0.95;
  return a;
});
let helloClipIndex = 0;

export function playGingerbreadHello() {
  // Stop any currently playing clip so rapid clicks sound crisp
  helloAudioPool.forEach((a) => {
    try {
      a.pause();
      a.currentTime = 0;
    } catch {
      // ignore
    }
  });

  const clip = helloAudioPool[helloClipIndex % helloAudioPool.length];
  helloClipIndex += 1;

  try {
    const playPromise = clip.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback chime if browser blocks media playback
        if ('speechSynthesis' in window) {
          const utter = new SpeechSynthesisUtterance('Hello!');
          utter.lang = 'en-US';
          utter.pitch = 1.6;
          window.speechSynthesis.speak(utter);
        }
      });
    }
  } catch {
    // ignore playback errors
  }
}

/**
 * Christmas Carol Storyteller Audio Engine:
 * - Soft winter snowfall sound (gentle filtered breeze + icy crystalline snow shimmer)
 * - Soft music-box / celesta lullaby background music
 * - Gingerbread-man style lively warm Chinese storyteller voice narration (Web Speech API)
 */
const LULLABY_NOTES = [
  523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
  523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33
];

class CarolStoryAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.snowSource = null;
    this.bgmTimer = null;
    this.noteIdx = 0;
    this.active = false;
    this.muted = false;
  }

  _ensureCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  startAmbience() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    this.stopAmbience();
    this.active = true;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(this.muted ? 0.0001 : 1.0, now + 0.9);
    master.connect(ctx.destination);
    this.masterGain = master;

    // 1. Gentle Snowfall Ambience (soft pink-tinted breeze + airy snow whisper)
    const sr = ctx.sampleRate;
    const len = sr * 3;
    const buf = ctx.createBuffer(1, len, sr);
    const ch = buf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      ch[i] = (b0 + b1 + b2 + white * 0.04) * 0.35;
    }
    const snowSrc = ctx.createBufferSource();
    snowSrc.buffer = buf;
    snowSrc.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1350;
    bp.Q.value = 0.7;

    const snowGain = ctx.createGain();
    snowGain.gain.value = 0.075; // Subtle, peaceful snowfall rustle
    snowSrc.connect(bp).connect(snowGain).connect(master);
    snowSrc.start(now);
    this.snowSource = snowSrc;

    // 2. Soft Fairy-Tale Music-Box BGM + Delicate Snow-Crystal Chime Sparkles
    this.noteIdx = 0;
    const playStep = () => {
      if (!this.active || !this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime;
      const freq = LULLABY_NOTES[this.noteIdx % LULLABY_NOTES.length];
      this.noteIdx += 1;

      // Celesta / music-box note
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0005, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 1.15);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 1.2);

      // Gentle crystalline snowfall sparkle overtone on every other step
      if (this.noteIdx % 2 === 0) {
        const spark = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        spark.type = 'triangle';
        spark.frequency.setValueAtTime(freq * 2, t + 0.14);
        sg.gain.setValueAtTime(0.0004, t + 0.14);
        sg.gain.linearRampToValueAtTime(0.018, t + 0.17);
        sg.gain.exponentialRampToValueAtTime(0.0004, t + 0.62);
        spark.connect(sg).connect(this.masterGain);
        spark.start(t + 0.14);
        spark.stop(t + 0.65);
      }
    };

    playStep();
    this.bgmTimer = window.setInterval(playStep, 560);
  }

  speakNarration(text) {
    if (this.muted || !('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'zh-CN';
      // Cute, lively gingerbread-man storyteller timbre!
      utter.pitch = 1.48;
      utter.rate = 1.06;
      utter.volume = 0.95;

      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find((v) => /zh|chinese/i.test(v.lang) && /xiaoxiao|xiaoyi|huihui|tingting|meijia|female|child/i.test(v.name)) ||
        voices.find((v) => /zh-CN/i.test(v.lang)) ||
        voices.find((v) => /zh/i.test(v.lang));
      if (zhVoice) utter.voice = zhVoice;

      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech synthesis restrictions
    }
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 1.0, this.ctx.currentTime, 0.12);
    }
    if (this.muted && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    return this.muted;
  }

  stopAmbience() {
    this.active = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.snowSource) {
      try {
        this.snowSource.stop();
      } catch {
        // ignore
      }
      this.snowSource = null;
    }
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // ignore
      }
      this.masterGain = null;
    }
  }

  stopAll() {
    this.stopAmbience();
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }
}

export const carolStoryAudio = new CarolStoryAudio();

/**
 * Plays a warm resonant bronze clock-tower bell chime (Westminster motif) when the
 * Gabriadze Clock Tower opens its upper doors for the Boy & Girl gingerbread show!
 */
export function playClockTowerChime() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime + 0.04;
    const notes = [
      { f: 659.25, t: 0.0, d: 1.4 },   // E5
      { f: 523.25, t: 0.45, d: 1.4 },  // C5
      { f: 587.33, t: 0.9, d: 1.4 },   // D5
      { f: 392.0, t: 1.35, d: 2.2 },   // G4
      { f: 523.25, t: 2.2, d: 2.6 }    // Final warm chime C5
    ];
    notes.forEach(({ f, t, d }) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(f, now + t);
      osc2.frequency.setValueAtTime(f * 2.0, now + t);
      gain.gain.setValueAtTime(0.001, now + t);
      gain.gain.linearRampToValueAtTime(0.18, now + t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + t + d);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now + t);
      osc2.start(now + t);
      osc1.stop(now + t + d + 0.05);
      osc2.stop(now + t + d + 0.05);
    });
  } catch {
    // ignore Web Audio restrictions
  }
}

// =========================================================================
// PHOTO WORLD CINEMATIC SOUND EFFECTS (Fly-In, Secret Latch, Scroll Unfurl/Close, Return)
// =========================================================================
let photoSfxCtx = null;
function getPhotoSfxCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!photoSfxCtx) photoSfxCtx = new AudioCtx();
  if (photoSfxCtx.state === 'suspended') photoSfxCtx.resume().catch(() => {});
  return photoSfxCtx;
}

function playFilteredNoiseSweep(ctx, { startFreq, endFreq, duration, peakGain, delay = 0 }) {
  const sampleRate = ctx.sampleRate;
  const len = Math.floor(sampleRate * duration);
  const buf = ctx.createBuffer(1, len, sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 1.8;
  const t0 = ctx.currentTime + delay;
  filter.frequency.setValueAtTime(startFreq, t0);
  filter.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0008, t0);
  gain.gain.linearRampToValueAtTime(peakGain, t0 + duration * 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(t0);
  src.stop(t0 + duration + 0.02);
}

function playChimeNotes(ctx, notes, peakGain = 0.1) {
  const now = ctx.currentTime;
  notes.forEach(({ f, t, d }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now + t);
    gain.gain.setValueAtTime(0.0008, now + t);
    gain.gain.linearRampToValueAtTime(peakGain, now + t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + t + d);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + t);
    osc.stop(now + t + d + 0.03);
  });
}

/** 1. Photo flies forward from the Christmas tree to center of camera (magical ascending whoosh + harp) */
export function playPhotoFlyInSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 380, endFreq: 1650, duration: 0.42, peakGain: 0.065 });
    playChimeNotes(
      ctx,
      [
        { f: 523.25, t: 0.02, d: 0.38 },
        { f: 659.25, t: 0.09, d: 0.42 },
        { f: 783.99, t: 0.16, d: 0.48 },
        { f: 1046.5, t: 0.24, d: 0.65 }
      ],
      0.085
    );
  } catch {
    // ignore
  }
}

/** 2. Secret compartment latch clicks open on right side of frame */
export function playCompartmentOpenSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.07);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);

    playChimeNotes(ctx, [{ f: 880, t: 0.06, d: 0.32 }], 0.06);
  } catch {
    // ignore
  }
}

/** 3. Scroll flies out, ribbon unties & parchment unfurls smoothly */
export function playScrollUnfurlSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 950, endFreq: 2600, duration: 0.55, peakGain: 0.08, delay: 0.05 });
    playChimeNotes(
      ctx,
      [
        { f: 587.33, t: 0.08, d: 0.4 },
        { f: 739.99, t: 0.18, d: 0.45 },
        { f: 880.0, t: 0.28, d: 0.6 }
      ],
      0.075
    );
  } catch {
    // ignore
  }
}

/** 4. Scroll rolls up, ribbon ties & zips back into the frame compartment */
export function playScrollCloseSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 2200, endFreq: 720, duration: 0.42, peakGain: 0.07 });
    playChimeNotes(
      ctx,
      [
        { f: 783.99, t: 0.04, d: 0.3 },
        { f: 587.33, t: 0.14, d: 0.35 },
        { f: 440.0, t: 0.26, d: 0.38 }
      ],
      0.065
    );
  } catch {
    // ignore
  }
}

/** 6. Golden radial light burst blooming from the center of the photo */
export function playGoldenBurstSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 600, endFreq: 3200, duration: 0.62, peakGain: 0.085 });
    playChimeNotes(
      ctx,
      [
        { f: 523.25, t: 0.0, d: 0.45 },
        { f: 659.25, t: 0.06, d: 0.48 },
        { f: 783.99, t: 0.12, d: 0.55 },
        { f: 1046.5, t: 0.18, d: 0.65 },
        { f: 1318.5, t: 0.25, d: 0.85 }
      ],
      0.08
    );
  } catch {
    // ignore
  }
}

/** Shimmering fairy-tale magic chime for umbrella, cable car, carousel & save feedback */
export function playMagicChime() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playChimeNotes(
      ctx,
      [
        { f: 659.25, t: 0.0, d: 0.36 },
        { f: 880.0, t: 0.06, d: 0.42 },
        { f: 1174.66, t: 0.12, d: 0.48 },
        { f: 1567.98, t: 0.18, d: 0.65 }
      ],
      0.065
    );
  } catch {
    // ignore
  }
}
export function playPhotoReturnSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 1450, endFreq: 420, duration: 0.46, peakGain: 0.055 });
    playChimeNotes(
      ctx,
      [
        { f: 880.0, t: 0.02, d: 0.34 },
        { f: 659.25, t: 0.12, d: 0.42 },
        { f: 523.25, t: 0.22, d: 0.55 }
      ],
      0.07
    );
  } catch {
    // ignore
  }
}


// =========================================================================
// TOWN AMBIENCE SOUNDSCAPE: Gentle Christmas Music Box + Falling Snow + Soft Wind Breeze
// =========================================================================
class TownAmbienceEngine {
  constructor() {
    this.active = false;
    this.masterGain = null;
    this.windSrc = null;
    this.snowSrc = null;
    this.windLfo = null;
    this.musicTimer = null;
    this.stepIdx = 0;
  }

  start() {
    if (this.active) return true;
    try {
      const ctx = getPhotoSfxCtx();
      if (!ctx) return false;
      this.active = true;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 1.2);
      master.connect(ctx.destination);
      this.masterGain = master;

      // 1. Soft Looping Noise Buffer (reused for both gentle wind & crystalline snow shimmer)
      const bufLen = ctx.sampleRate * 4;
      const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufLen; i++) {
        const white = Math.random() * 2 - 1;
        // Pinkish smooth winter air texture
        lastOut = (lastOut + 0.04 * white) / 1.04;
        data[i] = lastOut * 2.4;
      }

      // 2. Gentle Winter Wind Breeze (微微的风声 — slowly undulating low-pass filter!)
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = noiseBuf;
      windSrc.loop = true;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 260;
      windFilter.Q.value = 1.6;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.085;

      const windLfo = ctx.createOscillator();
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.14; // Slow 7-second natural winter breeze swell
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = 125;
      windLfo.connect(lfoDepth);
      lfoDepth.connect(windFilter.frequency);
      windLfo.start();

      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);
      windSrc.start();
      this.windSrc = windSrc;
      this.windLfo = windLfo;

      // 3. Soft Falling Snow Shimmer (落雪沙沙轻响 — delicate high-band rustle)
      const snowSrc = ctx.createBufferSource();
      snowSrc.buffer = noiseBuf;
      snowSrc.loop = true;
      const snowFilter = ctx.createBiquadFilter();
      snowFilter.type = 'highpass';
      snowFilter.frequency.value = 3400;
      const snowGain = ctx.createGain();
      snowGain.gain.value = 0.018;
      snowSrc.connect(snowFilter);
      snowFilter.connect(snowGain);
      snowGain.connect(master);
      snowSrc.start();
      this.snowSrc = snowSrc;

      // 4. Dreamy Christmas Celesta / Music Box Melody (柔和圣诞八音盒背景音乐)
      const melody = [
        523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33,
        523.25, 587.33, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25,
        783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25
      ];
      const bass = [261.63, 220.0, 174.61, 196.0];

      const playNote = () => {
        if (!this.active || !this.masterGain) return;
        const now = ctx.currentTime;
        const freq = melody[this.stepIdx % melody.length];
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        overtone.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        overtone.frequency.setValueAtTime(freq * 2, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.048, now + 0.035);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

        const ovGain = ctx.createGain();
        ovGain.gain.value = 0.12;
        osc.connect(env);
        overtone.connect(ovGain);
        ovGain.connect(env);
        env.connect(master);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 1.7);
        overtone.stop(now + 1.7);

        // Soft warm pad bass every 4 beats
        if (this.stepIdx % 4 === 0) {
          const bFreq = bass[Math.floor(this.stepIdx / 4) % bass.length];
          const bOsc = ctx.createOscillator();
          const bEnv = ctx.createGain();
          bOsc.type = 'sine';
          bOsc.frequency.setValueAtTime(bFreq, now);
          bEnv.gain.setValueAtTime(0.0001, now);
          bEnv.gain.linearRampToValueAtTime(0.032, now + 0.25);
          bEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
          bOsc.connect(bEnv);
          bEnv.connect(master);
          bOsc.start(now);
          bOsc.stop(now + 2.85);
        }

        this.stepIdx += 1;
      };

      playNote();
      this.musicTimer = window.setInterval(playNote, 760);
      return true;
    } catch {
      this.active = false;
      return false;
    }
  }

  stop() {
    this.active = false;
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    try { this.windSrc?.stop(); } catch { /* ignore */ }
    try { this.snowSrc?.stop(); } catch { /* ignore */ }
    try { this.windLfo?.stop(); } catch { /* ignore */ }
    try { this.masterGain?.disconnect(); } catch { /* ignore */ }
    this.windSrc = null;
    this.snowSrc = null;
    this.windLfo = null;
    this.masterGain = null;
  }

  toggle() {
    if (this.active) {
      this.stop();
      return false;
    }
    return this.start();
  }

  isPlaying() {
    return this.active;
  }
}

export const townAmbienceAudio = new TownAmbienceEngine();


/** 7. Gift Box Unwrapping Sound (crisp wrapping-paper tear/rustle + sparkling surprise chime!) */
export function playGiftUnwrapSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 1600, endFreq: 4200, duration: 0.28, peakGain: 0.085 });
    playChimeNotes(
      ctx,
      [
        { f: 659.25, t: 0.1, d: 0.28 },
        { f: 880.0, t: 0.17, d: 0.34 },
        { f: 1174.66, t: 0.24, d: 0.42 },
        { f: 1567.98, t: 0.32, d: 0.55 }
      ],
      0.085
    );
  } catch {
    // ignore
  }
}

/** 8. Wooden Door Open Sound (latch click + warm oak door creak & swing!) */
export function playDoorOpenSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Crisp brass latch click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(920, now);
    clickOsc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
    clickGain.gain.setValueAtTime(0.11, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.07);

    // 2. Warm wooden hinge creak sweep
    const creakOsc = ctx.createOscillator();
    const creakFilter = ctx.createBiquadFilter();
    const creakGain = ctx.createGain();
    creakOsc.type = 'sawtooth';
    creakOsc.frequency.setValueAtTime(145, now + 0.05);
    creakOsc.frequency.linearRampToValueAtTime(218, now + 0.24);
    creakOsc.frequency.linearRampToValueAtTime(172, now + 0.46);
    creakFilter.type = 'bandpass';
    creakFilter.frequency.value = 540;
    creakFilter.Q.value = 3.2;
    creakGain.gain.setValueAtTime(0.0001, now + 0.05);
    creakGain.gain.linearRampToValueAtTime(0.055, now + 0.16);
    creakGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

    creakOsc.connect(creakFilter);
    creakFilter.connect(creakGain);
    creakGain.connect(ctx.destination);
    creakOsc.start(now + 0.05);
    creakOsc.stop(now + 0.54);
  } catch {
    // ignore
  }
}

/**
 * Reindeer joyful bugle call + shimmering sleigh bells + Santa's iconic "Ho! Ho! Ho! (吼吼吼)"!
 */
export function playSantaReindeerHoHoHo() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Lively Reindeer Bugle Call (warm nasal formant glide 320Hz -> 560Hz -> 295Hz)
    const deerOsc = ctx.createOscillator();
    const deerVib = ctx.createOscillator();
    const deerVibGain = ctx.createGain();
    const deerFormant = ctx.createBiquadFilter();
    const deerGain = ctx.createGain();

    deerOsc.type = 'sawtooth';
    deerOsc.frequency.setValueAtTime(320, now);
    deerOsc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
    deerOsc.frequency.exponentialRampToValueAtTime(295, now + 0.42);

    deerVib.frequency.value = 18;
    deerVibGain.gain.value = 14;
    deerVib.connect(deerVibGain);
    deerVibGain.connect(deerOsc.frequency);

    deerFormant.type = 'bandpass';
    deerFormant.frequency.setValueAtTime(980, now);
    deerFormant.frequency.linearRampToValueAtTime(1320, now + 0.16);
    deerFormant.frequency.linearRampToValueAtTime(760, now + 0.42);
    deerFormant.Q.value = 2.6;

    deerGain.gain.setValueAtTime(0.0001, now);
    deerGain.gain.linearRampToValueAtTime(0.12, now + 0.06);
    deerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);

    deerOsc.connect(deerFormant);
    deerFormant.connect(deerGain);
    deerGain.connect(ctx.destination);
    deerOsc.start(now);
    deerVib.start(now);
    deerOsc.stop(now + 0.48);
    deerVib.stop(now + 0.48);

    // 2. Crisp Sleigh Bell Jingles
    playChimeNotes(
      ctx,
      [
        { f: 1567.98, t: 0.08, d: 0.22 },
        { f: 2093.0, t: 0.14, d: 0.24 },
        { f: 1760.0, t: 0.22, d: 0.22 },
        { f: 2349.32, t: 0.3, d: 0.28 },
        { f: 2093.0, t: 0.42, d: 0.35 }
      ],
      0.06
    );

    // 3. Santa's Iconic Jolly Deep "Ho! Ho! Ho!" (3 booming formant-shaped bass-baritone bursts!)
    const hos = [
      { start: 0.52, f0: 132, f1: 108, dur: 0.28 },
      { start: 0.88, f0: 124, f1: 98, dur: 0.28 },
      { start: 1.24, f0: 118, f1: 88, dur: 0.40 }
    ];
    hos.forEach(({ start, f0, f1, dur }) => {
      const t0 = now + start;
      // Breathy "H-" onset burst
      playFilteredNoiseSweep(ctx, { startFreq: 950, endFreq: 520, duration: 0.07, peakGain: 0.065, delay: start });

      // Deep chest voice oscillator routed through dual vowel-"O" formants (480Hz + 880Hz)
      const voice = ctx.createOscillator();
      voice.type = 'sawtooth';
      voice.frequency.setValueAtTime(f0, t0 + 0.03);
      voice.frequency.exponentialRampToValueAtTime(f1, t0 + dur);

      const f1Filt = ctx.createBiquadFilter();
      f1Filt.type = 'bandpass';
      f1Filt.frequency.value = 480;
      f1Filt.Q.value = 3.6;

      const f2Filt = ctx.createBiquadFilter();
      f2Filt.type = 'bandpass';
      f2Filt.frequency.value = 880;
      f2Filt.Q.value = 4.2;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0 + 0.02);
      env.gain.linearRampToValueAtTime(0.22, t0 + 0.07);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.04);

      voice.connect(f1Filt);
      voice.connect(f2Filt);
      f1Filt.connect(env);
      f2Filt.connect(env);
      env.connect(ctx.destination);

      voice.start(t0 + 0.02);
      voice.stop(t0 + dur + 0.06);
    });
  } catch {
    // ignore
  }
}

/**
 * Delicate quiet crystalline chime triggered subtly when winter breeze sways tree bells.
 */
export function playSoftWindBellChime() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx || ctx.state !== 'running') return;
    playChimeNotes(
      ctx,
      [
        { f: 1975.53, t: 0.0, d: 0.55 },
        { f: 2637.02, t: 0.14, d: 0.68 },
        { f: 2959.96, t: 0.3, d: 0.75 }
      ],
      0.036
    );
  } catch {
    // ignore
  }
}

/**
 * Crisp tactile mechanical typewriter keystroke click for the Typewriter Night-Town page.
 */
export function playTypewriterKeyClick() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Crisp mechanical clack transient
    playFilteredNoiseSweep(ctx, { startFreq: 2800, endFreq: 950, duration: 0.032, peakGain: 0.055, delay: 0 });

    const thud = ctx.createOscillator();
    const env = ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(240 + Math.random() * 45, now);
    thud.frequency.exponentialRampToValueAtTime(95, now + 0.038);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.048, now + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    thud.connect(env);
    env.connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.05);
  } catch {
    // ignore
  }
}

/**
 * Crisp two-stage DSLR/mirrorless mechanical camera shutter click + subtle mirror return.
 */
export function playCameraShutterSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Stage 1: Crisp metallic front-curtain release
    playFilteredNoiseSweep(ctx, { startFreq: 3800, endFreq: 1100, duration: 0.036, peakGain: 0.085, delay: 0 });
    const click1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    click1.type = 'triangle';
    click1.frequency.setValueAtTime(520, now);
    click1.frequency.exponentialRampToValueAtTime(160, now + 0.028);
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(0.065, now + 0.004);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    click1.connect(g1);
    g1.connect(ctx.destination);
    click1.start(now);
    click1.stop(now + 0.04);

    // Stage 2: Rear-curtain snap 65ms later
    playFilteredNoiseSweep(ctx, { startFreq: 2900, endFreq: 850, duration: 0.03, peakGain: 0.06, delay: 0.065 });
    const click2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    click2.type = 'sine';
    click2.frequency.setValueAtTime(340, now + 0.065);
    click2.frequency.exponentialRampToValueAtTime(110, now + 0.095);
    g2.gain.setValueAtTime(0.0001, now + 0.065);
    g2.gain.linearRampToValueAtTime(0.048, now + 0.07);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    click2.connect(g2);
    g2.connect(ctx.destination);
    click2.start(now + 0.065);
    click2.stop(now + 0.105);
  } catch {
    // ignore
  }
}

/**
 * Tactile parchment page-turn swoosh + gentle cardboard pop-up crisp snap.
 */
export function playPageFlipSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Soft paper slide swoosh
    playFilteredNoiseSweep(ctx, { startFreq: 900, endFreq: 2600, duration: 0.14, peakGain: 0.068, delay: 0 });
    // Paper settling flutter
    playFilteredNoiseSweep(ctx, { startFreq: 2100, endFreq: 750, duration: 0.09, peakGain: 0.045, delay: 0.13 });

    const snap = ctx.createOscillator();
    const g = ctx.createGain();
    snap.type = 'triangle';
    snap.frequency.setValueAtTime(190, now + 0.14);
    snap.frequency.exponentialRampToValueAtTime(75, now + 0.21);
    g.gain.setValueAtTime(0.0001, now + 0.14);
    g.gain.linearRampToValueAtTime(0.036, now + 0.148);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    snap.connect(g);
    g.connect(ctx.destination);
    snap.start(now + 0.14);
    snap.stop(now + 0.23);
  } catch {
    // ignore
  }
}
