import { Timer, Target, X, Crosshair, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface GameHUDProps {
  timeRemaining: number;
  score: number;
  targetsFound: number;
  totalTargets: number;
  causeName: string;
  difficulty: string;
  isMemoryMode: boolean;
  onExit: () => void;
}

export function GameHUD({
  timeRemaining,
  score,
  targetsFound,
  totalTargets,
  causeName,
  difficulty,
  isMemoryMode,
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
              score > 0 && "text-primary",
              score < 0 && "text-need-critical"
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

        {/* Bottom row - Cause name and difficulty badge */}
        <div className="mt-2 pt-2 border-t border-border/50 flex items-center justify-between">
          <p className="text-[10px] md:text-xs uppercase tracking-widest font-mono text-muted-foreground">
            Mission: Locate all <span className="text-primary">{causeName}</span> critical zones
          </p>
          <div className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase",
            isMemoryMode 
              ? "bg-purple-500/20 text-purple-400 border border-purple-400/30"
              : "bg-primary/20 text-primary border border-primary/30"
          )}>
            {isMemoryMode && <Brain className="h-3 w-3" />}
            {difficulty}
          </div>
        </div>
      </div>
    </div>
  );
}
