import {useCallback, useEffect, useMemo, useState} from 'react';
import {Pause, Volume2} from 'lucide-react';
import {AmbientTrackId, GenreInfo, MoodId} from './types/music';
import {MUSIC_GENRES} from './data/musicGenres';
import {BADGE_LIST} from './data/quizzesAndBadges';
import {audioEngine} from './utils/audioEngine';
import {Navbar} from './components/Navbar';
import {HeroMoodSection} from './components/HeroMoodSection';
import {GenreExplorer} from './components/GenreExplorer';
import {GenreModal} from './components/GenreModal';
import {SoundLab} from './components/SoundLab';
import {QuizHub} from './components/QuizHub';
import {BadgesAndMissions} from './components/BadgesAndMissions';
import {CalmBreakModal} from './components/CalmBreakModal';

interface SavedProgress {
  mood: MoodId;
  isDarkMode: boolean;
  points: number;
  readGenres: string[];
  flippedQuickFacts: string[];
  unlockedFacts: string[];
  revealedMyths: string[];
  solvedQuizIds: string[];
  usedStudio: boolean;
  breakCompletedCount: number;
  breakIntervalMin: number;
  personalityCompleted: boolean;
}

const STORAGE_KEY = 'nadatenang_progress_v1';

const DEFAULT_PROGRESS: SavedProgress = {
  mood: 'capek',
  isDarkMode: false,
  points: 0,
  readGenres: [],
  flippedQuickFacts: [],
  unlockedFacts: [],
  revealedMyths: [],
  solvedQuizIds: [],
  usedStudio: false,
  breakCompletedCount: 0,
  breakIntervalMin: 15,
  personalityCompleted: false,
};

function loadInitialProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return {...DEFAULT_PROGRESS, ...JSON.parse(raw)};
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(loadInitialProgress);
  const [selectedGenre, setSelectedGenre] = useState<GenreInfo | null>(null);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);

  const [restModalOpen, setRestModalOpen] = useState(false);
  const [isBreakAlertMode, setIsBreakAlertMode] = useState(false);
  const [activeAmbientTrack, setActiveAmbientTrack] = useState<AmbientTrackId | null>(null);
  const [ambientVolume, setAmbientVolume] = useState(0.55);
  const [secondsUntilBreak, setSecondsUntilBreak] = useState(progress.breakIntervalMin * 60);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Global first-gesture audio unlock
  useEffect(() => {
    const handleUnlock = () => {
      audioEngine.unlockSync();
    };
    window.addEventListener('pointerdown', handleUnlock, {passive: true});
    window.addEventListener('keydown', handleUnlock, {passive: true});
    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', progress.isDarkMode);
  }, [progress.isDarkMode]);

  // Persist progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Auto-hide gentle reward toast
  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    audioEngine.setOnError((msg) => showToast(msg));
  }, [showToast]);

  // Compute unlocked badges dynamically from progress
  const unlockedBadges = useMemo(() => {
    const earned: string[] = [];
    if (progress.readGenres.length >= 1) earned.push('pendengar-pertama');
    if (progress.readGenres.length >= 4) earned.push('penjelajah-irama');
    if (progress.readGenres.includes('nusantara')) earned.push('maestro-nusantara');
    if (progress.solvedQuizIds.length >= 3) earned.push('detektif-nada');
    if (progress.usedStudio) earned.push('koki-musik');
    if (progress.breakCompletedCount >= 1) earned.push('penjaga-tenang');
    if (progress.flippedQuickFacts.length >= 4) earned.push('kolektor-fakta');
    if (progress.points >= 120) earned.push('sahabat-harmoni');
    return earned;
  }, [progress]);

  // Periodic break reminder countdown
  useEffect(() => {
    if (progress.breakIntervalMin <= 0) return;
    const interval = window.setInterval(() => {
      setSecondsUntilBreak((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [progress.breakIntervalMin]);

  useEffect(() => {
    if (progress.breakIntervalMin <= 0 || secondsUntilBreak > 0) return;
    setIsBreakAlertMode(true);
    setRestModalOpen(true);
    setSecondsUntilBreak(progress.breakIntervalMin * 60);
    if (!activeAmbientTrack) {
      audioEngine.startAmbient('hujan-lofi');
      setActiveAmbientTrack('hujan-lofi');
    }
  }, [secondsUntilBreak, progress.breakIntervalMin, activeAmbientTrack]);

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      audioEngine.stopPreview();
      audioEngine.stopAmbient();
    };
  }, []);

  const handleOpenGenre = (genre: GenreInfo) => {
    setSelectedGenre(genre);
    if (!progress.readGenres.includes(genre.id)) {
      const nextRead = [...progress.readGenres, genre.id];
      const nextPoints = progress.points + 10;
      setProgress((prev) => ({
        ...prev,
        readGenres: nextRead,
        points: nextPoints,
      }));
      if (nextRead.length === 1) {
        showToast('Lencana "Pendengar Pertama" terbuka! (+10 Poin)');
      } else if (genre.id === 'nusantara') {
        showToast('Lencana "Maestro Nusantara" terbuka! (+10 Poin)');
      } else {
        showToast(`Materi ${genre.name} dibuka (+10 Poin Harmoni)`);
      }
    }
  };

  const handleToggleGenrePreview = (genre: GenreInfo) => {
    audioEngine.unlockSync();
    if (activePreviewId === genre.id) {
      audioEngine.stopPreview();
      setActivePreviewId(null);
    } else {
      audioEngine.startGenrePreview(genre.id, genre.audioPreset);
      setActivePreviewId(genre.id);
      showToast(`Memutar contoh nada ${genre.name}`);
    }
  };

  const handleFlipQuickFact = (cardId: string) => {
    if (!progress.flippedQuickFacts.includes(cardId)) {
      const nextFlipped = [...progress.flippedQuickFacts, cardId];
      setProgress((prev) => ({
        ...prev,
        flippedQuickFacts: nextFlipped,
        points: prev.points + 5,
      }));
      if (nextFlipped.length === 4) {
        showToast('Lencana "Kolektor Fakta Unik" terbuka! (+5 Poin)');
      } else {
        showToast('Fakta kilat tersimpan (+5 Poin)');
      }
    }
  };

  const handleExploreFunFact = (genreId: string, factIdx: number) => {
    const key = `${genreId}-${factIdx}`;
    if (!progress.unlockedFacts.includes(key)) {
      setProgress((prev) => ({
        ...prev,
        unlockedFacts: [...prev.unlockedFacts, key],
        points: prev.points + 5,
      }));
      showToast('Fun Fact diklaim (+5 Poin Harmoni)');
    }
  };

  const handleRevealMythFact = (genreId: string) => {
    if (!progress.revealedMyths.includes(genreId)) {
      setProgress((prev) => ({
        ...prev,
        revealedMyths: [...prev.revealedMyths, genreId],
        points: prev.points + 5,
      }));
      showToast('Fakta sebenarnya terbuka (+5 Poin Harmoni)');
    }
  };

  const handleUseStudio = () => {
    setActivePreviewId('sound-lab');
    if (!progress.usedStudio) {
      setProgress((prev) => ({
        ...prev,
        usedStudio: true,
        points: prev.points + 15,
      }));
      showToast('Lencana "Koki Musik" terbuka! (+15 Poin)');
    }
  };

  const handleSolveQuestion = (questionId: string) => {
    if (!progress.solvedQuizIds.includes(questionId)) {
      const nextSolved = [...progress.solvedQuizIds, questionId];
      setProgress((prev) => ({
        ...prev,
        solvedQuizIds: nextSolved,
        points: prev.points + 15,
      }));
      if (nextSolved.length === 3) {
        showToast('Lencana "Detektif Nada" terbuka! (+15 Poin)');
      } else {
        showToast('Jawaban tepat! (+15 Poin Harmoni)');
      }
    }
  };

  const handleCompletePersonality = () => {
    if (!progress.personalityCompleted) {
      setProgress((prev) => ({
        ...prev,
        personalityCompleted: true,
        points: prev.points + 15,
      }));
      showToast('Tes kepribadian selesai (+15 Poin Harmoni)');
    }
  };

  const handleSelectAmbient = (track: AmbientTrackId | null) => {
    audioEngine.unlockSync();
    if (!track) {
      audioEngine.stopAmbient();
      setActiveAmbientTrack(null);
    } else {
      audioEngine.startAmbient(track);
      setActiveAmbientTrack(track);
      showToast('Musik latar penenang sedang diputar');
    }
  };

  const handleChangeVolume = (vol: number) => {
    setAmbientVolume(vol);
    audioEngine.setAmbientVolume(vol);
  };

  const handleChangeBreakInterval = (mins: number) => {
    setProgress((prev) => ({...prev, breakIntervalMin: mins}));
    setSecondsUntilBreak(mins * 60);
  };

  const handleCompleteBreakSession = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      breakCompletedCount: prev.breakCompletedCount + 1,
      points: prev.points + 10,
    }));
    showToast('Istirahat selesai! Pikiran lebih segar (+10 Poin)');
  }, [showToast]);

  const handleTriggerTestBreak = () => {
    audioEngine.unlockSync();
    setIsBreakAlertMode(true);
    setRestModalOpen(true);
    if (!activeAmbientTrack) {
      audioEngine.startAmbient('hujan-lofi');
      setActiveAmbientTrack('hujan-lofi');
    }
  };

  const activePreviewLabel = useMemo(() => {
    if (!activePreviewId) return null;
    if (activePreviewId === 'sound-lab') return 'Studio Campur Nada';
    if (activePreviewId.startsWith('quiz-')) return 'Contoh Suara Kuis';
    const g = MUSIC_GENRES.find((item) => item.id === activePreviewId);
    return g ? `Contoh Nada ${g.name}` : 'Sedang Memutar Nada';
  }, [activePreviewId]);

  return (
    <div className="min-h-screen bg-[#F6FBF9] text-slate-800 transition-colors duration-300 dark:bg-[#0E1525] dark:text-slate-100">
      <Navbar
        onOpenRestSpace={() => {
          audioEngine.unlockSync();
          setIsBreakAlertMode(false);
          setRestModalOpen(true);
        }}
      />

      <main>
        <HeroMoodSection
          mood={progress.mood}
          onSelectMood={(m) => setProgress((prev) => ({...prev, mood: m}))}
          isDarkMode={progress.isDarkMode}
          onToggleDarkMode={() =>
            setProgress((prev) => ({...prev, isDarkMode: !prev.isDarkMode}))
          }
          points={progress.points}
          readGenresCount={progress.readGenres.length}
          totalGenresCount={MUSIC_GENRES.length}
          unlockedBadgesCount={unlockedBadges.length}
          totalBadgesCount={BADGE_LIST.length}
          breakIntervalMin={progress.breakIntervalMin}
          isAmbientPlaying={activeAmbientTrack !== null}
          onOpenRestSpace={() => {
            audioEngine.unlockSync();
            setIsBreakAlertMode(false);
            setRestModalOpen(true);
          }}
        />

        <GenreExplorer
          mood={progress.mood}
          readGenres={progress.readGenres}
          activePreviewId={activePreviewId}
          onTogglePreview={handleToggleGenrePreview}
          onOpenGenre={handleOpenGenre}
          flippedQuickFacts={progress.flippedQuickFacts}
          onFlipQuickFact={handleFlipQuickFact}
        />

        <SoundLab
          onUseStudio={handleUseStudio}
          activePreviewId={activePreviewId}
          onStopOtherAudio={() => {
            audioEngine.stopPreview();
            setActivePreviewId(null);
          }}
        />

        <QuizHub
          solvedQuizIds={progress.solvedQuizIds}
          onSolveQuestion={handleSolveQuestion}
          onCompletePersonality={handleCompletePersonality}
          activePreviewId={activePreviewId}
          onAudioStarted={(id) => setActivePreviewId(id || null)}
        />

        <BadgesAndMissions
          unlockedBadges={unlockedBadges}
          readGenresCount={progress.readGenres.length}
          solvedQuizzesCount={progress.solvedQuizIds.length}
          breakCompletedCount={progress.breakCompletedCount}
          points={progress.points}
        />
      </main>

      <footer className="border-t border-emerald-200/70 bg-white/80 py-8 dark:border-slate-800 dark:bg-[#11182B]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6 dark:text-slate-400">
          <p>
            NadaTenang · Ruang Belajar Genre Musik Santai untuk Pelajar Kelas 8 SMP
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                audioEngine.unlockSync();
                setIsBreakAlertMode(false);
                setRestModalOpen(true);
              }}
              className="font-semibold text-teal-700 hover:underline dark:text-teal-300"
            >
              Atur Musik & Pengingat Istirahat
            </button>
            <button
              type="button"
              onClick={() =>
                setProgress((prev) => ({...prev, isDarkMode: !prev.isDarkMode}))
              }
              className="font-semibold text-slate-700 hover:underline dark:text-slate-200"
            >
              {progress.isDarkMode ? 'Ganti ke Mode Siang' : 'Ganti ke Mode Malam'}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <GenreModal
        genre={selectedGenre}
        onClose={() => setSelectedGenre(null)}
        isPlaying={selectedGenre ? activePreviewId === selectedGenre.id : false}
        onTogglePlay={handleToggleGenrePreview}
        onRevealMythFact={handleRevealMythFact}
        revealedMyths={progress.revealedMyths}
        onExploreFunFact={handleExploreFunFact}
        unlockedFacts={progress.unlockedFacts}
      />

      <CalmBreakModal
        isOpen={restModalOpen}
        isBreakAlertMode={isBreakAlertMode}
        onClose={() => {
          setRestModalOpen(false);
          setIsBreakAlertMode(false);
        }}
        isDarkMode={progress.isDarkMode}
        onToggleDarkMode={() =>
          setProgress((prev) => ({...prev, isDarkMode: !prev.isDarkMode}))
        }
        activeAmbientTrack={activeAmbientTrack}
        onSelectAmbient={handleSelectAmbient}
        ambientVolume={ambientVolume}
        onChangeVolume={handleChangeVolume}
        breakIntervalMin={progress.breakIntervalMin}
        onChangeBreakInterval={handleChangeBreakInterval}
        secondsUntilBreak={secondsUntilBreak}
        onCompleteBreakSession={handleCompleteBreakSession}
        onTriggerTestBreak={handleTriggerTestBreak}
      />

      {/* Compact Active Audio Floating Controller when audio is playing */}
      {(activePreviewLabel || activeAmbientTrack) && (
        <div className="fixed bottom-4 left-4 z-40 flex flex-wrap items-center gap-3 rounded-2xl border border-teal-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm dark:border-slate-700 dark:bg-[#17253B]/95">
          <Volume2 className="h-4 w-4 text-teal-600 dark:text-teal-300" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            {activePreviewLabel || 'Musik Latar Penenang'}
          </span>
          <button
            type="button"
            onClick={() => {
              if (activePreviewLabel) {
                audioEngine.stopPreview();
                setActivePreviewId(null);
              }
              if (activeAmbientTrack) {
                audioEngine.stopAmbient();
                setActiveAmbientTrack(null);
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
          >
            <Pause className="h-3 w-3" />
            <span>Hentikan</span>
          </button>
        </div>
      )}

      {/* Gentle non-intrusive feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 rounded-2xl border border-teal-300 bg-white px-4 py-3 text-sm font-semibold text-teal-800 shadow-lg dark:border-teal-700 dark:bg-[#17253B] dark:text-teal-200"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
