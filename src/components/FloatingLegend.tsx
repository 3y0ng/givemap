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
      isMobile && 'max-w-[calc(100vw-24px)] py-2 px-3',
      className
    )}>
      {!isMobile && (
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Threat Level</p>
          <div className="flex items-center gap-1.5">
            <span className="status-indicator status-active" />
            <span className="text-[9px] uppercase tracking-wider text-primary font-mono">Active</span>
          </div>
        </div>
      )}
      <div className={cn(
        'flex items-center',
        isMobile ? 'gap-3 justify-between' : 'gap-4'
      )}>
        {isMobile && (
          <p className="text-[8px] uppercase tracking-widest text-muted-foreground font-mono shrink-0">Threat</p>
        )}
        {levels.map((level, index) => (
          <div 
            key={level} 
            className={cn(
              'flex items-center gap-1 transition-all duration-200 cursor-default group',
              !isMobile && 'gap-2 hover:scale-105',
              `stagger-${index + 1}`
            )}
          >
            <div 
              className={cn(
                'rounded-sm shadow-sm transition-shadow duration-200',
                isMobile ? 'w-2.5 h-2.5' : 'w-3 h-3',
                needLevelColors[level],
                level === 'critical' && 'animate-pulse-soft shadow-destructive/30'
              )} 
            />
            <span className={cn(
              'uppercase tracking-wider text-muted-foreground font-mono group-hover:text-foreground transition-colors',
              isMobile ? 'text-[8px]' : 'text-[10px]'
            )}>
              {needLevelLabels[level]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});