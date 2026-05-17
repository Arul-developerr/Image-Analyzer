export type Difficulty = 'easy' | 'medium' | 'hard';

export type GameStatus = 'idle' | 'playing' | 'paused' | 'won' | 'lost';

export type AppView = 'home' | 'game' | 'gallery' | 'leaderboard' | 'settings';

export interface ImageItem {
  id: string;
  src: string;
  name: string;
  tags: string[];
  addedAt: number;
  isCustom: boolean;
}

export interface MemoryCard {
  id: string;           // unique instance id
  imageId: string;      // references ImageItem.id
  src: string;
  name: string;
  isFlipped: boolean;
  isMatched: boolean;
  isShaking: boolean;
}

export interface GameState {
  cards: MemoryCard[];
  flippedIds: string[];
  matchedPairs: number;
  totalPairs: number;
  moves: number;
  timeElapsed: number;
  status: GameStatus;
  difficulty: Difficulty;
  score: number;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  moves: number;
  timeSeconds: number;
  difficulty: Difficulty;
  totalPairs: number;
  date: number;
}

export interface AppSettings {
  playerName: string;
  difficulty: Difficulty;
  gridSize: number; // number of pairs
  soundEnabled: boolean;
  animationsEnabled: boolean;
  showTimer: boolean;
  theme: 'dark' | 'light';
}

export interface AppData {
  images: ImageItem[];
  leaderboard: LeaderboardEntry[];
  settings: AppSettings;
}

export const DEFAULT_SETTINGS: AppSettings = {
  playerName: 'Player',
  difficulty: 'medium',
  gridSize: 8,
  soundEnabled: true,
  animationsEnabled: true,
  showTimer: true,
  theme: 'dark',
};

export const DIFFICULTY_CONFIG: Record<Difficulty, {
  label: string;
  timeLimit: number;    // seconds, 0 = no limit
  scoreMultiplier: number;
  pairs: number;
  previewTime: number;  // ms cards are shown before hiding
}> = {
  easy:   { label: 'Easy',   timeLimit: 0,   scoreMultiplier: 1,   pairs: 6,  previewTime: 2000 },
  medium: { label: 'Medium', timeLimit: 120, scoreMultiplier: 1.5, pairs: 8,  previewTime: 1000 },
  hard:   { label: 'Hard',   timeLimit: 90,  scoreMultiplier: 2.5, pairs: 10, previewTime: 500  },
};
