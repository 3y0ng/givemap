import { useState, useEffect } from 'react';
import { X, AlertTriangle, Target, FileText, Users, CheckCircle } from 'lucide-react';
import type { CauseId } from '@/data/causes';
import type { CountryData } from '@/data/countries';
import { causes } from '@/data/causes';
import { getOrganizationsForCountryAndCause } from '@/data/organizations';
import { OrganizationCard } from './OrganizationCard';
import { StoryCard } from './StoryCard';
import { ImpactCalculator } from './ImpactCalculator';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CountryPanelProps {
  country: CountryData;
  cause: CauseId;
  onClose: () => void;
  onStoryRead?: (storyId: string) => void;
  onOrgDiscovered?: (orgId: string) => void;
  isStoryRead?: (storyId: string) => boolean;
  onOrgSave?: (orgId: string) => void;
  onOrgUnsave?: (orgId: string) => void;
  isOrgSaved?: (orgId: string) => boolean;
  onStartSecretMission?: () => void;
  onCountryCauseExplored?: (countryId: string, causeId: CauseId) => void;
  isCountryCauseExplored?: (countryId: string, causeId: CauseId) => boolean;
}

const needLevelLabels = {
  critical: 'Critical Alert',
  high: 'High Priority',
  moderate: 'Moderate',
  low: 'Low Priority',
  none: 'Data Unavailable',
};

