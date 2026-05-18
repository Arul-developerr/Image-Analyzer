import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { AppData, AppSettings, AppView, ImageItem, LeaderboardEntry } from '../types';
import {
  loadAppData, saveAppData, addImage, removeImage,
  addLeaderboardEntry, updateSettings
} from '../utils/storage';

// ─── State & Actions ────────────────────────────────────────────────────────

interface AppState extends AppData {
  currentView: AppView;
}

type Action =
  | { type: 'SET_VIEW'; payload: AppView }
  | { type: 'ADD_IMAGE'; payload: ImageItem }
  | { type: 'REMOVE_IMAGE'; payload: string }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'ADD_LEADERBOARD'; payload: LeaderboardEntry }
  | { type: 'IMPORT_DATA'; payload: AppData }
  | { type: 'CLEAR_LEADERBOARD' };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'ADD_IMAGE':
      return { ...addImage(state, action.payload), currentView: state.currentView };
    case 'REMOVE_IMAGE':
      return { ...removeImage(state, action.payload), currentView: state.currentView };
    case 'UPDATE_SETTINGS':
      return { ...updateSettings(state, action.payload), currentView: state.currentView };
    case 'ADD_LEADERBOARD':
      return { ...addLeaderboardEntry(state, action.payload), currentView: state.currentView };
    case 'IMPORT_DATA':
      return { ...action.payload, currentView: state.currentView };
    case 'CLEAR_LEADERBOARD':
      return { ...state, leaderboard: [] };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface AppContextValue {
  state: AppState;
  setView: (view: AppView) => void;
  addImage: (img: ImageItem) => void;
  removeImage: (id: string) => void;
  updateSettings: (s: Partial<AppSettings>) => void;
  addLeaderboardEntry: (e: LeaderboardEntry) => void;
  importData: (data: AppData) => void;
  clearLeaderboard: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    ...loadAppData(),
    currentView: 'home',
  });

  // Persist on every change
  useEffect(() => {
    const { currentView: _cv, ...appData } = state;
    saveAppData(appData);
  }, [state]);

  const setView = useCallback((view: AppView) => dispatch({ type: 'SET_VIEW', payload: view }), []);
  const addImg   = useCallback((img: ImageItem) => dispatch({ type: 'ADD_IMAGE', payload: img }), []);
  const removeImg = useCallback((id: string)   => dispatch({ type: 'REMOVE_IMAGE', payload: id }), []);
  const updSettings = useCallback((s: Partial<AppSettings>) => dispatch({ type: 'UPDATE_SETTINGS', payload: s }), []);
  const addEntry = useCallback((e: LeaderboardEntry) => dispatch({ type: 'ADD_LEADERBOARD', payload: e }), []);
  const importD  = useCallback((data: AppData) => dispatch({ type: 'IMPORT_DATA', payload: data }), []);
  const clearLB  = useCallback(() => dispatch({ type: 'CLEAR_LEADERBOARD' }), []);

  return (
    <AppContext.Provider value={{
      state,
      setView,
      addImage: addImg,
      removeImage: removeImg,
      updateSettings: updSettings,
      addLeaderboardEntry: addEntry,
      importData: importD,
      clearLeaderboard: clearLB,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
