import React from 'react';
import { Sparkles, X } from 'lucide-react';

interface ContextualBannerProps {
  onDismiss: () => void;
  onOpenStore: () => void;
}

export const ContextualBanner: React.FC<ContextualBannerProps> = ({
  onDismiss,
  onOpenStore
}) => {
  return (
    <div className="w-full max-w-md mx-auto my-3 p-3 bg-gradient-to-r from-sky-50 to-indigo-50 border-2 border-indigo-200 rounded-2xl shadow-sm flex items-center justify-between text-xs relative select-none">
      <div className="flex items-center space-x-2.5">
        <span className="text-2xl">📚</span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">
            Child-Safe Contextual Sponsor
          </div>
          <div className="font-bold text-slate-800">
            Explore Island Science Books & Reading Packs
          </div>
          <div className="text-[10px] text-slate-500">
            Ad-free upgrades available in the Parent Area
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-1.5 ml-2 shrink-0">
        <button
          type="button"
          onClick={onOpenStore}
          className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-[10px] shadow"
        >
          Remove Ads
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="text-slate-400 hover:text-slate-600 p-1"
          title="Dismiss ad"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
};
