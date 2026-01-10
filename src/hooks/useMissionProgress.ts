import { useState, useEffect, useCallback } from 'react';
import type { CauseId } from '@/data/causes';
import type { GameDifficulty } from './useCriticalResponseGame';

export interface MissionProgress {
  exploredCountries: string[];
  exploredCountryCauses: string[]; // "countryId-causeId" combinations
  shownAchievements: string[]; // Achievement IDs that have already been shown
  storiesRead: string[];
  causesInvestigated: CauseId[];
  organizationsDiscovered: string[];
  savedOrganizations: string[];
  firstVisit: number;
  sessionCount: number;
  lastVisit: number;
  currentStreak: number;
  hasSeenBriefing: boolean;
  // Game stats
  gamesPlayed: number;
  gamesCompleted: number;
  perfectGames: number;
  bestGameScore: number;
  fastestGameTime: number;
  // Difficulty-specific stats
  commanderGamesCompleted: number;
  legendGamesCompleted: number;
  perfectMemoryGames: number;
  bestScoreByDifficulty: Record<GameDifficulty, number>;
}

const STORAGE_KEY = 'givemap-mission-progress';
const DAY_MS = 24 * 60 * 60 * 1000;

const getInitialState = (): MissionProgress => ({
  exploredCountries: [],
  exploredCountryCauses: [],
  shownAchievements: [],
  storiesRead: [],
  causesInvestigated: [],
  organizationsDiscovered: [],
  savedOrganizations: [],
  firstVisit: Date.now(),
  sessionCount: 1,
  lastVisit: Date.now(),
  currentStreak: 1,
  hasSeenBriefing: false,
  gamesPlayed: 0,
  gamesCompleted: 0,
  perfectGames: 0,
  bestGameScore: 0,
  fastestGameTime: Infinity,
  commanderGamesCompleted: 0,
  legendGamesCompleted: 0,
  perfectMemoryGames: 0,
  bestScoreByDifficulty: {
    recruit: 0,
    operative: 0,
    commander: 0,
    legend: 0,
  },
});

const loadProgress = (): MissionProgress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getInitialState();
    
    const parsed = JSON.parse(stored) as Partial<MissionProgress>;
    const now = Date.now();
    const lastVisit = parsed.lastVisit ?? now;
    const daysSinceLastVisit = (now - lastVisit) / DAY_MS;
    
    // Update streak logic
    let newStreak = parsed.currentStreak ?? 1;
    let sessionCount = parsed.sessionCount ?? 1;
    
    if (daysSinceLastVisit >= 1 && daysSinceLastVisit < 2) {
      // Visited yesterday, increment streak
      newStreak = (parsed.currentStreak ?? 0) + 1;
      sessionCount += 1;
    } else if (daysSinceLastVisit >= 2) {
      // Missed a day, reset streak
      newStreak = 1;
      sessionCount += 1;
    }
    // If same day, keep current streak
    
    // Merge with defaults to ensure all fields exist
    const defaults = getInitialState();
    return {
      exploredCountries: parsed.exploredCountries ?? defaults.exploredCountries,
      exploredCountryCauses: parsed.exploredCountryCauses ?? defaults.exploredCountryCauses,
      shownAchievements: parsed.shownAchievements ?? defaults.shownAchievements,
      storiesRead: parsed.storiesRead ?? defaults.storiesRead,
      causesInvestigated: parsed.causesInvestigated ?? defaults.causesInvestigated,
      organizationsDiscovered: parsed.organizationsDiscovered ?? defaults.organizationsDiscovered,
      savedOrganizations: parsed.savedOrganizations ?? defaults.savedOrganizations,
      firstVisit: parsed.firstVisit ?? defaults.firstVisit,
      sessionCount,
      lastVisit: now,
      currentStreak: newStreak,
      hasSeenBriefing: false, // Always show briefing on page load
      gamesPlayed: parsed.gamesPlayed ?? defaults.gamesPlayed,
      gamesCompleted: parsed.gamesCompleted ?? defaults.gamesCompleted,
      perfectGames: parsed.perfectGames ?? defaults.perfectGames,
      bestGameScore: parsed.bestGameScore ?? defaults.bestGameScore,
      fastestGameTime: parsed.fastestGameTime ?? defaults.fastestGameTime,
      commanderGamesCompleted: parsed.commanderGamesCompleted ?? defaults.commanderGamesCompleted,
      legendGamesCompleted: parsed.legendGamesCompleted ?? defaults.legendGamesCompleted,
      perfectMemoryGames: parsed.perfectMemoryGames ?? defaults.perfectMemoryGames,
      bestScoreByDifficulty: {
        ...defaults.bestScoreByDifficulty,
        ...(parsed.bestScoreByDifficulty ?? {}),
      },
    };
  } catch {
    return getInitialState();
  }
};

