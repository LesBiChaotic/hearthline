import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { CheckCircle2, ArrowUp, ArrowDown, Sparkles } from 'lucide-react';

interface Step {
  id: string;
  text: string;
  order: number;
}

export const RitualOrderGame: React.FC = () => {
  const { playUiSound } = useSound();
  const [steps, setSteps] = useState<Step[]>([
    { id: 'st-2', text: 'Scatter crushed slate along the parish boundary line before nightfall.', order: 2 },
    { id: 'st-1', text: 'Cut three notches into the eastern willow post at sunset.', order: 1 },
    { id: 'st-3', text: 'Return by the ditch path without speaking or looking over left shoulder.', order: 3 }
  ]);

  const isSolved = steps[0].order === 1 && steps[1].order === 2 && steps[2].order === 3;

  const moveStep = (idx: number, dir: 'up' | 'down') => {
    playUiSound('pin');
    const target = dir === 'up' ? idx - 1 : idx + 1;
    if (target < 0 || target >= steps.length) return;
    const updated = [...steps];
    const temp = updated[idx];
    updated[idx] = updated[target];
    updated[target] = temp;
    setSteps(updated);

    if (updated[0].order === 1 && updated[1].order === 2 && updated[2].order === 3) {
      playUiSound('success');
    }
  };

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          FIELD MINI-GAME • STAGE 0
        </span>
        <span className="text-xs font-mono text-stone-500">
          RITUAL CUSTOM RECONSTRUCTOR
        </span>
      </div>
      <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
        Reconstruct the Three Steps of the Parish Ward
      </h3>

      <div className="space-y-2 text-xs">
        {steps.map((st, idx) => (
          <div
            key={st.id}
            className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-stone-400 font-bold">STEP #{idx + 1}</span>
              <span className="text-stone-800 dark:text-stone-200">{st.text}</span>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => moveStep(idx, 'up')}
                disabled={idx === 0}
                className="p-1 rounded bg-stone-200 dark:bg-stone-800 disabled:opacity-30"
              >
                <ArrowUp size={14} />
              </button>
              <button
                type="button"
                onClick={() => moveStep(idx, 'down')}
                disabled={idx === steps.length - 1}
                className="p-1 rounded bg-stone-200 dark:bg-stone-800 disabled:opacity-30"
              >
                <ArrowDown size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isSolved && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono text-xs flex items-center gap-2">
          <CheckCircle2 size={16} /> Ritual sequence successfully reconstructed.
        </div>
      )}
    </div>
  );
};
