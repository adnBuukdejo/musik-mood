import React, {useEffect, useState} from 'react';
import {CloudRain, Drum, Music, Pause, Play, Radio} from 'lucide-react';
import {MUSIC_GENRES} from '../data/musicGenres';
import {SoundLabState} from '../types/music';
import {audioEngine} from '../utils/audioEngine';

interface SoundLabProps {
  onUseStudio: () => void;
  activePreviewId: string | null;
  onStopOtherAudio: () => void;
}

export const SoundLab: React.FC<SoundLabProps> = ({
  onUseStudio,
  activePreviewId,
  onStopOtherAudio,
}) => {
  const [labState, setLabState] = useState<SoundLabState>({
    presetGenreId: 'lofi',
    bpm: 78,
    layers: {
      melody: true,
      bass: true,
      rhythm: true,
      rain: true,
    },
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const selectedGenre =
    MUSIC_GENRES.find((g) => g.id === labState.presetGenreId) || MUSIC_GENRES[0];

  useEffect(() => {
    if (activePreviewId !== 'sound-lab' && isPlaying) {
      setIsPlaying(false);
    }
  }, [activePreviewId, isPlaying]);

  const togglePlay = () => {
    audioEngine.unlockSync();
    if (isPlaying) {
      audioEngine.stopPreview();
      onStopOtherAudio();
      setIsPlaying(false);
    } else {
      onUseStudio();
      setIsPlaying(true);
      audioEngine.startSoundLab(labState, (step) => setCurrentStep(step));
    }
  };

  const selectPreset = (genreId: string) => {
    const genre = MUSIC_GENRES.find((g) => g.id === genreId);
    if (!genre) return;
    const nextState: SoundLabState = {
      ...labState,
      presetGenreId: genreId,
      bpm: genre.audioPreset.bpm,
      layers: {
        ...labState.layers,
        rain: Boolean(genre.audioPreset.ambienceRain),
      },
    };
    setLabState(nextState);
    if (isPlaying) {
      audioEngine.updateSoundLab(nextState, (step) => setCurrentStep(step));
    }
  };

  const bpmDebounceRef = React.useRef<number | null>(null);

  const handleBpmChange = (newBpm: number) => {
    const nextState: SoundLabState = {...labState, bpm: newBpm};
    setLabState(nextState);
    if (isPlaying) {
      if (bpmDebounceRef.current !== null) {
        window.clearTimeout(bpmDebounceRef.current);
      }
      bpmDebounceRef.current = window.setTimeout(() => {
        audioEngine.updateSoundLab(nextState, (step) => setCurrentStep(step));
      }, 150);
    }
  };

  const toggleLayer = (key: keyof SoundLabState['layers']) => {
    const nextState: SoundLabState = {
      ...labState,
      layers: {
        ...labState.layers,
        [key]: !labState.layers[key],
      },
    };
    setLabState(nextState);
    if (isPlaying) {
      audioEngine.updateSoundLab(nextState, (step) => setCurrentStep(step));
    }
  };

  const getTempoDescription = (bpm: number) => {
    if (bpm < 80) return 'Sangat Pelan & Adem';
    if (bpm < 100) return 'Santai & Mengalir';
    if (bpm < 118) return 'Ceria & Ringan';
    return 'Cepat & Bersemangat';
  };

  const barCount = 16;

  return (
    <section id="studio-nada" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
          Eksperimen Interaktif · Belajar Unsur Musik Tanpa Rumus Rumit
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Studio Campur Nada
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Coba nyalakan atau matikan lapisan suara seperti melodi, bas, ketukan, dan suara hujan. Geser kecepatan iramanya untuk merasakan bagaimana tempo mengubah suasana hati lagu!
        </p>
      </div>

      {/* Two-zone Educational Sandbox Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Zone (Interactive Visual Stage) */}
        <div className="flex flex-col justify-between rounded-3xl border border-sky-200/80 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#141D33]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Gaya Dasar · {selectedGenre.name}
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                Visual Gelombang Suara
              </h3>
            </div>
            <span className="text-xs font-semibold text-slate-700 font-mono-tabular dark:text-slate-200">
              {labState.bpm} BPM · {getTempoDescription(labState.bpm)}
            </span>
          </div>

          {/* Animated Wave & Beat Visualizer */}
          <div className="my-6 flex h-56 flex-col items-center justify-center rounded-2xl border border-sky-100 bg-gradient-to-br from-[#F0F9FF] via-[#F2FBF7] to-[#FFF9EE] p-6 dark:border-slate-700 dark:from-[#122035] dark:via-[#112428] dark:to-[#1E1D2F]">
            <div className="flex h-32 w-full items-end justify-center gap-2 sm:gap-3">
              {Array.from({length: barCount}).map((_, i) => {
                const isActiveStep = isPlaying && currentStep % barCount === i;
                const baseHeight = labState.layers.melody ? 38 + ((i * 19) % 45) : 16;
                const bassBoost = labState.layers.bass && i % 4 === 0 ? 18 : 0;
                const rhythmBoost = labState.layers.rhythm && i % 2 === 0 ? 10 : 0;
                const activeBoost = isActiveStep ? 24 : 0;
                const totalHeight = Math.min(100, baseHeight + bassBoost + rhythmBoost + activeBoost);

                return (
                  <div
                    key={i}
                    className="w-full max-w-[18px] rounded-full transition-all duration-150"
                    style={{
                      height: `${isPlaying ? totalHeight : Math.max(18, totalHeight * 0.45)}%`,
                      backgroundColor: isActiveStep
                        ? selectedGenre.accentHex
                        : i % 2 === 0
                          ? '#38BDF8'
                          : '#34D399',
                      opacity: isPlaying ? (isActiveStep ? 1 : 0.72) : 0.4,
                    }}
                  />
                );
              })}
            </div>

            <p className="mt-5 text-center text-xs font-medium text-slate-600 dark:text-slate-300">
              {isPlaying
                ? `Sedang memutar campuran ${selectedGenre.name} pada kecepatan ${labState.bpm} ketukan per menit`
                : 'Tekan tombol "Putar Campuran Nada" di sebelah kanan untuk mendengarkan'}
            </p>
          </div>

          {/* Active layers readout */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-700 dark:bg-slate-800/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Melodi</p>
              <p className="mt-0.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                {labState.layers.melody ? 'Aktif' : 'Dimatikan'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-700 dark:bg-slate-800/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Bas Hangat</p>
              <p className="mt-0.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                {labState.layers.bass ? 'Aktif' : 'Dimatikan'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-700 dark:bg-slate-800/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Ketukan</p>
              <p className="mt-0.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                {labState.layers.rhythm ? 'Aktif' : 'Dimatikan'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-700 dark:bg-slate-800/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Suara Hujan</p>
              <p className="mt-0.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                {labState.layers.rain ? 'Aktif' : 'Dimatikan'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Zone (Control & Concept Deck) */}
        <div className="flex flex-col justify-between rounded-3xl border border-sky-200/80 bg-white p-6 sm:p-7 lg:col-span-5 dark:border-slate-800 dark:bg-[#141D33]">
          <div className="space-y-6">
            <div>
              <label
                htmlFor="preset-genre-select"
                className="block text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                1. Pilih Warna Nada Genre
              </label>
              <select
                id="preset-genre-select"
                value={labState.presetGenreId}
                onChange={(e) => selectPreset(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {MUSIC_GENRES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="tempo-slider"
                  className="text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  2. Kecepatan Irama (Tempo)
                </label>
                <span className="text-xs font-semibold text-teal-700 font-mono-tabular dark:text-teal-300">
                  {labState.bpm} BPM
                </span>
              </div>
              <input
                id="tempo-slider"
                type="range"
                min={58}
                max={132}
                value={labState.bpm}
                onChange={(e) => handleBpmChange(Number(e.target.value))}
                className="mt-2.5 h-2 w-full cursor-pointer accent-teal-600"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>58 BPM (Pelan)</span>
                <span>95 BPM (Sedang)</span>
                <span>132 BPM (Cepat)</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                3. Campur Lapisan Suara
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleLayer('melody')}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    labState.layers.melody
                      ? 'border-teal-500 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <Music className="h-4 w-4 shrink-0" />
                  <span>Melodi Utama</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleLayer('bass')}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    labState.layers.bass
                      ? 'border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/50 dark:text-sky-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <Radio className="h-4 w-4 shrink-0" />
                  <span>Bas Hangat</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleLayer('rhythm')}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    labState.layers.rhythm
                      ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-950/50 dark:text-amber-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <Drum className="h-4 w-4 shrink-0" />
                  <span>Ketukan Ritme</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleLayer('rain')}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    labState.layers.rain
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <CloudRain className="h-4 w-4 shrink-0" />
                  <span>Suara Hujan</span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={togglePlay}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span>{isPlaying ? 'Hentikan Studio Nada' : 'Putar Campuran Nada'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
