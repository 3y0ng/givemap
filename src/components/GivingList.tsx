import { Bookmark, ExternalLink, X } from 'lucide-react';
import { organizations, type Organization } from '@/data/organizations';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';

interface GivingListProps {
  savedOrganizationIds: string[];
  onRemove: (orgId: string) => void;
  variant?: 'default' | 'mobile';
}

export function GivingList({ savedOrganizationIds = [], onRemove, variant = 'default' }: GivingListProps) {
  const savedOrgs = (savedOrganizationIds ?? [])
    .map(id => organizations.find(org => org.id === id))
    .filter((org): org is Organization => org !== undefined);

  return (
    <Sheet>
      <SheetTrigger asChild>
        {variant === 'mobile' ? (
          <button className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-primary/10 transition-colors relative">
            <Bookmark className="h-5 w-5 text-muted-foreground" />
            {savedOrgs.length > 0 && (
              <Badge 
                variant="secondary" 
                className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]"
              >
                {savedOrgs.length}
              </Badge>
            )}
          </button>
        ) : (
          <Button variant="outline" size="sm" className="gap-2 relative">
            <Bookmark className="h-4 w-4" />
            <span className="hidden sm:inline text-xs font-mono uppercase tracking-wider">Targets</span>
            {savedOrgs.length > 0 && (
              <Badge 
                variant="secondary" 
                className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
              >
                {savedOrgs.length}
              </Badge>
            )}
          </Button>
        )}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Bookmark className="h-5 w-5 text-primary" />
            Your Giving List
          </SheetTitle>
        </SheetHeader>
        
        <div className="mt-6">
          {savedOrgs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Bookmark className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-sm">No organizations saved yet.</p>
              <p className="text-xs mt-1">Bookmark organizations while exploring to add them here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {savedOrgs.map((org) => (
                <div 
                  key={org.id} 
                  className="tactical-panel p-4 flex items-start gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground truncate">{org.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {org.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <a
                        href={org.donateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Donate
                      </a>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => onRemove(org.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground text-center">
                  {savedOrgs.length} organization{savedOrgs.length !== 1 ? 's' : ''} saved
                </p>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
