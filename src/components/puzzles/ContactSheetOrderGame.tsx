import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, ArrowUp, ArrowDown, Camera } from 'lucide-react';

interface FrameItem {
  id: string;
  frameNumber: number;
  time: string;
  desc: string;
  coherence: number;
  correctOrder: number;
}

const initialFrames: FrameItem[] = [
  { id: 'f-24', frameNumber: 24, time: '11/08 14:20', desc: 'Mile 14 Benchmark: Four brass drafting pins on collar clearly reflecting light.', coherence: 68, correctOrder: 3 },
  { id: 'f-01', frameNumber: 1, time: '11/07 07:15', desc: 'Greywake Sluice 1: Diffuse dark shadow on wet limestone floodwall.', coherence: 12, correctOrder: 1 },
  { id: 'f-36', frameNumber: 36, time: '11/08 17:45', desc: 'Lower Catwalk: Full silhouette with elongated arm. Facial plane is a superposed vortex.', coherence: 94, correctOrder: 4 },
  { id: 'f-12', frameNumber: 12, time: '11/07 11:30', desc: 'Canal Towpath: Figure standing in empty timber doorway with visible high collar.', coherence: 38, correctOrder: 2 }
];

export const ContactSheetOrderGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [frames, setFrames] = useState<FrameItem[]>(initialFrames);
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const isSolved =
    frames.every((f, idx) => f.correctOrder === idx + 1) || storyFlags.includes('FLAG_BLYTHE_CONTACT_ORDERED');

  const moveItem = (index: number, direction: 'up' | 'down') => {
    playUiSound('pin');
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= frames.length) return;

    const updated = [...frames];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setFrames(updated);
  };

  const handleVerify = () => {
    const correct = frames.every((f, idx) => f.correctOrder === idx + 1);
    if (correct) {
      playUiSound('success');
      addStoryFlag('FLAG_BLYTHE_CONTACT_ORDERED');
      setErrorFeedback(false);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 2500);
    }
  };

  const handleAutoSolve = () => {
    const sorted = [...frames].sort((a, b) => a.correctOrder - b.correctOrder);
    setFrames(sorted);
    playUiSound('success');
    addStoryFlag('FLAG_BLYTHE_CONTACT_ORDERED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Photographic Film Exposure Sequence Analysis.',
    'Page Location: Greywake Archive > 35mm Tri-X Contact Sheet.',
    'Method: Order the exposures chronologically by timestamp (Nov 7 morning -> Nov 7 noon -> Nov 8 afternoon -> Nov 8 twilight).',
    'Near-Answer: Sequence: Frame #1 (12%) -> Frame #12 (38%) -> Frame #24 (68%) -> Frame #36 (94%).'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 09 • STAGE 4
            </span>
            <span className="text-xs font-mono text-stone-500">
              BLYTHE CONTACT SHEET SEQUENCE
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Order Ansel Blythe's 2004 Film Sequence
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Use Move Up / Down to order the 4 recovered exposures. Notice how the entity gains physical definition frame by frame.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            EXPOSURE SEQUENCE VERIFIED
          </div>
        )}
      </div>

      {/* Film frames list */}
      <div className="space-y-3">
        {frames.map((frame, idx) => (
          <div
            key={frame.id}
            className="p-4 rounded-xl bg-stone-950 text-stone-100 border border-stone-800 flex items-start justify-between gap-3 text-xs"
          >
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2 font-mono text-[10px] text-amber-400">
                <span className="font-bold">SLOT #{idx + 1}</span>
                <span>[FRAME #{frame.frameNumber}]</span>
                <span className="text-stone-400">[{frame.time}]</span>
                <span className="px-1.5 py-0.2 rounded bg-stone-800 text-stone-300">Coherence: {frame.coherence}%</span>
              </div>
              <p className="text-stone-300 font-mono leading-relaxed text-[11px]">
                {frame.desc}
              </p>
            </div>

            {!isSolved && (
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1 rounded bg-stone-800 disabled:opacity-30 hover:bg-amber-600 text-white"
                  title="Move Up"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 'down')}
                  disabled={idx === frames.length - 1}
                  className="p-1 rounded bg-stone-800 disabled:opacity-30 hover:bg-amber-600 text-white"
                  title="Move Down"
                >
                  <ArrowDown size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {!isSolved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm transition-colors"
          >
            Verify Chronological Exposures
          </button>
        </div>
      )}

      {errorFeedback && (
        <div className="text-xs font-mono text-rose-600 text-center">
          Incorrect exposure order. Follow the increasing coherence and timestamps.
        </div>
      )}

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Sort Film Exposures
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_BLYTHE_CONTACT_ORDERED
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
