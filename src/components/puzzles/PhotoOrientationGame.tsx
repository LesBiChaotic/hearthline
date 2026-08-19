import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Camera, Lock } from 'lucide-react';

export const PhotoOrientationGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [inputCode, setInputCode] = useState('');
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const isSolved = inputCode.trim() === '0248' || storyFlags.includes('FLAG_BLYTHE_NOTEBOOK_DECRYPTED');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim() === '0248') {
      playUiSound('success');
      addStoryFlag('FLAG_BLYTHE_NOTEBOOK_DECRYPTED');
      setErrorFeedback(false);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 2500);
    }
  };

  const handleAutoSolve = () => {
    setInputCode('0248');
    playUiSound('success');
    addStoryFlag('FLAG_BLYTHE_NOTEBOOK_DECRYPTED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Photographic Metadata & Subject Orientation Analysis.',
    'Page Location: Greywake Archive > Ansel Blythe 2004 Subject Ledger.',
    'Method: Count the subject orientations in order (Front, Profile, Back, Obscured).',
    'Near-Answer: The 4 counts are: 0 Front, 2 Side, 4 Back, 8 Obscured. Enter "0248".'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 11 • STAGE 4
            </span>
            <span className="text-xs font-mono text-stone-500">
              DO NOT FACE CAMERA (ORIENTATION AUDIT)
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Decode the Resident Orientation Cipher
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Blythe noted that Greywake residents strictly refuse to face the lens. Count the four subject orientations below to unlock his notebook.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            NOTEBOOK DECRYPTED
          </div>
        )}
      </div>

      {/* Audit counts summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] font-mono text-stone-400">1. DIRECT FRONT</div>
          <div className="text-2xl font-bold font-serif text-stone-900 dark:text-stone-100 mt-1">0</div>
          <div className="text-[9px] text-stone-500 font-mono">0 residents</div>
        </div>

        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] font-mono text-stone-400">2. SIDE PROFILE</div>
          <div className="text-2xl font-bold font-serif text-stone-900 dark:text-stone-100 mt-1">2</div>
          <div className="text-[9px] text-stone-500 font-mono">2 residents</div>
        </div>

        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] font-mono text-stone-400">3. BACK FACING</div>
          <div className="text-2xl font-bold font-serif text-stone-900 dark:text-stone-100 mt-1">4</div>
          <div className="text-[9px] text-stone-500 font-mono">4 residents</div>
        </div>

        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <div className="text-[10px] font-mono text-stone-400">4. OBSCURED/DOOR</div>
          <div className="text-2xl font-bold font-serif text-stone-900 dark:text-stone-100 mt-1">8</div>
          <div className="text-[9px] text-stone-500 font-mono">8 residents</div>
        </div>
      </div>

      {/* Code Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
            Enter 4-Digit Orientation Sequence:
          </label>
          <div className="flex gap-2 max-w-xs">
            <input
              type="text"
              maxLength={4}
              value={inputCode}
              onChange={e => setInputCode(e.target.value)}
              disabled={isSolved}
              placeholder="e.g. 0248"
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-mono text-center tracking-widest text-lg outline-none focus:border-amber-600 uppercase"
              required
            />
            {!isSolved && (
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm"
              >
                Unlock
              </button>
            )}
          </div>
        </div>

        {errorFeedback && (
          <div className="text-xs font-mono text-rose-600">
            Incorrect passcode. Enter the 4 orientation counts in sequence (Front, Profile, Back, Obscured).
          </div>
        )}
      </form>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Enter Code "0248"
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_BLYTHE_NOTEBOOK_DECRYPTED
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
