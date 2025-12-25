import { useState, useCallback, memo } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import type { CauseId } from '@/data/causes';
import type { CountryData, NeedLevel } from '@/data/countries';
import { countries } from '@/data/countries';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface WorldMapProps {
  selectedCause: CauseId;
  onCountrySelect: (country: CountryData | null) => void;
  onCountryHover: (country: CountryData | null, position: { x: number; y: number } | null) => void;
}

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Map from numeric country codes to our ISO_A3 codes
const numericToISO3: Record<string, string> = {
  '231': 'ETH', '404': 'KEN', '566': 'NGA', '356': 'IND', '050': 'BGD',
  '180': 'COD', '834': 'TZA', '800': 'UGA', '508': 'MOZ', '450': 'MDG',
  '586': 'PAK', '004': 'AFG', '887': 'YEM', '332': 'HTI', '728': 'SSD',
  '076': 'BRA', '604': 'PER', '608': 'PHL', '704': 'VNM', '716': 'ZWE',
  '894': 'ZMB', '524': 'NPL', '104': 'MMR', '120': 'CMR', '706': 'SOM',
  '729': 'SDN', '454': 'MWI', '686': 'SEN', '288': 'GHA',
};

const needLevelColors: Record<NeedLevel, string> = {
  critical: '#d96a3f',
  high: '#db8a4d',
  moderate: '#d4b86a',
  low: '#9dc4a8',
  none: '#c8cdc9',
};

const defaultCountryColor = '#e8e2d5';
const hoverCountryColor = '#ddd7ca';

const DEFAULT_CENTER: [number, number] = [20, 15];
const DEFAULT_ZOOM = 1;
const MIN_ZOOM = 1;
const MAX_ZOOM = 8;

export const WorldMap = memo(function WorldMap({ 
  selectedCause, 
  onCountrySelect, 
  onCountryHover 
}: WorldMapProps) {
  const [hoveredCountryId, setHoveredCountryId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [center, setCenter] = useState<[number, number]>(DEFAULT_CENTER);

  const handleZoomIn = useCallback(() => {
    setZoom(prev => Math.min(prev * 1.5, MAX_ZOOM));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom(prev => Math.max(prev / 1.5, MIN_ZOOM));
  }, []);

  const handleReset = useCallback(() => {
    setZoom(DEFAULT_ZOOM);
    setCenter(DEFAULT_CENTER);
  }, []);

  const handleMoveEnd = useCallback((position: { coordinates: [number, number]; zoom: number }) => {
    setCenter(position.coordinates);
    setZoom(position.zoom);
  }, []);

  const getISOCode = useCallback((geo: any): string | null => {
    const props = geo.properties || {};
    const id = geo.id;
    
    if (props.ISO_A3 && countries[props.ISO_A3]) {
      return props.ISO_A3;
    }
    
    if (id && numericToISO3[id]) {
      return numericToISO3[id];
    }
    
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
      <div className="flex-1 relative animate-map-enter">
        {/* Zoom Controls - Bottom Right */}
        <div className="absolute bottom-6 right-6 z-10 flex flex-col gap-1">
          <Button
            variant="secondary"
            size="icon"
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM}
            className="glass-panel h-10 w-10 shadow-md hover:shadow-lg transition-shadow"
          >
            <Plus className="h-4 w-4" />
          </Button>
          
          <div className="glass-panel px-2 py-3 flex flex-col items-center">
            <Slider
              value={[zoom]}
              onValueChange={(value) => setZoom(value[0])}
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={0.1}
              orientation="vertical"
              className="h-24 cursor-pointer"
            />
          </div>
          
          <Button
            variant="secondary"
            size="icon"
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM}
            className="glass-panel h-10 w-10 shadow-md hover:shadow-lg transition-shadow"
          >
            <Minus className="h-4 w-4" />
          </Button>
          
          <Button
            variant="secondary"
            size="icon"
            onClick={handleReset}
            className="glass-panel h-10 w-10 shadow-md hover:shadow-lg transition-shadow mt-2"
            title="Reset view"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 140,
            center: [20, 15],
          }}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
        >
          <ZoomableGroup
            zoom={zoom}
            center={center}
            onMoveEnd={handleMoveEnd}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isoCode = getISOCode(geo);
                  const isHovered = hoveredCountryId === geo.rsmKey;
                  const hasData = !!isoCode && !!countries[isoCode];
                  const country = isoCode ? countries[isoCode] : null;
                  const needLevel = country?.causeData[selectedCause]?.needLevel;
                  const isCritical = needLevel === 'critical';

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getCountryColor(geo, isHovered)}
                      stroke="#fafaf8"
                      strokeWidth={0.5}
                      className={isCritical ? 'critical-pulse' : ''}
                      style={{
                        default: {
                          outline: 'none',
                          transition: 'all 250ms ease-out',
                          filter: isCritical ? 'drop-shadow(0 0 4px hsl(18 70% 50% / 0.3))' : 'none',
                        },
                        hover: {
                          outline: 'none',
                          cursor: hasData ? 'pointer' : 'default',
                          fill: hasData 
                            ? getCountryColor(geo, true) 
                            : hoverCountryColor,
                          filter: hasData 
                            ? 'brightness(0.92) drop-shadow(0 0 8px hsl(175 45% 32% / 0.35))' 
                            : 'none',
                          transform: hasData ? 'scale(1.005)' : 'none',
                          transformOrigin: 'center',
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
    </div>
  );
});
