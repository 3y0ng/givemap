import { memo } from 'react';
import { X, Lock, MapPin, Radar, Globe, Globe2, AlertTriangle, FileText, BookOpen, 
         Crosshair, Users, Network, Flame, Zap } from 'lucide-react';
import type { MissionProgress } from '@/hooks/useMissionProgress';
import { achievements, getUnlockedAchievements } from '@/data/achievements';

interface AchievementsPanelProps {
  progress: MissionProgress;
  onClose: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin, Radar, Globe, Globe2, AlertTriangle, FileText, BookOpen,
  Crosshair, Users, Network, Flame, Zap,
};

export const AchievementsPanel = memo(function AchievementsPanel({ 
  progress, 
  onClose 
}: AchievementsPanelProps) {
  const unlocked = getUnlockedAchievements(progress);
  const unlockedIds = new Set(unlocked.map(a => a.id));

  const categoryLabels = {
    exploration: 'Reconnaissance',
    awareness: 'Intelligence',
    engagement: 'Operations',
  };

  const groupedAchievements = {
    exploration: achievements.filter(a => a.category === 'exploration'),
    awareness: achievements.filter(a => a.category === 'awareness'),
    engagement: achievements.filter(a => a.category === 'engagement'),
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border z-50 animate-slide-in-right overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Crosshair className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Mission Commendations</h2>
              <p className="text-xs text-muted-foreground font-mono">
                {unlocked.length}/{achievements.length} UNLOCKED
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {(Object.keys(groupedAchievements) as Array<keyof typeof groupedAchievements>).map(category => (
            <div key={category}>
              <h3 className="stat-label mb-3 text-primary">{categoryLabels[category]}</h3>
              <div className="grid gap-2">
                {groupedAchievements[category].map(achievement => {
                  const isUnlocked = unlockedIds.has(achievement.id);
                  const Icon = iconMap[achievement.icon] || MapPin;
                  
                  return (
                    <div
                      key={achievement.id}
                      className={`
                        flex items-center gap-3 p-3 rounded-lg border transition-all
                        ${isUnlocked 
                          ? 'bg-primary/5 border-primary/30 hud-bracket' 
                          : 'bg-muted/30 border-border opacity-60'
                        }
                      `}
                    >
                      <div className={`
                        h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0
                        ${isUnlocked ? 'bg-primary/20' : 'bg-muted'}
                      `}>
                        {isUnlocked ? (
                          <Icon className="h-5 w-5 text-primary" />
                        ) : (
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium text-sm ${isUnlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {achievement.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {achievement.description}
                        </p>
                      </div>
                      {isUnlocked && (
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="p-4 border-t border-border bg-secondary/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-mono text-lg font-semibold text-foreground">{progress.exploredCountries.length}</p>
              <p className="stat-label">Zones</p>
            </div>
            <div>
              <p className="font-mono text-lg font-semibold text-foreground">{progress.storiesRead.length}</p>
              <p className="stat-label">Reports</p>
            </div>
            <div>
              <p className="font-mono text-lg font-semibold text-foreground">{progress.currentStreak}</p>
              <p className="stat-label">Streak</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
});
