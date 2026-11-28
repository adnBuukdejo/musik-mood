import React, {useState} from 'react';
import {CheckCircle2, HelpCircle, Pause, Play, RotateCcw, Volume2} from 'lucide-react';
import {
  PERSONALITY_QUESTIONS,
  PERSONALITY_RESULTS,
  QUIZ_QUESTIONS,
} from '../data/quizzesAndBadges';
import {MUSIC_GENRES} from '../data/musicGenres';
import {PersonalityResult} from '../types/music';
import {audioEngine} from '../utils/audioEngine';

interface QuizHubProps {
  solvedQuizIds: string[];
  onSolveQuestion: (questionId: string) => void;
  onCompletePersonality: () => void;
  activePreviewId: string | null;
  onAudioStarted: (id: string) => void;
}

export const QuizHub: React.FC<QuizHubProps> = ({
  solvedQuizIds,
  onSolveQuestion,
  onCompletePersonality,
  activePreviewId,
  onAudioStarted,
}) => {
  const [mode, setMode] = useState<'kuis' | 'kepribadian'>('kuis');

  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const [pIndex, setPIndex] = useState(0);
  const [pCounts, setPCounts] = useState<Record<string, number>>({});
  const [pResult, setPResult] = useState<PersonalityResult | null>(null);

  const currentQ = QUIZ_QUESTIONS[qIndex];
  const isAudioQuizPlaying = activePreviewId === `quiz-${currentQ.id}`;

  const handleToggleQuizAudio = () => {
    audioEngine.unlockSync();
    if (isAudioQuizPlaying) {
      audioEngine.stopPreview();
      onAudioStarted('');
      return;
    }
    const genre = MUSIC_GENRES.find((g) => g.id === currentQ.genreId);
    if (!genre) return;
    audioEngine.startGenrePreview(`quiz-${currentQ.id}`, genre.audioPreset);
    onAudioStarted(`quiz-${currentQ.id}`);
  };

  const handleSelectAnswer = (idx: number) => {
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      onSolveQuestion(currentQ.id);
    }
  };

  const selectQuestionIndex = (targetIdx: number) => {
    if (isAudioQuizPlaying) {
      audioEngine.stopPreview();
      onAudioStarted('');
    }
    setSelectedOption(null);
    setShowHint(false);
    setQIndex(targetIdx);
  };

  const goToNextQuestion = () => {
    selectQuestionIndex((qIndex + 1) % QUIZ_QUESTIONS.length);
  };

  const handleSelectPersonalityOption = (target: PersonalityResult['genreTarget']) => {
    const updated = {
      ...pCounts,
      [target]: (pCounts[target] || 0) + 1,
    };
    setPCounts(updated);

    if (pIndex + 1 < PERSONALITY_QUESTIONS.length) {
      setPIndex(pIndex + 1);
    } else {
      let bestTarget: PersonalityResult['genreTarget'] = target;
      let maxVotes = -1;
      (Object.keys(updated) as PersonalityResult['genreTarget'][]).forEach((key) => {
        if (updated[key] > maxVotes) {
          maxVotes = updated[key];
          bestTarget = key;
        }
      });
      setPResult(PERSONALITY_RESULTS[bestTarget]);
      onCompletePersonality();
    }
  };

  const resetPersonality = () => {
    setPIndex(0);
    setPCounts({});
    setPResult(null);
  };

  return (
    <section id="kuis-santai" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            Tanpa Batas Waktu · Tanpa Nilai Merah yang Menegangkan
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Kuis Santai & Tebak Karakter
          </h2>
        </div>

        <div className="inline-flex rounded-xl bg-indigo-100/70 p-1.5 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode('kuis')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              mode === 'kuis'
                ? 'bg-white text-indigo-800 shadow-xs dark:bg-slate-700 dark:text-indigo-200'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Kuis Cerita & Tebak Suara
          </button>
          <button
            type="button"
            onClick={() => setMode('kepribadian')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              mode === 'kepribadian'
                ? 'bg-white text-indigo-800 shadow-xs dark:bg-slate-700 dark:text-indigo-200'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Cek Genre Kepribadianmu
          </button>
        </div>
      </div>

      {mode === 'kuis' ? (
        <div className="mt-6 rounded-3xl border border-indigo-200/80 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#141D33]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isSolved = solvedQuizIds.includes(q.id);
                const isCurrent = idx === qIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => selectQuestionIndex(idx)}
                    aria-label={`Pilih pertanyaan ${idx + 1}`}
                    className={`h-8 min-w-8 rounded-lg px-2 text-xs font-bold transition-colors font-mono-tabular ${
                      isCurrent
                        ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-slate-950'
                        : isSolved
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                    {q.type === 'tebak-suara' ? ' ♫' : ''}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-emerald-700 font-mono-tabular dark:text-emerald-300">
              {solvedQuizIds.length} / {QUIZ_QUESTIONS.length} soal selesai (+15 Poin per soal)
            </span>
          </div>

          <p className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Pertanyaan {qIndex + 1} ·{' '}
            {currentQ.type === 'tebak-suara' ? 'Tebak Suara Musik' : 'Cerita & Fakta'}
          </p>

          <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl dark:text-white">
            {currentQ.question}
          </h3>

          {currentQ.type === 'tebak-suara' && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggleQuizAudio}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:text-slate-950"
              >
                {isAudioQuizPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isAudioQuizPlaying ? 'Hentikan Suara Contoh' : 'Putar Suara untuk Ditebak'}</span>
              </button>
              {isAudioQuizPlaying && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  <Volume2 className="h-4 w-4" />
                  Suara sedang diputar...
                </span>
              )}
            </div>
          )}

          {/* Hint button */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:underline dark:text-amber-300"
            >
              <HelpCircle className="h-4 w-4" />
              <span>{showHint ? 'Sembunyikan Petunjuk Santai' : 'Butuh Petunjuk Santai?'}</span>
            </button>
            {showHint && (
              <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-sm text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
                Petunjuk: {currentQ.hint}
              </p>
            )}
          </div>

          {/* Options */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let btnStyle =
                'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-indigo-50/70 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800';

              if (selectedOption !== null) {
                if (isCorrect) {
                  btnStyle =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100';
                } else if (isSelected) {
                  btnStyle =
                    'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/40 dark:text-amber-100';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectAnswer(idx)}
                  className={`rounded-2xl border p-4 text-left text-sm font-medium transition-colors ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30">
              <div className="max-w-2xl">
                <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {selectedOption === currentQ.correctIndex
                      ? 'Yeay, jawabanmu pas banget!'
                      : 'Tidak apa-apa, yuk lihat penjelasannya!'}
                  </span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {currentQ.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={goToNextQuestion}
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 dark:bg-teal-500 dark:text-slate-950"
              >
                Lanjut Pertanyaan Berikutnya
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-indigo-200/80 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#141D33]">
          {!pResult ? (
            <div>
              <p className="text-xs font-semibold text-slate-500 font-mono-tabular dark:text-slate-400">
                Pertanyaan Kepribadian {pIndex + 1} dari {PERSONALITY_QUESTIONS.length}
              </p>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                {PERSONALITY_QUESTIONS[pIndex].prompt}
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-3">
                {PERSONALITY_QUESTIONS[pIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectPersonalityOption(opt.genreTarget)}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left text-sm font-medium text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/70 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6 dark:border-indigo-800/50 dark:bg-indigo-950/30">
              <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                Hasil Kepribadian Musikmu Hari Ini (+15 Poin Harmoni)
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {pResult.title}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-200">
                {pResult.description}
              </p>
              <p className="mt-3 text-sm font-medium text-teal-700 dark:text-teal-300">
                Saran santai: {pResult.activityTip}
              </p>

              <button
                type="button"
                onClick={resetPersonality}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:text-slate-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Coba Tes Lagi</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
