import {AmbientTrackId, AudioSynthPreset, SoundLabState} from '../types/music';
import {MUSIC_GENRES} from '../data/musicGenres';

const SAMPLE_RATE = 22050;

function encodePcmWavDataUri(samples: Float32Array, sampleRate = SAMPLE_RATE): string {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-0.96, Math.min(0.96, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? Math.floor(s * 32768) : Math.floor(s * 32767), true);
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

function addNote(
  buf: Float32Array,
  startSec: number,
  durSec: number,
  freq: number,
  amp: number,
  timbre: 'piano' | 'pluck' | 'bass' | 'gamelan' | 'guitar' | 'pad'
) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);
  const total = buf.length;

  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % total;
    const t = i / SAMPLE_RATE;

    let env = 1;
    if (timbre === 'pad') {
      const attack = Math.min(1, t / 0.35);
      const release = Math.min(1, (durSec - t) / 0.45);
      env = attack * Math.max(0, release);
    } else if (timbre === 'pluck' || timbre === 'guitar') {
      env = Math.min(1, t / 0.008) * Math.exp(-t * 5.2);
    } else if (timbre === 'gamelan') {
      env = Math.min(1, t / 0.006) * Math.exp(-t * 2.4);
    } else if (timbre === 'bass') {
      env = Math.min(1, t / 0.015) * Math.exp(-t * 2.8);
    } else {
      env = Math.min(1, t / 0.014) * Math.exp(-t * 3.1);
    }

    let wave = 0;
    const w = 2 * Math.PI * freq * t;
    if (timbre === 'piano') {
      wave = Math.sin(w) * 0.72 + Math.sin(w * 2) * 0.22 + Math.sin(w * 3) * 0.06;
    } else if (timbre === 'gamelan') {
      wave =
        Math.sin(w) * 0.65 +
        Math.sin(w * 1.004) * 0.25 +
        Math.sin(w * 2.0) * 0.14;
    } else if (timbre === 'guitar') {
      const raw = Math.sin(w) + 0.45 * Math.sin(w * 2) + 0.25 * Math.sin(w * 3);
      wave = Math.tanh(raw * 1.35) * 0.75;
    } else if (timbre === 'bass') {
      wave = Math.sin(w) * 0.85 + Math.sin(w * 2) * 0.15;
    } else if (timbre === 'pluck') {
      wave = Math.sin(w) * 0.6 + Math.sin(w * 2) * 0.28 + Math.sin(w * 4) * 0.12;
    } else {
      wave = Math.sin(w) * 0.8 + Math.sin(w * 1.5) * 0.12;
    }

    buf[idx] += wave * amp * env;
  }
}

function addDrum(buf: Float32Array, startSec: number, kind: 'kick' | 'snare' | 'hat', amp: number) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const total = buf.length;

  if (kind === 'kick') {
    const len = Math.floor(0.18 * SAMPLE_RATE);
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const freq = 135 * Math.exp(-t * 18) + 42;
      const env = Math.exp(-t * 14);
      buf[(startIdx + i) % total] += Math.sin(2 * Math.PI * freq * t) * amp * env;
    }
  } else if (kind === 'snare') {
    const len = Math.floor(0.12 * SAMPLE_RATE);
    let seed = (startIdx * 1103515245 + 12345) & 0x7fffffff;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const noise = (seed / 0x7fffffff) * 2 - 1;
      const body = Math.sin(2 * Math.PI * 190 * t) * 0.4;
      const env = Math.exp(-t * 24);
      buf[(startIdx + i) % total] += (noise * 0.6 + body) * amp * env;
    }
  } else {
    const len = Math.floor(0.045 * SAMPLE_RATE);
    let seed = (startIdx * 48271 + 7) & 0x7fffffff;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      seed = (seed * 48271) & 0x7fffffff;
      const noise = (seed / 0x7fffffff) * 2 - 1;
      const env = Math.exp(-t * 55);
      buf[(startIdx + i) % total] += noise * amp * env;
    }
  }
}

function addRainLayer(buf: Float32Array, amp: number) {
  let b0 = 0;
  let b1 = 0;
  let seed = 1337;
  for (let i = 0; i < buf.length; i++) {
    seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
    const white = (seed / 0x7fffffff) * 2 - 1;
    b0 = 0.985 * b0 + white * 0.04;
    b1 = 0.92 * b1 + white * 0.08;
    buf[i] += (b0 + b1) * amp;
  }
}