export function useMissionProgress() {
  const [progress, setProgress] = useState<MissionProgress>(loadProgress);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const exploreCountry = useCallback((countryId: string) => {
    setProgress(prev => {
      if (prev.exploredCountries.includes(countryId)) return prev;
      return {
        ...prev,
        exploredCountries: [...prev.exploredCountries, countryId],
      };
    });
  }, []);

  const exploreCountryCause = useCallback((countryId: string, causeId: CauseId) => {
    const key = `${countryId}-${causeId}`;
    setProgress(prev => {
      if (prev.exploredCountryCauses.includes(key)) return prev;
      return {
        ...prev,
        exploredCountryCauses: [...prev.exploredCountryCauses, key],
      };
    });
  }, []);

  const readStory = useCallback((storyId: string) => {
    setProgress(prev => {
      if (prev.storiesRead.includes(storyId)) return prev;
      return {
        ...prev,
        storiesRead: [...prev.storiesRead, storyId],
      };
    });
  }, []);

  const investigateCause = useCallback((causeId: CauseId) => {
    setProgress(prev => {
      if (prev.causesInvestigated.includes(causeId)) return prev;
      return {
        ...prev,
        causesInvestigated: [...prev.causesInvestigated, causeId],
      };
    });
  }, []);

  const discoverOrganization = useCallback((orgId: string) => {
    setProgress(prev => {
      if (prev.organizationsDiscovered.includes(orgId)) return prev;
      return {
        ...prev,
        organizationsDiscovered: [...prev.organizationsDiscovered, orgId],
      };
    });
  }, []);

  const saveOrganization = useCallback((orgId: string) => {
    setProgress(prev => {
      if (prev.savedOrganizations.includes(orgId)) return prev;
      return {
        ...prev,
        savedOrganizations: [...prev.savedOrganizations, orgId],
      };
    });
  }, []);

  const unsaveOrganization = useCallback((orgId: string) => {
    setProgress(prev => {
      if (!prev.savedOrganizations.includes(orgId)) return prev;
      return {
        ...prev,
        savedOrganizations: prev.savedOrganizations.filter(id => id !== orgId),
      };
    });
  }, []);

  const markBriefingSeen = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      hasSeenBriefing: true,
    }));
  }, []);

  const recordGameComplete = useCallback((stats: {
    gamesPlayed: number;
    gamesCompleted: number;
    perfectGames: number;
    bestGameScore: number;
    fastestGameTime: number;
    difficulty: GameDifficulty;
  }) => {
    setProgress(prev => {
      const isMemoryMode = stats.difficulty === 'commander' || stats.difficulty === 'legend';
      const isPerfectMemory = stats.perfectGames > 0 && isMemoryMode;
      
      return {
        ...prev,
        gamesPlayed: prev.gamesPlayed + stats.gamesPlayed,
        gamesCompleted: prev.gamesCompleted + stats.gamesCompleted,
        perfectGames: prev.perfectGames + stats.perfectGames,
        bestGameScore: Math.max(prev.bestGameScore, stats.bestGameScore),
        fastestGameTime: stats.gamesCompleted > 0 
          ? Math.min(prev.fastestGameTime === Infinity ? stats.fastestGameTime : prev.fastestGameTime, stats.fastestGameTime)
          : prev.fastestGameTime,
        commanderGamesCompleted: prev.commanderGamesCompleted + (stats.difficulty === 'commander' && stats.gamesCompleted > 0 ? 1 : 0),
        legendGamesCompleted: prev.legendGamesCompleted + (stats.difficulty === 'legend' && stats.gamesCompleted > 0 ? 1 : 0),
        perfectMemoryGames: prev.perfectMemoryGames + (isPerfectMemory ? 1 : 0),
        bestScoreByDifficulty: {
          recruit: prev.bestScoreByDifficulty?.recruit ?? 0,
          operative: prev.bestScoreByDifficulty?.operative ?? 0,
          commander: prev.bestScoreByDifficulty?.commander ?? 0,
          legend: prev.bestScoreByDifficulty?.legend ?? 0,
          [stats.difficulty]: Math.max(prev.bestScoreByDifficulty?.[stats.difficulty] ?? 0, stats.bestGameScore),
        },
      };
    });
  }, []);

  const isOrganizationSaved = useCallback((orgId: string) => {
    return progress.savedOrganizations.includes(orgId);
  }, [progress.savedOrganizations]);

  const isCountryExplored = useCallback((countryId: string) => {
    return progress.exploredCountries.includes(countryId);
  }, [progress.exploredCountries]);

  const isCountryCauseExplored = useCallback((countryId: string, causeId: CauseId) => {
    return progress.exploredCountryCauses.includes(`${countryId}-${causeId}`);
  }, [progress.exploredCountryCauses]);

  const isStoryRead = useCallback((storyId: string) => {
    return progress.storiesRead.includes(storyId);
  }, [progress.storiesRead]);

  const isAchievementShown = useCallback((achievementId: string) => {
    return progress.shownAchievements.includes(achievementId);
  }, [progress.shownAchievements]);

  const markAchievementShown = useCallback((achievementId: string) => {
    setProgress(prev => {
      if (prev.shownAchievements.includes(achievementId)) return prev;
      return {
        ...prev,
        shownAchievements: [...prev.shownAchievements, achievementId],
      };
    });
  }, []);

  return {
    progress,
    exploreCountry,
    exploreCountryCause,
    readStory,
    investigateCause,
    discoverOrganization,
    saveOrganization,
    unsaveOrganization,
    markBriefingSeen,
    recordGameComplete,
    isOrganizationSaved,
    isCountryExplored,
    isCountryCauseExplored,
    isStoryRead,
    isAchievementShown,
    markAchievementShown,
  };
}
