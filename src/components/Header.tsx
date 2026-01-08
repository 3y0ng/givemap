import { Link } from 'react-router-dom';
import { Crosshair, Radio, Info } from 'lucide-react';
import { CauseSelector } from './CauseSelector';
import type { CauseId } from '@/data/causes';

interface HeaderProps {
  selectedCause: CauseId;
  onCauseChange: (cause: CauseId) => void;
}

export function Header({ selectedCause, onCauseChange }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 glass-header animate-slide-down">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Left: Brand/Status */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 text-primary shadow-tactical transition-all duration-300 group-hover:shadow-glow group-hover:border-primary/50">
              <Crosshair className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground tracking-tight">GiveMap</h1>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Mission Control</p>
            </div>
          </div>
          
          {/* Status indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/20">
            <span className="status-indicator status-active" />
            <span className="text-[10px] uppercase tracking-widest text-primary font-mono">Live</span>
          </div>
        </div>

        {/* Center: Cause Selector */}
        <CauseSelector selectedCause={selectedCause} onCauseChange={onCauseChange} />
        
        {/* Right: Data stream indicator + About link */}
        <div className="flex items-center gap-3 text-muted-foreground">
          <div className="hidden md:flex items-center gap-2">
            <Radio className="h-4 w-4 text-primary animate-pulse-soft" />
            <span className="text-[10px] uppercase tracking-widest font-mono">Data Stream Active</span>
          </div>
          
          <Link 
            to="/about" 
            className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-primary/10 transition-colors group"
            title="About & Methodology"
          >
            <Info className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </Link>
        </div>
      </div>
    </header>
  );
}