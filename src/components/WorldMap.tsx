import { useState, useCallback } from 'react';
import type { CauseId } from '@/data/causes';
import type { CountryData, NeedLevel } from '@/data/countries';
import { countries } from '@/data/countries';
import { cn } from '@/lib/utils';

interface WorldMapProps {
  selectedCause: CauseId;
  onCountrySelect: (country: CountryData | null) => void;
  onCountryHover: (country: CountryData | null, position: { x: number; y: number } | null) => void;
}

// Simplified world map paths - focusing on countries with data
const countryPaths: Record<string, string> = {
  ETH: 'M 540 205 L 555 195 L 570 200 L 575 215 L 565 230 L 545 225 L 535 215 Z',
  KEN: 'M 555 230 L 570 225 L 580 235 L 575 250 L 560 255 L 550 245 Z',
  NGA: 'M 470 210 L 490 205 L 500 215 L 495 235 L 480 240 L 465 230 Z',
  IND: 'M 640 160 L 680 150 L 700 165 L 695 200 L 670 220 L 640 210 L 630 180 Z',
  BGD: 'M 695 175 L 710 170 L 715 185 L 705 195 L 695 190 Z',
  COD: 'M 505 230 L 535 225 L 545 250 L 530 280 L 500 275 L 495 250 Z',
  TZA: 'M 545 250 L 565 245 L 575 265 L 565 285 L 545 280 L 540 265 Z',
  UGA: 'M 540 225 L 555 220 L 560 235 L 550 245 L 538 240 Z',
  MOZ: 'M 555 280 L 570 275 L 580 300 L 565 320 L 550 310 L 548 290 Z',
  MDG: 'M 590 295 L 605 285 L 615 300 L 610 325 L 595 330 L 585 315 Z',
  PAK: 'M 620 145 L 645 140 L 655 155 L 645 175 L 625 175 L 615 160 Z',
  AFG: 'M 620 130 L 645 125 L 655 140 L 645 155 L 625 155 L 615 145 Z',
  YEM: 'M 575 190 L 600 185 L 610 195 L 600 210 L 580 210 L 570 200 Z',
  HTI: 'M 260 190 L 275 185 L 280 195 L 275 205 L 262 205 L 258 198 Z',
  SSD: 'M 530 205 L 550 200 L 555 215 L 545 230 L 525 225 L 520 215 Z',
  BRA: 'M 290 250 L 340 230 L 360 260 L 350 310 L 310 330 L 280 300 L 275 270 Z',
  PER: 'M 250 260 L 275 255 L 285 280 L 270 310 L 250 305 L 245 280 Z',
  PHL: 'M 760 190 L 775 185 L 780 200 L 770 220 L 755 215 L 752 200 Z',
  VNM: 'M 725 175 L 740 165 L 750 180 L 745 210 L 730 215 L 720 195 Z',
  ZWE: 'M 535 295 L 555 290 L 560 305 L 550 320 L 535 315 L 530 305 Z',
  ZMB: 'M 520 275 L 545 270 L 555 290 L 540 305 L 515 300 L 510 285 Z',
  NPL: 'M 665 160 L 690 155 L 695 168 L 685 178 L 665 175 L 660 168 Z',
  MMR: 'M 705 165 L 725 155 L 735 175 L 725 200 L 710 205 L 700 185 Z',
  CMR: 'M 485 215 L 505 210 L 515 230 L 505 250 L 485 245 L 478 230 Z',
  SOM: 'M 575 200 L 595 190 L 605 210 L 590 235 L 575 230 L 568 215 Z',
  SDN: 'M 520 175 L 555 170 L 565 195 L 550 215 L 520 210 L 510 190 Z',
  MWI: 'M 548 280 L 560 275 L 565 295 L 555 310 L 545 305 L 543 290 Z',
  SEN: 'M 420 200 L 440 198 L 445 208 L 438 218 L 422 215 L 418 208 Z',
  GHA: 'M 455 215 L 470 212 L 475 228 L 465 240 L 452 235 L 450 222 Z',
};

const needLevelColors: Record<NeedLevel, string> = {
  critical: 'fill-need-critical hover:fill-need-critical/80',
  high: 'fill-need-high hover:fill-need-high/80',
  moderate: 'fill-need-moderate hover:fill-need-moderate/80',
  low: 'fill-need-low hover:fill-need-low/80',
  none: 'fill-need-none hover:fill-need-none/80',
};

