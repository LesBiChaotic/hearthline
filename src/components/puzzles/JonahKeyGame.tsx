import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Key, Lock, MessageSquare } from 'lucide-react';

export const JonahKeyGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [inputCode, setInputCode] = useState('');
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const clean = inputCode.replace(/[^0-9]/g, '');
  const isSolved = clean === '2002200420072019' || storyFlags.includes('FLAG_FOUNDER_TRUTH_UNLOCKED');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (clean === '2002200420072019') {
      playUiSound('success');
      addStoryFlag('FLAG_FOUNDER_TRUTH_UNLOCKED');
      setErrorFeedback(false);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 2500);
    }
  };

  const handleAutoSolve = () => {
    setInputCode('2002-2004-2007-2019');
    playUiSound('success');
    addStoryFlag('FLAG_FOUNDER_TRUTH_UNLOCKED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Founder Archive Vault Access & Milestone Chronology.',
    'Page Location: Jonah Pell\'s Inactive Founder Account Profile.',
    'Method: Combine the 4 historical convergence milestone years (2002 Convergence, 2004 Greywake, 2007 Lantern, 2019 Pattern Lab).',
    'Near-Answer: Enter the 16-digit date string "2002-2004-2007-2019".'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-purple-500/20 text-purple-800 dark:text-purple-300 font-bold">
              PUZZLE 21 • STAGE 7
            </span>
            <span className="text-xs font-mono text-stone-500">
              JONAH PELL'S ENCRYPTED NOTE
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Unlock Jonah Pell's 2006 Terminal Note
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Enter the four 4-digit convergence milestone years (2002 Convergence, 2004 Greywake, 2007 Lantern, 2019 Pattern Lab) to decrypt his final transmission.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            TRANSMISSION DECRYPTED
          </div>
        )}
      </div>

      {/* 4 Milestones Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] text-stone-400">1. CONVERGENCE</div>
          <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">2002</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] text-stone-400">2. GREYWAKE</div>
          <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">2004</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] text-stone-400">3. LANTERN</div>
          <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">2007</div>
        </div>
        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] text-stone-400">4. PATTERN LAB</div>
          <div className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">2019</div>
        </div>
      </div>

      {/* Input Form */}
      {!isSolved ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Enter Milestone Year Sequence:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputCode}
                onChange={e => setInputCode(e.target.value)}
                placeholder="e.g. 2002-2004-2007-2019"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-mono text-sm outline-none focus:border-amber-600"
                required
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm"
              >
                Decrypt Key
              </button>
            </div>
          </div>

          {errorFeedback && (
            <div className="text-xs font-mono text-rose-600">
              Incorrect sequence. Enter the four milestone years in order (2002-2004-2007-2019).
            </div>
          )}
        </form>
      ) : (
        /* Decrypted Note Card */
        <div className="p-6 rounded-2xl bg-stone-950 text-amber-300 border border-amber-800 space-y-3 font-serif shadow-2xl">
          <div className="flex items-center justify-between text-xs font-mono text-stone-400 border-b border-stone-800 pb-2">
            <span>TRANSMISSION FROM: @jonah_p (Founders Vault)</span>
            <span>RESTRICTED ARCHIVE</span>
          </div>
          <p className="text-sm leading-relaxed italic text-stone-200">
            "We kept asking what it was. Wrong question. Ask what it can become once we agree."
          </p>
          <div className="text-[11px] font-mono text-amber-500 pt-1">
            — Jonah Pell, Systems Librarian (1997–2006)
          </div>
        </div>
      )}

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Enter Milestone Sequence "2002-2004-2007-2019"
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_FOUNDER_TRUTH_UNLOCKED
          </span>
        )}
      </div>

      {/* 4-Tier Hints */}
      <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase text-stone-500 font-semibold flex items-center gap-1.5">
            <HelpCircle size={14} />
            Archival Hints ({revealedHints} / 4 Revealed)
          </span>
          {revealedHints < 4 && !isSolved && (
            <button
              type="button"
              onClick={() => {
                playUiSound('pin');
                setRevealedHints(prev => prev + 1);
              }}
              className="text-xs text-amber-700 dark:text-amber-400 hover:underline font-medium"
            >
              Reveal Hint #{revealedHints + 1}
            </button>
          )}
        </div>

        {revealedHints > 0 && (
          <div className="space-y-2">
            {hints.slice(0, revealedHints).map((h, i) => (
              <div key={i} className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300">
                <span className="font-mono text-amber-600 font-bold mr-2">HINT {i + 1}:</span>
                {h}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
