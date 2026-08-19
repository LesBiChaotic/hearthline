import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { CheckCircle2, FileText } from 'lucide-react';

export const SourceClassifierGame: React.FC = () => {
  const { playUiSound } = useSound();
  const [classifications, setClassifications] = useState<Record<string, string>>({});

  const sources = [
    { id: 's1', quote: '1899 Thaddeus Moore hand-penned surveyor journal entry.', correct: 'oral' },
    { id: 's2', quote: '1938 Gazette regional weekly notice on bridge closure.', correct: 'newspaper' },
    { id: 's3', quote: '2001 Townmouth web board post quoting deleted BBS logs.', correct: 'forum' }
  ];

  const categories = [
    { id: 'oral', label: 'Oral / Primary Journal' },
    { id: 'newspaper', label: 'Periodical / Newspaper' },
    { id: 'forum', label: 'Digital Forum / BBS Archive' }
  ];

  const isSolved = classifications['s1'] === 'oral' && classifications['s2'] === 'newspaper' && classifications['s3'] === 'forum';

  const handleClassify = (sourceId: string, catId: string) => {
    playUiSound('pin');
    const next = { ...classifications, [sourceId]: catId };
    setClassifications(next);

    if (next['s1'] === 'oral' && next['s2'] === 'newspaper' && next['s3'] === 'forum') {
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
          SOURCE RELIABILITY CLASSIFIER
        </span>
      </div>
      <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
        Classify Folklore Material by Source Medium
      </h3>

      <div className="space-y-3 text-xs">
        {sources.map(s => (
          <div key={s.id} className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-2">
            <p className="text-stone-800 dark:text-stone-200 font-serif italic">{s.quote}</p>
            <div className="flex flex-wrap gap-2">
              {categories.map(c => {
                const isSelected = classifications[s.id] === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleClassify(s.id, c.id)}
                    className={`px-3 py-1 rounded-lg border text-[11px] transition-all ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold'
                        : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {isSolved && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono text-xs flex items-center gap-2">
          <CheckCircle2 size={16} /> All 3 historical sources classified.
        </div>
      )}
    </div>
  );
};
