import React from 'react';
import { Link } from 'react-router-dom';
import { Town, Legend, Sighting } from '../../types';
import { MapPin, BookOpen, Radio, ArrowRight } from 'lucide-react';

interface AtlasListViewProps {
  towns: Town[];
  legends: Legend[];
  sightings: Sighting[];
}

export const AtlasListView: React.FC<AtlasListViewProps> = ({
  towns,
  legends,
  sightings
}) => {
  return (
    <div className="space-y-8 p-4 sm:p-6 max-w-5xl mx-auto">
      {/* Towns Section */}
      <div>
        <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 mb-4">
          <MapPin size={18} className="text-amber-600" />
          Towns & Municipal Cadastres ({towns.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {towns.map(town => (
            <div
              key={town.id}
              className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-subtle hover:border-amber-500 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-base text-stone-900 dark:text-stone-100">
                    {town.name}
                  </h4>
                  <div className="text-xs text-stone-500 font-mono">
                    {town.region} • Coords ({town.coordinates.x}, {town.coordinates.y})
                  </div>
                </div>
                <Link
                  to={`/atlas/town/${town.id}`}
                  className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 hover:bg-amber-100"
                  aria-label={`View ${town.name} page`}
                >
                  <ArrowRight size={16} />
                </Link>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 line-clamp-2">
                {town.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {town.rituals.slice(0, 2).map((r, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                    {r.split('(')[0]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sightings Section */}
      <div>
        <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 mb-4">
          <Radio size={18} className="text-rose-600" />
          Documented Sightings ({sightings.length})
        </h3>
        <div className="space-y-3">
          {sightings.map(s => (
            <div
              key={s.id}
              className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                    {s.title}
                  </span>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                    s.status === 'verified' ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {s.status}
                  </span>
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  Witness: {s.witnessName} ({s.witnessRole}) • {s.date}
                </div>
              </div>
              <Link
                to={`/sightings/${s.id}`}
                className="self-start sm:self-center px-3 py-1 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-600 hover:text-white transition-colors flex items-center gap-1.5"
              >
                Inspect Report <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
