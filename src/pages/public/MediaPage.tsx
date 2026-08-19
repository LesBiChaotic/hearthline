import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import { Archive, Search, FileText, Camera, Radio, Map, ArrowRight } from 'lucide-react';

export const MediaPage: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('all');

  const filteredMedia = mockMediaArtifacts.filter(m => {
    if (filterType === 'all') return true;
    return m.type === filterType;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'scan':
      case 'document':
        return FileText;
      case 'photo':
      case 'sketch':
      case 'contact_sheet':
        return Camera;
      case 'audio_transcript':
        return Radio;
      case 'map':
        return Map;
      default:
        return Archive;
    }
  };

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/10 text-blue-800 dark:text-blue-300 font-bold">
          ARCHIVAL REPOSITORY
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Media Artifacts & Transcripts
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Photographic plates, hydrophone recordings, surveyor ledger scans, and field sketch transcriptions.
        </p>
      </div>

      {/* Type Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['all', 'scan', 'photo', 'sketch', 'audio_transcript', 'map'].map(ft => (
          <button
            key={ft}
            type="button"
            onClick={() => setFilterType(ft)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase font-semibold transition-colors whitespace-nowrap ${
              filterType === ft
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200'
            }`}
          >
            {ft.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMedia.map(m => {
          const IconComp = getIcon(m.type);
          return (
            <div
              key={m.id}
              className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 mb-2">
                  <span className="flex items-center gap-1.5 font-bold uppercase text-amber-700 dark:text-amber-400">
                    <IconComp size={14} />
                    {m.type.replace('_', ' ')}
                  </span>
                  <span>{m.date}</span>
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                  {m.title}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 leading-relaxed line-clamp-3">
                  {m.description}
                </p>

                {m.transcript && (
                  <div className="mt-3 p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-100 dark:border-stone-800 text-[11px] font-mono text-stone-600 dark:text-stone-400 line-clamp-2">
                    {m.transcript}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <div className="flex gap-1">
                  {m.tags.slice(0, 2).map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                      #{t}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/media/${m.id}`}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  Examine Artifact <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
