import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Activity, ArrowRight, RotateCcw } from 'lucide-react';

interface PartItem {
  id: string;
  loreText: string;
  sourceTown: string;
  correctZone: string;
}

const partItems: PartItem[] = [
  { id: 'part-1', loreText: 'Tactile gripping under cold floodwall water', sourceTown: 'Greywake', correctZone: 'left_hand' },
  { id: 'part-2', loreText: 'Breathing rhythm beneath coal mine Shaft 4', sourceTown: 'Black Hollow', correctZone: 'ribs' },
  { id: 'part-3', loreText: 'Vocal resonance in railway culvert', sourceTown: 'Ash River', correctZone: 'throat' },
  { id: 'part-4', loreText: 'Teeth & shell sorting in walnut grove', sourceTown: 'Oakhaven', correctZone: 'teeth' },
  { id: 'part-5', loreText: 'Acoustic listening through sea cave blowhole', sourceTown: 'Needle Point', correctZone: 'auditory' }
];

export const BodyPlacementGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedPart, setSelectedPart] = useState<PartItem | null>(partItems[0]);
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorMsg, setErrorMsg] = useState(false);

  const zones = [
    { id: 'throat', label: 'Throat / Vocal Tract', icon: '🗣️' },
    { id: 'teeth', label: 'Mouth / Teeth / Feeding', icon: '🦷' },
    { id: 'auditory', label: 'Ears / Auditory Structures', icon: '👂' },
    { id: 'ribs', label: 'Ribs / Thoracic Respiration', icon: '🫁' },
    { id: 'left_hand', label: 'Left Hand / Tactile Receptors', icon: '✋' }
  ];

  const isSolved =
    (placements['part-1'] === 'left_hand' &&
      placements['part-2'] === 'ribs' &&
      placements['part-3'] === 'throat' &&
      placements['part-4'] === 'teeth' &&
      placements['part-5'] === 'auditory') ||
    storyFlags.includes('FLAG_BODY_PROBLEM_SOLVED');

  const handleAssign = (zoneId: string) => {
    if (!selectedPart) return;
    playUiSound('pin');
    const next = { ...placements, [selectedPart.id]: zoneId };
    setPlacements(next);

    // Auto check if all 5 assigned
    if (Object.keys(next).length === 5) {
      if (
        next['part-1'] === 'left_hand' &&
        next['part-2'] === 'ribs' &&
        next['part-3'] === 'throat' &&
        next['part-4'] === 'teeth' &&
        next['part-5'] === 'auditory'
      ) {
        playUiSound('success');
        addStoryFlag('FLAG_BODY_PROBLEM_SOLVED');
        setErrorMsg(false);
        if (onSuccess) onSuccess();
      } else {
        playUiSound('fail');
        setErrorMsg(true);
        setTimeout(() => setErrorMsg(false), 3000);
      }
    }
  };

  const handleAutoSolve = () => {
    const solved = {
      'part-1': 'left_hand',
      'part-2': 'ribs',
      'part-3': 'throat',
      'part-4': 'teeth',
      'part-5': 'auditory'
    };
    setPlacements(solved);
    playUiSound('success');
    addStoryFlag('FLAG_BODY_PROBLEM_SOLVED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Comparative Folklore & Anatomical Mapping.',
    'Page Location: Pattern Lab > Body Correspondence view.',
    'Method: Match each regional creature behavior to its anatomical equivalent.',
    'Near-Answer: Watergate = Left Hand, Coal Mine = Ribs, Rail Culvert = Throat, Orchard = Teeth, Sea Cave = Ears.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 03 • STAGE 2
            </span>
            <span className="text-xs font-mono text-stone-500">
              FIVE TOWNS, FIVE PARTS
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Map Regional Lore onto the Body Template
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Select each regional folklore motif and assign it to its corresponding anatomical structure.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            BODY TOPOLOGY ALIGNED
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Lore Motifs Stepper */}
        <div className="space-y-3">
          <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
            Regional Folklore Motifs (Select one to map):
          </label>
          <div className="space-y-2">
            {partItems.map(p => {
              const isSelected = selectedPart?.id === p.id;
              const assignedZone = placements[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    playUiSound('pin');
                    setSelectedPart(p);
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-bold shadow-sm'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-stone-400 mb-1">
                    <span>{p.sourceTown}</span>
                    {assignedZone && (
                      <span className="text-amber-700 dark:text-amber-400 font-bold">
                        Mapped to: {zones.find(z => z.id === assignedZone)?.label}
                      </span>
                    )}
                  </div>
                  <div>"{p.loreText}"</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Anatomical Target Slots */}
        <div className="space-y-3">
          <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
            Body Anatomy Slots (Click to Assign Selected Motif):
          </label>
          <div className="space-y-2">
            {zones.map(z => {
              const assignedPart = partItems.find(p => placements[p.id] === z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => handleAssign(z.id)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                    assignedPart
                      ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 text-stone-900 dark:text-stone-100 font-semibold'
                      : 'border-dashed border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 hover:border-amber-500'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{z.icon}</span>
                    <span>{z.label}</span>
                  </div>
                  <div className="text-[11px] font-mono text-stone-500">
                    {assignedPart ? `[${assignedPart.sourceTown}]` : 'Empty Slot'}
                  </div>
                </button>
              );
            })}
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 text-xs font-mono">
              Incorrect anatomical placements. Review the 5 regional descriptions.
            </div>
          )}
        </div>
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Assign All 5 Anatomical Slots
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_BODY_PROBLEM_SOLVED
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
