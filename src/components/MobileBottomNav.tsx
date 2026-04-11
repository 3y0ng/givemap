import { Link } from 'react-router-dom';
import { Info, Share2, Heart, Map, List } from 'lucide-react';
import { GivingList } from './GivingList';
import { ShareButton } from './ShareButton';

interface MobileBottomNavProps {
  savedOrganizationIds: string[];
  onRemoveOrganization: (orgId: string) => void;
  showCountryList: boolean;
  onToggleView: () => void;
}

export function MobileBottomNav({ 
  savedOrganizationIds, 
  onRemoveOrganization,
  showCountryList,
  onToggleView
}: MobileBottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 glass-header border-t border-primary/20 animate-slide-up">
      <div className="flex items-center justify-around px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {/* Map/List Toggle */}
        <button
          onClick={onToggleView}
          className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors group"
        >
          {showCountryList ? (
            <Map className="h-5 w-5 text-primary" />
          ) : (
            <List className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
          )}
          <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground group-hover:text-primary transition-colors">
            {showCountryList ? 'Map' : 'List'}
          </span>
        </button>

        {/* Giving List */}
        <div className="flex flex-col items-center gap-1">
          <GivingList 
            savedOrganizationIds={savedOrganizationIds} 
            onRemove={onRemoveOrganization}
            variant="mobile"
          />
          <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">
            Saved
          </span>
        </div>

        {/* Share */}
        <div className="flex flex-col items-center gap-1">
          <ShareButton size="sm" variant="ghost" />
          <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">
            Share
          </span>
        </div>

        {/* About */}
        <Link 
          to="/about" 
          className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors group"
        >
          <Info className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
          <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground group-hover:text-primary transition-colors">
            About
          </span>
        </Link>
      </div>
    </nav>
  );
}
