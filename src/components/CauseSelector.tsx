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
    <div className="flex items-center gap-1 p-1 bg-card rounded-lg border border-border shadow-soft-sm">
      {Object.values(causes).map((cause) => {
        const Icon = iconMap[cause.id];
        const isSelected = selectedCause === cause.id;
        
        return (
          <button
            key={cause.id}
            onClick={() => onCauseChange(cause.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200',
              isSelected
                ? 'bg-primary text-primary-foreground shadow-soft-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            )}
            aria-pressed={isSelected}
          >
            <Icon className="h-4 w-4" />
            <span>{cause.name}</span>
          </button>
        );
      })}
    </div>
  );
}
