import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { AvatarBuilder } from '../../components/profile/AvatarBuilder';
import { VisitorAvatar } from '../../types';
import { ShieldCheck, Sparkles, Check } from 'lucide-react';

export const SignupPage: React.FC = () => {
  const { createProfile } = useAuthProfile();
  const { playUiSound } = useSound();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [handle, setHandle] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(true);
  const [pronouns, setPronouns] = useState('they/them');
  const [region, setRegion] = useState('North Basin');
  const [researchStyle, setResearchStyle] = useState('Archival & Cadastre Analysis');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Historical Cadastres',
    'Roadside Folklore'
  ]);
  const [customAvatar, setCustomAvatar] = useState<VisitorAvatar>({
    iconStyle: 'folk-seal',
    faceOrSymbol: 'lantern',
    colors: { primary: '#be895b', secondary: '#341f17', background: '#f5f0e6' },
    frame: 'circle',
    background: 'solid',
    badge: 'Field Observer',
    expression: 'observant'
  });

  const [showAvatarBuilder, setShowAvatarBuilder] = useState(false);

  const interestOptions = [
    'Historical Cadastres',
    'Roadside Folklore',
    'Acoustic & Hydrophone Anomalies',
    'Mining & Shaft Lore',
    'Oral Histories',
    'Anatomical Morphometrics',
    'Microfilm Recoveries',
    'Topographical Displacements'
  ];

  const toggleInterest = (interest: string) => {
    playUiSound('pin');
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(prev => prev.filter(i => i !== interest));
    } else {
      setSelectedInterests(prev => [...prev, interest]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handle.trim() || !displayName.trim()) return;

    playUiSound('save');
    createProfile({
      displayName,
      handle,
      ageConfirmed,
      pronouns,
      region,
      researchStyle,
      interests: selectedInterests,
      folkloreCategories: ['Regional Legends', 'Creature Taxonomy'],
      avatar: customAvatar
    });

    navigate('/home');
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100">
          Create Local Visitor Profile
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 max-w-lg mx-auto">
          Establish your contributor identity for field notes, comments, pattern comparisons, and case note theories.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-elevation space-y-6">
        {/* Core Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              placeholder="e.g. Dr. Sean Albright"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-sm outline-none focus:border-amber-600"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Handle / Callsign
            </label>
            <input
              type="text"
              value={handle}
              onChange={e => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
              placeholder="e.g. salbright_geo"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-sm font-mono outline-none focus:border-amber-600"
              required
            />
          </div>
        </div>

        {/* Pronouns & Region */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Pronouns (Optional)
            </label>
            <input
              type="text"
              value={pronouns}
              onChange={e => setPronouns(e.target.value)}
              placeholder="e.g. they/them or she/her"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-sm outline-none focus:border-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Assigned Region
            </label>
            <select
              value={region}
              onChange={e => setRegion(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-sm outline-none focus:border-amber-600"
            >
              <option value="North Basin">North Basin (Greywake / Needle Point)</option>
              <option value="Eastern Uplands">Eastern Uplands (Oakhaven / Kettle Lake)</option>
              <option value="Southwest Ridge">Southwest Ridge (Black Hollow)</option>
              <option value="Central Lowlands">Central Lowlands (Ash River / Whispering Ridge)</option>
              <option value="Mill District">Mill District (Miller's Creek)</option>
            </select>
          </div>
        </div>

        {/* Research Style */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
            Research Method Style
          </label>
          <select
            value={researchStyle}
            onChange={e => setResearchStyle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-sm outline-none focus:border-amber-600"
          >
            <option value="Archival & Cadastre Analysis">Archival & Cadastre Analysis</option>
            <option value="Direct Eyewitness Fieldwork">Direct Eyewitness Fieldwork</option>
            <option value="Acoustic & Sensor Monitoring">Acoustic & Sensor Monitoring</option>
            <option value="Oral Tradition Transcription">Oral Tradition Transcription</option>
            <option value="Linguistic Pattern Modeling">Linguistic Pattern Modeling</option>
          </select>
        </div>

        {/* Interests Pills */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
            Research Specializations & Interests
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {interestOptions.map(opt => {
              const isSelected = selectedInterests.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleInterest(opt)}
                  className={`p-2.5 rounded-xl border text-xs text-left transition-colors flex items-center justify-between ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                      : 'border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  <span>{opt}</span>
                  {isSelected && <Check size={14} className="text-amber-600" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Avatar Glyph Section */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                Visitor Archival Glyph
              </div>
              <div className="text-xs text-stone-500">
                Selected: {customAvatar.faceOrSymbol.toUpperCase()} ({customAvatar.frame})
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowAvatarBuilder(!showAvatarBuilder)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-600 hover:text-white transition-colors"
            >
              {showAvatarBuilder ? 'Close Customizer' : 'Customize Glyph'}
            </button>
          </div>

          {showAvatarBuilder && (
            <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800">
              <AvatarBuilder
                initialAvatar={customAvatar}
                onSave={avatar => {
                  setCustomAvatar(avatar);
                  setShowAvatarBuilder(false);
                }}
              />
            </div>
          )}
        </div>

        {/* Age Confirmation */}
        <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
          <label className="flex items-center gap-2.5 cursor-pointer text-xs text-stone-700 dark:text-stone-300">
            <input
              type="checkbox"
              checked={ageConfirmed}
              onChange={e => setAgeConfirmed(e.target.checked)}
              className="rounded accent-amber-600"
              required
            />
            <span>I confirm adult age verification for participating in folklore documentation.</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
        >
          <Sparkles size={16} />
          Create & Synchronize Profile
        </button>
      </form>
    </div>
  );
};
