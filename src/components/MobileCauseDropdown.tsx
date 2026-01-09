import { useState } from 'react';
import { Droplet, BookOpen, HeartPulse, Utensils, Leaf, Siren, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CauseId } from '@/data/causes';
import { causes } from '@/data/causes';

interface MobileCauseDropdownProps {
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

export function MobileCauseDropdown({ selectedCause, onCauseChange }: MobileCauseDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const currentCause = causes[selectedCause];
  const CurrentIcon = iconMap[selectedCause];

  const handleSelect = (causeId: CauseId) => {
    onCauseChange(causeId);
    setIsOpen(false);
  };

  return (
    <div className="relative flex-1 max-w-[220px]">
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center justify-between gap-1 px-1.5 py-1 rounded-lg tactical-panel border border-primary/20',
          'text-xs font-mono uppercase tracking-wider transition-all duration-300',
          'text-primary hover:border-primary/40'
        )}
      >
        <CurrentIcon className="h-3.5 w-3.5 flex-shrink-0" />
        <span className="truncate">{currentCause.name}</span>
        <ChevronDown className={cn(
          'h-3 w-3 flex-shrink-0 transition-transform duration-200',
          isOpen && 'rotate-180'
        )} />
      </button>

      {/* Dropdown backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 tactical-panel rounded-lg border border-primary/20 shadow-tactical overflow-hidden animate-scale-in min-w-[200px]">
          {Object.values(causes).map((cause) => {
            const Icon = iconMap[cause.id];
            const isSelected = selectedCause === cause.id;
            
            return (
              <button
                key={cause.id}
                onClick={() => handleSelect(cause.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 text-left transition-colors',
                  isSelected
                    ? 'bg-primary/20 text-primary'
                    : 'text-foreground hover:bg-primary/10'
                )}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{cause.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{cause.description}</p>
                </div>
                {isSelected && (
                  <Check className="h-4 w-4 flex-shrink-0 text-primary" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
