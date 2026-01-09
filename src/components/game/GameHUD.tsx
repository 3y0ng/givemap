import { Timer, Target, X, Crosshair } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface GameHUDProps {
  timeRemaining: number;
  score: number;
  targetsFound: number;
  totalTargets: number;
  causeName: string;
  onExit: () => void;
}

export function GameHUD({
  timeRemaining,
  score,
  targetsFound,
  totalTargets,
  causeName,
  onExit,
}: GameHUDProps) {
  const isLowTime = timeRemaining <= 10;
  const isCriticalTime = timeRemaining <= 5;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4">
      <div className="glass-panel border border-primary/30 rounded-lg p-3 md:p-4">
        {/* Top row - Timer, Targets, Score */}
        <div className="flex items-center justify-between gap-4">
          {/* Timer */}
          <div className={cn(
            "flex items-center gap-2 font-mono text-lg md:text-xl font-bold transition-colors",
            isCriticalTime && "text-need-critical animate-pulse",
            isLowTime && !isCriticalTime && "text-need-high",
            !isLowTime && "text-primary"
          )}>
            <Timer className={cn(
              "h-5 w-5 md:h-6 md:w-6",
              isCriticalTime && "animate-bounce"
            )} />
            <span>{String(timeRemaining).padStart(2, '0')}s</span>
          </div>

          {/* Targets */}
          <div className="flex items-center gap-2 text-foreground">
            <Target className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <span className="font-mono text-sm md:text-base">
              <span className="text-primary font-bold">{targetsFound}</span>
              <span className="text-muted-foreground">/{totalTargets}</span>
            </span>
          </div>

          {/* Score */}
          <div className="flex items-center gap-2 text-foreground">
            <Crosshair className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <span className={cn(
              "font-mono text-sm md:text-base font-bold transition-transform",
              score > 0 && "text-primary"
            )}>
              {score}
            </span>
          </div>

          {/* Exit */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onExit}
            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted/50"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Bottom row - Cause name */}
        <div className="mt-2 pt-2 border-t border-border/50">
          <p className="text-[10px] md:text-xs uppercase tracking-widest text-center font-mono text-muted-foreground">
            Mission: Locate all <span className="text-primary">{causeName}</span> critical zones
          </p>
        </div>
      </div>
    </div>
  );
}
