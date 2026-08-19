import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockLegends } from '../../mockData/legends';
import { mockTowns } from '../../mockData/towns';
import { mockSightings } from '../../mockData/sightings';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { useSound } from '../../context/SoundContext';
import {
  BookOpen,
  MapPin,
  Radio,
  Bookmark,
  AlertTriangle,
  FileText,
  ShieldAlert,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const LegendDetailPage: React.FC = () => {
  const { legendId } = useParams<{ legendId: string }>();
  const { isSaved, toggleSave } = useSavedCollection();
  const { playUiSound } = useSound();

  const legend = mockLegends.find(l => l.id === legendId) || mockLegends[0];
  const associatedTowns = mockTowns.filter(t => legend.townIds.includes(t.id));
  const relatedSightings = mockSightings.filter(s => legend.sightings.includes(s.id));
  const saved = isSaved(legend.id);

  const handleToggleSave = () => {
    playUiSound('save');
    toggleSave(legend.id, 'legend', legend.title);
  };

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      {/* Title & Metadata Card */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
                FOLKLORE RECORD
              </span>
              <span className="text-xs font-mono text-stone-500">
                FIRST RECORDED: {legend.firstRecorded}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {legend.title}
            </h1>
            <div className="text-xs font-mono text-amber-700 dark:text-amber-400 mt-1">
              Alternate Appellations: {legend.localNames.join(' • ')}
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
            {saved ? 'Saved in Archive' : 'Save Legend'}
          </button>
        </div>

        <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed italic">
          "{legend.summary}"
        </div>
      </div>

      {/* Full Narrative Text */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <BookOpen size={20} className="text-amber-600" />
          Primary Canonical Narrative
        </h3>
        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
          {legend.fullText}
        </div>
      </div>

      {/* Behavioral & Avoidance Rules */}
      {legend.rules.length > 0 && (
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <ShieldAlert size={18} className="text-amber-600" />
            Oral Taboos & Avoidance Rules
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
            {legend.rules.map((rule, idx) => (
              <li key={idx} className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 flex items-start gap-2.5">
                <span className="text-amber-700 font-bold font-mono">0{idx + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Regional Variants */}
      {legend.variants.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100">
            Documented Dialect Variants ({legend.variants.length})
          </h3>
          <div className="space-y-3">
            {legend.variants.map(v => (
              <div
                key={v.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono text-stone-500">
                  <span className="font-bold text-stone-700 dark:text-stone-300">{v.region}</span>
                  <span>RECORDED {v.recordedYear} • INFORMANT: {v.informant}</span>
                </div>
                <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                  Discrepancy: {v.keyDifferences}
                </div>
                <p className="text-xs text-stone-700 dark:text-stone-300 italic">
                  "{v.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contradiction Analysis */}
      {legend.contradictionNotes.length > 0 && (
        <div className="p-6 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 space-y-3">
          <h3 className="font-serif font-bold text-base text-amber-900 dark:text-amber-200 flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-600" />
            Active Concordance Contradictions
          </h3>
          <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
            {legend.contradictionNotes.map((note, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-700 font-bold">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Linked Towns & Sightings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-stone-200 dark:border-stone-800">
        <div>
          <h4 className="text-xs font-mono uppercase text-stone-500 mb-2">
            Recorded Municipalities
          </h4>
          <div className="flex flex-wrap gap-2">
            {associatedTowns.map(t => (
              <Link
                key={t.id}
                to={`/atlas/town/${t.id}`}
                className="px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-xs font-medium"
              >
                {t.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase text-stone-500 mb-2">
            Cross-Referenced Eyewitness Sightings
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
            {relatedSightings.length === 0 && (
              <span className="text-xs text-stone-400">No linked sightings in active tier.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
