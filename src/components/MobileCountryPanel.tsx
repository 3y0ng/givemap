import { useState, useEffect } from 'react';
import { AlertTriangle, Target, FileText, Users, CheckCircle, ChevronDown } from 'lucide-react';
import type { CauseId } from '@/data/causes';
import type { CountryData } from '@/data/countries';
import { causes } from '@/data/causes';
import { getOrganizationsForCountryAndCause } from '@/data/organizations';
import { OrganizationCard } from './OrganizationCard';
import { StoryCard } from './StoryCard';
import { ImpactCalculator } from './ImpactCalculator';
import { cn } from '@/lib/utils';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from '@/components/ui/drawer';

interface MobileCountryPanelProps {
  country: CountryData | null;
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

export function MobileCountryPanel({ 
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
}: MobileCountryPanelProps) {
  const [showIntelCollected, setShowIntelCollected] = useState(false);
  
  const causeData = country?.causeData[cause];
  const causeInfo = causes[cause];
  const organizations = country ? getOrganizationsForCountryAndCause(country.id, cause) : [];
  
  const storyId = causeData?.story && country ? `${country.id}-${cause}-story` : null;
  const storyAlreadyRead = storyId && isStoryRead ? isStoryRead(storyId) : false;

  // Show intel collected animation on mount only if this country+cause hasn't been explored
  const alreadyExplored = country && isCountryCauseExplored ? isCountryCauseExplored(country.id, cause) : false;
  
  useEffect(() => {
    if (country && causeData && !alreadyExplored) {
      setShowIntelCollected(true);
      const timer = setTimeout(() => setShowIntelCollected(false), 2000);
      
      // Mark as explored
      if (onCountryCauseExplored) {
        onCountryCauseExplored(country.id, cause);
      }
      
      return () => clearTimeout(timer);
    }
  }, [country, cause, causeData, alreadyExplored, onCountryCauseExplored]);

  // Track org discoveries
  useEffect(() => {
    if (onOrgDiscovered && country) {
      organizations.forEach(org => onOrgDiscovered(org.id));
    }
  }, [organizations, onOrgDiscovered, country]);

  const handleStoryRead = () => {
    if (storyId && onStoryRead) {
      onStoryRead(storyId);
    }
  };

  return (
    <Drawer open={!!country} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent className="max-h-[90vh] glass-panel border-t border-primary/20">
        {/* Drag handle indicator */}
        <div className="flex items-center justify-center py-2">
          <ChevronDown className="h-5 w-5 text-muted-foreground animate-bounce" />
        </div>

        {country && causeData ? (
          <>
            {/* Intel Collected Toast */}
            {showIntelCollected && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
                <div className="tactical-panel px-4 py-2 flex items-center gap-2 text-primary">
                  <CheckCircle className="h-4 w-4" />
                  <span className="font-mono text-sm">+1 Intel Collected</span>
                </div>
              </div>
            )}

            <DrawerHeader className="px-5 pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">
                    Mission Briefing
                  </p>
                  <DrawerTitle className="text-xl">{country.name}</DrawerTitle>
                  <DrawerDescription className="text-xs font-mono uppercase tracking-wider">
                    {causeInfo.name} Operations
                  </DrawerDescription>
                </div>
                
                {/* Status Badge */}
                <div
                  className={cn(
                    'flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-mono uppercase tracking-wider',
                    causeData.needLevel === 'critical' && 'bg-need-critical/10 text-need-critical border-need-critical/30',
                    causeData.needLevel === 'high' && 'bg-need-high/10 text-need-high border-need-high/30',
                    causeData.needLevel === 'moderate' && 'bg-need-moderate/10 text-need-moderate border-need-moderate/30',
                    causeData.needLevel === 'low' && 'bg-need-low/10 text-need-low border-need-low/30',
                    causeData.needLevel === 'none' && 'bg-muted text-muted-foreground border-border'
                  )}
                >
                  <AlertTriangle className="h-3 w-3" />
                  {needLevelLabels[causeData.needLevel]}
                </div>
              </div>
            </DrawerHeader>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-5">
              {/* Field Report (Story) */}
              {causeData.story && (
                <div>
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
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-3.5 w-3.5 text-primary" />
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Situation Brief</p>
                </div>
                <p className="text-foreground leading-relaxed text-sm">
                  {causeData.description}
                </p>
              </div>

              {/* Intel Data - Horizontal scroll on mobile */}
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-3">Intel Data</p>
                <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">
                  <div className="tactical-panel rounded-lg p-3 min-w-[160px] flex-shrink-0">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">{causeInfo.statLabels.primary}</p>
                    <p className="text-base font-semibold text-primary font-mono">{causeData.stats.primary.value}</p>
                  </div>
                  <div className="tactical-panel rounded-lg p-3 min-w-[160px] flex-shrink-0">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">{causeInfo.statLabels.secondary}</p>
                    <p className="text-base font-semibold text-primary font-mono">{causeData.stats.secondary.value}</p>
                  </div>
                  <div className="tactical-panel rounded-lg p-3 min-w-[160px] flex-shrink-0">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">{causeInfo.statLabels.tertiary}</p>
                    <p className="text-base font-semibold text-primary font-mono">{causeData.stats.tertiary.value}</p>
                  </div>
                </div>
              </div>

              {/* Strategic Importance */}
              <div className="bg-secondary/40 rounded-lg p-4 border border-primary/10">
                <p className="text-[10px] uppercase tracking-widest text-primary font-mono mb-2">Strategic Importance</p>
                <p className="text-sm text-foreground leading-relaxed">
                  {causeData.whyItMatters}
                </p>
              </div>

              {/* Impact Calculator */}
              {causeData.impactExamples && causeData.impactExamples.length > 0 && (
                <ImpactCalculator 
                  impactExamples={causeData.impactExamples} 
                  causeName={causeInfo.name} 
                />
              )}

              {/* Allied Organizations */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-3.5 w-3.5 text-primary" />
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Allied Organizations</p>
                </div>
                {organizations.length > 0 ? (
                  <div className="space-y-3">
                    {organizations.map((org) => (
                      <OrganizationCard 
                        key={org.id} 
                        organization={org}
                        isSaved={isOrgSaved?.(org.id)}
                        onSave={onOrgSave}
                        onUnsave={onOrgUnsave}
                      />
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
          </>
        ) : country ? (
          <div className="flex-1 flex items-center justify-center p-5 min-h-[200px]">
            <p className="text-muted-foreground text-center font-mono text-sm">
              No intel available for {causeInfo.name} operations in this region.
            </p>
          </div>
        ) : null}
      </DrawerContent>
    </Drawer>
  );
}
