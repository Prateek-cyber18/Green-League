
import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { computeBadges } from "../utils/badges.js";

const AppContext = createContext(null);

const initialState = {
  user: null, // { id, name, classLevel }
  points: 0,
  badges: [],
  progress: {
    // by classId: { puzzlesCompleted: string[], gamesPlayed: number }
  },
  leaderboard: [], // [{ userId, name, points, badges, updatedAt }]
};

function loadState() {
  try {
    const saved = localStorage.getItem("app_state");
    return saved ? JSON.parse(saved) : initialState;
  } catch {
    return initialState;
  }
}

function saveState(state) {
  localStorage.setItem("app_state", JSON.stringify(state));
}

function upsertLeaderboard(state) {
  if (!state.user) return state.leaderboard || [];
  const entry = {
    userId: state.user.id,
    name: state.user.name,
    points: state.points,
    badges: state.badges,
    updatedAt: Date.now(),
  };
  const lb = Array.isArray(state.leaderboard) ? [...state.leaderboard] : [];
  const idx = lb.findIndex((e) => e.userId === state.user.id);
  if (idx >= 0) lb[idx] = entry;
  else lb.push(entry);
  lb.sort((a, b) => b.points - a.points);
  return lb.slice(0, 100);
}

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN": {
      const user = action.payload; // {id, name, classLevel}
      const newState = {
        ...state,
        user,
        points: 0,
        badges: [],
        progress: {},
      };
      saveState(newState);
      return newState;
    }
    case "LOGOUT": {
      const newState = { ...initialState, leaderboard: state.leaderboard };
      saveState(newState);
      return newState;
    }
    case "ADD_POINTS": {
      if (!state.user) return state;
      const points = state.points + action.payload.amount;
      const badges = computeBadges({ ...state, points });
      const leaderboard = upsertLeaderboard({ ...state, points, badges });
      const newState = { ...state, points, badges, leaderboard };
      saveState(newState);
      return newState;
    }
    case "COMPLETE_PUZZLE": {
      const { classId, puzzleId } = action.payload;
      const cls = state.progress[classId] || { puzzlesCompleted: [], gamesPlayed: 0 };
      const set = new Set(cls.puzzlesCompleted || []);
      set.add(puzzleId);
      const progress = {
        ...state.progress,
        [classId]: { ...cls, puzzlesCompleted: Array.from(set) },
      };
      const badges = computeBadges({ ...state, progress });
      const leaderboard = upsertLeaderboard({ ...state, progress, badges });
      const newState = { ...state, progress, badges, leaderboard };
      saveState(newState);
      return newState;
    }
    case "RECORD_GAME": {
      const { classId } = action.payload;
      const cls = state.progress[classId] || { puzzlesCompleted: [], gamesPlayed: 0 };
      const progress = {
        ...state.progress,
        [classId]: { ...cls, gamesPlayed: (cls.gamesPlayed || 0) + 1 },
      };
      const badges = computeBadges({ ...state, progress });
      const leaderboard = upsertLeaderboard({ ...state, progress, badges });
      const newState = { ...state, progress, badges, leaderboard };
      saveState(newState);
      return newState;
    }
    case "LOAD_SAVED": {
      return action.payload;
    }
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, loadState);

  useEffect(() => {
    dispatch({ type: "LOAD_SAVED", payload: loadState() });
  }, []);

  const actions = useMemo(
    () => ({
      login(name, classLevel) {
        const id = "u_" + Math.random().toString(36).slice(2, 10);
        dispatch({ type: "LOGIN", payload: { id, name, classLevel } });
      },
      logout() {
        dispatch({ type: "LOGOUT" });
      },
      addPoints(amount) {
        dispatch({ type: "ADD_POINTS", payload: { amount } });
      },
      completePuzzle(classId, puzzleId) {
        dispatch({ type: "COMPLETE_PUZZLE", payload: { classId, puzzleId } });
      },
      recordGame(classId) {
        dispatch({ type: "RECORD_GAME", payload: { classId } });
      },
      canPlayGames(classId) {
        const cls = state.progress[classId];
        return cls && Array.isArray(cls.puzzlesCompleted) && cls.puzzlesCompleted.length >= 1;
      },
      getClassProgress(classId) {
        return state.progress[classId] || { puzzlesCompleted: [], gamesPlayed: 0 };
      },
    }),
    [state.progress]
  );

  return <AppContext.Provider value={{ state, actions }}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}