"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

interface ProgressCtx {
  completed: Set<string>;
  toggle: (slug: string) => void;
  isComplete: (slug: string) => boolean;
  totalCompleted: number;
}

const ProgressContext = createContext<ProgressCtx>({
  completed: new Set(),
  toggle: () => {},
  isComplete: () => false,
  totalCompleted: 0,
});

const STORAGE_KEY = "marketing-bible-progress";

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setCompleted(new Set(JSON.parse(stored)));
      }
    } catch {
      // ignore
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
    }
  }, [completed, loaded]);

  const toggle = useCallback((slug: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  }, []);

  const isComplete = useCallback(
    (slug: string) => completed.has(slug),
    [completed]
  );

  return (
    <ProgressContext.Provider
      value={{ completed, toggle, isComplete, totalCompleted: completed.size }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}
