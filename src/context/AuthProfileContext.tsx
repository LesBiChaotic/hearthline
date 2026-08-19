import React, { createContext, useContext, useState, useEffect } from 'react';
import { VisitorAccount, VisitorAvatar } from '../types';
import { loadVisitorAccount, saveVisitorAccount } from '../utils/storage';

interface AuthProfileContextType {
  visitor: VisitorAccount | null;
  isAuthenticated: boolean;
  loginLocal: (handle: string, remember: boolean) => boolean;
  createProfile: (profileData: Partial<VisitorAccount>) => VisitorAccount;
  updateProfile: (updatedData: Partial<VisitorAccount>) => void;
  updateAvatar: (avatar: VisitorAvatar) => void;
  logout: () => void;
}

const defaultAvatar: VisitorAvatar = {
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
};

const AuthProfileContext = createContext<AuthProfileContextType | undefined>(undefined);

export const AuthProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [visitor, setVisitor] = useState<VisitorAccount | null>(() => {
    return loadVisitorAccount();
  });

  useEffect(() => {
    if (visitor) {
      saveVisitorAccount(visitor);
    }
  }, [visitor]);

  const loginLocal = (handle: string, remember: boolean): boolean => {
    const existing = loadVisitorAccount();
    if (existing && (existing.handle.toLowerCase() === handle.toLowerCase() || handle === 'demo')) {
      const updated = {
        ...existing,
        lastActive: new Date().toISOString(),
        preferences: {
          ...existing.preferences,
          rememberMe: remember
        }
      };
      setVisitor(updated);
      return true;
    }

    // If no existing match, create a quick profile
    const newVisitor: VisitorAccount = {
      id: `usr-${Date.now()}`,
      displayName: handle.charAt(0).toUpperCase() + handle.slice(1),
      handle: handle.replace(/[^a-zA-Z0-9_]/g, '').toLowerCase() || 'visitor_01',
      ageConfirmed: true,
      interests: ['Historical Cadastres', 'Roadside Folklore', 'Acoustic Anomalies'],
      folkloreCategories: ['Regional Legends', 'Boundary Markers'],
      researchStyle: 'Empirical Archival Analysis',
      avatar: defaultAvatar,
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      preferences: {
        rememberMe: remember,
        uiSound: false,
        ambientSound: false,
        volume: 0.4,
        soundTheme: 'neutral',
        theme: 'device',
        font: 'hearthline',
        highContrast: false,
        reducedMotion: false,
        storyAccess: 'spoiler-free'
      },
      storyFlags: []
    };

    setVisitor(newVisitor);
    return true;
  };

  const createProfile = (profileData: Partial<VisitorAccount>): VisitorAccount => {
    const newVisitor: VisitorAccount = {
      id: `usr-${Date.now()}`,
      displayName: profileData.displayName || 'Folklore Observer',
      handle: (profileData.handle || `visitor_${Math.floor(Math.random() * 1000)}`).toLowerCase(),
      ageConfirmed: profileData.ageConfirmed ?? true,
      pronouns: profileData.pronouns || 'they/them',
      region: profileData.region || 'North Basin',
      interests: profileData.interests || ['Folklore Mapping', 'Oral Histories'],
      folkloreCategories: profileData.folkloreCategories || ['Road Legends', 'Creature Lore'],
      researchStyle: profileData.researchStyle || 'Archival Fieldwork',
      avatar: profileData.avatar || defaultAvatar,
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      preferences: {
        rememberMe: true,
        uiSound: false,
        ambientSound: false,
        volume: 0.4,
        soundTheme: 'neutral',
        theme: 'device',
        font: 'hearthline',
        highContrast: false,
        reducedMotion: false,
        storyAccess: 'spoiler-free',
        ...(profileData.preferences || {})
      },
      storyFlags: []
    };

    setVisitor(newVisitor);
    return newVisitor;
  };

  const updateProfile = (updatedData: Partial<VisitorAccount>) => {
    setVisitor(prev => {
      if (!prev) return null;
      return {
        ...prev,
        ...updatedData,
        lastActive: new Date().toISOString()
      };
    });
  };

  const updateAvatar = (avatar: VisitorAvatar) => {
    setVisitor(prev => {
      if (!prev) return null;
      return {
        ...prev,
        avatar,
        lastActive: new Date().toISOString()
      };
    });
  };

  const logout = () => {
    localStorage.removeItem('hearthline_visitor_profile');
    setVisitor(null);
  };

  return (
    <AuthProfileContext.Provider
      value={{
        visitor,
        isAuthenticated: !!visitor,
        loginLocal,
        createProfile,
        updateProfile,
        updateAvatar,
        logout,
      }}
    >
      {children}
    </AuthProfileContext.Provider>
  );
};

export const useAuthProfile = () => {
  const context = useContext(AuthProfileContext);
  if (!context) {
    throw new Error('useAuthProfile must be used within an AuthProfileProvider');
  }
  return context;
};
