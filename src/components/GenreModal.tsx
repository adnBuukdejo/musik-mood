import React, {useEffect, useState} from 'react';
import {CheckCircle2, Lightbulb, Pause, Play, Sparkles, X} from 'lucide-react';
import {GenreInfo} from '../types/music';
import {IllustrationFrame} from './IllustrationFrame';

interface GenreModalProps {
  genre: GenreInfo | null;
  onClose: () => void;
  isPlaying: boolean;
  onTogglePlay: (genre: GenreInfo) => void;
  onRevealMythFact: (genreId: string) => void;
  revealedMyths: string[];
  onExploreFunFact: (genreId: string, factIdx: number) => void;
  unlockedFacts: string[];
}

export const GenreModal: React.FC<GenreModalProps> = ({
  genre,
  onClose,
  isPlaying,
  onTogglePlay,
  onRevealMythFact,
  revealedMyths,
  onExploreFunFact,
  unlockedFacts,
}) => {
  const [activeTab, setActiveTab] = useState<'cerita' | 'funfact' | 'suara'>('cerita');
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    setActiveTab('cerita');
    setFactIndex(0);
  }, [genre?.id]);

  if (!genre) return null;

  const isMythRevealed = revealedMyths.includes(genre.id);
  const currentFactKey = `${genre.id}-${factIndex}`;
  const isFactCollected = unlockedFacts.includes(currentFactKey);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="genre-modal-title"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-xl dark:border-slate-700 dark:bg-[#141D33]">
        {/* Header with illustration strip */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-52">
          <IllustrationFrame
            src={genre.illustrationPath}
            alt={`Ilustrasi ${genre.name}`}
            fallbackTitle={genre.name}
            accentHex={genre.accentHex}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela materi"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-slate-800 transition-colors hover:bg-white dark:bg-slate-900/90 dark:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute right-6 bottom-4 left-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-emerald-200">
                {genre.originLabel} · {genre.tempoLabel}
              </p>
              <h2 id="genre-modal-title" className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                {genre.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onTogglePlay(genre)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-emerald-50 whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="h-4 w-4 text-teal-600" /> : <Play className="h-4 w-4 text-teal-600" />}
              <span>{isPlaying ? 'Jeda Contoh Nada' : 'Dengar Contoh Nada'}</span>
            </button>
          </div>
        </div>

        {/* Segmented Learning Tabs */}
        <div className="border-b border-slate-200 px-6 py-3 dark:border-slate-800">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('cerita')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'cerita'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Cerita Santai & Kamus Mini
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('funfact')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'funfact'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Fun Fact & Mitos
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('suara')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'suara'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Resep Suara & Kapan Cocok
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {activeTab === 'cerita' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Kenalan Yuk dengan {genre.name}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {genre.ceritaSantai}
                </p>
              </div>

              <div className={`rounded-2xl border p-4 ${genre.accentBgLight} ${genre.accentBgDark} ${genre.accentBorderLight} ${genre.accentBorderDark}`}>
                <p className={`text-sm font-semibold ${genre.accentTextLight} ${genre.accentTextDark}`}>
                  Kenapa enak didengar saat santai?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {genre.kenapaEnak}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Kamus Mini (Tanpa Istilah Ribet)
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {genre.kamusMini.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{item.term}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.simpleMeaning}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'funfact' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    <Lightbulb className="h-4 w-4" />
                    Fun Fact {factIndex + 1} dari {genre.funFacts.length}
                  </span>
                  {isFactCollected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Sudah disimpan
                    </span>
                  )}
                </div>

                <p className="mt-3 text-base leading-relaxed font-medium text-slate-800 dark:text-slate-100">
                  {genre.funFacts[factIndex]}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {genre.funFacts.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFactIndex(idx)}
                        className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                          factIndex === idx
                            ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950'
                            : 'bg-white text-slate-700 hover:bg-amber-100 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        Fakta #{idx + 1}
                      </button>
                    ))}
                  </div>

                  {!isFactCollected && (
                    <button
                      type="button"
                      onClick={() => onExploreFunFact(genre.id, factIndex)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Klaim +5 Poin Fakta
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Myth vs Fact */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-800/50">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Cek Mitos vs Fakta
                </p>
                <p className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                  “{genre.mitosFakta.myth}”
                </p>

                {isMythRevealed ? (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/40">
                    <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      Fakta Sebenarnya:
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {genre.mitosFakta.fact}
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRevealMythFact(genre.id)}
                    className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:text-slate-950"
                  >
                    Buka Fakta Sebenarnya (+5 Poin)
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'suara' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Alat Musik & Resep Suara
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {genre.resepSuara.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Kapan Paling Pas Didengar?
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {genre.kapanCocok.map((moment) => (
                      <li
                        key={moment}
                        className="rounded-xl border border-teal-100 bg-teal-50/60 px-3.5 py-2.5 text-sm text-slate-700 dark:border-teal-900/50 dark:bg-teal-950/30 dark:text-slate-200"
                      >
                        {moment}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Contoh Musisi Populer
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-100">
                  {genre.contohMusisi}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
