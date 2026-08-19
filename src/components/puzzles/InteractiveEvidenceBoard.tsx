import React, { useState } from 'react';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import { CheckCircle2, Circle, AlertCircle, FileText, Search, Tag, Sliders, Edit3, Link2, BookOpen } from 'lucide-react';

interface EvidenceItem {
  id: string;
  category: 'People' | 'Towns' | 'Legends' | 'Images' | 'Anatomy' | 'Language' | 'Moderation' | 'Founders' | 'Synthesis' | 'Unresolved';
  title: string;
  source: string;
  date: string;
  summary: string;
  linkedItems: string[];
  confidence: number;
  contradictionFlags: string[];
  playerNote?: string;
}

const initialEvidence: EvidenceItem[] = [
  {
    id: 'ev-1',
    category: 'Founders',
    title: '1899 Thaddeus Moore Cadastre Letter',
    source: 'County Surveyor Ledger (Box 4)',
    date: '1899-10-14',
    summary: 'Surveyor warns that drawing the corridor straight causes the boundary figure to gain flesh in local sightings.',
    linkedItems: ['greywake', 'ash-river', 'black-hollow'],
    confidence: 95,
    contradictionFlags: ['Disputed button count across parish lines'],
    playerNote: 'Early documentation directly linked agreement to physical materialization.'
  },
  {
    id: 'ev-2',
    category: 'Anatomy',
    title: '4-Pin Cervical Fastening Consensus',
    source: 'Cross-Parish Oral Folklore Ledger',
    date: '1874–1982',
    summary: 'Identical 4 brass round-head drafting pins described across Greywake, Ash River, and Oakhaven.',
    linkedItems: ['legend-man-folded-collar', 'legend-hollow-man-road'],
    confidence: 98,
    contradictionFlags: ['1874 Sluice record says 4 tacks; 1938 record says 6 tacks'],
    playerNote: 'Anatomical standardization across disconnected valleys.'
  },
  {
    id: 'ev-3',
    category: 'Images',
    title: '1938 & 1982 Shoulder Superimposition',
    source: 'Media Archive 35mm Negatives',
    date: '1938 / 1982',
    summary: 'Exact 14.2° left shoulder drop matches across two photographs taken 44 years apart.',
    linkedItems: ['ash-river', 'black-hollow'],
    confidence: 92,
    contradictionFlags: ['Background buildings indicate different elevations'],
    playerNote: 'Rigid body angle remains constant regardless of decade.'
  },
  {
    id: 'ev-4',
    category: 'Moderation',
    title: '2002 Convergence Incident Thread #1042',
    source: 'Townmouth Board Archive Dump',
    date: '2002-10-18',
    summary: 'Moderator composite sketch caused 5 new reports to match the image within 3 hours. Celia Rusk ordered emergency purge.',
    linkedItems: ['crusk', 'jpell', 'archive_mireya'],
    confidence: 99,
    contradictionFlags: ['Celia warned: "He stands straighter now"'],
    playerNote: 'Proves the feedback loop: documentation creates physical form.'
  },
  {
    id: 'ev-5',
    category: 'Synthesis',
    title: '2026 SYNTHESIS Beta Correlation Readout',
    source: 'Pattern Lab Machine Learning Cluster',
    date: '2026-03-01',
    summary: 'Computational tag reconciliation reduced regional contradiction from 54% to 0%.',
    linkedItems: ['nadia_synthesis', 'INDEX-ONE'],
    confidence: 100,
    contradictionFlags: ['0 Contradictions remaining in active pipeline'],
    playerNote: 'The machine is completing what the 2002 moderators started.'
  },
  {
    id: 'ev-6',
    category: 'Unresolved',
    title: 'The Missing Facial Plane (Greywake Basin)',
    source: 'Greywake Cadastre Records',
    date: 'Unindexed',
    summary: 'Every anatomical zone has converged except the face. Historical accounts remain in topological superposition.',
    linkedItems: ['face_unindexed_greywake'],
    confidence: 42,
    contradictionFlags: ['12 contradictory witness facial sketches'],
    playerNote: 'The final barrier protecting against full materialization.'
  }
];

interface ResearchQuestion {
  id: number;
  question: string;
  answerSummary: string;
  isAnswered: boolean;
}

const initialQuestions: ResearchQuestion[] = [
  { id: 1, question: 'Are the regional legends related?', answerSummary: 'Yes. They describe individual anatomical regions of one distributed entity.', isAnswered: true },
  { id: 2, question: 'Does documentation change sightings?', answerSummary: 'Yes. Publishing composite sketches causes new sightings to match the drawing.', isAnswered: true },
  { id: 3, question: 'Why preserve contradiction?', answerSummary: 'Disagreement keeps the entity fragmented; agreement gives it physical flesh.', isAnswered: true },
  { id: 4, question: 'What does the national pattern describe?', answerSummary: 'A non-Euclidean distributed body aligned along the 44.2 km survey corridor.', isAnswered: true },
  { id: 5, question: 'What happened at Greywake?', answerSummary: 'Ansel Blythe photographed the figure gaining coherence until he vanished in 2004.', isAnswered: true },
  { id: 6, question: 'Is SYNTHESIS predicting or causing consistency?', answerSummary: 'It is causing it: computational clustering forces physical uniformity.', isAnswered: true },
  { id: 7, question: 'Why is the face missing?', answerSummary: 'Founders deliberately quarantined facial descriptors to keep it incomplete.', isAnswered: true },
  { id: 8, question: 'What does the visitor\'s participation change?', answerSummary: 'The visitor decides whether to complete the facial model or preserve contradiction.', isAnswered: true }
];

