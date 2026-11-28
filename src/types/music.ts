export type MoodId = 'capek' | 'males' | 'bosan' | 'fokus';

export type GenreCategory = 'semua' | 'tenang' | 'ceria' | 'nusantara';

export interface MiniGlossaryItem {
  term: string;
  simpleMeaning: string;
}

export interface MythVsFact {
  myth: string;
  fact: string;
}

export interface AudioSynthPreset {
  bpm: number;
  waveform: OscillatorType;
  scale: number[];
  chordIntervals: number[][];
  bassPattern: number[];
  rhythmType: 'pop' | 'lofi' | 'jazz' | 'klasik' | 'rock' | 'hiphop' | 'reggae' | 'nusantara';
  ambienceRain?: boolean;
}

export interface GenreInfo {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<GenreCategory, 'semua'>;
  moodFit: MoodId[];
  tempoLabel: string;
  vibeLabel: string;
  originLabel: string;
  illustrationPath: string;
  accentBgLight: string;
  accentBgDark: string;
  accentBorderLight: string;
  accentBorderDark: string;
  accentTextLight: string;
  accentTextDark: string;
  accentHex: string;
  ceritaSantai: string;
  kenapaEnak: string;
  kamusMini: MiniGlossaryItem[];
  funFacts: string[];
  resepSuara: string[];
  kapanCocok: string[];
  contohMusisi: string;
  mitosFakta: MythVsFact;
  audioPreset: AudioSynthPreset;
}

export interface QuizQuestion {
  id: string;
  type: 'cerita' | 'tebak-suara';
  genreId: string;
  question: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PersonalityOption {
  label: string;
  genreTarget: 'lofi' | 'pop' | 'nusantara' | 'jazz' | 'rock';
}

export interface PersonalityQuestion {
  id: string;
  prompt: string;
  options: PersonalityOption[];
}

export interface PersonalityResult {
  genreTarget: 'lofi' | 'pop' | 'nusantara' | 'jazz' | 'rock';
  title: string;
  description: string;
  activityTip: string;
  accentHex: string;
}

export interface QuickFactCard {
  id: string;
  genreName: string;
  title: string;
  fact: string;
  accentHex: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  requirementLabel: string;
  colorHex: string;
}

export type AmbientTrackId = 'hujan-lofi' | 'angklung-pagi' | 'pad-tenang';

export interface SoundLabState {
  presetGenreId: string;
  bpm: number;
  layers: {
    melody: boolean;
    bass: boolean;
    rhythm: boolean;
    rain: boolean;
  };
}
