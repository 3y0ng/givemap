import { memo, useState } from 'react';
import { Target, Flame, Award, ChevronRight } from 'lucide-react';
import type { MissionProgress } from '@/hooks/useMissionProgress';
import { getUnlockedAchievements, achievements } from '@/data/achievements';
import { countries } from '@/data/countries';
import { AchievementsPanel } from './AchievementsPanel';

interface MissionHUDProps {
  progress: MissionProgress;
}

export const MissionHUD = memo(function MissionHUD({ progress }: MissionHUDProps) {
  const [showAchievements, setShowAchievements] = useState(false);
  
  const totalCountries = Object.keys(countries).length;
  const exploredCount = progress.exploredCountries.length;
  const exploredPercent = Math.round((exploredCount / totalCountries) * 100);
  
  const unlockedCount = getUnlockedAchievements(progress).length;
  const totalAchievements = achievements.length;

  return (
    <>
      <div className="fixed top-20 right-4 z-20 flex flex-col gap-2 animate-fade-in">
        {/* Exploration Progress */}
        <div className="tactical-panel hud-bracket px-3 py-2 min-w-[160px]">
          <div className="flex items-center gap-2 mb-1.5">
            <Target className="h-3.5 w-3.5 text-primary" />
            <span className="stat-label">Zones Explored</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-semibold text-foreground">
              {exploredCount}
              <span className="text-muted-foreground text-sm">/{totalCountries}</span>
            </span>
            <span className="text-xs text-primary font-mono">{exploredPercent}%</span>
          </div>
          {/* Progress bar */}
          <div className="mt-1.5 h-1 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${exploredPercent}%` }}
            />
          </div>
        </div>

        {/* Streak Counter */}
        {progress.currentStreak > 0 && (
          <div className="tactical-panel px-3 py-2 flex items-center gap-2">
            <Flame className={`h-4 w-4 ${progress.currentStreak >= 3 ? 'text-accent' : 'text-muted-foreground'}`} />
            <div className="flex flex-col">
              <span className="stat-label">Streak</span>
              <span className="font-mono text-sm font-semibold text-foreground">
                Day {progress.currentStreak}
              </span>
            </div>
          </div>
        )}

        {/* Achievements Button */}
        <button
          onClick={() => setShowAchievements(true)}
          className="tactical-panel px-3 py-2 flex items-center justify-between gap-2 hover:bg-secondary/50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />
            <div className="flex flex-col items-start">
              <span className="stat-label">Commendations</span>
              <span className="font-mono text-sm font-semibold text-foreground">
                {unlockedCount}/{totalAchievements}
              </span>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </button>
      </div>

      {/* Achievements Panel */}
      {showAchievements && (
        <AchievementsPanel 
          progress={progress} 
          onClose={() => setShowAchievements(false)} 
        />
      )}
    </>
  );
});
