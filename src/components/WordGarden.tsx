import React, { useState } from 'react';
import { Flower2, Sparkles, Award, Compass, Info, CheckCircle2 } from 'lucide-react';
import { UserProfile, DailyChallengeEntry } from '../types/puzzle';
import { GARDEN_DECORATIONS } from '../data/puzzles';
import { sound } from '../utils/sound';

interface WordGardenProps {
  profile: UserProfile;
  dailyEntries: DailyChallengeEntry[];
  onUpdateGardenLayout: (newLayout: { decorationId: string; slotIndex: number }[]) => void;
  onContinueAdventure: () => void;
}

export const WordGarden: React.FC<WordGardenProps> = ({
  profile,
  dailyEntries,
  onUpdateGardenLayout,
  onContinueAdventure
}) => {
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null);
  const [inspectingDecoration, setInspectingDecoration] = useState<string | null>(null);

  // Calculate weekly expedition progress (any 3 days within the last 7 calendar days)
  const past7Days = new Set<string>();
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    past7Days.add(d.toISOString().slice(0, 10));
  }

  const profileDailyCountThisWeek = dailyEntries.filter(
    e => e.profileId === profile.id && past7Days.has(e.date)
  ).length;

  const weeklyGoalTarget = 3; // "Weekly expedition: Complete any three days in a week to earn a themed decoration; no perfect seven-day streak required."
  const isWeeklyGoalMet = profileDailyCountThisWeek >= weeklyGoalTarget;

  // Grid has 9 slots (3x3 garden plots)
  const totalSlots = 9;
  const layoutMap = new Map<number, string>();
  profile.gardenLayout.forEach(item => {
    layoutMap.set(item.slotIndex, item.decorationId);
  });

  const handleSlotClick = (slotIdx: number) => {
    sound.playGentleGardenTap();
    const currentDec = layoutMap.get(slotIdx);
    if (selectedSlotIndex === slotIdx) {
      setSelectedSlotIndex(null);
    } else {
      setSelectedSlotIndex(slotIdx);
      if (currentDec) {
        setInspectingDecoration(currentDec);
      }
    }
  };

  const handlePlaceDecoration = (decId: string) => {
    if (selectedSlotIndex === null) return;
    sound.playGentleGardenTap();

    // Remove decoration from any existing slot and assign to selected slot
    const filtered = profile.gardenLayout.filter(
      item => item.slotIndex !== selectedSlotIndex && item.decorationId !== decId
    );

    const nextLayout = [...filtered, { decorationId: decId, slotIndex: selectedSlotIndex }];
    onUpdateGardenLayout(nextLayout);
    setSelectedSlotIndex(null);
    setInspectingDecoration(decId);
  };

  const handleClearSlot = (slotIdx: number) => {
    sound.playUndo();
    const nextLayout = profile.gardenLayout.filter(item => item.slotIndex !== slotIdx);
    onUpdateGardenLayout(nextLayout);
    setSelectedSlotIndex(null);
    setInspectingDecoration(null);
  };

  return (
    <div className="w-full max-w-lg mx-auto p-4 select-none pb-12">
      {/* Title & Atmosphere Card */}
      <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 rounded-3xl p-5 text-white shadow-xl border-4 border-emerald-400 mb-4 relative overflow-hidden">
        <div className="flex items-center space-x-2 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-1">
          <Flower2 size={14} />
          <span>{profile.alias}’s Island Word Garden</span>
        </div>
        <h2 className="font-display font-black text-2xl text-white tracking-wide">
          Garden of Words
        </h2>
        <p className="text-xs text-emerald-100 mt-1 max-w-sm leading-relaxed">
          Finishing Adventure and Daily puzzles earns stickers and living decorations to grow your sanctuary!
        </p>

        {/* Weekly Expedition Progress Pill */}
        <div className="mt-4 bg-emerald-950/40 backdrop-blur rounded-2xl p-3 border border-emerald-400/40">
          <div className="flex items-center justify-between text-xs mb-1.5 font-bold">
            <span className="flex items-center space-x-1 text-emerald-200">
              <Compass size={13} />
              <span>Weekly Expedition Goal (Any 3 Days)</span>
            </span>
            <span className="text-amber-300">
              {profileDailyCountThisWeek} / {weeklyGoalTarget} Days
            </span>
          </div>

          <div className="w-full bg-emerald-900/80 rounded-full h-2.5 overflow-hidden flex">
            <div
              className="bg-amber-400 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (profileDailyCountThisWeek / weeklyGoalTarget) * 100)}%` }}
            />
          </div>

          <p className="text-[11px] text-emerald-200/80 mt-1.5 leading-snug">
            {isWeeklyGoalMet
              ? '🎉 Weekly Expedition completed! You earned the Island Guardian trophy!'
              : 'Complete any 3 days this week. No punishing streaks required!'}
          </p>
        </div>
      </div>

      {/* Interactive 3x3 Garden Plot */}
      <div className="bg-gradient-to-b from-amber-100 to-amber-200/80 rounded-3xl p-4 shadow-lg border-2 border-amber-300 mb-4">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-900">
            Garden Ground (Tap a plot to decorate)
          </div>
          {selectedSlotIndex !== null && (
            <span className="text-xs font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded-full animate-pulse">
              Plot #{selectedSlotIndex + 1} Selected
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: totalSlots }).map((_, slotIdx) => {
            const decId = layoutMap.get(slotIdx);
            const dec = decId ? GARDEN_DECORATIONS[decId] : null;
            const isSelected = selectedSlotIndex === slotIdx;

            return (
              <button
                key={`slot-${slotIdx}`}
                type="button"
                onClick={() => handleSlotClick(slotIdx)}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-150 transform ${
                  isSelected
                    ? 'ring-4 ring-teal-500 bg-teal-50 scale-105 shadow-xl z-10'
                    : 'bg-emerald-100/80 hover:bg-emerald-100 border-2 border-dashed border-emerald-300 shadow-sm active:scale-95'
                }`}
              >
                {dec ? (
                  <>
                    <span className="text-4xl sm:text-5xl drop-shadow filter animate-bounce-short">
                      {dec.icon}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-950 mt-1 truncate max-w-[90%] px-1">
                      {dec.name.split(' ')[0]}
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-emerald-600 font-semibold opacity-60">
                    + Plot {slotIdx + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {selectedSlotIndex !== null && layoutMap.get(selectedSlotIndex) && (
          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => handleClearSlot(selectedSlotIndex)}
              className="text-xs font-bold text-rose-700 bg-rose-100 hover:bg-rose-200 px-3 py-1 rounded-full border border-rose-300 transition"
            >
              Remove Decoration from Plot #{selectedSlotIndex + 1}
            </button>
          </div>
        )}
      </div>

      {/* Unlocked Decorations Shelf */}
      <div className="bg-white rounded-3xl p-4 shadow-lg border-2 border-slate-200 mb-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Your Island Decorations ({profile.unlockedDecorations.length} Unlocked)
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
          {profile.unlockedDecorations.map(decId => {
            const dec = GARDEN_DECORATIONS[decId];
            if (!dec) return null;

            return (
              <button
                key={decId}
                type="button"
                onClick={() => {
                  if (selectedSlotIndex !== null) {
                    handlePlaceDecoration(decId);
                  } else {
                    setInspectingDecoration(decId);
                  }
                }}
                className="flex flex-col items-center justify-center p-2 rounded-2xl bg-slate-50 hover:bg-teal-50 border border-slate-200 transition active:scale-95"
                title={dec.name}
              >
                <span className="text-3xl">{dec.icon}</span>
                <span className="text-[10px] text-slate-700 font-bold truncate max-w-full mt-1">
                  {dec.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {selectedSlotIndex !== null && (
          <div className="mt-2 text-center text-xs text-teal-800 font-bold bg-teal-50 p-2 rounded-xl border border-teal-200">
            Tap any item above to plant it in Plot #{selectedSlotIndex + 1}!
          </div>
        )}
      </div>

      {/* Inspecting Item Info Popup */}
      {inspectingDecoration && GARDEN_DECORATIONS[inspectingDecoration] && (
        <div className="bg-sky-50 border border-sky-200 rounded-3xl p-4 mb-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">{GARDEN_DECORATIONS[inspectingDecoration].icon}</span>
            <div>
              <div className="text-sm font-bold text-sky-950">
                {GARDEN_DECORATIONS[inspectingDecoration].name}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {GARDEN_DECORATIONS[inspectingDecoration].description}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInspectingDecoration(null)}
            className="text-slate-400 hover:text-slate-700 font-bold text-sm ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Natural Endpoint / Healthy Retention Card */}
      <div className="bg-amber-50 rounded-3xl p-4 border border-amber-200 text-center">
        <span className="text-2xl">🌱</span>
        <h4 className="font-display font-bold text-sm text-amber-950 mt-1">
          Good exploring today!
        </h4>
        <p className="text-xs text-slate-600 mt-0.5 max-w-xs mx-auto">
          You can take a break and return anytime. Your garden and collected treasures are always saved.
        </p>
        <button
          type="button"
          onClick={onContinueAdventure}
          className="mt-3 px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-xs shadow-sm transition"
        >
          Keep Exploring Islands
        </button>
      </div>
    </div>
  );
};
