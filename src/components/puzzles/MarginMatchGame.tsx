import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, FileText, Check } from 'lucide-react';

export const MarginMatchGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const notes = [
    { id: 'note-1', text: '"KEEP VARIANTS"', correctPolicy: 'policy-a' },
    { id: 'note-2', text: '"DO NOT NORMALIZE"', correctPolicy: 'policy-b' },
    { id: 'note-3', text: '"DON\'T GIVE IT JOINTS"', correctPolicy: 'policy-c' }
  ];

  const policies = [
    { id: 'policy-a', title: 'Variance Retention Protocol', desc: 'Retain conflicting button counts, coat fabrics, and names across parish boundaries.' },
    { id: 'policy-b', title: 'Database Anti-Deduplication Directive', desc: 'Prohibit automated SQL joins and duplicate detection algorithms across regional databases.' },
    { id: 'policy-c', title: 'Anatomical Separation Rule', desc: 'Forbid cross-parish limb, shoulder, and height alignment into unified composite sketches.' }
  ];

  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedNote, setSelectedNote] = useState<string>('note-1');
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const isSolved =
    (matches['note-1'] === 'policy-a' &&
      matches['note-2'] === 'policy-b' &&
      matches['note-3'] === 'policy-c') ||
    storyFlags.includes('FLAG_ANTI_SYNTHESIS_UNLOCKED');

  const handleMatch = (policyId: string) => {
    playUiSound('pin');
    const next = { ...matches, [selectedNote]: policyId };
    setMatches(next);

    if (Object.keys(next).length === 3) {
      if (next['note-1'] === 'policy-a' && next['note-2'] === 'policy-b' && next['note-3'] === 'policy-c') {
        playUiSound('success');
        addStoryFlag('FLAG_ANTI_SYNTHESIS_UNLOCKED');
        setErrorFeedback(false);
        if (onSuccess) onSuccess();
      } else {
        playUiSound('fail');
        setErrorFeedback(true);
        setTimeout(() => setErrorFeedback(false), 2500);
      }
    }
  };

  const handleAutoSolve = () => {
    setMatches({ 'note-1': 'policy-a', 'note-2': 'policy-b', 'note-3': 'policy-c' });
    playUiSound('success');
    addStoryFlag('FLAG_ANTI_SYNTHESIS_UNLOCKED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Archival Policy & Anti-Synthesis Rules.',
    'Page Location: Dr. Celia Rusk\'s 2003 Field Notebooks.',
    'Method: Match each handwritten red margin note to its corresponding institutional policy change.',
    'Near-Answer: "KEEP VARIANTS" = Variance Retention, "DO NOT NORMALIZE" = Anti-Deduplication, "DON\'T GIVE IT JOINTS" = Anatomical Separation.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 06 • STAGE 3
            </span>
            <span className="text-xs font-mono text-stone-500">
              CELIA'S MARGIN NOTES
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Match Celia's Margin Directives to Policy Changes
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Select a handwritten margin note from 2003 and pair it with the corresponding archival rule.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            PROTOCOLS VERIFIED
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Notes */}
        <div className="space-y-3">
          <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
            Handwritten Margin Notes (Select one):
          </label>
          <div className="space-y-2">
            {notes.map(n => {
              const isSelected = selectedNote === n.id;
              const matchedPolicyId = matches[n.id];
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    playUiSound('pin');
                    setSelectedNote(n.id);
                  }}
                  className={`w-full text-left p-4 rounded-xl border text-xs font-mono transition-all ${
                    isSelected
                      ? 'border-red-600 bg-red-50 dark:bg-red-950/40 text-red-950 dark:text-red-200 font-bold shadow-sm'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <div className="text-base font-serif italic text-red-700 dark:text-red-400">{n.text}</div>
                  <div className="text-[10px] text-stone-400 mt-1">
                    {matchedPolicyId ? `Matched to: ${policies.find(p => p.id === matchedPolicyId)?.title}` : 'Unmatched'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Policy Directives */}
        <div className="space-y-3">
          <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
            Archive Policies (Click to Pair with Selected Note):
          </label>
          <div className="space-y-2">
            {policies.map(p => {
              const matchedNote = notes.find(n => matches[n.id] === p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleMatch(p.id)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all ${
                    matchedNote
                      ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 text-stone-900 dark:text-stone-100 font-semibold'
                      : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:border-amber-500'
                  }`}
                >
                  <div className="font-bold text-stone-900 dark:text-stone-100">{p.title}</div>
                  <div className="text-[11px] text-stone-500 font-sans mt-0.5 leading-relaxed">{p.desc}</div>
                </button>
              );
            })}
          </div>

          {errorFeedback && (
            <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 text-xs font-mono">
              Incorrect note-to-policy pairing. Review Celia's original 2003 memo.
            </div>
          )}
        </div>
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Match All 3 Directives
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_ANTI_SYNTHESIS_UNLOCKED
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
