import React, {useState} from 'react';
import {Check, Pause, Play, RotateCw} from 'lucide-react';
import {GenreCategory, GenreInfo, MoodId} from '../types/music';
import {MUSIC_GENRES} from '../data/musicGenres';
import {QUICK_FACT_CARDS} from '../data/quizzesAndBadges';
import {IllustrationFrame} from './IllustrationFrame';

interface GenreExplorerProps {
  mood: MoodId;
  readGenres: string[];
  activePreviewId: string | null;
  onTogglePreview: (genre: GenreInfo) => void;
  onOpenGenre: (genre: GenreInfo) => void;
  flippedQuickFacts: string[];
  onFlipQuickFact: (cardId: string) => void;
}

export const GenreExplorer: React.FC<GenreExplorerProps> = ({
  mood,
  readGenres,
  activePreviewId,
  onTogglePreview,
  onOpenGenre,
  flippedQuickFacts,
  onFlipQuickFact,
}) => {
  const [filter, setFilter] = useState<'cocok' | GenreCategory>('semua');
  const [revealedCards, setRevealedCards] = useState<string[]>([]);

  const filteredGenres = MUSIC_GENRES.filter((genre) => {
    if (filter === 'cocok') return genre.moodFit.includes(mood);
    if (filter === 'semua') return true;
    return genre.category === filter;
  }).sort((a, b) => {
    const aFit = a.moodFit.includes(mood) ? 0 : 1;
    const bFit = b.moodFit.includes(mood) ? 0 : 1;
    return aFit - bFit;
  });

  const handleCardFlip = (cardId: string) => {
    setRevealedCards((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
    onFlipQuickFact(cardId);
  };

  const filterButtons: {id: 'cocok' | GenreCategory; label: string}[] = [
    {id: 'cocok', label: 'Cocok Untukmu Hari Ini'},
    {id: 'semua', label: 'Semua Genre'},
    {id: 'tenang', label: 'Tenang & Adem'},
    {id: 'ceria', label: 'Ceria & Semangat'},
    {id: 'nusantara', label: 'Budaya Nusantara'},
  ];

  return (
    <section id="jelajah-genre" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Quick Fact Flip Cards for lazy/tired days */}
      <div className="mb-12 rounded-3xl border border-amber-200/80 bg-[#FFFDF7] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#141D33]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
              Bacaan 10 Detik · Cocok Saat Lagi Males Baca Panjang
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Kartu Fakta Kilat
            </h2>
          </div>
          <p className="text-xs font-medium text-slate-500 font-mono-tabular dark:text-slate-400">
            {flippedQuickFacts.length} / {QUICK_FACT_CARDS.length} kartu terbuka (+5 Poin per kartu)
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_FACT_CARDS.map((card) => {
            const isFlipped = revealedCards.includes(card.id);
            const isCollected = flippedQuickFacts.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleCardFlip(card.id)}
                className="group flex min-h-[164px] flex-col justify-between rounded-2xl border border-amber-200/90 bg-white p-4 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-800/80"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold" style={{color: card.accentHex}}>
                    {card.genreName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-slate-400">
                    {isCollected ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <RotateCw className="h-3.5 w-3.5" />}
                  </span>
                </div>

                {isFlipped ? (
                  <p className="my-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {card.fact}
                  </p>
                ) : (
                  <div className="my-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Ketuk kartu untuk melihat fakta uniknya
                    </p>
                  </div>
                )}

                <span className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                  {isFlipped ? 'Ketuk lagi untuk tutup' : 'Buka Fakta Kilat'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Genre Explorer Grid */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
            8 Genre Pilihan · Bahasa Santai Kelas 8
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Jelajah Dunia Genre Musik
          </h2>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-emerald-100/60 p-1.5 dark:bg-slate-800/90"
          role="tablist"
          aria-label="Filter kategori genre musik"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(btn.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-teal-800 shadow-xs dark:bg-slate-700 dark:text-teal-200'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {filteredGenres.map((genre) => {
          const isRead = readGenres.includes(genre.id);
          const isPlaying = activePreviewId === genre.id;
          return (
            <article
              key={genre.id}
              className={`flex flex-col overflow-hidden rounded-3xl border bg-white transition-transform duration-200 hover:-translate-y-0.5 dark:bg-[#141D33] ${genre.accentBorderLight} ${genre.accentBorderDark}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <IllustrationFrame
                  src={genre.illustrationPath}
                  alt={`Ilustrasi ${genre.name}`}
                  fallbackTitle={genre.name}
                  accentHex={genre.accentHex}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {genre.vibeLabel} · {isRead ? 'Sudah dibaca' : 'Belum dibuka'}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {genre.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {genre.tagline}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenGenre(genre)}
                    className="flex-1 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                  >
                    Baca Santai
                  </button>
                  <button
                    type="button"
                    onClick={() => onTogglePreview(genre)}
                    aria-label={isPlaying ? `Hentikan contoh nada ${genre.name}` : `Putar contoh nada ${genre.name}`}
                    className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isPlaying
                        ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? 'Jeda' : 'Nada'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
