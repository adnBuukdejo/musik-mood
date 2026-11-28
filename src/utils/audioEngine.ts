import {AmbientTrackId, AudioSynthPreset, SoundLabState} from '../types/music';
import {MUSIC_GENRES} from '../data/musicGenres';

class CalmAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;

  private loopTimer: number | null = null;
  private step = 0;
  private isPreviewPlaying = false;
  private activePreviewId: string | null = null;
  private currentLabState: SoundLabState | null = null;
  private currentLabBpm = 78;

  private ambientTimer: number | null = null;
  private ambientGain: GainNode | null = null;
  private ambientNoiseSource: AudioBufferSourceNode | null = null;
  private activeAmbientTrack: AmbientTrackId | null = null;
  private ambientVolume = 0.55;

  private fallbackAudioEl: HTMLAudioElement | null = null;
  private fallbackAmbientEl: HTMLAudioElement | null = null;
  private fallbackBlobUrls: string[] = [];

  private onStepCallback: ((step: number) => void) | null = null;

  /**
   * Synchronously creates and unlocks AudioContext inside a user gesture.
   */
  public unlockSync(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (!this.compressor || !this.masterGain) {
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.15, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.9, this.ctx.currentTime);
      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    // Silent 1-sample buffer kick to unlock Safari / iOS / iframe audio
    try {
      const buffer = this.ctx.createBuffer(1, 1, 22050);
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(this.ctx.destination);
      source.start(0);
    } catch {
      // Ignore unlock errors
    }

    return this.ctx;
  }

  private getOutputNode(): AudioNode | null {
    const ctx = this.unlockSync();
    if (!ctx) return null;
    return this.masterGain || ctx.destination;
  }

  private playTone(
    freq: number,
    durationSec: number,
    waveform: OscillatorType,
    volume: number,
    delaySec = 0,
    filterFreq = 2600,
    detuneCents = 0
  ) {
    const ctx = this.ctx;
    const out = this.getOutputNode();
    if (!ctx || !out || ctx.state !== 'running') return;

    const now = ctx.currentTime + delaySec + 0.015;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = waveform;
    osc.frequency.setValueAtTime(freq, now);
    if (detuneCents !== 0) {
      osc.detune.setValueAtTime(detuneCents, now);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.06, durationSec));

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + durationSec + 0.04);
  }

  private playSoftPercussion(kind: 'kick' | 'hat' | 'rim', volume = 0.28) {
    const ctx = this.ctx;
    const out = this.getOutputNode();
    if (!ctx || !out || ctx.state !== 'running') return;
    const now = ctx.currentTime + 0.015;

    if (kind === 'kick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.16);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (kind === 'hat') {
      const bufferSize = Math.floor(ctx.sampleRate * 0.055);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(4400, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(volume * 0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      noise.start(now);
    } else {
      this.playTone(680, 0.075, 'triangle', volume * 0.6, 0, 2200);
    }
  }

  private playSoftRainTick(volume = 0.12) {
    const ctx = this.ctx;
    const out = this.getOutputNode();
    if (!ctx || !out || ctx.state !== 'running') return;
    const now = ctx.currentTime + 0.015;
    const bufferSize = Math.floor(ctx.sampleRate * 0.42);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.55;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(0.7, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.08);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.4);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    noise.start(now);
  }

  /**
   * Builds a genuine PCM WAV Blob URL as fallback when Web Audio is unavailable/suspended.
   */
  private createFallbackWavUrl(preset: AudioSynthPreset): string {
    const sampleRate = 22050;
    const durationSec = 4;
    const totalSamples = sampleRate * durationSec;
    const samples = new Float32Array(totalSamples);

    const stepDur = 60 / preset.bpm / 2;
    const totalSteps = Math.floor(durationSec / stepDur);

    for (let s = 0; s < totalSteps; s++) {
      const startSample = Math.floor(s * stepDur * sampleRate);
      const barIdx = Math.floor(s / 4) % preset.chordIntervals.length;
      const beatInBar = s % 4;
      const chord = preset.chordIntervals[barIdx];
      const mel = preset.scale[(s + barIdx) % preset.scale.length];
      const bass = preset.bassPattern[barIdx];

      const noteFreqs = beatInBar === 0 ? [bass, ...chord.slice(0, 2), mel] : [mel];
      const noteLenSamples = Math.floor(stepDur * 1.4 * sampleRate);

      for (let i = 0; i < noteLenSamples && startSample + i < totalSamples; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.02) * Math.exp(-t * 3.5);
        let val = 0;
        for (const f of noteFreqs) {
          val += Math.sin(2 * Math.PI * f * t) * 0.16;
        }
        samples[startSample + i] += val * env;
      }
    }

    const buffer = new ArrayBuffer(44 + totalSamples * 2);
    const view = new DataView(buffer);
    const writeStr = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + totalSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, totalSamples * 2, true);

    for (let i = 0; i < totalSamples; i++) {
      const clamped = Math.max(-0.95, Math.min(0.95, samples[i]));
      view.setInt16(44 + i * 2, Math.floor(clamped * 32767), true);
    }

    const blob = new Blob([buffer], {type: 'audio/wav'});
    const url = URL.createObjectURL(blob);
    this.fallbackBlobUrls.push(url);
    return url;
  }

  private startFallbackAudio(preset: AudioSynthPreset) {
    this.stopFallbackAudio();
    try {
      const url = this.createFallbackWavUrl(preset);
      const audio = new Audio(url);
      audio.loop = true;
      audio.volume = 0.7;
      this.fallbackAudioEl = audio;
      void audio.play().catch(() => {});
    } catch {
      // Ignore fallback failure
    }
  }

  private stopFallbackAudio() {
    if (this.fallbackAudioEl) {
      this.fallbackAudioEl.pause();
      this.fallbackAudioEl.src = '';
      this.fallbackAudioEl = null;
    }
  }

  private runWithRunningContext(presetForFallback: AudioSynthPreset, onReady: () => void) {
    const ctx = this.unlockSync();
    if (!ctx) {
      this.startFallbackAudio(presetForFallback);
      return;
    }

    if (ctx.state === 'running') {
      onReady();
      return;
    }

    void ctx
      .resume()
      .then(() => {
        if (this.ctx && this.ctx.state === 'running') {
          onReady();
        } else {
          this.startFallbackAudio(presetForFallback);
        }
      })
      .catch(() => {
        this.startFallbackAudio(presetForFallback);
      });
  }

  public startGenrePreview(
    id: string,
    preset: AudioSynthPreset,
    onStep?: (step: number) => void
  ) {
    this.stopPreview();
    const ctx = this.unlockSync();
    this.isPreviewPlaying = true;
    this.activePreviewId = id;
    this.step = 0;
    this.onStepCallback = onStep || null;

    const stepMs = (60 / preset.bpm / 2) * 1000;

    const tick = () => {
      if (!this.isPreviewPlaying || this.activePreviewId !== id) return;
      const s = this.step;
      const barIdx = Math.floor(s / 4) % preset.chordIntervals.length;
      const beatInBar = s % 4;

      const chord = preset.chordIntervals[barIdx];
      const bassNote = preset.bassPattern[barIdx];

      if (preset.rhythmType === 'reggae') {
        if (beatInBar === 0) {
          this.playTone(bassNote, 0.5, 'sine', 0.34, 0, 750);
          this.playSoftPercussion('kick', 0.25);
        }
        if (beatInBar === 1 || beatInBar === 3) {
          chord.forEach((f) => this.playTone(f, 0.16, 'triangle', 0.16, 0, 2400));
        }
        if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.2);
        }
      } else if (preset.rhythmType === 'nusantara') {
        const pent = preset.scale;
        const note = pent[(s * 2 + barIdx) % pent.length];
        this.playTone(note, 0.72, 'sine', 0.28, 0, 2800);
        this.playTone(note, 0.65, 'triangle', 0.1, 0.005, 3200, 6);
        this.playTone(note * 2, 0.35, 'sine', 0.09, 0.012, 3400);
        if (s % 8 === 0) {
          this.playTone(bassNote * 0.75, 1.4, 'sine', 0.32, 0, 550);
        }
      } else if (preset.rhythmType === 'klasik') {
        const arpNote = chord[beatInBar % chord.length];
        this.playTone(arpNote, 0.55, 'triangle', 0.24, 0, 2500);
        this.playTone(arpNote * 2, 0.32, 'sine', 0.07, 0.01, 3000);
        if (beatInBar === 0) {
          this.playTone(bassNote, 0.75, 'triangle', 0.24, 0, 950);
        }
      } else if (preset.rhythmType === 'lofi') {
        if (beatInBar === 0) {
          chord.forEach((f) => this.playTone(f, 1.0, 'triangle', 0.13, 0, 1450));
          this.playTone(bassNote, 0.75, 'sine', 0.28, 0, 650);
          this.playSoftPercussion('kick', 0.24);
        } else if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.18);
          const mel = preset.scale[(s + barIdx) % preset.scale.length];
          this.playTone(mel, 0.45, 'sine', 0.18, 0, 1800);
        }
        if (s % 2 === 1) {
          this.playSoftPercussion('hat', 0.14);
        }
        if (s % 4 === 0) {
          this.playSoftRainTick(0.09);
        }
      } else if (preset.rhythmType === 'jazz') {
        if (beatInBar === 0 || beatInBar === 2) {
          this.playTone(bassNote * (beatInBar === 2 ? 1.12 : 1), 0.45, 'triangle', 0.28, 0, 850);
        }
        if (beatInBar === 0 || beatInBar === 3) {
          chord.forEach((f) => this.playTone(f, 0.4, 'triangle', 0.13, 0, 2000));
        }
        const mel = preset.scale[(s * 3 + barIdx) % preset.scale.length];
        if (beatInBar === 1) {
          this.playTone(mel, 0.3, 'sine', 0.16, 0, 2200);
        }
        this.playSoftPercussion('hat', 0.15);
      } else if (preset.rhythmType === 'hiphop') {
        if (beatInBar === 0) {
          this.playSoftPercussion('kick', 0.34);
          this.playTone(bassNote, 0.55, 'sine', 0.34, 0, 650);
        }
        if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.26);
          chord.forEach((f) => this.playTone(f, 0.28, 'triangle', 0.14, 0, 1900));
        }
        this.playSoftPercussion('hat', 0.14);
      } else if (preset.rhythmType === 'rock') {
        if (beatInBar === 0 || beatInBar === 2) {
          this.playSoftPercussion('kick', 0.3);
        } else {
          this.playSoftPercussion('rim', 0.24);
        }
        this.playTone(chord[beatInBar % chord.length], 0.26, 'sawtooth', 0.14, 0, 1850);
        this.playTone(bassNote, 0.28, 'triangle', 0.25, 0, 750);
      } else {
        // Pop
        if (beatInBar === 0) {
          chord.forEach((f) => this.playTone(f, 0.55, 'triangle', 0.14, 0, 2300));
          this.playTone(bassNote, 0.5, 'sine', 0.28, 0, 800);
          this.playSoftPercussion('kick', 0.26);
        }
        if (beatInBar === 2) {
          this.playSoftPercussion('rim', 0.2);
        }
        const mel = preset.scale[(s + barIdx) % preset.scale.length];
        if (beatInBar % 2 === 1) {
          this.playTone(mel, 0.28, 'triangle', 0.2, 0, 2500);
        }
      }

      this.onStepCallback?.(s);
      this.step = (s + 1) % 32;
    };

    const startLoop = () => {
      if (!this.isPreviewPlaying || this.activePreviewId !== id) return;
      tick();
      this.loopTimer = window.setInterval(tick, stepMs);
    };

    if (ctx && ctx.state === 'running') {
      startLoop();
    } else {
      this.runWithRunningContext(preset, startLoop);
    }
  }

  public startSoundLab(state: SoundLabState, onStep?: (step: number) => void) {
    this.stopPreview();
    this.currentLabState = state;
    this.currentLabBpm = state.bpm;
    const genre = MUSIC_GENRES.find((g) => g.id === state.presetGenreId) || MUSIC_GENRES[0];
    const ctx = this.unlockSync();

    this.isPreviewPlaying = true;
    this.activePreviewId = 'sound-lab';
    this.step = 0;
    this.onStepCallback = onStep || null;

    const tick = () => {
      if (!this.isPreviewPlaying || this.activePreviewId !== 'sound-lab' || !this.currentLabState) {
        return;
      }
      const liveState = this.currentLabState;
      const liveGenre =
        MUSIC_GENRES.find((g) => g.id === liveState.presetGenreId) || MUSIC_GENRES[0];
      const preset = liveGenre.audioPreset;

      const s = this.step;
      const barIdx = Math.floor(s / 4) % preset.chordIntervals.length;
      const beatInBar = s % 4;
      const chord = preset.chordIntervals[barIdx];
      const bassNote = preset.bassPattern[barIdx];

      if (liveState.layers.melody) {
        const mel = preset.scale[(s + barIdx) % preset.scale.length];
        if (beatInBar === 0) {
          chord.forEach((f) => this.playTone(f, 0.58, 'triangle', 0.13, 0, 2100));
        }
        this.playTone(
          mel,
          0.34,
          preset.waveform === 'sawtooth' ? 'triangle' : preset.waveform,
          0.22,
          0,
          2400
        );
      }

      if (liveState.layers.bass && (beatInBar === 0 || beatInBar === 2)) {
        this.playTone(bassNote, 0.48, 'sine', 0.3, 0, 720);
      }

      if (liveState.layers.rhythm) {
        if (beatInBar === 0) this.playSoftPercussion('kick', 0.26);
        if (beatInBar === 2) this.playSoftPercussion('rim', 0.2);
        this.playSoftPercussion('hat', 0.13);
      }

      if (liveState.layers.rain && s % 2 === 0) {
        this.playSoftRainTick(0.11);
      }

      this.onStepCallback?.(s);
      this.step = (s + 1) % 32;
    };

    const startLoop = () => {
      if (!this.isPreviewPlaying || this.activePreviewId !== 'sound-lab') return;
      tick();
      const stepMs = (60 / this.currentLabBpm / 2) * 1000;
      this.loopTimer = window.setInterval(tick, stepMs);
    };

    if (ctx && ctx.state === 'running') {
      startLoop();
    } else {
      this.runWithRunningContext(genre.audioPreset, startLoop);
    }
  }

  /**
   * Updates Studio Campur Nada parameters smoothly without breaking audio context.
   */
  public updateSoundLab(state: SoundLabState) {
    this.currentLabState = state;
    if (this.isPreviewPlaying && this.activePreviewId === 'sound-lab' && state.bpm !== this.currentLabBpm) {
      this.currentLabBpm = state.bpm;
      if (this.loopTimer !== null) {
        window.clearInterval(this.loopTimer);
        const stepMs = (60 / state.bpm / 2) * 1000;
        this.loopTimer = window.setInterval(() => {
          if (!this.isPreviewPlaying || this.activePreviewId !== 'sound-lab' || !this.currentLabState) {
            return;
          }
          const liveState = this.currentLabState;
          const liveGenre =
            MUSIC_GENRES.find((g) => g.id === liveState.presetGenreId) || MUSIC_GENRES[0];
          const preset = liveGenre.audioPreset;
          const s = this.step;
          const barIdx = Math.floor(s / 4) % preset.chordIntervals.length;
          const beatInBar = s % 4;
          const chord = preset.chordIntervals[barIdx];
          const bassNote = preset.bassPattern[barIdx];

          if (liveState.layers.melody) {
            const mel = preset.scale[(s + barIdx) % preset.scale.length];
            if (beatInBar === 0) {
              chord.forEach((f) => this.playTone(f, 0.58, 'triangle', 0.13, 0, 2100));
            }
            this.playTone(
              mel,
              0.34,
              preset.waveform === 'sawtooth' ? 'triangle' : preset.waveform,
              0.22,
              0,
              2400
            );
          }
          if (liveState.layers.bass && (beatInBar === 0 || beatInBar === 2)) {
            this.playTone(bassNote, 0.48, 'sine', 0.3, 0, 720);
          }
          if (liveState.layers.rhythm) {
            if (beatInBar === 0) this.playSoftPercussion('kick', 0.26);
            if (beatInBar === 2) this.playSoftPercussion('rim', 0.2);
            this.playSoftPercussion('hat', 0.13);
          }
          if (liveState.layers.rain && s % 2 === 0) {
            this.playSoftRainTick(0.11);
          }
          this.onStepCallback?.(s);
          this.step = (s + 1) % 32;
        }, stepMs);
      }
    }
  }

  public stopPreview() {
    this.isPreviewPlaying = false;
    this.activePreviewId = null;
    this.stopFallbackAudio();
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public getActivePreviewId(): string | null {
    return this.activePreviewId;
  }

  public startAmbient(trackId: AmbientTrackId) {
    this.stopAmbient();
    const ctx = this.unlockSync();
    this.activeAmbientTrack = trackId;

    const launchAmbient = () => {
      if (!this.ctx || this.ctx.state !== 'running' || this.activeAmbientTrack !== trackId) {
        return;
      }
      const c = this.ctx;
      const out = this.masterGain || c.destination;

      const masterGain = c.createGain();
      masterGain.gain.setValueAtTime(this.ambientVolume, c.currentTime);
      masterGain.connect(out);
      this.ambientGain = masterGain;

      if (trackId === 'hujan-lofi' || trackId === 'angklung-pagi') {
        const length = c.sampleRate * 3;
        const buffer = c.createBuffer(1, length, c.sampleRate);
        const data = buffer.getChannelData(0);
        let b0 = 0;
        let b1 = 0;
        let b2 = 0;
        for (let i = 0; i < length; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.95 * b2 + white * 0.048;
          data[i] = (b0 + b1 + b2) * 0.28;
        }
        const src = c.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const filter = c.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(trackId === 'hujan-lofi' ? 1200 : 850, c.currentTime);

        const rainGain = c.createGain();
        rainGain.gain.setValueAtTime(trackId === 'hujan-lofi' ? 0.5 : 0.25, c.currentTime);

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
        if (this.activeAmbientTrack !== trackId || !this.ctx || !this.ambientGain) return;
        const now = this.ctx.currentTime + 0.02;

        const playPadNote = (freq: number, dur: number, vol: number) => {
          if (!this.ctx || !this.ambientGain) return;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(vol, now + 0.45);
          g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          osc.connect(g);
          g.connect(this.ambientGain);
          osc.start(now);
          osc.stop(now + dur + 0.1);
        };

        if (trackId === 'hujan-lofi') {
          const chord = lofiChords[ambientStep % lofiChords.length];
          chord.forEach((f) => playPadNote(f, 3.2, 0.18));
        } else if (trackId === 'angklung-pagi') {
          const n1 = pentNotes[ambientStep % pentNotes.length];
          const n2 = pentNotes[(ambientStep + 2) % pentNotes.length];
          playPadNote(n1, 2.5, 0.26);
          window.setTimeout(() => {
            if (this.activeAmbientTrack === 'angklung-pagi') {
              playPadNote(n2, 2.3, 0.2);
            }
          }, 650);
        } else {
          const chord = lofiChords[ambientStep % lofiChords.length];
          chord.forEach((f) => playPadNote(f * 0.75, 4.0, 0.2));
        }

        ambientStep++;
      };

      playAmbientStep();
      this.ambientTimer = window.setInterval(
        playAmbientStep,
        trackId === 'angklung-pagi' ? 2300 : 3200
      );
    };

    if (ctx && ctx.state === 'running') {
      launchAmbient();
    } else if (ctx) {
      void ctx.resume().then(() => {
        if (this.ctx && this.ctx.state === 'running') {
          launchAmbient();
        } else {
          const fallbackPreset =
            trackId === 'angklung-pagi'
              ? MUSIC_GENRES[7].audioPreset
              : MUSIC_GENRES[0].audioPreset;
          try {
            const url = this.createFallbackWavUrl(fallbackPreset);
            const audio = new Audio(url);
            audio.loop = true;
            audio.volume = this.ambientVolume;
            this.fallbackAmbientEl = audio;
            void audio.play().catch(() => {});
          } catch {
            // Ignore
          }
        }
      });
    }
  }

  public setAmbientVolume(val: number) {
    this.ambientVolume = Math.max(0.05, Math.min(0.9, val));
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(this.ambientVolume, this.ctx.currentTime, 0.08);
    }
    if (this.fallbackAmbientEl) {
      this.fallbackAmbientEl.volume = this.ambientVolume;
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
        // Ignore already stopped
      }
      this.ambientNoiseSource = null;
    }
    if (this.ambientGain) {
      this.ambientGain.disconnect();
      this.ambientGain = null;
    }
    if (this.fallbackAmbientEl) {
      this.fallbackAmbientEl.pause();
      this.fallbackAmbientEl.src = '';
      this.fallbackAmbientEl = null;
    }
  }
}

export const audioEngine = new CalmAudioEngine();
