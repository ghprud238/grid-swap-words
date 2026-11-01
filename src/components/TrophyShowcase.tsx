import React from 'react';
import { Trophy, Award, Star, CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { UserProfile } from '../types/puzzle';

interface TrophyShowcaseProps {
  profile: UserProfile;
  totalPuzzlesSolved: number;
  currentLevel: number;
  onBackToGame: () => void;
}

interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export const TrophyShowcase: React.FC<TrophyShowcaseProps> = ({
  profile,
  totalPuzzlesSolved,
  currentLevel,
  onBackToGame
}) => {
  // Clear, non-confusing badges earned naturally by playing
  const badges: BadgeItem[] = [
    {
      id: 'first-step',
      name: 'First Step',
      description: 'Solved your very first word challenge.',
      icon: '🌱',
      unlocked: totalPuzzlesSolved >= 1
    },
    {
      id: 'pathfinder',
      name: 'Pathfinder',
      description: 'Solved 3 challenges using deductive logic.',
      icon: '🧭',
      unlocked: totalPuzzlesSolved >= 3
    },
    {
      id: 'word-weaver',
      name: 'Word Weaver',
      description: 'Completed 5 challenging word grids.',
      icon: '⭐',
      unlocked: totalPuzzlesSolved >= 5
    },
    {
      id: 'champion',
      name: 'Island Champion',
      description: 'Mastered 10 challenges across the expedition.',
      icon: '🏆',
      unlocked: totalPuzzlesSolved >= 10
    },
    {
      id: 'five-letter-master',
      name: '5-Letter Virtuoso',
      description: 'Tackled and conquered the challenging 5-letter grids.',
      icon: '💎',
      unlocked: totalPuzzlesSolved >= 7
    },
    {
      id: 'sharp-mind',
      name: 'Grand Strategist',
      description: 'Solved puzzles with high swap efficiency.',
      icon: '🧠',
      unlocked: totalPuzzlesSolved >= 15
    }
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="w-full max-w-lg mx-auto p-4 select-none pb-12 animate-fade-in">
      {/* Overview Card */}
      <div className="bg-gradient-to-br from-indigo-700 via-sky-700 to-indigo-800 rounded-3xl p-5 text-white shadow-xl border-4 border-indigo-400 mb-4 relative overflow-hidden">
        <div className="flex items-center space-x-2 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">
          <Trophy size={14} className="text-amber-300" />
          <span>Explorer Trophy Album</span>
        </div>

        <h2 className="font-display font-black text-2xl text-white tracking-wide">
          {profile.alias}’s Achievements
        </h2>

        <p className="text-xs text-indigo-100 mt-1 max-w-sm leading-relaxed">
          Solve puzzles to automatically unlock badges and climb through challenge levels. Simple and rewarding!
        </p>

        {/* Level Stats Bar */}
        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-2.5 border border-white/20">
            <div className="text-xs text-indigo-200 font-semibold">Level</div>
            <div className="font-display font-black text-2xl text-amber-300">{currentLevel}</div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-2.5 border border-white/20">
            <div className="text-xs text-indigo-200 font-semibold">Solved</div>
            <div className="font-display font-black text-2xl text-emerald-300">{totalPuzzlesSolved}</div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-2.5 border border-white/20">
            <div className="text-xs text-indigo-200 font-semibold">Trophies</div>
            <div className="font-display font-black text-2xl text-amber-400">{unlockedCount}/{badges.length}</div>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="bg-white rounded-3xl p-4 shadow-lg border-2 border-slate-200 mb-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
          <span>Unlocked Badges</span>
          <span className="text-indigo-600 font-bold">{unlockedCount} of {badges.length} Unlocked</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {badges.map(b => (
            <div
              key={b.id}
              className={`p-3 rounded-2xl border transition-all flex items-start space-x-2.5 ${
                b.unlocked
                  ? 'bg-gradient-to-br from-amber-50 to-orange-50/50 border-amber-300 shadow-xs'
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <span className={`text-3xl shrink-0 ${b.unlocked ? 'filter drop-shadow' : 'grayscale'}`}>
                {b.icon}
              </span>
              <div>
                <div className={`font-display font-bold text-xs ${b.unlocked ? 'text-amber-950' : 'text-slate-500'}`}>
                  {b.name}
                </div>
                <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">
                  {b.description}
                </p>
                {b.unlocked && (
                  <span className="inline-block mt-1 text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded-full">
                    ✓ Unlocked
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={onBackToGame}
        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 active:scale-98 text-amber-950 font-display font-black text-sm shadow-md transition flex items-center justify-center space-x-2 border-b-4 border-orange-700"
      >
        <span>Continue Challenge (Level {currentLevel})</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );
};
