export type SpatialBand = 1 | 2 | 3 | 4; // 1: Sprout (3x3), 2: Explorer (4x4), 3: Builder (4x4), 4: Trailblazer (4x5)

export type BandName = 'Sprout' | 'Explorer' | 'Builder' | 'Trailblazer';

export interface WordDefinition {
  word: string;
  partOfSpeech: string;
  definition: string;
  exampleSentence: string;
  kidHint: string;
}

export interface Puzzle {
  id: string;
  version: number;
  title: string;
  islandId: string;
  rows: number;
  columns: number;
  targets: string[];
  clues: string[];
  clueIcons?: string[]; // cute emojis / icons for visual clues
  definitions?: WordDefinition[];
  initialLetters: string[]; // length = rows * columns
  initiallyLockedRows: number[]; // row indices that start solved
  solutionSwaps: [number, number][]; // pairs of grid indices [fromIndex, toIndex]
  spatialBand: SpatialBand;
  vocabularyBand: number;
  comfortableMoveRange: [number, number]; // [minMoves, maxMoves]
  explanationNotes?: string;
}

export interface PuzzlePlayState {
  currentLetters: string[];
  lockedRows: boolean[]; // whether row i is locked
  selectedTileIndex: number | null;
  swapHistory: { from: number; to: number; previousLetters: string[] }[];
  moveCount: number;
  hintsUsed: number;
  isCompleted: boolean;
  isAssisted: boolean;
  revealedTargets: boolean[];
  highlightedTiles: number[]; // tiles suggested by hint
  startTime: number;
  endTime?: number;
}

export type AvatarId = 'fox' | 'owl' | 'bear' | 'rabbit' | 'dolphin' | 'lion' | 'panda' | 'koala';

export interface UserProfile {
  id: string;
  alias: string;
  avatar: AvatarId;
  createdAt: number;
  activeSpatialBand: SpatialBand;
  autoAdaptationPausedUntilPuzzle: number; // pause counter for manual adjustment
  recentPuzzleResults: {
    puzzleId: string;
    moves: number;
    inComfortRange: boolean;
    requiredRevealOrSkip: boolean;
    repeatedRestarts: number;
    wordExplanationRequested: boolean;
    spatialBand: SpatialBand;
    vocabularyBand: number;
    timestamp: number;
  }[];
  consecutiveComfortCompletions: number;
  consecutiveStruggles: number;
  explainedWordsHistory: string[];
  totalPuzzlesSolved: number;
  unlockedDecorations: string[]; // IDs of earned decorations
  gardenLayout: { decorationId: string; slotIndex: number }[];
}

export interface DailyChallengeEntry {
  date: string; // YYYY-MM-DD (UTC)
  division: 'Sprout' | 'Explorer' | 'Builder';
  completed: boolean;
  swaps: number;
  isAssistedPractice: boolean; // true if hint was used
  timestamp: number;
  profileId: string;
}

export interface GardenDecoration {
  id: string;
  name: string;
  icon: string;
  category: 'flora' | 'fauna' | 'monument' | 'crystal' | 'landmark';
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export type AccessTier = 'free' | 'plus' | 'family';

export interface ParentSettings {
  adKillSwitch: boolean; // kill switch removes all ads even on free tier
  dailyReminder: boolean; // strictly off by default
  dailyPlayLimitMinutes: number; // 0 = no limit, or 15, 30, 45, 60
  soundVolume: number; // 0 to 1
  hapticsEnabled: boolean;
  showWordDefinitionsInReview: boolean;
  solutionWaitSeconds: number; // Configurable wait time (e.g. 0, 30, 60, 90, 120 seconds) before solution unlocks
}

export interface AppState {
  accessTier: AccessTier;
  activeProfileId: string;
  profiles: UserProfile[];
  parentSettings: ParentSettings;
  dailyEntries: DailyChallengeEntry[];
  unlockedIslands: string[];
  bannerImpressionsToday: number;
  lastBannerDate: string;
}
