import React, { useState, useEffect } from 'react';
import { AppState, Puzzle, SpatialBand, WordDefinition } from './types/puzzle';
import { StorageService } from './services/storage';
import { sound } from './utils/sound';
import { AdaptiveEngine } from './services/adaptiveEngine';
import { TUTORIAL_PUZZLE, ADVENTURE_PUZZLES, GARDEN_DECORATIONS } from './data/puzzles';
import { ProceduralPuzzleGenerator } from './services/puzzleGenerator';

// Components
import { Header } from './components/Header';
import { GameBoard } from './components/GameBoard';
import { IslandSelector } from './components/IslandSelector';
import { DailyChallengeModal } from './components/DailyChallengeModal';
import { TrophyShowcase } from './components/TrophyShowcase';
import { LeaderboardModal } from './components/LeaderboardModal';
import { TutorialModal } from './components/TutorialModal';
import { WordExplainerModal } from './components/WordExplainerModal';
import { ParentGateModal } from './components/ParentGateModal';
import { ParentDashboardModal } from './components/ParentDashboardModal';
import { VictoryModal } from './components/VictoryModal';
import { MobileFrame } from './components/MobileFrame';
import { Map, ArrowLeft, HelpCircle } from 'lucide-react';

export const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(StorageService.loadState);
  const [activeTab, setActiveTab] = useState<'adventure' | 'daily' | 'garden' | 'leaderboard'>('adventure');
  const [adventureView, setAdventureView] = useState<'play' | 'map'>('play');
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [currentWordLength, setCurrentWordLength] = useState<3 | 4 | 5>(4);
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle>(() =>
    ProceduralPuzzleGenerator.generateChallengePuzzle(1, 4)
  );

  // Active Daily Mode play
  const [isDailyPlaying, setIsDailyPlaying] = useState<boolean>(false);
  const [dailyPuzzle, setDailyPuzzle] = useState<Puzzle | null>(null);
  const [dailyDivision, setDailyDivision] = useState<'Sprout' | 'Explorer' | 'Builder'>('Explorer');
  const [isDailyRanked, setIsDailyRanked] = useState<boolean>(true);

  // Modals
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);
  const [activeWordDefinition, setActiveWordDefinition] = useState<WordDefinition | null>(null);
  const [isParentGateOpen, setIsParentGateOpen] = useState<boolean>(false);
  const [isParentDashboardOpen, setIsParentDashboardOpen] = useState<boolean>(false);

  // Victory Modal State
  const [victoryData, setVictoryData] = useState<{
    isOpen: boolean;
    moves: number;
    hintsUsed: number;
    isAssisted: boolean;
    unlockedDecId?: string;
  }>({
    isOpen: false,
    moves: 0,
    hintsUsed: 0,
    isAssisted: false
  });

  // UI Settings
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(false);

  const activeProfile = StorageService.getActiveProfile(appState);

  // Sync sound manager with state
  useEffect(() => {
    sound.setSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  // Open tutorial on very first launch if no puzzles solved yet
  useEffect(() => {
    if (activeProfile.totalPuzzlesSolved === 0 && !localStorage.getItem('tutorial_seen_v1')) {
      setIsTutorialOpen(true);
      localStorage.setItem('tutorial_seen_v1', 'true');
    }
  }, [activeProfile.totalPuzzlesSolved]);

  // Handler: Change Difficulty Band manually
  const handleChangeBand = (newBand: SpatialBand) => {
    const updatedProfile = AdaptiveEngine.setManualBand(activeProfile, newBand);
    const nextState = StorageService.updateProfile(appState, updatedProfile);
    setAppState(nextState);

    // Switch to a puzzle of that band
    const nextPuzzle = AdaptiveEngine.selectNextPuzzle(ADVENTURE_PUZZLES, updatedProfile);
    setCurrentPuzzle(nextPuzzle);
  };

  // Handler: Puzzle Solved
  const handlePuzzleCompleted = (moves: number, hintsUsed: number, isAssisted: boolean) => {
    const activePuz = isDailyPlaying && dailyPuzzle ? dailyPuzzle : currentPuzzle;
    const [minComfort, maxComfort] = activePuz.comfortableMoveRange;
    const inComfortRange = moves >= minComfort && moves <= maxComfort;

    // Pick a decoration reward to unlock if not already unlocked
    const allDecIds = Object.keys(GARDEN_DECORATIONS);
    const unearned = allDecIds.filter(id => !activeProfile.unlockedDecorations.includes(id));
    const nextDecToUnlock = unearned.length > 0 ? unearned[0] : undefined;

    const nextUnlockedDecs = nextDecToUnlock
      ? [...activeProfile.unlockedDecorations, nextDecToUnlock]
      : activeProfile.unlockedDecorations;

    // If Daily Challenge, record daily entry
    if (isDailyPlaying && dailyPuzzle) {
      const todayDate = dailyPuzzle.id.split('-')[1] || new Date().toISOString().slice(0, 10);
      const nextDailyEntries = [
        ...appState.dailyEntries.filter(e => !(e.date === todayDate && e.profileId === activeProfile.id)),
        {
          date: todayDate,
          division: dailyDivision,
          completed: true,
          swaps: moves,
          isAssistedPractice: isAssisted,
          timestamp: Date.now(),
          profileId: activeProfile.id
        }
      ];

      const updatedProfile = {
        ...activeProfile,
        totalPuzzlesSolved: activeProfile.totalPuzzlesSolved + 1,
        unlockedDecorations: nextUnlockedDecs
      };

      const nextState = {
        ...appState,
        dailyEntries: nextDailyEntries,
        profiles: appState.profiles.map(p => p.id === updatedProfile.id ? updatedProfile : p)
      };

      StorageService.saveState(nextState);
      setAppState(nextState);
    } else {
      // Adventure puzzle: update adaptive engine metrics
      const newResult = {
        puzzleId: currentPuzzle.id,
        moves,
        inComfortRange,
        requiredRevealOrSkip: hintsUsed >= 3,
        repeatedRestarts: 0,
        wordExplanationRequested: false,
        spatialBand: currentPuzzle.spatialBand,
        vocabularyBand: currentPuzzle.vocabularyBand,
        timestamp: Date.now()
      };

      const updatedProfile = {
        ...activeProfile,
        totalPuzzlesSolved: activeProfile.totalPuzzlesSolved + 1,
        recentPuzzleResults: [...activeProfile.recentPuzzleResults, newResult],
        unlockedDecorations: nextUnlockedDecs
      };

      // Run adaptation evaluation
      const adaptation = AdaptiveEngine.evaluateProfile(updatedProfile);
      if (adaptation.actionTaken === 'increased' || adaptation.actionTaken === 'decreased') {
        updatedProfile.activeSpatialBand = adaptation.recommendedBand;
      }

      const nextState = StorageService.updateProfile(appState, updatedProfile);
      setAppState(nextState);
    }

    // Show Victory Modal
    setVictoryData({
      isOpen: true,
      moves,
      hintsUsed,
      isAssisted,
      unlockedDecId: nextDecToUnlock
    });
  };

  // Handler: Change Word Length
  const handleWordLengthChange = (len: 3 | 4 | 5) => {
    setCurrentWordLength(len);
    const nextPuzzle = ProceduralPuzzleGenerator.generateChallengePuzzle(currentLevel, len);
    setCurrentPuzzle(nextPuzzle);
  };

  // Next Puzzle action from Victory Modal (generates next challenge immediately!)
  const handleNextPuzzle = () => {
    setVictoryData(prev => ({ ...prev, isOpen: false }));

    if (isDailyPlaying) {
      setIsDailyPlaying(false);
      setDailyPuzzle(null);
      setActiveTab('daily');
    } else {
      const nextLevel = currentLevel + 1;
      setCurrentLevel(nextLevel);
      const next = ProceduralPuzzleGenerator.generateChallengePuzzle(nextLevel, currentWordLength);
      setCurrentPuzzle(next);
      setAdventureView('play');
    }
  };

  const handleStartDailyPuzzle = (
    puzzle: Puzzle,
    division: 'Sprout' | 'Explorer' | 'Builder',
    isRanked: boolean
  ) => {
    setDailyPuzzle(puzzle);
    setDailyDivision(division);
    setIsDailyRanked(isRanked);
    setIsDailyPlaying(true);
  };

  const handleMarkWordExplained = (word: string) => {
    if (!activeProfile.explainedWordsHistory.includes(word)) {
      const nextProfile = {
        ...activeProfile,
        explainedWordsHistory: [...activeProfile.explainedWordsHistory, word]
      };
      const nextState = StorageService.updateProfile(appState, nextProfile);
      setAppState(nextState);
    }
  };

  const handleUpdateGardenLayout = (newLayout: { decorationId: string; slotIndex: number }[]) => {
    const nextProfile = { ...activeProfile, gardenLayout: newLayout };
    const nextState = StorageService.updateProfile(appState, nextProfile);
    setAppState(nextState);
  };

  // Check if contextual banner is eligible
  const isBannerEligible =
    appState.accessTier === 'free' &&
    !appState.parentSettings.adKillSwitch &&
    activeProfile.totalPuzzlesSolved >= 3 &&
    appState.bannerImpressionsToday < 3;

  return (
    <MobileFrame isMobileFrame={isMobileFrame}>
      {/* Top Header & Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={tab => {
          setIsDailyPlaying(false);
          setActiveTab(tab);
        }}
        profile={activeProfile}
        accessTier={appState.accessTier}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        isMobileFrame={isMobileFrame}
        onToggleMobileFrame={() => setIsMobileFrame(!isMobileFrame)}
        onOpenParentGate={() => setIsParentGateOpen(true)}
        onOpenProfileModal={() => setActiveTab('leaderboard')}
        gardenCount={activeProfile.unlockedDecorations.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-start overflow-y-auto">
        {/* TAB 1: ADVENTURE MODE */}
        {activeTab === 'adventure' && (
          <div className="w-full flex flex-col items-center">
            {/* Adventure Sub-Bar: Map vs Play toggle */}
            <div className="w-full max-w-lg px-4 pt-2.5 flex items-center justify-between">
              {adventureView === 'play' ? (
                <button
                  type="button"
                  onClick={() => setAdventureView('map')}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-sky-900 font-bold text-xs shadow-sm transition active:scale-95 border border-sky-300"
                >
                  <Map size={14} className="text-sky-600" />
                  <span>Island Map</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setAdventureView('play')}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-sky-900 font-bold text-xs shadow-sm transition active:scale-95 border border-sky-300"
                >
                  <ArrowLeft size={14} className="text-sky-600" />
                  <span>Resume Current Board</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsTutorialOpen(true)}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-sky-800/80 hover:bg-sky-800 text-sky-200 font-bold text-xs border border-sky-500/40"
              >
                <HelpCircle size={13} />
                <span>Tutorial</span>
              </button>
            </div>

            {adventureView === 'play' ? (
              <GameBoard
                puzzle={currentPuzzle}
                isDailyMode={false}
                activeBand={activeProfile.activeSpatialBand}
                onChangeBand={handleChangeBand}
                currentWordLength={currentWordLength}
                onChangeWordLength={handleWordLengthChange}
                onPuzzleCompleted={handlePuzzleCompleted}
                onExplainWord={setActiveWordDefinition}
                onOpenTutorial={() => setIsTutorialOpen(true)}
              />
            ) : (
              <IslandSelector
                currentPuzzleId={currentPuzzle.id}
                profile={activeProfile}
                accessTier={appState.accessTier}
                unlockedIslands={appState.unlockedIslands}
                onSelectPuzzle={p => {
                  setCurrentPuzzle(p);
                  setAdventureView('play');
                }}
                onOpenStore={() => {
                  setIsParentGateOpen(true);
                }}
              />
            )}
          </div>
        )}

        {/* TAB 2: DAILY CHALLENGE MODE */}
        {activeTab === 'daily' && (
          <div className="w-full flex flex-col items-center">
            {isDailyPlaying && dailyPuzzle ? (
              <div className="w-full flex flex-col items-center">
                <div className="w-full max-w-lg px-4 pt-2.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setIsDailyPlaying(false);
                      setDailyPuzzle(null);
                    }}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-sky-900 font-bold text-xs shadow-sm transition border border-sky-300"
                  >
                    <ArrowLeft size={14} className="text-sky-600" />
                    <span>Back to Daily Menu</span>
                  </button>

                  <span className="text-xs font-bold text-amber-300">
                    {isDailyRanked ? '🏆 Ranked Attempt' : '📝 Assisted Practice'}
                  </span>
                </div>

                <GameBoard
                  puzzle={dailyPuzzle}
                  isDailyMode={true}
                  activeBand={activeProfile.activeSpatialBand}
                  onPuzzleCompleted={handlePuzzleCompleted}
                  onExplainWord={setActiveWordDefinition}
                  onOpenTutorial={() => setIsTutorialOpen(true)}
                />
              </div>
            ) : (
              <DailyChallengeModal
                accessTier={appState.accessTier}
                dailyEntries={appState.dailyEntries}
                activeProfileId={activeProfile.id}
                onStartDailyPuzzle={handleStartDailyPuzzle}
              />
            )}
          </div>
        )}

        {/* TAB 3: TROPHY ALBUM (Clean, Non-Confusing Progression) */}
        {activeTab === 'garden' && (
          <TrophyShowcase
            profile={activeProfile}
            totalPuzzlesSolved={activeProfile.totalPuzzlesSolved}
            currentLevel={currentLevel}
            onBackToGame={() => {
              setActiveTab('adventure');
              setAdventureView('play');
            }}
          />
        )}

        {/* TAB 4: LEADERBOARD & LOCAL PROFILES */}
        {activeTab === 'leaderboard' && (
          <LeaderboardModal
            appState={appState}
            onSelectProfile={id => {
              const nextState = StorageService.switchProfile(appState, id);
              setAppState(nextState);
            }}
            onStateUpdated={setAppState}
            onOpenStore={() => setIsParentGateOpen(true)}
          />
        )}
      </main>

      {/* MODALS */}

      {/* Tutorial Modal */}
      <TutorialModal
        isOpen={isTutorialOpen}
        onClose={() => setIsTutorialOpen(false)}
        onPlayTutorialPuzzle={() => {
          setCurrentPuzzle(TUTORIAL_PUZZLE);
          setAdventureView('play');
          setActiveTab('adventure');
        }}
      />

      {/* Word Explainer / Dictionary Modal */}
      <WordExplainerModal
        definition={activeWordDefinition}
        onClose={() => setActiveWordDefinition(null)}
        onMarkExplained={handleMarkWordExplained}
      />

      {/* Parent Gate (Multiplication check) */}
      <ParentGateModal
        isOpen={isParentGateOpen}
        onClose={() => setIsParentGateOpen(false)}
        onSuccess={() => {
          setIsParentGateOpen(false);
          setIsParentDashboardOpen(true);
        }}
      />

      {/* Parent Dashboard & Three-Tier Store */}
      <ParentDashboardModal
        isOpen={isParentDashboardOpen}
        onClose={() => setIsParentDashboardOpen(false)}
        appState={appState}
        onUpdateState={setAppState}
      />

      {/* Victory Celebration Modal */}
      <VictoryModal
        isOpen={victoryData.isOpen}
        puzzle={isDailyPlaying && dailyPuzzle ? dailyPuzzle : currentPuzzle}
        moves={victoryData.moves}
        hintsUsed={victoryData.hintsUsed}
        isAssisted={victoryData.isAssisted}
        unlockedDecorationId={victoryData.unlockedDecId}
        onNextPuzzle={handleNextPuzzle}
        onGoToGarden={() => {
          setVictoryData(prev => ({ ...prev, isOpen: false }));
          setActiveTab('garden');
        }}
        showBanner={isBannerEligible}
        onDismissBanner={() => {
          // dismiss banner
        }}
        onOpenStore={() => {
          setVictoryData(prev => ({ ...prev, isOpen: false }));
          setIsParentGateOpen(true);
        }}
        onExplainWord={setActiveWordDefinition}
      />
    </MobileFrame>
  );
};
