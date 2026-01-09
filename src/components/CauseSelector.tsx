import { Droplet, BookOpen, HeartPulse, Utensils, Leaf, Siren } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CauseId } from '@/data/causes';
import { causes } from '@/data/causes';
import { useIsMobile } from '@/hooks/use-mobile';

interface CauseSelectorProps {
  selectedCause: CauseId;
  onCauseChange: (cause: CauseId) => void;
}

const iconMap = {
  water: Droplet,
  education: BookOpen,
  healthcare: HeartPulse,
  hunger: Utensils,
  climate: Leaf,
  emergency: Siren,
};

export function CauseSelector({ selectedCause, onCauseChange }: CauseSelectorProps) {
  const isMobile = useIsMobile();

  return (
    <div className="relative flex flex-wrap items-center justify-center gap-1 p-1 tactical-panel rounded-lg animate-scale-in border border-primary/20">
      {Object.values(causes).map((cause) => {
        const Icon = iconMap[cause.id];
        const isSelected = selectedCause === cause.id;
        
        return (
          <button
            key={cause.id}
            onClick={() => onCauseChange(cause.id)}
            title={cause.description}
            className={cn(
              'relative flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-all duration-300',
              isMobile ? 'px-2 py-1.5' : 'px-3 py-2',
              isSelected
                ? 'bg-primary text-primary-foreground shadow-tactical'
                : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
            )}
            aria-pressed={isSelected}
          >
            <Icon 
              className={cn(
                'h-3.5 w-3.5 transition-transform duration-300',
                isSelected && 'scale-110'
              )} 
            />
            <span className={cn(isMobile && 'sr-only sm:not-sr-only')}>
              {isMobile ? cause.name.split(' ')[0] : cause.name}
            </span>
            {isSelected && (
              <span className="absolute inset-0 rounded bg-primary/5 animate-glow-pulse pointer-events-none" />
            )}
          </button>
        );
      })}
    </div>
  );
}
