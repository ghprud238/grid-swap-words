import React from 'react';
import { KeyRound, CheckCircle2, ArrowRight, X, Sparkles, BookOpen } from 'lucide-react';
import { Puzzle } from '../types/puzzle';

interface SolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  puzzle: Puzzle;
  isDailyMode?: boolean;
  onApplySolution: () => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  isOpen,
  onClose,
  puzzle,
  isDailyMode = false,
  onApplySolution
}) => {
  if (!isOpen) return null;

  // Generate friendly step descriptions from solutionSwaps
  const steps = puzzle.solutionSwaps.map(([fromIdx, toIdx], stepIdx) => {
    const fromRow = Math.floor(fromIdx / puzzle.columns) + 1;
    const fromCol = (fromIdx % puzzle.columns) + 1;
    const toRow = Math.floor(toIdx / puzzle.columns) + 1;
    const toCol = (toIdx % puzzle.columns) + 1;

    const fromLetter = puzzle.initialLetters[fromIdx];
    const toLetter = puzzle.initialLetters[toIdx];

    return {
      stepNum: stepIdx + 1,
      fromLetter,
      toLetter,
      description: `Swap tile "${fromLetter}" (Row ${fromRow}, Spot ${fromCol}) with tile "${toLetter}" (Row ${toRow}, Spot ${toCol})`
    };
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border-4 border-amber-400 max-h-[90vh] flex flex-col relative animate-fade-in">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center mb-3">
          <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-inner">
            <KeyRound size={26} />
          </div>
          <h2 className="font-display font-black text-xl text-slate-800">
            Puzzle Solution
          </h2>
          <p className="text-xs text-slate-500">
            {puzzle.title} • {puzzle.rows} Words
          </p>
        </div>

        {isDailyMode && (
          <div className="mb-3 p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-snug">
            ⚠️ <b>Note:</b> Viewing the solution in Daily Challenge marks today’s attempt as <b>Assisted Practice</b>, but you still earn your daily Word Garden decoration!
          </div>
        )}

        <div className="overflow-y-auto flex-1 pr-1 space-y-3 text-xs">
          {/* Target Solved Words */}
          <div className="bg-emerald-50 rounded-2xl p-3 border border-emerald-200">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-2 flex items-center space-x-1">
              <CheckCircle2 size={13} className="text-emerald-600" />
              <span>Correct Target Words:</span>
            </div>

            <div className="space-y-1.5">
              {puzzle.targets.map((word, rIdx) => {
                const clue = puzzle.clues[rIdx];
                const icon = puzzle.clueIcons?.[rIdx] || '📝';

                return (
                  <div
                    key={`sol-word-${rIdx}`}
                    className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-xl border border-emerald-100 shadow-xs"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-base">{icon}</span>
                      <span className="text-[11px] text-slate-600 font-medium truncate max-w-[170px]">
                        Row {rIdx + 1}: {clue}
                      </span>
                    </div>
                    <span className="font-mono font-black text-sm text-emerald-800 tracking-wider">
                      {word}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Swaps */}
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center space-x-1">
              <Sparkles size={13} className="text-amber-500" />
              <span>How to Solve Step-by-Step ({steps.length} {steps.length === 1 ? 'swap' : 'swaps'}):</span>
            </div>

            <div className="space-y-2">
              {steps.map(s => (
                <div
                  key={`step-${s.stepNum}`}
                  className="flex items-start space-x-2.5 p-2 bg-white rounded-xl border border-slate-200"
                >
                  <span className="w-5 h-5 rounded-full bg-amber-400 text-amber-950 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    {s.stepNum}
                  </span>
                  <div className="text-slate-700 leading-tight">
                    {s.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-3 pt-2 border-t border-slate-100 flex space-x-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-2xl border border-slate-300 font-bold text-slate-700 text-xs hover:bg-slate-50 transition"
          >
            I'll Solve It Myself
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onApplySolution();
            }}
            className="flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-1"
          >
            <span>Auto-Solve Board</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
