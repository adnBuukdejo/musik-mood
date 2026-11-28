import {AmbientTrackId, AudioSynthPreset, SoundLabState} from '../types/music';
import {MUSIC_GENRES} from '../data/musicGenres';

class CalmAudioEngine {
  private ctx: AudioContext | null = null;
  private loopTimer: number | null = null;
  private step = 0;
  private isPreviewPlaying = false;
  private activePreviewId: string | null = null;

  private ambientTimer: number | null = null;
  private ambientGain: GainNode | null = null;
  private ambientNoiseSource: AudioBufferSourceNode | null = null;
  private activeAmbientTrack: AmbientTrackId | null = null;
  private ambientVolume = 0.35;

  private onStepCallback: ((step: number) => void) | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    waveform: OscillatorType,
    volume: number,
    delaySec = 0,
    filterFreq = 1600
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = waveform;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.03);
  }

  private playSoftPercussion(kind: 'kick' | 'hat' | 'rim', volume = 0.09) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === 'kick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (kind === 'hat') {
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(5200, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(volume * 0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } else {
      this.playTone(620, 0.06, 'triangle', volume * 0.45, 0, 1200);
    }
  }

  public startGenrePreview(
    id: string,
    preset: AudioSynthPreset,
    onStep?: (step: number) => void
  ) {
    this.stopPreview();
    this.ensureContext();
    this.isPreviewPlaying = true;
    this.activePreviewId = id;
    this.step = 0;
    this.onStepCallback = onStep || null;

    const stepMs = (60 / preset.bpm / 2) * 1000;

    const tick = () => {
      if (!this.isPreviewPlaying) return;
      const s = this.step;
      const barIdx = Math.floor(s / 4) % preset.chordIntervals.length;
      const beatInBar = s % 4;

      const chord = preset.chordIntervals[barIdx];
      const bassNote = preset.bassPattern[barIdx];

      if (preset.rhythmType === 'reggae') {
        if (beatInBar === 0) {
          this.playTone(bassNote, 0.45, 'sine', 0.13, 0, 500);
          this.playSoftPercussion('kick', 0.08);
        }
        if (beatInBar === 1 || beatInBar === 3) {
          chord.forEach((f) => this.playTone(f, 0.14, 'triangle', 0.055, 0, 1600));
        }
        if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.06);
        }
      } else if (preset.rhythmType === 'nusantara') {
        const pent = preset.scale;
        const note = pent[(s * 2 + barIdx) % pent.length];
        this.playTone(note, 0.65, 'sine', 0.11, 0, 2200);
        this.playTone(note * 2, 0.3, 'sine', 0.03, 0.01, 2800);
        if (s % 8 === 0) {
          this.playTone(bassNote * 0.75, 1.3, 'sine', 0.14, 0, 350);
        }
      } else if (preset.rhythmType === 'klasik') {
        const arpNote = chord[beatInBar % chord.length];
        this.playTone(arpNote, 0.45, 'sine', 0.09, 0, 1900);
        if (beatInBar === 0) {
          this.playTone(bassNote, 0.7, 'triangle', 0.09, 0, 700);
        }
      } else if (preset.rhythmType === 'lofi') {
        if (beatInBar === 0) {
          chord.forEach((f) => this.playTone(f, 0.95, 'sine', 0.042, 0, 950));
          this.playTone(bassNote, 0.7, 'sine', 0.1, 0, 420);
          this.playSoftPercussion('kick', 0.075);
        } else if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.05);
        }
        if (s % 2 === 1) {
          this.playSoftPercussion('hat', 0.04);
        }
      } else if (preset.rhythmType === 'jazz') {
        if (beatInBar === 0 || beatInBar === 2) {
          this.playTone(bassNote * (beatInBar === 2 ? 1.12 : 1), 0.4, 'triangle', 0.11, 0, 600);
        }
        if (beatInBar === 0 || beatInBar === 3) {
          chord.forEach((f) => this.playTone(f, 0.35, 'triangle', 0.04, 0, 1400));
        }
        this.playSoftPercussion('hat', 0.045);
      } else if (preset.rhythmType === 'hiphop') {
        if (beatInBar === 0) {
          this.playSoftPercussion('kick', 0.12);
          this.playTone(bassNote, 0.5, 'sine', 0.14, 0, 450);
        }
        if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.08);
          chord.forEach((f) => this.playTone(f, 0.25, 'triangle', 0.045, 0, 1300));
        }
        this.playSoftPercussion('hat', 0.045);
      } else if (preset.rhythmType === 'rock') {
        if (beatInBar === 0 || beatInBar === 2) {
          this.playSoftPercussion('kick', 0.1);
        } else {
          this.playSoftPercussion('rim', 0.07);
        }
        this.playTone(chord[beatInBar % chord.length], 0.22, 'sawtooth', 0.042, 0, 1150);
        this.playTone(bassNote, 0.25, 'triangle', 0.09, 0, 500);
      } else {
        // Pop
        if (beatInBar === 0) {
          chord.forEach((f) => this.playTone(f, 0.5, 'triangle', 0.045, 0, 1600));
          this.playTone(bassNote, 0.45, 'sine', 0.1, 0, 520);
          this.playSoftPercussion('kick', 0.085);
        }
        if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.06);
        }
        const mel = preset.scale[(s + barIdx) % preset.scale.length];
        if (beatInBar % 2 === 1) {
          this.playTone(mel, 0.24, 'triangle', 0.065, 0, 1800);
        }
      }

      this.onStepCallback?.(s);
      this.step = (s + 1) % 32;
    };

    tick();
    this.loopTimer = window.setInterval(tick, stepMs);
  }

  public startSoundLab(state: SoundLabState, onStep?: (step: number) => void) {
    const genre = MUSIC_GENRES.find((g) => g.id === state.presetGenreId) || MUSIC_GENRES[0];
    const preset = genre.audioPreset;
    this.stopPreview();
    this.ensureContext();
    this.isPreviewPlaying = true;
    this.activePreviewId = 'sound-lab';
    this.step = 0;
    this.onStepCallback = onStep || null;

    const stepMs = (60 / state.bpm / 2) * 1000;

    const tick = () => {
      if (!this.isPreviewPlaying) return;
      const s = this.step;
      const barIdx = Math.floor(s / 4) % preset.chordIntervals.length;
      const beatInBar = s % 4;
      const chord = preset.chordIntervals[barIdx];
      const bassNote = preset.bassPattern[barIdx];

      if (state.layers.melody) {
        const mel = preset.scale[(s + barIdx) % preset.scale.length];
        if (beatInBar === 0) {
          chord.forEach((f) => this.playTone(f, 0.55, 'triangle', 0.038, 0, 1450));
        }
        this.playTone(mel, 0.3, preset.waveform === 'sawtooth' ? 'triangle' : preset.waveform, 0.065, 0, 1700);
      }

      if (state.layers.bass && (beatInBar === 0 || beatInBar === 2)) {
        this.playTone(bassNote, 0.45, 'sine', 0.11, 0, 480);
      }

      if (state.layers.rhythm) {
        if (beatInBar === 0) this.playSoftPercussion('kick', 0.085);
        if (beatInBar === 2) this.playSoftPercussion('rim', 0.06);
        this.playSoftPercussion('hat', 0.035);
      }

      if (state.layers.rain && s % 2 === 0) {
        this.playSoftRainTick(0.028);
      }

      this.onStepCallback?.(s);
      this.step = (s + 1) % 32;
    };

    tick();
    this.loopTimer = window.setInterval(tick, stepMs);
  }

  private playSoftRainTick(volume: number) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.35);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.setValueAtTime(0.6, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.08);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.34);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  public stopPreview() {
    this.isPreviewPlaying = false;
    this.activePreviewId = null;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public getActivePreviewId(): string | null {
    return this.activePreviewId;
  }

  // Calming background ambient tracks for rest & reading
  public startAmbient(trackId: AmbientTrackId) {
    this.stopAmbient();
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.activeAmbientTrack = trackId;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.ambientVolume, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.ambientGain = masterGain;

    // Gentle pink-like rain/wind texture
    if (trackId === 'hujan-lofi' || trackId === 'angklung-pagi') {
      const length = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2) * 0.14;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(trackId === 'hujan-lofi' ? 950 : 650, ctx.currentTime);

      const rainGain = ctx.createGain();
      rainGain.gain.setValueAtTime(trackId === 'hujan-lofi' ? 0.35 : 0.18, ctx.currentTime);

      src.connect(filter);
      filter.connect(rainGain);
      rainGain.connect(masterGain);
      src.start();
      this.ambientNoiseSource = src;
    }

    let ambientStep = 0;
    const lofiChords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
    ];
    const pentNotes = [261.63, 293.66, 349.23, 392.0, 466.16, 523.25];

    const playAmbientStep = () => {
      if (!this.activeAmbientTrack || !this.ctx || !this.ambientGain) return;
      const now = this.ctx.currentTime;

      const playPadNote = (freq: number, dur: number, vol: number) => {
        if (!this.ctx || !this.ambientGain) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol, now + 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g);
        g.connect(this.ambientGain);
        osc.start(now);
        osc.stop(now + dur + 0.1);
      };

      if (trackId === 'hujan-lofi') {
        const chord = lofiChords[ambientStep % lofiChords.length];
        chord.forEach((f) => playPadNote(f, 3.2, 0.08));
      } else if (trackId === 'angklung-pagi') {
        const n1 = pentNotes[ambientStep % pentNotes.length];
        const n2 = pentNotes[(ambientStep + 2) % pentNotes.length];
        playPadNote(n1, 2.4, 0.11);
        window.setTimeout(() => {
          if (this.activeAmbientTrack === 'angklung-pagi') {
            playPadNote(n2, 2.2, 0.08);
          }
        }, 700);
      } else {
        const chord = lofiChords[ambientStep % lofiChords.length];
        chord.forEach((f) => playPadNote(f * 0.75, 4.0, 0.09));
      }

      ambientStep++;
    };

    playAmbientStep();
    this.ambientTimer = window.setInterval(playAmbientStep, trackId === 'angklung-pagi' ? 2400 : 3400);
  }

  public setAmbientVolume(val: number) {
    this.ambientVolume = Math.max(0.05, Math.min(0.8, val));
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(this.ambientVolume, this.ctx.currentTime, 0.1);
    }
  }

  public stopAmbient() {
    this.activeAmbientTrack = null;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.ambientNoiseSource) {
      try {
        this.ambientNoiseSource.stop();
      } catch {
        // Ignore already stopped source
      }
      this.ambientNoiseSource = null;
    }
    if (this.ambientGain) {
      this.ambientGain.disconnect();
      this.ambientGain = null;
    }
  }
}

export const audioEngine = new CalmAudioEngine();
