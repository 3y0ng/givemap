import { Trophy, Target, XCircle, Clock, Sparkles, RotateCcw, ArrowLeft, Brain, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { GameStats } from '@/hooks/useCriticalResponseGame';
import { DIFFICULTY_CONFIGS } from '@/hooks/useCriticalResponseGame';
import { causes } from '@/data/causes';
import { cn } from '@/lib/utils';

interface GameResultsProps {
  stats: GameStats;
  onPlayAgain: () => void;
  onClose: () => void;
}

const getGrade = (stats: GameStats): { grade: string; label: string; color: string } => {
  const percentage = stats.totalTargets > 0 
    ? (stats.targetsFound / stats.totalTargets) * 100 
    : 0;
  
  // Adjust expectations based on difficulty
  const config = DIFFICULTY_CONFIGS[stats.difficulty];
  const isMemoryMode = config.previewDuration > 0;
  
  if (stats.isPerfect) {
    return { grade: 'S', label: 'PERFECT', color: 'text-yellow-400' };
  }
  
  // Memory modes are harder, so be more lenient with grading
  if (isMemoryMode) {
    if (percentage === 100) {
      return { grade: 'A', label: 'EXCELLENT', color: 'text-primary' };
    }
    if (percentage >= 60) {
      return { grade: 'B', label: 'GOOD', color: 'text-green-400' };
    }
    if (percentage >= 40) {
      return { grade: 'C', label: 'PASS', color: 'text-need-moderate' };
    }
  } else {
    if (percentage === 100) {
      return { grade: 'A', label: 'EXCELLENT', color: 'text-primary' };
    }
    if (percentage >= 75) {
      return { grade: 'B', label: 'GOOD', color: 'text-green-400' };
    }
    if (percentage >= 50) {
      return { grade: 'C', label: 'PASS', color: 'text-need-moderate' };
    }
  }
  
  return { grade: 'F', label: 'FAILED', color: 'text-need-critical' };
};

const difficultyColors: Record<string, string> = {
  recruit: 'text-green-400 bg-green-500/10 border-green-400/30',
  operative: 'text-primary bg-primary/10 border-primary/30',
  commander: 'text-purple-400 bg-purple-500/10 border-purple-400/30',
  legend: 'text-yellow-400 bg-yellow-500/10 border-yellow-400/30',
};

export function GameResults({ stats, onPlayAgain, onClose }: GameResultsProps) {
  const grade = getGrade(stats);
  const allFound = stats.targetsFound === stats.totalTargets;
  const causeInfo = causes[stats.cause];
  const config = DIFFICULTY_CONFIGS[stats.difficulty];
  const isMemoryMode = config.previewDuration > 0;
  
  // Calculate score breakdown
  const baseTargetScore = stats.targetsFound * 100;
  const wrongPenalty = Math.abs(stats.wrongClicks * config.wrongClickPenalty);
  const timeBonus = allFound ? (config.gameDuration - stats.timeUsed) * 10 : 0;
  const perfectBonus = stats.isPerfect ? 500 : 0;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel border border-primary/30 rounded-xl p-6 md:p-8 max-w-md w-full animate-scale-in">
        {/* Header */}
        <div className="text-center mb-6">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-2">
            Operation Complete
          </p>
          <h2 className={cn(
            "text-4xl md:text-5xl font-bold font-mono mb-1",
            grade.color
          )}>
            {grade.grade}
          </h2>
          <p className={cn("text-sm font-mono uppercase tracking-wider", grade.color)}>
            {grade.label}
          </p>
          
          {/* Difficulty Badge */}
          <div className={cn(
            "inline-flex items-center gap-1 mt-3 px-3 py-1 rounded-full text-xs font-mono uppercase border",
            difficultyColors[stats.difficulty]
          )}>
            {isMemoryMode && <Brain className="h-3 w-3" />}
            {config.name}
            <span className="opacity-60">({stats.multiplier}x)</span>
          </div>
        </div>

        {/* Mission Status */}
        <div className={cn(
          "text-center py-3 px-4 rounded-lg mb-6 border",
          allFound 
            ? "bg-green-500/10 border-green-500/30 text-green-400"
            : "bg-need-critical/10 border-need-critical/30 text-need-critical"
        )}>
          <p className="text-sm font-mono uppercase tracking-wider">
            {allFound ? 'All Targets Located' : 'Time Expired'}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {causeInfo?.name} Crisis Response
          </p>
        </div>

        {/* Score Breakdown */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4" />
              <span>Targets Found ({stats.targetsFound}/{stats.totalTargets})</span>
            </div>
            <span className="font-mono text-primary">+{baseTargetScore}</span>
          </div>
          
          {stats.wrongClicks > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <XCircle className="h-4 w-4" />
                <span>Wrong Clicks ({stats.wrongClicks})</span>
              </div>
              <span className="font-mono text-need-critical">-{wrongPenalty}</span>
            </div>
          )}
          
          {timeBonus > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Time Bonus ({config.gameDuration - stats.timeUsed}s left)</span>
              </div>
              <span className="font-mono text-primary">+{timeBonus}</span>
            </div>
          )}
          
          {perfectBonus > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-yellow-400">
                <Sparkles className="h-4 w-4" />
                <span>Perfect Bonus</span>
              </div>
              <span className="font-mono text-yellow-400">+{perfectBonus}</span>
            </div>
          )}
          
          {/* Multiplier row */}
          {stats.multiplier !== 1 && (
            <div className="flex items-center justify-between text-sm pt-2 border-t border-border/30">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="h-4 w-4" />
                <span>Difficulty Multiplier</span>
              </div>
              <span className={cn("font-mono", difficultyColors[stats.difficulty].split(' ')[0])}>
                ×{stats.multiplier}
              </span>
            </div>
          )}
          
          <div className="pt-3 border-t border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                <span className="font-semibold">Final Score</span>
              </div>
              <span className="font-mono text-xl font-bold text-primary">{stats.score}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Return
          </Button>
          <Button
            onClick={onPlayAgain}
            className="flex-1"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Play Again
          </Button>
        </div>
      </div>
    </div>
  );
}