function renderPresetToWavUri(preset: AudioSynthPreset, layers = {melody: true, bass: true, rhythm: true, rain: Boolean(preset.ambienceRain)}, customBpm?: number): string {
  const bpm = customBpm || preset.bpm;
  const stepDur = 60 / bpm / 2; // eighth note
  const numSteps = 16; // 4 bars of 4 eighth notes = clean seamless loop
  const totalSec = numSteps * stepDur;
  const buf = new Float32Array(Math.floor(totalSec * SAMPLE_RATE));

  if (layers.rain) {
    addRainLayer(buf, 0.09);
  }

  for (let s = 0; s < numSteps; s++) {
    const t = s * stepDur;
    const barIdx = Math.floor(s / 4) % preset.chordIntervals.length;
    const beatInBar = s % 4;
    const chord = preset.chordIntervals[barIdx];
    const bassFreq = preset.bassPattern[barIdx];
    const melFreq = preset.scale[(s + barIdx) % preset.scale.length];

    if (preset.rhythmType === 'reggae') {
      if (layers.bass && beatInBar === 0) {
        addNote(buf, t, stepDur * 1.8, bassFreq, 0.34, 'bass');
      }
      if (layers.melody && (beatInBar === 1 || beatInBar === 3)) {
        chord.forEach((f) => addNote(buf, t, 0.16, f, 0.14, 'pluck'));
      }
      if (layers.rhythm) {
        if (beatInBar === 0) addDrum(buf, t, 'kick', 0.32);
        if (beatInBar === 2) addDrum(buf, t, 'snare', 0.2);
      }
    } else if (preset.rhythmType === 'nusantara') {
      if (layers.melody) {
        const gNote = preset.scale[(s * 2 + barIdx) % preset.scale.length];
        addNote(buf, t, stepDur * 1.7, gNote, 0.24, 'gamelan');
      }
      if (layers.bass && s % 8 === 0) {
        addNote(buf, t, stepDur * 4, bassFreq * 0.75, 0.32, 'gamelan');
      }
      if (layers.rhythm && beatInBar === 2) {
        addDrum(buf, t, 'snare', 0.14);
      }
    } else if (preset.rhythmType === 'klasik') {
      if (layers.melody) {
        const arp = chord[beatInBar % chord.length];
        addNote(buf, t, stepDur * 1.4, arp, 0.24, 'piano');
      }
      if (layers.bass && beatInBar === 0) {
        addNote(buf, t, stepDur * 2.5, bassFreq, 0.26, 'bass');
      }
    } else if (preset.rhythmType === 'rock') {
      if (layers.melody) {
        chord.slice(0, 2).forEach((f) => addNote(buf, t, stepDur * 0.9, f, 0.16, 'guitar'));
      }
      if (layers.bass) {
        addNote(buf, t, stepDur * 0.9, bassFreq, 0.28, 'bass');
      }
      if (layers.rhythm) {
        if (beatInBar === 0 || beatInBar === 2) addDrum(buf, t, 'kick', 0.35);
        else addDrum(buf, t, 'snare', 0.24);
        addDrum(buf, t, 'hat', 0.1);
      }
    } else if (preset.rhythmType === 'hiphop') {
      if (layers.bass && (beatInBar === 0 || beatInBar === 3)) {
        addNote(buf, t, stepDur * 1.4, bassFreq, 0.34, 'bass');
      }
      if (layers.melody && beatInBar === 2) {
        chord.forEach((f) => addNote(buf, t, 0.28, f, 0.13, 'piano'));
      }
      if (layers.rhythm) {
        if (beatInBar === 0) addDrum(buf, t, 'kick', 0.42);
        if (beatInBar === 2) addDrum(buf, t, 'snare', 0.3);
        addDrum(buf, t, 'hat', 0.11);
      }
    } else if (preset.rhythmType === 'jazz') {
      if (layers.bass && (beatInBar === 0 || beatInBar === 2)) {
        addNote(buf, t, stepDur * 1.5, bassFreq * (beatInBar === 2 ? 1.12 : 1), 0.3, 'bass');
      }
      if (layers.melody) {
        if (beatInBar === 0 || beatInBar === 3) {
          chord.forEach((f) => addNote(buf, t, 0.35, f, 0.11, 'piano'));
        }
        if (beatInBar === 1) {
          addNote(buf, t, stepDur * 1.2, melFreq, 0.18, 'piano');
        }
      }
      if (layers.rhythm) {
        addDrum(buf, t, 'hat', 0.12);
      }
    } else {
      // Lo-Fi & Pop
      if (layers.melody) {
        if (beatInBar === 0) {
          chord.forEach((f) => addNote(buf, t, stepDur * 2.8, f, 0.12, 'piano'));
        }
        if (beatInBar % 2 === 1) {
          addNote(buf, t, stepDur * 1.2, melFreq, 0.19, 'piano');
        }
      }
      if (layers.bass && (beatInBar === 0 || beatInBar === 2)) {
        addNote(buf, t, stepDur * 1.6, bassFreq, 0.28, 'bass');
      }
      if (layers.rhythm) {
        if (beatInBar === 0) addDrum(buf, t, 'kick', 0.32);
        if (beatInBar === 2) addDrum(buf, t, 'snare', 0.19);
        if (s % 2 === 1) addDrum(buf, t, 'hat', 0.09);
      }
    }
  }

  return encodePcmWavDataUri(buf);
}

