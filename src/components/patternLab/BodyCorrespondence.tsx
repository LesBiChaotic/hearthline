import React, { useState } from 'react';
import { AnatomyNode } from '../../types';
import { mockAnatomyNodes } from '../../mockData/patternData';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { Activity, ShieldAlert, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export const BodyCorrespondence: React.FC = () => {
  const { playUiSound } = useSound();
  const { storyTier, addStoryFlag } = useStoryArg();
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
                  <div className="text-[10px] font-mono text-stone-400 uppercase">{node.anatomicalPart}</div>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-mono font-bold ${
                    node.consensusPercentage > 85 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600'
                  }`}>
                    {node.consensusPercentage}%
                  </span>
                  <div className="text-[9px] font-mono text-stone-400">STAGE {node.coherenceStage}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Center & Right: Detail Breakdown & Descriptors */}
        <div className="md:col-span-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 dark:border-stone-800 pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase text-amber-600 font-bold">
                ANATOMY NODE BREAKDOWN
              </span>
              <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100">
                {selectedNode.label}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-semibold">
                Consensus: {selectedNode.consensusPercentage}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Active Descriptors */}
            <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 space-y-2">
              <div className="text-xs font-mono uppercase text-stone-500 font-bold flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-600" />
                Agreed Anatomical Features
              </div>
              <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                {selectedNode.activeDescriptors.map((desc, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Conflicting Descriptors */}
            <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 space-y-2">
              <div className="text-xs font-mono uppercase text-stone-500 font-bold flex items-center gap-1.5">
                <AlertCircle size={14} className="text-amber-600" />
                Remaining Contradictions
              </div>
              <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                {selectedNode.conflictingDescriptors.map((desc, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
