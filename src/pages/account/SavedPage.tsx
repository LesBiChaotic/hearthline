import React from 'react';
import { Link } from 'react-router-dom';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { mockLegends } from '../../mockData/legends';
import { mockTowns } from '../../mockData/towns';
import { mockSightings } from '../../mockData/sightings';
import { mockCreatures } from '../../mockData/creatures';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import { Bookmark, Trash2, ArrowRight, FolderTree } from 'lucide-react';

export const SavedPage: React.FC = () => {
  const { savedItemIds, toggleSave, collections } = useSavedCollection();

  // Resolve all saved items
  const savedItems = savedItemIds.map(id => {
    const legend = mockLegends.find(l => l.id === id);
    if (legend) return { id, title: legend.title, type: 'Legend', link: `/legends/${id}` };

    const town = mockTowns.find(t => t.id === id);
    if (town) return { id, title: town.name, type: 'Town', link: `/atlas/town/${id}` };

    const creature = mockCreatures.find(c => c.id === id);
    if (creature) return { id, title: creature.name, type: 'Creature', link: `/creatures/${id}` };

    const sighting = mockSightings.find(s => s.id === id);
    if (sighting) return { id, title: sighting.title, type: 'Sighting', link: `/sightings/${id}` };

    const media = mockMediaArtifacts.find(m => m.id === id);
    if (media) return { id, title: media.title, type: 'Media', link: `/media/${id}` };

    return { id, title: `Saved Item (${id})`, type: 'Archive', link: '#' };
  });

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
            BOOKMARKS
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Saved Archival Records
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Pinned towns, folklore entries, sightings, and media artifacts saved to your station.
          </p>
        </div>

        <Link
          to="/collections"
          className="px-3.5 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-xs font-semibold flex items-center gap-1.5"
        >
          <FolderTree size={15} /> Manage Dossiers
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {savedItems.map(item => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-semibold">
                {item.type}
              </span>
              <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100 mt-1">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleSave(item.id, item.type, item.title)}
                className="p-2 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                title="Remove from saved"
              >
                <Trash2 size={16} />
              </button>
              <Link
                to={item.link}
                className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors text-stone-700 dark:text-stone-300"
              >
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}

        {savedItems.length === 0 && (
          <div className="sm:col-span-2 p-12 text-center text-xs font-mono text-stone-400 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800">
            No saved entries yet. Click "Save" on any town, folklore legend, or sighting report.
          </div>
        )}
      </div>
    </div>
  );
};