function renderAmbientToWavUri(trackId: AmbientTrackId): string {
  const durationSec = 8;
  const buf = new Float32Array(durationSec * SAMPLE_RATE);

  const lofiChords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 349.23],
  ];
  const pentNotes = [261.63, 293.66, 349.23, 392.0, 466.16, 523.25];

  if (trackId === 'hujan-lofi') {
    addRainLayer(buf, 0.16);
    lofiChords.forEach((chord, idx) => {
      chord.forEach((f) => addNote(buf, idx * 2, 2.2, f, 0.12, 'pad'));
    });
  } else if (trackId === 'angklung-pagi') {
    addRainLayer(buf, 0.07);
    for (let i = 0; i < 8; i++) {
      const f = pentNotes[i % pentNotes.length];
      addNote(buf, i * 1.0, 1.4, f, 0.22, 'gamelan');
    }
  } else {
    lofiChords.forEach((chord, idx) => {
      chord.forEach((f) => addNote(buf, idx * 2, 2.3, f * 0.75, 0.14, 'pad'));
    });
  }

  return encodePcmWavDataUri(buf);
}

class CalmAudioEngine {
  private previewAudio: HTMLAudioElement | null = null;
  private ambientAudio: HTMLAudioElement | null = null;
  private stepTimer: number | null = null;
  private step = 0;
  private activePreviewId: string | null = null;
  private activeAmbientTrack: AmbientTrackId | null = null;
  private ambientVolume = 0.65;

  private wavCache = new Map<string, string>();
  private ambientCache = new Map<AmbientTrackId, string>();
  private onErrorCallback: ((message: string) => void) | null = null;

  public setOnError(cb: (message: string) => void) {
    this.onErrorCallback = cb;
  }

  public unlockSync() {
    if (typeof window === 'undefined') return;
    if (!this.previewAudio) {
      this.previewAudio = new Audio();
      this.previewAudio.loop = true;
      this.previewAudio.volume = 0.85;
    }
    if (!this.ambientAudio) {
      this.ambientAudio = new Audio();
      this.ambientAudio.loop = true;
      this.ambientAudio.volume = this.ambientVolume;
    }
  }

  private playAudioElement(el: HTMLAudioElement, uri: string, volume: number) {
    el.pause();
    el.src = uri;
    el.loop = true;
    el.volume = volume;
    el.currentTime = 0;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.onErrorCallback?.(
          'Browser menahan suara otomatis. Klik tombol Putar sekali lagi untuk mendengarkan.'
        );
      });
    }
  }

  public startGenrePreview(
    id: string,
    preset: AudioSynthPreset,
    onStep?: (step: number) => void
  ) {
    this.stopPreview();
    this.unlockSync();
    this.activePreviewId = id;
    this.step = 0;

    let uri = this.wavCache.get(id);
    if (!uri) {
      uri = renderPresetToWavUri(preset);
      this.wavCache.set(id, uri);
    }

    if (this.previewAudio) {
      this.playAudioElement(this.previewAudio, uri, 0.85);
    }

    if (onStep) {
      const stepMs = (60 / preset.bpm / 2) * 1000;
      onStep(0);
      this.stepTimer = window.setInterval(() => {
        this.step = (this.step + 1) % 32;
        onStep(this.step);
      }, stepMs);
    }
  }

  public startSoundLab(state: SoundLabState, onStep?: (step: number) => void) {
    this.stopPreview();
    this.unlockSync();
    this.activePreviewId = 'sound-lab';
    this.step = 0;

    const genre = MUSIC_GENRES.find((g) => g.id === state.presetGenreId) || MUSIC_GENRES[0];
    const uri = renderPresetToWavUri(genre.audioPreset, state.layers, state.bpm);

    if (this.previewAudio) {
      this.playAudioElement(this.previewAudio, uri, 0.85);
    }

    if (onStep) {
      const stepMs = (60 / state.bpm / 2) * 1000;
      onStep(0);
      this.stepTimer = window.setInterval(() => {
        this.step = (this.step + 1) % 32;
        onStep(this.step);
      }, stepMs);
    }
  }

  public updateSoundLab(state: SoundLabState, onStep?: (step: number) => void) {
    if (this.activePreviewId !== 'sound-lab') return;
    this.startSoundLab(state, onStep);
  }

  public stopPreview() {
    this.activePreviewId = null;
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.previewAudio) {
      this.previewAudio.pause();
    }
  }

  public getActivePreviewId(): string | null {
    return this.activePreviewId;
  }

  public startAmbient(trackId: AmbientTrackId) {
    this.stopAmbient();
    this.unlockSync();
    this.activeAmbientTrack = trackId;

    let uri = this.ambientCache.get(trackId);
    if (!uri) {
      uri = renderAmbientToWavUri(trackId);
      this.ambientCache.set(trackId, uri);
    }

    if (this.ambientAudio) {
      this.playAudioElement(this.ambientAudio, uri, this.ambientVolume);
    }
  }

  public setAmbientVolume(val: number) {
    this.ambientVolume = Math.max(0.05, Math.min(1, val));
    if (this.ambientAudio) {
      this.ambientAudio.volume = this.ambientVolume;
    }
  }

  public stopAmbient() {
    this.activeAmbientTrack = null;
    if (this.ambientAudio) {
      this.ambientAudio.pause();
    }
  }
}

export const audioEngine = new CalmAudioEngine();
