import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { useSound } from '../../context/SoundContext';
import { FolderTree, Plus, Bookmark, Trash2, ArrowRight } from 'lucide-react';

export const CollectionsPage: React.FC = () => {
  const { collections, createCollection, deleteCollection } = useSavedCollection();
  const { playUiSound } = useSound();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    playUiSound('save');
    createCollection(title, description);
    setShowModal(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
            RESEARCH DOSSIERS
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Curated Archival Collections
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Thematic groupings of towns, legends, creatures, sightings, and legacy media for cross-analysis.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playUiSound('open');
            setShowModal(true);
          }}
          className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Plus size={16} />
          New Collection
        </button>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {collections.map(col => (
          <div
            key={col.id}
            className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-stone-400 mb-2">
                <span>CREATED: {col.createdAt}</span>
                <span>{col.itemIds.length} ITEMS</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                {col.title}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                {col.description}
              </p>

              {/* Items List */}
              <div className="mt-4 space-y-1.5">
                {col.itemIds.map(item => (
                  <div
                    key={item.id}
                    className="p-2 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 text-xs flex items-center justify-between"
                  >
                    <span className="font-medium text-stone-800 dark:text-stone-200 truncate pr-2">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex justify-between items-center">
              <button
                type="button"
                onClick={() => {
                  playUiSound('open');
                  deleteCollection(col.id);
                }}
                className="text-xs text-stone-400 hover:text-rose-600 flex items-center gap-1"
              >
                <Trash2 size={13} /> Delete
              </button>
              <Link
                to="/saved"
                className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                Manage Saved Items <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
              Create Curated Collection
            </h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  Collection Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Sluice Gate Observations"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Thematic rationale or focus..."
                  rows={3}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600 font-sans"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-medium rounded-lg text-stone-500 hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-600 text-white shadow-sm"
                >
                  Create Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
