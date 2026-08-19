import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { CheckCircle2, Shuffle } from 'lucide-react';

export const RegionalNameMatchGame: React.FC = () => {
  const { playUiSound } = useSound();
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedCreature, setSelectedCreature] = useState<string>('c1');

  const creatures = [
    { id: 'c1', name: 'The Man Under the Floodwall', correctTown: 'greywake' },
    { id: 'c2', name: 'The Long Miller', correctTown: 'millers_creek' },
    { id: 'c3', name: 'The Old Face at Mile Nine', correctTown: 'route_9' }
  ];

  const towns = [
    { id: 'greywake', name: 'Greywake Sluice' },
    { id: 'millers_creek', name: 'Miller\'s Creek' },
    { id: 'route_9', name: 'Old Route 9 Turnpike' }
  ];

  const isSolved = matches['c1'] === 'greywake' && matches['c2'] === 'millers_creek' && matches['c3'] === 'route_9';

  const handlePair = (townId: string) => {
    playUiSound('pin');
    const next = { ...matches, [selectedCreature]: townId };
    setMatches(next);

    if (next['c1'] === 'greywake' && next['c2'] === 'millers_creek' && next['c3'] === 'route_9') {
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
          REGIONAL ALIAS MATCH
        </span>
      </div>
      <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
        Match Local Folklore Aliases to Their Origin Towns
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Creatures */}
        <div className="space-y-2">
          {creatures.map(c => {
            const isSelected = selectedCreature === c.id;
            const paired = matches[c.id];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCreature(c.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  isSelected
                    ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold'
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300'
                }`}
              >
                <div>{c.name}</div>
                <div className="text-[10px] font-mono text-stone-400 mt-0.5">
                  {paired ? `Paired to: ${towns.find(t => t.id === paired)?.name}` : 'Select to pair'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Towns */}
        <div className="space-y-2">
          {towns.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => handlePair(t.id)}
              className="w-full text-left p-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-amber-500 text-stone-800 dark:text-stone-200"
            >
              <div>{t.name}</div>
            </button>
          ))}
        </div>
      </div>

      {isSolved && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono text-xs flex items-center gap-2">
          <CheckCircle2 size={16} /> All 3 regional aliases correctly paired.
        </div>
      )}
    </div>
  );
};
