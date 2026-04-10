import { useState, useCallback, useEffect, useRef } from 'react';
import type { CauseId } from '@/data/causes';
import { causes, causesList } from '@/data/causes';
import { countries } from '@/data/countries';

export type GameDifficulty = 'recruit' | 'operative' | 'commander' | 'legend';

export interface DifficultyConfig {
  name: string;
  description: string;
  gameDuration: number;
  previewDuration: number; // 0 = no preview (targets always visible)
  wrongClickPenalty: number;
  duplicatePenalty: number;
  scoreMultiplier: number;
  showTargetsHint: boolean;
}

export const DIFFICULTY_CONFIGS: Record<GameDifficulty, DifficultyConfig> = {
  recruit: {
    name: 'RECRUIT',
    description: 'Training Mode',
    gameDuration: 45,
    previewDuration: 0,
    wrongClickPenalty: 0,
    duplicatePenalty: 0,
    scoreMultiplier: 0.5,
    showTargetsHint: true,
  },
  operative: {
    name: 'OPERATIVE',
    description: 'Standard Ops',
    gameDuration: 30,
    previewDuration: 0,
    wrongClickPenalty: -50,
    duplicatePenalty: -25,
    scoreMultiplier: 1.0,
    showTargetsHint: true,
  },
  commander: {
    name: 'COMMANDER',
    description: 'Memory Protocol',
    gameDuration: 30,
    previewDuration: 5,
    wrongClickPenalty: -50,
    duplicatePenalty: -25,
    scoreMultiplier: 1.5,
    showTargetsHint: false,
  },
  legend: {
    name: 'LEGEND',
    description: 'Deep Cover',
    gameDuration: 25,
    previewDuration: 3,
    wrongClickPenalty: -75,
    duplicatePenalty: -50,
    scoreMultiplier: 2.0,
    showTargetsHint: false,
  },
};

export interface GameStats {
  score: number;
  baseScore: number;
  targetsFound: number;
  totalTargets: number;
  wrongClicks: number;
  timeUsed: number;
  isPerfect: boolean;
  cause: CauseId;
  difficulty: GameDifficulty;
  multiplier: number;
}

export interface GameState {
  isActive: boolean;
  isComplete: boolean;
  cause: CauseId;
  targetCountries: string[];
  foundCountries: string[];
  wrongClicks: string[];
  duplicateClicks: number;
  timeRemaining: number;
  score: number;
  startTime: number;
  difficulty: GameDifficulty;
  isPreviewPhase: boolean;
  previewTimeRemaining: number;
  config: DifficultyConfig;
}

const POINTS_CORRECT = 100;
const POINTS_TIME_BONUS = 10; // per second remaining
const POINTS_PERFECT_BONUS = 500;

// Get all countries with critical need for a given cause
const getTargetCountries = (cause: CauseId): string[] => {
  return Object.entries(countries)
    .filter(([_, data]) => data.causeData[cause]?.needLevel === 'critical')
    .map(([id]) => id);
};

// Get a random cause that has at least 1 critical country
const getRandomCause = (): CauseId => {
  const causesWithCritical = causesList.filter(cause => 
    getTargetCountries(cause.id).length > 0
  );
  
  if (causesWithCritical.length === 0) {
    return 'water'; // Fallback
  }
  
  const randomIndex = Math.floor(Math.random() * causesWithCritical.length);
  return causesWithCritical[randomIndex].id;
};

const defaultConfig = DIFFICULTY_CONFIGS.operative;

