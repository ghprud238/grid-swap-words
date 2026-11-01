import React from 'react';
import { Trophy, Star, ArrowRight, Sparkles } from 'lucide-react';
import { Puzzle, WordDefinition } from '../types/puzzle';
import { GARDEN_DECORATIONS } from '../data/puzzles';

interface VictoryModalProps {
  isOpen: boolean;
  puzzle: Puzzle;
  moves: number;
  hintsUsed: number;
  isAssisted: boolean;
  unlockedDecorationId?: string;
  onNextPuzzle: () => void;
  onGoToGarden: () => void;
  showBanner: boolean;
  onDismissBanner: () => void;
  onOpenStore: () => void;
  onExplainWord: (def: WordDefinition) => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  puzzle,
  moves,
  hintsUsed,
  isAssisted,
  unlockedDecorationId,
  onNextPuzzle,
  onGoToGarden,
  showBanner,
  onDismissBanner,
  onOpenStore,
  onExplainWord
}) => {
  if (!isOpen) return null;

  const earnedDec = unlockedDecorationId ? GARDEN_DECORATIONS[unlockedDecorationId] : null;

  // Star calculation based on move efficiency
  const [minMoves, maxMoves] = puzzle.comfortableMoveRange;
  let stars = 3;
  if (moves > maxMoves + 2 || hintsUsed >= 2) {
    stars = 1;
  } else if (moves > maxMoves || hintsUsed === 1) {
    stars = 2;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-4 border-amber-300 text-center flex flex-col space-y-4 animate-bounce-short">
        {/* Victory Header */}
        <div>
          <div className="text-5xl mb-1 filter drop-shadow">🎉</div>
          <h2 className="font-display font-black text-2xl text-sky-950">
            Puzzle Solved!
          </h2>
          <p className="text-xs text-sky-700">
            {puzzle.title} • {moves} Swaps
            {isAssisted && ' (Assisted Practice)'}
          </p>
        </div>

        {/* Stars */}
        <div className="flex justify-center space-x-2 py-1">
          {[1, 2, 3].map(s => (
            <Star
              key={s}
              size={36}
              className={`transition-all duration-300 ${
                s <= stars
                  ? 'fill-amber-400 text-amber-500 scale-110 drop-shadow'
                  : 'fill-slate-200 text-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Unlocked Garden Decoration Banner */}
        {earnedDec && (
          <div className="p-3.5 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-300 rounded-2xl flex items-center space-x-3 text-left">
            <span className="text-4xl shrink-0 drop-shadow">{earnedDec.icon}</span>
            <div className="flex-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 flex items-center space-x-1">
                <Sparkles size={11} />
                <span>New Garden Decoration Unlocked!</span>
              </div>
              <div className="font-display font-bold text-sm text-emerald-950">
                {earnedDec.name}
              </div>
              <p className="text-[11px] text-slate-600 leading-tight mt-0.5">
                {earnedDec.description}
              </p>
            </div>
          </div>
        )}

        {/* Solved Words Review */}
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-left">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Completed Words in this Puzzle:
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {puzzle.targets.map((word, idx) => {
              const def = puzzle.definitions?.[idx];

              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => def && onExplainWord(def)}
                  className="flex items-center space-x-2 p-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 transition text-left"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded shrink-0">
                    Row {idx + 1}
                  </span>
                  <div className="overflow-hidden">
                    <span className="font-mono font-bold text-xs text-slate-800">{word}</span>
                    {def && (
                      <span className="block text-[9px] text-indigo-600 font-semibold">
                        Meaning →
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-1">
          <button
            type="button"
            onClick={onGoToGarden}
            className="flex-1 py-3 rounded-2xl border-2 border-indigo-200 bg-indigo-50 hover:bg-indigo-100 font-bold text-indigo-900 text-xs shadow-sm transition flex items-center justify-center space-x-1.5"
          >
            <Trophy size={16} className="text-amber-500" />
            <span>Trophy Album</span>
          </button>

          <button
            type="button"
            onClick={onNextPuzzle}
            className="flex-1 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-amber-950 font-display font-black text-xs shadow-md transition flex items-center justify-center space-x-1.5 border-b-2 border-amber-600"
          >
            <span>Next Challenge</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
