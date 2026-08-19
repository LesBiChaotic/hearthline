import React, { useState } from 'react';
import { mockTowns } from '../../mockData/towns';
import { mockLegends } from '../../mockData/legends';
import { mockSightings } from '../../mockData/sightings';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import { AtlasMap } from '../../components/atlas/AtlasMap';
import { AtlasListView } from '../../components/atlas/AtlasListView';
import { useSound } from '../../context/SoundContext';
import { Map, List, Layers, Filter, Compass } from 'lucide-react';

export const AtlasPage: React.FC = () => {
  const { playUiSound, setAmbientTone } = useSound();
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  React.useEffect(() => {
    setAmbientTone('wind');
    return () => setAmbientTone('none');
  }, []);

  return (
    <div className="py-6 px-4 max-w-7xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold">
              CARTOGRAPHIC REPOSITORY
            </span>
            <span className="text-xs font-mono text-stone-500">8 MUNICIPAL CADASTRES</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Living Folklore Atlas
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Interactive geographical concordance. Track municipal boundary markers, watergates, and verified sighting corridors.
          </p>
        </div>

        {/* View Mode Toggle (Map vs Accessible List) */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setViewMode('map');
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              viewMode === 'map'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <Map size={15} />
            Spatial Map View
          </button>
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setViewMode('list');
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              viewMode === 'list'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            <List size={15} />
            Accessible List View
          </button>
        </div>
      </div>

      {/* Main View Area */}
      {viewMode === 'map' ? (
        <AtlasMap
          towns={mockTowns}
          legends={mockLegends}
          sightings={mockSightings}
          mediaArtifacts={mockMediaArtifacts}
        />
      ) : (
        <AtlasListView
          towns={mockTowns}
          legends={mockLegends}
          sightings={mockSightings}
        />
      )}
    </div>
  );
};
