import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Key, Tag } from 'lucide-react';

export const TagReconstructGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [letter1, setLetter1] = useState('');
  const [letter2, setLetter2] = useState('');
  const [letter3, setLetter3] = useState('');
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const isSolved = (letter1 === 'O' && letter2 === 'O' && letter3 === 'A') || storyFlags.includes('FLAG_CIPHER_SOLVED');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (letter1.toUpperCase() === 'O' && letter2.toUpperCase() === 'O' && letter3.toUpperCase() === 'A') {
      playUiSound('success');
      addStoryFlag('FLAG_CIPHER_SOLVED');
      setErrorFeedback(false);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 2500);
    }
  };

  const hints = [
    'Category: Database & Forum Tag Archival Reconstruction.',
    'Page Location: 2001 Townmouth message board dump #1042.',
    'Method: Reconstruct the missing vowels in the deleted classification tag.',
    'Near-Answer: The reconstructed tag is "HOLLOW-MAN?". Enter O, O, A into the blank slots.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 02 • STAGE 1
            </span>
            <span className="text-xs font-mono text-stone-500">
              DELETED CLASSIFICATION TAG
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Reconstruct the Deleted 2001 Thread Tag
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            A corrupted 2001 Townmouth forum database dump has missing letters in its index tag. Use the quote below to supply the missing vowels.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            TAG RESTORED
          </div>
        )}
      </div>

      {/* Forum Quote Evidence */}
      <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 font-mono text-xs text-stone-700 dark:text-stone-300 space-y-2">
        <div className="text-[10px] text-stone-400">TOWNMOUTH BOARD CACHE (POST 2001-08-22):</div>
        <div className="italic">
          "Jonah_P: Every town has a [CORRUPTED] man. You just haven't worked out which story is his."
        </div>
      </div>

      {/* Tag Reconstruct Slot Inputs */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-6 rounded-2xl bg-amber-50/50 dark:bg-stone-950 border border-amber-200 dark:border-stone-800 flex items-center justify-center gap-2 font-mono text-xl sm:text-2xl font-bold">
          <span className="text-stone-800 dark:text-stone-200">H</span>
          <input
            type="text"
            maxLength={1}
            value={letter1}
            onChange={e => setLetter1(e.target.value.toUpperCase())}
            disabled={isSolved}
            className="w-10 h-12 text-center rounded-lg border-2 border-amber-600 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-amber-500 uppercase"
            placeholder="_"
            required
          />
          <span className="text-stone-800 dark:text-stone-200">L</span>
          <span className="text-stone-800 dark:text-stone-200">L</span>
          <input
            type="text"
            maxLength={1}
            value={letter2}
            onChange={e => setLetter2(e.target.value.toUpperCase())}
            disabled={isSolved}
            className="w-10 h-12 text-center rounded-lg border-2 border-amber-600 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-amber-500 uppercase"
            placeholder="_"
            required
          />
          <span className="text-stone-800 dark:text-stone-200">W</span>
          <span className="text-stone-400 mx-1">-</span>
          <span className="text-stone-800 dark:text-stone-200">M</span>
          <input
            type="text"
            maxLength={1}
            value={letter3}
            onChange={e => setLetter3(e.target.value.toUpperCase())}
            disabled={isSolved}
            className="w-10 h-12 text-center rounded-lg border-2 border-amber-600 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-amber-500 uppercase"
            placeholder="_"
            required
          />
          <span className="text-stone-800 dark:text-stone-200">N</span>
          <span className="text-stone-800 dark:text-stone-200">?</span>
        </div>

        {!isSolved && (
          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              Verify Reconstructed Tag
            </button>
          </div>
        )}

        {errorFeedback && (
          <div className="text-xs font-mono text-rose-600 text-center">
            Incorrect characters. Consult the 2001 Townmouth forum cache.
          </div>
        )}
      </form>

      {/* Accessible Auto-fill */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={() => {
            setLetter1('O');
            setLetter2('O');
            setLetter3('A');
            playUiSound('success');
            addStoryFlag('FLAG_CIPHER_SOLVED');
            if (onSuccess) onSuccess();
          }}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Fill "HOLLOW-MAN?"
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_CIPHER_SOLVED • Townmouth Archive Unlocked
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
