import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Undo2, Lightbulb, BookOpen, ChevronUp, ChevronDown, CheckCircle2, Lock, Sparkles, HelpCircle, KeyRound, Volume2, Ghost } from 'lucide-react';
import { Puzzle, PuzzlePlayState, SpatialBand, WordDefinition } from '../types/puzzle';
import { Tile } from './Tile';
import { SolutionModal } from './SolutionModal';
import { sound } from '../utils/sound';

interface GameBoardProps {
  puzzle: Puzzle;
  isDailyMode?: boolean;
  onPuzzleCompleted: (moves: number, hintsUsed: number, isAssisted: boolean) => void;
  onExplainWord: (definition: WordDefinition) => void;
  onChangeBand?: (newBand: SpatialBand) => void;
  activeBand: SpatialBand;
  onOpenTutorial?: () => void;
  currentWordLength?: 3 | 4 | 5;
  onChangeWordLength?: (len: 3 | 4 | 5) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  puzzle,
  isDailyMode = false,
  onPuzzleCompleted,
  onExplainWord,
  onChangeBand,
  activeBand,
  onOpenTutorial,
  currentWordLength,
  onChangeWordLength
}) => {
  // Initialize puzzle play state
  const initializeState = useCallback((): PuzzlePlayState => {
    const lockedRows = new Array(puzzle.rows).fill(false);
    puzzle.initiallyLockedRows.forEach(rowIdx => {
      if (rowIdx >= 0 && rowIdx < puzzle.rows) {
        lockedRows[rowIdx] = true;
      }
    });

    return {
      currentLetters: [...puzzle.initialLetters],
      lockedRows,
      selectedTileIndex: null,
      swapHistory: [],
      moveCount: 0,
      hintsUsed: 0,
      isCompleted: false,
      isAssisted: false,
      revealedTargets: new Array(puzzle.rows).fill(false),
      highlightedTiles: [],
      startTime: Date.now()
    };
  }, [puzzle]);

  const [state, setState] = useState<PuzzlePlayState>(initializeState);
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const [showDailyHintWarning, setShowDailyHintWarning] = useState<boolean>(false);
  const [inactivityNotice, setInactivityNotice] = useState<boolean>(false);
  const [showSolutionModal, setShowSolutionModal] = useState<boolean>(false);
  const [ghostGuideEnabled, setGhostGuideEnabled] = useState<boolean>(false);

  // Reset state when puzzle prop changes
  useEffect(() => {
    setState(initializeState());
    setHintMessage(null);
    setInactivityNotice(false);
    setShowSolutionModal(false);
    setGhostGuideEnabled(false);
  }, [puzzle, initializeState]);

  // Gentle inactivity cue: after 45 seconds of no moves, offer dismissible gentle cue
  useEffect(() => {
    if (state.isCompleted) return;
    const timer = setTimeout(() => {
      setInactivityNotice(true);
    }, 45000);
    return () => clearTimeout(timer);
  }, [state.moveCount, state.isCompleted]);

  // Check if a specific row matches its assigned target
  const checkRowMatch = (rowIdx: number, letters: string[]): boolean => {
    const start = rowIdx * puzzle.columns;
    const end = start + puzzle.columns;
    const rowWord = letters.slice(start, end).join('');
    return rowWord === puzzle.targets[rowIdx];
  };

  // Check all rows and update locked rows & completion
  const evaluateBoard = (letters: string[], currentLocked: boolean[]) => {
    const nextLocked = [...currentLocked];
    let newlyLockedRow = false;

    for (let r = 0; r < puzzle.rows; r++) {
      if (!nextLocked[r] && checkRowMatch(r, letters)) {
        nextLocked[r] = true;
        newlyLockedRow = true;
      }
    }

    if (newlyLockedRow) {
      sound.playRowLock();
    }

    const allLocked = nextLocked.every(Boolean);
    return { nextLocked, allLocked, newlyLockedRow };
  };

  // Perform swap between two arbitrary tile indices
  const executeSwap = (fromIndex: number, toIndex: number) => {
    if (state.isCompleted) return;

    const rowFrom = Math.floor(fromIndex / puzzle.columns);
    const rowTo = Math.floor(toIndex / puzzle.columns);

    if (state.lockedRows[rowFrom] || state.lockedRows[rowTo]) {
      sound.playTileSelect();
      return;
    }

    if (inactivityNotice) setInactivityNotice(false);

    const nextLetters = [...state.currentLetters];
    const temp = nextLetters[fromIndex];
    nextLetters[fromIndex] = nextLetters[toIndex];
    nextLetters[toIndex] = temp;

    sound.playTileSwap();

    const { nextLocked, allLocked } = evaluateBoard(nextLetters, state.lockedRows);

    const nextHistory = isDailyMode
      ? state.swapHistory
      : [...state.swapHistory, { from: fromIndex, to: toIndex, previousLetters: state.currentLetters }];

    const nextMoveCount = state.moveCount + 1;

    setState(prev => ({
      ...prev,
      currentLetters: nextLetters,
      lockedRows: nextLocked,
      selectedTileIndex: null,
      swapHistory: nextHistory,
      moveCount: nextMoveCount,
      isCompleted: allLocked,
      endTime: allLocked ? Date.now() : undefined,
      highlightedTiles: []
    }));

    if (allLocked) {
      sound.playPuzzleComplete();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      onPuzzleCompleted(nextMoveCount, state.hintsUsed, state.isAssisted);
    }
  };

  // Handle tile tap / click
  const handleTileClick = (index: number) => {
    if (state.isCompleted) return;

    const rowIdx = Math.floor(index / puzzle.columns);
    if (state.lockedRows[rowIdx]) {
      sound.playTileSelect();
      return;
    }

    if (inactivityNotice) setInactivityNotice(false);

    // If no tile selected yet, select this one
    if (state.selectedTileIndex === null) {
      sound.playTileSelect();
      setState(prev => ({
        ...prev,
        selectedTileIndex: index,
        highlightedTiles: []
      }));
      return;
    }

    // If tapping the already selected tile, deselect it
    if (state.selectedTileIndex === index) {
      sound.playTileSelect();
      setState(prev => ({ ...prev, selectedTileIndex: null }));
      return;
    }

    // Two different tiles selected: execute SWAP!
    executeSwap(state.selectedTileIndex, index);
  };

  // Undo previous swap
  const handleUndo = () => {
    if (state.isCompleted || state.swapHistory.length === 0 || isDailyMode) return;

    sound.playUndo();
    const lastAction = state.swapHistory[state.swapHistory.length - 1];
    const prevHistory = state.swapHistory.slice(0, -1);

    const { nextLocked } = evaluateBoard(lastAction.previousLetters, new Array(puzzle.rows).fill(false));

    setState(prev => ({
      ...prev,
      currentLetters: lastAction.previousLetters,
      lockedRows: nextLocked,
      selectedTileIndex: null,
      swapHistory: prevHistory,
      highlightedTiles: []
    }));
  };

  // Restart puzzle
  const handleRestart = () => {
    sound.playUndo();
    setState(initializeState());
    setHintMessage(null);
  };

  // Progressive Hint
  const executeHint = () => {
    sound.playHint();

    const misplacedIndices: number[] = [];
    const targetLetters = puzzle.targets.join('').split('');

    state.currentLetters.forEach((letter, idx) => {
      const rowIdx = Math.floor(idx / puzzle.columns);
      if (!state.lockedRows[rowIdx]) {
        if (letter !== targetLetters[idx]) {
          misplacedIndices.push(idx);
        }
      }
    });

    if (misplacedIndices.length === 0) {
      setHintMessage('Almost there! Take a close look at the rows.');
      return;
    }

    const hintStep = state.hintsUsed + 1;

    if (hintStep === 1) {
      const pick = misplacedIndices[0];
      setState(prev => ({
        ...prev,
        hintsUsed: prev.hintsUsed + 1,
        highlightedTiles: [pick],
        isAssisted: true
      }));
      setHintMessage(`Tile "${state.currentLetters[pick]}" belongs in a different spot. Tap it to start moving!`);
    } else if (hintStep === 2) {
      let pair: [number, number] | null = null;
      for (const m1 of misplacedIndices) {
        for (const m2 of misplacedIndices) {
          if (m1 !== m2) {
            if (state.currentLetters[m1] === targetLetters[m2] || state.currentLetters[m2] === targetLetters[m1]) {
              pair = [m1, m2];
              break;
            }
          }
        }
        if (pair) break;
      }

      if (!pair && misplacedIndices.length >= 2) {
        pair = [misplacedIndices[0], misplacedIndices[1]];
      }

      if (pair) {
        setState(prev => ({
          ...prev,
          hintsUsed: prev.hintsUsed + 1,
          highlightedTiles: [pair![0], pair![1]],
          isAssisted: true
        }));
        setHintMessage(`Try swapping tile "${state.currentLetters[pair[0]]}" with "${state.currentLetters[pair[1]]}"!`);
      }
    } else {
      const unsolvedRow = state.lockedRows.findIndex(locked => !locked);
      if (unsolvedRow !== -1) {
        const revealed = [...state.revealedTargets];
        revealed[unsolvedRow] = true;
        setState(prev => ({
          ...prev,
          hintsUsed: prev.hintsUsed + 1,
          revealedTargets: revealed,
          isAssisted: true
        }));
        setHintMessage(`Row ${unsolvedRow + 1} target word is "${puzzle.targets[unsolvedRow]}"!`);
      }
    }
  };

  const handleHintClick = () => {
    if (isDailyMode && !state.isAssisted) {
      setShowDailyHintWarning(true);
      return;
    }
    executeHint();
  };

  // Text-to-Speech audio reader for clues
  const handleSpeakClue = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Solution Hub Handlers
  const handleApplyFullSolution = () => {
    sound.playPuzzleComplete();
    const solvedLetters = puzzle.targets.join('').split('');
    const allLocked = new Array(puzzle.rows).fill(true);

    setState(prev => ({
      ...prev,
      currentLetters: solvedLetters,
      lockedRows: allLocked,
      selectedTileIndex: null,
      isCompleted: true,
      isAssisted: true,
      endTime: Date.now()
    }));

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    onPuzzleCompleted(state.moveCount + puzzle.solutionSwaps.length, state.hintsUsed + 1, true);
  };

  const handleApplySingleSwap = (fromIdx: number, toIdx: number) => {
    executeSwap(fromIdx, toIdx);
  };

  const handleHighlightSwap = (pair: [number, number], message: string) => {
    setState(prev => ({
      ...prev,
      selectedTileIndex: pair[0],
      highlightedTiles: [pair[1]]
    }));
    setHintMessage(message);
  };

  const handleSolveSingleRow = (rowIdx: number) => {
    const targetWord = puzzle.targets[rowIdx];
    const targetChars = targetWord.split('');
    const nextLetters = [...state.currentLetters];
    const rowStart = rowIdx * puzzle.columns;

    // For each position in this row, locate the letter from somewhere on the board and swap it in
    for (let c = 0; c < puzzle.columns; c++) {
      const neededChar = targetChars[c];
      const targetPos = rowStart + c;

      if (nextLetters[targetPos] !== neededChar) {
        // Find this character anywhere on an unlocked tile
        let foundIdx = -1;
        for (let i = 0; i < nextLetters.length; i++) {
          const r = Math.floor(i / puzzle.columns);
          if (!state.lockedRows[r] && i !== targetPos && nextLetters[i] === neededChar) {
            foundIdx = i;
            break;
          }
        }

        if (foundIdx !== -1) {
          const tmp = nextLetters[targetPos];
          nextLetters[targetPos] = nextLetters[foundIdx];
          nextLetters[foundIdx] = tmp;
        }
      }
    }

    sound.playRowLock();
    const { nextLocked, allLocked } = evaluateBoard(nextLetters, state.lockedRows);
    nextLocked[rowIdx] = true;

    setState(prev => ({
      ...prev,
      currentLetters: nextLetters,
      lockedRows: nextLocked,
      moveCount: prev.moveCount + 1,
      isAssisted: true,
      isCompleted: allLocked
    }));

    if (allLocked) {
      sound.playPuzzleComplete();
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      onPuzzleCompleted(state.moveCount + 1, state.hintsUsed + 1, true);
    }
  };

  const tileSize = puzzle.columns >= 5 ? 'sm' : puzzle.columns === 4 ? 'md' : 'lg';
  const targetLetters = puzzle.targets.join('').split('');

  return (
    <div className="w-full flex flex-col items-center select-none pb-6">
      {/* Puzzle Title & Swaps Counter (No Ticking Stopwatch) */}
      <div className="w-full max-w-lg px-4 pt-3 pb-2 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="font-display font-bold text-lg text-sky-900 tracking-wide">
              {puzzle.title}
            </h2>
            {isDailyMode && (
              <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2 py-0.5 rounded-full border border-amber-300">
                Daily Expedition
              </span>
            )}
          </div>
          <p className="text-xs text-sky-700/80">
            {puzzle.rows} rows • Drag or tap tiles to swap
          </p>
        </div>

        {/* Swaps Counter with target range */}
        <div className="text-right">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-sky-600">
            Swaps Taken
          </div>
          <div className="font-display font-black text-2xl text-sky-900 leading-tight">
            {state.moveCount}
          </div>
        </div>
      </div>

      {/* Dynamic Interactive Instruction Callout Banner */}
      <div className="w-full max-w-lg px-3 sm:px-4 mb-2">
        <div className={`p-2.5 rounded-2xl border text-xs flex items-center justify-between transition-all ${
          state.selectedTileIndex !== null
            ? 'bg-amber-100 border-amber-400 text-amber-950 ring-2 ring-amber-300'
            : 'bg-sky-50 border-sky-300 text-sky-900 shadow-xs'
        }`}>
          <div className="flex items-center space-x-2">
            {state.selectedTileIndex === null ? (
              <>
                <span className="text-base animate-bounce shrink-0">👆</span>
                <span className="leading-tight">
                  <b>Drag or tap any white letter tile</b> to swap it with another tile!
                </span>
              </>
            ) : (
              <>
                <span className="text-base animate-pulse shrink-0">🔄</span>
                <span className="leading-tight">
                  Selected tile <b>"{state.currentLetters[state.selectedTileIndex]}"</b>! Now tap another tile to SWAP them.
                </span>
              </>
            )}
          </div>

          <div className="flex items-center space-x-1.5 shrink-0 ml-2">
            {/* Ghost Guide Toggle */}
            <button
              type="button"
              onClick={() => setGhostGuideEnabled(!ghostGuideEnabled)}
              className={`p-1.5 rounded-xl border text-[11px] font-bold flex items-center transition ${
                ghostGuideEnabled
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
              }`}
              title="Toggle ghost target letters on tiles"
            >
              <Ghost size={12} className="mr-1" />
              <span>Ghost</span>
            </button>

            {onOpenTutorial && (
              <button
                type="button"
                onClick={onOpenTutorial}
                className="text-[11px] font-bold text-sky-700 hover:text-sky-950 underline flex items-center"
                title="Open visual instructions"
              >
                <HelpCircle size={13} className="mr-0.5" /> Help
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Gentle Inactivity Notice */}
      {inactivityNotice && !state.isCompleted && (
        <div className="max-w-md mx-4 mb-2 p-2.5 bg-sky-50 border border-sky-300 rounded-xl flex items-center justify-between text-xs text-sky-900 shadow-sm animate-fade-in">
          <div className="flex items-center space-x-2">
            <span>💡</span>
            <span>Need a gentle hand? Tap <b>Guidance</b> below to see next moves or word peeks!</span>
          </div>
          <button
            type="button"
            onClick={() => setInactivityNotice(false)}
            className="text-sky-500 hover:text-sky-800 font-bold ml-2 text-sm"
          >
            ✕
          </button>
        </div>
      )}

      {/* Hint Message Banner */}
      {hintMessage && (
        <div className="max-w-md mx-4 mb-3 p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between text-xs text-amber-900 shadow-sm animate-fade-in">
          <div className="flex items-center space-x-2">
            <Sparkles size={16} className="text-amber-600 shrink-0" />
            <span>{hintMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setHintMessage(null)}
            className="text-amber-700 font-bold ml-2 hover:text-amber-950 text-sm"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Grid & Rows Container */}
      <div className="w-full max-w-lg px-2 sm:px-4 py-1">
        <div className="bg-sky-100/90 backdrop-blur rounded-3xl p-3 sm:p-5 shadow-lg border-2 border-sky-200 flex flex-col space-y-3 sm:space-y-4">
          {Array.from({ length: puzzle.rows }).map((_, rowIdx) => {
            const isRowLocked = state.lockedRows[rowIdx];
            const clueText = puzzle.clues[rowIdx];
            const targetWord = puzzle.targets[rowIdx];
            const isRevealed = state.revealedTargets[rowIdx];
            const definition = puzzle.definitions?.[rowIdx];

            return (
              <div
                key={`row-${rowIdx}`}
                className={`p-2 sm:p-2.5 rounded-2xl transition-all duration-300 ${
                  isRowLocked
                    ? 'bg-emerald-100/90 border-2 border-emerald-400 shadow-sm'
                    : 'bg-white/80 border border-sky-200'
                }`}
              >
                {/* Row Header: Row badge, Clue, Speaker & Status (NO giveaway icons!) */}
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <div className="flex items-center space-x-1.5 overflow-hidden">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-sky-200/90 text-sky-900 px-2 py-0.5 rounded-md shrink-0">
                      Row {rowIdx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                      {clueText}
                    </span>

                    {/* Text-to-Speech Clue Reader */}
                    <button
                      type="button"
                      onClick={() => handleSpeakClue(clueText)}
                      className="p-1 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition shrink-0"
                      title="Listen to clue"
                    >
                      <Volume2 size={13} />
                    </button>

                    {isRevealed && (
                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">
                        Target: {targetWord}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-1 shrink-0 ml-1">
                    {isRowLocked ? (
                      <span className="inline-flex items-center text-[11px] font-extrabold text-emerald-800 bg-emerald-200 px-2 py-0.5 rounded-full">
                        <Lock size={10} className="mr-1" /> Locked
                      </span>
                    ) : (
                      definition && (
                        <button
                          type="button"
                          onClick={() => onExplainWord(definition)}
                          className="text-[11px] text-sky-700 hover:text-sky-900 underline font-semibold flex items-center"
                          title="Learn word definition"
                        >
                          <BookOpen size={12} className="mr-1" /> Meaning
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Row Letter Tiles */}
                <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                  {Array.from({ length: puzzle.columns }).map((_, colIdx) => {
                    const tileIndex = rowIdx * puzzle.columns + colIdx;
                    const letter = state.currentLetters[tileIndex];
                    const isSelected = state.selectedTileIndex === tileIndex;
                    const isHighlighted = state.highlightedTiles.includes(tileIndex);
                    const ghostLetter = ghostGuideEnabled ? targetLetters[tileIndex] : null;

                    return (
                      <Tile
                        key={`tile-${tileIndex}`}
                        letter={letter}
                        index={tileIndex}
                        isSelected={isSelected}
                        isLocked={isRowLocked}
                        isHighlighted={isHighlighted}
                        size={tileSize}
                        ghostLetter={ghostLetter}
                        onClick={handleTileClick}
                        onDropSwap={executeSwap}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Controls Toolbar: Undo, Restart, Guidance & Solution, Hint */}
      <div className="w-full max-w-lg px-3 sm:px-4 mt-2.5 flex items-center justify-between gap-1.5 flex-wrap">
        {/* Left Actions */}
        <div className="flex items-center space-x-1.5">
          {!isDailyMode && (
            <button
              type="button"
              disabled={state.swapHistory.length === 0 || state.isCompleted}
              onClick={handleUndo}
              className="flex items-center space-x-1 px-2.5 sm:px-3 py-2 rounded-xl bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold border border-slate-300 shadow-sm transition active:scale-95"
              title="Undo previous swap"
            >
              <Undo2 size={14} />
              <span className="hidden xs:inline">Undo</span>
            </button>
          )}

          <button
            type="button"
            disabled={state.moveCount === 0 || state.isCompleted}
            onClick={handleRestart}
            className="flex items-center space-x-1 px-2.5 sm:px-3 py-2 rounded-xl bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold border border-slate-300 shadow-sm transition active:scale-95"
            title="Restart puzzle"
          >
            <RotateCcw size={14} />
            <span className="hidden xs:inline">Restart</span>
          </button>
        </div>

        {/* Right Actions: Solution Guidance & Hint (Instant Access - No Wait Timer!) */}
        <div className="flex items-center space-x-1.5">
          {/* Solution & Guidance Hub Button */}
          <button
            type="button"
            disabled={state.isCompleted}
            onClick={() => setShowSolutionModal(true)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md transition active:scale-95 border-b-2 border-emerald-800"
            title="Open Solution & Guidance Hub"
          >
            <KeyRound size={14} />
            <span>Guidance</span>
          </button>

          {/* Progressive Hint Button */}
          <button
            type="button"
            disabled={state.isCompleted}
            onClick={handleHintClick}
            className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-amber-950 text-xs font-bold border-b-2 border-amber-600 shadow-sm transition"
            title="Get a progressive hint"
          >
            <Lightbulb size={14} className="fill-amber-950" />
            <span>Hint</span>
            {state.hintsUsed > 0 && (
              <span className="bg-amber-950 text-amber-200 text-[10px] px-1.5 py-0.2 rounded-full font-black">
                {state.hintsUsed}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Word Length / Difficulty Controls */}
      {!isDailyMode && onChangeWordLength ? (
        <div className="w-full max-w-lg px-3 sm:px-4 mt-3 flex items-center justify-between text-xs text-sky-900 bg-white/95 p-2.5 rounded-2xl border border-sky-200 shadow-sm">
          <span className="font-bold flex items-center space-x-1 text-slate-700">
            <span>Word Grid:</span>
          </span>
          <div className="flex items-center space-x-1.5 bg-sky-100 p-1 rounded-xl">
            {([3, 4, 5] as const).map(len => {
              const active = (currentWordLength || puzzle.columns) === len;
              return (
                <button
                  key={len}
                  type="button"
                  onClick={() => onChangeWordLength(len)}
                  className={`px-3 py-1 rounded-lg font-bold text-xs transition ${
                    active
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-sky-800 hover:bg-sky-200/60'
                  }`}
                >
                  {len} Letters
                </button>
              );
            })}
          </div>
        </div>
      ) : !isDailyMode && onChangeBand ? (
        <div className="w-full max-w-lg px-4 mt-3 flex items-center justify-between text-xs text-sky-800 bg-sky-50/80 p-2 rounded-xl border border-sky-200">
          <span className="font-semibold">Puzzle Size:</span>
          <div className="flex items-center space-x-1">
            <button
              type="button"
              disabled={activeBand <= 1}
              onClick={() => onChangeBand((activeBand - 1) as SpatialBand)}
              className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 font-bold text-[11px]"
            >
              <ChevronDown size={14} />
              <span>Gentler (3×3)</span>
            </button>
            <button
              type="button"
              disabled={activeBand >= 4}
              onClick={() => onChangeBand((activeBand + 1) as SpatialBand)}
              className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 font-bold text-[11px]"
            >
              <ChevronUp size={14} />
              <span>Challenging (4×4+)</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Solution & Guidance Hub Modal */}
      <SolutionModal
        isOpen={showSolutionModal}
        onClose={() => setShowSolutionModal(false)}
        puzzle={puzzle}
        currentLetters={state.currentLetters}
        lockedRows={state.lockedRows}
        isDailyMode={isDailyMode}
        onApplyFullSolution={handleApplyFullSolution}
        onApplySingleSwap={handleApplySingleSwap}
        onHighlightSwap={handleHighlightSwap}
        onSolveSingleRow={handleSolveSingleRow}
      />

      {/* Daily Challenge Hint Warning Modal */}
      {showDailyHintWarning && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 text-center shadow-2xl border-4 border-amber-300">
            <div className="text-3xl mb-2">💡</div>
            <h3 className="font-display font-bold text-lg text-slate-800 mb-2">
              Use Free Hint in Daily Challenge?
            </h3>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              In the standardized Daily Challenge, using a hint changes this attempt to <b>Assisted Practice</b> instead of Ranked Competition.
              <br /><br />
              <b>You will still earn your Daily Word Garden decoration!</b>
            </p>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => setShowDailyHintWarning(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-700 text-xs hover:bg-slate-50"
              >
                Keep Trying Ranked
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDailyHintWarning(false);
                  executeHint();
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 font-bold text-amber-950 text-xs shadow"
              >
                Use Hint & Practice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
