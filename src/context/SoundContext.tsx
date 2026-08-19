import React, { createContext, useContext, useState, useEffect } from 'react';
import { audioEngine } from '../utils/audioNodes';

interface SoundContextType {
  uiSoundEnabled: boolean;
  ambientEnabled: boolean;
  volume: number;
  soundTheme: 'neutral' | 'field-recorder' | 'archive-tape' | 'subtle-low';
  setUiSoundEnabled: (enabled: boolean) => void;
  setAmbientEnabled: (enabled: boolean) => void;
  setVolume: (vol: number) => void;
  setSoundTheme: (theme: 'neutral' | 'field-recorder' | 'archive-tape' | 'subtle-low') => void;
  playUiSound: (type: 'pin' | 'save' | 'comment' | 'open' | 'drawer' | 'success' | 'fail' | 'notify') => void;
  setAmbientTone: (theme: 'quiet' | 'wind' | 'archive' | 'crt' | 'lantern' | 'patternLab' | 'none') => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Off by default as required by specification!
  const [uiSoundEnabled, setUiSoundEnabledState] = useState<boolean>(() => {
    return localStorage.getItem('hearthline_ui_sound') === 'true';
  });

  const [ambientEnabled, setAmbientEnabledState] = useState<boolean>(() => {
    return localStorage.getItem('hearthline_ambient_sound') === 'true';
  });

  const [volume, setVolumeState] = useState<number>(() => {
    const saved = localStorage.getItem('hearthline_volume');
    return saved ? parseFloat(saved) : 0.4;
  });

  const [soundTheme, setSoundThemeState] = useState<'neutral' | 'field-recorder' | 'archive-tape' | 'subtle-low'>(() => {
    const saved = localStorage.getItem('hearthline_sound_theme');
    return (saved as any) || 'neutral';
  });

  useEffect(() => {
    audioEngine.init(uiSoundEnabled, ambientEnabled, volume);
    localStorage.setItem('hearthline_ui_sound', String(uiSoundEnabled));
    localStorage.setItem('hearthline_ambient_sound', String(ambientEnabled));
    localStorage.setItem('hearthline_volume', String(volume));
    localStorage.setItem('hearthline_sound_theme', soundTheme);
  }, [uiSoundEnabled, ambientEnabled, volume, soundTheme]);

  const setUiSoundEnabled = (enabled: boolean) => {
    setUiSoundEnabledState(enabled);
  };

  const setAmbientEnabled = (enabled: boolean) => {
    setAmbientEnabledState(enabled);
    if (!enabled) {
      audioEngine.stopAmbient();
    }
  };

  const setVolume = (vol: number) => {
    setVolumeState(vol);
    audioEngine.setVolume(vol);
  };

  const setSoundTheme = (theme: 'neutral' | 'field-recorder' | 'archive-tape' | 'subtle-low') => {
    setSoundThemeState(theme);
  };

  const playUiSound = (type: 'pin' | 'save' | 'comment' | 'open' | 'drawer' | 'success' | 'fail' | 'notify') => {
    if (uiSoundEnabled) {
      audioEngine.playUiSound(type);
    }
  };

  const setAmbientTone = (theme: 'quiet' | 'wind' | 'archive' | 'crt' | 'lantern' | 'patternLab' | 'none') => {
    if (ambientEnabled) {
      audioEngine.setAmbient(theme);
    }
  };

  return (
    <SoundContext.Provider
      value={{
        uiSoundEnabled,
        ambientEnabled,
        volume,
        soundTheme,
        setUiSoundEnabled,
        setAmbientEnabled,
        setVolume,
        setSoundTheme,
        playUiSound,
        setAmbientTone,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
};
