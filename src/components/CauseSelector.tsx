import { Droplet, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CauseId } from '@/data/causes';
import { causes } from '@/data/causes';

interface CauseSelectorProps {
  selectedCause: CauseId;
  onCauseChange: (cause: CauseId) => void;
}

const iconMap = {
  water: Droplet,
  education: BookOpen,
};

export function CauseSelector({ selectedCause, onCauseChange }: CauseSelectorProps) {
  return (
    <div className="relative flex items-center gap-1 p-1.5 glass-panel rounded-xl animate-scale-in">
      {Object.values(causes).map((cause) => {
        const Icon = iconMap[cause.id];
        const isSelected = selectedCause === cause.id;
        
        return (
          <button
            key={cause.id}
            onClick={() => onCauseChange(cause.id)}
            className={cn(
              'relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300',
              isSelected
                ? 'bg-primary text-primary-foreground shadow-glow'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
            )}
            aria-pressed={isSelected}
          >
            <Icon 
              className={cn(
                'h-4 w-4 transition-transform duration-300',
                isSelected && 'scale-110'
              )} 
            />
            <span>{cause.name}</span>
            {isSelected && (
              <span className="absolute inset-0 rounded-lg bg-primary/10 animate-pulse-soft pointer-events-none" />
            )}
          </button>
        );
      })}
    </div>
  );
}
