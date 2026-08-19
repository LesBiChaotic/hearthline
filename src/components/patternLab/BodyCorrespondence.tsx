import React, { useState } from 'react';
import { AnatomyNode } from '../../types';
import { mockAnatomyNodes } from '../../mockData/patternData';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { Activity, ShieldAlert, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export const BodyCorrespondence: React.FC = () => {
  const { playUiSound } = useSound();
  const { storyTier, unlockFlag } = useStoryArg();
  const [selectedNode, setSelectedNode] = useState<AnatomyNode>(mockAnatomyNodes[0]);

  const handleSelect = (node: AnatomyNode) => {
    playUiSound('pin');
    setSelectedNode(node);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-300 flex items-start gap-3">
        <Sparkles size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Topological Anatomy Graph:</span> As folklore archives reach cross-county concordance, individual anatomical zones transition from vague folkloric motifs into coherent anatomical structures.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Node List / Figure Diagram */}
        <div className="space-y-2">
          <label className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-2">
            Anatomical Nodes
          </label>
          {mockAnatomyNodes.map(node => {
            const isSelected = selectedNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelect(node)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <div>
                  <div className="text-xs font-bold">{node.label}</div>
                  <div className="text-[10px] font-mono text-stone-500 mt-0.5">
                    Zone: {node.anatomicalPart.toUpperCase()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                    {node.consensusPercentage}%
                  </div>
                  <div className="text-[9px] text-stone-400">Concordance</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Center & Right: Selected Node Detail */}
        <div className="md:col-span-2 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-semibold">
                  NODE REF: {selectedNode.id.toUpperCase()}
                </span>
                <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
                  {selectedNode.label}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-2xl font-mono font-bold text-amber-600 dark:text-amber-400">
                  {selectedNode.consensusPercentage}%
                </span>
                <div className="text-[10px] text-stone-500 font-mono">Consensus Metric</div>
              </div>
            </div>

            {/* Descriptors Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {/* Active Agreed Descriptors */}
              <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40">
                <h4 className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 mb-2">
                  <CheckCircle2 size={14} />
                  Harmonized Descriptors ({selectedNode.activeDescriptors.length})
                </h4>
                <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                  {selectedNode.activeDescriptors.map((desc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 mt-0.5">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conflicting / Unharmonized Descriptors */}
              <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40">
                <h4 className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5 mb-2">
                  <AlertCircle size={14} />
                  Dissenting Discrepancies ({selectedNode.conflictingDescriptors.length})
                </h4>
                <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                  {selectedNode.conflictingDescriptors.map((desc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 mt-0.5">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Connected Lore Corpora */}
            <div className="mt-6">
              <label className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-2">
                Underlying Corpus Sources
              </label>
              <div className="flex flex-wrap gap-2">
                {selectedNode.connectedLegends.map(id => (
                  <span
                    key={id}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                  >
                    {id}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 text-xs text-stone-500 font-mono flex items-center justify-between">
            <span>Coherence Stage: {selectedNode.coherenceStage} / 5</span>
            <span className="text-amber-600 font-semibold">
              {selectedNode.consensusPercentage > 90 ? 'LOCKED CONSENSUS' : 'MUTABLE DISPUTE'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