export function WorldMap({ selectedCause, onCountrySelect, onCountryHover }: WorldMapProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const handleMouseEnter = useCallback(
    (countryId: string, e: React.MouseEvent) => {
      setHoveredCountry(countryId);
      const country = countries[countryId];
      if (country) {
        onCountryHover(country, { x: e.clientX, y: e.clientY });
      }
    },
    [onCountryHover]
  );

  const handleMouseMove = useCallback(
    (countryId: string, e: React.MouseEvent) => {
      const country = countries[countryId];
      if (country) {
        onCountryHover(country, { x: e.clientX, y: e.clientY });
      }
    },
    [onCountryHover]
  );

  const handleMouseLeave = useCallback(() => {
    setHoveredCountry(null);
    onCountryHover(null, null);
  }, [onCountryHover]);

  const handleClick = useCallback(
    (countryId: string) => {
      const country = countries[countryId];
      if (country) {
        onCountrySelect(country);
        onCountryHover(null, null);
      }
    },
    [onCountrySelect, onCountryHover]
  );

  return (
    <div className="w-full h-full flex items-center justify-center bg-background">
      <svg
        viewBox="0 0 900 450"
        className="w-full h-full max-w-6xl"
        style={{ maxHeight: 'calc(100vh - 120px)' }}
      >
        {/* Background */}
        <rect x="0" y="0" width="900" height="450" className="fill-muted/30" />

        {/* Ocean styling */}
        <defs>
          <pattern id="ocean-pattern" patternUnits="userSpaceOnUse" width="20" height="20">
            <rect width="20" height="20" className="fill-secondary/20" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="900" height="450" fill="url(#ocean-pattern)" />

        {/* Simplified continent outlines */}
        {/* Africa */}
        <path
          d="M 420 150 Q 520 120 580 160 Q 620 200 600 280 Q 560 360 520 350 Q 440 340 430 280 Q 410 220 420 150"
          className="fill-muted/50 stroke-border stroke-[0.5]"
        />
        {/* Europe */}
        <path
          d="M 430 80 Q 500 60 550 80 Q 560 120 540 140 Q 490 150 450 140 Q 420 120 430 80"
          className="fill-muted/50 stroke-border stroke-[0.5]"
        />
        {/* Asia */}
        <path
          d="M 560 80 Q 700 50 800 100 Q 820 180 780 250 Q 720 280 650 260 Q 600 220 570 160 Q 555 120 560 80"
          className="fill-muted/50 stroke-border stroke-[0.5]"
        />
        {/* South America */}
        <path
          d="M 250 200 Q 320 180 360 240 Q 370 320 340 380 Q 290 400 260 360 Q 230 300 250 200"
          className="fill-muted/50 stroke-border stroke-[0.5]"
        />
        {/* North America */}
        <path
          d="M 100 80 Q 200 50 300 80 Q 350 120 340 180 Q 280 200 200 180 Q 120 150 100 80"
          className="fill-muted/50 stroke-border stroke-[0.5]"
        />
        {/* Australia */}
        <path
          d="M 760 300 Q 820 290 850 320 Q 860 360 830 380 Q 780 390 760 360 Q 750 330 760 300"
          className="fill-muted/50 stroke-border stroke-[0.5]"
        />

        {/* Country paths with data */}
        {Object.entries(countryPaths).map(([countryId, path]) => {
          const country = countries[countryId];
          if (!country) return null;

          const needLevel = country.causeData[selectedCause].needLevel;
          const isHovered = hoveredCountry === countryId;

          return (
            <path
              key={countryId}
              d={path}
              className={cn(
                'cursor-pointer transition-all duration-200 stroke-background stroke-[0.5]',
                needLevelColors[needLevel],
                isHovered && 'stroke-foreground stroke-[1.5]'
              )}
              onMouseEnter={(e) => handleMouseEnter(countryId, e)}
              onMouseMove={(e) => handleMouseMove(countryId, e)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleClick(countryId)}
            />
          );
        })}

        {/* Legend */}
        <g transform="translate(30, 380)">
          <text className="fill-muted-foreground text-[10px] font-medium">Need Level</text>
          <g transform="translate(0, 15)">
            <rect x="0" y="0" width="12" height="12" rx="2" className="fill-need-critical" />
            <text x="18" y="10" className="fill-muted-foreground text-[9px]">Critical</text>
          </g>
          <g transform="translate(60, 15)">
            <rect x="0" y="0" width="12" height="12" rx="2" className="fill-need-high" />
            <text x="18" y="10" className="fill-muted-foreground text-[9px]">High</text>
          </g>
          <g transform="translate(105, 15)">
            <rect x="0" y="0" width="12" height="12" rx="2" className="fill-need-moderate" />
            <text x="18" y="10" className="fill-muted-foreground text-[9px]">Moderate</text>
          </g>
          <g transform="translate(170, 15)">
            <rect x="0" y="0" width="12" height="12" rx="2" className="fill-need-low" />
            <text x="18" y="10" className="fill-muted-foreground text-[9px]">Low</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
