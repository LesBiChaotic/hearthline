import React, { useState } from 'react';
import { InteractivePuzzleHub } from '../../components/puzzles/InteractivePuzzleHub';
import { InteractiveEvidenceBoard } from '../../components/puzzles/InteractiveEvidenceBoard';
import { CaseNotesTheoriesPage } from './CaseNotesTheoriesPage';
import { useSound } from '../../context/SoundContext';
import { FolderKanban, Bookmark, Lightbulb, Puzzle } from 'lucide-react';

export const CaseNotesPage: React.FC = () => {
  const { playUiSound } = useSound();
  const [activeTab, setActiveTab] = useState<'puzzles' | 'evidence' | 'theories'>('puzzles');

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
            RESEARCH WORKBENCH
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Case Notes & Pattern Lab
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Synthesize recovered citations, solve progression puzzles, pin contradictory evidence, and formulate hypotheses.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              setActiveTab('puzzles');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'puzzles'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <Puzzle size={15} />
            Field Puzzles (21)
          </button>
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              setActiveTab('evidence');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'evidence'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <Bookmark size={15} />
            Evidence Board
          </button>
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              setActiveTab('theories');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'theories'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <Lightbulb size={15} />
            7 Theories
          </button>
        </div>
      </div>

      {activeTab === 'puzzles' && <InteractivePuzzleHub />}
      {activeTab === 'evidence' && <InteractiveEvidenceBoard />}
      {activeTab === 'theories' && <CaseNotesTheoriesPage />}
    </div>
  );
};
