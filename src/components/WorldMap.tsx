import { useState, useCallback, memo } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import type { CauseId } from '@/data/causes';
import type { CountryData, NeedLevel } from '@/data/countries';
import { countries } from '@/data/countries';

interface WorldMapProps {
  selectedCause: CauseId;
  onCountrySelect: (country: CountryData | null) => void;
  onCountryHover: (country: CountryData | null, position: { x: number; y: number } | null) => void;
}

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Map from numeric country codes to our ISO_A3 codes
// This maps the Natural Earth/world-atlas numeric IDs to ISO 3166-1 alpha-3
const numericToISO3: Record<string, string> = {
  '231': 'ETH', // Ethiopia
  '404': 'KEN', // Kenya
  '566': 'NGA', // Nigeria
  '356': 'IND', // India
  '050': 'BGD', // Bangladesh
  '180': 'COD', // DR Congo
  '834': 'TZA', // Tanzania
  '800': 'UGA', // Uganda
  '508': 'MOZ', // Mozambique
  '450': 'MDG', // Madagascar
  '586': 'PAK', // Pakistan
  '004': 'AFG', // Afghanistan
  '887': 'YEM', // Yemen
  '332': 'HTI', // Haiti
  '728': 'SSD', // South Sudan
  '076': 'BRA', // Brazil
  '604': 'PER', // Peru
  '608': 'PHL', // Philippines
  '704': 'VNM', // Vietnam
  '716': 'ZWE', // Zimbabwe
  '894': 'ZMB', // Zambia
  '524': 'NPL', // Nepal
  '104': 'MMR', // Myanmar
  '120': 'CMR', // Cameroon
  '706': 'SOM', // Somalia
  '729': 'SDN', // Sudan
  '454': 'MWI', // Malawi
  '686': 'SEN', // Senegal
  '288': 'GHA', // Ghana
};

const needLevelColors: Record<NeedLevel, string> = {
  critical: '#d96a3f',
  high: '#db8a4d',
  moderate: '#d4b86a',
  low: '#9dc4a8',
  none: '#d4d9d6',
};

const defaultCountryColor = '#e8e5e0';
const hoverCountryColor = '#d8d5d0';

export const WorldMap = memo(function WorldMap({ 
  selectedCause, 
  onCountrySelect, 
  onCountryHover 
}: WorldMapProps) {
  const [hoveredCountryId, setHoveredCountryId] = useState<string | null>(null);

  const getISOCode = useCallback((geo: any): string | null => {
    // Try different property names used by various topojson sources
    const props = geo.properties || {};
    const id = geo.id;
    
    // First check if we have a direct ISO_A3 property
    if (props.ISO_A3 && countries[props.ISO_A3]) {
      return props.ISO_A3;
    }
    
    // Check numeric ID mapping
    if (id && numericToISO3[id]) {
      return numericToISO3[id];
    }
    
    // Try padded numeric ID
    const paddedId = String(id).padStart(3, '0');
    if (numericToISO3[paddedId]) {
      return numericToISO3[paddedId];
    }
    
    return null;
  }, []);

  const getCountryColor = useCallback(
    (geo: any, isHovered: boolean) => {
      const isoCode = getISOCode(geo);
      if (!isoCode) {
        return isHovered ? hoverCountryColor : defaultCountryColor;
      }
      const country = countries[isoCode];
      if (!country) {
        return isHovered ? hoverCountryColor : defaultCountryColor;
      }
      const needLevel = country.causeData[selectedCause].needLevel;
      return needLevelColors[needLevel];
    },
    [selectedCause, getISOCode]
  );

  const handleMouseEnter = useCallback(
    (geo: any, e: React.MouseEvent) => {
      const isoCode = getISOCode(geo);
      setHoveredCountryId(geo.rsmKey);
      if (isoCode) {
        const country = countries[isoCode];
        if (country) {
          onCountryHover(country, { x: e.clientX, y: e.clientY });
        }
      }
    },
    [onCountryHover, getISOCode]
  );

  const handleMouseMove = useCallback(
    (geo: any, e: React.MouseEvent) => {
      const isoCode = getISOCode(geo);
      if (isoCode) {
        const country = countries[isoCode];
        if (country) {
          onCountryHover(country, { x: e.clientX, y: e.clientY });
        }
      }
    },
    [onCountryHover, getISOCode]
  );

  const handleMouseLeave = useCallback(() => {
    setHoveredCountryId(null);
    onCountryHover(null, null);
  }, [onCountryHover]);

  const handleClick = useCallback(
    (geo: any) => {
      const isoCode = getISOCode(geo);
      if (isoCode) {
        const country = countries[isoCode];
        if (country) {
          onCountrySelect(country);
          onCountryHover(null, null);
          setHoveredCountryId(null);
        }
      }
    },
    [onCountrySelect, onCountryHover, getISOCode]
  );

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 relative">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 140,
            center: [20, 15],
          }}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
        >
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isoCode = getISOCode(geo);
                  const isHovered = hoveredCountryId === geo.rsmKey;
                  const hasData = !!isoCode && !!countries[isoCode];

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getCountryColor(geo, isHovered)}
                      stroke="#fafaf8"
                      strokeWidth={0.5}
                      style={{
                        default: {
                          outline: 'none',
                          transition: 'fill 200ms ease',
                        },
                        hover: {
                          outline: 'none',
                          cursor: hasData ? 'pointer' : 'default',
                          fill: hasData 
                            ? getCountryColor(geo, true) 
                            : hoverCountryColor,
                          filter: hasData ? 'brightness(0.92)' : 'none',
                        },
                        pressed: {
                          outline: 'none',
                        },
                      }}
                      onMouseEnter={(e) => handleMouseEnter(geo, e)}
                      onMouseMove={(e) => handleMouseMove(geo, e)}
                      onMouseLeave={handleMouseLeave}
                      onClick={() => handleClick(geo)}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 py-4 bg-background border-t border-border">
        <span className="text-sm font-medium text-muted-foreground">Need Level:</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: needLevelColors.critical }} />
            <span className="text-xs text-muted-foreground">Critical</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: needLevelColors.high }} />
            <span className="text-xs text-muted-foreground">High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: needLevelColors.moderate }} />
            <span className="text-xs text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: needLevelColors.low }} />
            <span className="text-xs text-muted-foreground">Low</span>
          </div>
        </div>
      </div>
    </div>
  );
});
