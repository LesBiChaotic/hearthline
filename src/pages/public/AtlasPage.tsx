import React, { useState } from 'react';
import { mockTowns } from '../../mockData/towns';
import { mockLegends } from '../../mockData/legends';
import { mockSightings } from '../../mockData/sightings';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import { AtlasMap } from '../../components/atlas/AtlasMap';
import { AtlasListView } from '../../components/atlas/AtlasListView';
import { useSound } from '../../context/SoundContext';
import { Map, List, BookOpen } from 'lucide-react';

export const AtlasPage: React.FC = () => {
  const { playUiSound, setAmbientTone } = useSound();
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  React.useEffect(() => {
    setAmbientTone('wind');
    return () => setAmbientTone('none');
  }, []);

  if (viewMode === 'map') {
    return (
      <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden bg-stone-100 dark:bg-[#121714] flex flex-col">
        {/* Floating View Toggle */}
        <div className="absolute top-4 right-4 z-50 flex items-center gap-1.5 p-1 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md border border-stone-200 dark:border-stone-700 rounded-2xl shadow-elevation">
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setViewMode('map');
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              viewMode === 'map'
                ? 'bg-emerald-700 dark:bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <Map size={15} />
            <span className="hidden sm:inline">Spatial Map</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setViewMode('list');
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              viewMode === 'list'
                ? 'bg-emerald-700 dark:bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <List size={15} />
            <span className="hidden sm:inline">Accessible Index</span>
          </button>
        </div>

        {/* Full-bleed Atlas Map */}
        <div className="flex-1 w-full h-full relative">
          <AtlasMap
            towns={mockTowns}
            legends={mockLegends}
            sightings={mockSightings}
            mediaArtifacts={mockMediaArtifacts}
          />
        </div>
      </div>
    );
  }

  // Accessible List View Fallback
  return (
    <div className="py-8 px-4 sm:px-8 max-w-5xl mx-auto space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-stone-200 dark:border-stone-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold border border-amber-500/20">
              CARTOGRAPHIC REPOSITORY
            </span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100">
            Living Folklore Atlas
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-2 max-w-2xl">
            Interactive geographical concordance. Track municipal boundary markers, watergates, and verified sighting corridors.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setViewMode('map');
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors text-stone-600 dark:text-stone-400 hover:bg-white dark:hover:bg-stone-800 hover:shadow-sm"
          >
            <Map size={15} />
            Spatial Map
          </button>
          <button
            type="button"
            className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-sm border border-stone-200 dark:border-stone-700"
          >
            <List size={15} />
            Accessible Index
          </button>
        </div>
      </div>

      <AtlasListView
        towns={mockTowns}
        legends={mockLegends}
        sightings={mockSightings}
      />
    </div>
  );
};
