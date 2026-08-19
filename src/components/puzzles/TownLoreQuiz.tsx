import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { CheckCircle2, HelpCircle, Compass } from 'lucide-react';

export const TownLoreQuiz: React.FC = () => {
  const { playUiSound } = useSound();
  const [selectedTown, setSelectedTown] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSelect = (town: string) => {
    setSelectedTown(town);
    if (town === 'Black Hollow') {
      playUiSound('success');
      setFeedback('CORRECT! Black Hollow is renowned for the Shaft 4 ventilation breathing reports and mineral ash folklore.');
    } else {
      playUiSound('fail');
      setFeedback('Incorrect town. Note the references to anthracite mine shafts and subterranean respiration.');
    }
  };

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          FIELD MINI-GAME • STAGE 0
        </span>
        <span className="text-xs font-mono text-stone-500">
          FOLKLORE GEOGRAPHY DETECTIVE
        </span>
      </div>
      <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
        Identify the Town from Archival Clues
      </h3>
      <p className="text-xs text-stone-500">
        "A former anthracite coal town nestled in an Appalachian fault line. Oral tradition records deep rhythmic breathing from abandoned mine shafts during winter frosts."
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {['Greywake', 'Black Hollow', 'Ash River', 'Oakhaven'].map(t => (
          <button
            key={t}
            type="button"
            onClick={() => handleSelect(t)}
            className={`p-3.5 rounded-xl border text-center transition-all ${
              selectedTown === t
                ? t === 'Black Hollow'
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-bold'
                  : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200'
                : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`p-3 rounded-xl text-xs font-mono ${
          selectedTown === 'Black Hollow' ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40' : 'text-rose-700 bg-rose-50 dark:bg-rose-950/40'
        }`}>
          {feedback}
        </div>
      )}
    </div>
  );
};
