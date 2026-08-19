import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, MapPin, Compass } from 'lucide-react';

export const TownTriangulationGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedTowns, setSelectedTowns] = useState<string[]>([]);
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const towns = [
    { id: 'greywake', name: 'Greywake (North Port)', role: 'Northern Anchor' },
    { id: 'ash-river', name: 'Ash River (Railway Crossing)', role: 'Central Intersection' },
    { id: 'black-hollow', name: 'Black Hollow (Shaft 4)', role: 'Southern Anchor' },
    { id: 'oakhaven', name: 'Oakhaven (Orchard Belt)', role: 'Eastern Uplands' },
    { id: 'kettle-lake', name: 'Kettle Lake (Glacial Basin)', role: 'Southeastern Lake' }
  ];

  const isSolved =
    (selectedTowns.length === 3 &&
      selectedTowns.includes('greywake') &&
      selectedTowns.includes('ash-river') &&
      selectedTowns.includes('black-hollow')) ||
    storyFlags.includes('FLAG_CORRIDOR_ALIGNED');

  const toggleTown = (id: string) => {
    playUiSound('pin');
    if (selectedTowns.includes(id)) {
      setSelectedTowns(selectedTowns.filter(t => t !== id));
    } else {
      if (selectedTowns.length >= 3) return;
      setSelectedTowns([...selectedTowns, id]);
    }
  };

  const handleVerify = () => {
    const correct =
      selectedTowns.length === 3 &&
      selectedTowns.includes('greywake') &&
      selectedTowns.includes('ash-river') &&
      selectedTowns.includes('black-hollow');

    if (correct) {
      playUiSound('success');
      addStoryFlag('FLAG_CORRIDOR_ALIGNED');
      setErrorFeedback(false);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 2500);
    }
  };

  const handleAutoSolve = () => {
    setSelectedTowns(['greywake', 'ash-river', 'black-hollow']);
    playUiSound('success');
    addStoryFlag('FLAG_CORRIDOR_ALIGNED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Cartographic Cadastre Baseline Triangulation.',
    'Page Location: Folklore Atlas Map > 44.2 km Corridor Axis Layer.',
    'Method: Select the 3 towns directly intersected by the red survey baseline in north-to-south order.',
    'Near-Answer: Select Greywake, Ash River, and Black Hollow.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 10 • STAGE 4
            </span>
            <span className="text-xs font-mono text-stone-500">
              THE 44.2 KM TRIANGULATION AXIS
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Locate the Missing Town Corridor
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Select the 3 townships that define the 1888 Thaddeus Moore triangulation corridor connecting the unmapped Greywake basin.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            CORRIDOR TRIANGULATED
          </div>
        )}
      </div>

      {/* Town options */}
      <div className="space-y-2">
        <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
          Select the 3 Baseline Townships ({selectedTowns.length}/3 selected):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {towns.map(t => {
            const isSelected = selectedTowns.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggleTown(t.id)}
                disabled={isSolved}
                className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold shadow-sm'
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
                }`}
              >
                <div>
                  <div>{t.name}</div>
                  <div className="text-[10px] font-mono text-stone-400 mt-0.5">{t.role}</div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  isSelected ? 'border-amber-600 bg-amber-600 text-white' : 'border-stone-400'
                }`}>
                  {isSelected && <MapPin size={10} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {!isSolved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm transition-colors"
          >
            Verify Triangulation Axis
          </button>
        </div>
      )}

      {errorFeedback && (
        <div className="text-xs font-mono text-rose-600 text-center">
          Incorrect three-town axis. Consult the 1888 survey baseline on the Atlas map.
        </div>
      )}

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Select Corridor Towns
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_CORRIDOR_ALIGNED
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
