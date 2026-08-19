import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { VisitorAccount, FieldNote, SavedCollection, CommunityPost } from '../types';

interface HearthlineDB extends DBSchema {
  fieldNotes: {
    key: string;
    value: FieldNote;
    indexes: { 'by-date': string };
  };
  collections: {
    key: string;
    value: SavedCollection;
  };
  customPosts: {
    key: string;
    value: CommunityPost;
    indexes: { 'by-thread': string };
  };
  evidenceItems: {
    key: string;
    value: any;
  };
}

const DB_NAME = 'hearthline-archive-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<HearthlineDB>> | null = null;

export const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<HearthlineDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('fieldNotes')) {
          const fnStore = db.createObjectStore('fieldNotes', { keyPath: 'id' });
          fnStore.createIndex('by-date', 'date');
        }
        if (!db.objectStoreNames.contains('collections')) {
          db.createObjectStore('collections', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('customPosts')) {
          const cpStore = db.createObjectStore('customPosts', { keyPath: 'id' });
          cpStore.createIndex('by-thread', 'threadId');
        }
        if (!db.objectStoreNames.contains('evidenceItems')) {
          db.createObjectStore('evidenceItems', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
};

// LocalStorage helpers for fast synchronous preferences & accounts
export const STORAGE_KEYS = {
  VISITOR_PROFILE: 'hearthline_visitor_profile',
  STORY_FLAGS: 'hearthline_story_flags',
  SAVED_IDS: 'hearthline_saved_items',
  HISTORY: 'hearthline_view_history',
  THEORY_BOARD: 'hearthline_active_theories'
};

export const loadVisitorAccount = (): VisitorAccount | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.VISITOR_PROFILE);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load visitor account from localStorage', e);
    return null;
  }
};

export const saveVisitorAccount = (account: VisitorAccount): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.VISITOR_PROFILE, JSON.stringify(account));
  } catch (e) {
    console.error('Failed to save visitor account to localStorage', e);
  }
};

export const loadStoryFlags = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STORY_FLAGS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveStoryFlags = (flags: string[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.STORY_FLAGS, JSON.stringify(flags));
  } catch (e) {
    console.error('Failed to save story flags', e);
  }
};

export const loadSavedItemIds = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_IDS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveSavedItemIds = (ids: string[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_IDS, JSON.stringify(ids));
  } catch (e) {
    console.error('Failed to save saved items', e);
  }
};
