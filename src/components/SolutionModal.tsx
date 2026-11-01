import React, { useState } from 'react';
import { Eye, EyeOff, Sparkles, Hand, CheckCircle2, ArrowRight, Play, Wand2, X, Lock, Info } from 'lucide-react';
import { Puzzle } from '../types/puzzle';

interface SolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  puzzle: Puzzle;
  currentLetters: string[];
  lockedRows: boolean[];
  isDailyMode?: boolean;
  onApplyFullSolution: () => void;
  onApplySingleSwap: (fromIdx: number, toIdx: number) => void;
  onHighlightSwap: (pair: [number, number], message: string) => void;
  onSolveSingleRow: (rowIdx: number) => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  isOpen,
  onClose,
  puzzle,
  currentLetters,
  lockedRows,
  isDailyMode = false,
  onApplyFullSolution,
  onApplySingleSwap,
  onHighlightSwap,
  onSolveSingleRow
}) => {
  const [activeTab, setActiveTab] = useState<'peek' | 'steps' | 'solve'>('peek');
  const [revealedRowIndices, setRevealedRowIndices] = useState<number[]>([]);

  if (!isOpen) return null;

  const targetLetters = puzzle.targets.join('').split('');

  // Find next best swap that will place at least one misplaced letter into its correct home
  const findNextBestSwap = (): { from: number; to: number; fromLetter: string; toLetter: string; targetRow: number } | null => {
    // Collect misplaced indices in unlocked rows
    const misplaced: number[] = [];
    currentLetters.forEach((letter, idx) => {
      const rowIdx = Math.floor(idx / puzzle.columns);
      if (!lockedRows[rowIdx] && letter !== targetLetters[idx]) {
        misplaced.push(idx);
      }
    });

    if (misplaced.length === 0) return null;

    // Look for a pair swap that immediately places a letter in its home spot
    for (const i of misplaced) {
      for (const j of misplaced) {
        if (i !== j) {
          // If swapping i and j fixes index i
          if (currentLetters[j] === targetLetters[i]) {
            return {
              from: j,
              to: i,
              fromLetter: currentLetters[j],
              toLetter: currentLetters[i],
              targetRow: Math.floor(i / puzzle.columns) + 1
            };
          }
        }
      }
    }

    // Fallback: any two misplaced
    if (misplaced.length >= 2) {
      return {
        from: misplaced[0],
        to: misplaced[1],
        fromLetter: currentLetters[misplaced[0]],
        toLetter: currentLetters[misplaced[1]],
        targetRow: Math.floor(misplaced[1] / puzzle.columns) + 1
      };
    }

    return null;
  };

  const nextMove = findNextBestSwap();

  const handleTogglePeekRow = (rIdx: number) => {
    if (revealedRowIndices.includes(rIdx)) {
      setRevealedRowIndices(revealedRowIndices.filter(i => i !== rIdx));
    } else {
      setRevealedRowIndices([...revealedRowIndices, rIdx]);
    }
  };

  const handleRevealAllWords = () => {
    setRevealedRowIndices(Array.from({ length: puzzle.rows }, (_, i) => i));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border-4 border-amber-400 max-h-[92vh] flex flex-col relative animate-fade-in">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-3">
          <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-inner">
            <Sparkles size={24} />
          </div>
          <h2 className="font-display font-black text-xl text-slate-800">
            Solution & Guidance Hub
          </h2>
          <p className="text-xs text-slate-500">
            Choose how much help you want — from gentle peeks to full answers!
          </p>
        </div>

        {isDailyMode && (
          <div className="mb-3 p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-snug flex items-start space-x-2">
            <Info size={15} className="text-amber-600 shrink-0 mt-0.5" />
            <span>
              <b>Daily Challenge Note:</b> Using solution assistance records this attempt as <b>Assisted Practice</b>, but you still earn your daily Word Garden decoration!
            </span>
          </div>
        )}

        {/* Tab Selector */}
        <div className="flex bg-slate-100 rounded-2xl p-1 mb-3 text-xs font-bold font-display">
          <button
            type="button"
            onClick={() => setActiveTab('peek')}
            className={`flex-1 py-2 rounded-xl text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'peek' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Eye size={14} />
            <span>Word Peek</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('steps')}
            className={`flex-1 py-2 rounded-xl text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'steps' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Hand size={14} />
            <span>Next Move</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('solve')}
            className={`flex-1 py-2 rounded-xl text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'solve' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Wand2 size={14} />
            <span>Auto-Solve</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="overflow-y-auto flex-1 pr-1 space-y-3 text-xs">
          {/* TAB 1: WORD PEEK (Row-by-Row) */}
          {activeTab === 'peek' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
                <span>Peek at target words one row at a time:</span>
                <button
                  type="button"
                  onClick={handleRevealAllWords}
                  className="font-bold text-indigo-600 hover:text-indigo-800 underline"
                >
                  Reveal All Words
                </button>
              </div>

              {puzzle.targets.map((word, rIdx) => {
                const isRevealed = revealedRowIndices.includes(rIdx);
                const isAlreadyLocked = lockedRows[rIdx];
                const clue = puzzle.clues[rIdx];
                const icon = puzzle.clueIcons?.[rIdx] || '💡';
                const kidHint = puzzle.definitions?.[rIdx]?.kidHint;

                return (
                  <div
                    key={`row-peek-${rIdx}`}
                    className={`p-3 rounded-2xl border transition-all ${
                      isAlreadyLocked
                        ? 'bg-emerald-50 border-emerald-300'
                        : isRevealed
                        ? 'bg-indigo-50/70 border-indigo-300'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">{icon}</span>
                        <div>
                          <div className="font-bold text-slate-800 text-xs">
                            Row {rIdx + 1}: {clue}
                          </div>
                          {kidHint && isRevealed && (
                            <div className="text-[10px] text-indigo-700 mt-0.5">
                              💡 <i>{kidHint}</i>
                            </div>
                          )}
                        </div>
                      </div>

                      {isAlreadyLocked ? (
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center">
                          <CheckCircle2 size={11} className="mr-1" /> {word}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleTogglePeekRow(rIdx)}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-xs transition flex items-center space-x-1 ${
                            isRevealed
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff size={12} />
                              <span className="font-mono">{word}</span>
                            </>
                          ) : (
                            <>
                              <Eye size={12} />
                              <span>Peek Word</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: NEXT BEST MOVE */}
          {activeTab === 'steps' && (
            <div className="space-y-3">
              {nextMove ? (
                <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-amber-400 text-amber-950 font-black text-base flex items-center justify-center mx-auto mb-2 shadow">
                    👉
                  </div>
                  <h4 className="font-display font-bold text-sm text-amber-950">
                    Recommended Next Swap:
                  </h4>
                  <p className="text-xs text-slate-700 my-2 leading-relaxed">
                    Swap tile <b className="text-indigo-800 font-mono text-sm">"{nextMove.fromLetter}"</b> with tile <b className="text-amber-800 font-mono text-sm">"{nextMove.toLetter}"</b> to help complete <b>Row {nextMove.targetRow}</b>!
                  </p>

                  <div className="flex space-x-2 mt-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onHighlightSwap(
                          [nextMove.from, nextMove.to],
                          `Try swapping "${nextMove.fromLetter}" with "${nextMove.toLetter}"!`
                        );
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-xs shadow transition flex items-center justify-center space-x-1"
                    >
                      <Hand size={14} />
                      <span>Show on Board</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onApplySingleSwap(nextMove.from, nextMove.to);
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition flex items-center justify-center space-x-1"
                    >
                      <Play size={14} />
                      <span>Apply This Swap</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs">
                  All letters are already in their correct places!
                </div>
              )}

              {/* Full Solution Blueprint Summary */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Complete Solved Target Words:
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {puzzle.targets.map((w, idx) => (
                    <div key={w} className="bg-white p-2 rounded-xl border border-slate-200 flex items-center space-x-2">
                      <span className="text-base">{puzzle.clueIcons?.[idx] || '📝'}</span>
                      <span className="font-mono font-bold text-xs text-slate-800">{w}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AUTO-SOLVE */}
          {activeTab === 'solve' && (
            <div className="space-y-3">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-800 text-xs mb-1">
                  Solve Just One Row:
                </h4>
                <p className="text-[11px] text-slate-500 mb-3">
                  Stuck on a particular word? You can automatically arrange and lock that single row, then finish the rest of the puzzle yourself!
                </p>

                <div className="space-y-2">
                  {puzzle.targets.map((w, rIdx) => {
                    const isAlreadyLocked = lockedRows[rIdx];
                    return (
                      <div key={`solve-row-${rIdx}`} className="flex items-center justify-between bg-white p-2 rounded-xl border border-slate-200">
                        <span className="font-bold text-xs text-slate-700">
                          Row {rIdx + 1} ({w})
                        </span>
                        {isAlreadyLocked ? (
                          <span className="text-[10px] text-emerald-600 font-bold">Already Locked ✓</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSolveSingleRow(rIdx);
                            }}
                            className="px-3 py-1 bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold rounded-lg text-xs transition"
                          >
                            Solve Row {rIdx + 1}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Complete Board Solve */}
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-center">
                <h4 className="font-display font-bold text-sm text-emerald-950 mb-1">
                  Auto-Solve Entire Board
                </h4>
                <p className="text-xs text-slate-600 mb-3">
                  Instantly solves and locks all remaining rows and completes the puzzle.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onApplyFullSolution();
                  }}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-display font-black text-xs shadow-md transition flex items-center justify-center space-x-1.5"
                >
                  <Wand2 size={16} />
                  <span>Solve Entire Puzzle</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-slate-100 mt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
          >
            Back to Game Board
          </button>
        </div>
      </div>
    </div>
  );
};
