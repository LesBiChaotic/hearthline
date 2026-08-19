import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Layers, Sliders } from 'lucide-react';

export const ShoulderOverlayGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [overlayOpacity, setOverlayOpacity] = useState(0.5);
  const [revealedHints, setRevealedHints] = useState(0);

  const isAligned = Math.abs(overlayOpacity - 0.5) <= 0.15;
  const isSolved = storyFlags.includes('FLAG_SHOULDER_EVIDENCE_UNLOCKED');

  const handleConfirmAlignment = () => {
    if (isAligned) {
      playUiSound('success');
      addStoryFlag('FLAG_SHOULDER_EVIDENCE_UNLOCKED');
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
    }
  };

  const hints = [
    'Category: Photographic Superimposition & Anatomical Alignment.',
    'Page Location: Media Archive > 1938 Ash River & 1982 Black Hollow Photos.',
    'Method: Adjust the slider to overlay both silhouettes. Notice how the left shoulder angle is identical across 44 years.',
    'Near-Answer: Set opacity around 50% to superimpose the two silhouettes and click "Confirm Anatomical Match".'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 12 • STAGE 4
            </span>
            <span className="text-xs font-mono text-stone-500">
              THE ABNORMAL SHOULDER OVERLAY
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Superimpose Dual-Town Photographic Silhouettes
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Use the opacity slider to superimpose the 1938 Ash River turnpike photo over the 1982 Black Hollow coal haul photo.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            SHOULDER ANGLE MATCHED
          </div>
        )}
      </div>

      {/* Interactive Light Table Visual Overlay */}
      <div className="relative rounded-2xl bg-stone-950 p-6 flex flex-col items-center justify-center min-h-[260px] border border-stone-800 text-stone-100 overflow-hidden select-none">
        {/* Photo 1: 1938 Ash River (Base) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg width="220" height="220" viewBox="0 0 200 200" fill="none" stroke="#be895b" strokeWidth="2.5">
            {/* 14 degree left dropped shoulder */}
            <path d="M 70 85 L 100 60 L 130 65 L 140 180 L 60 180 Z" />
            <ellipse cx="100" cy="40" rx="14" ry="18" strokeDasharray="3 3" />
          </svg>
          <div className="absolute top-3 left-4 text-[10px] font-mono text-amber-500/80">
            BASE: 1938 ASH RIVER (MILE 12)
          </div>
        </div>

        {/* Photo 2: 1982 Black Hollow (Overlay) */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity"
          style={{ opacity: overlayOpacity }}
        >
          <svg width="220" height="220" viewBox="0 0 200 200" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4 2">
            {/* Matching identical 14 degree shoulder */}
            <path d="M 70 85 L 100 60 L 130 65 L 140 180 L 60 180 Z" />
            <ellipse cx="100" cy="40" rx="14" ry="18" strokeDasharray="3 3" />
          </svg>
          <div className="absolute top-3 right-4 text-[10px] font-mono text-sky-400/80">
            OVERLAY: 1982 BLACK HOLLOW (SHAFT 4)
          </div>
        </div>

        {/* Alignment Center Indicator */}
        <div className="relative z-10 text-center space-y-1 font-mono text-xs text-stone-400 mt-36">
          <div className="text-amber-400 font-bold">14.2° LEFT SHOULDER DROP MATCH: {isAligned ? '100% ALIGNED' : 'ADJUSTING'}</div>
          <div className="text-[10px] text-stone-500">Overlay Opacity: {Math.round(overlayOpacity * 100)}%</div>
        </div>
      </div>

      {/* Slider Control */}
      <div className="space-y-3">
        <div className="flex justify-between text-xs font-mono text-stone-500">
          <span>1938 Ash River Alone (0%)</span>
          <span>50% Superimposition</span>
          <span>1982 Black Hollow Alone (100%)</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={overlayOpacity}
          onChange={e => setOverlayOpacity(parseFloat(e.target.value))}
          className="w-full accent-amber-600 cursor-pointer"
        />

        {!isSolved && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleConfirmAlignment}
              className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              Confirm Anatomical Alignment
            </button>
          </div>
        )}
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={() => {
            setOverlayOpacity(0.5);
            playUiSound('success');
            addStoryFlag('FLAG_SHOULDER_EVIDENCE_UNLOCKED');
            if (onSuccess) onSuccess();
          }}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Align Silhouettes
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_SHOULDER_EVIDENCE_UNLOCKED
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
