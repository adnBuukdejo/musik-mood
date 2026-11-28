import React from 'react';
import {Moon, Sun, Volume2} from 'lucide-react';
import {MoodId} from '../types/music';
import {MOOD_PROFILES} from '../data/musicGenres';
import {IllustrationFrame} from './IllustrationFrame';

interface HeroMoodSectionProps {
  mood: MoodId;
  onSelectMood: (mood: MoodId) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  points: number;
  readGenresCount: number;
  totalGenresCount: number;
  unlockedBadgesCount: number;
  totalBadgesCount: number;
  breakIntervalMin: number;
  isAmbientPlaying: boolean;
  onOpenRestSpace: () => void;
}

export const HeroMoodSection: React.FC<HeroMoodSectionProps> = ({
  mood,
  onSelectMood,
  isDarkMode,
  onToggleDarkMode,
  points,
  readGenresCount,
  totalGenresCount,
  unlockedBadgesCount,
  totalBadgesCount,
  breakIntervalMin,
  isAmbientPlaying,
  onOpenRestSpace,
}) => {
  const activeProfile = MOOD_PROFILES.find((m) => m.id === mood) || MOOD_PROFILES[0];

  const getLevelLabel = (pts: number) => {
    if (pts >= 150) return 'Maestro Santai';
    if (pts >= 80) return 'Penjelajah Irama';
    if (pts >= 30) return 'Sahabat Nada';
    return 'Pendengar Baru';
  };

  return (
    <section id="atas" className="mx-auto max-w-6xl px-4 pt-6 pb-8 sm:px-6 sm:pt-8">
      {/* Workspace Toolbar: Night Mode + Ambient Quick Status + Daily Mood Picker */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200/80 bg-white/90 px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-[#141D33]/90">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Suasana hatimu hari ini:
          </span>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih suasana hati harian">
            {MOOD_PROFILES.map((item) => {
              const active = item.id === mood;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectMood(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${
                    active
                      ? 'bg-teal-600 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                      : 'bg-emerald-50/70 text-slate-700 hover:bg-emerald-100/80 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenRestSpace}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-1.5 text-xs font-semibold text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 dark:border-sky-800/60 dark:bg-sky-950/50 dark:text-sky-200 dark:hover:bg-sky-900/60"
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>
              {isAmbientPlaying ? 'Musik Latar Aktif' : 'Putar Musik Penenang'}
              {breakIntervalMin > 0 ? ` · Pengingat ${breakIntervalMin}m` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={isDarkMode ? 'Aktifkan mode siang' : 'Aktifkan mode malam'}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {isDarkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-indigo-600" />}
            <span>{isDarkMode ? 'Mode Siang' : 'Mode Malam'}</span>
          </button>
        </div>
      </div>

      {/* 2-Column Hero Split with items-stretch */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-emerald-200/80 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#141D33]">
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
              Seni Budaya Kelas 8 SMP · Belajar Santai Tanpa Ujian
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-slate-900 [text-wrap:balance] sm:text-4xl lg:text-[2.6rem] dark:text-slate-50">
              Kenali Genre Musik dengan Hati Tenang dan Penuh Warna
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Lagi capek sepulang sekolah, bosan, atau malas baca catatan panjang? Di sini kamu bisa menjelajah dunia musik lewat cerita ringan, fakta unik, simulasi suara interaktif, dan kuis bebas stres.
            </p>
          </div>

          {/* Mood-tailored calm card */}
          <div
            className={`mt-6 rounded-2xl border p-4 transition-colors ${activeProfile.bgTintLight} ${activeProfile.bgTintDark}`}
          >
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Catatan untuk kamu yang {activeProfile.label.toLowerCase()}:
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeProfile.welcomeNote}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Tips santai: {activeProfile.readingTip}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#jelajah-genre"
              className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              Mulai Jelajah Genre
            </a>
            <a
              href="#studio-nada"
              className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Coba Studio Nada
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-emerald-200/80 bg-[#EAF5F1] lg:col-span-5 dark:border-slate-800 dark:bg-[#162238]">
          <IllustrationFrame
            src="/src/assets/images/hero_music_garden_1795851656112.jpg"
            alt="Ilustrasi ruang belajar musik yang hangat, penuh tanaman hijau, gitar akustik, dan suasana menenangkan"
            fallbackTitle="Ruang Belajar NadaTenang"
            className="h-64 w-full object-cover sm:h-80 lg:h-full"
          />
        </div>
      </div>

      {/* Full-width 4-column Progress & Feature Strip below hero */}
      <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-emerald-200/70 bg-white px-5 py-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-[#141D33]">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Poin Harmoni</p>
          <p className="mt-1 font-display text-2xl font-bold text-teal-700 font-mono-tabular dark:text-teal-300">
            {points} Poin
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Genre Dipelajari</p>
          <p className="mt-1 font-display text-2xl font-bold text-sky-700 font-mono-tabular dark:text-sky-300">
            {readGenresCount} / {totalGenresCount}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Lencana Prestasi</p>
          <p className="mt-1 font-display text-2xl font-bold text-amber-600 font-mono-tabular dark:text-amber-300">
            {unlockedBadgesCount} / {totalBadgesCount}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Status Pendengar</p>
          <p className="mt-1 font-display text-xl font-bold text-indigo-700 dark:text-indigo-300">
            {getLevelLabel(points)}
          </p>
        </div>
      </div>
    </section>
  );
};
