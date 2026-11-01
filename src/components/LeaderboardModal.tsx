import React, { useState } from 'react';
import { Award, UserPlus, Users, Trophy, Star, CheckCircle2, ShieldAlert } from 'lucide-react';
import { AppState, UserProfile, AvatarId } from '../types/puzzle';
import { StorageService } from '../services/storage';

interface LeaderboardModalProps {
  appState: AppState;
  onSelectProfile: (profileId: string) => void;
  onStateUpdated: (newState: AppState) => void;
  onOpenStore: () => void;
}

const AVATAR_OPTIONS: { id: AvatarId; emoji: string; name: string }[] = [
  { id: 'fox', emoji: '🦊', name: 'Fox' },
  { id: 'owl', emoji: '🦉', name: 'Owl' },
  { id: 'bear', emoji: '🐻', name: 'Bear' },
  { id: 'rabbit', emoji: '🐰', name: 'Rabbit' },
  { id: 'dolphin', emoji: '🐬', name: 'Dolphin' },
  { id: 'lion', emoji: '🦁', name: 'Lion' },
  { id: 'panda', emoji: '🐼', name: 'Panda' },
  { id: 'koala', emoji: '🐨', name: 'Koala' }
];

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  appState,
  onSelectProfile,
  onStateUpdated,
  onOpenStore
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'family' | 'profiles'>('family');
  const [newAvatar, setNewAvatar] = useState<AvatarId>('panda');
  const [profileError, setProfileError] = useState<string | null>(null);

  const activeProfile = StorageService.getActiveProfile(appState);
  const maxProfiles = appState.accessTier === 'family' ? 4 : 1;

  // Aggregate daily scores across all local profiles
  const allDailyScores = appState.dailyEntries
    .slice()
    .sort((a, b) => a.swaps - b.swaps); // fewest swaps first

  const handleCreateProfile = () => {
    const result = StorageService.createNewProfile(appState, undefined, newAvatar);
    if (result.error) {
      setProfileError(result.error);
    } else {
      setProfileError(null);
      onStateUpdated(result.state);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-4 select-none pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-indigo-600 via-sky-600 to-indigo-700 rounded-3xl p-5 text-white shadow-xl border-4 border-indigo-400 mb-4">
        <div className="flex items-center space-x-2 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">
          <Award size={14} />
          <span>Local Family Board • Child-Safe</span>
        </div>
        <h2 className="font-display font-black text-2xl text-white tracking-wide">
          On This Device
        </h2>
        <p className="text-xs text-indigo-100 mt-1 max-w-sm leading-relaxed">
          Shows only real players on this tablet or phone. No public network, no chat, and no fake opponents.
        </p>
      </div>

      {/* Sub Tabs */}
      <div className="flex bg-white rounded-2xl p-1 shadow-md border border-slate-200 mb-4">
        <button
          type="button"
          onClick={() => setActiveSubTab('family')}
          className={`flex-1 py-2 text-center rounded-xl font-display text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
            activeSubTab === 'family'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Trophy size={14} />
          <span>Device Leaderboard</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('profiles')}
          className={`flex-1 py-2 text-center rounded-xl font-display text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
            activeSubTab === 'profiles'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Users size={14} />
          <span>Family Profiles ({appState.profiles.length}/{maxProfiles})</span>
        </button>
      </div>

      {activeSubTab === 'family' ? (
        <div className="space-y-4">
          {/* Daily Best Scores */}
          <div className="bg-white rounded-3xl p-4 shadow-lg border-2 border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
              <span>Daily Expedition Records</span>
              <span className="text-[10px] text-indigo-600 font-semibold">Ties share the same rank</span>
            </div>

            {allDailyScores.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs">
                No Daily Expeditions completed yet on this device.
                <br />
                Play the <b>Daily Challenge</b> to record scores here!
              </div>
            ) : (
              <div className="space-y-2">
                {allDailyScores.map((entry, idx) => {
                  const entryProfile = appState.profiles.find(p => p.id === entry.profileId) || activeProfile;
                  const avatarObj = AVATAR_OPTIONS.find(a => a.id === entryProfile.avatar) || AVATAR_OPTIONS[0];

                  return (
                    <div
                      key={`daily-rec-${idx}`}
                      className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="font-display font-black text-sm text-indigo-900 w-5 text-center">
                          #{idx + 1}
                        </span>
                        <span className="text-2xl">{avatarObj.emoji}</span>
                        <div>
                          <div className="font-bold text-slate-800">{entryProfile.alias}</div>
                          <div className="text-[10px] text-slate-400">
                            {entry.date} • {entry.division}
                            {entry.isAssistedPractice && ' (Assisted)'}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-display font-black text-sm text-indigo-950">
                          {entry.swaps} Swaps
                        </div>
                        <div className="text-[10px] text-emerald-600 font-semibold">Verified</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Profile Milestones Overview */}
          <div className="bg-white rounded-3xl p-4 shadow-lg border-2 border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Player Progress on this Device
            </div>

            <div className="space-y-2.5">
              {appState.profiles.map(p => {
                const avatarObj = AVATAR_OPTIONS.find(a => a.id === p.avatar) || AVATAR_OPTIONS[0];
                const isActive = p.id === activeProfile.id;

                return (
                  <div
                    key={p.id}
                    className={`p-3 rounded-2xl border flex items-center justify-between transition ${
                      isActive ? 'border-indigo-400 bg-indigo-50/70' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{avatarObj.emoji}</span>
                      <div>
                        <div className="font-bold text-slate-800 flex items-center space-x-1.5">
                          <span>{p.alias}</span>
                          {isActive && (
                            <span className="text-[9px] bg-indigo-200 text-indigo-900 px-1.5 py-0.2 rounded-full font-bold">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {p.totalPuzzlesSolved} puzzles solved • {p.unlockedDecorations.length} decorations
                        </div>
                      </div>
                    </div>

                    {!isActive && (
                      <button
                        type="button"
                        onClick={() => onSelectProfile(p.id)}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-indigo-700 shadow-sm"
                      >
                        Play
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Profiles Management Tab */
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-4 shadow-lg border-2 border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select or Switch Profile
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {appState.profiles.map(p => {
                const avatarObj = AVATAR_OPTIONS.find(a => a.id === p.avatar) || AVATAR_OPTIONS[0];
                const isSelected = p.id === activeProfile.id;

                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectProfile(p.id)}
                    className={`p-3 rounded-2xl border-2 text-center transition ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50 shadow-md'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-3xl mb-1">{avatarObj.emoji}</div>
                    <div className="font-display font-bold text-xs text-slate-800">{p.alias}</div>
                    <div className="text-[10px] text-slate-500">
                      Band {p.activeSpatialBand}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Add Profile Section */}
            {appState.profiles.length < maxProfiles ? (
              <div className="border-t pt-4 border-slate-200">
                <div className="text-xs font-bold text-slate-700 mb-2">
                  Create another profile for a brother, sister, or friend:
                </div>

                <div className="flex space-x-2 overflow-x-auto pb-2">
                  {AVATAR_OPTIONS.map(a => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setNewAvatar(a.id)}
                      className={`p-2 rounded-xl border text-xl shrink-0 transition ${
                        newAvatar === a.id
                          ? 'border-indigo-500 bg-indigo-50 scale-105'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      {a.emoji}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCreateProfile}
                  className="mt-3 w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow transition flex items-center justify-center space-x-1"
                >
                  <UserPlus size={15} />
                  <span>Add Local Profile</span>
                </button>
              </div>
            ) : (
              <div className="border-t pt-3 border-slate-200 text-center">
                <p className="text-xs text-slate-600 mb-2">
                  {appState.accessTier === 'family'
                    ? 'Maximum of 4 local profiles reached on this device.'
                    : 'Free and Plus tiers include 1 local player profile. Upgrade to Family Collection for up to 4 profiles!'}
                </p>
                {appState.accessTier !== 'family' && (
                  <button
                    type="button"
                    onClick={onOpenStore}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-xs shadow-sm transition"
                  >
                    View Family Collection (₹499)
                  </button>
                )}
              </div>
            )}

            {profileError && (
              <div className="mt-3 p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start space-x-2">
                <ShieldAlert size={16} className="text-rose-600 shrink-0 mt-0.5" />
                <span>{profileError}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
