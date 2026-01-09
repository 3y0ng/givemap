import { Brain, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PreviewOverlayProps {
  timeRemaining: number;
  difficultyName: string;
  causeName: string;
}

export function PreviewOverlay({ timeRemaining, difficultyName, causeName }: PreviewOverlayProps) {
  return (
    <div className="fixed inset-0 z-[55] pointer-events-none flex items-center justify-center">
      {/* Pulsing border effect */}
      <div className="absolute inset-4 rounded-xl border-4 border-purple-500/50 animate-pulse" />
      
      {/* Central countdown */}
      <div className="glass-panel border-2 border-purple-400/50 rounded-xl p-8 text-center animate-scale-in shadow-2xl shadow-purple-500/20">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Eye className="h-5 w-5 text-purple-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400">
            Intel Briefing
          </span>
          <Eye className="h-5 w-5 text-purple-400" />
        </div>
        
        <div className="flex items-center justify-center gap-3 mb-4">
          <Brain className="h-8 w-8 text-purple-400 animate-pulse" />
          <h2 className="text-2xl md:text-3xl font-bold font-mono text-foreground">
            MEMORIZE TARGETS
          </h2>
          <Brain className="h-8 w-8 text-purple-400 animate-pulse" />
        </div>
        
        <div className={cn(
          "text-6xl md:text-8xl font-bold font-mono mb-4 transition-transform",
          timeRemaining <= 2 && "text-need-critical animate-pulse scale-110"
        )}>
          {timeRemaining}
        </div>
        
        <p className="text-sm text-muted-foreground font-mono">
          Locate all <span className="text-primary">{causeName}</span> critical zones
        </p>
        
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-mono uppercase">
          {difficultyName} Mode
        </div>
      </div>
    </div>
  );
}
