import React, { createContext, useContext, useState, useEffect } from 'react';
import { SavedCollection } from '../types';
import { loadSavedItemIds, saveSavedItemIds } from '../utils/storage';

interface SavedCollectionContextType {
  savedItemIds: string[];
  collections: SavedCollection[];
  isSaved: (id: string) => boolean;
  toggleSave: (id: string, type: string, title: string) => void;
  createCollection: (title: string, description: string) => SavedCollection;
  addItemToCollection: (collectionId: string, item: { type: any; id: string; title: string }) => void;
  removeItemFromCollection: (collectionId: string, itemId: string) => void;
  deleteCollection: (collectionId: string) => void;
}

const defaultCollections: SavedCollection[] = [
  {
    id: 'col-road',
    title: 'Road Stories & Corridors',
    description: 'Highway, bypass, and logging trail folklore entries.',
    createdAt: '2026-01-10',
    itemIds: [
      { type: 'legend', id: 'legend-man-folded-collar', title: 'The Man with the Folded Collar' },
      { type: 'legend', id: 'legend-hollow-man-road', title: 'The Hollow Man of the Backroad' }
    ]
  },
  {
    id: 'col-water',
    title: 'Water Legends & Sluices',
    description: 'Weirs, mill races, and bathymetric anomalies.',
    createdAt: '2026-01-12',
    itemIds: [
      { type: 'legend', id: 'legend-sluice-bell', title: 'The Sluice-Bell Watcher' },
      { type: 'town', id: 'kettle-lake', title: 'Kettle Lake' }
    ]
  }
];

const SavedCollectionContext = createContext<SavedCollectionContextType | undefined>(undefined);

export const SavedCollectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedItemIds, setSavedItemIds] = useState<string[]>(() => {
    return loadSavedItemIds();
  });

  const [collections, setCollections] = useState<SavedCollection[]>(() => {
    const saved = localStorage.getItem('hearthline_collections');
    return saved ? JSON.parse(saved) : defaultCollections;
  });

  useEffect(() => {
    saveSavedItemIds(savedItemIds);
  }, [savedItemIds]);

  useEffect(() => {
    localStorage.setItem('hearthline_collections', JSON.stringify(collections));
  }, [collections]);

  const isSaved = (id: string) => savedItemIds.includes(id);

  const toggleSave = (id: string, type: string, title: string) => {
    if (savedItemIds.includes(id)) {
      setSavedItemIds(prev => prev.filter(item => item !== id));
    } else {
      setSavedItemIds(prev => [...prev, id]);
    }
  };

  const createCollection = (title: string, description: string): SavedCollection => {
    const newCol: SavedCollection = {
      id: `col-${Date.now()}`,
      title,
      description,
      createdAt: new Date().toISOString().slice(0, 10),
      itemIds: []
    };
    setCollections(prev => [...prev, newCol]);
    return newCol;
  };

  const addItemToCollection = (collectionId: string, item: { type: any; id: string; title: string }) => {
    setCollections(prev =>
      prev.map(col => {
        if (col.id !== collectionId) return col;
        if (col.itemIds.some(i => i.id === item.id)) return col;
        return { ...col, itemIds: [...col.itemIds, item] };
      })
    );
  };

  const removeItemFromCollection = (collectionId: string, itemId: string) => {
    setCollections(prev =>
      prev.map(col => {
        if (col.id !== collectionId) return col;
        return { ...col, itemIds: col.itemIds.filter(i => i.id !== itemId) };
      })
    );
  };

  const deleteCollection = (collectionId: string) => {
    setCollections(prev => prev.filter(c => c.id !== collectionId));
  };

  return (
    <SavedCollectionContext.Provider
      value={{
        savedItemIds,
        collections,
        isSaved,
        toggleSave,
        createCollection,
        addItemToCollection,
        removeItemFromCollection,
        deleteCollection,
      }}
    >
      {children}
    </SavedCollectionContext.Provider>
  );
};

export const useSavedCollection = () => {
  const context = useContext(SavedCollectionContext);
  if (!context) {
    throw new Error('useSavedCollection must be used within a SavedCollectionProvider');
  }
  return context;
};
