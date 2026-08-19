import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockLegends } from '../../mockData/legends';
import { mockTowns } from '../../mockData/towns';
import { BookOpen, Search, Filter, ArrowRight, Tag } from 'lucide-react';

export const LegendsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const allTags = Array.from(new Set(mockLegends.flatMap(l => l.tags)));

  const filteredLegends = mockLegends.filter(l => {
    const matchesQuery =
      l.title.toLowerCase().includes(query.toLowerCase()) ||
      l.summary.toLowerCase().includes(query.toLowerCase()) ||
      l.localNames.some(n => n.toLowerCase().includes(query.toLowerCase()));

    const matchesTag = selectedTag === 'all' || l.tags.includes(selectedTag);

    return matchesQuery && matchesTag;
  });

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          CORPUS INDEX
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Regional Oral Legends
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Catalog of recorded folklore narratives, behavioral rules, historical variants, and contradiction markers.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search legends, alternate titles, rules..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setSelectedTag('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
              selectedTag === 'all'
                ? 'bg-amber-700 text-white'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
            }`}
          >
            All
          </button>
          {allTags.slice(0, 6).map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors whitespace-nowrap ${
                selectedTag === tag
                  ? 'bg-amber-700 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Legends Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLegends.map(legend => {
          const associatedTowns = mockTowns.filter(t => legend.townIds.includes(t.id));
          return (
            <div
              key={legend.id}
              className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 mb-2">
                  <span>FIRST RECORDED: {legend.firstRecorded.split(' ')[0]}</span>
                  <span>{legend.variants.length} DOCUMENTED VARIANTS</span>
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                  {legend.title}
                </h3>

                <div className="text-xs text-amber-700 dark:text-amber-400 font-mono mt-1 mb-3">
                  Also known as: {legend.localNames.join(', ')}
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-3">
                  {legend.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {legend.tags.map(t => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400">
                  Active in: {associatedTowns.map(t => t.name).join(', ')}
                </span>
                <Link
                  to={`/legends/${legend.id}`}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  Read Full Lore <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
