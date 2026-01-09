import { useState, useEffect, useCallback } from 'react';
import type { CauseId } from '@/data/causes';

export interface MissionProgress {
  exploredCountries: string[];
  storiesRead: string[];
  causesInvestigated: CauseId[];
  organizationsDiscovered: string[];
  savedOrganizations: string[];
  firstVisit: number;
  sessionCount: number;
  lastVisit: number;
  currentStreak: number;
  hasSeenBriefing: boolean;
}

const STORAGE_KEY = 'givemap-mission-progress';
const DAY_MS = 24 * 60 * 60 * 1000;

const getInitialState = (): MissionProgress => ({
  exploredCountries: [],
  storiesRead: [],
  causesInvestigated: [],
  organizationsDiscovered: [],
  savedOrganizations: [],
  firstVisit: Date.now(),
  sessionCount: 1,
  lastVisit: Date.now(),
  currentStreak: 1,
  hasSeenBriefing: false,
});

const loadProgress = (): MissionProgress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getInitialState();
    
    const parsed = JSON.parse(stored) as MissionProgress;
    const now = Date.now();
    const daysSinceLastVisit = (now - parsed.lastVisit) / DAY_MS;
    
    // Update streak logic
    let newStreak = parsed.currentStreak;
    let sessionCount = parsed.sessionCount;
    
    if (daysSinceLastVisit >= 1 && daysSinceLastVisit < 2) {
      // Visited yesterday, increment streak
      newStreak = parsed.currentStreak + 1;
      sessionCount += 1;
    } else if (daysSinceLastVisit >= 2) {
      // Missed a day, reset streak
      newStreak = 1;
      sessionCount += 1;
    }
    // If same day, keep current streak
    
    return {
      ...parsed,
      lastVisit: now,
      currentStreak: newStreak,
      sessionCount,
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

  const isOrganizationSaved = useCallback((orgId: string) => {
    return progress.savedOrganizations.includes(orgId);
  }, [progress.savedOrganizations]);

  const isCountryExplored = useCallback((countryId: string) => {
    return progress.exploredCountries.includes(countryId);
  }, [progress.exploredCountries]);

  const isStoryRead = useCallback((storyId: string) => {
    return progress.storiesRead.includes(storyId);
  }, [progress.storiesRead]);

  return {
    progress,
    exploreCountry,
    readStory,
    investigateCause,
    discoverOrganization,
    saveOrganization,
    unsaveOrganization,
    markBriefingSeen,
    isOrganizationSaved,
    isCountryExplored,
    isStoryRead,
  };
}