export const InteractiveEvidenceBoard: React.FC = () => {
  const { playUiSound } = useSound();
  const { storyTier } = useStoryArg();

  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(initialEvidence);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceItem | null>(initialEvidence[0]);
  const [activeTab, setActiveTab] = useState<'board' | 'questions'>('board');

  const categories = ['All', 'People', 'Towns', 'Legends', 'Images', 'Anatomy', 'Language', 'Moderation', 'Founders', 'Synthesis', 'Unresolved'];

  const filteredEvidence = selectedCategory === 'All'
    ? evidenceList
    : evidenceList.filter(e => e.category === selectedCategory);

  const handleUpdateConfidence = (id: string, val: number) => {
    setEvidenceList(prev => prev.map(e => e.id === id ? { ...e, confidence: val } : e));
  };

  const handleUpdateNote = (id: string, note: string) => {
    setEvidenceList(prev => prev.map(e => e.id === id ? { ...e, playerNote: note } : e));
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Mode Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
            Case Notes & Evidence Board
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Archival evidence dossiers, confidence telemetry, and core research investigation questions.
          </p>
        </div>

        <div className="flex gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setActiveTab('board');
            }}
            className={`px-4 py-2 rounded-xl border transition-all ${
              activeTab === 'board'
                ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400'
            }`}
          >
            Evidence Board ({evidenceList.length})
          </button>
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setActiveTab('questions');
            }}
            className={`px-4 py-2 rounded-xl border transition-all ${
              activeTab === 'questions'
                ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400'
            }`}
          >
            Research Questions (8/8)
          </button>
        </div>
      </div>

      {activeTab === 'board' ? (
        <div className="space-y-6">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-xs font-mono scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playUiSound('pin');
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'border-amber-600 bg-amber-600 text-white font-bold'
                    : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Evidence Cards Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredEvidence.map(ev => {
                const isSelected = selectedEvidence?.id === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      playUiSound('pin');
                      setSelectedEvidence(ev);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all space-y-2 flex flex-col justify-between ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50/50 dark:bg-amber-950/30 shadow-md ring-1 ring-amber-600'
                        : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-stone-400'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 font-bold uppercase">
                          {ev.category}
                        </span>
                        <span className="text-stone-400">{ev.date}</span>
                      </div>
                      <h4 className="font-serif font-bold text-stone-900 dark:text-stone-100 text-sm">
                        {ev.title}
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-stone-400 font-sans line-clamp-2 leading-relaxed">
                        {ev.summary}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-[11px] font-mono text-stone-500">
                      <span>Confidence: {ev.confidence}%</span>
                      <span className="text-amber-700 dark:text-amber-400 font-sans">Inspect & Edit →</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Col: Selected Item Inspector */}
            {selectedEvidence && (
              <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-elevation space-y-5 h-fit">
                <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
                      {selectedEvidence.category} DOSSIER
                    </span>
                    <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
                      {selectedEvidence.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-stone-400">{selectedEvidence.date}</span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="font-mono text-[10px] text-stone-400">ARCHIVE SOURCE:</div>
                  <div className="text-stone-800 dark:text-stone-200 font-serif italic">{selectedEvidence.source}</div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="font-mono text-[10px] text-stone-400">SUMMARY:</div>
                  <div className="text-stone-700 dark:text-stone-300 leading-relaxed font-sans">{selectedEvidence.summary}</div>
                </div>

                {/* Contradiction Flags */}
                <div className="space-y-1 text-xs">
                  <div className="font-mono text-[10px] text-stone-400">CONTRADICTION RETENTION FLAGS:</div>
                  <div className="space-y-1">
                    {selectedEvidence.contradictionFlags.map((fl, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-[11px] text-amber-800 dark:text-amber-300 font-mono flex items-center gap-1.5">
                        <AlertCircle size={12} className="flex-shrink-0" />
                        {fl}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confidence Slider */}
                <div className="space-y-2 pt-2 border-t border-stone-200 dark:border-stone-800">
                  <div className="flex justify-between text-xs font-mono text-stone-600 dark:text-stone-400">
                    <span>EVALUATOR CONFIDENCE:</span>
                    <span className="font-bold text-amber-600">{selectedEvidence.confidence}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={selectedEvidence.confidence}
                    onChange={e => handleUpdateConfidence(selectedEvidence.id, parseInt(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>

                {/* Player Notes */}
                <div className="space-y-1.5 pt-2 border-t border-stone-200 dark:border-stone-800">
                  <label className="block text-xs font-mono uppercase text-stone-600 dark:text-stone-400">
                    Researcher Field Note:
                  </label>
                  <textarea
                    rows={3}
                    value={selectedEvidence.playerNote || ''}
                    onChange={e => handleUpdateNote(selectedEvidence.id, e.target.value)}
                    placeholder="Type personal observation..."
                    className="w-full p-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-xs font-serif outline-none focus:border-amber-600"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Research Questions Checklist Tab */
        <div className="space-y-3">
          {initialQuestions.map(q => (
            <div
              key={q.id}
              className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2 text-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 font-serif font-bold text-stone-900 dark:text-stone-100 text-sm">
                  <span className="font-mono text-amber-600 text-xs font-normal">#{q.id}</span>
                  {q.question}
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-lg font-bold">
                  <CheckCircle2 size={14} /> ANSWERED
                </div>
              </div>
              <p className="text-stone-600 dark:text-stone-400 font-sans pl-5 leading-relaxed">
                {q.answerSummary}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
