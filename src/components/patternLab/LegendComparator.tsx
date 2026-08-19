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
  const { addStoryFlag, addNotification } = useStoryArg();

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
    const result = calculateLegendSynthesis(next);
    setSynthesis(result);

    if (result.coherenceScore > 75) {
      addStoryFlag('FLAG_HIGH_COHERENCE_DETECTED');
    }
  };

  const handleSaveSynthesis = () => {
    playUiSound('save');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
    addStoryFlag('FLAG_COMPARATOR_USED');
    addNotification({
      title: 'Synthesis Matrix Saved',
      message: `Cross-analysis of ${selectedIds.length} legends saved to local evidence station. Coherence index: ${synthesis.coherenceScore}%.`,
      link: '/case-notes/evidence',
      category: 'reply'
    });
  };

  return (
    <div className="space-y-6">
      {/* Legend Selector Pills */}
      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-2">
          Select 2–6 Oral Legends to Synthesize ({selectedIds.length}/6 selected)
        </label>
        <div className="flex flex-wrap gap-2">
          {legends.map(legend => {
            const isSelected = selectedIds.includes(legend.id);
            return (
              <button
                key={legend.id}
                type="button"
                onClick={() => toggleSelection(legend.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-amber-700 text-white shadow-sm font-semibold'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                }`}
              >
                {isSelected && <Check size={13} />}
                <span>{legend.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Synthesis Score & Analysis Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[10px] font-mono uppercase text-stone-500">
              CONCORDANCE INDEX
            </span>
            <div className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {synthesis.coherenceScore}%
            </div>
            <div className="text-xs font-mono text-stone-400 mt-1">
              Status: {synthesis.riskLevel.toUpperCase()}
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-stone-600 dark:text-stone-400">
              <span>Shared Linguistic Tags:</span>
              <span className="font-mono font-bold text-stone-900 dark:text-stone-100">{synthesis.sharedTags.length}</span>
            </div>
            <div className="flex justify-between text-stone-600 dark:text-stone-400">
              <span>Active Contradictions:</span>
              <span className="font-mono font-bold text-stone-900 dark:text-stone-100">{synthesis.contradictionCount}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSaveSynthesis}
            className="w-full py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5"
          >
            <Bookmark size={14} />
            {savedSuccess ? 'Saved to Station!' : 'Save Synthesis Result'}
          </button>
        </div>

        {/* Narrative Summary & Shared Tags */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-4">
          <div>
            <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
              Algorithmic Concordance Rationale
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
              {synthesis.summary}
            </p>
          </div>

          {/* Shared Tags */}
          <div>
            <span className="text-[10px] font-mono uppercase text-stone-500 font-bold block mb-1.5">
              Shared Concordance Tags
            </span>
            <div className="flex flex-wrap gap-1.5">
              {synthesis.sharedTags.map(tag => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300"
                >
                  #{tag}
                </span>
              ))}
              {synthesis.sharedTags.length === 0 && (
                <span className="text-xs font-mono text-stone-400">No shared tags detected across selected corpora.</span>
              )}
            </div>
          </div>

          {/* Contradictions */}
          {synthesis.contradictionCount > 0 && (
            <div className="p-3.5 rounded-xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-xs text-rose-900 dark:text-rose-300">
              <strong>Remaining Regional Contradictions:</strong> {synthesis.contradictionCount} descriptor discrepancies prevent full topological collapse.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
