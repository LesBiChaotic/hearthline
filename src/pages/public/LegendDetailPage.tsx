import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockLegends } from '../../mockData/legends';
import { mockTowns } from '../../mockData/towns';
import { mockSightings } from '../../mockData/sightings';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { useSound } from '../../context/SoundContext';
import {
  BookOpen,
  Bookmark,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  MapPin,
  Clock,
  Eye,
  FileText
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
    <div className="py-8 px-4 sm:px-8 max-w-[1440px] mx-auto space-y-8 lg:space-y-0 lg:flex lg:gap-12 lg:items-start">
      {/* Left Column: Editorial Body */}
      <div className="flex-1 space-y-10 lg:max-w-3xl">
        
        {/* Title Header */}
        <header className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded border border-emerald-600/30 text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50/50 dark:bg-emerald-950/30">
              Folklore Record
            </span>
            <span className="text-xs font-mono text-stone-500 flex items-center gap-1">
              <Clock size={12} /> First Recorded: {legend.firstRecorded}
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-100 leading-tight">
            {legend.title}
          </h1>
          
          <div className="text-sm font-sans text-stone-600 dark:text-stone-400">
            <span className="font-semibold text-stone-700 dark:text-stone-300">Also known as:</span> {legend.localNames.join(' • ')}
          </div>
        </header>

        {/* Executive Summary */}
        <div className="text-lg font-serif italic text-stone-700 dark:text-stone-300 leading-relaxed border-l-2 border-stone-300 dark:border-stone-700 pl-5">
          {legend.summary}
        </div>

        {/* Narrative Body */}
        <section className="space-y-4">
          <h2 className="text-xl font-sans font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-stone-800">
            <BookOpen size={18} className="text-stone-400" />
            Canonical Narrative
          </h2>
          <div className="font-serif text-base text-stone-800 dark:text-stone-200 leading-[1.8] whitespace-pre-line">
            {legend.fullText}
          </div>
        </section>

        {/* Taboos / Rules */}
        {legend.rules.length > 0 && (
          <section className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40">
            <h2 className="text-lg font-sans font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2 mb-4">
              <ShieldAlert size={18} className="text-amber-600" />
              Oral Taboos & Avoidance Rules
            </h2>
            <ul className="space-y-3">
              {legend.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-amber-900/80 dark:text-amber-200/80">
                  <span className="text-amber-600 font-mono font-bold mt-0.5">0{idx + 1}</span>
                  <span className="font-sans leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Dialect Variants */}
        {legend.variants.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-sans font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-stone-800">
              <FileText size={18} className="text-stone-400" />
              Documented Dialect Variants
            </h2>
            <div className="space-y-4">
              {legend.variants.map(v => (
                <div key={v.id} className="p-5 rounded-xl bg-white dark:bg-[#1A211D] border border-stone-200 dark:border-[#232C27] shadow-subtle hover:shadow-elevation transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-bold text-stone-800 dark:text-stone-200 text-sm">{v.region}</span>
                    <span className="text-[10px] font-mono text-stone-500 uppercase">Recorded {v.recordedYear} • Informant: {v.informant}</span>
                  </div>
                  <div className="text-xs font-semibold text-amber-700 dark:text-amber-500 mb-2">
                    Discrepancy: {v.keyDifferences}
                  </div>
                  <blockquote className="font-serif text-sm text-stone-600 dark:text-stone-400 italic pl-3 border-l-2 border-stone-300 dark:border-stone-700 leading-relaxed">
                    "{v.text}"
                  </blockquote>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Right Rail: Context & Connections (Sticky on Desktop) */}
      <aside className="lg:w-[360px] shrink-0 space-y-6 lg:sticky lg:top-24">
        
        {/* Action Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1A211D] border border-stone-200 dark:border-[#232C27] shadow-subtle flex flex-col gap-3">
          <button
            type="button"
            onClick={handleToggleSave}
            className={`w-full py-3 rounded-xl text-sm font-semibold flex justify-center items-center gap-2 transition-all duration-220 ${
              saved
                ? 'bg-emerald-700 dark:bg-emerald-600 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-900 text-stone-800 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-700'
            }`}
          >
            <Bookmark size={16} className={saved ? "fill-current" : ""} />
            {saved ? 'Saved in Collection' : 'Save to Collection'}
          </button>
          
          <Link
            to="/atlas"
            className="w-full py-3 rounded-xl text-sm font-semibold bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:-translate-y-[2px] shadow-subtle transition-all duration-220 flex justify-center items-center gap-2"
          >
            <MapPin size={16} />
            Locate on Map
          </Link>
        </div>

        {/* Contradictions */}
        {legend.contradictionNotes.length > 0 && (
          <div className="p-5 rounded-2xl bg-white dark:bg-[#1A211D] border border-rose-200 dark:border-rose-900/30 shadow-subtle">
            <h3 className="text-sm font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2 mb-3">
              <AlertTriangle size={16} />
              Active Contradictions
            </h3>
            <ul className="space-y-2">
              {legend.contradictionNotes.map((note, i) => (
                <li key={i} className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed flex items-start gap-2">
                  <span className="text-rose-500 mt-0.5">•</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Associated Metadata Panels */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1A211D] border border-stone-200 dark:border-[#232C27] shadow-subtle space-y-6">
          
          {/* Towns */}
          <div>
            <h4 className="text-[11px] font-mono uppercase text-stone-500 tracking-wider mb-3">
              Intersecting Cadastres
            </h4>
            <div className="flex flex-wrap gap-2">
              {associatedTowns.map(t => (
                <Link
                  key={t.id}
                  to={`/atlas/town/${t.id}`}
                  className="px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-300 transition-colors"
                >
                  {t.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Sightings */}
          <div>
            <h4 className="text-[11px] font-mono uppercase text-stone-500 tracking-wider mb-3">
              Verified Sightings
            </h4>
            <div className="space-y-2">
              {relatedSightings.map(s => (
                <Link
                  key={s.id}
                  to={`/sightings/${s.id}`}
                  className="group flex items-start gap-2 p-2 rounded-lg hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors"
                >
                  <Eye size={14} className="text-emerald-600 dark:text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-stone-800 dark:text-stone-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                      {s.title}
                    </div>
                    <div className="text-[10px] text-stone-500">{s.date.split(' ')[0]}</div>
                  </div>
                </Link>
              ))}
              {relatedSightings.length === 0 && (
                <div className="text-xs text-stone-400 italic">No linked sightings in active tier.</div>
              )}
            </div>
          </div>
          
        </div>
      </aside>
    </div>
  );
};
