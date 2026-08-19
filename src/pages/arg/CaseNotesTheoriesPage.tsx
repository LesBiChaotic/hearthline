import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { Lightbulb, Check, Sparkles } from 'lucide-react';

const theoriesList = [
  {
    id: 'collective_cognition',
    name: 'Collective Cognition & Tulpaic Crystallization',
    summary: 'The entity is a direct psychic manifestation of communal agreement across isolated populations. Shared belief supplies the structural parameters.'
  },
  {
    id: 'distributed_organism',
    name: 'Distributed Biological Organism',
    summary: 'A fungal or vegetative subterranean network extending beneath limestone faults that expresses mobile fruiting bodies at boundary fissures.'
  },
  {
    id: 'topological_body',
    name: 'Topological Non-Euclidean Body',
    summary: 'A single higher-dimensional physical entity intersecting the 2D surface of the county map at multiple coordinate points simultaneously.'
  },
  {
    id: 'folklore_created',
    name: 'Folklore-Created Entity',
    summary: 'The stories precede and actively generate the creature. Each documented variant shapes its material properties.'
  },
  {
    id: 'folklore_contained',
    name: 'Folklore-Contained Entity',
    summary: 'The creature is an ancient, hostile pre-existing organism, and the folklore taboos (salt-lines, 4th knock) are an elaborate containment protocol.'
  },
  {
    id: 'database_artifact',
    name: 'Database & Epistemological Artifact',
    summary: 'The creature does not exist physically; the pattern is an unavoidable statistical artifact produced by how humans index and categorize oral lore.'
  },
  {
    id: 'unknown',
    name: 'Unknown / Trans-Empirical Anomaly',
    summary: 'None of the available frameworks sufficiently account for the acoustic, thermal, and cadastre data.'
  }
];

export const CaseNotesTheoriesPage: React.FC = () => {
  const { playUiSound } = useSound();
  const [selectedTheoryId, setSelectedTheoryId] = useState<string>(() => {
    return localStorage.getItem('hearthline_active_theory') || 'folklore_contained';
  });

  const [hypothesisNotes, setHypothesisNotes] = useState<string>(() => {
    return localStorage.getItem('hearthline_theory_notes') || 'Preliminary evidence from Thaddeus Moore (1899) and Blythe (2025) strongly supports the Folklore-Contained containment hypothesis.';
  });

  const handleSelectTheory = (id: string) => {
    playUiSound('pin');
    setSelectedTheoryId(id);
    localStorage.setItem('hearthline_active_theory', id);
  };

  const handleSaveNotes = () => {
    playUiSound('save');
    localStorage.setItem('hearthline_theory_notes', hypothesisNotes);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-950 dark:text-amber-200">
        <strong>The 7 Canonical Working Hypotheses:</strong> Choose your current working framework to align your evidence links. No single theory is dogmatically enforced by the platform.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {theoriesList.map(theory => {
          const isSelected = selectedTheoryId === theory.id;
          return (
            <button
              key={theory.id}
              type="button"
              onClick={() => handleSelectTheory(theory.id)}
              className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                isSelected
                  ? 'border-amber-600 bg-amber-50/80 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                  {theory.name}
                </h3>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isSelected ? 'bg-amber-600 text-white' : 'border border-stone-300 dark:border-stone-700'
                }`}>
                  {isSelected && <Check size={12} />}
                </div>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 font-normal leading-relaxed">
                {theory.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Hypothesis Rationale Textbox */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
        <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
          Personal Hypothesis Synthesis & Rationale
        </h3>
        <textarea
          value={hypothesisNotes}
          onChange={e => {
            setHypothesisNotes(e.target.value);
            localStorage.setItem('hearthline_theory_notes', e.target.value);
          }}
          placeholder="Articulate why your selected hypothesis aligns with the physical evidence..."
          rows={5}
          className="w-full p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-xs sm:text-sm font-sans outline-none focus:border-amber-600 leading-relaxed"
        />
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSaveNotes}
            className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold shadow-sm"
          >
            Save Hypothesis Notes
          </button>
        </div>
      </div>
    </div>
  );
};
