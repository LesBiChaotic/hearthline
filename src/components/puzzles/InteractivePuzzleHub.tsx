import React, { useState } from 'react';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import { PhraseHighlightGame } from './PhraseHighlightGame';
import { TagReconstructGame } from './TagReconstructGame';
import { BodyPlacementGame } from './BodyPlacementGame';
import { ThreadReorderGame } from './ThreadReorderGame';
import { TraitComparisonGame } from './TraitComparisonGame';
import { MarginMatchGame } from './MarginMatchGame';
import { FalseDuplicateGame } from './FalseDuplicateGame';
import { ModeratorAuditGame } from './ModeratorAuditGame';
import { ContactSheetOrderGame } from './ContactSheetOrderGame';
import { TownTriangulationGame } from './TownTriangulationGame';
import { PhotoOrientationGame } from './PhotoOrientationGame';
import { ShoulderOverlayGame } from './ShoulderOverlayGame';
import { TagMatrixClusterGame } from './TagMatrixClusterGame';
import { PhraseTreeGame } from './PhraseTreeGame';
import { BodyMapLayerGame } from './BodyMapLayerGame';
import { NewReportCompareGame } from './NewReportCompareGame';
import { AudioSpectrogramGame } from './AudioSpectrogramGame';
import { ModeratorDisputeGame } from './ModeratorDisputeGame';
import { TwelveFacesGame } from './TwelveFacesGame';
import { UnassignedClusterGame } from './UnassignedClusterGame';
import { JonahKeyGame } from './JonahKeyGame';
import { TownLoreQuiz } from './TownLoreQuiz';
import { RegionalNameMatchGame } from './RegionalNameMatchGame';
import { SourceClassifierGame } from './SourceClassifierGame';
import { RitualOrderGame } from './RitualOrderGame';

import {
  CheckCircle2,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  ChevronRight,
  BookOpen,
  Award,
  Filter
} from 'lucide-react';

interface PuzzleMeta {
  id: string;
  stage: number;
  number: number;
  title: string;
  category: string;
  storyQuestion: string;
  flagId: string;
}

