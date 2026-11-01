import React, { useState, useEffect } from 'react';
import { Shield, Lock, X } from 'lucide-react';

interface ParentGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ParentGateModal: React.FC<ParentGateModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [numA, setNumA] = useState(7);
  const [numB, setNumB] = useState(8);
  const [answerInput, setAnswerInput] = useState('');
  const [errorMsg, setErrorMsg] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const a = Math.floor(Math.random() * 5) + 6; // 6 to 10
      const b = Math.floor(Math.random() * 5) + 6; // 6 to 10
      setNumA(a);
      setNumB(b);
      setAnswerInput('');
      setErrorMsg(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = numA * numB;
    if (parseInt(answerInput.trim(), 10) === expected) {
      onSuccess();
    } else {
      setErrorMsg(true);
      setAnswerInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border-4 border-amber-400 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
        >
          <X size={20} />
        </button>

        <div className="text-center">
          <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Shield size={26} />
          </div>

          <h3 className="font-display font-bold text-xl text-slate-800">
            For Grown-Ups Only
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Please ask an adult or solve the math problem below to enter Parent Settings & Store.
          </p>

          <form onSubmit={handleSubmit} className="mt-4">
            <div className="bg-slate-100 p-4 rounded-2xl font-mono text-2xl font-bold text-slate-800 mb-3 tracking-wider">
              {numA} × {numB} = ?
            </div>

            <input
              type="number"
              value={answerInput}
              onChange={e => {
                setAnswerInput(e.target.value);
                setErrorMsg(false);
              }}
              placeholder="Enter answer"
              autoFocus
              className="w-full text-center text-lg font-bold py-2.5 px-4 rounded-xl border-2 border-slate-300 focus:border-amber-500 focus:outline-none mb-3"
            />

            {errorMsg && (
              <p className="text-xs text-rose-600 font-bold mb-3">
                Incorrect answer. Please ask a grown-up!
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm shadow transition"
            >
              Continue to Parent Area
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
