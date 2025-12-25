import { X, AlertCircle } from 'lucide-react';
import type { CauseId } from '@/data/causes';
import type { CountryData } from '@/data/countries';
import { causes } from '@/data/causes';
import { getOrganizationsForCountryAndCause } from '@/data/organizations';
import { OrganizationCard } from './OrganizationCard';
import { StorySnippet } from './StorySnippet';
import { ImpactCalculator } from './ImpactCalculator';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CountryPanelProps {
  country: CountryData;
  cause: CauseId;
  onClose: () => void;
}

const needLevelLabels = {
  critical: 'Critical need',
  high: 'High need',
  moderate: 'Moderate need',
  low: 'Lower need',
  none: 'Data unavailable',
};

export function CountryPanel({ country, cause, onClose }: CountryPanelProps) {
  const causeData = country.causeData[cause];
  const causeInfo = causes[cause];
  const organizations = getOrganizationsForCountryAndCause(country.id, cause);

  return (
    <div className="fixed right-0 top-0 h-full w-full max-w-md glass-panel z-40 animate-slide-in-right overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border/50 animate-fade-in-up [animation-fill-mode:both]">
        <div>
          <h2 className="text-xl font-semibold text-foreground">{country.name}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">{causeInfo.name}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Need Level Badge */}
        <div
          className={cn(
            'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-in-up stagger-1 [animation-fill-mode:both]',
            causeData.needLevel === 'critical' && 'bg-need-critical/15 text-need-critical',
            causeData.needLevel === 'high' && 'bg-need-high/15 text-need-high',
            causeData.needLevel === 'moderate' && 'bg-need-moderate/15 text-need-moderate',
            causeData.needLevel === 'low' && 'bg-need-low/15 text-need-low',
            causeData.needLevel === 'none' && 'bg-muted text-muted-foreground'
          )}
        >
          <AlertCircle className="h-4 w-4" />
          {needLevelLabels[causeData.needLevel]}
        </div>

        {/* Story Snippet - Human connection first */}
        {causeData.story && (
          <div className="mb-6 animate-fade-in-up stagger-2 [animation-fill-mode:both]">
            <StorySnippet story={causeData.story} />
          </div>
        )}

        {/* Description */}
        <p className="text-foreground leading-relaxed mb-6 animate-fade-in-up stagger-3 [animation-fill-mode:both]">
          {causeData.description}
        </p>

        {/* Stats */}
        <div className="space-y-4 mb-6">
          <div className="bg-card/80 rounded-lg p-4 border border-border/50 animate-fade-in-up stagger-3 [animation-fill-mode:both] hover:shadow-soft-md transition-shadow">
            <p className="stat-label mb-1">{causeInfo.statLabels.primary}</p>
            <p className="stat-value">{causeData.stats.primary.value}</p>
            <p className="text-xs text-muted-foreground mt-1">Source: {causeData.stats.primary.source}</p>
          </div>
          <div className="bg-card/80 rounded-lg p-4 border border-border/50 animate-fade-in-up stagger-4 [animation-fill-mode:both] hover:shadow-soft-md transition-shadow">
            <p className="stat-label mb-1">{causeInfo.statLabels.secondary}</p>
            <p className="stat-value">{causeData.stats.secondary.value}</p>
            <p className="text-xs text-muted-foreground mt-1">Source: {causeData.stats.secondary.source}</p>
          </div>
          <div className="bg-card/80 rounded-lg p-4 border border-border/50 animate-fade-in-up stagger-5 [animation-fill-mode:both] hover:shadow-soft-md transition-shadow">
            <p className="stat-label mb-1">{causeInfo.statLabels.tertiary}</p>
            <p className="stat-value">{causeData.stats.tertiary.value}</p>
            <p className="text-xs text-muted-foreground mt-1">Source: {causeData.stats.tertiary.source}</p>
          </div>
        </div>

        {/* Why It Matters */}
        <div className="bg-secondary/40 rounded-lg p-4 mb-6 animate-fade-in-up [animation-fill-mode:both]" style={{ animationDelay: '300ms' }}>
          <p className="text-sm font-medium text-foreground mb-1">Why this matters</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {causeData.whyItMatters}
          </p>
        </div>

        {/* Impact Calculator - Show what donations can achieve */}
        {causeData.impactExamples && causeData.impactExamples.length > 0 && (
          <div className="mb-8 animate-fade-in-up [animation-fill-mode:both]" style={{ animationDelay: '350ms' }}>
            <ImpactCalculator 
              impactExamples={causeData.impactExamples} 
              causeName={causeInfo.name} 
            />
          </div>
        )}

        {/* Organizations */}
        <div className="animate-fade-in-up [animation-fill-mode:both]" style={{ animationDelay: '400ms' }}>
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Vetted organizations working here
          </h3>
          {organizations.length > 0 ? (
            <div className="space-y-3">
              {organizations.map((org, index) => (
                <div 
                  key={org.id} 
                  className="animate-fade-in-up [animation-fill-mode:both]"
                  style={{ animationDelay: `${450 + index * 50}ms` }}
                >
                  <OrganizationCard organization={org} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No vetted organizations found for this region. Check back soon.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
