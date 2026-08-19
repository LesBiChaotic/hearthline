import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockCreatures } from '../../mockData/creatures';
import { mockLegends } from '../../mockData/legends';
import { mockSightings } from '../../mockData/sightings';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { useSound } from '../../context/SoundContext';
import {
  Eye,
  ShieldAlert,
  Radio,
  Bookmark,
  BookOpen,
  AlertTriangle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const CreatureDetailPage: React.FC = () => {
  const { creatureId } = useParams<{ creatureId: string }>();
  const { isSaved, toggleSave } = useSavedCollection();
  const { playUiSound } = useSound();

  const creature = mockCreatures.find(c => c.id === creatureId) || mockCreatures[0];
  const relatedLegends = mockLegends.filter(l => creature.relatedLegends.includes(l.id));
  const relatedSightings = mockSightings.filter(s => (creature.sightings || []).includes(s.id));
  const saved = isSaved(creature.id);

  const handleToggleSave = () => {
    playUiSound('save');
    toggleSave(creature.id, 'creature', creature.name);
  };

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      {/* Header Profile Card */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                creature.disputed ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300' : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
              }`}>
                {creature.disputed ? 'DISPUTED ENTRY' : 'CANONICAL TAXONOMY'}
              </span>
              <span className="text-xs font-mono text-stone-500">
                CONFIDENCE: {creature.confidence}%
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {creature.name}
            </h1>
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400 mt-1">
              Recorded Aliases: {creature.aliases.join(' • ')}
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleSave}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors self-start ${
              saved
                ? 'bg-amber-600 text-white'
                : 'bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300'
            }`}
          >
            <Bookmark size={15} />
            {saved ? 'Saved in Archive' : 'Save Entity Profile'}
          </button>
        </div>

        <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed pt-2">
          {creature.behavior}
        </p>
      </div>

      {/* Morphological Profile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Eye size={18} className="text-amber-600" />
            Reported Morphology & Features
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
            {creature.reportedFeatures.map((feat, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <ShieldAlert size={18} className="text-amber-600" />
            Field Avoidance & Safety Rules
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
            {creature.avoidanceRules.map((rule, i) => (
              <li key={i} className="p-2.5 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 flex items-start gap-2">
                <span className="text-amber-700 font-mono font-bold">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Witness Variations & Evolution */}
      {creature.witnessVariation.length > 0 && (
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Sparkles size={18} className="text-amber-600" />
            Historical Witness Evolution (1870 - 2026)
          </h3>
          <div className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
            {creature.witnessVariation.map((wv, i) => (
              <div key={i} className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800">
                {wv}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Linked Sightings & Legends */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-stone-200 dark:border-stone-800">
        <div>
          <h4 className="text-xs font-mono uppercase text-stone-500 mb-2">
            Related Folklore Corpora
          </h4>
          <div className="space-y-1.5">
            {relatedLegends.map(l => (
              <Link
                key={l.id}
                to={`/legends/${l.id}`}
                className="block text-xs text-amber-700 dark:text-amber-400 hover:underline"
              >
                • {l.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase text-stone-500 mb-2">
            Verified Eyewitness Encounters
          </h4>
          <div className="space-y-1.5">
            {relatedSightings.map(s => (
              <Link
                key={s.id}
                to={`/sightings/${s.id}`}
                className="block text-xs text-amber-700 dark:text-amber-400 hover:underline truncate"
              >
                • {s.title} ({s.date.split(' ')[0]})
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
