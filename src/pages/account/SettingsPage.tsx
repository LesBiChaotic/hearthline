import React from 'react';
import { useThemeFont } from '../../context/ThemeFontContext';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { ThemeMode, FontMode, StoryAccessMode } from '../../types';
import {
  Sun,
  Moon,
  Laptop,
  Type,
  Eye,
  Volume2,
  VolumeX,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Check
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    theme,
    font,
    highContrast,
    reducedMotion,
    setTheme,
    setFont,
    setHighContrast,
    setReducedMotion
  } = useThemeFont();

  const {
    uiSoundEnabled,
    ambientEnabled,
    volume,
    soundTheme,
    setUiSoundEnabled,
    setAmbientEnabled,
    setVolume,
    setSoundTheme,
    playUiSound
  } = useSound();

  const {
    storyAccessMode,
    setStoryAccessMode,
    storyTier,
    storyFlags,
    resetProgression
  } = useStoryArg();

  const handleThemeChange = (newTheme: ThemeMode) => {
    playUiSound('pin');
    setTheme(newTheme);
  };

  const handleFontChange = (newFont: FontMode) => {
    playUiSound('pin');
    setFont(newFont);
  };

  const handleAccessModeChange = (mode: StoryAccessMode) => {
    playUiSound('pin');
    setStoryAccessMode(mode);
  };

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          TERMINAL PREFERENCES
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Settings & Accessibility
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Configure visual themes, typography modes, procedural audio synthesis, and story access parameters.
        </p>
      </div>

      <div className="space-y-6">
        {/* Appearance & Theming */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Sun size={18} className="text-amber-600" />
            Visual Theme
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'light', label: 'Light', icon: Sun },
              { id: 'dark', label: 'Dark', icon: Moon },
              { id: 'device', label: 'Device System', icon: Laptop },
            ].map(t => {
              const Icon = t.icon;
              const isSelected = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleThemeChange(t.id as ThemeMode)}
                  className={`p-4 rounded-xl border text-center transition-all flex flex-col items-center gap-2 ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                      : 'border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  <Icon size={20} className={isSelected ? 'text-amber-600' : 'text-stone-500'} />
                  <span className="text-xs">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Typography Mode */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Type size={18} className="text-amber-600" />
            Typography Mode
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleFontChange('hearthline')}
              className={`p-4 rounded-xl border text-left transition-all ${
                font === 'hearthline'
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <div className="text-xs font-bold">Hearthline Type System (Default)</div>
              <div className="text-[11px] text-stone-500 mt-1">
                Source Sans 3 (UI) • Source Serif 4 (Lore) • IBM Plex Mono (Cadastre)
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleFontChange('device')}
              className={`p-4 rounded-xl border text-left transition-all ${
                font === 'device'
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <div className="text-xs font-bold font-sans">Device System Font</div>
              <div className="text-[11px] text-stone-500 mt-1 font-sans">
                Native OS system-ui font stack across all editorial surfaces
              </div>
            </button>
          </div>
        </div>

        {/* Accessibility Toggles */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Eye size={18} className="text-amber-600" />
            Accessibility & Motion
          </h2>
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 cursor-pointer">
              <div>
                <div className="font-semibold text-stone-900 dark:text-stone-100">High Contrast Outlines</div>
                <div className="text-stone-500 text-[11px]">Enforce high-contrast borders and text markers</div>
              </div>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={e => setHighContrast(e.target.checked)}
                className="w-4 h-4 rounded accent-amber-600"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 cursor-pointer">
              <div>
                <div className="font-semibold text-stone-900 dark:text-stone-100">Reduce Motion & Animations</div>
                <div className="text-stone-500 text-[11px]">Disable subtle anomaly pulses, pings, and view transitions</div>
              </div>
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={e => setReducedMotion(e.target.checked)}
                className="w-4 h-4 rounded accent-amber-600"
              />
            </label>
          </div>
        </div>

        {/* Sound & Audio Synthesizer */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Volume2 size={18} className="text-amber-600" />
            Procedural Audio Synthesizer
          </h2>
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 cursor-pointer">
                <div>
                  <div className="font-semibold text-stone-900 dark:text-stone-100">UI Interaction Cues</div>
                  <div className="text-stone-500 text-[11px]">Map pins, drawer sounds, puzzle chimes</div>
                </div>
                <input
                  type="checkbox"
                  checked={uiSoundEnabled}
                  onChange={e => {
                    setUiSoundEnabled(e.target.checked);
                    if (e.target.checked) playUiSound('notify');
                  }}
                  className="w-4 h-4 rounded accent-amber-600"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 cursor-pointer">
                <div>
                  <div className="font-semibold text-stone-900 dark:text-stone-100">Ambient Room Tone</div>
                  <div className="text-stone-500 text-[11px]">Subtle wind, archive HVAC, CRT hum</div>
                </div>
                <input
                  type="checkbox"
                  checked={ambientEnabled}
                  onChange={e => setAmbientEnabled(e.target.checked)}
                  className="w-4 h-4 rounded accent-amber-600"
                />
              </label>
            </div>

            <div>
              <div className="flex justify-between text-stone-500 mb-1">
                <span>Master Synthesizer Volume</span>
                <span className="font-mono">{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={e => setVolume(parseFloat(e.target.value))}
                className="w-full accent-amber-600"
              />
            </div>
          </div>
        </div>

        {/* Story Access Mode */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <ShieldCheck size={18} className="text-amber-600" />
            Story Access & ARG Progression Mode
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {[
              {
                id: 'spoiler-free',
                title: 'Spoiler-Free (Canonical)',
                desc: 'Strict narrative progression. Clues and archives unlock through solving real puzzles.'
              },
              {
                id: 'lore-preview',
                title: 'Lore Preview',
                desc: 'Unlocks mid-tier archives and early Pattern Lab modules for background research.'
              },
              {
                id: 'full-access',
                title: 'Full Access (Inspector)',
                desc: 'Bypasses all progression locks without marking puzzles as solved.'
              }
            ].map(m => {
              const isSelected = storyAccessMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleAccessModeChange(m.id as StoryAccessMode)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-semibold shadow-sm'
                      : 'border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  <div className="font-bold">{m.title}</div>
                  <div className="text-[11px] text-stone-500 mt-1 leading-relaxed">{m.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset Station Progression */}
        <div className="p-6 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif font-bold text-rose-950 dark:text-rose-200 text-sm">
              Reset Local Archival Progression
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Clear all solved puzzle flags, synthesis results, and restore Tier 0 state.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playUiSound('fail');
              resetProgression();
            }}
            className="px-4 py-2 rounded-xl bg-rose-800 hover:bg-rose-700 text-white font-semibold text-xs shadow-sm self-start sm:self-auto"
          >
            Reset Progression
          </button>
        </div>
      </div>
    </div>
  );
};
