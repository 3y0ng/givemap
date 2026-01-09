import { useState, useCallback, memo, useImperativeHandle, forwardRef, useEffect } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import type { CauseId } from '@/data/causes';
import type { CountryData, NeedLevel } from '@/data/countries';
import { countries } from '@/data/countries';
import { useIsMobile } from '@/hooks/use-mobile';

interface WorldMapProps {
  selectedCause: CauseId;
  onCountrySelect: (country: CountryData | null) => void;
  onCountryHover?: (country: CountryData | null, position: { x: number; y: number } | null) => void;
  exploredCountries?: string[];
}

export interface WorldMapHandle {
  zoom: number;
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  reset: () => void;
}

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Map from numeric country codes to our ISO_A3 codes
const numericToISO3: Record<string, string> = {
  // Africa
  '231': 'ETH', '404': 'KEN', '566': 'NGA', '180': 'COD', '834': 'TZA',
  '800': 'UGA', '508': 'MOZ', '450': 'MDG', '728': 'SSD', '706': 'SOM',
  '729': 'SDN', '454': 'MWI', '686': 'SEN', '288': 'GHA', '120': 'CMR',
  '716': 'ZWE', '894': 'ZMB', '024': 'AGO', '562': 'NER', '466': 'MLI',
  '854': 'BFA', '148': 'TCD', '178': 'COG', '140': 'CAF', '426': 'LSO',
  '748': 'SWZ', '072': 'BWA', '516': 'NAM', '710': 'ZAF', '818': 'EGY',
  '504': 'MAR', '012': 'DZA', '788': 'TUN', '434': 'LYA', '232': 'ERI',
  '262': 'DJI', '646': 'RWA', '108': 'BDI', '768': 'TGO', '204': 'BEN',
  '384': 'CIV', '430': 'LBR', '694': 'SLE', '324': 'GIN', '624': 'GNB',
  '270': 'GMB', '478': 'MRT',
  // Middle East
  '887': 'YEM', '760': 'SYR', '368': 'IRQ', '364': 'IRN', '400': 'JOR',
  '422': 'LBN', '275': 'PSE', '376': 'ISR', '682': 'SAU', '784': 'ARE',
  '512': 'OMN', '634': 'QAT', '048': 'BHR', '414': 'KWT', '792': 'TUR',
  // South Asia
  '356': 'IND', '050': 'BGD', '586': 'PAK', '524': 'NPL', '004': 'AFG',
  '144': 'LKA', '064': 'BTN', '462': 'MDV',
  // Southeast Asia
  '104': 'MMR', '608': 'PHL', '704': 'VNM', '360': 'IDN', '458': 'MYS',
  '764': 'THA', '116': 'KHM', '418': 'LAO', '702': 'SGP', '096': 'BRN',
  '626': 'TLS',
  // East Asia
  '156': 'CHN', '392': 'JPN', '410': 'KOR', '408': 'PRK', '496': 'MNG',
  '158': 'TWN',
  // Central Asia
  '398': 'KAZ', '860': 'UZB', '795': 'TKM', '417': 'KGZ', '762': 'TJK',
  // Americas
  '840': 'USA', '124': 'CAN', '484': 'MEX', '076': 'BRA', '032': 'ARG',
  '604': 'PER', '170': 'COL', '862': 'VEN', '152': 'CHL', '218': 'ECU',
  '068': 'BOL', '600': 'PRY', '858': 'URY', '328': 'GUY', '740': 'SUR',
  '332': 'HTI', '214': 'DOM', '192': 'CUB', '388': 'JAM', '780': 'TTO',
  '320': 'GTM', '340': 'HND', '222': 'SLV', '558': 'NIC', '188': 'CRI',
  '591': 'PAN', '084': 'BLZ',
  // Europe
  '276': 'DEU', '250': 'FRA', '826': 'GBR', '380': 'ITA', '724': 'ESP',
  '620': 'PRT', '528': 'NLD', '056': 'BEL', '040': 'AUT', '756': 'CHE',
  '616': 'POL', '203': 'CZE', '703': 'SVK', '348': 'HUN', '642': 'ROU',
  '100': 'BGR', '300': 'GRC', '752': 'SWE', '578': 'NOR', '208': 'DNK',
  '246': 'FIN', '372': 'IRL', '643': 'RUS', '804': 'UKR', '112': 'BLR',
  '440': 'LTU', '428': 'LVA', '233': 'EST', '498': 'MDA', '807': 'MKD',
  '070': 'BIH', '191': 'HRV', '705': 'SVN', '499': 'MNE', '688': 'SRB',
  '008': 'ALB', '352': 'ISL',
  // Oceania
  '036': 'AUS', '554': 'NZL', '598': 'PNG', '242': 'FJI', '090': 'SLB',
  '548': 'VUT', '882': 'WSM', '776': 'TON', '296': 'KIR', '798': 'TUV',
  '584': 'MHL', '583': 'FSM', '585': 'PLW', '520': 'NRU',
};

// Tactical color scheme for map
const needLevelColors: Record<NeedLevel, string> = {
  critical: '#ef4444',  // Red alert
  high: '#f97316',      // Orange warning
  moderate: '#eab308',  // Yellow caution
  low: '#22c55e',       // Green stable
  none: '#475569',      // Slate unknown
};