const allPuzzles: PuzzleMeta[] = [
  { id: 'p1', stage: 1, number: 1, title: 'The Same Sentence', category: 'Linguistic Concordance', storyQuestion: 'Why do unrelated regional legends share identical phrase fragments?', flagId: 'FLAG_RECURRENT_LANGUAGE' },
  { id: 'p2', stage: 1, number: 2, title: 'The Deleted 2001 Tag', category: 'Database Reconstruction', storyQuestion: 'What tag did early forum users attempt to classify before it was erased?', flagId: 'FLAG_CIPHER_SOLVED' },
  { id: 'p3', stage: 2, number: 3, title: 'Five Towns, Five Parts', category: 'Body Anatomy Mapping', storyQuestion: 'How do separate town monsters correspond to single organ structures?', flagId: 'FLAG_BODY_PROBLEM_SOLVED' },
  { id: 'p4', stage: 2, number: 4, title: '2002 Thread Reconstruction', category: 'Archival Chronology', storyQuestion: 'What happened when moderators first created a composite sketch in 2002?', flagId: 'FLAG_THREAD_2002_RECONSTRUCTED' },
  { id: 'p5', stage: 2, number: 5, title: 'After the Composite', category: 'Telemetry Comparison', storyQuestion: 'Which physical traits stabilized immediately after publication?', flagId: 'FLAG_CONVERGENCE_INCIDENT_UNLOCKED' },
  { id: 'p6', stage: 3, number: 6, title: 'Celia\'s Margin Notes', category: 'Policy Directives', storyQuestion: 'What rules did Dr. Celia Rusk write to safeguard the archive?', flagId: 'FLAG_ANTI_SYNTHESIS_UNLOCKED' },
  { id: 'p7', stage: 3, number: 7, title: 'False Duplicates Queue', category: 'Database Deduplication', storyQuestion: 'Why did early staff deliberately refuse to merge duplicate entries?', flagId: 'FLAG_FALSE_DUPLICATES_REFUSED' },
  { id: 'p8', stage: 3, number: 8, title: 'Moderation Graph Audit', category: 'Staff History', storyQuestion: 'Who maintained the contradiction firewall after Celia died?', flagId: 'FLAG_MODERATOR_AUDIT_SOLVED' },
  { id: 'p9', stage: 4, number: 9, title: 'Blythe 35mm Contact Sheet', category: 'Visual Reconstruction', storyQuestion: 'How did Ansel Blythe\'s photographic sequence change frame-by-frame?', flagId: 'FLAG_BLYTHE_CONTACT_ORDERED' },
  { id: 'p10', stage: 4, number: 10, title: 'The Missing Town (Greywake)', category: 'Cartographic Baseline', storyQuestion: 'Where does the 44.2 km corridor line lead?', flagId: 'FLAG_CORRIDOR_ALIGNED' },
  { id: 'p11', stage: 4, number: 11, title: 'Do Not Face Camera', category: 'Orientation Decryption', storyQuestion: 'Why did Greywake residents refuse to face the camera directly?', flagId: 'FLAG_BLYTHE_NOTEBOOK_DECRYPTED' },
  { id: 'p12', stage: 4, number: 12, title: 'The Abnormal Shoulder Overlay', category: 'Light Table Superimposition', storyQuestion: 'Why do photos across 44 years share the exact 14.2° shoulder drop?', flagId: 'FLAG_SHOULDER_EVIDENCE_UNLOCKED' },
  { id: 'p13', stage: 5, number: 13, title: 'SYNTHESIS Tag Matrix', category: 'Machine Learning Beta', storyQuestion: 'What happens to the model when multi-parish agreement climbs?', flagId: 'FLAG_SYNTHESIS_ACTIVE' },
  { id: 'p14', stage: 5, number: 14, title: 'Regional Phrase Tree', category: 'Genealogical Drift', storyQuestion: 'Were older versions more or less contradictory than modern retellings?', flagId: 'FLAG_PHRASE_TREE_UNLOCKED' },
  { id: 'p15', stage: 5, number: 15, title: 'Body Map Cartography Layers', category: 'Geographic Superimposition', storyQuestion: 'What anatomical shape does the county infrastructure outline?', flagId: 'FLAG_BODY_MAP_UNLOCKED' },
  { id: 'p16', stage: 6, number: 16, title: 'Physical Consistency Audit', category: 'Field Sighting Audit', storyQuestion: 'Are new 2026 eyewitness reports beginning to agree 100%?', flagId: 'FLAG_PHYSICAL_CONSISTENCY' },
  { id: 'p17', stage: 6, number: 17, title: 'Ruth\'s Hydrophone Spectrogram', category: 'Acoustic Waveforms', storyQuestion: 'How do sub-bass pulses correspond to the distributed body map?', flagId: 'FLAG_RUTH_AUDIO_DECODED' },
  { id: 'p18', stage: 6, number: 18, title: 'Moderator Dispute Console', category: 'Variance Defense', storyQuestion: 'How can moderators intervene to protect regional discrepancy?', flagId: 'FLAG_VARIANCE_PRESERVED' },
  { id: 'p19', stage: 7, number: 19, title: 'Twelve Contradictory Faces', category: 'Facial Superposition', storyQuestion: 'What happens when you force twelve contradictory sketches to reconcile?', flagId: 'FLAG_FACE_GATE_REACHED' },
  { id: 'p20', stage: 7, number: 20, title: 'Unindexed Blank Region', category: 'Tag Quarantine', storyQuestion: 'Why was the central parish intentionally left untagged?', flagId: 'FLAG_BLANK_REGION_UNLOCKED' },
  { id: 'p21', stage: 7, number: 21, title: 'Jonah Pell\'s Milestone Key', category: 'Founder Decryption', storyQuestion: 'What was Jonah Pell\'s final realization before vanishing?', flagId: 'FLAG_FOUNDER_TRUTH_UNLOCKED' }
];

