import { memo, useEffect } from 'react';
import { Award, MapPin, Radar, Globe, Globe2, AlertTriangle, FileText, BookOpen, 
         Crosshair, Users, Network, Flame, Zap } from 'lucide-react';
import type { Achievement } from '@/data/achievements';

interface AchievementToastProps {
  achievement: Achievement;
  onDismiss: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin, Radar, Globe, Globe2, AlertTriangle, FileText, BookOpen,
  Crosshair, Users, Network, Flame, Zap,
};

export const AchievementToast = memo(function AchievementToast({ 
  achievement, 
  onDismiss 
}: AchievementToastProps) {
  const Icon = iconMap[achievement.icon] || Award;

  useEffect(() => {
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
      <div className="tactical-panel hud-bracket px-4 py-3 flex items-center gap-3 shadow-lg border-primary/30">
        <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center animate-pulse">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="stat-label text-primary mb-0.5">Commendation Unlocked</p>
          <p className="font-semibold text-foreground text-sm">{achievement.name}</p>
          <p className="text-xs text-muted-foreground">{achievement.description}</p>
        </div>
      </div>
    </div>
  );
});
