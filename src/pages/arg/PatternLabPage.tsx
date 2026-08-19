import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockLegends } from '../../mockData/legends';
import { mockTowns } from '../../mockData/towns';
import { mockPuzzles } from '../../mockData/puzzleData';
import { LegendComparator } from '../../components/patternLab/LegendComparator';
import { TagMatrix } from '../../components/patternLab/TagMatrix';
import { BodyCorrespondence } from '../../components/patternLab/BodyCorrespondence';
import { FaceSynthesisModal } from '../../components/patternLab/FaceSynthesisModal';
import { PuzzleContainer } from '../../components/puzzles/PuzzleContainer';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import {
  Cpu,
  Layers,
  Activity,
  Sparkles,
  Lock,
  ShieldCheck,
  ArrowRight,
  Key
} from 'lucide-react';

export const PatternLabPage: React.FC = () => {
  const { storyTier, isUnlocked } = useStoryArg();
  const { playUiSound, setAmbientTone } = useSound();
  const [activeTab, setActiveTab] = useState<'comparator' | 'matrix' | 'body' | 'face' | 'puzzle'>('comparator');

  React.useEffect(() => {
    setAmbientTone('patternLab');
    return () => setAmbientTone('none');
  }, []);

  const cipherPuzzle = mockPuzzles[0];

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold">
              PATTERN LAB BETA v2.4
            </span>
            <span className="text-xs font-mono text-stone-500">
              SYNTHESIS ENGINE ONLINE
            </span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Algorithmic Folklore Concordance Lab
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Compare 2–6 regional corpora, analyze tag distribution matrices, and evaluate anatomical convergence parameters.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/internal/synthesis"
            className="px-3.5 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-xs font-mono font-semibold"
          >
            Internal Synthesis Log
          </Link>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-stone-200 dark:border-stone-800">
        {[
          { id: 'comparator', label: 'Compare Legends', icon: Layers },
          { id: 'matrix', label: 'Tag Concordance Matrix', icon: Cpu },
          { id: 'body', label: 'Body Correspondence', icon: Activity },
          { id: 'face', label: 'Face Synthesis Vector', icon: Sparkles, locked: storyTier < 3 },
          { id: 'puzzle', label: '1899 Cipher Decoding', icon: Key }
        ].map(tab => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playUiSound('open');
                setActiveTab(tab.id as any);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap ${
                isSelected
                  ? 'bg-amber-700 text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
              {tab.locked && <Lock size={12} className="text-stone-400" />}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === 'comparator' && (
        <LegendComparator legends={mockLegends} />
      )}

      {activeTab === 'matrix' && (
        <TagMatrix legends={mockLegends} towns={mockTowns} />
      )}

      {activeTab === 'body' && (
        <BodyCorrespondence />
      )}

      {activeTab === 'face' && (
        <FaceSynthesisModal />
      )}

      {activeTab === 'puzzle' && (
        <PuzzleContainer puzzle={cipherPuzzle} />
      )}
    </div>
  );
};
