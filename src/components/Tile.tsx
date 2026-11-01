import React from 'react';

interface TileProps {
  letter: string;
  index: number;
  isSelected: boolean;
  isLocked: boolean;
  isHighlighted: boolean;
  disabled?: boolean;
  onClick: (index: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const Tile: React.FC<TileProps> = ({
  letter,
  index,
  isSelected,
  isLocked,
  isHighlighted,
  disabled = false,
  onClick,
  size = 'md'
}) => {
  // Responsive sizing classes
  const sizeClasses = {
    sm: 'w-11 h-11 text-xl sm:w-12 sm:h-12 sm:text-2xl',
    md: 'w-13 h-13 text-2xl sm:w-16 sm:h-16 sm:text-3xl',
    lg: 'w-15 h-15 text-3xl sm:w-18 sm:h-18 sm:text-4xl'
  }[size];

  let stateClasses = 'bg-white text-slate-800 border-b-4 border-slate-300 shadow-md hover:bg-slate-50 active:translate-y-1 active:border-b-0';

  if (isLocked) {
    stateClasses = 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-white border-b-4 border-emerald-700 shadow-inner cursor-default opacity-95';
  } else if (isSelected) {
    stateClasses = 'bg-gradient-to-b from-amber-200 to-amber-400 text-amber-950 border-b-4 border-amber-600 ring-4 ring-amber-400 ring-offset-2 scale-105 shadow-xl animate-bounce-short z-10';
  } else if (isHighlighted) {
    stateClasses = 'bg-gradient-to-b from-indigo-100 to-indigo-300 text-indigo-900 border-b-4 border-indigo-500 ring-2 ring-indigo-400 animate-pulse-subtle shadow-lg';
  }

  return (
    <button
      type="button"
      disabled={disabled || isLocked}
      onClick={() => onClick(index)}
      aria-label={`Letter tile ${letter}, ${isLocked ? 'locked' : isSelected ? 'selected' : 'unselected'}`}
      className={`
        relative select-none flex items-center justify-center font-display font-bold rounded-2xl transition-all duration-150 transform
        ${sizeClasses}
        ${stateClasses}
        ${disabled && !isLocked ? 'opacity-70 cursor-not-allowed' : ''}
      `}
    >
      <span className="drop-shadow-sm select-none">{letter}</span>
      
      {isLocked && (
        <span className="absolute -top-1.5 -right-1.5 bg-emerald-800 text-white rounded-full p-0.5 text-[10px] shadow">
          ✓
        </span>
      )}

      {isSelected && (
        <span className="absolute -bottom-1 w-2 h-2 rounded-full bg-amber-600 animate-ping" />
      )}
    </button>
  );
};
