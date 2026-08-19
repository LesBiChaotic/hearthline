import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Check, X } from 'lucide-react';

interface TraitOption {
  id: string;
  label: string;
  isConsistentAfter2002: boolean;
  explanation: string;
}

const traitOptions: TraitOption[] = [
  { id: 'height', label: 'Height (Stabilized at 6\'3" across reports)', isConsistentAfter2002: true, explanation: 'Witnesses stopped reporting random heights between 5\'10" and 7\'2".' },
  { id: 'shoulder', label: 'Left Shoulder Angle & Rigid Torso Rotation', isConsistentAfter2002: true, explanation: 'All new reports described the stiff upper-body rotational stride.' },
  { id: 'hand', label: 'Hand Orientation & Five-Finger Masonry Notch', isConsistentAfter2002: true, explanation: 'Tactile reports in Greywake and Black Hollow converged on identical finger geometry.' },
  { id: 'gait', label: 'Silent Non-Pendular Gait on Gravel', isConsistentAfter2002: true, explanation: 'Reports universally confirmed the absence of footfall sound.' },
  { id: 'coat_color', label: 'Coat Color (Brown Frock vs. Black Canvas)', isConsistentAfter2002: false, explanation: 'Coat fabric remained disputed between 1874 and 1938 records.' },
  { id: 'facial_plane', label: 'Facial Features & Eye Color', isConsistentAfter2002: false, explanation: 'The facial plane remained in topological superposition (blank/disputed).' }
];

export const TraitComparisonGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const isSolved =
    (selectedTraits.includes('height') &&
      selectedTraits.includes('shoulder') &&
      selectedTraits.includes('hand') &&
      selectedTraits.includes('gait') &&
      !selectedTraits.includes('coat_color') &&
      !selectedTraits.includes('facial_plane')) ||
    storyFlags.includes('FLAG_CONVERGENCE_INCIDENT_UNLOCKED');

  const toggleTrait = (id: string) => {
    playUiSound('pin');
    if (selectedTraits.includes(id)) {
      setSelectedTraits(selectedTraits.filter(t => t !== id));
    } else {
      setSelectedTraits([...selectedTraits, id]);
    }
  };

  const handleVerify = () => {
    const correct =
      selectedTraits.includes('height') &&
      selectedTraits.includes('shoulder') &&
      selectedTraits.includes('hand') &&
      selectedTraits.includes('gait') &&
      !selectedTraits.includes('coat_color') &&
      !selectedTraits.includes('facial_plane');

    if (correct) {
      playUiSound('success');
      addStoryFlag('FLAG_CONVERGENCE_INCIDENT_UNLOCKED');
      setErrorFeedback(false);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 2500);
    }
  };

  const handleAutoSolve = () => {
    setSelectedTraits(['height', 'shoulder', 'hand', 'gait']);
    playUiSound('success');
    addStoryFlag('FLAG_CONVERGENCE_INCIDENT_UNLOCKED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Post-2002 Convergence Telemetry Analysis.',
    'Page Location: 2002 Incident Report & Pattern Lab.',
    'Method: Select the 4 physical traits that stabilized after the composite sketch, and leave the 2 unresolved traits unchecked.',
    'Near-Answer: Check Height, Shoulder, Hand, and Gait. Do NOT check Coat Color or Facial Features.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 05 • STAGE 2
            </span>
            <span className="text-xs font-mono text-stone-500">
              AFTER THE COMPOSITE
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Identify Post-Composite Anatomical Consensus
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Select the 4 traits that became physically uniform in witness reports immediately after the 2002 composite was published.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            CONVERGENCE PROVEN
          </div>
        )}
      </div>

      {/* Trait Checkboxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {traitOptions.map(t => {
          const isChecked = selectedTraits.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => toggleTrait(t.id)}
              disabled={isSolved}
              className={`p-3.5 rounded-xl border text-left text-xs transition-all flex items-start justify-between gap-2 ${
                isChecked
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-semibold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
              }`}
            >
              <div className="space-y-1 flex-1">
                <div>{t.label}</div>
                <div className="text-[11px] font-normal text-stone-500 font-sans">{t.explanation}</div>
              </div>
              <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center flex-shrink-0 ${
                isChecked ? 'bg-amber-600 text-white' : 'border border-stone-400'
              }`}>
                {isChecked && <Check size={12} />}
              </div>
            </button>
          );
        })}
      </div>

      {!isSolved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm transition-colors"
          >
            Verify Trait Correlation
          </button>
        </div>
      )}

      {errorFeedback && (
        <div className="text-xs font-mono text-rose-600 text-center">
          Incorrect selection. Remember: the face and coat color remained disputed.
        </div>
      )}

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Select the 4 Converged Traits
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_CONVERGENCE_INCIDENT_UNLOCKED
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
