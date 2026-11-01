import React from 'react';
import { Volume2, BookOpen, Sparkles, Check } from 'lucide-react';
import { WordDefinition } from '../types/puzzle';

interface WordExplainerModalProps {
  definition: WordDefinition | null;
  onClose: () => void;
  onMarkExplained?: (word: string) => void;
}

export const WordExplainerModal: React.FC<WordExplainerModalProps> = ({
  definition,
  onClose,
  onMarkExplained
}) => {
  if (!definition) return null;

  const handlePronounce = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(definition.word);
      utterance.rate = 0.85; // slightly slower for clear kid listening
      utterance.pitch = 1.1; // cheerful friendly tone
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleClose = () => {
    if (onMarkExplained) {
      onMarkExplained(definition.word);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border-4 border-indigo-200 flex flex-col space-y-4 animate-fade-in">
        {/* Header with Pronounce Button */}
        <div className="flex items-center justify-between border-b pb-3 border-indigo-100">
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-display font-black text-2xl text-indigo-950 tracking-wider">
                {definition.word}
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                {definition.partOfSpeech}
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Word Islands Dictionary</div>
          </div>

          <button
            type="button"
            onClick={handlePronounce}
            className="p-2.5 rounded-2xl bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white shadow-md transition flex items-center justify-center"
            title="Listen to pronunciation"
          >
            <Volume2 size={20} />
          </button>
        </div>

        {/* Definition Content */}
        <div className="space-y-3 text-xs sm:text-sm text-slate-700">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              What it means:
            </div>
            <p className="text-slate-800 leading-relaxed font-medium bg-slate-50 p-3 rounded-2xl border border-slate-200">
              {definition.definition}
            </p>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              In a sentence:
            </div>
            <p className="text-indigo-900 italic bg-indigo-50/70 p-3 rounded-2xl border border-indigo-100">
              "{definition.exampleSentence}"
            </p>
          </div>

          {definition.kidHint && (
            <div className="flex items-start space-x-2 bg-amber-50 p-2.5 rounded-2xl border border-amber-200 text-xs text-amber-900">
              <Sparkles size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <span><b>Helpful Clue:</b> {definition.kidHint}</span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={handleClose}
          className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-sm shadow-md transition flex items-center justify-center space-x-1.5"
        >
          <Check size={16} />
          <span>I Understand This Word!</span>
        </button>
      </div>
    </div>
  );
};
