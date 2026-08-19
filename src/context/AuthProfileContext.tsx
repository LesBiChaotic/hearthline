import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  VisitorAccount,
  VisitorAvatar,
  FollowedItem,
  AccountHistoryItem,
  MilestoneItem,
  ContinueReadingState
} from '../types';
import { loadVisitorAccount, saveVisitorAccount } from '../utils/storage';

interface AuthProfileContextType {
  visitor: VisitorAccount | null;
  isAuthenticated: boolean;
  loginLocal: (handle: string, remember: boolean) => boolean;
  createProfile: (profileData: Partial<VisitorAccount>) => VisitorAccount;
  updateProfile: (updatedData: Partial<VisitorAccount>) => void;
  updateAvatar: (avatar: VisitorAvatar) => void;
  toggleFollowItem: (item: FollowedItem) => void;
  isFollowing: (type: string, id: string) => boolean;
  recordAccountHistory: (type: AccountHistoryItem['type'], title: string, description: string) => void;
  unlockMilestone: (id: string, title: string, description: string, rewardType: MilestoneItem['rewardType'], rewardValue: string) => void;
  saveContinueReading: (state: Partial<ContinueReadingState>) => void;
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

const initialMilestones: MilestoneItem[] = [
  { id: 'm-first-saved', title: 'First Legend Saved', description: 'Saved an oral folklore entry to personal research dossiers.', unlockedAt: null, rewardType: 'legacy_icon', rewardValue: 'parchment' },
  { id: 'm-first-town', title: 'First Town Followed', description: 'Followed local boundary dispatches for a regional township.', unlockedAt: null, rewardType: 'map_accent', rewardValue: 'contour-gold' },
  { id: 'm-first-fieldnote', title: 'First Field Note', description: 'Drafted an observation log in the Field Journal.', unlockedAt: null, rewardType: 'field_note_cover', rewardValue: 'linen-cloth' },
  { id: 'm-first-archive', title: 'First Archive Item Explored', description: 'Examined a historical multi-era ledger or contact sheet.', unlockedAt: null, rewardType: 'avatar_frame', rewardValue: 'stamp' },
  { id: 'm-pattern-compare', title: 'First Pattern Comparison', description: 'Analyzed cross-parish anatomical variance in Pattern Lab.', unlockedAt: null, rewardType: 'legacy_icon', rewardValue: 'brass-pin' },
  { id: 'm-five-towns', title: 'Five Towns Explored', description: 'Visited 5 distinct municipal cadastres in the Folklore Atlas.', unlockedAt: null, rewardType: 'avatar_frame', rewardValue: 'lens' }
];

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
      const updated: VisitorAccount = {
        ...existing,
        lastActive: new Date().toISOString(),
        preferences: {
          ...existing.preferences,
          rememberMe: remember
        },
        milestones: existing.milestones || initialMilestones,
        followedItems: existing.followedItems || [],
        accountHistory: existing.accountHistory || []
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
      storyFlags: [],
      followedItems: [],
      accountHistory: [
        {
          id: `hist-${Date.now()}`,
          date: new Date().toISOString().replace('T', ' ').slice(0, 16),
          type: 'joined',
          title: 'Joined Hearthline Research Station',
          description: 'Initialized local researcher workspace and private field journal.'
        }
      ],
      milestones: initialMilestones,
      continueReading: {}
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
      storyFlags: [],
      followedItems: [],
      accountHistory: [
        {
          id: `hist-${Date.now()}`,
          date: new Date().toISOString().replace('T', ' ').slice(0, 16),
          type: 'joined',
          title: 'Profile Created',
          description: 'Established folklore researcher credentials.'
        }
      ],
      milestones: initialMilestones,
      continueReading: {}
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
        // Crucial safety guarantee: Account ID and creation date are immutable
        id: prev.id,
        createdAt: prev.createdAt,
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

  const toggleFollowItem = (item: FollowedItem) => {
    setVisitor(prev => {
      if (!prev) return null;
      const current = prev.followedItems || [];
      const exists = current.some(i => i.type === item.type && i.id === item.id);
      const nextFollowed = exists
        ? current.filter(i => !(i.type === item.type && i.id === item.id))
        : [...current, item];

      // Record in history if following a new town or legend
      let nextHistory = prev.accountHistory || [];
      if (!exists) {
        nextHistory = [
          {
            id: `hist-${Date.now()}`,
            date: new Date().toISOString().replace('T', ' ').slice(0, 16),
            type: item.type === 'town' ? 'followed_town' : 'saved_legend',
            title: `Followed ${item.title}`,
            description: `Subscribed to local updates for ${item.type}: ${item.title}.`
          },
          ...nextHistory
        ];
      }

      return {
        ...prev,
        followedItems: nextFollowed,
        accountHistory: nextHistory
      };
    });
  };

  const isFollowing = (type: string, id: string): boolean => {
    if (!visitor || !visitor.followedItems) return false;
    return visitor.followedItems.some(i => i.type === type && i.id === id);
  };

  const recordAccountHistory = (type: AccountHistoryItem['type'], title: string, description: string) => {
    setVisitor(prev => {
      if (!prev) return null;
      const currentHistory = prev.accountHistory || [];
      return {
        ...prev,
        accountHistory: [
          {
            id: `hist-${Date.now()}-${Math.random()}`,
            date: new Date().toISOString().replace('T', ' ').slice(0, 16),
            type,
            title,
            description
          },
          ...currentHistory
        ]
      };
    });
  };

  const unlockMilestone = (id: string, title: string, description: string, rewardType: MilestoneItem['rewardType'], rewardValue: string) => {
    setVisitor(prev => {
      if (!prev) return null;
      const current = prev.milestones || initialMilestones;
      const updated = current.map(m => {
        if (m.id === id && !m.unlockedAt) {
          return { ...m, unlockedAt: new Date().toISOString() };
        }
        return m;
      });
      return {
        ...prev,
        milestones: updated
      };
    });
  };

  const saveContinueReading = (state: Partial<ContinueReadingState>) => {
    setVisitor(prev => {
      if (!prev) return null;
      return {
        ...prev,
        continueReading: {
          ...(prev.continueReading || {}),
          ...state
        }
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
        toggleFollowItem,
        isFollowing,
        recordAccountHistory,
        unlockMilestone,
        saveContinueReading,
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
