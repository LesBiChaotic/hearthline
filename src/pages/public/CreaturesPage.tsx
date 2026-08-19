import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockCreatures } from '../../mockData/creatures';
import { Eye, ShieldAlert, ArrowRight, Search, AlertCircle } from 'lucide-react';

export const CreaturesPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filteredCreatures = mockCreatures.filter(c => {
    return (
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.region.toLowerCase().includes(query.toLowerCase()) ||
      c.aliases.some(a => a.toLowerCase().includes(query.toLowerCase()))
    );
  });

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          TAXONOMIC CONCORDANCE
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Creature & Entity Index
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Documented entity manifestations across regional field reports. Public taxonomy permits regional variance and disputed classifications.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search creature profiles, aliases, regions..."
          className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
        />
      </div>

      {/* Creature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCreatures.map(c => (
          <div
            key={c.id}
            className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                <span className={`px-2 py-0.5 rounded font-bold ${
                  c.disputed ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300' : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                }`}>
                  {c.disputed ? 'DISPUTED TAXONOMY' : 'VERIFIED INDEX'}
                </span>
                <span className="text-stone-400">CONFIDENCE: {c.confidence}%</span>
              </div>

              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                {c.name}
              </h3>
              <div className="text-xs text-amber-700 dark:text-amber-400 font-mono mt-0.5 mb-2">
                Aliases: {c.aliases.slice(0, 3).join(', ')}
              </div>

              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-3">
                {c.behavior}
              </p>

              <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 space-y-1 text-xs text-stone-500">
                <div><strong>Reported Stature:</strong> {c.reportedSize}</div>
                <div><strong>Corridor / Region:</strong> {c.region}</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
              <span className="text-xs font-mono text-stone-400">
                {(c.sightings || []).length} Sightings Linked
              </span>
              <Link
                to={`/creatures/${c.id}`}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors flex items-center gap-1.5"
              >
                Inspect Taxonomy <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
