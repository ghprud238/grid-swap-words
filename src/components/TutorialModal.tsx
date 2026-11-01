import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Lock, Lightbulb, KeyRound, Hand } from 'lucide-react';
import { sound } from '../utils/sound';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayTutorialPuzzle: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({
  isOpen,
  onClose,
  onPlayTutorialPuzzle
}) => {
  // Interactive mini swap sandbox inside the tutorial
  const [sandboxTile1, setSandboxTile1] = useState('O');
  const [sandboxTile2, setSandboxTile2] = useState('A');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hasTriedSwap, setHasTriedSwap] = useState(false);

  if (!isOpen) return null;

  const handleSandboxClick = (tileNum: number) => {
    sound.playTileSelect();
    if (selectedIdx === null) {
      setSelectedIdx(tileNum);
    } else if (selectedIdx === tileNum) {
      setSelectedIdx(null);
    } else {
      // SWAP!
      sound.playTileSwap();
      const tmp = sandboxTile1;
      setSandboxTile1(sandboxTile2);
      setSandboxTile2(tmp);
      setSelectedIdx(null);
      setHasTriedSwap(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border-4 border-sky-400 max-h-[92vh] flex flex-col relative animate-fade-in">
        {/* Header */}
        <div className="text-center mb-2">
          <span className="text-4xl filter drop-shadow">🏝️</span>
          <h2 className="font-display font-black text-2xl text-sky-950 mt-1">
            How to Play Word Islands
          </h2>
          <p className="text-xs text-sky-700">
            Learn the simple rules in 3 easy steps!
          </p>
        </div>

        <div className="overflow-y-auto flex-1 pr-1 space-y-3.5 text-xs sm:text-sm text-slate-700">
          {/* STEP 1: READ CLUES */}
          <div className="bg-sky-50 p-3 rounded-2xl border border-sky-200 flex items-start space-x-3">
            <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-black text-sm flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <div className="font-bold text-sky-950 text-sm">
                Each Row Has a Clue
              </div>
              <p className="text-slate-600 mt-0.5 text-xs leading-relaxed">
                Look at the picture and text for each row. Arrange the scrambled letters to spell that row's specific target word.
              </p>
            </div>
          </div>

          {/* STEP 2: TAP & SWAP ANY TWO TILES */}
          <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 flex items-start space-x-3">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-amber-950 font-black text-sm flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <div className="font-bold text-amber-950 text-sm">
                Tap Any Two Tiles to Swap Them
              </div>
              <p className="text-slate-600 mt-0.5 text-xs leading-relaxed">
                Tap tile #1 to pick it up (it glows yellow). Then tap tile #2 anywhere on the board—even in another row. They will swap spots!
              </p>

              {/* Interactive Try-It Mini Sandbox */}
              <div className="mt-2.5 p-2.5 bg-white rounded-xl border border-amber-300 text-center">
                <div className="text-[11px] font-bold text-amber-900 mb-1.5 flex items-center justify-center space-x-1">
                  <Hand size={13} className="text-amber-600 animate-bounce" />
                  <span>Try It Right Now (Tap tile 1, then tile 2):</span>
                </div>

                <div className="flex items-center justify-center space-x-3 my-1">
                  <button
                    type="button"
                    onClick={() => handleSandboxClick(1)}
                    className={`w-12 h-12 rounded-xl font-display font-black text-xl flex items-center justify-center border-b-4 transition transform active:scale-95 ${
                      selectedIdx === 1
                        ? 'bg-amber-300 text-amber-950 border-amber-500 ring-2 ring-amber-400 scale-105'
                        : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {sandboxTile1}
                  </button>

                  <span className="text-slate-400 font-bold">⇄</span>

                  <button
                    type="button"
                    onClick={() => handleSandboxClick(2)}
                    className={`w-12 h-12 rounded-xl font-display font-black text-xl flex items-center justify-center border-b-4 transition transform active:scale-95 ${
                      selectedIdx === 2
                        ? 'bg-amber-300 text-amber-950 border-amber-500 ring-2 ring-amber-400 scale-105'
                        : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {sandboxTile2}
                  </button>
                </div>

                {hasTriedSwap ? (
                  <div className="text-[11px] text-emerald-700 font-bold mt-1">
                    ✓ Awesome! That’s all there is to swapping!
                  </div>
                ) : (
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Tap one tile to select it, then tap the other to swap!
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* STEP 3: CORRECT ROWS LOCK */}
          <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 flex items-start space-x-3">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-sm flex items-center justify-center shrink-0">
              3
            </div>
            <div>
              <div className="font-bold text-emerald-950 text-sm">
                Correct Rows Turn Green & Lock!
              </div>
              <p className="text-slate-600 mt-0.5 text-xs leading-relaxed">
                When a row correctly spells its clue word, it locks with a chime! Locked tiles cannot be moved. Finish all rows to solve the puzzle!
              </p>
            </div>
          </div>

          {/* CRUCIAL RULE HIGHLIGHT */}
          <div className="bg-slate-100 p-3 rounded-2xl border border-slate-200 text-xs">
            <div className="font-bold text-slate-800 flex items-center space-x-1 mb-1">
              <Lock size={13} className="text-slate-600" />
              <span>Important Fair-Play Rule:</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Only the row’s <b>assigned clue word</b> unlocks that row. Random dictionary words are not accepted so other letters don't get stranded!
            </p>
          </div>

          {/* SOLUTION & HINT INFO */}
          <div className="bg-indigo-50 p-3 rounded-2xl border border-indigo-200 text-xs text-indigo-950 flex items-start space-x-2">
            <KeyRound size={16} className="text-indigo-600 shrink-0 mt-0.5" />
            <div className="text-[11px] leading-relaxed">
              <b>Stuck?</b> Free hints are always available. You can also view the full <b>Solution</b> after trying for a configurable time (set by parents in Settings).
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex space-x-2 pt-3 border-t border-slate-100 mt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl border border-slate-300 font-bold text-slate-700 text-xs hover:bg-slate-50 transition"
          >
            Close Guide
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onPlayTutorialPuzzle();
            }}
            className="flex-1 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-1.5"
          >
            <span>Play Beginner Board</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
