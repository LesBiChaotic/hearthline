import React, { useState } from 'react';
import { VisitorAvatar } from '../../types';
import { AvatarIcon } from './AvatarIcon';
import { useSound } from '../../context/SoundContext';
import { Check, Sparkles } from 'lucide-react';

interface AvatarBuilderProps {
  initialAvatar?: VisitorAvatar;
  onSave: (avatar: VisitorAvatar) => void;
  onCancel?: () => void;
}

export const AvatarBuilder: React.FC<AvatarBuilderProps> = ({
  initialAvatar,
  onSave,
  onCancel
}) => {
  const { playUiSound } = useSound();

  const [avatar, setAvatar] = useState<VisitorAvatar>(initialAvatar || {
    iconStyle: 'folk-seal',
    faceOrSymbol: 'lantern',
    colors: {
      primary: '#be895b',
      secondary: '#341f17',
      background: '#f5f0e6'
    },
    frame: 'circle',
    background: 'solid',
    badge: 'Field Observer',
    expression: 'observant'
  });

  const symbols = [
    { id: 'lantern', label: 'Lantern' },
    { id: 'compass', label: 'Surveyor Compass' },
    { id: 'eye', label: 'Observation Eye' },
    { id: 'key', label: 'Turn-Key' },
    { id: 'feather', label: 'Archive Quill' },
    { id: 'radio', label: 'Acoustic Wave' },
    { id: 'folk-seal', label: 'Cadastre Seal' }
  ];

  const frames = [
    { id: 'circle', label: 'Classic Circle' },
    { id: 'square', label: 'Archive Plate' },
    { id: 'shield', label: 'Surveyor Shield' }
  ];

  const colorPresets = [
    { name: 'Hearth Tallow', primary: '#be895b', secondary: '#341f17', background: '#f5f0e6' },
    { name: 'Greywake Mist', primary: '#768692', secondary: '#1c242b', background: '#e9ecef' },
    { name: 'Shaft Anthracite', primary: '#8b2626', secondary: '#121417', background: '#e5e5e8' },
    { name: 'Pine Needle', primary: '#2d6a4f', secondary: '#081c15', background: '#d8f3dc' },
    { name: 'Old Parchment', primary: '#cda47b', secondary: '#603d2f', background: '#fbf9f5' }
  ];

  const expressions = [
    { id: 'observant', label: 'Observant' },
    { id: 'scholarly', label: 'Scholarly' },
    { id: 'curious', label: 'Curious' },
    { id: 'wary', label: 'Wary' }
  ];

  const handleSave = () => {
    playUiSound('save');
    onSave(avatar);
  };

  return (
    <div className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-6 max-w-2xl mx-auto shadow-elevation">
      <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-stone-200 dark:border-stone-800">
        <div className="flex flex-col items-center">
          <AvatarIcon avatar={avatar} size={96} className="shadow-md" />
          <span className="mt-2 text-xs font-mono text-stone-500 uppercase tracking-widest">
            {avatar.badge}
          </span>
        </div>
        <div>
          <h3 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Sparkles size={20} className="text-amber-600 dark:text-amber-400" />
            Visitor Glyph Generator
          </h3>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Customize your archival identity marker. This glyph serves as your signature across all local field notes, comments, and atlas entries.
          </p>
        </div>
      </div>

      <div className="space-y-6 pt-6">
        {/* Symbol Selection */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
            Research Symbol
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {symbols.map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  playUiSound('pin');
                  setAvatar({ ...avatar, faceOrSymbol: s.id });
                }}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all text-left ${
                  avatar.faceOrSymbol === s.id
                    ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                    : 'border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Color Presets */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
            Archival Color Palette
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {colorPresets.map(c => (
              <button
                key={c.name}
                type="button"
                onClick={() => {
                  playUiSound('pin');
                  setAvatar({
                    ...avatar,
                    colors: { primary: c.primary, secondary: c.secondary, background: c.background }
                  });
                }}
                className={`flex items-center gap-3 p-2 rounded-lg border text-left text-xs ${
                  avatar.colors.primary === c.primary
                    ? 'border-amber-600 bg-amber-50/50 dark:bg-amber-950/20'
                    : 'border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <div className="flex -space-x-1">
                  <span className="w-4 h-4 rounded-full border border-white dark:border-stone-900" style={{ backgroundColor: c.primary }} />
                  <span className="w-4 h-4 rounded-full border border-white dark:border-stone-900" style={{ backgroundColor: c.secondary }} />
                  <span className="w-4 h-4 rounded-full border border-white dark:border-stone-900" style={{ backgroundColor: c.background }} />
                </div>
                <span className="font-medium text-stone-800 dark:text-stone-200 truncate">{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Frame Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
              Border Frame
            </label>
            <div className="flex gap-2">
              {frames.map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    playUiSound('pin');
                    setAvatar({ ...avatar, frame: f.id as any });
                  }}
                  className={`flex-1 px-3 py-2 text-xs rounded-lg border text-center font-medium ${
                    avatar.frame === f.id
                      ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                      : 'border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
              Research Posture
            </label>
            <select
              value={avatar.expression}
              onChange={e => setAvatar({ ...avatar, expression: e.target.value as any })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100"
            >
              {expressions.map(exp => (
                <option key={exp.id} value={exp.id}>{exp.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-stone-200 dark:border-stone-800">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium rounded-lg text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          onClick={handleSave}
          className="px-5 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-600 text-white flex items-center gap-2 shadow-sm transition-colors"
        >
          <Check size={16} />
          Save Local Glyph
        </button>
      </div>
    </div>
  );
};
