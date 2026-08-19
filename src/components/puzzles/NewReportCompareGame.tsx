import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, FileCheck, AlertTriangle } from 'lucide-react';

export const NewReportCompareGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedDiscrepancyCount, setSelectedDiscrepancyCount] = useState<number | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const isSolved = selectedDiscrepancyCount === 0 || storyFlags.includes('FLAG_PHYSICAL_CONSISTENCY');

  const handleSelectCount = (count: number) => {
    setSelectedDiscrepancyCount(count);
    if (count === 0) {
      playUiSound('success');
      addStoryFlag('FLAG_PHYSICAL_CONSISTENCY');
      setFeedback('VERIFIED: 0 Contradictions. All 31 post-SYNTHESIS 2026 eyewitness reports match the 2002 composite model with zero descriptor variance.');
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setFeedback('INCORRECT: Look at the 2026 field reports table. Notice how every witness now uses identical terminology.');
    }
  };

  const hints = [
    'Category: Empirical Sighting Comparison & Telemetry Verification.',
    'Page Location: Sightings Archive > 2026 Verified Reports.',
    'Method: Compare the 2026 eyewitness reports to the generated model to determine how many reports contradict the composite.',
    'Near-Answer: The number of contradictory reports is 0.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-800 dark:text-rose-300 font-bold">
              PUZZLE 16 • STAGE 6
            </span>
            <span className="text-xs font-mono text-stone-500">
              PHYSICAL CONSISTENCY AUDIT
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Audit Post-SYNTHESIS Eyewitness Contradiction Rate
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Compare the 31 recent 2026 field sightings with the Pattern Lab composite. How many reports contradict the model?
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            AUDIT COMPLETED
          </div>
        )}
      </div>

      {/* Comparison table */}
      <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 font-mono text-xs space-y-2">
        <div className="flex justify-between border-b border-stone-200 dark:border-stone-800 pb-2 text-stone-400 text-[10px]">
          <span>METRIC</span>
          <span>HISTORICAL (1874–2000)</span>
          <span>POST-SYNTHESIS (2026)</span>
        </div>
        <div className="flex justify-between text-stone-800 dark:text-stone-200">
          <span>Height Consensus:</span>
          <span>42% Disputed</span>
          <span className="font-bold text-emerald-600">100% (6'3")</span>
        </div>
        <div className="flex justify-between text-stone-800 dark:text-stone-200">
          <span>Collar Pin Spacing:</span>
          <span>38% Disputed</span>
          <span className="font-bold text-emerald-600">100% (4 Brass Pins)</span>
        </div>
        <div className="flex justify-between text-stone-800 dark:text-stone-200">
          <span>Shoulder Drop Angle:</span>
          <span>54% Disputed</span>
          <span className="font-bold text-emerald-600">100% (14.2° Drop)</span>
        </div>
      </div>

      {/* Choice Buttons */}
      <div className="space-y-2">
        <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
          Select Contradiction Count Across 31 New Reports:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {[
            { count: 12, label: '12 Contradictions' },
            { count: 5, label: '5 Contradictions' },
            { count: 1, label: '1 Contradiction' },
            { count: 0, label: '0 Contradictions (Total Consensus)' }
          ].map(c => (
            <button
              key={c.count}
              type="button"
              onClick={() => handleSelectCount(c.count)}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                selectedDiscrepancyCount === c.count
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-bold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
              }`}
            >
              <div>{c.label}</div>
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div className={`p-4 rounded-xl text-xs font-mono leading-relaxed ${
          selectedDiscrepancyCount === 0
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
