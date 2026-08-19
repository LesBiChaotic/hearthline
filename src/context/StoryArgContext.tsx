import React, { createContext, useContext, useState, useEffect } from 'react';
import { StoryTier, StoryAccessMode, NotificationItem } from '../types';
import { loadStoryFlags, saveStoryFlags } from '../utils/storage';
import { getEffectiveStoryTier } from '../utils/synthesisEngine';

interface StoryArgContextType {
  storyTier: StoryTier;
  storyAccessMode: StoryAccessMode;
  storyFlags: string[];
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  setStoryAccessMode: (mode: StoryAccessMode) => void;
  unlockFlag: (flag: string) => void;
  hasFlag: (flag: string) => boolean;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => void;
  resetProgression: () => void;
  isUnlocked: (requiredTier?: number, requiredFlag?: string) => boolean;
}

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-welcome',
    title: 'Welcome to Hearthline',
    message: 'Your field research station is initialized. Explore the Living Folklore Atlas and archival records.',
    timestamp: '2026-01-15 08:00',
    link: '/atlas',
    read: false,
    category: 'reply'
  },
  {
    id: 'notif-gw',
    title: 'New Sighting Verification: Greywake',
    message: 'Watergate Operator Derrick Hall submitted a verified observation near Spillway 3.',
    timestamp: '2026-01-14 21:30',
    link: '/sightings/sighting-gw-01',
    read: false,
    category: 'sighting'
  }
];

const StoryArgContext = createContext<StoryArgContextType | undefined>(undefined);

export const StoryArgProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storyFlags, setStoryFlags] = useState<string[]>(() => {
    return loadStoryFlags();
  });

  const [storyAccessMode, setStoryAccessModeState] = useState<StoryAccessMode>(() => {
    const saved = localStorage.getItem('hearthline_story_access');
    return (saved as StoryAccessMode) || 'spoiler-free';
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('hearthline_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  useEffect(() => {
    saveStoryFlags(storyFlags);
  }, [storyFlags]);

  useEffect(() => {
    localStorage.setItem('hearthline_story_access', storyAccessMode);
  }, [storyAccessMode]);

  useEffect(() => {
    localStorage.setItem('hearthline_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const storyTier = getEffectiveStoryTier(storyFlags, storyAccessMode);

  const setStoryAccessMode = (mode: StoryAccessMode) => {
    setStoryAccessModeState(mode);
  };

  const unlockFlag = (flag: string) => {
    if (!storyFlags.includes(flag)) {
      const updated = [...storyFlags, flag];
      setStoryFlags(updated);
      addNotification({
        title: 'Archival Synthesis Event',
        message: `New system correlation established: [${flag}]. Additional archive tiers accessible.`,
        link: '/pattern-lab',
        category: 'unlock'
      });
    }
  };

  const hasFlag = (flag: string) => {
    if (storyAccessMode === 'full-access') return true;
    return storyFlags.includes(flag);
  };

  const isUnlocked = (requiredTier: number = 0, requiredFlag?: string) => {
    if (storyAccessMode === 'full-access') return true;
    if (requiredFlag && !storyFlags.includes(requiredFlag)) return false;
    return storyTier >= requiredTier;
  };

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      read: false,
      ...notif
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const resetProgression = () => {
    setStoryFlags([]);
    setStoryAccessModeState('spoiler-free');
    localStorage.removeItem('hearthline_story_flags');
    localStorage.removeItem('hearthline_story_access');
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  return (
    <StoryArgContext.Provider
      value={{
        storyTier,
        storyAccessMode,
        storyFlags,
        notifications,
        unreadNotificationCount,
        setStoryAccessMode,
        unlockFlag,
        hasFlag,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
        resetProgression,
        isUnlocked,
      }}
    >
      {children}
    </StoryArgContext.Provider>
  );
};

export const useStoryArg = () => {
  const context = useContext(StoryArgContext);
  if (!context) {
    throw new Error('useStoryArg must be used within a StoryArgProvider');
  }
  return context;
};
