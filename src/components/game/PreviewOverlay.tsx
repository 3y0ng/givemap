import { Brain, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PreviewOverlayProps {
  timeRemaining: number;
  difficultyName: string;
  causeName: string;
}

export function PreviewOverlay({ timeRemaining, difficultyName, causeName }: PreviewOverlayProps) {
  return (
    <div className="fixed inset-0 z-[55] pointer-events-none">
      {/* Pulsing border effect */}
      <div className="absolute inset-4 rounded-xl border-4 border-purple-500/50 animate-pulse" />
      
      {/* Top banner - doesn't block map */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 glass-panel border-2 border-purple-400/50 rounded-xl px-6 py-3 text-center animate-scale-in shadow-2xl shadow-purple-500/20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-purple-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400">
              Intel Briefing
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-400 animate-pulse" />
            <span className="text-lg font-bold font-mono text-foreground">
              MEMORIZE TARGETS
            </span>
          </div>
          
          <div className={cn(
            "text-3xl font-bold font-mono px-3 py-1 rounded-lg bg-background/50 min-w-[3rem] text-center",
            timeRemaining <= 2 && "text-need-critical animate-pulse"
          )}>
            {timeRemaining}
          </div>
          
          <div className="text-sm text-muted-foreground font-mono">
            Find <span className="text-primary">{causeName}</span> zones
          </div>
          
          <div className="px-2 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-mono uppercase">
            {difficultyName}
          </div>
        </div>
      </div>
    </div>
  );
}
