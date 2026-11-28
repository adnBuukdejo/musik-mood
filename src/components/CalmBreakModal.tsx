import React, {useEffect, useState} from 'react';
import {Bell, Moon, Pause, Play, Sun, Volume2, Wind, X} from 'lucide-react';
import {AmbientTrackId} from '../types/music';
import {IllustrationFrame} from './IllustrationFrame';

interface CalmBreakModalProps {
  isOpen: boolean;
  isBreakAlertMode: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  activeAmbientTrack: AmbientTrackId | null;
  onSelectAmbient: (track: AmbientTrackId | null) => void;
  ambientVolume: number;
  onChangeVolume: (vol: number) => void;
  breakIntervalMin: number;
  onChangeBreakInterval: (minutes: number) => void;
  secondsUntilBreak: number;
  onCompleteBreakSession: () => void;
  onTriggerTestBreak: () => void;
}

const AMBIENT_TRACKS: {id: AmbientTrackId; title: string; subtitle: string}[] = [
  {
    id: 'hujan-lofi',
    title: 'Hujan Sore & Piano',
    subtitle: 'Rintik hujan lembut dengan nada piano hangat',
  },
  {
    id: 'angklung-pagi',
    title: 'Angin Pagi & Angklung Lembut',
    subtitle: 'Dentingan nada pentatonik Nusantara yang damai',
  },
  {
    id: 'pad-tenang',
    title: 'Gelombang Tidur Tenang',
    subtitle: 'Suara alunan lembut untuk melepas lelah',
  },
];

