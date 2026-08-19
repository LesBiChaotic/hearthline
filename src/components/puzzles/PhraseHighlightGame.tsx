import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Sparkles, BookOpen } from 'lucide-react';

export const PhraseHighlightGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [highlightedA, setHighlightedA] = useState(false);
  const [highlightedB, setHighlightedB] = useState(false);
  const [highlightedC, setHighlightedC] = useState(false);
  const [revealedHints, setRevealedHints] = useState(0);

  const isSolved = (highlightedA && highlightedB && highlightedC) || storyFlags.includes('FLAG_RECURRENT_LANGUAGE');

  const handleCheckCompletion = (a: boolean, b: boolean, c: boolean) => {
    if (a && b && c) {
      playUiSound('success');
      addStoryFlag('FLAG_RECURRENT_LANGUAGE');
      if (onSuccess) onSuccess();
    } else {
      playUiSound('pin');
    }
  };

  const hints = [
    'Category: Linguistic & Oral Folklore Concordance.',
    'Page Location: Compare Greywake, Oakhaven, and Ash River legend archives.',
    'Method: Look for the repeated 7-word phrase fragment describing where the figure appears.',
    'Near-Answer: Click on the phrase fragment "where the road forgets" in all three excerpts.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 01 • STAGE 1
            </span>
            <span className="text-xs font-mono text-stone-500">
              RECURRENT LANGUAGE
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            The Shared Phrase Fragment
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Three supposedly independent legends from three isolated valleys contain a matching phrase. Click to highlight the shared clause in each oral excerpt.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            CORRELATION VERIFIED
          </div>
        )}
      </div>

      {/* Excerpts Box */}
      <div className="space-y-4 text-xs sm:text-sm font-serif leading-relaxed">
        {/* Excerpt 1 */}
        <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1">
          <div className="text-[10px] font-mono text-stone-400 uppercase font-sans">
            1874 Greywake Sluice Log (Informant: H. Vane)
          </div>
          <p>
            "The watchman called out to the high-coat. He stood motionless at the watergate turn, exactly{' '}
            <button
              type="button"
              onClick={() => {
                const next = !highlightedA;
                setHighlightedA(next);
                handleCheckCompletion(next, highlightedB, highlightedC);
              }}
              className={`px-1 py-0.5 rounded transition-colors font-semibold ${
                highlightedA
                  ? 'bg-amber-300 dark:bg-amber-900 text-stone-900 dark:text-amber-100'
                  : 'hover:bg-amber-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 underline decoration-dotted'
              }`}
            >
              where the road forgets the parish boundary
            </button>
            , waiting for the water to freeze."
          </p>
        </div>

        {/* Excerpt 2 */}
        <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1">
          <div className="text-[10px] font-mono text-stone-400 uppercase font-sans">
            1899 Oakhaven Diary (Informant: T. Moore)
          </div>
          <p>
            "A traveler in dark linen stood upon the survey cut. He took his position precisely{' '}
            <button
              type="button"
              onClick={() => {
                const next = !highlightedB;
                setHighlightedB(next);
                handleCheckCompletion(highlightedA, next, highlightedC);
              }}
              className={`px-1 py-0.5 rounded transition-colors font-semibold ${
                highlightedB
                  ? 'bg-amber-300 dark:bg-amber-900 text-stone-900 dark:text-amber-100'
                  : 'hover:bg-amber-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 underline decoration-dotted'
              }`}
            >
              where the road forgets the ditch line
            </button>
            , refusing to respond to our greeting."
          </p>
        </div>

        {/* Excerpt 3 */}
        <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1">
          <div className="text-[10px] font-mono text-stone-400 uppercase font-sans">
            1938 Ash River Postman Report (Informant: C. Miller)
          </div>
          <p>
            "I saw the tall collar by the Mile 12 post. It waited in the dark{' '}
            <button
              type="button"
              onClick={() => {
                const next = !highlightedC;
                setHighlightedC(next);
                handleCheckCompletion(highlightedA, highlightedB, next);
              }}
              className={`px-1 py-0.5 rounded transition-colors font-semibold ${
                highlightedC
                  ? 'bg-amber-300 dark:bg-amber-900 text-stone-900 dark:text-amber-100'
                  : 'hover:bg-amber-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 underline decoration-dotted'
              }`}
            >
              where the road forgets the bridge
            </button>
            , turning without footfalls."
          </p>
        </div>
      </div>

      {/* Accessible Auto-solve / Text alternative */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={() => {
            setHighlightedA(true);
            setHighlightedB(true);
            setHighlightedC(true);
            handleCheckCompletion(true, true, true);
          }}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Select Matching Phrases
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_RECURRENT_LANGUAGE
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
