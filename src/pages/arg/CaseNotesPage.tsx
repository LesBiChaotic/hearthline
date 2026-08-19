import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CaseNotesEvidencePage } from './CaseNotesEvidencePage';
import { CaseNotesTheoriesPage } from './CaseNotesTheoriesPage';
import { useSound } from '../../context/SoundContext';
import { FolderKanban, Bookmark, Lightbulb } from 'lucide-react';

export const CaseNotesPage: React.FC = () => {
  const { playUiSound } = useSound();
  const [activeTab, setActiveTab] = useState<'evidence' | 'theories'>('evidence');

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
            RESEARCH WORKBENCH
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Case Notes & Theory Board
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Synthesize recovered citations, pin contradictory evidence, and formulate overarching hypotheses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              setActiveTab('evidence');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeTab === 'evidence'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <Bookmark size={15} />
            Pinned Evidence Board
          </button>
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              setActiveTab('theories');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeTab === 'theories'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <Lightbulb size={15} />
            7 Canonical Theories
          </button>
        </div>
      </div>

      {activeTab === 'evidence' ? <CaseNotesEvidencePage /> : <CaseNotesTheoriesPage />}
    </div>
  );
};
