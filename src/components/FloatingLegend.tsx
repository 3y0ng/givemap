import { memo } from 'react';
import type { NeedLevel } from '@/data/countries';
import { cn } from '@/lib/utils';

interface FloatingLegendProps {
  className?: string;
}

const needLevelColors: Record<NeedLevel, string> = {
  critical: 'bg-need-critical',
  high: 'bg-need-high',
  moderate: 'bg-need-moderate',
  low: 'bg-need-low',
  none: 'bg-need-none',
};

const needLevelLabels: Record<NeedLevel, string> = {
  critical: 'Critical',
  high: 'High',
  moderate: 'Moderate',
  low: 'Low',
  none: 'None',
};

export const FloatingLegend = memo(function FloatingLegend({ className }: FloatingLegendProps) {
  const levels: NeedLevel[] = ['critical', 'high', 'moderate', 'low'];

  return (
    <div className={cn(
      'floating-legend animate-fade-in-up',
      className
    )}>
      <p className="text-xs font-medium text-muted-foreground mb-2.5">Need Level</p>
      <div className="flex items-center gap-3">
        {levels.map((level, index) => (
          <div 
            key={level} 
            className={cn(
              'flex items-center gap-1.5 transition-transform duration-200 hover:scale-105 cursor-default',
              `stagger-${index + 1}`
            )}
          >
            <div 
              className={cn(
                'w-3 h-3 rounded-sm shadow-sm',
                needLevelColors[level],
                level === 'critical' && 'animate-pulse-soft'
              )} 
            />
            <span className="text-xs text-muted-foreground">{needLevelLabels[level]}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
