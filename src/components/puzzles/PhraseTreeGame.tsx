import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, GitBranch, Sparkles } from 'lucide-react';

interface EraNode {
  era: string;
  phrase: string;
  varianceScore: string;
}

export const PhraseTreeGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedEras, setSelectedEras] = useState<string[]>(['1874']);
  const [revealedHints, setRevealedHints] = useState(0);

  const eraNodes: EraNode[] = [
    { era: '1874', phrase: '"His coat opened like an unlatched gate; no words, only dry slate."', varianceScore: 'High Contradiction (88% Disputed)' },
    { era: '1938', phrase: '"He leaned against Mile 12; collar touched his derby hat without neck."', varianceScore: 'Moderate Contradiction (54% Disputed)' },
    { era: '2002', phrase: '"The composite stands 6\'3" with 4 pins and silent stride."', varianceScore: 'Low Contradiction (14% Disputed)' },
    { era: '2026', phrase: '"The figure matched the SYNTHESIS output down to the millimeter."', varianceScore: 'Zero Contradiction (0% Disputed)' }
  ];

  const isSolved = selectedEras.length === 4 || storyFlags.includes('FLAG_PHRASE_TREE_UNLOCKED');

  const handleSelectEra = (era: string) => {
    playUiSound('pin');
    if (!selectedEras.includes(era)) {
      const next = [...selectedEras, era];
      setSelectedEras(next);
      if (next.length === 4) {
        playUiSound('success');
        addStoryFlag('FLAG_PHRASE_TREE_UNLOCKED');
        if (onSuccess) onSuccess();
      }
    }
  };

  const handleAutoSolve = () => {
    setSelectedEras(['1874', '1938', '2002', '2026']);
    playUiSound('success');
    addStoryFlag('FLAG_PHRASE_TREE_UNLOCKED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Oral Phrase Evolution & Genealogical Branching.',
    'Page Location: Linguistic Archive > Regional Phrase Drift Tree.',
    'Method: Trace the four historical phrase branches from 1874 through 2026.',
    'Near-Answer: Click each of the 4 era nodes to trace the full genealogical progression.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 14 • STAGE 5
            </span>
            <span className="text-xs font-mono text-stone-500">
              REGIONAL PHRASE GENEALOGICAL TREE
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Trace 150 Years of Oral Phrase Convergence
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Select each historical era node to observe how the oldest accounts preserved high contradiction, while modern software forced uniformity.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            GENEALOGY TRACED
          </div>
        )}
      </div>

      {/* Phrase Tree Nodes */}
      <div className="space-y-3">
        {eraNodes.map((node, idx) => {
          const isActivated = selectedEras.includes(node.era);
          return (
            <button
              key={node.era}
              type="button"
              onClick={() => handleSelectEra(node.era)}
              className={`w-full text-left p-4 rounded-xl border transition-all space-y-1.5 ${
                isActivated
                  ? 'border-amber-600 bg-amber-50/70 dark:bg-amber-950/30 text-stone-900 dark:text-stone-100'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-600 dark:text-stone-400 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-amber-700 dark:text-amber-400 font-sans text-sm">ERA {node.era}</span>
                <span className={`text-[11px] font-bold ${
                  idx === 0 ? 'text-emerald-600' : idx === 3 ? 'text-rose-600' : 'text-amber-600'
                }`}>
                  {node.varianceScore}
                </span>
              </div>
              <div className="text-xs font-serif italic leading-relaxed text-stone-800 dark:text-stone-200">
                {node.phrase}
              </div>
            </button>
          );
        })}
      </div>

      {/* Discovery Callout */}
      {isSolved && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 font-serif leading-relaxed">
          <strong>Key Discovery:</strong> The 1874 and 1938 accounts were <em>intentionally</em> incompatible. The entity only achieved anatomical uniformity once modern databases began reconciling the phrases.
        </div>
      )}

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Trace All 4 Era Nodes
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_PHRASE_TREE_UNLOCKED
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
