import React, { createContext, useContext, useState, useEffect } from 'react';
import { StoryTier, StoryAccessMode, StoryEnding, NotificationItem } from '../types';
import { mockPuzzles } from '../mockData/puzzleData';

interface FinalTelemetry {
  convergenceRate: string;
  anatomicalConsistency: string;
  facialConsistency: string;
  newReportsCount: number;
  reportsContradicting: number;
  lastCommunityPost: string;
  lastReply: string;
}

interface StoryArgContextType {
  storyTier: StoryTier;
  storyAccessMode: StoryAccessMode;
  storyFlags: string[];
  solvedPuzzles: string[];
  activeEnding: StoryEnding;
  finalTelemetry: FinalTelemetry;
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  setStoryTier: (tier: StoryTier) => void;
  setStoryAccessMode: (mode: StoryAccessMode) => void;
  addStoryFlag: (flag: string) => void;
  solvePuzzle: (puzzleId: string) => boolean;
  resolveEnding: (ending: StoryEnding) => void;
  isUnlocked: (requiredTier: number, requiredFlag?: string) => boolean;
  getEffectiveStoryTier: () => StoryTier;
  addNotification: (notification: Omit<NotificationItem, 'id' | 'read' | 'timestamp'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetProgression: () => void;
}

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-welcome',
    title: 'Welcome to Hearthline Research Station',
    message: 'Your local researcher profile and observation journal are initialized. Explore the 8 township cadastres on the Atlas map.',
    timestamp: '2026-08-19 07:45',
    link: '/atlas',
    read: false,
    category: 'story'
  }
];

const StoryArgContext = createContext<StoryArgContextType | undefined>(undefined);

