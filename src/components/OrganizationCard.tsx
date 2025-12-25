import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { Organization } from '@/data/organizations';
import { Button } from '@/components/ui/button';

interface OrganizationCardProps {
  organization: Organization;
}

export function OrganizationCard({ organization }: OrganizationCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 transition-all duration-200 hover:shadow-soft-md">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="font-semibold text-foreground">{organization.name}</h4>
      </div>

      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
        {organization.description}
      </p>

      <div className="flex items-center gap-1.5 mb-4">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" />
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
