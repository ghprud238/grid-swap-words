import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Trophy, CheckCircle, ArrowRight, History, Sparkles } from 'lucide-react';
import { DailyChallengeEntry, AccessTier, Puzzle } from '../types/puzzle';
import { getDailyExpeditionForDate, getUtcDateString, getTimeUntilUtcMidnight } from '../data/dailyPuzzles';

interface DailyChallengeModalProps {
  accessTier: AccessTier;
  dailyEntries: DailyChallengeEntry[];
  activeProfileId: string;
  onStartDailyPuzzle: (puzzle: Puzzle, division: 'Sprout' | 'Explorer' | 'Builder', isRanked: boolean) => void;
}

export const DailyChallengeModal: React.FC<DailyChallengeModalProps> = ({
  accessTier,
  dailyEntries,
  activeProfileId,
  onStartDailyPuzzle
}) => {
  const todayUtc = getUtcDateString();
  const [selectedDivision, setSelectedDivision] = useState<'Sprout' | 'Explorer' | 'Builder'>('Explorer');
  const [selectedArchiveDate, setSelectedArchiveDate] = useState<string>(todayUtc);
  const [countdown, setCountdown] = useState(getTimeUntilUtcMidnight());

  // Countdown timer to UTC midnight
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeUntilUtcMidnight());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Today's expedition data
  const expedition = getDailyExpeditionForDate(selectedArchiveDate);

  // Check if active profile has played today's challenge
  const todayEntry = dailyEntries.find(
    e => e.date === todayUtc && e.profileId === activeProfileId
  );

  // Archive day count allowed by tier
  const maxArchiveDays = accessTier === 'family' ? 90 : accessTier === 'plus' ? 30 : 7;

  // Build list of past dates
  const archiveDates: string[] = [];
  for (let i = 0; i < maxArchiveDays; i++) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    archiveDates.push(getUtcDateString(d));
  }

  const isToday = selectedArchiveDate === todayUtc;
  const isAlreadyPlayedToday = Boolean(todayEntry && isToday);

  const handleLaunchChallenge = () => {
    const puzzle =
      selectedDivision === 'Sprout'
        ? expedition.sprout
        : selectedDivision === 'Explorer'
        ? expedition.explorer
        : expedition.builder;

    // It's ranked if playing today for the first time
    const isRanked = isToday && !todayEntry;
    onStartDailyPuzzle(puzzle, selectedDivision, isRanked);
  };

  return (
    <div className="w-full max-w-lg mx-auto p-4 select-none pb-12">
      {/* Expedition Header Card */}
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-5 text-white shadow-xl border-4 border-amber-300 relative overflow-hidden mb-4">
        <div className="absolute top-2 right-3 text-6xl opacity-20 select-none">
          {expedition.themeIcon}
        </div>

        <div className="flex items-center space-x-2 text-amber-200 text-xs font-bold uppercase tracking-wider mb-1">
          <Calendar size={14} />
          <span>Word Expedition • UTC {selectedArchiveDate}</span>
        </div>

        <h2 className="font-display font-black text-2xl text-white tracking-wide">
          {expedition.themeName}
        </h2>

        <p className="text-xs text-amber-100 mt-1 max-w-xs leading-relaxed">
          One synchronized puzzle per division published every day at UTC midnight (5:30 AM IST).
        </p>

        {/* Countdown Pill */}
        <div className="mt-4 inline-flex items-center space-x-2 bg-black/25 backdrop-blur px-3 py-1.5 rounded-full border border-white/20 text-xs font-mono text-amber-100">
          <Clock size={13} className="text-amber-300" />
          <span>
            Reset in: {String(countdown.hours).padStart(2, '0')}:
            {String(countdown.minutes).padStart(2, '0')}:
            {String(countdown.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Division Selector */}
      <div className="bg-white rounded-3xl p-4 shadow-lg border-2 border-slate-200 mb-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          1. Select Your Division:
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(['Sprout', 'Explorer', 'Builder'] as const).map(div => {
            const isSelected = selectedDivision === div;
            const subtitle = div === 'Sprout' ? '3×3 (3 Letters)' : div === 'Explorer' ? '4×4 (4 Letters)' : '4×5 (5 Letters)';
            const icon = div === 'Sprout' ? '🌱' : div === 'Explorer' ? '🧭' : '🔨';

            return (
              <button
                key={div}
                type="button"
                onClick={() => setSelectedDivision(div)}
                className={`py-3 px-2 rounded-2xl text-center border-2 transition-all ${
                  isSelected
                    ? 'border-amber-500 bg-amber-50 text-amber-950 font-black shadow-md scale-102'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 font-bold'
                }`}
              >
                <div className="text-xl mb-1">{icon}</div>
                <div className="text-xs font-display">{div}</div>
                <div className="text-[10px] text-slate-500">{subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* Division Rules Note */}
        <div className="mt-3 p-3 bg-sky-50 rounded-2xl border border-sky-100 text-xs text-sky-900 leading-relaxed">
          <div className="font-bold flex items-center space-x-1 mb-0.5">
            <Trophy size={13} className="text-amber-600" />
            <span>Fair Competition Rules:</span>
          </div>
          <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-600">
            <li>Everyone in this division receives identical letters, clues, and locks.</li>
            <li>Scored by <b>fewest legal swaps</b>. Ties share the same rank!</li>
            <li>1 official ranked attempt per date. Free hints convert attempt to assisted practice.</li>
            <li>Both ranked and assisted completions earn your Word Garden decoration!</li>
          </ul>
        </div>
      </div>

      {/* Start / Replay Button */}
      <div className="mb-5">
        {todayEntry && isToday ? (
          <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-4 text-center">
            <div className="flex items-center justify-center space-x-1.5 text-emerald-800 font-bold text-sm mb-1">
              <CheckCircle size={18} className="text-emerald-600" />
              <span>Today's Expedition Completed!</span>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Score: <b>{todayEntry.swaps} swaps</b> ({todayEntry.isAssistedPractice ? 'Assisted Practice' : 'Official Ranked'}).
              You can play unlimited unranked practice.
            </p>
            <button
              type="button"
              onClick={handleLaunchChallenge}
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm shadow-md transition"
            >
              Play Unranked Practice
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleLaunchChallenge}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 active:scale-98 text-amber-950 font-display font-black text-base shadow-lg transition flex items-center justify-center space-x-2 border-b-4 border-orange-700"
          >
            <span>Start Today’s Ranked Expedition</span>
            <ArrowRight size={18} />
          </button>
        )}
      </div>

      {/* Past Archive Browser */}
      <div className="bg-white rounded-3xl p-4 shadow-lg border-2 border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
            <History size={14} />
            <span>Daily Archive ({archiveDates.length} days available)</span>
          </div>
          {accessTier === 'free' && (
            <span className="text-[10px] text-amber-800 bg-amber-100 font-bold px-2 py-0.5 rounded-full">
              Free: 7 days
            </span>
          )}
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2 pt-1 scrollbar-thin">
          {archiveDates.map(dateStr => {
            const isSel = selectedArchiveDate === dateStr;
            const entry = dailyEntries.find(e => e.date === dateStr && e.profileId === activeProfileId);

            return (
              <button
                key={dateStr}
                type="button"
                onClick={() => setSelectedArchiveDate(dateStr)}
                className={`shrink-0 px-3 py-2 rounded-2xl border text-center transition ${
                  isSel
                    ? 'border-amber-500 bg-amber-50 font-bold text-amber-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="text-[10px] text-slate-400">{dateStr === todayUtc ? 'TODAY' : dateStr.slice(5)}</div>
                <div className="text-xs font-mono font-bold mt-0.5">{dateStr.slice(8)}</div>
                {entry && (
                  <div className="text-[9px] text-emerald-600 font-bold mt-0.5">✓ {entry.swaps}s</div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
