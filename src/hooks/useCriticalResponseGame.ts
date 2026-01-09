import { useState, useCallback, useEffect, useRef } from 'react';
import type { CauseId } from '@/data/causes';
import { causes, causesList } from '@/data/causes';
import { countries } from '@/data/countries';

export interface GameStats {
  score: number;
  targetsFound: number;
  totalTargets: number;
  wrongClicks: number;
  timeUsed: number;
  isPerfect: boolean;
  cause: CauseId;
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
}

const GAME_DURATION = 30; // seconds (harder time limit)
const POINTS_CORRECT = 100;
const POINTS_WRONG = -50; // increased penalty for wrong clicks
const POINTS_DUPLICATE = -25; // penalty for clicking same country twice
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

export function useCriticalResponseGame() {
  const [gameState, setGameState] = useState<GameState>({
    isActive: false,
    isComplete: false,
    cause: 'water',
    targetCountries: [],
    foundCountries: [],
    wrongClicks: [],
    duplicateClicks: 0,
    timeRemaining: GAME_DURATION,
    score: 0,
    startTime: 0,
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Start the game
  const startGame = useCallback(() => {
    const cause = getRandomCause();
    const targets = getTargetCountries(cause);
    
    setGameState({
      isActive: true,
      isComplete: false,
      cause,
      targetCountries: targets,
      foundCountries: [],
      wrongClicks: [],
      duplicateClicks: 0,
      timeRemaining: GAME_DURATION,
      score: 0,
      startTime: Date.now(),
    });
  }, []);

  // Handle country click during game
  const handleCountryClick = useCallback((countryId: string): 'correct' | 'wrong' | 'already' => {
    if (!gameState.isActive || gameState.isComplete) return 'wrong';
    
    // Already clicked this country - apply duplicate penalty
    if (gameState.foundCountries.includes(countryId) || gameState.wrongClicks.includes(countryId)) {
      setGameState(prev => ({
        ...prev,
        duplicateClicks: prev.duplicateClicks + 1,
        score: prev.score + POINTS_DUPLICATE,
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
          score: prev.score + POINTS_WRONG,
        };
      }
    });
    
    return isTarget ? 'correct' : 'wrong';
  }, [gameState.isActive, gameState.isComplete, gameState.foundCountries, gameState.wrongClicks, gameState.targetCountries]);

  // End the game (time up or all found)
  const endGame = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    setGameState(prev => {
      const timeUsed = GAME_DURATION - prev.timeRemaining;
      const allFound = prev.foundCountries.length === prev.targetCountries.length;
      const isPerfect = allFound && prev.wrongClicks.length === 0;
      
      let finalScore = prev.score;
      
      // Time bonus only if all targets found
      if (allFound) {
        finalScore += prev.timeRemaining * POINTS_TIME_BONUS;
      }
      
      // Perfect bonus
      if (isPerfect) {
        finalScore += POINTS_PERFECT_BONUS;
      }
      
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
    
    setGameState({
      isActive: false,
      isComplete: false,
      cause: 'water',
      targetCountries: [],
      foundCountries: [],
      wrongClicks: [],
      duplicateClicks: 0,
      timeRemaining: GAME_DURATION,
      score: 0,
      startTime: 0,
    });
  }, []);

  // Get game summary for results
  const getGameSummary = useCallback((): GameStats => {
    const timeUsed = GAME_DURATION - gameState.timeRemaining;
    const allFound = gameState.foundCountries.length === gameState.targetCountries.length;
    const isPerfect = allFound && gameState.wrongClicks.length === 0;
    
    return {
      score: gameState.score,
      targetsFound: gameState.foundCountries.length,
      totalTargets: gameState.targetCountries.length,
      wrongClicks: gameState.wrongClicks.length,
      timeUsed,
      isPerfect,
      cause: gameState.cause,
    };
  }, [gameState]);

  // Timer effect
  useEffect(() => {
    if (gameState.isActive && !gameState.isComplete && gameState.timeRemaining > 0) {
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
  }, [gameState.isActive, gameState.isComplete]);

  // End game when time runs out
  useEffect(() => {
    if (gameState.isActive && gameState.timeRemaining === 0 && !gameState.isComplete) {
      endGame();
    }
  }, [gameState.isActive, gameState.timeRemaining, gameState.isComplete, endGame]);

  // End game when all targets found
  useEffect(() => {
    if (gameState.isActive && 
        gameState.foundCountries.length === gameState.targetCountries.length && 
        gameState.targetCountries.length > 0 &&
        !gameState.isComplete) {
      endGame();
    }
  }, [gameState.isActive, gameState.foundCountries.length, gameState.targetCountries.length, gameState.isComplete, endGame]);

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