export const InteractivePuzzleHub: React.FC = () => {
  const { storyFlags, storyTier } = useStoryArg();
  const { playUiSound } = useSound();

  const [selectedPuzzleId, setSelectedPuzzleId] = useState<string>('p1');
  const [filterStage, setFilterStage] = useState<number | 'all'>('all');

  const solvedCount = allPuzzles.filter(p => storyFlags.includes(p.flagId)).length;

  const filteredPuzzles = filterStage === 'all'
    ? allPuzzles
    : allPuzzles.filter(p => p.stage === filterStage);

  const activePuzzle = allPuzzles.find(p => p.id === selectedPuzzleId) || allPuzzles[0];

  const renderActivePuzzleGame = () => {
    switch (activePuzzle.id) {
      case 'p1': return <PhraseHighlightGame />;
      case 'p2': return <TagReconstructGame />;
      case 'p3': return <BodyPlacementGame />;
      case 'p4': return <ThreadReorderGame />;
      case 'p5': return <TraitComparisonGame />;
      case 'p6': return <MarginMatchGame />;
      case 'p7': return <FalseDuplicateGame />;
      case 'p8': return <ModeratorAuditGame />;
      case 'p9': return <ContactSheetOrderGame />;
      case 'p10': return <TownTriangulationGame />;
      case 'p11': return <PhotoOrientationGame />;
      case 'p12': return <ShoulderOverlayGame />;
      case 'p13': return <TagMatrixClusterGame />;
      case 'p14': return <PhraseTreeGame />;
      case 'p15': return <BodyMapLayerGame />;
      case 'p16': return <NewReportCompareGame />;
      case 'p17': return <AudioSpectrogramGame />;
      case 'p18': return <ModeratorDisputeGame />;
      case 'p19': return <TwelveFacesGame />;
      case 'p20': return <UnassignedClusterGame />;
      case 'p21': return <JonahKeyGame />;
      default: return <PhraseHighlightGame />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-elevation space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
                INVESTIGATION & CASE NOTES
              </span>
              <span className="text-xs font-mono text-stone-500">
                21 CANONICAL PUZZLES • STAGES 0–8
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              Field Puzzles & Pattern Laboratory
            </h2>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 font-mono text-xs">
            <Award className="text-amber-600" size={20} />
            <div>
              <div className="text-stone-400 text-[10px]">SOLVED PROGRESSION</div>
              <div className="text-stone-900 dark:text-stone-100 font-bold text-sm">
                {solvedCount} / 21 Puzzles Solved
              </div>
            </div>
          </div>
        </div>

        {/* Stage Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-mono scrollbar-none">
          <button
            type="button"
            onClick={() => setFilterStage('all')}
            className={`px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all ${
              filterStage === 'all'
                ? 'border-amber-600 bg-amber-600 text-white font-bold'
                : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300'
            }`}
          >
            All Stages (21)
          </button>
          {[1, 2, 3, 4, 5, 6, 7].map(st => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStage(st)}
              className={`px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all ${
                filterStage === st
                  ? 'border-amber-600 bg-amber-600 text-white font-bold'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300'
              }`}
            >
              Stage {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Column View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 4 Cols: Puzzle List Stepper */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-stone-500 px-1">
            Investigation Index ({filteredPuzzles.length} Available):
          </div>

          <div className="space-y-2 max-h-[700px] overflow-y-auto pr-1">
            {filteredPuzzles.map(p => {
              const isSelected = activePuzzle.id === p.id;
              const isSolved = storyFlags.includes(p.flagId);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    playUiSound('pin');
                    setSelectedPuzzleId(p.id);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border text-xs transition-all flex items-start justify-between gap-2.5 ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50/70 dark:bg-amber-950/40 shadow-sm ring-1 ring-amber-600'
                      : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-950'
                  }`}
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 font-mono text-[10px]">
                      <span className="font-bold text-amber-700 dark:text-amber-400">
                        P{p.number < 10 ? `0${p.number}` : p.number}
                      </span>
                      <span className="text-stone-400 font-sans">STAGE {p.stage}</span>
                      <span className="text-stone-400">• {p.category}</span>
                    </div>
                    <div className="font-serif font-bold text-stone-900 dark:text-stone-100 text-sm">
                      {p.title}
                    </div>
                    <div className="text-stone-500 font-sans text-[11px] line-clamp-1">
                      {p.storyQuestion}
                    </div>
                  </div>

                  <div className="flex-shrink-0 pt-1">
                    {isSolved ? (
                      <CheckCircle2 size={16} className="text-emerald-600" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-stone-300 dark:border-stone-700" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 7 Cols: Active Interactive Game Component */}
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-stone-500 px-1">
            Active Puzzle Simulation:
          </div>
          {renderActivePuzzleGame()}
        </div>
      </div>

      {/* Stage 0 Side Mini-Games Hub */}
      <div className="p-6 rounded-3xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-6">
        <div>
          <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-bold">
            FIELD DETECTIVE MINI-GAMES (STAGE 0)
          </span>
          <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Folklore & Archival Field Training Exercises
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TownLoreQuiz />
          <RegionalNameMatchGame />
          <SourceClassifierGame />
          <RitualOrderGame />
        </div>
      </div>
    </div>
  );
};
