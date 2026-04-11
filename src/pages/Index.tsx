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
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { MobileSuggestionBanner } from '@/components/MobileSuggestionBanner';
import { CriticalResponseGame } from '@/components/CriticalResponseGame';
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
  const [isGameMode, setIsGameMode] = useState(false);
  
  const mission = useMissionProgress();
  const isMobile = useIsMobile();
  const mapRef = useRef<WorldMapHandle>(null);

  // Track new achievement unlocks
  useEffect(() => {
    const currentUnlocked = getUnlockedAchievements(mission.progress);
    
    // Find first unlocked achievement that hasn't been shown yet
    for (const achievement of currentUnlocked) {
      if (!mission.isAchievementShown(achievement.id)) {
        setNewAchievement(achievement);
        mission.markAchievementShown(achievement.id);
        break;
      }
    }
  }, [mission.progress, mission.isAchievementShown, mission.markAchievementShown]);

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

  const handleStartSecretMission = useCallback(() => {
    setSelectedCountry(null);
    setIsGameMode(true);
  }, []);

  const handleGameClose = useCallback(() => {
    setIsGameMode(false);
  }, []);

  const handleGameComplete = useCallback((stats: {
    gamesPlayed: number;
    gamesCompleted: number;
    perfectGames: number;
    bestGameScore: number;
    fastestGameTime: number;
    difficulty: import('@/hooks/useCriticalResponseGame').GameDifficulty;
  }) => {
    mission.recordGameComplete(stats);
  }, [mission]);

  // Show mission briefing for first-time visitors
  if (!mission.progress.hasSeenBriefing) {
    return <MissionBriefing onAccept={mission.markBriefingSeen} />;
  }

  // Show game mode
  if (isGameMode) {
    return (
      <CriticalResponseGame
        onClose={handleGameClose}
        onGameComplete={handleGameComplete}
      />
    );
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

        {isMobile && <MobileSuggestionBanner />}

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
              
              {/* Floating Legend - Bottom Left, avoid bottom nav on mobile */}
              <FloatingLegend className={cn("absolute bottom-6 left-6 z-10", isMobile && "bottom-20 left-3 right-3")} />
              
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

          {/* Mobile Bottom Navigation */}
          {isMobile && (
            <MobileBottomNav
              savedOrganizationIds={mission.progress.savedOrganizations}
              onRemoveOrganization={mission.unsaveOrganization}
              showCountryList={showCountryList}
              onToggleView={() => setShowCountryList(!showCountryList)}
            />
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
            onStartSecretMission={handleStartSecretMission}
            onCountryCauseExplored={mission.exploreCountryCause}
            isCountryCauseExplored={mission.isCountryCauseExplored}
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
                onStartSecretMission={handleStartSecretMission}
                onCountryCauseExplored={mission.exploreCountryCause}
                isCountryCauseExplored={mission.isCountryCauseExplored}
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
