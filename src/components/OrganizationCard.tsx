import { ExternalLink, ShieldCheck, Users, Calendar, TrendingUp, Award, Bookmark } from 'lucide-react';
import type { Organization } from '@/data/organizations';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface OrganizationCardProps {
  organization: Organization;
  isSaved?: boolean;
  onSave?: (orgId: string) => void;
  onUnsave?: (orgId: string) => void;
}

export function OrganizationCard({ organization, isSaved, onSave, onUnsave }: OrganizationCardProps) {
  const { stats } = organization;

  const handleBookmarkClick = () => {
    if (isSaved && onUnsave) {
      onUnsave(organization.id);
    } else if (onSave) {
      onSave(organization.id);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 transition-all duration-200 hover:shadow-soft-md">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="font-semibold text-foreground">{organization.name}</h4>
        <div className="flex items-center gap-2">
          {stats.rating && (
            <div className="flex items-center gap-1 text-xs font-medium text-primary bg-secondary px-2 py-0.5 rounded-full whitespace-nowrap">
              <Award className="h-3 w-3" />
              <span className="hidden sm:inline">{stats.rating.split(' - ')[0]}</span>
            </div>
          )}
          {onSave && (
            <button
              onClick={handleBookmarkClick}
              className={cn(
                "p-1.5 rounded-md transition-colors",
                isSaved ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary hover:bg-primary/10"
              )}
              title={isSaved ? "Remove from giving list" : "Add to giving list"}
            >
              <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
            </button>
          )}
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
        {organization.description}
      </p>

      <div className="grid grid-cols-3 gap-2 mb-3 p-3 bg-muted/50 rounded-md">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <TrendingUp className="h-3.5 w-3.5 text-primary" />
          </div>
          <p className="text-sm font-semibold text-foreground">{stats.programExpenseRatio}</p>
          <p className="text-[10px] text-muted-foreground leading-tight">to programs</p>
        </div>
        <div className="text-center border-x border-border">
          <div className="flex items-center justify-center mb-1">
            <Users className="h-3.5 w-3.5 text-primary" />
          </div>
          <p className="text-sm font-semibold text-foreground">{stats.peopleReached || 'N/A'}</p>
          <p className="text-[10px] text-muted-foreground leading-tight">reached</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Calendar className="h-3.5 w-3.5 text-primary" />
          </div>
          <p className="text-sm font-semibold text-foreground">{stats.yearsOperating}</p>
          <p className="text-[10px] text-muted-foreground leading-tight">years</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-4">
        <ShieldCheck className="h-3.5 w-3.5 text-primary flex-shrink-0" />
        <span className="text-xs text-muted-foreground">
          {organization.verificationNote}
        </span>
      </div>

      <Button
        asChild
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
      >
        <a
          href={organization.donateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2"
        >
          Donate
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </Button>
    </div>
  );
}
