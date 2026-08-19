import React, { useState } from 'react';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import { StoryEnding } from '../../types';
import {
  Sparkles,
  ShieldAlert,
  AlertTriangle,
  CheckCircle,
  RotateCcw,
  Eye,
  Lock,
  Cpu,
  Check,
  ArrowRight,
  X
} from 'lucide-react';

export const FaceSynthesisModal: React.FC = () => {
  const {
    storyTier,
    activeEnding,
    resolveEnding,
    finalTelemetry
  } = useStoryArg();

  const { playUiSound } = useSound();

  const [pendingChoice, setPendingChoice] = useState<StoryEnding | null>(null);
  const [simulationRunning, setSimulationRunning] = useState(false);

  const confirmEnding = (ending: StoryEnding) => {
    playUiSound('save');
    setSimulationRunning(true);
    setTimeout(() => {
      resolveEnding(ending);
      setSimulationRunning(false);
      setPendingChoice(null);
      if (ending === 'ENDING_B_FACE') {
        playUiSound('notify');
      } else {
        playUiSound('pin');
      }
    }, 1800);
  };

  const getChoiceLabel = (ending: StoryEnding) => {
    switch (ending) {
      case 'ENDING_A_FRAGMENT': return 'Preserve Variants (Refuse Synthesis)';
      case 'ENDING_B_FACE': return 'Complete Synthesis (Face)';
      case 'ENDING_C_UNRESOLVED': return 'Leave Unresolved';
      case 'ENDING_D_FALSE_CONTRADICTION': return 'Advanced: Introduce False Variants';
      default: return '';
    }
  };

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-elevation space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-800 dark:text-rose-300 font-bold">
              STAGE 8: CONVERGENCE GATE
            </span>
            <span className="text-xs font-mono text-stone-500">
              FACIAL VECTOR SUPERPOSITION
            </span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Facial Plane Synthesis Simulator
          </h2>
        </div>

        {activeEnding !== 'NONE' && (
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
            ACTIVE WORLD STATE: {activeEnding}
          </span>
        )}
      </div>

      {/* Warning Banner Required by Addendum */}
      <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-500/30 flex items-start gap-3 text-xs">
        <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
        <div>
          <strong className="font-bold text-amber-900 dark:text-amber-200 block mb-0.5">
            CAUTION: IRREVERSIBLE RESEARCH IMPLICATION
          </strong>
          <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
            "Combining witness descriptions may change the current research model." The platform's live world, sighting feeds, and historical records adapt to your decision.
          </p>
        </div>
      </div>

      {/* Synthesis Visual Screen */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Vector Canvas */}
        <div className="relative rounded-2xl bg-stone-950 p-6 flex flex-col items-center justify-center min-h-[300px] border border-stone-800 text-stone-100 overflow-hidden">
          {/* Subtle Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

          {/* Facial Plane SVG representation */}
          <div className="relative z-10 text-center space-y-3">
            <svg width="160" height="200" viewBox="0 0 160 200" fill="none" stroke="currentColor" className="mx-auto text-amber-500">
              {/* Head Boundary */}
              <ellipse cx="80" cy="100" rx="55" ry="75" strokeWidth="2" strokeDasharray={activeEnding === 'ENDING_B_FACE' ? 'none' : '4 4'} />

              {/* High Collar Flap */}
              <path d="M 50 165 L 50 135 L 110 135 L 110 165 Z" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />

              {/* 4 Brass Collar Tacks */}
              <circle cx="58" cy="145" r="2.5" fill="#f59e0b" />
              <circle cx="72" cy="145" r="2.5" fill="#f59e0b" />
              <circle cx="88" cy="145" r="2.5" fill="#f59e0b" />
              <circle cx="102" cy="145" r="2.5" fill="#f59e0b" />

              {/* Face Plane Features depending on ending */}
              {activeEnding === 'ENDING_B_FACE' ? (
                <g className="animate-in fade-in duration-1000">
                  <ellipse cx="80" cy="95" rx="35" ry="45" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15" />
                  <circle cx="68" cy="85" r="3" fill="currentColor" />
                  <circle cx="92" cy="85" r="3" fill="currentColor" />
                  <path d="M 72 110 Q 80 118 88 110" strokeWidth="1.5" />
                </g>
              ) : (
                <g className="opacity-40">
                  <circle cx="80" cy="95" r="25" strokeWidth="1" strokeDasharray="2 3" />
                  <line x1="55" y1="95" x2="105" y2="95" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="80" y1="70" x2="80" y2="120" strokeWidth="1" strokeDasharray="3 3" />
                </g>
              )}
            </svg>

            <div className="font-mono text-xs text-stone-400">
              {activeEnding === 'ENDING_B_FACE' ? (
                <span className="text-emerald-400 font-bold">FACIAL MESH CONVERGED (99.1%)</span>
              ) : activeEnding === 'ENDING_A_FRAGMENT' ? (
                <span className="text-amber-400 font-bold">SUPERPOSITION MAINTAINED (12.4%)</span>
              ) : activeEnding === 'ENDING_D_FALSE_CONTRADICTION' ? (
                <span className="text-purple-400 font-bold">SUBTYPE INCORPORATED (88.3%)</span>
              ) : (
                <span className="text-stone-400">UNRESOLVED FACIAL VOID</span>
              )}
            </div>
          </div>
        </div>

        {/* Right: The 4 Stage-8 Choices */}
        <div className="space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
              The Visitor's Operational Decision
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 font-sans leading-relaxed">
              Every town has a Hollow Man because local stories preserved difference. Select your action to determine the final state of the platform:
            </p>
          </div>

          <div className="space-y-2 text-xs">
            {/* Option A: Fragment */}
            <button
              type="button"
              disabled={simulationRunning}
              onClick={() => setPendingChoice('ENDING_A_FRAGMENT')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                activeEnding === 'ENDING_A_FRAGMENT'
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-bold'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>Preserve Variants (Refuse Synthesis)</span>
                {activeEnding === 'ENDING_A_FRAGMENT' && <Check size={14} />}
              </div>
              <div className="text-[11px] text-stone-500 mt-1 font-normal">
                Enforce Dr. Celia Rusk's 2003 rule. The Hollow Man remains fragmented across parishes.
              </div>
            </button>

            {/* Option B: Face */}
            <button
              type="button"
              disabled={simulationRunning}
              onClick={() => setPendingChoice('ENDING_B_FACE')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                activeEnding === 'ENDING_B_FACE'
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-bold'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>Synthesize (Complete Facial Manifestation)</span>
                {activeEnding === 'ENDING_B_FACE' && <Check size={14} />}
              </div>
              <div className="text-[11px] text-stone-500 mt-1 font-normal">
                Resolve missing facial data. All regional eyewitness accounts collapse into agreement.
              </div>
            </button>

            {/* Option C: Unresolved */}
            <button
              type="button"
              disabled={simulationRunning}
              onClick={() => setPendingChoice('ENDING_C_UNRESOLVED')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                activeEnding === 'ENDING_C_UNRESOLVED'
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100 font-bold'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>Leave Unresolved</span>
                {activeEnding === 'ENDING_C_UNRESOLVED' && <Check size={14} />}
              </div>
              <div className="text-[11px] text-stone-500 mt-1 font-normal">
                Background batch simulation continues without user intervention.
              </div>
            </button>

            {/* Option D: False Contradiction */}
            <button
              type="button"
              disabled={simulationRunning}
              onClick={() => setPendingChoice('ENDING_D_FALSE_CONTRADICTION')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                activeEnding === 'ENDING_D_FALSE_CONTRADICTION'
                  ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/40 text-purple-950 dark:text-purple-100 font-bold'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>Advanced: Introduce False Variants</span>
                {activeEnding === 'ENDING_D_FALSE_CONTRADICTION' && <Check size={14} />}
              </div>
              <div className="text-[11px] text-stone-500 mt-1 font-normal">
                The model classifies the bad data as a regional subtype. The entity learns contradiction too.
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog / Sheet (No Accidental One-Tap Ending on Mobile) */}
      {pendingChoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-600 font-mono text-xs font-bold">
                <ShieldAlert size={16} />
                <span>CONFIRM PROTOCOL EXECUTION</span>
              </div>
              <button
                type="button"
                onClick={() => setPendingChoice(null)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-700"
              >
                <X size={18} />
              </button>
            </div>

            <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100">
              Apply {getChoiceLabel(pendingChoice)}?
            </h3>

            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              This action will commit telemetry to the regional database pipeline and update living community threads and sighting patterns.
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingChoice(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-100"
              >
                Go Back
              </button>
              <button
                type="button"
                disabled={simulationRunning}
                onClick={() => confirmEnding(pendingChoice)}
                className="px-5 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm flex items-center gap-1.5"
              >
                {simulationRunning ? 'Applying Protocol...' : 'Confirm Action'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Terminal Telemetry Readout Box */}
      {activeEnding !== 'NONE' && (
        <div className="p-5 rounded-2xl bg-stone-950 text-stone-100 font-mono text-xs border border-stone-800 space-y-3">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2 text-amber-400 font-bold">
            <span>LIVE CONVERGENCE TELEMETRY</span>
            <span>TIER 8 RESOLUTION</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
            <div>CONVERGENCE: <span className="font-bold text-amber-400">{finalTelemetry.convergenceRate}</span></div>
            <div>ANATOMY: <span className="font-bold text-stone-200">{finalTelemetry.anatomicalConsistency}</span></div>
            <div>FACIAL MESH: <span className="font-bold text-emerald-400">{finalTelemetry.facialConsistency}</span></div>
            <div>DISPUTED: <span className="font-bold text-rose-400">{finalTelemetry.reportsContradicting}</span></div>
          </div>

          <div className="pt-2 border-t border-stone-900 text-stone-300">
            <div className="italic">"{finalTelemetry.lastCommunityPost}"</div>
            <div className="text-amber-400 font-bold mt-1">— @jonah_p: "{finalTelemetry.lastReply}"</div>
          </div>
        </div>
      )}
    </div>
  );
};
