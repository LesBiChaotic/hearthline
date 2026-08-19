import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, ShieldAlert, Check, Ban } from 'lucide-react';

export const FalseDuplicateGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const isSolved = selectedChoice === 'none' || storyFlags.includes('FLAG_FALSE_DUPLICATES_REFUSED');

  const handleSelectChoice = (choiceId: string) => {
    setSelectedChoice(choiceId);
    if (choiceId === 'none') {
      playUiSound('success');
      addStoryFlag('FLAG_FALSE_DUPLICATES_REFUSED');
      setFeedback('SUCCESS: Contradiction preserved. By refusing to standardize the 4 entries into a single taxon, you maintain the cultural dismemberment protocol.');
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setFeedback('DANGER: Merging these entries resolves the conflicting button counts and height discrepancies, accelerating the entity\'s physical stability. Try again.');
    }
  };

  const hints = [
    'Category: Database Deduplication & Moral Choice.',
    'Page Location: Pattern Lab Automated Deduplication Queue.',
    'Method: Consider what Dr. Celia Rusk warned about merging records with conflicting details.',
    'Near-Answer: The correct action is to MERGE NONE. Refusing automated standardization is the intended archival defense.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 07 • STAGE 3
            </span>
            <span className="text-xs font-mono text-stone-500">
              FALSE DUPLICATES QUEUE
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Automated Deduplication Review
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            The database algorithm flagged four regional folklore records with 94% lexical overlap. How should the system process them?
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            CONTRADICTION PRESERVED
          </div>
        )}
      </div>

      {/* The 4 Competing Records */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1">
          <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400 font-bold">GREYWAKE #1874</span>
          <div className="font-bold text-stone-900 dark:text-stone-100">The High-Coat on Watergate</div>
          <div className="text-stone-500">4 brass tacks • 5'10" height • canvas collar</div>
        </div>

        <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1">
          <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400 font-bold">ASH RIVER #1938</span>
          <div className="font-bold text-stone-900 dark:text-stone-100">The Mile 12 Post Walker</div>
          <div className="text-stone-500">6 brass tacks • 6'3" height • wool collar</div>
        </div>

        <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1">
          <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400 font-bold">BLACK HOLLOW #1924</span>
          <div className="font-bold text-stone-900 dark:text-stone-100">The Shaft 4 Stoker</div>
          <div className="text-stone-500">iron rivets • 7'2" height • mineral crust</div>
        </div>

        <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1">
          <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400 font-bold">OAKHAVEN #1899</span>
          <div className="font-bold text-stone-900 dark:text-stone-100">The Willow Pilgrim</div>
          <div className="text-stone-500">string bindings • unmeasured • wood laths</div>
        </div>
      </div>

      {/* Choices */}
      <div className="space-y-2">
        <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
          Select Archival Action:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            onClick={() => handleSelectChoice('merge_1_2')}
            className={`p-3 rounded-xl border text-left transition-all ${
              selectedChoice === 'merge_1_2'
                ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:bg-stone-100 text-stone-800 dark:text-stone-200'
            }`}
          >
            <strong>Merge Greywake & Ash River</strong>
            <div className="text-[11px] text-stone-500 mt-0.5">Average button count to 5 and merge entries.</div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectChoice('merge_all')}
            className={`p-3 rounded-xl border text-left transition-all ${
              selectedChoice === 'merge_all'
                ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:bg-stone-100 text-stone-800 dark:text-stone-200'
            }`}
          >
            <strong>Merge All 4 into Single Taxon</strong>
            <div className="text-[11px] text-stone-500 mt-0.5">Create unified master entry "Index-One".</div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectChoice('none')}
            className={`sm:col-span-2 p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
              selectedChoice === 'none'
                ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-bold shadow-sm'
                : 'border-amber-600/40 bg-amber-50/50 dark:bg-amber-950/20 hover:border-amber-600 text-stone-900 dark:text-stone-100'
            }`}
          >
            <div>
              <strong className="text-sm">MERGE NONE — Retain All 4 As Contradictory Variants</strong>
              <div className="text-xs text-stone-600 dark:text-stone-400 font-normal mt-0.5">
                Reject automated deduplication. Enforce Celia Rusk's 2003 Anti-Synthesis Protocol.
              </div>
            </div>
            <div className="text-emerald-600 font-mono text-xs font-bold flex items-center gap-1">
              <Ban size={16} /> REJECT MERGE
            </div>
          </button>
        </div>
      </div>

      {feedback && (
        <div className={`p-4 rounded-xl text-xs font-mono leading-relaxed ${
          selectedChoice === 'none'
            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/50'
            : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900/50'
        }`}>
          {feedback}
        </div>
      )}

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
