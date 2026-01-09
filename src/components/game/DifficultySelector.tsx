import { Shield, Crosshair, Brain, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { GameDifficulty, DifficultyConfig } from '@/hooks/useCriticalResponseGame';
import { DIFFICULTY_CONFIGS } from '@/hooks/useCriticalResponseGame';

interface DifficultySelectorProps {
  onSelect: (difficulty: GameDifficulty) => void;
  onClose: () => void;
}

const difficultyIcons: Record<GameDifficulty, React.ReactNode> = {
  recruit: <Shield className="h-6 w-6" />,
  operative: <Crosshair className="h-6 w-6" />,
  commander: <Brain className="h-6 w-6" />,
  legend: <Crown className="h-6 w-6" />,
};

const difficultyColors: Record<GameDifficulty, string> = {
  recruit: 'text-green-400 border-green-400/30 hover:border-green-400/60 hover:bg-green-400/10',
  operative: 'text-primary border-primary/30 hover:border-primary/60 hover:bg-primary/10',
  commander: 'text-purple-400 border-purple-400/30 hover:border-purple-400/60 hover:bg-purple-400/10',
  legend: 'text-yellow-400 border-yellow-400/30 hover:border-yellow-400/60 hover:bg-yellow-400/10',
};

const getDifficultyDetails = (config: DifficultyConfig, difficulty: GameDifficulty) => {
  const details: string[] = [];
  details.push(`${config.gameDuration}s`);
  
  if (config.previewDuration > 0) {
    details.push(`${config.previewDuration}s preview`);
  }
  
  if (config.wrongClickPenalty === 0) {
    details.push('No penalty');
  } else {
    details.push(`${config.wrongClickPenalty} wrong`);
  }
  
  return details;
};

export function DifficultySelector({ onSelect, onClose }: DifficultySelectorProps) {
  const difficulties: GameDifficulty[] = ['recruit', 'operative', 'commander', 'legend'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-sm">
      <div className="glass-panel border border-primary/30 rounded-xl p-6 md:p-8 max-w-2xl w-full animate-scale-in">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-2">
            Operation: Critical Response
          </p>
          <h2 className="text-2xl md:text-3xl font-bold font-mono text-primary mb-2">
            SELECT CLEARANCE LEVEL
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose your mission difficulty
          </p>
        </div>

        {/* Difficulty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {difficulties.map((difficulty) => {
            const config = DIFFICULTY_CONFIGS[difficulty];
            const details = getDifficultyDetails(config, difficulty);
            const isMemoryMode = config.previewDuration > 0;

            return (
              <button
                key={difficulty}
                onClick={() => onSelect(difficulty)}
                className={cn(
                  "relative p-4 rounded-lg border-2 transition-all duration-200 text-left",
                  "bg-background/50 hover:scale-[1.02] active:scale-[0.98]",
                  difficultyColors[difficulty]
                )}
              >
                {/* Memory mode badge */}
                {isMemoryMode && (
                  <div className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-purple-500/20 text-purple-400 border border-purple-400/30">
                    Memory
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-lg bg-current/10", difficultyColors[difficulty].split(' ')[0])}>
                    {difficultyIcons[difficulty]}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-mono font-bold text-lg">{config.name}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{config.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {details.map((detail, i) => (
                        <span key={i} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted/50 text-muted-foreground">
                          {detail}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2 text-xs font-mono">
                      <span className="text-muted-foreground">Score: </span>
                      <span className={difficultyColors[difficulty].split(' ')[0]}>
                        {config.scoreMultiplier}x
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Memory Mode Explanation */}
        <div className="text-center mb-6 p-3 rounded-lg bg-purple-500/10 border border-purple-400/20">
          <p className="text-xs text-purple-300">
            <Brain className="h-3 w-3 inline mr-1" />
            <strong>Memory modes</strong> show targets briefly, then hide them. Memorize fast!
          </p>
        </div>

        {/* Close Button */}
        <div className="flex justify-center">
          <Button variant="outline" onClick={onClose} className="px-8">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
