import React, { useState } from 'react';
import { X, Shield, BookOpen, Clock, Sliders, CheckCircle2, ShoppingBag, Trash2, BellOff, Volume2, ShieldCheck, Sparkles } from 'lucide-react';
import { AppState, AccessTier, ParentSettings } from '../types/puzzle';
import { StorageService } from '../services/storage';

interface ParentDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  appState: AppState;
  onUpdateState: (newState: AppState) => void;
}

export const ParentDashboardModal: React.FC<ParentDashboardModalProps> = ({
  isOpen,
  onClose,
  appState,
  onUpdateState
}) => {
  const [activeTab, setActiveTab] = useState<'insights' | 'safety' | 'store'>('store');
  const [purchaseStatus, setPurchaseStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeProfile = StorageService.getActiveProfile(appState);

  const handleToggleAdKillSwitch = () => {
    const nextSettings: ParentSettings = {
      ...appState.parentSettings,
      adKillSwitch: !appState.parentSettings.adKillSwitch
    };
    const nextState = { ...appState, parentSettings: nextSettings };
    StorageService.saveState(nextState);
    onUpdateState(nextState);
  };

  const handleSimulatePurchase = (tier: AccessTier) => {
    setPurchaseStatus(`Connecting to Google Play Billing...`);
    setTimeout(() => {
      const nextState = StorageService.updateTier(appState, tier);
      onUpdateState(nextState);
      setPurchaseStatus(`Purchase successful! Your account is now upgraded to ${tier.toUpperCase()}.`);
      setTimeout(() => setPurchaseStatus(null), 3500);
    }, 600);
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all game progress, word gardens, and local profiles on this device? This cannot be undone.')) {
      const reset = StorageService.resetAllProgress();
      onUpdateState(reset);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-6 shadow-2xl border-4 border-slate-300 max-h-[90vh] flex flex-col relative">
        {/* Modal Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1"
        >
          <X size={22} />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-800">
            <Shield size={24} />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-slate-800 leading-tight">
              Parent Dashboard & Store
            </h2>
            <p className="text-xs text-slate-500">
              Child-directed game controls, learning insights, and one-time purchases
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-slate-100 rounded-2xl p-1 mb-4 text-xs font-bold font-display">
          <button
            type="button"
            onClick={() => setActiveTab('store')}
            className={`flex-1 py-2 rounded-xl text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'store' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShoppingBag size={14} />
            <span>Access Tiers</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('insights')}
            className={`flex-1 py-2 rounded-xl text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'insights' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen size={14} />
            <span>Learning Insights</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('safety')}
            className={`flex-1 py-2 rounded-xl text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'safety' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sliders size={14} />
            <span>Safety & Controls</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="overflow-y-auto flex-1 pr-1 space-y-4 text-xs">
          {purchaseStatus && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-900 font-bold flex items-center space-x-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <span>{purchaseStatus}</span>
            </div>
          )}

          {activeTab === 'store' && (
            <div className="space-y-3">
              <div className="text-slate-600 leading-relaxed">
                We believe in <b>one-time purchases, not recurring subscriptions</b>, and zero pay-to-win tricks. All purchases are bound to this Google Play account.
              </div>

              {/* Free Explorer Tier */}
              <div className={`p-4 rounded-2xl border-2 transition ${
                appState.accessTier === 'free' ? 'border-sky-500 bg-sky-50/70' : 'border-slate-200 bg-white'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="font-display font-bold text-base text-slate-800">
                    Free Explorer
                  </div>
                  <div className="font-mono font-bold text-sm text-slate-600">₹0 Free</div>
                </div>
                <p className="text-slate-500 mb-2">
                  Starter island (Sunny Atoll), Daily Challenge, 7-day past archive, and 1 local profile.
                </p>
                {appState.accessTier === 'free' ? (
                  <span className="text-[11px] font-bold text-sky-800 bg-sky-200/80 px-2.5 py-1 rounded-full">
                    Current Active Tier
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400">Included</span>
                )}
              </div>

              {/* Plus Tier */}
              <div className={`p-4 rounded-2xl border-2 transition ${
                appState.accessTier === 'plus' ? 'border-amber-500 bg-amber-50/70' : 'border-slate-200 bg-white'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="font-display font-bold text-base text-slate-800">Plus Adventure</span>
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-wider bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  </div>
                  <div className="font-mono font-bold text-sm text-amber-900">₹199 one-time</div>
                </div>
                <p className="text-slate-600 mb-3 leading-snug">
                  Adds 3 extra adventure islands (Coral Lagoon, Jungle Canopy, Crystal Cavern), 30-day daily archive, and completely ad-free.
                </p>

                {appState.accessTier === 'plus' ? (
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-200 px-2.5 py-1 rounded-full">
                    Current Active Tier
                  </span>
                ) : appState.accessTier === 'family' ? (
                  <span className="text-[11px] text-emerald-700 font-semibold">Included in Family Collection</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSimulatePurchase('plus')}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs shadow-sm transition"
                  >
                    Upgrade to Plus (₹199)
                  </button>
                )}
              </div>

              {/* Family Collection Tier */}
              <div className={`p-4 rounded-2xl border-2 transition ${
                appState.accessTier === 'family' ? 'border-indigo-500 bg-indigo-50/70' : 'border-slate-200 bg-white'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="font-display font-bold text-base text-slate-800">
                    Family Collection
                  </div>
                  <div className="font-mono font-bold text-sm text-indigo-900">
                    {appState.accessTier === 'plus' ? '₹300 upgrade' : '₹499 one-time'}
                  </div>
                </div>
                <p className="text-slate-600 mb-3 leading-snug">
                  All 8 adventure island packs, full daily archive, up to <b>4 local player profiles</b> for siblings on this device, and completely ad-free.
                </p>

                {appState.accessTier === 'family' ? (
                  <span className="text-[11px] font-bold text-indigo-800 bg-indigo-200 px-2.5 py-1 rounded-full">
                    Current Active Tier (Family Collection)
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSimulatePurchase('family')}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-sm transition"
                  >
                    {appState.accessTier === 'plus'
                      ? 'Upgrade Plus → Family Collection (₹300)'
                      : 'Get Family Collection (₹499)'}
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="space-y-4">
              {/* Profile Summary */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-700 mb-2">
                  Active Child Profile: {activeProfile.alias}
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <div className="text-lg font-black text-slate-800">{activeProfile.totalPuzzlesSolved}</div>
                    <div className="text-[10px] text-slate-500 font-semibold">Puzzles Solved</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <div className="text-lg font-black text-emerald-700">Band {activeProfile.activeSpatialBand}</div>
                    <div className="text-[10px] text-slate-500 font-semibold">Current Difficulty</div>
                  </div>
                </div>
              </div>

              {/* Vocabulary Mastery */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-700 mb-1">
                  Words Explored in Word Islands ({activeProfile.explainedWordsHistory.length} words looked up):
                </div>
                <p className="text-slate-500 mb-2 text-[11px]">
                  Words your child has tapped for pronunciation and kid-friendly definitions.
                </p>

                {activeProfile.explainedWordsHistory.length === 0 ? (
                  <div className="text-slate-400 text-center py-2 text-[11px]">
                    No words looked up yet. The dictionary is always available during play!
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {activeProfile.explainedWordsHistory.map(w => (
                      <span key={w} className="px-2.5 py-1 bg-white text-indigo-900 border border-indigo-200 rounded-lg font-mono font-bold text-xs">
                        {w}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Adaptive Engine Diagnostics */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-[11px] text-slate-600 leading-relaxed">
                <div className="font-bold text-slate-700 mb-1">
                  On-Device Adaptive Mechanics:
                </div>
                Puzzles adapt based on move comfort and vocabulary lookups. We never collect a birth date or use reading-speed timers to lower puzzle difficulty.
              </div>
            </div>
          )}

          {activeTab === 'safety' && (
            <div className="space-y-3">
              {/* Solution Unlock Wait Time Configurator */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-800 flex items-center justify-between mb-1">
                  <span>Solution Unlock Wait Time</span>
                  <span className="text-indigo-600 font-mono font-bold">
                    {appState.parentSettings.solutionWaitSeconds === 0
                      ? 'Instant'
                      : `${appState.parentSettings.solutionWaitSeconds}s`}
                  </span>
                </div>
                <p className="text-slate-500 text-[11px] mb-2 leading-relaxed">
                  How long children must try solving the puzzle on their own before the <b>View Solution</b> button unlocks:
                </p>

                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { label: 'Instant', sec: 0 },
                    { label: '30s', sec: 30 },
                    { label: '60s', sec: 60 },
                    { label: '90s', sec: 90 },
                    { label: '2 min', sec: 120 }
                  ].map(opt => {
                    const isSelected = appState.parentSettings.solutionWaitSeconds === opt.sec;
                    return (
                      <button
                        key={opt.sec}
                        type="button"
                        onClick={() => {
                          const nextSettings = {
                            ...appState.parentSettings,
                            solutionWaitSeconds: opt.sec
                          };
                          const nextState = { ...appState, parentSettings: nextSettings };
                          StorageService.saveState(nextState);
                          onUpdateState(nextState);
                        }}
                        className={`py-1.5 px-1 rounded-xl text-center text-xs font-bold border transition ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ad Kill Switch */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800">Ad Kill Switch</div>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Immediately turns off all contextual result banners, even on the Free tier.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleAdKillSwitch}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition ${
                    appState.parentSettings.adKillSwitch
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {appState.parentSettings.adKillSwitch ? 'Ads Disabled (Kill Switch ON)' : 'Kill Switch OFF'}
                </button>
              </div>

              {/* No Late-Night Reminders */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-800 flex items-center space-x-1.5">
                  <BellOff size={15} className="text-slate-600" />
                  <span>Gentle Notifications Policy</span>
                </div>
                <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">
                  Reminders are <b>strictly OFF by default</b>. We never send late-night alerts or emotionally manipulative messages pretending a virtual pet is sad without you.
                </p>
              </div>

              {/* Child-Safe Privacy Guarantee */}
              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-950">
                <div className="font-bold flex items-center space-x-1.5">
                  <ShieldCheck size={16} className="text-emerald-700" />
                  <span>Families Policy & Child Privacy</span>
                </div>
                <p className="text-emerald-900/90 text-[11px] mt-1 leading-relaxed">
                  No child accounts, no public profiles, no chat, no photos, and no behavioral tracking. All game data stays safely on this device.
                </p>
              </div>

              {/* Reset Data */}
              <div className="p-3.5 bg-rose-50 rounded-2xl border border-rose-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-rose-900">Reset Local Progress</div>
                  <p className="text-rose-700 text-[11px]">
                    Clears all saved profiles, word gardens, and history on this device.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-700 transition"
                >
                  Reset All
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
