import React, { useState } from 'react';
import { Legend } from '../../types';
import { calculateLegendSynthesis, SynthesisResult } from '../../utils/synthesisEngine';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { Check, AlertTriangle, ShieldAlert, Bookmark, Sparkles, RefreshCw, Layers } from 'lucide-react';

interface LegendComparatorProps {
  legends: Legend[];
  onSaveEvidence?: (title: string, notes: string) => void;
}

export const LegendComparator: React.FC<LegendComparatorProps> = ({
  legends,
  onSaveEvidence
}) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, addNotification } = useStoryArg();

  const [selectedIds, setSelectedIds] = useState<string[]>([
    'legend-man-folded-collar',
    'legend-hollow-man-road'
  ]);

  const [synthesis, setSynthesis] = useState<SynthesisResult>(() =>
    calculateLegendSynthesis(['legend-man-folded-collar', 'legend-hollow-man-road'])
  );

  const [savedSuccess, setSavedSuccess] = useState(false);
  
  // Mobile step navigator: 0 = sources, 1 = compare, 2 = findings
  const [mobileStep, setMobileStep] = useState<0 | 1 | 2>(1);

  const toggleSelection = (id: string) => {
    playUiSound('pin');
    let next: string[];
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) return; // Keep minimum 2
      next = selectedIds.filter(item => item !== id);
    } else {
      if (selectedIds.length >= 6) return; // Max 6
      next = [...selectedIds, id];
    }
    setSelectedIds(next);
    const result = calculateLegendSynthesis(next);
    setSynthesis(result);

    if (result.coherenceScore > 75) {
      addStoryFlag('FLAG_HIGH_COHERENCE_DETECTED');
    }
  };

  const handleSaveSynthesis = () => {
    playUiSound('save');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
    addStoryFlag('FLAG_COMPARATOR_USED');
    addNotification({
      title: 'Synthesis Matrix Saved',
      message: `Cross-analysis of ${selectedIds.length} legends saved to local evidence station. Coherence index: ${synthesis.coherenceScore}%.`,
      link: '/case-notes/evidence',
      category: 'reply'
    });

    if (onSaveEvidence) {
      onSaveEvidence(
        `Comparator Index: ${synthesis.coherenceScore}% Coherence`,
        `Synthesized ${selectedIds.length} sources. Shared morphological markers: ${synthesis.sharedTags.join(', ')}.`
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-stone-100 dark:bg-[#121714] text-stone-900 dark:text-stone-100 font-sans">
      
      {/* Mobile Step Navigator */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white dark:bg-[#1A211D] border-b border-stone-200 dark:border-[#232C27] shrink-0 overflow-x-auto gap-2">
        <button onClick={() => setMobileStep(0)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${mobileStep === 0 ? 'bg-amber-700 text-white shadow-sm' : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400'}`}>
          1. Select Sources
        </button>
        <button onClick={() => setMobileStep(1)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${mobileStep === 1 ? 'bg-emerald-700 dark:bg-emerald-600 text-white shadow-sm' : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400'}`}>
          2. Coherence Matrix
        </button>
        <button onClick={() => setMobileStep(2)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${mobileStep === 2 ? 'bg-rose-700 dark:bg-rose-600 text-white shadow-sm' : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400'}`}>
          3. Findings & Save
        </button>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row p-4 lg:p-6 gap-6">
        
        {/* Pane 1: Source Selector */}
        <aside className={`w-full lg:w-72 shrink-0 flex flex-col bg-white dark:bg-[#1A211D] border border-stone-200 dark:border-[#232C27] rounded-2xl shadow-subtle overflow-hidden ${mobileStep !== 0 ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-stone-200 dark:border-[#232C27] bg-stone-50 dark:bg-[#121714]">
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold flex items-center gap-2">
              <Layers size={14} /> Available Corpora
            </h2>
            <div className="text-[10px] text-stone-400 mt-1">Select 2 to 6 legends to synthesize.</div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {legends.map(leg => {
              const isSelected = selectedIds.includes(leg.id);
              return (
                <button
                  key={leg.id}
                  onClick={() => toggleSelection(leg.id)}
                  disabled={!isSelected && selectedIds.length >= 6}
                  className={`w-full text-left p-3 rounded-xl border text-sm transition-all duration-220 flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700/50 shadow-sm'
                      : 'bg-white dark:bg-[#1A211D] border-stone-200 dark:border-[#232C27] hover:border-amber-300/50 hover:bg-stone-50 dark:hover:bg-stone-800'
                  } ${!isSelected && selectedIds.length >= 6 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div>
                    <div className={`font-serif font-bold ${isSelected ? 'text-amber-900 dark:text-amber-400' : 'text-stone-700 dark:text-stone-300'}`}>
                      {leg.title}
                    </div>
                    <div className="text-[10px] font-mono text-stone-500 mt-1 uppercase tracking-tight line-clamp-1">
                      {leg.firstRecorded} • {leg.townIds.length} location(s)
                    </div>
                  </div>
                  <div className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                    isSelected ? 'bg-amber-600 border-amber-600 text-white' : 'border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-900'
                  }`}>
                    {isSelected && <Check size={10} strokeWidth={3} />}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Pane 2: Comparison Canvas */}
        <main className={`flex-1 flex flex-col min-w-0 bg-white dark:bg-[#1A211D] border border-stone-200 dark:border-[#232C27] rounded-2xl shadow-subtle overflow-hidden ${mobileStep !== 1 ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-stone-200 dark:border-[#232C27] bg-stone-50 dark:bg-[#121714] flex justify-between items-center">
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold flex items-center gap-2">
              <RefreshCw size={14} className={synthesis.coherenceScore > 75 ? "text-amber-500 animate-spin-slow" : ""} />
              Cross-Parish Synthesis Matrix
            </h2>
            <div className="text-[10px] font-mono text-stone-400">
              {selectedIds.length} Sources Active
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center space-y-10">
            
            {/* Primary Coherence Gauge */}
            <div className="text-center space-y-4 max-w-sm w-full">
              <div className="text-sm font-mono text-stone-500 uppercase">Morphological Coherence</div>
              <div className="relative w-full h-8 bg-stone-100 dark:bg-stone-900 rounded-full overflow-hidden border border-stone-200 dark:border-[#232C27] shadow-inner">
                <div 
                  className={`absolute top-0 left-0 h-full transition-all duration-1000 ease-out ${
                    synthesis.coherenceScore > 80 ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' :
                    synthesis.coherenceScore > 50 ? 'bg-emerald-600' : 'bg-stone-400 dark:bg-stone-600'
                  }`}
                  style={{ width: `${synthesis.coherenceScore}%` }}
                />
              </div>
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className="text-stone-400">Scattered</span>
                <span className={synthesis.coherenceScore > 80 ? 'text-amber-600 dark:text-amber-400' : 'text-stone-600 dark:text-stone-400'}>
                  {synthesis.coherenceScore}% Convergence
                </span>
                <span className="text-stone-400">Physical</span>
              </div>
            </div>

            {/* Synthesized Tags Box */}
            <div className="w-full max-w-md p-6 rounded-2xl bg-stone-50 dark:bg-[#121714] border border-stone-200 dark:border-[#232C27] text-center space-y-4">
              <div className="text-xs font-mono text-stone-500 uppercase tracking-widest">Confirmed Shared Descriptors</div>
              <div className="flex flex-wrap justify-center gap-2">
                {synthesis.sharedTags.map(tag => (
                  <span 
                    key={tag} 
                    className="px-3 py-1.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-[#232C27] text-stone-800 dark:text-stone-200 text-xs font-mono rounded-lg shadow-subtle"
                  >
                    #{tag}
                  </span>
                ))}
                {synthesis.sharedTags.length === 0 && (
                  <div className="text-xs italic text-stone-400">No overlapping morphological traits detected.</div>
                )}
              </div>
            </div>

          </div>
        </main>

        {/* Pane 3: Findings & Save */}
        <aside className={`w-full lg:w-80 shrink-0 flex flex-col bg-white dark:bg-[#1A211D] border border-stone-200 dark:border-[#232C27] rounded-2xl shadow-subtle overflow-hidden ${mobileStep !== 2 ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-stone-200 dark:border-[#232C27] bg-stone-50 dark:bg-[#121714]">
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold flex items-center gap-2">
              <Sparkles size={14} /> Extracted Findings
            </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {/* System Summary */}
            <div className="space-y-2">
              <div className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">Executive Summary</div>
              <p className="text-sm text-stone-700 dark:text-stone-300 font-sans leading-relaxed">
                {synthesis.summary}
              </p>
            </div>

            {/* Contradictions */}
            <div className="space-y-3 pt-4 border-t border-stone-100 dark:border-[#232C27]">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-mono text-rose-600 dark:text-rose-400 font-bold uppercase tracking-widest flex items-center gap-1">
                  <ShieldAlert size={12} /> Contradictions
                </div>
                <div className="text-xs font-mono font-bold text-rose-500">{synthesis.contradictionCount} remaining</div>
              </div>
              <ul className="space-y-2">
                {synthesis.contradictions.slice(0, 4).map((c, i) => (
                  <li key={i} className="text-xs text-rose-800/80 dark:text-rose-300/80 bg-rose-50/50 dark:bg-rose-950/20 p-2.5 rounded-lg border border-rose-100 dark:border-rose-900/30 leading-relaxed">
                    {c}
                  </li>
                ))}
                {synthesis.contradictions.length > 4 && (
                  <li className="text-[10px] font-mono text-stone-400 italic text-center pt-1">
                    + {synthesis.contradictions.length - 4} additional unresolvable traits.
                  </li>
                )}
                {synthesis.contradictionCount === 0 && (
                  <li className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-2">
                    <Check size={14} /> All contradictions resolved. Form stabilizes.
                  </li>
                )}
              </ul>
            </div>

          </div>

          {/* Action Footer */}
          <div className="p-4 border-t border-stone-200 dark:border-[#232C27] bg-stone-50 dark:bg-[#121714]">
            <button
              onClick={handleSaveSynthesis}
              disabled={savedSuccess}
              className={`w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-220 shadow-subtle ${
                savedSuccess
                  ? 'bg-emerald-700 text-white'
                  : 'bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 hover:-translate-y-0.5 shadow-elevation'
              }`}
            >
              <Bookmark size={16} />
              {savedSuccess ? 'Evidence Recorded' : 'Save Synthesis Record'}
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
};
