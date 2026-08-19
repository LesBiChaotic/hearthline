import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { ArrowLeft, Save } from 'lucide-react';

export const EditProfilePage: React.FC = () => {
  const { visitor, updateProfile } = useAuthProfile();
  const { playUiSound } = useSound();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(visitor?.displayName || '');
  const [pronouns, setPronouns] = useState(visitor?.pronouns || '');
  const [region, setRegion] = useState(visitor?.region || 'North Basin');
  const [researchStyle, setResearchStyle] = useState(visitor?.researchStyle || 'Archival Fieldwork');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playUiSound('save');
    updateProfile({
      displayName,
      pronouns,
      region,
      researchStyle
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
        <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
          Edit Local Profile Details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              Pronouns
            </label>
            <input
              type="text"
              value={pronouns}
              onChange={e => setPronouns(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1">
              Region
            </label>
            <input
              type="text"
              value={region}
              onChange={e => setRegion(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1">
              Research Style
            </label>
            <input
              type="text"
              value={researchStyle}
              onChange={e => setResearchStyle(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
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
