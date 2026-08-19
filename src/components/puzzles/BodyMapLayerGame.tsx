import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Layers, Eye } from 'lucide-react';

export const BodyMapLayerGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [activeLayers, setActiveLayers] = useState<string[]>(['water', 'road']);
  const [revealedHints, setRevealedHints] = useState(0);

  const layers = [
    { id: 'water', label: '1. Tidal Sluice & Reservoir Network', organ: 'Left Hand & Circulatory' },
    { id: 'mines', label: '2. Anthracite Coal Fault Lines', organ: 'Ribs & Thorax' },
    { id: 'railways', label: '3. Freight Rail Corridor', organ: 'Throat & Vocal Tract' },
    { id: 'orchards', label: '4. Walnut & Apple Groves', organ: 'Teeth & Feeding' },
    { id: 'road', label: '5. Route 9 Pilgrimage Bypass', organ: 'Spinal Column' },
    { id: 'caves', label: '6. Coastal Granite Blowholes', organ: 'Auditory Structures' }
  ];

  const isSolved = activeLayers.length === 6 || storyFlags.includes('FLAG_BODY_MAP_UNLOCKED');

  const toggleLayer = (id: string) => {
    playUiSound('pin');
    let next: string[];
    if (activeLayers.includes(id)) {
      next = activeLayers.filter(l => l !== id);
    } else {
      next = [...activeLayers, id];
    }
    setActiveLayers(next);

    if (next.length === 6) {
      playUiSound('success');
      addStoryFlag('FLAG_BODY_MAP_UNLOCKED');
      if (onSuccess) onSuccess();
    }
  };

  const handleAutoSolve = () => {
    setActiveLayers(layers.map(l => l.id));
    playUiSound('success');
    addStoryFlag('FLAG_BODY_MAP_UNLOCKED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Cartographic Anatomical Superimposition.',
    'Page Location: Folklore Atlas > Multi-Layer Overlay Engine.',
    'Method: Enable all 6 geographic layers simultaneously to reveal the aggregate anatomical alignment.',
    'Near-Answer: Toggle on all 6 layer checkboxes.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 15 • STAGE 5
            </span>
            <span className="text-xs font-mono text-stone-500">
              NON-EUCLIDEAN BODY MAP OVERLAY
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Superimpose the 6 Regional Geography Layers
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Activate all 6 cartographic layers to observe how county infrastructure matches the non-Euclidean distributed body.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            BODY MAP ASSEMBLED
          </div>
        )}
      </div>

      {/* Interactive Map Visual Schema */}
      <div className="relative rounded-2xl bg-stone-950 p-6 flex flex-col items-center justify-center min-h-[260px] border border-stone-800 text-stone-100 overflow-hidden select-none">
        <svg width="240" height="220" viewBox="0 0 240 220" fill="none" className="transition-all">
          {/* Layer 5: Spine */}
          {activeLayers.includes('road') && (
            <path d="M 120 40 L 120 180" stroke="#f59e0b" strokeWidth="3" strokeDasharray="3 3" />
          )}
          {/* Layer 3: Throat */}
          {activeLayers.includes('railways') && (
            <ellipse cx="120" cy="70" rx="18" ry="8" stroke="#38bdf8" strokeWidth="2.5" />
          )}
          {/* Layer 2: Ribs */}
          {activeLayers.includes('mines') && (
            <g stroke="#e2e8f0" strokeWidth="2">
              <line x1="85" y1="100" x2="155" y2="100" />
              <line x1="80" y1="120" x2="160" y2="120" />
              <line x1="85" y1="140" x2="155" y2="140" />
            </g>
          )}
          {/* Layer 1: Left Hand & Circulatory */}
          {activeLayers.includes('water') && (
            <g stroke="#3b82f6" strokeWidth="2.5">
              <path d="M 120 110 Q 70 80 50 60" />
              <circle cx="50" cy="60" r="8" fill="#3b82f6" fillOpacity="0.2" />
            </g>
          )}
          {/* Layer 4: Teeth */}
          {activeLayers.includes('orchards') && (
            <path d="M 108 55 Q 120 62 132 55" stroke="#10b981" strokeWidth="2" />
          )}
          {/* Layer 6: Auditory */}
          {activeLayers.includes('caves') && (
            <g stroke="#a855f7" strokeWidth="2">
              <circle cx="95" cy="40" r="4" />
              <circle cx="145" cy="40" r="4" />
            </g>
          )}
        </svg>

        <div className="relative z-10 font-mono text-xs text-stone-400 mt-2">
          LAYERS ACTIVE: {activeLayers.length} / 6 {isSolved && '• COMPLETE COUNTRY BODY SCHEMATIC'}
        </div>
      </div>

      {/* Layer Toggle Checkboxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        {layers.map(l => {
          const isActive = activeLayers.includes(l.id);
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => toggleLayer(l.id)}
              className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                isActive
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-semibold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
              }`}
            >
              <div>
                <div>{l.label}</div>
                <div className="text-[10px] font-mono text-stone-500 mt-0.5">Anatomy: {l.organ}</div>
              </div>
              <div className={`w-4 h-4 rounded flex items-center justify-center ${
                isActive ? 'bg-amber-600 text-white' : 'border border-stone-400'
              }`}>
                {isActive && <CheckCircle2 size={12} />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Enable All 6 Cartographic Layers
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_BODY_MAP_UNLOCKED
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
