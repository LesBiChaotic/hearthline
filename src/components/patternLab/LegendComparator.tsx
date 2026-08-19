import React, { useState } from 'react';
import { Legend } from '../../types';
import { calculateLegendSynthesis, SynthesisResult } from '../../utils/synthesisEngine';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { Check, AlertTriangle, ShieldAlert, Bookmark, Sparkles, RefreshCw } from 'lucide-react';

interface LegendComparatorProps {
  legends: Legend[];
  onSaveEvidence?: (title: string, notes: string) => void;
}

export const LegendComparator: React.FC<LegendComparatorProps> = ({
  legends,
  onSaveEvidence
}) => {
  const { playUiSound } = useSound();
  const { unlockFlag, addNotification } = useStoryArg();

  const [selectedIds, setSelectedIds] = useState<string[]>([
    'legend-man-folded-collar',
    'legend-hollow-man-road'
  ]);

  const [synthesis, setSynthesis] = useState<SynthesisResult>(() =>
    calculateLegendSynthesis(['legend-man-folded-collar', 'legend-hollow-man-road'])
  );

  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleSelection = (id: string) => {
    playUiSound('pin');
    let next: string[];
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) return; // Keep minimum 2
      next = selectedIds.filter(item => item !== id);
    } else {
      if (selectedIds.length >= 6) return; // Max 6
      next = [...selectedIds, id];
    }
    setSelectedIds(next);
    const res = calculateLegendSynthesis(next);
    setSynthesis(res);

    if (res.consistencyScore >= 75) {
      unlockFlag('FLAG_SYNTHESIS_ACTIVE');
    }
  };

  const handleSaveToEvidence = () => {
    playUiSound('save');
    if (onSaveEvidence) {
      onSaveEvidence(
        `Synthesis Run: ${selectedIds.length} Legends (${synthesis.consistencyScore}% Coherence)`,
        `Compared: ${selectedIds.join(', ')}. Shared Tags: ${synthesis.sharedTags.join(', ')}. Contradictions: ${synthesis.contradictions.length}.`
      );
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Selection Pills */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
          Select 2 to 6 Folklore Entries for Cross-Analysis
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {legends.map(l => {
            const isSelected = selectedIds.includes(l.id);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => toggleSelection(l.id)}
                className={`p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-amber-600 bg-amber-50/70 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <div className="truncate pr-2">
                  <div className="truncate">{l.title}</div>
                  <div className="text-[10px] text-stone-400 font-normal mt-0.5">
                    {l.townIds.length} Recorded Townships
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${
                  isSelected ? 'bg-amber-600 text-white' : 'border border-stone-300 dark:border-stone-700'
                }`}>
                  {isSelected && <Check size={14} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Synthesis Output Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Score Card */}
        <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Pattern Coherence Index
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-bold">
                STAGE {synthesis.synthesisTier}
              </span>
            </div>

            <div className="my-6 text-center">
              <div className="text-5xl font-mono font-bold text-amber-600 dark:text-amber-400">
                {synthesis.consistencyScore}%
              </div>
              <p className="text-xs text-stone-500 mt-2">
                Narrative overlap across {selectedIds.length} regional corpora
              </p>
            </div>

            {/* Anatomical Alignment Gauge */}
            <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-800">
              <div className="flex justify-between text-xs">
                <span className="text-stone-600 dark:text-stone-400">Anatomical Alignment</span>
                <span className="font-mono font-semibold">{synthesis.anatomicAlignmentPercentage}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full bg-amber-600 dark:bg-amber-500 transition-all duration-500"
                  style={{ width: `${synthesis.anatomicAlignmentPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-800">
            <button
              type="button"
              onClick={handleSaveToEvidence}
              className="w-full py-2 px-3 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-600 hover:text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Bookmark size={14} />
              {savedSuccess ? 'Evidence Pinned to Case Notes!' : 'Pin Synthesis to Case Notes'}
            </button>
          </div>
        </div>

        {/* Center & Right: Shared Tags & Contradiction Breakdown */}
        <div className="lg:col-span-2 space-y-4">
          {/* Shared Concordance Tags */}
          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-subtle">
            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-2">
              <Sparkles size={14} className="text-amber-500" />
              Shared Morphological & Behavioral Tags ({synthesis.sharedTags.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {synthesis.sharedTags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800"
                >
                  #{tag}
                </span>
              ))}
              {synthesis.sharedTags.length === 0 && (
                <span className="text-xs text-stone-400">No mutual tags discovered between selections.</span>
              )}
            </div>
          </div>

          {/* Unresolved Contradictions (Critical for Story Prevention) */}
          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-subtle">
            <h4 className="text-xs font-mono uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-3 flex items-center gap-2">
              <AlertTriangle size={14} />
              Active Narrative Contradictions ({synthesis.contradictions.length})
            </h4>
            <p className="text-xs text-stone-500 mb-3">
              Note: Retaining contradictory folklore accounts prevents total anatomical convergence.
            </p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {synthesis.contradictions.map((c, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 leading-relaxed"
                >
                  • {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
