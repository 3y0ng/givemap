import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Header } from '@/components/Header';
import { WorldMap, MIN_ZOOM, MAX_ZOOM, type WorldMapHandle } from '@/components/WorldMap';
import { CountryListView } from '@/components/CountryListView';
import { CountryTooltip } from '@/components/CountryTooltip';
import { CountryPanel } from '@/components/CountryPanel';
import { MobileCountryPanel } from '@/components/MobileCountryPanel';
import { FloatingLegend } from '@/components/FloatingLegend';
import { ZoomControls } from '@/components/ZoomControls';
import { MissionHUD } from '@/components/MissionHUD';
import { AchievementToast } from '@/components/AchievementToast';
import { MissionBriefing } from '@/components/MissionBriefing';
import { TacticalOverlay } from '@/components/TacticalOverlay';
import { useMissionProgress } from '@/hooks/useMissionProgress';
import { useIsMobile } from '@/hooks/use-mobile';
import { getUnlockedAchievements, type Achievement } from '@/data/achievements';
import type { CauseId } from '@/data/causes';
import type { CountryData } from '@/data/countries';

const Index = () => {
  const [selectedCause, setSelectedCause] = useState<CauseId>('water');
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<CountryData | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null);
  const [newAchievement, setNewAchievement] = useState<Achievement | null>(null);
  const [mapZoom, setMapZoom] = useState(1);
  const [showCountryList, setShowCountryList] = useState(false);
  
  const mission = useMissionProgress();
  const isMobile = useIsMobile();
  const previousUnlockedRef = useRef<Set<string>>(new Set());
  const mapRef = useRef<WorldMapHandle>(null);

  // Track new achievement unlocks
  useEffect(() => {
    const currentUnlocked = getUnlockedAchievements(mission.progress);
    const currentIds = new Set(currentUnlocked.map(a => a.id));
    
    // Find newly unlocked achievements
    for (const achievement of currentUnlocked) {
      if (!previousUnlockedRef.current.has(achievement.id)) {
        setNewAchievement(achievement);
        break;
      }
    }
    
    previousUnlockedRef.current = currentIds;
  }, [mission.progress]);

  // Track cause changes
  useEffect(() => {
    mission.investigateCause(selectedCause);
  }, [selectedCause, mission.investigateCause]);

  const handleCountryHover = useCallback(
    (country: CountryData | null, position: { x: number; y: number } | null) => {
      setHoveredCountry(country);
      setTooltipPosition(position);
    },
    []
  );

  const handleCountrySelect = useCallback((country: CountryData | null) => {
    setSelectedCountry(country);
    setHoveredCountry(null);
    setTooltipPosition(null);
    
    // Track exploration
    if (country) {
      mission.exploreCountry(country.id);
    }
  }, [mission]);

  const handleClosePanel = useCallback(() => {
    setSelectedCountry(null);
  }, []);

  const handleDismissAchievement = useCallback(() => {
    setNewAchievement(null);
  }, []);

  // Show mission briefing for first-time visitors
  if (!mission.progress.hasSeenBriefing) {
    return <MissionBriefing onAccept={mission.markBriefingSeen} />;
  }

  return (
    <>
      {/* SEO Meta Tags */}
      <title>GiveMap - Find Trusted Ways to Help | Charity Donation Guide</title>
      <meta
        name="description"
        content="Explore global needs through an interactive map and discover vetted charitable organizations. Make informed donations to causes like clean water and education access."
      />

      <div className="min-h-screen ocean-bg">
        {/* Tactical Overlay - subtle immersive elements */}
        {!isMobile && <TacticalOverlay />}
        
        <Header 
          selectedCause={selectedCause} 
          onCauseChange={setSelectedCause}
          savedOrganizationIds={mission.progress.savedOrganizations}
          onRemoveOrganization={mission.unsaveOrganization}
        />

        <main className="pt-[73px] h-screen relative">
          {/* Country List View - Mobile only, toggleable */}
          {isMobile && showCountryList ? (
            <CountryListView
              selectedCause={selectedCause}
              onCountrySelect={(country) => {
                handleCountrySelect(country);
                setShowCountryList(false);
              }}
              exploredCountries={mission.progress.exploredCountries}
            />
          ) : (
            <>
              <WorldMap
                ref={mapRef}
                selectedCause={selectedCause}
                onCountrySelect={handleCountrySelect}
                onCountryHover={isMobile ? undefined : handleCountryHover}
                exploredCountries={mission.progress.exploredCountries}
              />
              
              {/* Floating Legend - Bottom Left, avoid toggle button on mobile */}
              <FloatingLegend className={cn("absolute bottom-6 left-6 z-10", isMobile && "bottom-20")} />
              
              {/* Zoom Controls - Bottom Right (desktop only) */}
              {!isMobile && (
                <ZoomControls
                  zoom={mapRef.current?.zoom ?? mapZoom}
                  onZoomChange={(z) => {
                    mapRef.current?.setZoom(z);
                    setMapZoom(z);
                  }}
                  onZoomIn={() => mapRef.current?.zoomIn()}
                  onZoomOut={() => mapRef.current?.zoomOut()}
                  onReset={() => mapRef.current?.reset()}
                  minZoom={MIN_ZOOM}
                  maxZoom={MAX_ZOOM}
                  className="absolute bottom-6 right-6 z-10"
                />
              )}
              
              {/* Mission HUD - desktop only */}
              {!isMobile && <MissionHUD progress={mission.progress} />}
            </>
          )}

          {/* Mobile: Toggle for country list */}
          {isMobile && (
            <button
              onClick={() => setShowCountryList(!showCountryList)}
              className="fixed bottom-6 right-6 z-20 flex items-center gap-2 px-4 py-3 rounded-lg tactical-panel border border-primary/30 shadow-tactical text-sm font-mono uppercase tracking-wider text-primary active:bg-primary/20 transition-colors"
            >
              {showCountryList ? (
                <>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  Map
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                  List
                </>
              )}
            </button>
          )}
        </main>

        {/* Country Tooltip (desktop only) */}
        {!isMobile && hoveredCountry && tooltipPosition && !selectedCountry && (
          <CountryTooltip
            country={hoveredCountry}
            cause={selectedCause}
            position={tooltipPosition}
          />
        )}

        {/* Country Panel - Mobile uses swipeable drawer, desktop uses side panel */}
        {isMobile ? (
          <MobileCountryPanel
            country={selectedCountry}
            cause={selectedCause}
            onClose={handleClosePanel}
            onStoryRead={mission.readStory}
            onOrgDiscovered={mission.discoverOrganization}
            isStoryRead={mission.isStoryRead}
            onOrgSave={mission.saveOrganization}
            onOrgUnsave={mission.unsaveOrganization}
            isOrgSaved={mission.isOrganizationSaved}
          />
        ) : (
          selectedCountry && (
            <>
              <div
                className="fixed inset-0 bg-foreground/15 backdrop-blur-[2px] z-30 animate-fade-in"
                onClick={handleClosePanel}
              />
              <CountryPanel
                country={selectedCountry}
                cause={selectedCause}
                onClose={handleClosePanel}
                onStoryRead={mission.readStory}
                onOrgDiscovered={mission.discoverOrganization}
                isStoryRead={mission.isStoryRead}
                onOrgSave={mission.saveOrganization}
                onOrgUnsave={mission.unsaveOrganization}
                isOrgSaved={mission.isOrganizationSaved}
              />
            </>
          )
        )}

        {/* Achievement Toast */}
        {newAchievement && (
          <AchievementToast 
            achievement={newAchievement} 
            onDismiss={handleDismissAchievement} 
          />
        )}
      </div>
    </>
  );
};

export default Index;