export const StoryArgProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storyTier, setStoryTierState] = useState<StoryTier>(() => {
    const saved = localStorage.getItem('hearthline_story_tier');
    return saved ? (parseInt(saved, 10) as StoryTier) : 0;
  });

  const [storyAccessMode, setStoryAccessModeState] = useState<StoryAccessMode>(() => {
    const saved = localStorage.getItem('hearthline_story_access_mode');
    return (saved as StoryAccessMode) || 'spoiler-free';
  });

  const [storyFlags, setStoryFlags] = useState<string[]>(() => {
    const saved = localStorage.getItem('hearthline_story_flags');
    return saved ? JSON.parse(saved) : [];
  });

  const [solvedPuzzles, setSolvedPuzzles] = useState<string[]>(() => {
    const saved = localStorage.getItem('hearthline_solved_puzzles');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeEnding, setActiveEnding] = useState<StoryEnding>(() => {
    const saved = localStorage.getItem('hearthline_active_ending');
    return (saved as StoryEnding) || 'NONE';
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('hearthline_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  useEffect(() => {
    localStorage.setItem('hearthline_story_tier', storyTier.toString());
  }, [storyTier]);

  useEffect(() => {
    localStorage.setItem('hearthline_story_access_mode', storyAccessMode);
  }, [storyAccessMode]);

  useEffect(() => {
    localStorage.setItem('hearthline_story_flags', JSON.stringify(storyFlags));
  }, [storyFlags]);

  useEffect(() => {
    localStorage.setItem('hearthline_solved_puzzles', JSON.stringify(solvedPuzzles));
  }, [solvedPuzzles]);

  useEffect(() => {
    localStorage.setItem('hearthline_active_ending', activeEnding);
  }, [activeEnding]);

  useEffect(() => {
    localStorage.setItem('hearthline_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const setStoryTier = (tier: StoryTier) => {
    setStoryTierState(tier);
  };

  const setStoryAccessMode = (mode: StoryAccessMode) => {
    setStoryAccessModeState(mode);
  };

  const addStoryFlag = (flag: string) => {
    if (!storyFlags.includes(flag)) {
      setStoryFlags(prev => [...prev, flag]);
    }
  };

  const getEffectiveStoryTier = (): StoryTier => {
    if (storyAccessMode === 'full-access') return 8;
    if (storyAccessMode === 'lore-preview') return Math.max(storyTier, 4) as StoryTier;
    return storyTier;
  };

  const isUnlocked = (requiredTier: number, requiredFlag?: string): boolean => {
    const effectiveTier = getEffectiveStoryTier();
    if (effectiveTier >= 8) return true;
    if (effectiveTier < requiredTier) return false;
    if (requiredFlag && !storyFlags.includes(requiredFlag)) return false;
    return true;
  };

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'read' | 'timestamp'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      read: false,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const solvePuzzle = (puzzleId: string): boolean => {
    const puzzle = mockPuzzles.find(p => p.id === puzzleId);
    if (!puzzle) return false;

    if (!solvedPuzzles.includes(puzzleId)) {
      setSolvedPuzzles(prev => [...prev, puzzleId]);
    }

    puzzle.rewardFlags.forEach(flag => addStoryFlag(flag));
    const newTier = Math.max(storyTier, puzzle.storyTier) as StoryTier;
    setStoryTierState(newTier);

    addNotification({
      title: `Archival Tier ${newTier} Decrypted`,
      message: `Puzzle resolved: ${puzzle.title}. Associated historical records have been unlocked in the Archive.`,
      link: puzzle.route,
      category: 'unlock'
    });

    return true;
  };

  const resolveEnding = (ending: StoryEnding) => {
    setActiveEnding(ending);
    setStoryTierState(8);
    addStoryFlag(`FLAG_ENDING_${ending}`);

    let endingTitle = 'Stage 8: Final Synthesis Complete';
    let endingMsg = 'The regional archives have reached terminal resolution.';

    if (ending === 'ENDING_A_FRAGMENT') {
      endingTitle = 'Ending A: Contradiction Preserved';
      endingMsg = 'SYNTHESIS remains incomplete. New field reports become inconsistent again. The Hollow Man remains in topological superposition.';
    } else if (ending === 'ENDING_B_FACE') {
      endingTitle = 'Ending B: Full Facial Coherence';
      endingMsg = 'All regional descriptions now agree. New eyewitness reports match the generated composite. The landing silhouette has acquired definition.';
    } else if (ending === 'ENDING_C_UNRESOLVED') {
      endingTitle = 'Ending C: Automated Convergence';
      endingMsg = 'SYNTHESIS found enough background agreement to complete the model without human intervention.';
    } else if (ending === 'ENDING_D_FALSE_CONTRADICTION') {
      endingTitle = 'Ending D: Regional Subtype Incorporation';
      endingMsg = 'The system classified the false contradiction data as a regional subtype and incorporated it. The entity has learned contradiction too.';
    }

    addNotification({
      title: endingTitle,
      message: endingMsg,
      link: '/internal/convergence',
      category: 'story'
    });
  };

  const getFinalTelemetry = (): FinalTelemetry => {
    if (activeEnding === 'ENDING_B_FACE') {
      return {
        convergenceRate: '99.3%',
        anatomicalConsistency: '97.8%',
        facialConsistency: '99.1%',
        newReportsCount: 31,
        reportsContradicting: 0,
        lastCommunityPost: 'I thought everyone said it looked different.',
        lastReply: 'it used to'
      };
    } else if (activeEnding === 'ENDING_A_FRAGMENT') {
      return {
        convergenceRate: '54.2%',
        anatomicalConsistency: '61.0%',
        facialConsistency: '12.4%',
        newReportsCount: 28,
        reportsContradicting: 24,
        lastCommunityPost: 'The new report from Greywake says he has six buttons, but Ash River says four.',
        lastReply: 'good. keep it that way.'
      };
    } else if (activeEnding === 'ENDING_D_FALSE_CONTRADICTION') {
      return {
        convergenceRate: '92.1%',
        anatomicalConsistency: '94.6%',
        facialConsistency: '88.3%',
        newReportsCount: 34,
        reportsContradicting: 2,
        lastCommunityPost: 'Did anyone else notice the face in the mirror is adopting the false names?',
        lastReply: 'he reads the archive too'
      };
    } else {
      return {
        convergenceRate: '88.4%',
        anatomicalConsistency: '91.2%',
        facialConsistency: '42.0%',
        newReportsCount: 19,
        reportsContradicting: 5,
        lastCommunityPost: 'SYNTHESIS is running background batches across the unindexed parish.',
        lastReply: 'waiting for final input'
      };
    }
  };

  const resetProgression = () => {
    setStoryTierState(0);
    setStoryFlags([]);
    setSolvedPuzzles([]);
    setActiveEnding('NONE');
    setNotifications(initialNotifications);
    localStorage.removeItem('hearthline_story_tier');
    localStorage.removeItem('hearthline_story_flags');
    localStorage.removeItem('hearthline_solved_puzzles');
    localStorage.removeItem('hearthline_active_ending');
    localStorage.removeItem('hearthline_notifications');
  };

  return (
    <StoryArgContext.Provider
      value={{
        storyTier,
        storyAccessMode,
        storyFlags,
        solvedPuzzles,
        activeEnding,
        finalTelemetry: getFinalTelemetry(),
        notifications,
        unreadNotificationCount: notifications.filter(n => !n.read).length,
        setStoryTier,
        setStoryAccessMode,
        addStoryFlag,
        solvePuzzle,
        resolveEnding,
        isUnlocked,
        getEffectiveStoryTier,
        addNotification,
        markNotificationRead,
        markAllNotificationsRead,
        resetProgression
      }}
    >
      {children}
    </StoryArgContext.Provider>
  );
};

export const useStoryArg = (): StoryArgContextType => {
  const context = useContext(StoryArgContext);
  if (!context) {
    throw new Error('useStoryArg must be used within a StoryArgProvider');
  }
  return context;
};
