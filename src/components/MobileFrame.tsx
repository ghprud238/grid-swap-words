import React from 'react';
import { Wifi, BatteryMedium, Signal } from 'lucide-react';

interface MobileFrameProps {
  isMobileFrame: boolean;
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ isMobileFrame, children }) => {
  if (!isMobileFrame) {
    return <div className="w-full min-h-screen bg-sky-900 flex flex-col">{children}</div>;
  }

  // Realistic Mobile Phone Frame wrapper
  return (
    <div className="w-full min-h-screen bg-slate-950 flex flex-col items-center justify-center p-0 sm:py-6">
      {/* Device Body */}
      <div className="w-full sm:max-w-[430px] h-screen sm:h-[915px] bg-slate-900 sm:rounded-[50px] shadow-2xl sm:border-[10px] sm:border-slate-800 flex flex-col overflow-hidden relative ring-1 ring-white/10">
        
        {/* Hardware Bezel & Dynamic Island on top */}
        <div className="hidden sm:flex w-full bg-sky-750 px-7 pt-3 pb-1 items-center justify-between text-white text-xs select-none z-40 bg-sky-800 border-b border-sky-700/50">
          <span className="font-semibold tracking-tight text-[11px]">9:41</span>
          
          {/* Dynamic Island / Notch */}
          <div className="w-24 h-4.5 bg-black rounded-full flex items-center justify-center space-x-1.5 shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
          </div>

          <div className="flex items-center space-x-1 text-white">
            <Signal size={12} />
            <Wifi size={12} />
            <BatteryMedium size={14} />
          </div>
        </div>

        {/* Scrollable Screen Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col bg-sky-900 scrollbar-none relative">
          {children}
        </div>

        {/* Hardware Home Indicator Bar */}
        <div className="w-full py-2 bg-sky-950/90 flex justify-center items-center z-40 select-none">
          <div className="w-32 h-1 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  );
};
