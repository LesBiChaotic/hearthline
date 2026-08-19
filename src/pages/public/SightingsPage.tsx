import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockSightings } from '../../mockData/sightings';
import { mockTowns } from '../../mockData/towns';
import { Radio, Search, Filter, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export const SightingsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedTown, setSelectedTown] = useState<string>('all');

  const filteredSightings = mockSightings.filter(s => {
    const matchesQuery =
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase()) ||
      s.witnessName.toLowerCase().includes(query.toLowerCase());

    const matchesTown = selectedTown === 'all' || s.townId === selectedTown;
    return matchesQuery && matchesTown;
  });

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/10 text-rose-800 dark:text-rose-300 font-bold">
          EYEWITNESS LOG
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Eyewitness Sightings Database
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Verified and disputed field observations, sensor telemetry logs, and encounter coordinates.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search witness reports, dates, occupations..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
          />
        </div>

        <select
          value={selectedTown}
          onChange={e => setSelectedTown(e.target.value)}
          className="px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none"
        >
          <option value="all">All Townships</option>
          {mockTowns.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      {/* Sightings List */}
      <div className="space-y-4">
        {filteredSightings.map(s => {
          const town = mockTowns.find(t => t.id === s.townId);
          return (
            <div
              key={s.id}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                    s.status === 'verified' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {s.status}
                  </span>
                  <span className="text-xs font-mono text-stone-500">
                    CREDIBILITY: {s.credibility}%
                  </span>
                  <span className="text-xs font-mono text-stone-400">
                    • {s.date}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100">
                  {s.title}
                </h3>

                <div className="text-xs text-stone-500 font-mono">
                  Witness: {s.witnessName} ({s.witnessRole}) • Location: {town?.name} ({s.coordinates.x}, {s.coordinates.y})
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 pt-1 leading-relaxed">
                  {s.description}
                </p>
              </div>

              <Link
                to={`/sightings/${s.id}`}
                className="self-start sm:self-center px-4 py-2 text-xs font-semibold rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-sm"
              >
                Inspect Report <ArrowRight size={14} />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};