const defaultCountryColor = '#1e293b';  // Dark slate for untracked
const hoverCountryColor = '#334155';    // Lighter slate on hover

const DEFAULT_CENTER: [number, number] = [20, 15];
const MOBILE_CENTER: [number, number] = [20, 20];
const DEFAULT_ZOOM = 1.5;
const MOBILE_ZOOM = 2.5;
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 8;

export const WorldMap = memo(forwardRef<WorldMapHandle, WorldMapProps>(function WorldMap({ 
  selectedCause, 
  onCountrySelect, 
  onCountryHover,
  exploredCountries = [],
}, ref) {
  const isMobile = useIsMobile();
  const [hoveredCountryId, setHoveredCountryId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(isMobile ? MOBILE_ZOOM : DEFAULT_ZOOM);
  const [center, setCenter] = useState<[number, number]>(isMobile ? MOBILE_CENTER : DEFAULT_CENTER);

  // Update zoom/center when mobile state changes
  useEffect(() => {
    setZoom(isMobile ? MOBILE_ZOOM : DEFAULT_ZOOM);
    setCenter(isMobile ? MOBILE_CENTER : DEFAULT_CENTER);
  }, [isMobile]);
  const handleZoomIn = useCallback(() => {
    setZoom(prev => Math.min(prev * 1.5, MAX_ZOOM));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom(prev => Math.max(prev / 1.5, MIN_ZOOM));
  }, []);

  const handleReset = useCallback(() => {
    setZoom(isMobile ? MOBILE_ZOOM : DEFAULT_ZOOM);
    setCenter(isMobile ? MOBILE_CENTER : DEFAULT_CENTER);
  }, [isMobile]);

  // Expose zoom controls via ref
  useImperativeHandle(ref, () => ({
    zoom,
    setZoom,
    zoomIn: handleZoomIn,
    zoomOut: handleZoomOut,
    reset: handleReset,
  }), [zoom, handleZoomIn, handleZoomOut, handleReset]);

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
      const causeData = country.causeData[selectedCause];
      if (!causeData) {
        return isHovered ? hoverCountryColor : defaultCountryColor;
      }
      return needLevelColors[causeData.needLevel];
    },
    [selectedCause, getISOCode]
  );

  const handleMouseEnter = useCallback(
    (geo: any, e: React.MouseEvent) => {
      const isoCode = getISOCode(geo);
      setHoveredCountryId(geo.rsmKey);
      if (isoCode && onCountryHover) {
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
      if (isoCode && onCountryHover) {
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
    onCountryHover?.(null, null);
  }, [onCountryHover]);

  const handleClick = useCallback(
    (geo: any) => {
      const isoCode = getISOCode(geo);
      if (isoCode) {
        const country = countries[isoCode];
        if (country) {
          onCountrySelect(country);
          onCountryHover?.(null, null);
          setHoveredCountryId(null);
        }
      }
    },
    [onCountrySelect, onCountryHover, getISOCode]
  );

  return (
    <div className="w-full h-full flex flex-col touch-none">
      <div className="flex-1 relative animate-map-enter">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 140,
            center: [20, 15],
          }}
          className="w-full h-full"
          style={{ width: '100%', height: '100%', touchAction: 'none' }}
        >
          <ZoomableGroup
            zoom={zoom}
            center={center}
            onMoveEnd={handleMoveEnd}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            translateExtent={[[-Infinity, -Infinity], [Infinity, Infinity]]}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isoCode = getISOCode(geo);
                  const isHovered = hoveredCountryId === geo.rsmKey;
                  const country = isoCode ? countries[isoCode] : null;
                  const causeData = country?.causeData[selectedCause];
                  const hasData = !!country && !!causeData;
                  const needLevel = causeData?.needLevel;
                  const isCritical = needLevel === 'critical';
                  const isExplored = isoCode ? exploredCountries.includes(isoCode) : false;

                  return (
                    <g key={geo.rsmKey}>
                      <Geography
                        geography={geo}
                        fill={getCountryColor(geo, isHovered)}
                        stroke="#0f172a"
                        strokeWidth={0.4}
                        className={isCritical ? 'critical-pulse' : ''}
                        style={{
                          default: {
                            outline: 'none',
                            transition: 'all 250ms ease-out',
                            filter: isCritical 
                              ? 'drop-shadow(0 0 6px rgba(239, 68, 68, 0.5))' 
                              : isExplored 
                                ? 'brightness(1.15)' 
                                : 'brightness(0.85) saturate(0.9)',
                          },
                          hover: {
                            outline: 'none',
                            cursor: hasData ? 'pointer' : 'default',
                            fill: hasData 
                              ? getCountryColor(geo, true) 
                              : hoverCountryColor,
                            filter: hasData 
                              ? 'brightness(1.15) drop-shadow(0 0 12px hsl(185 70% 50% / 0.5))' 
                              : 'none',
                            transform: hasData ? 'scale(1.01)' : 'none',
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
                    </g>
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>
    </div>
  );
}));