export const CalmBreakModal: React.FC<CalmBreakModalProps> = ({
  isOpen,
  isBreakAlertMode,
  onClose,
  isDarkMode,
  onToggleDarkMode,
  activeAmbientTrack,
  onSelectAmbient,
  ambientVolume,
  onChangeVolume,
  breakIntervalMin,
  onChangeBreakInterval,
  secondsUntilBreak,
  onCompleteBreakSession,
  onTriggerTestBreak,
}) => {
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'tarik' | 'tahan' | 'hembus'>('tarik');
  const [breathCountdown, setBreathCountdown] = useState(4);
  const [breathDone, setBreathDone] = useState(false);

  useEffect(() => {
    if (isBreakAlertMode && isOpen) {
      setBreathingActive(true);
      setBreathDone(false);
    }
  }, [isBreakAlertMode, isOpen]);

  useEffect(() => {
    if (!breathingActive || !isOpen) return;

    let phase: 'tarik' | 'tahan' | 'hembus' = 'tarik';
    let count = 4;
    let cycles = 0;

    setBreathPhase(phase);
    setBreathCountdown(count);

    const timer = window.setInterval(() => {
      count -= 1;
      if (count <= 0) {
        if (phase === 'tarik') {
          phase = 'tahan';
          count = 4;
        } else if (phase === 'tahan') {
          phase = 'hembus';
          count = 4;
        } else {
          cycles += 1;
          if (cycles >= 2) {
            setBreathingActive(false);
            setBreathDone(true);
            onCompleteBreakSession();
            window.clearInterval(timer);
            return;
          }
          phase = 'tarik';
          count = 4;
        }
        setBreathPhase(phase);
      }
      setBreathCountdown(count);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [breathingActive, isOpen, onCompleteBreakSession]);

  if (!isOpen) return null;

  const formatRemaining = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const breathMessage =
    breathPhase === 'tarik'
      ? 'Tarik napas pelan lewat hidung...'
      : breathPhase === 'tahan'
        ? 'Tahan sebentar dengan rileks...'
        : 'Hembuskan perlahan lewat mulut...';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rest-space-title"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-teal-200 bg-white shadow-xl dark:border-slate-700 dark:bg-[#141D33]">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
              {isBreakAlertMode ? 'Waktunya Istirahat Sebentar' : 'Kenyamanan Mata & Pikiran'}
            </p>
            <h2 id="rest-space-title" className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {isBreakAlertMode ? 'Pengingat Istirahat Berkala' : 'Ruang Istirahat & Musik Penenang'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup ruang istirahat"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          {/* Calm Breathing Card with generated illustration */}
          <div className="grid grid-cols-1 items-center gap-5 rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/80 via-sky-50/70 to-indigo-50/70 p-5 sm:grid-cols-12 dark:border-slate-700 dark:from-[#16272B] dark:via-[#142038] dark:to-[#1E1C36]">
            <div className="overflow-hidden rounded-2xl sm:col-span-4">
              <IllustrationFrame
                src="/src/assets/images/break_calm_breathing_1795851657679.jpg"
                alt="Ilustrasi bantal awan tenang dengan dedaunan dan nada lembut"
                fallbackTitle="Napas Tenang"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="sm:col-span-8">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Istirahat Mata & Latihan Napas 4-4-4
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Alihkan pandanganmu ke benda yang jauh selama 20 detik, minum segelas air putih, dan ikuti panduan napas pelan ini.
              </p>

              {breathingActive ? (
                <div className="mt-4 flex items-center gap-4 rounded-xl bg-white/90 p-3.5 dark:bg-slate-900/70">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-bold text-white transition-transform duration-700 font-mono-tabular ${
                      breathPhase === 'tarik'
                        ? 'scale-110 bg-teal-600'
                        : breathPhase === 'tahan'
                          ? 'scale-105 bg-sky-600'
                          : 'scale-95 bg-indigo-500'
                    }`}
                  >
                    {breathCountdown}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{breathMessage}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Selesaikan 2 putaran napas untuk dapat +10 Poin Peduli Diri
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setBreathDone(false);
                      setBreathingActive(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950"
                  >
                    <Wind className="h-4 w-4" />
                    <span>{breathDone ? 'Ulangi Latihan Napas' : 'Mulai Latihan Napas (20 Detik)'}</span>
                  </button>
                  {breathDone && (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      Hebat! Kamu dapat +10 Poin Peduli Diri.
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Ambient Calming Music Player */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
                <Volume2 className="h-4 w-4 text-teal-600 dark:text-teal-300" />
                <span>Musik Latar Penenang Saat Membaca</span>
              </h3>
              <div className="flex items-center gap-2">
                <label htmlFor="ambient-vol" className="text-xs text-slate-500 dark:text-slate-400">
                  Volume
                </label>
                <input
                  id="ambient-vol"
                  type="range"
                  min={0.05}
                  max={0.7}
                  step={0.05}
                  value={ambientVolume}
                  onChange={(e) => onChangeVolume(Number(e.target.value))}
                  className="w-24 accent-teal-600"
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {AMBIENT_TRACKS.map((track) => {
                const active = activeAmbientTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectAmbient(active ? null : track.id)}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-teal-500 bg-teal-50/80 dark:border-teal-400 dark:bg-teal-950/50'
                        : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{track.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {track.subtitle}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300">
                      {active ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{active ? 'Sedang Diputar (Hentikan)' : 'Putar Musik'}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Break Reminder Timer & Night Mode Controls */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <Bell className="h-4 w-4 text-sky-600 dark:text-sky-300" />
                  <span>Pengingat Istirahat Berkala</span>
                </span>
                {breakIntervalMin > 0 && (
                  <span className="text-xs font-semibold text-sky-700 font-mono-tabular dark:text-sky-300">
                    {formatRemaining(secondsUntilBreak)}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {[0, 10, 15, 25].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => onChangeBreakInterval(mins)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      breakIntervalMin === mins
                        ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {mins === 0 ? 'Mati' : `${mins} Menit`}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onTriggerTestBreak}
                className="mt-3 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
              >
                Coba tampilkan pengingat istirahat sekarang
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Kenyamanan Mata (Mode Malam)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Aktifkan mode malam agar layar lebih redup dan nyaman dibaca di kamar atau malam hari.
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleDarkMode}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                {isDarkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
                <span>{isDarkMode ? 'Beralih ke Mode Siang' : 'Aktifkan Mode Malam'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
