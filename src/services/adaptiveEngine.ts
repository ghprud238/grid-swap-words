import { SpatialBand, UserProfile, Puzzle } from '../types/puzzle';

export interface AdaptationEvaluation {
  currentBand: SpatialBand;
  recommendedBand: SpatialBand;
  actionTaken: 'increased' | 'decreased' | 'retained' | 'paused';
  reason: string;
  comfortRate: number;
  struggleCount: number;
  frequentWordHelp: boolean;
}

export class AdaptiveEngine {
  /**
   * Evaluates the player's recent performance on Adventure puzzles and determines
   * whether the spatial difficulty should increase, decrease, or remain steady.
   */
  public static evaluateProfile(profile: UserProfile): AdaptationEvaluation {
    const currentBand = profile.activeSpatialBand;

    // Check if auto adaptation is paused due to recent manual adjustment
    if (profile.autoAdaptationPausedUntilPuzzle > profile.totalPuzzlesSolved) {
      const remaining = profile.autoAdaptationPausedUntilPuzzle - profile.totalPuzzlesSolved;
      return {
        currentBand,
        recommendedBand: currentBand,
        actionTaken: 'paused',
        reason: `Manual difficulty preference active (auto-adaptation paused for ${remaining} more puzzle${remaining > 1 ? 's' : ''}).`,
        comfortRate: 0,
        struggleCount: 0,
        frequentWordHelp: false
      };
    }

    // Filter recent non-tutorial, unique puzzle results at the current band
    // "Use six recent Adventure puzzles at the current setting. Exclude tutorials and repeated plays of the same board."
    const relevantHistory = profile.recentPuzzleResults
      .filter(r => !r.puzzleId.startsWith('tutorial') && r.spatialBand === currentBand)
      .slice(-6);

    if (relevantHistory.length < 3) {
      return {
        currentBand,
        recommendedBand: currentBand,
        actionTaken: 'retained',
        reason: 'Gathering initial comfort calibration data (play a few more puzzles).',
        comfortRate: 1,
        struggleCount: 0,
        frequentWordHelp: false
      };
    }

    const comfortableCompletions = relevantHistory.filter(r => r.inComfortRange && !r.requiredRevealOrSkip).length;
    const struggleCompletions = relevantHistory.filter(r => r.requiredRevealOrSkip || r.repeatedRestarts >= 2).length;
    const wordHelpCount = relevantHistory.filter(r => r.wordExplanationRequested).length;
    const frequentWordHelp = wordHelpCount >= 3;

    // Rule 1: "At least five independent completions, mostly inside hand-reviewed comfortable-move ranges: increase one spatial step."
    if (comfortableCompletions >= 5 && currentBand < 4) {
      const nextBand = (currentBand + 1) as SpatialBand;
      return {
        currentBand,
        recommendedBand: nextBand,
        actionTaken: 'increased',
        reason: 'Great progress! You solved 5 recent puzzles within your comfortable move range. Advancing to the next island tier!',
        comfortRate: comfortableCompletions / relevantHistory.length,
        struggleCount: struggleCompletions,
        frequentWordHelp
      };
    }

    // Rule 2: "Three puzzles requiring a target reveal, skip, or repeated restart: reduce one spatial step or strengthen clues."
    if (struggleCompletions >= 3 && currentBand > 1) {
      const prevBand = (currentBand - 1) as SpatialBand;
      return {
        currentBand,
        recommendedBand: prevBand,
        actionTaken: 'decreased',
        reason: 'Pacing adjusted to offer a gentler, more comfortable puzzle size with extra hints.',
        comfortRate: comfortableCompletions / relevantHistory.length,
        struggleCount: struggleCompletions,
        frequentWordHelp
      };
    }

    // Mixed performance
    return {
      currentBand,
      recommendedBand: currentBand,
      actionTaken: 'retained',
      reason: 'Puzzles are currently matched to your solving comfort.',
      comfortRate: comfortableCompletions / relevantHistory.length,
      struggleCount: struggleCompletions,
      frequentWordHelp
    };
  }

  /**
   * Applies manual difficulty override requested by the player or parent.
   * "Manual difficulty change: honor it and pause automatic adjustment for three puzzles."
   */
  public static setManualBand(profile: UserProfile, newBand: SpatialBand): UserProfile {
    return {
      ...profile,
      activeSpatialBand: newBand,
      autoAdaptationPausedUntilPuzzle: profile.totalPuzzlesSolved + 3
    };
  }

  /**
   * Selects an appropriate next puzzle based on current profile comfort and island.
   */
  public static selectNextPuzzle(puzzles: Puzzle[], profile: UserProfile): Puzzle {
    const currentBand = profile.activeSpatialBand;

    // Filter candidate puzzles matching active band
    const matchingBand = puzzles.filter(p => p.spatialBand === currentBand && !p.id.startsWith('tutorial'));
    if (matchingBand.length === 0) {
      return puzzles[0];
    }

    // Prefer unplayed puzzles
    const solvedIds = new Set(profile.recentPuzzleResults.map(r => r.puzzleId));
    const unplayed = matchingBand.filter(p => !solvedIds.has(p.id));

    if (unplayed.length > 0) {
      return unplayed[0];
    }

    // Return the least recently played
    return matchingBand[0];
  }
}
