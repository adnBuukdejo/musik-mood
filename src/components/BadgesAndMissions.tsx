import React from 'react';
import {Award, CheckCircle2, Lock} from 'lucide-react';
import {BADGE_LIST} from '../data/quizzesAndBadges';

interface BadgesAndMissionsProps {
  unlockedBadges: string[];
  readGenresCount: number;
  solvedQuizzesCount: number;
  breakCompletedCount: number;
  points: number;
}

export const BadgesAndMissions: React.FC<BadgesAndMissionsProps> = ({
  unlockedBadges,
  readGenresCount,
  solvedQuizzesCount,
  breakCompletedCount,
  points,
}) => {
  const dailyMissions = [
    {
      id: 'm1',
      title: 'Baca 2 Genre Musik dengan Santai',
      progress: `${Math.min(readGenresCount, 2)} / 2 genre`,
      done: readGenresCount >= 2,
    },
    {
      id: 'm2',
      title: 'Jawab 1 Pertanyaan di Kuis Santai',
      progress: `${Math.min(solvedQuizzesCount, 1)} / 1 soal`,
      done: solvedQuizzesCount >= 1,
    },
    {
      id: 'm3',
      title: 'Lakukan 1x Istirahat Napas Tenang',
      progress: `${Math.min(breakCompletedCount, 1)} / 1 sesi`,
      done: breakCompletedCount >= 1,
    },
  ];

  return (
    <section id="lencana-saya" className="mx-auto max-w-6xl px-4 py-10 pb-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
            Apresiasi Harian · Tanpa Persaingan yang Bikin Stres
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Misi Ringan & Koleksi Lencana
          </h2>
        </div>
        <p className="text-sm font-semibold text-slate-700 font-mono-tabular dark:text-slate-200">
          Total Poin: {points} · {unlockedBadges.length} / {BADGE_LIST.length} Lencana
        </p>
      </div>

      {/* 3 Gentle Daily Missions */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {dailyMissions.map((m) => (
          <div
            key={m.id}
            className={`rounded-2xl border p-4 transition-colors ${
              m.done
                ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/60 dark:bg-emerald-950/35'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#141D33]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500 font-mono-tabular dark:text-slate-400">
                {m.progress}
              </span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold ${
                  m.done
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {m.done ? <CheckCircle2 className="h-3.5 w-3.5" /> : null}
                {m.done ? 'Selesai' : 'Berjalan'}
              </span>
            </div>
            <p className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
              {m.title}
            </p>
          </div>
        ))}
      </div>

      {/* 8 Collectible Badges Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BADGE_LIST.map((badge) => {
          const unlocked = unlockedBadges.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                unlocked
                  ? 'border-emerald-200 bg-white dark:border-slate-700 dark:bg-[#141D33]'
                  : 'border-slate-200/80 bg-slate-50/70 opacity-85 dark:border-slate-800 dark:bg-[#11182B]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                    style={{
                      backgroundColor: unlocked ? badge.colorHex : '#94A3B8',
                    }}
                  >
                    {unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      unlocked
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {unlocked ? 'Terkumpul' : badge.requirementLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                  {badge.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {badge.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
