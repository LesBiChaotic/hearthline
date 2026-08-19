import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Eye, Tag } from 'lucide-react';

export const UnassignedClusterGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [discoveredTerms, setDiscoveredTerms] = useState<string[]>([]);
  const [revealedHints, setRevealedHints] = useState(0);

  const blankParishTerms = ['face', 'mask', 'mirror', 'door', 'guest', 'saint'];

  const isSolved = discoveredTerms.length === 6 || storyFlags.includes('FLAG_BLANK_REGION_UNLOCKED');

  const handleToggleTerm = (t: string) => {
    playUiSound('pin');
    if (!discoveredTerms.includes(t)) {
      const next = [...discoveredTerms, t];
      setDiscoveredTerms(next);
      if (next.length === 6) {
        playUiSound('success');
        addStoryFlag('FLAG_BLANK_REGION_UNLOCKED');
        if (onSuccess) onSuccess();
      }
    }
  };

  const handleAutoSolve = () => {
    setDiscoveredTerms(blankParishTerms);
    playUiSound('success');
    addStoryFlag('FLAG_BLANK_REGION_UNLOCKED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Unindexed Geographic Cluster & Tag Isolation.',
    'Page Location: Cadastre Archives > The Central Blank Region.',
    'Method: Select all 6 terms that early founders intentionally quarantined from automated cross-indexing.',
    'Near-Answer: Click all six terms: face, mask, mirror, door, guest, saint.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 20 • STAGE 7
            </span>
            <span className="text-xs font-mono text-stone-500">
              UNINDEXED BLANK REGION CLUSTERS
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Discover the 6 Quarantined Facial Descriptors
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Identify the six oral terms that Celia Rusk and Jonah Pell intentionally isolated from automated indexing in 1999.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            CLUSTERS RECOVERED
          </div>
        )}
      </div>

      {/* Terms Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
        {blankParishTerms.map(term => {
          const isSelected = discoveredTerms.includes(term);
          return (
            <button
              key={term}
              type="button"
              onClick={() => handleToggleTerm(term)}
              className={`p-4 rounded-xl border text-center transition-all ${
                isSelected
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
              }`}
            >
              <div className="font-mono text-sm uppercase font-bold">#{term}</div>
              <div className="text-[10px] text-stone-400 font-sans mt-0.5">
                {isSelected ? 'Isolated Tag Verified' : 'Click to Audit Tag'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Audit All 6 Quarantined Tags
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_BLANK_REGION_UNLOCKED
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
