import React, { useState } from 'react';
import { EvidenceItem } from '../../types';
import { useSound } from '../../context/SoundContext';
import { Bookmark, Plus, Trash2, Tag, ArrowRight } from 'lucide-react';

const initialEvidence: EvidenceItem[] = [
  {
    id: 'ev-01',
    title: '1874 Greywake Sluice Catwalk Ledger',
    category: 'Legends',
    sourceRoute: '/media/media-gw-scan-01',
    notes: 'Earliest written mention of The High-Coat on watergate catwalk. Timber scaler Heinrich Vane noted four brass pins on collar.',
    dateAdded: '2026-01-15',
    connectedNodes: ['node-collar-throat', 'legend-man-folded-collar']
  },
  {
    id: 'ev-02',
    title: 'Shaft 4 Thermal Frame (Delta T = 0.0°C)',
    category: 'Images',
    sourceRoute: '/media/media-bh-photo-01',
    notes: 'Target matches ambient temperature (11.8°C). Absence of thermal dissipation in cranial or thoracic regions.',
    dateAdded: '2026-01-16',
    connectedNodes: ['node-torso', 'creature-hollow-man']
  },
  {
    id: 'ev-03',
    title: 'Thaddeus Moore 1899 Cadastre Note',
    category: 'Founders',
    sourceRoute: '/archive/founders',
    notes: 'Direct confirmation that agreement between parishes generates physical stride.',
    dateAdded: '2026-01-17',
    connectedNodes: ['node-limbs']
  }
];

export const CaseNotesEvidencePage: React.FC = () => {
  const { playUiSound } = useSound();
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(() => {
    const saved = localStorage.getItem('hearthline_evidence_items');
    return saved ? JSON.parse(saved) : initialEvidence;
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<any>('Legends');
  const [newNotes, setNewNotes] = useState('');

  const categories = [
    'People', 'Towns', 'Legends', 'Anatomy', 'Images', 'Language', 'Moderation', 'Founders', 'Synthesis', 'Unresolved'
  ];

  const handleAddEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    playUiSound('save');

    const item: EvidenceItem = {
      id: `ev-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      sourceRoute: '/case-notes',
      notes: newNotes,
      dateAdded: new Date().toISOString().slice(0, 10),
      connectedNodes: []
    };

    const updated = [item, ...evidenceList];
    setEvidenceList(updated);
    localStorage.setItem('hearthline_evidence_items', JSON.stringify(updated));
    setShowAddModal(false);
    setNewTitle('');
    setNewNotes('');
  };

  const handleDelete = (id: string) => {
    playUiSound('open');
    const updated = evidenceList.filter(e => e.id !== id);
    setEvidenceList(updated);
    localStorage.setItem('hearthline_evidence_items', JSON.stringify(updated));
  };

  const filtered = evidenceList.filter(e => {
    if (selectedCategory === 'all') return true;
    return e.category === selectedCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-amber-700 text-white'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
            }`}
          >
            All ({evidenceList.length})
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-amber-700 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-3.5 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm self-start sm:self-auto"
        >
          <Plus size={15} /> Pin Custom Evidence
        </button>
      </div>

      {/* Evidence Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(ev => (
          <div
            key={ev.id}
            className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono text-stone-400 mb-1">
                <span className="font-bold text-amber-700 dark:text-amber-400 uppercase">
                  {ev.category}
                </span>
                <span>{ev.dateAdded}</span>
              </div>

              <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                {ev.title}
              </h3>

              <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
                {ev.notes}
              </p>
            </div>

            <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex justify-between items-center text-xs">
              <span className="font-mono text-[10px] text-stone-400">
                {ev.connectedNodes.length} Links
              </span>
              <button
                type="button"
                onClick={() => handleDelete(ev.id)}
                className="text-stone-400 hover:text-rose-600 p-1"
                title="Unpin evidence"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
              Pin New Case Evidence
            </h3>
            <form onSubmit={handleAddEvidence} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-stone-500 mb-1">Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Sluice Gate Catwalk Cadence"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-500 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-500 mb-1">Empirical Notes</label>
                <textarea
                  value={newNotes}
                  onChange={e => setNewNotes(e.target.value)}
                  placeholder="Record key observations, coordinates, or contradictions..."
                  rows={4}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none font-sans"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium rounded-lg text-stone-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold rounded-lg bg-amber-700 text-white shadow-sm"
                >
                  Pin Evidence
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
