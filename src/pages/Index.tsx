import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { WorldMap } from '@/components/WorldMap';
import { CountryTooltip } from '@/components/CountryTooltip';
import { CountryPanel } from '@/components/CountryPanel';
import { FloatingLegend } from '@/components/FloatingLegend';
import type { CauseId } from '@/data/causes';
import type { CountryData } from '@/data/countries';

const Index = () => {
  const [selectedCause, setSelectedCause] = useState<CauseId>('water');
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<CountryData | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null);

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
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedCountry(null);
  }, []);

  return (
    <>
      {/* SEO Meta Tags */}
      <title>GiveMap - Find Trusted Ways to Help | Charity Donation Guide</title>
      <meta
        name="description"
        content="Explore global needs through an interactive map and discover vetted charitable organizations. Make informed donations to causes like clean water and education access."
      />

      <div className="min-h-screen ocean-bg">
        <Header selectedCause={selectedCause} onCauseChange={setSelectedCause} />

        <main className="pt-[73px] h-screen relative">
          <WorldMap
            selectedCause={selectedCause}
            onCountrySelect={handleCountrySelect}
            onCountryHover={handleCountryHover}
          />
          
          {/* Floating Legend */}
          <FloatingLegend className="absolute bottom-6 left-6 z-10" />
        </main>

        {/* Country Tooltip */}
        {hoveredCountry && tooltipPosition && !selectedCountry && (
          <CountryTooltip
            country={hoveredCountry}
            cause={selectedCause}
            position={tooltipPosition}
          />
        )}

        {/* Country Side Panel */}
        {selectedCountry && (
          <>
            <div
              className="fixed inset-0 bg-foreground/15 backdrop-blur-[2px] z-30 animate-fade-in"
              onClick={handleClosePanel}
            />
            <CountryPanel
              country={selectedCountry}
              cause={selectedCause}
              onClose={handleClosePanel}
            />
          </>
        )}
      </div>
    </>
  );
};

export default Index;
