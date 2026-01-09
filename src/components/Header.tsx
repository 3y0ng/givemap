import { Link } from 'react-router-dom';
import { Crosshair, Radio, Info } from 'lucide-react';
import { CauseSelector } from './CauseSelector';
import { GivingList } from './GivingList';
import { ShareButton } from './ShareButton';
import type { CauseId } from '@/data/causes';

interface HeaderProps {
  selectedCause: CauseId;
  onCauseChange: (cause: CauseId) => void;
  savedOrganizationIds?: string[];
  onRemoveOrganization?: (orgId: string) => void;
}

export function Header({ selectedCause, onCauseChange, savedOrganizationIds = [], onRemoveOrganization }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 glass-header animate-slide-down">
      <div className="flex items-center justify-between px-4 md:px-6 py-3">
        {/* Left: Brand/Status */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 text-primary shadow-tactical transition-all duration-300 group-hover:shadow-glow group-hover:border-primary/50">
              <Crosshair className="h-5 w-5" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-foreground tracking-tight">GiveMap</h1>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Mission Control</p>
            </div>
          </div>
        </div>

        {/* Center: Cause Selector */}
        <CauseSelector selectedCause={selectedCause} onCauseChange={onCauseChange} />
        
        {/* Right: Actions */}
        <div className="flex items-center gap-2 text-muted-foreground">
          <div className="hidden lg:flex items-center gap-2 mr-2">
            <Radio className="h-4 w-4 text-primary animate-pulse-soft" />
            <span className="text-[10px] uppercase tracking-widest font-mono">Data Stream Active</span>
          </div>
          
          {onRemoveOrganization && (
            <GivingList 
              savedOrganizationIds={savedOrganizationIds} 
              onRemove={onRemoveOrganization} 
            />
          )}
          
          <ShareButton size="sm" />
          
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