export function CountryPanel({ 
  country, 
  cause, 
  onClose,
  onStoryRead,
  onOrgDiscovered,
  isStoryRead,
  onOrgSave,
  onOrgUnsave,
  isOrgSaved,
  onStartSecretMission,
  onCountryCauseExplored,
  isCountryCauseExplored,
}: CountryPanelProps) {
  const causeData = country.causeData[cause];
  const causeInfo = causes[cause];

  // If no data for this cause, show a message and allow closing
  if (!causeData) {
    return (
      <div className="fixed right-0 top-0 h-full w-full md:max-w-md glass-panel z-40 animate-slide-in-right overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-border/50">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">
              Mission Briefing
            </p>
            <h2 className="text-xl font-semibold text-foreground">{country.name}</h2>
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
        <div className="flex-1 flex items-center justify-center p-5">
          <p className="text-muted-foreground text-center font-mono text-sm">
            No intel available for {causeInfo.name} operations in this region.
          </p>
        </div>
      </div>
    );
  }
  const organizations = getOrganizationsForCountryAndCause(country.id, cause);
  const [showIntelCollected, setShowIntelCollected] = useState(false);

  const storyId = causeData.story ? `${country.id}-${cause}-story` : null;
  const storyAlreadyRead = storyId && isStoryRead ? isStoryRead(storyId) : false;

  // Show intel collected animation on mount only if this country+cause hasn't been explored
  const alreadyExplored = isCountryCauseExplored ? isCountryCauseExplored(country.id, cause) : false;
  
  useEffect(() => {
    if (!alreadyExplored) {
      setShowIntelCollected(true);
      const timer = setTimeout(() => setShowIntelCollected(false), 2000);
      
      // Mark as explored
      if (onCountryCauseExplored) {
        onCountryCauseExplored(country.id, cause);
      }
      
      return () => clearTimeout(timer);
    }
  }, [country.id, cause, alreadyExplored, onCountryCauseExplored]);

  // Track org discoveries
  useEffect(() => {
    if (onOrgDiscovered) {
      organizations.forEach(org => onOrgDiscovered(org.id));
    }
  }, [organizations, onOrgDiscovered]);

  const handleStoryRead = () => {
    if (storyId && onStoryRead) {
      onStoryRead(storyId);
    }
  };

  return (
    <div className="fixed right-0 top-0 h-full w-full md:max-w-md glass-panel z-40 animate-slide-in-right overflow-hidden flex flex-col">
      {/* Intel Collected Toast */}
      {showIntelCollected && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
          <div className="tactical-panel px-4 py-2 flex items-center gap-2 text-primary">
            <CheckCircle className="h-4 w-4" />
            <span className="font-mono text-sm">+1 Intel Collected</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-border/50 animate-fade-in-up [animation-fill-mode:both]">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">
            Mission Briefing
          </p>
          <h2 className="text-xl font-semibold text-foreground">{country.name}</h2>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono uppercase tracking-wider">{causeInfo.name} Operations</p>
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
      <div className="flex-1 overflow-y-auto p-5">
        {/* Status Badge */}
        <div
          className={cn(
            'inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs font-mono uppercase tracking-wider mb-5 animate-fade-in-up stagger-1 [animation-fill-mode:both]',
            causeData.needLevel === 'critical' && 'bg-need-critical/10 text-need-critical border-need-critical/30',
            causeData.needLevel === 'high' && 'bg-need-high/10 text-need-high border-need-high/30',
            causeData.needLevel === 'moderate' && 'bg-need-moderate/10 text-need-moderate border-need-moderate/30',
            causeData.needLevel === 'low' && 'bg-need-low/10 text-need-low border-need-low/30',
            causeData.needLevel === 'none' && 'bg-muted text-muted-foreground border-border'
          )}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          {needLevelLabels[causeData.needLevel]}
        </div>

        {/* Field Report (Story) */}
        {causeData.story && (
          <div className="mb-5 animate-fade-in-up stagger-2 [animation-fill-mode:both]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-primary" />
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Field Report</p>
              </div>
              {storyAlreadyRead && (
                <span className="text-[10px] uppercase tracking-widest text-primary font-mono flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Filed
                </span>
              )}
            </div>
            <div onClick={handleStoryRead}>
              <StoryCard story={causeData.story} countryName={country.name} />
            </div>
          </div>
        )}

        {/* Situation Brief */}
        <div className="mb-5 animate-fade-in-up stagger-3 [animation-fill-mode:both]">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-3.5 w-3.5 text-primary" />
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Situation Brief</p>
          </div>
          <p className="text-foreground leading-relaxed text-sm">
            {causeData.description}
          </p>
        </div>

        {/* Intel Data */}
        <div className="space-y-3 mb-5">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Intel Data</p>
          <div className="tactical-panel rounded-lg p-4 animate-fade-in-up stagger-3 [animation-fill-mode:both] hover:shadow-tactical transition-shadow">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">{causeInfo.statLabels.primary}</p>
            <p className="text-lg font-semibold text-primary font-mono">{causeData.stats.primary.value}</p>
            <p className="text-[10px] text-muted-foreground mt-1 font-mono">Source: {causeData.stats.primary.source}</p>
          </div>
          <div className="tactical-panel rounded-lg p-4 animate-fade-in-up stagger-4 [animation-fill-mode:both] hover:shadow-tactical transition-shadow">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">{causeInfo.statLabels.secondary}</p>
            <p className="text-lg font-semibold text-primary font-mono">{causeData.stats.secondary.value}</p>
            <p className="text-[10px] text-muted-foreground mt-1 font-mono">Source: {causeData.stats.secondary.source}</p>
          </div>
          <div className="tactical-panel rounded-lg p-4 animate-fade-in-up stagger-5 [animation-fill-mode:both] hover:shadow-tactical transition-shadow">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">{causeInfo.statLabels.tertiary}</p>
            <p className="text-lg font-semibold text-primary font-mono">{causeData.stats.tertiary.value}</p>
            <p className="text-[10px] text-muted-foreground mt-1 font-mono">Source: {causeData.stats.tertiary.source}</p>
          </div>
        </div>

        {/* Strategic Importance */}
        <div className="bg-secondary/40 rounded-lg p-4 mb-5 border border-primary/10 animate-fade-in-up [animation-fill-mode:both]" style={{ animationDelay: '300ms' }}>
          <p className="text-[10px] uppercase tracking-widest text-primary font-mono mb-2">Strategic Importance</p>
          <p className="text-sm text-foreground leading-relaxed">
            {causeData.whyItMatters}
          </p>
        </div>

        {/* Impact Calculator */}
        {causeData.impactExamples && causeData.impactExamples.length > 0 && (
          <div className="mb-6 animate-fade-in-up [animation-fill-mode:both]" style={{ animationDelay: '350ms' }}>
            <ImpactCalculator 
              impactExamples={causeData.impactExamples} 
              causeName={causeInfo.name} 
            />
          </div>
        )}

        {/* Allied Organizations */}
        <div className="animate-fade-in-up [animation-fill-mode:both]" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-3.5 w-3.5 text-primary" />
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Allied Organizations</p>
          </div>
          {organizations.length > 0 ? (
            <div className="space-y-3">
              {organizations.map((org, index) => (
                <div 
                  key={org.id} 
                  className="animate-fade-in-up [animation-fill-mode:both]"
                  style={{ animationDelay: `${450 + index * 50}ms` }}
                >
                  <OrganizationCard 
                    organization={org} 
                    isSaved={isOrgSaved?.(org.id)}
                    onSave={onOrgSave}
                    onUnsave={onOrgUnsave}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground font-mono">
              No allied organizations currently deployed. Intel pending.
            </p>
          )}
        </div>

        {/* Secret Mission Easter Egg */}
        {onStartSecretMission && (
          <div className="mt-8 pt-4 border-t border-border/20">
            <button
              onClick={onStartSecretMission}
              className="w-full text-center text-[10px] font-mono text-muted-foreground/50 
                         hover:text-primary/70 transition-colors py-2"
            >
              [ start secret mission ]
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
