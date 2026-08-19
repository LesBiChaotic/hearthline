import React, { useState } from 'react';
import { mockNotebookEntries, mockContactFrames } from '../../mockData/greywakeData';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { BookOpen, Camera, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';

export const GreywakeViewer: React.FC = () => {
  const { playUiSound } = useSound();
  const { addStoryFlag } = useStoryArg();

  const [activeTab, setActiveTab] = useState<'notebook' | 'contact-sheet'>('notebook');
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedFrame, setSelectedFrame] = useState(mockContactFrames[2]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const currentEntry = mockNotebookEntries[currentPageIndex];

  const handlePrevPage = () => {
    if (currentPageIndex > 0) {
      playUiSound('drawer');
      setCurrentPageIndex(prev => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPageIndex < mockNotebookEntries.length - 1) {
      playUiSound('drawer');
      setCurrentPageIndex(prev => prev + 1);
    }
  };

  const handleSaveNotebookClue = () => {
    playUiSound('save');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
    addStoryFlag('FLAG_GREYWAKE_NOTEBOOK_READ');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Tab Switcher */}
      <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              setActiveTab('notebook');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'notebook'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <BookOpen size={16} />
            Blythe's Field Notebook VII
          </button>
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              setActiveTab('contact-sheet');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'contact-sheet'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <Camera size={16} />
            35mm Tri-X Contact Sheet (Sluice Catwalk)
          </button>
        </div>

        <div className="text-xs font-mono text-stone-400">
          RECOVERED ARCHIVE: GREYWAKE 2004
        </div>
      </div>

      {activeTab === 'notebook' ? (
        /* Field Notebook View */
        <div className="p-6 sm:p-8 rounded-2xl bg-[#f7f5ee] dark:bg-[#16181b] border-2 border-[#ded8c4] dark:border-stone-800 shadow-xl text-stone-900 dark:text-stone-100 space-y-6">
          <div className="flex items-center justify-between border-b border-stone-300 dark:border-stone-800 pb-3">
            <div>
              <span className="text-xs font-mono text-amber-800 dark:text-amber-400 font-bold uppercase">
                Notebook VII • Page {currentEntry.pageNumber}
              </span>
              <h3 className="text-xl font-serif font-bold mt-0.5">
                {currentEntry.location}
              </h3>
              <div className="text-xs text-stone-500 font-mono">
                Field Log Date: {currentEntry.date}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={currentPageIndex === 0}
                className="p-1.5 rounded-lg border border-stone-300 dark:border-stone-700 disabled:opacity-30 hover:bg-stone-200 dark:hover:bg-stone-800"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNextPage}
                disabled={currentPageIndex === mockNotebookEntries.length - 1}
                className="p-1.5 rounded-lg border border-stone-300 dark:border-stone-700 disabled:opacity-30 hover:bg-stone-200 dark:hover:bg-stone-800"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Notebook handwritten body */}
          <div className="text-sm font-serif leading-relaxed text-stone-800 dark:text-stone-200 bg-white/70 dark:bg-stone-900/70 p-5 rounded-xl border border-stone-200 dark:border-stone-800/80 shadow-inner space-y-3">
            <p>{currentEntry.notes}</p>
          </div>

          {/* Marginalia in Red Ink Style */}
          {currentEntry.marginalia && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 text-red-900 dark:text-red-300 text-xs font-mono">
              <strong>Blythe's Red Margin Note:</strong> {currentEntry.marginalia}
            </div>
          )}

          {/* Save to Case Notes */}
          <div className="flex items-center justify-end pt-4 border-t border-stone-300 dark:border-stone-800">
            <button
              type="button"
              onClick={handleSaveNotebookClue}
              className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-600 text-white flex items-center gap-1.5 shadow-sm"
            >
              <Bookmark size={14} />
              {savedSuccess ? 'Saved to Case Notes!' : 'Pin to Case Notes'}
            </button>
          </div>
        </div>
      ) : (
        /* 35mm Contact Sheet Light Table View */
        <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 shadow-2xl text-stone-100 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-800">
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                35mm Kodak Tri-X Contact Sheet #04
              </h3>
              <div className="text-xs font-mono text-stone-400">
                Greywake Watergate Spillway 3 • Ansel Blythe Final Exposures
              </div>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-stone-800 text-amber-400">
              LIGHT TABLE EMULATION
            </span>
          </div>

          {/* Frames Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {mockContactFrames.map(f => (
              <button
                key={f.frameNumber}
                type="button"
                onClick={() => {
                  playUiSound('open');
                  setSelectedFrame(f);
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedFrame.frameNumber === f.frameNumber
                    ? 'border-amber-500 bg-stone-900 shadow-lg'
                    : 'border-stone-800 bg-stone-950 hover:border-stone-700'
                }`}
              >
                <div className="h-24 bg-stone-900 rounded-lg flex items-center justify-center border border-stone-800 mb-2 relative overflow-hidden">
                  <div className="text-[10px] font-mono text-stone-500">FRAME #{f.frameNumber}</div>
                  <div className="absolute bottom-1 right-1 text-[9px] font-mono text-amber-400">
                    {f.coherenceScore}% COH
                  </div>
                </div>
                <div className="text-xs font-semibold truncate">{f.subject}</div>
                <div className="text-[10px] font-mono text-stone-400 mt-0.5">{f.timestamp}</div>
              </button>
            ))}
          </div>

          {/* Selected Frame Zoom Box */}
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-amber-400">
              <span>INSPECTION LOUPE: FRAME #{selectedFrame.frameNumber} ({selectedFrame.lens})</span>
              <span>COHERENCE: {selectedFrame.coherenceScore}%</span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed font-mono">
              {selectedFrame.anomalyDescription}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
