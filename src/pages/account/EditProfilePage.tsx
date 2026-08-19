import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { ArrowLeft, Save, Plus, X } from 'lucide-react';

export const EditProfilePage: React.FC = () => {
  const { visitor, updateProfile } = useAuthProfile();
  const { playUiSound } = useSound();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(visitor?.displayName || '');
  const [handle, setHandle] = useState(visitor?.handle || '');
  const [pronouns, setPronouns] = useState(visitor?.pronouns || '');
  const [region, setRegion] = useState(visitor?.region || 'North Basin');
  const [researchStyle, setResearchStyle] = useState(visitor?.researchStyle || 'Archival Fieldwork');
  const [interests, setInterests] = useState<string[]>(visitor?.interests || ['Oral Folklore', 'Boundary Markers']);
  const [newInterest, setNewInterest] = useState('');
  const [folkloreCategories, setFolkloreCategories] = useState<string[]>(visitor?.folkloreCategories || ['Road Legends', 'Creature Lore']);

  const availableCategories = [
    'Road Legends', 'Water Stories', 'Mine & Subterranean', 'Orchard & Forest',
    'Auditory Phenomena', 'Cadastre Disputes', 'Prehistoric Cairns', 'Canal Flights'
  ];

  const handleAddInterest = () => {
    if (!newInterest.trim()) return;
    if (!interests.includes(newInterest.trim())) {
      setInterests([...interests, newInterest.trim()]);
    }
    setNewInterest('');
  };

  const handleRemoveInterest = (item: string) => {
    setInterests(interests.filter(i => i !== item));
  };

  const toggleCategory = (cat: string) => {
    playUiSound('pin');
    setFolkloreCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playUiSound('save');

    // Safe in-place patch
    updateProfile({
      displayName,
      handle: handle.toLowerCase().replace(/[^a-z0-9_]/g, '') || (visitor?.handle || 'visitor'),
      pronouns,
      region,
      researchStyle,
      interests,
      folkloreCategories
    });
    navigate('/profile');
  };

  return (
    <div className="py-8 px-4 max-w-2xl mx-auto space-y-6">
      <Link
        to="/profile"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Profile
      </Link>

      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-elevation space-y-6">
        <div>
          <div className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400 font-bold">
            RESEARCHER CREDENTIALS
          </div>
          <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-0.5">
            Edit Researcher Profile
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Update your public persona, research categories, and regional affiliations. Your Account ID remains permanent.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1">
                Handle / Call-Sign
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-stone-400 text-xs">@</span>
                <input
                  type="text"
                  value={handle}
                  onChange={e => setHandle(e.target.value)}
                  className="w-full pl-7 pr-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600 font-mono"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1">
                Pronouns
              </label>
              <input
                type="text"
                value={pronouns}
                onChange={e => setPronouns(e.target.value)}
                placeholder="e.g. they/them, she/her, he/him"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1">
                Field Region / Parish
              </label>
              <input
                type="text"
                value={region}
                onChange={e => setRegion(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1">
              Research Methodology / Style
            </label>
            <input
              type="text"
              value={researchStyle}
              onChange={e => setResearchStyle(e.target.value)}
              placeholder="e.g. Archival Fieldwork, Acoustic Analysis, Skeptical Debunking"
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
            />
          </div>

          {/* Folklore Categories selection */}
          <div className="space-y-1.5 pt-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              Primary Folklore Categories
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableCategories.map(cat => {
                const isSelected = folkloreCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      isSelected
                        ? 'border-amber-600 bg-amber-600 text-white font-bold'
                        : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Field Specialization Tags */}
          <div className="space-y-1.5 pt-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              Custom Field Specialization Tags
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newInterest}
                onChange={e => setNewInterest(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddInterest();
                  }
                }}
                placeholder="Add tag (e.g. Sluice Gates, Peat Moors)..."
                className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
              />
              <button
                type="button"
                onClick={handleAddInterest}
                className="px-3.5 py-2 rounded-xl bg-stone-200 dark:bg-stone-800 text-xs font-semibold hover:bg-stone-300 dark:hover:bg-stone-700 flex items-center gap-1"
              >
                <Plus size={14} /> Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {interests.map(item => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                >
                  #{item}
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(item)}
                    className="p-0.5 hover:text-rose-500"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-stone-200 dark:border-stone-800">
            <Link
              to="/profile"
              className="px-4 py-2 rounded-xl text-xs font-medium text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm flex items-center gap-1.5"
            >
              <Save size={14} /> Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