export function useCriticalResponseGame() {
  const [gameState, setGameState] = useState<GameState>({
    isActive: false,
    isComplete: false,
    cause: 'water',
    targetCountries: [],
    foundCountries: [],
    wrongClicks: [],
    duplicateClicks: 0,
    timeRemaining: defaultConfig.gameDuration,
    score: 0,
    startTime: 0,
    difficulty: 'operative',
    isPreviewPhase: false,
    previewTimeRemaining: 0,
    config: defaultConfig,
  });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previewTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Start the game with selected difficulty
  const startGame = useCallback((difficulty: GameDifficulty = 'operative') => {
    const cause = getRandomCause();
    const targets = getTargetCountries(cause);
    const config = DIFFICULTY_CONFIGS[difficulty];
    const hasPreview = config.previewDuration > 0;
    
    setGameState({
      isActive: true,
      isComplete: false,
      cause,
      targetCountries: targets,
      foundCountries: [],
      wrongClicks: [],
      duplicateClicks: 0,
      timeRemaining: config.gameDuration,
      score: 0,
      startTime: hasPreview ? 0 : Date.now(),
      difficulty,
      isPreviewPhase: hasPreview,
      previewTimeRemaining: config.previewDuration,
      config,
    });
  }, []);

  // Handle country click during game
  const handleCountryClick = useCallback((countryId: string): 'correct' | 'wrong' | 'already' => {
    if (!gameState.isActive || gameState.isComplete || gameState.isPreviewPhase) return 'wrong';
    
    const config = gameState.config;
    
    // Already clicked this country - apply duplicate penalty
    if (gameState.foundCountries.includes(countryId) || gameState.wrongClicks.includes(countryId)) {
      setGameState(prev => ({
        ...prev,
        duplicateClicks: prev.duplicateClicks + 1,
        score: prev.score + config.duplicatePenalty,
      }));
      return 'already';
    }
    
    const isTarget = gameState.targetCountries.includes(countryId);
    
    setGameState(prev => {
      if (isTarget) {
        const newFound = [...prev.foundCountries, countryId];
        const newScore = prev.score + POINTS_CORRECT;
        
        // Check if all targets found
        const allFound = newFound.length === prev.targetCountries.length;
        
        return {
          ...prev,
          foundCountries: newFound,
          score: newScore,
          isComplete: allFound,
        };
      } else {
        return {
          ...prev,
          wrongClicks: [...prev.wrongClicks, countryId],
          score: prev.score + config.wrongClickPenalty,
        };
      }
    });
    
    return isTarget ? 'correct' : 'wrong';
  }, [gameState.isActive, gameState.isComplete, gameState.isPreviewPhase, gameState.foundCountries, gameState.wrongClicks, gameState.targetCountries, gameState.config]);

  // End the game (time up or all found)
  const endGame = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (previewTimerRef.current) {
      clearInterval(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    
    setGameState(prev => {
      const config = prev.config;
      const timeUsed = config.gameDuration - prev.timeRemaining;
      const allFound = prev.foundCountries.length === prev.targetCountries.length;
      const isPerfect = allFound && prev.wrongClicks.length === 0 && prev.duplicateClicks === 0;
      
      let baseScore = prev.score;
      
      // Time bonus only if all targets found
      if (allFound) {
        baseScore += prev.timeRemaining * POINTS_TIME_BONUS;
      }
      
      // Perfect bonus
      if (isPerfect) {
        baseScore += POINTS_PERFECT_BONUS;
      }
      
      // Apply multiplier
      const finalScore = Math.round(baseScore * config.scoreMultiplier);
      
      return {
        ...prev,
        isActive: false,
        isComplete: true,
        score: finalScore,
      };
    });
  }, []);

  // Reset game
  const resetGame = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (previewTimerRef.current) {
      clearInterval(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    
    setGameState({
      isActive: false,
      isComplete: false,
      cause: 'water',
      targetCountries: [],
      foundCountries: [],
      wrongClicks: [],
      duplicateClicks: 0,
      timeRemaining: defaultConfig.gameDuration,
      score: 0,
      startTime: 0,
      difficulty: 'operative',
      isPreviewPhase: false,
      previewTimeRemaining: 0,
      config: defaultConfig,
    });
  }, []);

  // Get game summary for results
  const getGameSummary = useCallback((): GameStats => {
    const config = gameState.config;
    const timeUsed = config.gameDuration - gameState.timeRemaining;
    const allFound = gameState.foundCountries.length === gameState.targetCountries.length;
    const isPerfect = allFound && gameState.wrongClicks.length === 0 && gameState.duplicateClicks === 0;
    
    // Calculate base score before multiplier
    let baseScore = gameState.foundCountries.length * POINTS_CORRECT;
    baseScore += gameState.wrongClicks.length * config.wrongClickPenalty;
    baseScore += gameState.duplicateClicks * config.duplicatePenalty;
    if (allFound) {
      baseScore += gameState.timeRemaining * POINTS_TIME_BONUS;
    }
    if (isPerfect) {
      baseScore += POINTS_PERFECT_BONUS;
    }
    
    return {
      score: gameState.score,
      baseScore,
      targetsFound: gameState.foundCountries.length,
      totalTargets: gameState.targetCountries.length,
      wrongClicks: gameState.wrongClicks.length,
      timeUsed,
      isPerfect,
      cause: gameState.cause,
      difficulty: gameState.difficulty,
      multiplier: config.scoreMultiplier,
    };
  }, [gameState]);

  // Preview phase timer effect
  useEffect(() => {
    if (gameState.isActive && gameState.isPreviewPhase && gameState.previewTimeRemaining > 0) {
      previewTimerRef.current = setInterval(() => {
        setGameState(prev => {
          if (prev.previewTimeRemaining <= 1) {
            return { 
              ...prev, 
              previewTimeRemaining: 0,
              isPreviewPhase: false,
              startTime: Date.now(),
            };
          }
          return { ...prev, previewTimeRemaining: prev.previewTimeRemaining - 1 };
        });
      }, 1000);
      
      return () => {
        if (previewTimerRef.current) {
          clearInterval(previewTimerRef.current);
          previewTimerRef.current = null;
        }
      };
    }
  }, [gameState.isActive, gameState.isPreviewPhase]);

  // Main game timer effect
  useEffect(() => {
    if (gameState.isActive && !gameState.isComplete && !gameState.isPreviewPhase && gameState.timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setGameState(prev => {
          if (prev.timeRemaining <= 1) {
            return { ...prev, timeRemaining: 0 };
          }
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        });
      }, 1000);
      
      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      };
    }
  }, [gameState.isActive, gameState.isComplete, gameState.isPreviewPhase]);

  // End game when time runs out
  useEffect(() => {
    if (gameState.isActive && !gameState.isPreviewPhase && gameState.timeRemaining === 0 && !gameState.isComplete) {
      endGame();
    }
  }, [gameState.isActive, gameState.isPreviewPhase, gameState.timeRemaining, gameState.isComplete, endGame]);

  // End game when all targets found
  useEffect(() => {
    if (gameState.isActive && 
        !gameState.isPreviewPhase &&
        gameState.foundCountries.length === gameState.targetCountries.length && 
        gameState.targetCountries.length > 0 &&
        !gameState.isComplete) {
      endGame();
    }
  }, [gameState.isActive, gameState.isPreviewPhase, gameState.foundCountries.length, gameState.targetCountries.length, gameState.isComplete, endGame]);

  // Check if a country is a target
  const isTarget = useCallback((countryId: string): boolean => {
    return gameState.targetCountries.includes(countryId);
  }, [gameState.targetCountries]);

  // Check if a country was found
  const isFound = useCallback((countryId: string): boolean => {
    return gameState.foundCountries.includes(countryId);
  }, [gameState.foundCountries]);

  // Check if a country was a wrong click
  const isWrongClick = useCallback((countryId: string): boolean => {
    return gameState.wrongClicks.includes(countryId);
  }, [gameState.wrongClicks]);

  return {
    gameState,
    startGame,
    handleCountryClick,
    endGame,
    resetGame,
    getGameSummary,
    isTarget,
    isFound,
    isWrongClick,
    causeName: causes[gameState.cause]?.name || 'Unknown',
  };
}
