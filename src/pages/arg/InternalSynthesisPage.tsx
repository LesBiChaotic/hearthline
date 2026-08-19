import React from 'react';
import { Link } from 'react-router-dom';
import { useStoryArg } from '../../context/StoryArgContext';
import { Cpu, Activity, ShieldCheck, ArrowRight, Terminal } from 'lucide-react';

export const InternalSynthesisPage: React.FC = () => {
  const { storyTier, storyFlags } = useStoryArg();

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-bold">
          DIAGNOSTIC TELEMETRY
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Internal Synthesis Diagnostic Log
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Algorithmic convergence run outputs, descriptor concordance scores, and automated node states.
        </p>
      </div>

      <div className="bg-stone-950 text-emerald-400 font-mono text-xs p-6 rounded-2xl border border-stone-800 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3 text-stone-400">
          <div className="flex items-center gap-2">
            <Terminal size={16} />
            <span>SYNTHESIS_DAEMON: ACTIVE</span>
          </div>
          <span>TIER {storyTier} STATE</span>
        </div>

        <div className="space-y-2 leading-relaxed">
          <div>[SYSTEM_INIT] Loading 8 regional corpora into active memory matrix...</div>
          <div>[CONCORDANCE] 114 primary sighting records parsed across 1874-2026.</div>
          <div>[COLLAR_NODE] Regional agreement index: 98.2% [LOCKED].</div>
          <div>[THORAX_NODE] Armature agreement index: 91.0% [LOCKED].</div>
          <div>[CRANIAL_NODE] Facial plane agreement index: 42.0% [SUPERPOSITION DISPUTED].</div>
          {storyTier >= 5 && (
            <div className="text-amber-400 font-bold">
              [ALERT] Inter-town agreement threshold reached. Synthesizing cranial vectors...
            </div>
          )}
          {storyFlags.includes('FLAG_CONVERGENCE_PREVENTED') && (
            <div className="text-emerald-300 font-bold">
              [OVERRIDE] Blythe contradiction protocol successfully maintained. Entity remains in folklore superposition.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
