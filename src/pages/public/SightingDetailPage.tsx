import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockSightings } from '../../mockData/sightings';
import { mockTowns } from '../../mockData/towns';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { useSound } from '../../context/SoundContext';
import {
  Radio,
  MapPin,
  Camera,
  Bookmark,
  Calendar,
  User,
  ShieldCheck,
  ArrowRight,
  FileText
} from 'lucide-react';

export const SightingDetailPage: React.FC = () => {
  const { sightingId } = useParams<{ sightingId: string }>();
  const { isSaved, toggleSave } = useSavedCollection();
  const { playUiSound } = useSound();

  const sighting = mockSightings.find(s => s.id === sightingId) || mockSightings[0];
  const town = mockTowns.find(t => t.id === sighting.townId);
  const mediaItems = mockMediaArtifacts.filter(m => sighting.mediaIds.includes(m.id));
  const saved = isSaved(sighting.id);

  const handleToggleSave = () => {
    playUiSound('save');
    toggleSave(sighting.id, 'sighting', sighting.title);
  };

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      {/* Title Card */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                sighting.status === 'verified' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'
              }`}>
                STATUS: {sighting.status.toUpperCase()}
              </span>
              <span className="text-xs font-mono text-stone-500">
                SCORE: {sighting.credibility}% CREDIBILITY
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {sighting.title}
            </h1>
            <div className="text-xs font-mono text-stone-500 mt-1 flex flex-wrap gap-3">
              <span className="flex items-center gap-1"><Calendar size={13} /> {sighting.date}</span>
              <span className="flex items-center gap-1"><MapPin size={13} /> {town?.name} ({sighting.coordinates.x}, {sighting.coordinates.y})</span>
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
            {saved ? 'Saved in Archive' : 'Save Sighting'}
          </button>
        </div>

        {/* Witness Profile Badge */}
        <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center text-xs">
            {sighting.witnessName.charAt(0)}
          </div>
          <div>
            <div className="text-xs font-bold text-stone-900 dark:text-stone-100">
              {sighting.witnessName}
            </div>
            <div className="text-[11px] font-mono text-stone-500">
              Role / Occupation: {sighting.witnessRole}
            </div>
          </div>
        </div>
      </div>

      {/* Primary Witness Testimony */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-3">
        <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <FileText size={20} className="text-amber-600" />
          Firsthand Witness Statement
        </h3>
        <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
          {sighting.description}
        </p>
      </div>

      {/* Associated Sensor & Media Telemetry */}
      {mediaItems.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Camera size={20} className="text-amber-600" />
            Corroborating Media Artifacts ({mediaItems.length})
          </h3>
          <div className="space-y-3">
            {mediaItems.map(m => (
              <div
                key={m.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-semibold">
                      {m.type.toUpperCase()}
                    </span>
                    <h4 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100 mt-1">
                      {m.title}
                    </h4>
                  </div>
                  <Link
                    to={`/media/${m.id}`}
                    className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    View Artifact →
                  </Link>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  {m.description}
                </p>
                {m.transcript && (
                  <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-100 dark:border-stone-800 text-xs font-mono text-stone-700 dark:text-stone-300 whitespace-pre-line">
                    {m.transcript}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
