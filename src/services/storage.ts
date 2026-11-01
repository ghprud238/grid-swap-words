import { AppState, UserProfile, DailyChallengeEntry, AccessTier, ParentSettings, SpatialBand } from '../types/puzzle';

const STORAGE_KEY = 'grid_swap_words_v1_state';

const ANIMAL_ALIASES = [
  'SunnyFox', 'SwiftOtter', 'CleverOwl', 'BrightPanda',
  'GentleKoala', 'BraveLion', 'MerryRabbit', 'HappyDolphin'
];

export const INITIAL_PARENT_SETTINGS: ParentSettings = {
  adKillSwitch: false,
  dailyReminder: false, // strictly off by default
  dailyPlayLimitMinutes: 0, // no limit by default
  soundVolume: 0.8,
  hapticsEnabled: true,
  showWordDefinitionsInReview: true,
  solutionWaitSeconds: 60 // 60 seconds default wait before solution reveals
};

export const INITIAL_PROFILE: UserProfile = {
  id: 'profile-1',
  alias: 'SunnyFox',
  avatar: 'fox',
  createdAt: Date.now(),
  activeSpatialBand: 1, // Start at Sprout (Band 1)
  autoAdaptationPausedUntilPuzzle: 0,
  recentPuzzleResults: [],
  consecutiveComfortCompletions: 0,
  consecutiveStruggles: 0,
  explainedWordsHistory: [],
  totalPuzzlesSolved: 0,
  unlockedDecorations: ['sunflower', 'palm'], // starter decorations
  gardenLayout: [
    { decorationId: 'sunflower', slotIndex: 4 },
    { decorationId: 'palm', slotIndex: 1 }
  ]
};

export const INITIAL_STATE: AppState = {
  accessTier: 'free',
  activeProfileId: 'profile-1',
  profiles: [INITIAL_PROFILE],
  parentSettings: INITIAL_PARENT_SETTINGS,
  dailyEntries: [],
  unlockedIslands: ['sunny-atoll'],
  bannerImpressionsToday: 0,
  lastBannerDate: new Date().toISOString().slice(0, 10)
};

export class StorageService {
  public static loadState(): AppState {
    if (typeof window === 'undefined') return INITIAL_STATE;
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return INITIAL_STATE;
      const parsed = JSON.parse(data);
      return {
        ...INITIAL_STATE,
        ...parsed,
        parentSettings: {
          ...INITIAL_PARENT_SETTINGS,
          ...(parsed.parentSettings || {})
        }
      };
    } catch (e) {
      console.warn('Failed to parse saved state from localStorage, using defaults.', e);
      return INITIAL_STATE;
    }
  }

  public static saveState(state: AppState): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }

  public static getActiveProfile(state: AppState): UserProfile {
    const found = state.profiles.find(p => p.id === state.activeProfileId);
    return found || state.profiles[0] || INITIAL_PROFILE;
  }

  public static createNewProfile(state: AppState, alias?: string, avatar?: UserProfile['avatar']): { state: AppState; error?: string } {
    // Check profile limits based on tier:
    // Free Explorer: 1 profile
    // Plus: 1 profile
    // Family Collection: up to 4 profiles
    const maxProfiles = state.accessTier === 'family' ? 4 : 1;
    if (state.profiles.length >= maxProfiles) {
      return {
        state,
        error: `Your current tier allows up to ${maxProfiles} local player profile${maxProfiles > 1 ? 's' : ''}. Upgrade to Family Collection in the Parent Area for up to 4 profiles!`
      };
    }

    const nextIdx = state.profiles.length + 1;
    const defaultAlias = alias || ANIMAL_ALIASES[nextIdx % ANIMAL_ALIASES.length];
    const defaultAvatar = avatar || 'panda';

    const newProfile: UserProfile = {
      id: `profile-${Date.now()}`,
      alias: defaultAlias,
      avatar: defaultAvatar,
      createdAt: Date.now(),
      activeSpatialBand: 1,
      autoAdaptationPausedUntilPuzzle: 0,
      recentPuzzleResults: [],
      consecutiveComfortCompletions: 0,
      consecutiveStruggles: 0,
      explainedWordsHistory: [],
      totalPuzzlesSolved: 0,
      unlockedDecorations: ['sunflower'],
      gardenLayout: [{ decorationId: 'sunflower', slotIndex: 4 }]
    };

    const nextState: AppState = {
      ...state,
      profiles: [...state.profiles, newProfile],
      activeProfileId: newProfile.id
    };

    StorageService.saveState(nextState);
    return { state: nextState };
  }

  public static switchProfile(state: AppState, profileId: string): AppState {
    const exists = state.profiles.some(p => p.id === profileId);
    if (!exists) return state;
    const nextState = { ...state, activeProfileId: profileId };
    StorageService.saveState(nextState);
    return nextState;
  }

  public static updateProfile(state: AppState, updated: UserProfile): AppState {
    const profiles = state.profiles.map(p => p.id === updated.id ? updated : p);
    const nextState = { ...state, profiles };
    StorageService.saveState(nextState);
    return nextState;
  }

  public static updateTier(state: AppState, tier: AccessTier): AppState {
    let unlocked = [...state.unlockedIslands];
    if (tier === 'plus') {
      unlocked = Array.from(new Set([...unlocked, 'sunny-atoll', 'coral-lagoon', 'jungle-canopy', 'crystal-cavern']));
    } else if (tier === 'family') {
      unlocked = ['sunny-atoll', 'coral-lagoon', 'jungle-canopy', 'crystal-cavern', 'volcano-peak'];
    }
    const nextState = { ...state, accessTier: tier, unlockedIslands: unlocked };
    StorageService.saveState(nextState);
    return nextState;
  }

  public static resetAllProgress(): AppState {
    localStorage.removeItem(STORAGE_KEY);
    return INITIAL_STATE;
  }
}
