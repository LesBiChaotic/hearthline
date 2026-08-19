import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { useSound } from '../../context/SoundContext';
import { Archive, Bookmark, Calendar, FileText, Camera, ArrowRight } from 'lucide-react';

export const MediaDetailPage: React.FC = () => {
  const { mediaId } = useParams<{ mediaId: string }>();
  const { isSaved, toggleSave } = useSavedCollection();
  const { playUiSound } = useSound();

  const media = mockMediaArtifacts.find(m => m.id === mediaId) || mockMediaArtifacts[0];
  const saved = isSaved(media.id);

  const handleToggleSave = () => {
    playUiSound('save');
    toggleSave(media.id, 'media', media.title);
  };

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      {/* Title Card */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/10 text-blue-800 dark:text-blue-300 font-bold">
                FORMAT: {media.type.toUpperCase().replace('_', ' ')}
              </span>
              <span className="text-xs font-mono text-stone-500">
                DATE: {media.date}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {media.title}
            </h1>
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
            {saved ? 'Saved in Archive' : 'Save Artifact'}
          </button>
        </div>

        <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          {media.description}
        </p>
      </div>

      {/* Visual / Audio Fallback Transcript View */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <FileText size={20} className="text-amber-600" />
          Primary Transcribed Record & Spectral Data
        </h3>

        {media.transcript ? (
          <div className="p-5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm font-mono text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line shadow-inner">
            {media.transcript}
          </div>
        ) : (
          <div className="p-8 text-center text-xs font-mono text-stone-400 border border-dashed rounded-xl">
            Visual artifact plate preserved in county microfilm vault.
          </div>
        )}
      </div>

      {/* Archival Metadata Table */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
        <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
          Curatorial Metadata & Provenance
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {Object.entries(media.metadata).map(([key, val]) => (
            <div key={key} className="p-2.5 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800">
              <span className="font-mono text-stone-500 uppercase font-semibold">{key}: </span>
              <span className="text-stone-800 dark:text-stone-200 font-medium">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
