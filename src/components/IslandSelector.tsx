import React from 'react';
import { Lock, CheckCircle2, Play, Sparkles } from 'lucide-react';
import { ISLANDS, ADVENTURE_PUZZLES } from '../data/puzzles';
import { Puzzle, UserProfile, AccessTier } from '../types/puzzle';

interface IslandSelectorProps {
  currentPuzzleId: string;
  profile: UserProfile;
  accessTier: AccessTier;
  unlockedIslands: string[];
  onSelectPuzzle: (puzzle: Puzzle) => void;
  onOpenStore: () => void;
}

export const IslandSelector: React.FC<IslandSelectorProps> = ({
  currentPuzzleId,
  profile,
  accessTier,
  unlockedIslands,
  onSelectPuzzle,
  onOpenStore
}) => {
  const solvedPuzzleIds = new Set(profile.recentPuzzleResults.map(r => r.puzzleId));

  return (
    <div className="w-full max-w-lg mx-auto p-4 select-none pb-12">
      <div className="text-center mb-4">
        <h2 className="font-display font-black text-2xl text-white tracking-wide drop-shadow">
          Island Map
        </h2>
        <p className="text-xs text-sky-200">
          Choose an island destination and explore its word challenges!
        </p>
      </div>

      <div className="space-y-4">
        {ISLANDS.map(island => {
          const isUnlocked = island.isFree || unlockedIslands.includes(island.id) || accessTier !== 'free';
          const islandPuzzles = ADVENTURE_PUZZLES.filter(p => p.islandId === island.id);
          const solvedCount = islandPuzzles.filter(p => solvedPuzzleIds.has(p.id)).length;

          return (
            <div
              key={island.id}
              className={`rounded-3xl p-4 shadow-xl border-2 transition-all ${
                isUnlocked
                  ? 'bg-white/95 border-sky-300'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400'
              }`}
            >
              {/* Island Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2.5">
                  <span className="text-3xl filter drop-shadow">{island.icon}</span>
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <h3 className={`font-display font-bold text-base ${isUnlocked ? 'text-slate-800' : 'text-slate-300'}`}>
                        {island.name}
                      </h3>
                      {!island.isFree && !isUnlocked && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full">
                          Plus Pack
                        </span>
                      )}
                    </div>
                    <p className={`text-xs ${isUnlocked ? 'text-slate-500' : 'text-slate-400'} line-clamp-1`}>
                      {island.description}
                    </p>
                  </div>
                </div>

                {isUnlocked ? (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full shrink-0">
                    {solvedCount}/{islandPuzzles.length} Solved
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenStore}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-xs shadow transition shrink-0"
                  >
                    <Lock size={12} />
                    <span>Unlock</span>
                  </button>
                )}
              </div>

              {/* Puzzle Level Pills */}
              {isUnlocked ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-2 border-t border-slate-100">
                  {islandPuzzles.map((p, idx) => {
                    const isSolved = solvedPuzzleIds.has(p.id);
                    const isCurrent = p.id === currentPuzzleId;

                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onSelectPuzzle(p)}
                        className={`p-2 rounded-2xl text-left border transition flex flex-col justify-between ${
                          isCurrent
                            ? 'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-400'
                            : isSolved
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                            : 'border-slate-200 bg-slate-50 hover:bg-sky-50 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">
                            #{idx + 1}
                          </span>
                          {isSolved ? (
                            <CheckCircle2 size={13} className="text-emerald-600" />
                          ) : (
                            <Play size={11} className="text-sky-600" />
                          )}
                        </div>
                        <div className="font-display font-bold text-xs truncate">
                          {p.title}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {p.rows}×{p.columns}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-2 text-center py-2 text-xs text-slate-400">
                  Included in Plus Adventure (₹199) and Family Collection (₹499)
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
