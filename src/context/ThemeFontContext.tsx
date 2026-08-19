import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeMode, FontMode } from '../types';

interface ThemeFontContextType {
  theme: ThemeMode;
  font: FontMode;
  highContrast: boolean;
  reducedMotion: boolean;
  setTheme: (t: ThemeMode) => void;
  setFont: (f: FontMode) => void;
  setHighContrast: (hc: boolean) => void;
  setReducedMotion: (rm: boolean) => void;
}

const ThemeFontContext = createContext<ThemeFontContextType | undefined>(undefined);

export const ThemeFontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('hearthline_theme');
    return (saved as ThemeMode) || 'device';
  });

  const [font, setFontState] = useState<FontMode>(() => {
    const saved = localStorage.getItem('hearthline_font');
    return (saved as FontMode) || 'hearthline';
  });

  const [highContrast, setHighContrastState] = useState<boolean>(() => {
    return localStorage.getItem('hearthline_high_contrast') === 'true';
  });

  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    return localStorage.getItem('hearthline_reduced_motion') === 'true';
  });

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    localStorage.setItem('hearthline_theme', theme);

    const applyTheme = () => {
      let isDark = false;
      if (theme === 'dark') {
        isDark = true;
      } else if (theme === 'light') {
        isDark = false;
      } else {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }

      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyTheme();

    if (theme === 'device') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => applyTheme();
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [theme]);

  // Apply font class to <body>
  useEffect(() => {
    const body = document.body;
    localStorage.setItem('hearthline_font', font);
    if (font === 'device') {
      body.classList.add('font-device');
    } else {
      body.classList.remove('font-device');
    }
  }, [font]);

  // Apply high contrast class to <body>
  useEffect(() => {
    const body = document.body;
    localStorage.setItem('hearthline_high_contrast', String(highContrast));
    if (highContrast) {
      body.classList.add('high-contrast');
    } else {
      body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  // Apply reduced motion
  useEffect(() => {
    localStorage.setItem('hearthline_reduced_motion', String(reducedMotion));
  }, [reducedMotion]);

  const setTheme = (t: ThemeMode) => setThemeState(t);
  const setFont = (f: FontMode) => setFontState(f);
  const setHighContrast = (hc: boolean) => setHighContrastState(hc);
  const setReducedMotion = (rm: boolean) => setReducedMotionState(rm);

  return (
    <ThemeFontContext.Provider
      value={{
        theme,
        font,
        highContrast,
        reducedMotion,
        setTheme,
        setFont,
        setHighContrast,
        setReducedMotion,
      }}
    >
      {children}
    </ThemeFontContext.Provider>
  );
};

export const useThemeFont = () => {
  const context = useContext(ThemeFontContext);
  if (!context) {
    throw new Error('useThemeFont must be used within a ThemeFontProvider');
  }
  return context;
};
