"use client";
import { useEffect, useState } from "react";

const KEY = "ecotrace_history_v1";

export function useHistory() {
  const [history, setHistory] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load history", e);
    }
    setLoaded(true);
  }, []);

  const addEntry = (entry) => {
    setHistory((prev) => {
      const next = [...prev, entry];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  };

  const clearHistory = () => {
    localStorage.removeItem(KEY);
    setHistory([]);
  };

  return { history, addEntry, clearHistory, loaded };
}

export function getStreak(history) {
  if (!history.length) return 0;
  let streak = 0;
  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i].total <= 6.3) streak++;
    else break;
  }
  return streak;
}
