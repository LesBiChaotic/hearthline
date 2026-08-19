import React, { useState, useEffect } from 'react';
import { FieldNote } from '../../types';
import { mockTowns } from '../../mockData/towns';
import { mockLegends } from '../../mockData/legends';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { getDB } from '../../utils/storage';
import {
  FileEdit,
  Plus,
  Save,
  Trash2,
  Lock,
  Globe,
  MapPin,
  BookOpen,
  Check,
  FolderKanban
} from 'lucide-react';

const initialNotes: FieldNote[] = [
  {
    id: 'fn-01',
    title: 'Acoustic Pulse Measurements on Sluice Catwalk',
    body: 'Checked the hydrophone logs against the 21:00 curfew bell in Greywake. The five-stroke cadence does not attenuate in cold weather. Plotted against the 1888 triangulation line: the signal appears to originate 40 meters beneath the riverbed gravel.',
    linkedTownId: 'greywake',
    linkedLegendId: 'legend-sluice-bell',
    tags: ['hydrophone', 'greywake', 'acoustic-pulse'],
    date: '2026-01-18 10:20',
    isPrivate: true,
    evidenceLinks: ['media-gw-audio-01'],
    authorHandle: 'local_observer'
  }
];

export const FieldNotesPage: React.FC = () => {
  const { visitor } = useAuthProfile();
  const { playUiSound } = useSound();

  const [notes, setNotes] = useState<FieldNote[]>(() => {
    const saved = localStorage.getItem('hearthline_field_notes');
    return saved ? JSON.parse(saved) : initialNotes;
  });

  const [selectedNote, setSelectedNote] = useState<FieldNote | null>(notes[0] || null);
  const [isEditing, setIsEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string>('');

  // Form states for active note
  const [title, setTitle] = useState(selectedNote?.title || '');
  const [body, setBody] = useState(selectedNote?.body || '');
  const [linkedTownId, setLinkedTownId] = useState(selectedNote?.linkedTownId || '');
  const [linkedLegendId, setLinkedLegendId] = useState(selectedNote?.linkedLegendId || '');
  const [isPrivate, setIsPrivate] = useState(selectedNote?.isPrivate ?? true);
  const [tagInput, setTagInput] = useState(selectedNote?.tags.join(', ') || '');

  useEffect(() => {
    localStorage.setItem('hearthline_field_notes', JSON.stringify(notes));
  }, [notes]);

  const handleSelectNote = (note: FieldNote) => {
    playUiSound('pin');
    setSelectedNote(note);
    setTitle(note.title);
    setBody(note.body);
    setLinkedTownId(note.linkedTownId || '');
    setLinkedLegendId(note.linkedLegendId || '');
    setIsPrivate(note.isPrivate);
    setTagInput(note.tags.join(', '));
    setIsEditing(false);
  };

  const handleNewNote = () => {
    playUiSound('open');
    const newNote: FieldNote = {
      id: `fn-${Date.now()}`,
      title: 'Untitled Field Observation',
      body: '',
      linkedTownId: 'greywake',
      tags: ['field-note'],
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      isPrivate: true,
      evidenceLinks: [],
      authorHandle: visitor?.handle || 'local_observer'
    };

    setNotes([newNote, ...notes]);
    setSelectedNote(newNote);
    setTitle(newNote.title);
    setBody('');
    setLinkedTownId('greywake');
    setLinkedLegendId('');
    setIsPrivate(true);
    setTagInput('field-note');
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!selectedNote) return;
    playUiSound('save');

    const updatedNote: FieldNote = {
      ...selectedNote,
      title: title.trim() || 'Untitled Field Note',
      body,
      linkedTownId: linkedTownId || undefined,
      linkedLegendId: linkedLegendId || undefined,
      isPrivate,
      tags: tagInput.split(',').map(t => t.trim().toLowerCase()).filter(Boolean),
      date: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setNotes(prev => prev.map(n => (n.id === updatedNote.id ? updatedNote : n)));
    setSelectedNote(updatedNote);
    setSaveStatus('Autosaved to Local Station');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  const handleDelete = () => {
    if (!selectedNote) return;
    playUiSound('open');
    const remaining = notes.filter(n => n.id !== selectedNote.id);
    setNotes(remaining);
    setSelectedNote(remaining[0] || null);
    if (remaining[0]) {
      handleSelectNote(remaining[0]);
    }
  };

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-bold">
            LOCAL FIELD JOURNAL
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Personal Research Field Notes
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Record confidential field observations, acoustic measurements, and draft hypotheses on your local station.
          </p>
        </div>

        <button
          type="button"
          onClick={handleNewNote}
          className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Plus size={16} />
          New Field Note
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Notes List */}
        <div className="space-y-2">
          <label className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-2">
            Journal Entries ({notes.length})
          </label>
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {notes.map(n => {
              const isSelected = selectedNote?.id === n.id;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => handleSelectNote(n)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                      : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-stone-400 mb-1">
                    <span>{n.date.split(' ')[0]}</span>
                    {n.isPrivate ? <Lock size={12} /> : <Globe size={12} />}
                  </div>
                  <div className="text-xs font-bold truncate">{n.title}</div>
                  <div className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                    {n.body || 'No description recorded.'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Note Editor / Reader */}
        <div className="md:col-span-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle flex flex-col justify-between space-y-4 min-h-[500px]">
          {selectedNote ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4 border-b border-stone-100 dark:border-stone-800 pb-3">
                <input
                  type="text"
                  value={title}
                  onChange={e => {
                    setTitle(e.target.value);
                    handleSave();
                  }}
                  placeholder="Note Title..."
                  className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 bg-transparent border-none outline-none w-full"
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    title="Delete Entry"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                  >
                    <Save size={14} />
                    Save
                  </button>
                </div>
              </div>

              {/* Linked Metadata Pickers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-stone-500 font-mono text-[10px] uppercase mb-1">
                    Linked Township
                  </label>
                  <select
                    value={linkedTownId}
                    onChange={e => {
                      setLinkedTownId(e.target.value);
                      handleSave();
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100"
                  >
                    <option value="">None Selected</option>
                    {mockTowns.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-stone-500 font-mono text-[10px] uppercase mb-1">
                    Linked Folklore Legend
                  </label>
                  <select
                    value={linkedLegendId}
                    onChange={e => {
                      setLinkedLegendId(e.target.value);
                      handleSave();
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100"
                  >
                    <option value="">None Selected</option>
                    {mockLegends.map(l => (
                      <option key={l.id} value={l.id}>{l.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Note Content Textarea */}
              <textarea
                value={body}
                onChange={e => {
                  setBody(e.target.value);
                  handleSave();
                }}
                placeholder="Write your empirical research observations, coordinates, witness notes, or acoustic timestamps..."
                rows={12}
                className="w-full p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-xs sm:text-sm font-sans outline-none focus:border-amber-600 leading-relaxed"
              />

              {/* Tags Input */}
              <div>
                <label className="block text-stone-500 font-mono text-[10px] uppercase mb-1">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={tagInput}
                  onChange={e => {
                    setTagInput(e.target.value);
                    handleSave();
                  }}
                  placeholder="e.g. hydrophone, watergate, high-collar"
                  className="w-full px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-xs"
                />
              </div>

              {saveStatus && (
                <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <Check size={12} /> {saveStatus}
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-xs font-mono text-stone-400">
              Select or create a field journal entry.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
