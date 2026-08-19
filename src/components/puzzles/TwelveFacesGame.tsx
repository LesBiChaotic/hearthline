import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Sparkles, AlertCircle, EyeOff } from 'lucide-react';

export const TwelveFacesGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);

  const isSolved = selectedAction !== null || storyFlags.includes('FLAG_FACE_GATE_REACHED');

  const handleAction = (actionId: string) => {
    playUiSound('pin');
    setSelectedAction(actionId);
    addStoryFlag('FLAG_FACE_GATE_REACHED');
    if (actionId === 'contradictions' || actionId === 'refuse') {
      addStoryFlag('FLAG_CONTRADICTION_MAINTAINED');
    } else {
      addStoryFlag('FLAG_FACE_SYNTHESIZED');
    }
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Facial Superposition & Witness Contradiction.',
    'Page Location: Pattern Lab > Vector Face Synthesis Workspace.',
    'Method: Compare the 12 witness face sketches. Notice that no two eyewitnesses agree.',
    'Near-Answer: Choose your operational response (Submit Similarities, Submit Contradictions, or Refuse).'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-800 dark:text-rose-300 font-bold">
              PUZZLE 19 • STAGE 7
            </span>
            <span className="text-xs font-mono text-stone-500">
              THE TWELVE CONTRADICTORY SKETCHES
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Evaluate Twelve Contradictory Facial Sketches
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Every historical witness sees a blank oval, a local mask, or a relative's face. Choose how to submit this data to SYNTHESIS.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            EVALUATION RECORDED
          </div>
        )}
      </div>

      {/* 12 Sketches Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 text-center text-[10px] font-mono select-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-1.5"
          >
            <div className="w-12 h-14 mx-auto rounded-lg bg-stone-200 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 flex items-center justify-center">
              <span className="text-stone-400">#{i + 1}</span>
            </div>
            <div className="text-stone-500 truncate">
              {['Blank Oval', 'Linen Veil', 'Relative Face', 'Vortex', 'Wax Mask', 'Oiled Canvas'][i % 6]}
            </div>
          </div>
        ))}
      </div>

      {/* Choice Buttons */}
      <div className="space-y-2">
        <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
          Select Your Input to the Model:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <button
            type="button"
            onClick={() => handleAction('similarities')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedAction === 'similarities'
                ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
            }`}
          >
            <div className="font-bold">1. Submit Common Oval Geometry</div>
            <div className="text-[11px] text-stone-500 font-sans mt-0.5">Attempt to bridge and synthesize the face.</div>
          </button>

          <button
            type="button"
            onClick={() => handleAction('contradictions')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedAction === 'contradictions'
                ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-bold'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
            }`}
          >
            <div className="font-bold">2. Submit Discrepancy Flags</div>
            <div className="text-[11px] text-stone-500 font-sans mt-0.5">Emphasize irreconcilable witness differences.</div>
          </button>

          <button
            type="button"
            onClick={() => handleAction('refuse')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedAction === 'refuse'
                ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200 font-bold'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
            }`}
          >
            <div className="font-bold">3. Refuse Facial Processing</div>
            <div className="text-[11px] text-stone-500 font-sans mt-0.5">Maintain Celia's Anti-Synthesis Firewall.</div>
          </button>
        </div>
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
