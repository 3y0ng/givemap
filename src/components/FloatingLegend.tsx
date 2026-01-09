import { memo } from 'react';
import type { NeedLevel } from '@/data/countries';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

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
  const isMobile = useIsMobile();

  return (
    <div className={cn(
      'floating-legend hud-bracket animate-fade-in-up',
      isMobile && 'max-w-[calc(100vw-140px)]',
      className
    )}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Threat Level</p>
        {!isMobile && (
          <div className="flex items-center gap-1.5">
            <span className="status-indicator status-active" />
            <span className="text-[9px] uppercase tracking-wider text-primary font-mono">Active</span>
          </div>
        )}
      </div>
      <div className={cn(
        'flex items-center',
        isMobile ? 'gap-2 flex-wrap' : 'gap-4'
      )}>
        {levels.map((level, index) => (
          <div 
            key={level} 
            className={cn(
              'flex items-center gap-1.5 transition-all duration-200 cursor-default group',
              !isMobile && 'gap-2 hover:scale-105',
              `stagger-${index + 1}`
            )}
          >
            <div 
              className={cn(
                'w-3 h-3 rounded-sm shadow-sm transition-shadow duration-200',
                needLevelColors[level],
                level === 'critical' && 'animate-pulse-soft shadow-destructive/30'
              )} 
            />
            <span className={cn(
              'uppercase tracking-wider text-muted-foreground font-mono group-hover:text-foreground transition-colors',
              isMobile ? 'text-[9px]' : 'text-[10px]'
            )}>
              {needLevelLabels[level]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});