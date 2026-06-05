import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AvatarType = 'lion' | 'turtle' | 'hummingbird' | null;

export interface GameProgress {
  avatar: AvatarType;
  currentLevel: number;
  totalScore: number;
  badges: string[];
  completedLevels: number[];
  tutorialCompleted: boolean;
  stats: {
    correctAnswers: number;
    incorrectAnswers: number;
    totalAttempts: number;
  };
}

interface GameContextType {
  progress: GameProgress;
  setAvatar: (avatar: AvatarType) => void;
  completeTutorial: () => void;
  completeLevel: (levelId: number, score: number) => void;
  addBadge: (badge: string) => void;
  recordAnswer: (isCorrect: boolean) => void;
  resetProgress: () => void;
}

const defaultProgress: GameProgress = {
  avatar: null,
  currentLevel: 1,
  totalScore: 0,
  badges: [],
  completedLevels: [],
  tutorialCompleted: false,
  stats: {
    correctAnswers: 0,
    incorrectAnswers: 0,
    totalAttempts: 0,
  },
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<GameProgress>(() => {
    const saved = localStorage.getItem('ecoaventura_progress');
    return saved ? JSON.parse(saved) : defaultProgress;
  });

  const saveProgress = (newProgress: GameProgress) => {
    setProgress(newProgress);
    localStorage.setItem('ecoaventura_progress', JSON.stringify(newProgress));
  };

  const setAvatar = (avatar: AvatarType) => {
    saveProgress({ ...progress, avatar });
  };

  const completeTutorial = () => {
    saveProgress({ ...progress, tutorialCompleted: true });
  };

  const completeLevel = (levelId: number, score: number) => {
    const newCompletedLevels = progress.completedLevels.includes(levelId)
      ? progress.completedLevels
      : [...progress.completedLevels, levelId];
    
    saveProgress({
      ...progress,
      completedLevels: newCompletedLevels,
      totalScore: progress.totalScore + score,
      currentLevel: Math.max(progress.currentLevel, levelId + 1),
    });
  };

  const addBadge = (badge: string) => {
    if (!progress.badges.includes(badge)) {
      saveProgress({
        ...progress,
        badges: [...progress.badges, badge],
      });
    }
  };

  const recordAnswer = (isCorrect: boolean) => {
    saveProgress({
      ...progress,
      stats: {
        correctAnswers: progress.stats.correctAnswers + (isCorrect ? 1 : 0),
        incorrectAnswers: progress.stats.incorrectAnswers + (isCorrect ? 0 : 1),
        totalAttempts: progress.stats.totalAttempts + 1,
      },
    });
  };

  const resetProgress = () => {
    saveProgress(defaultProgress);
  };

  return (
    <GameContext.Provider
      value={{
        progress,
        setAvatar,
        completeTutorial,
        completeLevel,
        addBadge,
        recordAnswer,
        resetProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}
