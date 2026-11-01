import React, { useState } from 'react';

interface TileProps {
  letter: string;
  index: number;
  isSelected: boolean;
  isLocked: boolean;
  isHighlighted: boolean;
  disabled?: boolean;
  onClick: (index: number) => void;
  onDropSwap?: (fromIndex: number, toIndex: number) => void;
  ghostLetter?: string | null;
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
  onDropSwap,
  ghostLetter = null,
  size = 'md'
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  // Responsive sizing classes
  const sizeClasses = {
    sm: 'w-10 h-10 text-lg sm:w-11 sm:h-11 sm:text-xl md:w-12 md:h-12 md:text-2xl',
    md: 'w-12 h-12 text-xl sm:w-14 sm:h-14 sm:text-2xl md:w-15 md:h-15 md:text-3xl',
    lg: 'w-14 h-14 text-2xl sm:w-16 sm:h-16 sm:text-3xl md:w-18 md:h-18 md:text-4xl'
  }[size];

  let stateClasses = 'bg-white text-slate-800 border-b-4 border-slate-300 shadow-md hover:bg-slate-50 active:translate-y-1 active:border-b-0 cursor-pointer';

  if (isLocked) {
    stateClasses = 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-white border-b-4 border-emerald-700 shadow-inner cursor-default opacity-95';
  } else if (isSelected) {
    stateClasses = 'bg-gradient-to-b from-amber-200 to-amber-400 text-amber-950 border-b-4 border-amber-600 ring-4 ring-amber-400 ring-offset-2 scale-105 shadow-xl animate-bounce-short z-10 cursor-pointer';
  } else if (isHighlighted) {
    stateClasses = 'bg-gradient-to-b from-indigo-100 to-indigo-300 text-indigo-900 border-b-4 border-indigo-500 ring-2 ring-indigo-400 animate-pulse-subtle shadow-lg cursor-pointer';
  }

  if (isDragOver && !isLocked) {
    stateClasses += ' ring-4 ring-teal-400 scale-105 bg-teal-50';
  }

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent) => {
    if (isLocked || disabled) return;
    e.dataTransfer.setData('text/plain', String(index));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (isLocked || disabled) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    if (isDragOver) setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    if (isLocked || disabled) return;
    e.preventDefault();
    setIsDragOver(false);
    const fromIndexStr = e.dataTransfer.getData('text/plain');
    const fromIndex = parseInt(fromIndexStr, 10);
    if (!isNaN(fromIndex) && fromIndex !== index && onDropSwap) {
      onDropSwap(fromIndex, index);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled || isLocked}
      onClick={() => onClick(index)}
      draggable={!isLocked && !disabled}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={`Letter tile ${letter}, ${isLocked ? 'locked' : isSelected ? 'selected' : 'unselected'}`}
      className={`
        relative select-none flex items-center justify-center font-display font-bold rounded-2xl transition-all duration-150 transform
        ${sizeClasses}
        ${stateClasses}
        ${disabled && !isLocked ? 'opacity-70 cursor-not-allowed' : ''}
      `}
    >
      <span className="drop-shadow-sm select-none">{letter}</span>

      {/* Ghost Target Letter Preview (Ghost Guide Mode) */}
      {!isLocked && ghostLetter && ghostLetter !== letter && (
        <span className="absolute top-1 left-1.5 text-[10px] font-mono font-bold text-slate-400/80 pointer-events-none select-none">
          {ghostLetter}
        </span>
      )}
      
      {/* Completed Row Lock Checkmark */}
      {isLocked && (
        <span className="absolute -top-1.5 -right-1.5 bg-emerald-800 text-white rounded-full p-0.5 text-[10px] shadow">
          ✓
        </span>
      )}

      {/* Selected Indicator Ping */}
      {isSelected && (
        <span className="absolute -bottom-1 w-2.5 h-2.5 rounded-full bg-amber-600 animate-ping" />
      )}
    </button>
  );
};
