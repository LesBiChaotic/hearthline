import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Cpu, AlertTriangle } from 'lucide-react';

export const TagMatrixClusterGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedClusters, setSelectedClusters] = useState<string[]>([]);
  const [convergenceValue, setConvergenceValue] = useState(45);
  const [revealedHints, setRevealedHints] = useState(0);

  const isSolved = storyFlags.includes('FLAG_SYNTHESIS_ACTIVE');

  const clusters = [
    { id: 'collar_cluster', label: 'Cervical 4-Pin Fastener Cluster', boost: 18, desc: 'Merges Greywake, Ash River, and Oakhaven high-collar tags.' },
    { id: 'hand_cluster', label: 'Tactile Watergate Grip Cluster', boost: 14, desc: 'Merges floodwall hand indentations with mill raceway grips.' },
    { id: 'spine_cluster', label: 'Turnpike Rigid Stride Cluster', boost: 15, desc: 'Standardizes non-pendular walking motion across 4 highways.' },
    { id: 'ribs_cluster', label: 'Shaft 4 Thoracic Ventilation Cluster', boost: 16, desc: 'Aligns anthracite furnace breathing rhythm.' }
  ];

  const toggleCluster = (id: string, boost: number) => {
    playUiSound('pin');
    let next: string[];
    let nextVal = convergenceValue;

    if (selectedClusters.includes(id)) {
      next = selectedClusters.filter(c => c !== id);
      nextVal = Math.max(45, convergenceValue - boost);
    } else {
      next = [...selectedClusters, id];
      nextVal = Math.min(99, convergenceValue + boost);
    }

    setSelectedClusters(next);
    setConvergenceValue(nextVal);

    if (next.length === 4) {
      playUiSound('notify');
      addStoryFlag('FLAG_SYNTHESIS_ACTIVE');
      if (onSuccess) onSuccess();
    }
  };

  const hints = [
    'Category: Computational Folklore Clustering & Model Convergence.',
    'Page Location: Pattern Lab > Tag Concordance Matrix.',
    'Method: Enable all 4 descriptor clusters in the SYNTHESIS workbench to observe the rapid increase in structural consensus.',
    'Near-Answer: Check all four clusters (Collar, Hand, Spine, Ribs).'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-800 dark:text-rose-300 font-bold">
              PUZZLE 13 • STAGE 5
            </span>
            <span className="text-xs font-mono text-stone-500">
              SYNTHESIS BETA TAG CLUSTERING
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Compute Multi-Parish Tag Convergence
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Enable the 4 descriptor clusters to compute the aggregate model. Notice how solving the matrix accelerates convergence.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            SYNTHESIS ACCELERATED
          </div>
        )}
      </div>

      {/* Convergence Gauge */}
      <div className="p-5 rounded-2xl bg-stone-950 text-stone-100 border border-stone-800 space-y-3 font-mono text-xs">
        <div className="flex justify-between items-center text-amber-400">
          <span>MODEL CONVERGENCE GAUGE</span>
          <span className="text-base font-bold">{convergenceValue}%</span>
        </div>
        <div className="w-full h-3 rounded-full bg-stone-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              convergenceValue >= 90 ? 'bg-rose-600' : convergenceValue >= 75 ? 'bg-amber-600' : 'bg-emerald-600'
            }`}
            style={{ width: `${convergenceValue}%` }}
          />
        </div>
        <div className="text-[10px] text-stone-400">
          {convergenceValue >= 90
            ? 'ALERT: High convergence. Physical sightings are now adopting database outputs.'
            : 'Normal academic correlation range.'}
        </div>
      </div>

      {/* Cluster Checkboxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {clusters.map(cl => {
          const isSelected = selectedClusters.includes(cl.id);
          return (
            <button
              key={cl.id}
              type="button"
              onClick={() => toggleCluster(cl.id, cl.boost)}
              className={`p-4 rounded-xl border text-left transition-all space-y-1 ${
                isSelected
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-semibold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{cl.label}</span>
                <span className="font-mono text-amber-600">+{cl.boost}%</span>
              </div>
              <div className="text-[11px] text-stone-500 font-normal font-sans leading-relaxed">{cl.desc}</div>
            </button>
          );
        })}
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={() => {
            setSelectedClusters(clusters.map(c => c.id));
            setConvergenceValue(99);
            playUiSound('success');
            addStoryFlag('FLAG_SYNTHESIS_ACTIVE');
            if (onSuccess) onSuccess();
          }}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Enable All 4 Clusters
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_SYNTHESIS_ACTIVE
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
