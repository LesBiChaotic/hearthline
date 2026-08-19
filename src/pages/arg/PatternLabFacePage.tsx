import React from 'react';
import { Link } from 'react-router-dom';
import { FaceSynthesisModal } from '../../components/patternLab/FaceSynthesisModal';
import { mockPuzzles } from '../../mockData/puzzleData';
import { PuzzleContainer } from '../../components/puzzles/PuzzleContainer';
import { Sparkles, ArrowLeft } from 'lucide-react';

export const PatternLabFacePage: React.FC = () => {
  const tagMatrixPuzzle = mockPuzzles[3];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <Link
        to="/pattern-lab"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Pattern Lab
      </Link>

      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold">
          CONVERGENCE VECTOR
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Facial Surface Synthesis & Contradiction Control
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Monitor the progressive coherence of the facial plane and execute contradiction overrides if consensus thresholds are exceeded.
        </p>
      </div>

      <FaceSynthesisModal />

      <div className="pt-8 border-t border-stone-200 dark:border-stone-800">
        <PuzzleContainer puzzle={tagMatrixPuzzle} />
      </div>
    </div>
  );
};
