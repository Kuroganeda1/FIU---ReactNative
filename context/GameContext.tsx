import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const MAX_LIVES = 5;
const REGEN_MS = 30 * 60 * 1000;
const XP_PER_LEVEL = 100;

type GameContextValue = {
  xp: number;
  level: number;
  lives: number;
  streak: number;
  completedLessonIds: string[];
  xpIntoLevel: number;
  xpToNextLevel: number;
  loseLife: () => boolean;
  awardLessonWin: (lessonId: string, xpReward: number) => void;
  markLessonDone: (lessonId: string) => void;
};

const GameContext = createContext<GameContextValue | null>(null);

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [lastLifeUpdate, setLastLifeUpdate] = useState(Date.now());
  const [streak, setStreak] = useState(1);
  const [lastLessonDate, setLastLessonDate] = useState<Date | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setLives((currentLives) => {
        if (currentLives >= MAX_LIVES) {
          return currentLives;
        }
        const now = Date.now();
        const elapsed = now - lastLifeUpdate;
        const recovered = Math.floor(elapsed / REGEN_MS);
        if (recovered <= 0) {
          return currentLives;
        }
        setLastLifeUpdate(now - (elapsed % REGEN_MS));
        return Math.min(MAX_LIVES, currentLives + recovered);
      });
    }, 1000);

    return () => clearInterval(id);
  }, [lastLifeUpdate]);

  const loseLife = () => {
    if (lives <= 0) return false;
    setLives((value) => Math.max(0, value - 1));
    setLastLifeUpdate(Date.now());
    return true;
  };

  const markLessonDone = (lessonId: string) => {
    setCompletedLessonIds((current) =>
      current.includes(lessonId) ? current : [...current, lessonId]
    );
  };

  const awardLessonWin = (lessonId: string, xpReward: number) => {
    markLessonDone(lessonId);
    setXp((value) => value + xpReward);
    const now = new Date();
    if (!lastLessonDate) {
      setStreak(1);
      setLastLessonDate(now);
      return;
    }
    const previous = new Date(lastLessonDate);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (sameDay(previous, now)) {
      setLastLessonDate(now);
      return;
    }
    if (sameDay(previous, yesterday)) {
      setStreak((value) => value + 1);
    } else {
      setStreak(1);
    }
    setLastLessonDate(now);
  };

  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = xp % XP_PER_LEVEL;
  const xpToNextLevel = XP_PER_LEVEL;

  const value = useMemo(
    () => ({
      xp,
      level,
      lives,
      streak,
      completedLessonIds,
      xpIntoLevel,
      xpToNextLevel,
      loseLife,
      awardLessonWin,
      markLessonDone,
    }),
    [xp, level, lives, streak, completedLessonIds, xpIntoLevel, xpToNextLevel]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used inside GameProvider");
  }
  return context;
}
