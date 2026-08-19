import React from 'react';
import { Link } from 'react-router-dom';
import { mockArchiveItems } from '../../mockData/legacyArchives';
import { mockPuzzles } from '../../mockData/puzzleData';
import { PuzzleContainer } from '../../components/puzzles/PuzzleContainer';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

export const ModerationPage: React.FC = () => {
  const item = mockArchiveItems.find(a => a.era === 'moderation') || mockArchiveItems[5];
  const reconPuzzle = mockPuzzles[2];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <Link
        to="/archive"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Archive Vault
      </Link>

      <div className="bg-stone-950 text-stone-100 p-6 sm:p-8 rounded-2xl border border-rose-900/50 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold">
            <ShieldAlert size={16} />
            <span>INCIDENT LOG #2026-01-B [QUARANTINE ACTIVE]</span>
          </div>
          <span className="text-[10px] font-mono text-stone-500">SYSTEM LEVEL 4</span>
        </div>

        <div className="font-mono text-xs text-stone-300 leading-relaxed whitespace-pre-line bg-stone-900/80 p-5 rounded-xl border border-stone-800">
          {item.textContent}
        </div>
      </div>

      <div className="pt-4">
        <PuzzleContainer puzzle={reconPuzzle} />
      </div>
    </div>
  );
};
