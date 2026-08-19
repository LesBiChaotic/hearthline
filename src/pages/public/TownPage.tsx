import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockTowns } from '../../mockData/towns';
import { mockLegends } from '../../mockData/legends';
import { mockCreatures } from '../../mockData/creatures';
import { mockSightings } from '../../mockData/sightings';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import { mockContributors } from '../../mockData/contributors';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { useSound } from '../../context/SoundContext';
import {
  MapPin,
  BookOpen,
  Eye,
  Radio,
  Camera,
  Users,
  AlertTriangle,
  Bookmark,
  Share2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const TownPage: React.FC = () => {
  const { townId } = useParams<{ townId: string }>();
  const { isSaved, toggleSave } = useSavedCollection();
  const { playUiSound } = useSound();

  const town = mockTowns.find(t => t.id === townId) || mockTowns[0];

  const localLegends = mockLegends.filter(l => town.localLegends.includes(l.id));
  const localCreatures = mockCreatures.filter(c => town.creatures.includes(c.id));
  const localSightings = mockSightings.filter(s => s.townId === town.id);
  const localMedia = mockMediaArtifacts.filter(m => m.townId === town.id);
  const localContributors = mockContributors.filter(c => town.contributors.includes(c.id));
  const relatedTownObjects = mockTowns.filter(t => town.relatedTowns.includes(t.id));

  const saved = isSaved(town.id);

  const handleToggleSave = () => {
    playUiSound('save');
    toggleSave(town.id, 'town', town.name);
  };

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto space-y-8">
      {/* Town Header Card */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
                MUNICIPAL CADASTRE DOSSIER
              </span>
              <span className="text-xs font-mono text-stone-500">
                COORDS: ({town.coordinates.x}, {town.coordinates.y})
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {town.name}
            </h1>
            <div className="text-sm text-stone-500 font-mono mt-0.5">
              Region: {town.region} • Census: {town.populationText}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSave}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                saved
                  ? 'bg-amber-600 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300'
              }`}
            >
              <Bookmark size={15} />
              {saved ? 'Saved in Archive' : 'Save Dossier'}
            </button>
          </div>
        </div>

        <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed pt-2">
          {town.summary}
        </p>
      </div>

      {/* History & Municipal Rituals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Historical Context */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
            Historical Foundation & Topography
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            {town.history}
          </p>
        </div>

        {/* Customs & Protective Rituals */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
            Documented Local Rituals & Customs
          </h3>
          <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
            {town.rituals.map((r, i) => (
              <li key={i} className="p-2.5 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Contradictions Box */}
      {town.contradictions.length > 0 && (
        <div className="p-6 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 space-y-3">
          <h3 className="font-serif font-bold text-base text-amber-900 dark:text-amber-200 flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-600" />
            Active Archival Contradictions
          </h3>
          <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
            {town.contradictions.map((c, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-700 font-bold">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Local Folklore Legends */}
      <div className="space-y-4">
        <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <BookOpen size={20} className="text-amber-600" />
          Associated Oral Legends ({localLegends.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {localLegends.map(legend => (
            <Link
              key={legend.id}
              to={`/legends/${legend.id}`}
              className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="text-[10px] font-mono text-stone-400 mb-1">
                  FIRST RECORDED: {legend.firstRecorded.split(' ')[0]}
                </div>
                <h4 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100 group-hover:text-amber-600 transition-colors">
                  {legend.title}
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 line-clamp-2">
                  {legend.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs font-semibold text-amber-700 dark:text-amber-400 flex items-center justify-between">
                <span>Read Full Lore</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Local Sightings */}
      {localSightings.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Radio size={20} className="text-rose-600" />
            Verified Sightings in {town.name} ({localSightings.length})
          </h3>
          <div className="space-y-3">
            {localSightings.map(s => (
              <div
                key={s.id}
                className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-subtle"
              >
                <div>
                  <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100">
                    {s.title}
                  </h4>
                  <div className="text-xs text-stone-500 font-mono mt-0.5">
                    Witness: {s.witnessName} ({s.witnessRole}) • {s.date}
                  </div>
                </div>
                <Link
                  to={`/sightings/${s.id}`}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors flex items-center gap-1 self-start sm:self-center"
                >
                  View Sighting Report <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Connected Municipalities */}
      <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
        <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500 mb-3">
          Adjacent Geographical Corridors
        </h4>
        <div className="flex flex-wrap gap-2">
          {relatedTownObjects.map(rt => (
            <Link
              key={rt.id}
              to={`/atlas/town/${rt.id}`}
              className="px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-xs font-medium hover:border-amber-600 transition-colors"
            >
              {rt.name} ({rt.region})
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
