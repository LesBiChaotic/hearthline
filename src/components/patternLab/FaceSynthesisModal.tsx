import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { Sparkles, AlertTriangle, ShieldCheck, RefreshCw, X, Check } from 'lucide-react';

interface FaceSynthesisModalProps {
  onClose?: () => void;
}

export const FaceSynthesisModal: React.FC<FaceSynthesisModalProps> = ({ onClose }) => {
  const { playUiSound } = useSound();
  const { storyTier, unlockFlag, addNotification } = useStoryArg();

  const [interpolationStep, setInterpolationStep] = useState(storyTier >= 7 ? 4 : 2);
  const [overrideInput, setOverrideInput] = useState('');
  const [overrideSuccess, setOverrideSuccess] = useState(false);

  const handleRunSynthesis = () => {
    playUiSound('open');
    if (interpolationStep < 4) {
      setInterpolationStep(prev => prev + 1);
      if (interpolationStep === 3) {
        unlockFlag('FLAG_FACE_SYNTHESIZED');
      }
    }
  };

  const handleApplyOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (overrideInput.trim().toUpperCase() === 'DISPUTE_FACIAL_CONSENSUS') {
      playUiSound('success');
      unlockFlag('FLAG_CONVERGENCE_PREVENTED');
      setOverrideSuccess(true);
      addNotification({
        title: 'Folklore Contradiction Successfully Injected',
        message: 'Facial synthesis destabilized. The entity remains in indeterminate folklore superposition.',
        link: '/pattern-lab',
        category: 'story'
      });
    } else {
      playUiSound('fail');
    }
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 text-stone-100 max-w-2xl mx-auto shadow-2xl space-y-6">
      <div className="flex items-start justify-between border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
              EXPERIMENTAL VECTOR ENGINE
            </span>
            <span className="text-xs font-mono text-stone-400">STAGE {interpolationStep} / 4</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-white mt-1">
            Cranial Silhouette & Facial Plane Synthesizer
          </h3>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Vector Face Rendering Canvas */}
      <div className="relative w-full h-64 bg-stone-950 rounded-xl border border-stone-800 flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 200 200" className="w-52 h-52">
          {/* Base collar line */}
          <path
            d="M 50 170 L 100 130 L 150 170 Z"
            fill="none"
            stroke="#be895b"
            strokeWidth="3"
          />

          {/* Facial Plane Outline based on interpolation step */}
          {interpolationStep === 1 && (
            // Stage 1: Vague cloud / oval void
            <ellipse cx="100" cy="90" rx="35" ry="45" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
          )}

          {interpolationStep === 2 && (
            // Stage 2: Geometric drafting grid
            <g stroke="#94a3b8" strokeWidth="1" opacity="0.8">
              <ellipse cx="100" cy="90" rx="36" ry="48" fill="none" />
              <line x1="100" y1="42" x2="100" y2="138" strokeDasharray="2 2" />
              <line x1="64" y1="90" x2="136" y2="90" strokeDasharray="2 2" />
              <line x1="72" y1="75" x2="128" y2="75" strokeDasharray="2 2" />
            </g>
          )}

          {interpolationStep === 3 && (
            // Stage 3: Nasal ridge and cheekbone contours
            <g stroke="#e2e8f0" strokeWidth="1.5">
              <ellipse cx="100" cy="90" rx="36" ry="48" fill="#1e293b" fillOpacity="0.3" />
              <path d="M 100 65 L 97 95 L 105 105 L 95 105" fill="none" />
              <path d="M 75 85 Q 85 80 95 85" fill="none" />
              <path d="M 105 85 Q 115 80 125 85" fill="none" />
              <path d="M 72 110 Q 100 125 128 110" fill="none" strokeDasharray="3 3" />
            </g>
          )}

          {interpolationStep >= 4 && (
            // Stage 4: High coherence / crystalline features
            <g stroke="#f59e0b" strokeWidth="1.8" className={overrideSuccess ? '' : 'animate-pulse'}>
              <ellipse cx="100" cy="90" rx="36" ry="48" fill="#0f172a" />
              <path d="M 100 60 L 96 95 L 105 106 L 94 107" fill="none" />
              <circle cx="85" cy="85" r="3" fill="#ffffff" />
              <circle cx="115" cy="85" r="3" fill="#ffffff" />
              <path d="M 82 120 Q 100 124 118 120" fill="none" strokeWidth="2" />
              <path d="M 64 90 Q 75 140 100 145 Q 125 140 136 90" fill="none" stroke="#f59e0b" strokeWidth="2" />
            </g>
          )}
        </svg>

        <div className="absolute bottom-3 left-3 text-[10px] font-mono text-stone-500">
          {overrideSuccess ? '[CONTRADICTION VECTOR INJECTED - STABLE]' : `[COHERENCE VECTOR: ${interpolationStep * 25}%]`}
        </div>
      </div>

      {/* Synthesis Controls */}
      <div className="space-y-4">
        {!overrideSuccess ? (
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Incremental Corpus Fusion</div>
              <div className="text-xs text-stone-400">
                Fuse remaining oral descriptions from Oakhaven and Black Hollow.
              </div>
            </div>
            <button
              type="button"
              onClick={handleRunSynthesis}
              disabled={interpolationStep >= 4}
              className="px-4 py-2 rounded-lg bg-amber-700 hover:bg-amber-600 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-2"
            >
              <RefreshCw size={14} />
              Step Vector Synthesis
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800 text-xs text-emerald-300 flex items-center gap-3">
            <Check size={18} className="text-emerald-400" />
            <div>
              <strong>Superposition Preserved:</strong> Active contradiction prevents the entity from completing its physical facial plane.
            </div>
          </div>
        )}

        {/* Override Form (Puzzle 4 connection) */}
        {interpolationStep >= 3 && !overrideSuccess && (
          <form onSubmit={handleApplyOverride} className="pt-4 border-t border-stone-800">
            <label className="block text-xs font-mono uppercase tracking-wider text-rose-400 mb-2">
              Contradiction Override Injection (Blythe's Protocol)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={overrideInput}
                onChange={e => setOverrideInput(e.target.value)}
                placeholder="Enter contradiction protocol string..."
                className="flex-1 px-3 py-2 text-xs rounded-lg bg-stone-950 border border-stone-800 text-stone-100 placeholder-stone-600 font-mono outline-none focus:border-rose-500"
              />
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-rose-800 hover:bg-rose-700 text-white"
              >
                Inject Override
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
