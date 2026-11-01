import React from 'react';
import { Volume2, VolumeX, Shield, Smartphone, Monitor, Award, Calendar, Flower2, Compass } from 'lucide-react';
import { UserProfile, AccessTier, SpatialBand } from '../types/puzzle';

interface HeaderProps {
  activeTab: 'adventure' | 'daily' | 'garden' | 'leaderboard';
  setActiveTab: (tab: 'adventure' | 'daily' | 'garden' | 'leaderboard') => void;
  profile: UserProfile;
  accessTier: AccessTier;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isMobileFrame: boolean;
  onToggleMobileFrame: () => void;
  onOpenParentGate: () => void;
  onOpenProfileModal: () => void;
  gardenCount: number;
}

const AVATAR_EMOJIS: Record<string, string> = {
  fox: '🦊',
  owl: '🦉',
  bear: '🐻',
  rabbit: '🐰',
  dolphin: '🐬',
  lion: '🦁',
  panda: '🐼',
  koala: '🐨'
};

const BAND_BADGES: Record<SpatialBand, { label: string; icon: string; size: string }> = {
  1: { label: 'Sprout', icon: '🌱', size: '3×3' },
  2: { label: 'Explorer', icon: '🧭', size: '4×4' },
  3: { label: 'Builder', icon: '🔨', size: '4×4' },
  4: { label: 'Trailblazer', icon: '🏔️', size: '4×5' }
};

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  profile,
  accessTier,
  soundEnabled,
  onToggleSound,
  isMobileFrame,
  onToggleMobileFrame,
  onOpenParentGate,
  onOpenProfileModal,
  gardenCount
}) => {
  const bandInfo = BAND_BADGES[profile.activeSpatialBand];

  return (
    <header className="w-full bg-sky-700 text-white shadow-lg sticky top-0 z-30 select-none">
      {/* Top Bar: Brand, Profile Pill, Quick Toggles */}
      <div className="max-w-4xl mx-auto px-3 py-2 flex items-center justify-between">
        {/* Game Logo & Brand */}
        <div className="flex items-center space-x-2">
          <span className="text-2xl filter drop-shadow">🏝️</span>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="font-display font-bold text-lg leading-tight tracking-wide text-amber-200">
                Word Islands
              </h1>
              {accessTier !== 'free' && (
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-amber-400 text-amber-950">
                  {accessTier}
                </span>
              )}
            </div>
            <p className="text-[11px] text-sky-200 hidden sm:block">
              Grid Swap Words • Ages 8–12
            </p>
          </div>
        </div>

        {/* Profile & Band Badge */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="flex items-center space-x-1.5 bg-sky-800/80 hover:bg-sky-800 active:scale-95 px-2.5 py-1 rounded-full border border-sky-500/40 transition"
            title="Switch local profile"
          >
            <span className="text-lg">{AVATAR_EMOJIS[profile.avatar] || '🦊'}</span>
            <div className="text-left hidden xs:block">
              <div className="text-xs font-bold leading-none text-white">{profile.alias}</div>
              <div className="text-[10px] text-emerald-300 font-semibold leading-none mt-0.5">
                {bandInfo.icon} {bandInfo.label} ({bandInfo.size})
              </div>
            </div>
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
            className="p-1.5 rounded-full bg-sky-800/80 hover:bg-sky-800 text-sky-200 hover:text-white transition"
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Mobile Preview Frame Toggle (desktop view only) */}
          <button
            type="button"
            onClick={onToggleMobileFrame}
            title={isMobileFrame ? 'Expand to responsive full width' : 'View in mobile phone frame'}
            className="p-1.5 rounded-full bg-sky-800/80 hover:bg-sky-800 text-sky-200 hover:text-white transition hidden md:flex items-center justify-center"
          >
            {isMobileFrame ? <Monitor size={18} /> : <Smartphone size={18} />}
          </button>

          {/* Parent Gate Button */}
          <button
            type="button"
            onClick={onOpenParentGate}
            className="flex items-center space-x-1 px-2 py-1 rounded-full bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs shadow-sm transition active:scale-95"
            title="Parent Area & Store"
          >
            <Shield size={14} className="text-amber-950" />
            <span className="hidden sm:inline">Parents</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="bg-sky-800/95 border-t border-sky-600/50">
        <div className="max-w-4xl mx-auto px-2 flex justify-around items-center">
          <button
            type="button"
            onClick={() => setActiveTab('adventure')}
            className={`flex-1 py-2 text-center flex flex-col sm:flex-row items-center justify-center space-y-0.5 sm:space-y-0 sm:space-x-1.5 border-b-2 font-display text-xs sm:text-sm font-bold transition ${
              activeTab === 'adventure'
                ? 'border-amber-400 text-amber-300 bg-sky-700/60'
                : 'border-transparent text-sky-200 hover:text-white hover:bg-sky-700/30'
            }`}
          >
            <Compass size={16} />
            <span>Adventure</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('daily')}
            className={`flex-1 py-2 text-center flex flex-col sm:flex-row items-center justify-center space-y-0.5 sm:space-y-0 sm:space-x-1.5 border-b-2 font-display text-xs sm:text-sm font-bold transition ${
              activeTab === 'daily'
                ? 'border-amber-400 text-amber-300 bg-sky-700/60'
                : 'border-transparent text-sky-200 hover:text-white hover:bg-sky-700/30'
            }`}
          >
            <Calendar size={16} />
            <span>Daily Challenge</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('garden')}
            className={`flex-1 py-2 text-center flex flex-col sm:flex-row items-center justify-center space-y-0.5 sm:space-y-0 sm:space-x-1.5 border-b-2 font-display text-xs sm:text-sm font-bold transition ${
              activeTab === 'garden'
                ? 'border-amber-400 text-amber-300 bg-sky-700/60'
                : 'border-transparent text-sky-200 hover:text-white hover:bg-sky-700/30'
            }`}
          >
            <div className="relative flex items-center">
              <Flower2 size={16} />
              {gardenCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-pink-500 text-white rounded-full text-[9px] w-3.5 h-3.5 flex items-center justify-center font-bold">
                  {gardenCount}
                </span>
              )}
            </div>
            <span className="sm:ml-1">Word Garden</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-2 text-center flex flex-col sm:flex-row items-center justify-center space-y-0.5 sm:space-y-0 sm:space-x-1.5 border-b-2 font-display text-xs sm:text-sm font-bold transition ${
              activeTab === 'leaderboard'
                ? 'border-amber-400 text-amber-300 bg-sky-700/60'
                : 'border-transparent text-sky-200 hover:text-white hover:bg-sky-700/30'
            }`}
          >
            <Award size={16} />
            <span>On This Device</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
