import { Heart } from 'lucide-react';
import { CauseSelector } from './CauseSelector';
import type { CauseId } from '@/data/causes';

interface HeaderProps {
  selectedCause: CauseId;
  onCauseChange: (cause: CauseId) => void;
}

export function Header({ selectedCause, onCauseChange }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 glass-header animate-slide-down">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3 group">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary text-primary-foreground shadow-glow transition-all duration-300 group-hover:shadow-[var(--glow-primary)]">
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">GiveMap</h1>
            <p className="text-xs text-muted-foreground">Find trusted ways to help</p>
          </div>
        </div>

        <CauseSelector selectedCause={selectedCause} onCauseChange={onCauseChange} />
        
        <div className="w-32" /> {/* Spacer for centering */}
      </div>
    </header>
  );
}
