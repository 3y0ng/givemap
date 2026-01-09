import { useCallback, useEffect, useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import { useCriticalResponseGame, type GameDifficulty } from '@/hooks/useCriticalResponseGame';
import { GameHUD } from '@/components/game/GameHUD';
import { GameResults } from '@/components/game/GameResults';
import { DifficultySelector } from '@/components/game/DifficultySelector';
import { PreviewOverlay } from '@/components/game/PreviewOverlay';
import { countries } from '@/data/countries';
import { cn } from '@/lib/utils';
import { Crosshair } from 'lucide-react';

interface CriticalResponseGameProps {
  onClose: () => void;
  onGameComplete?: (stats: { 
    gamesPlayed: number; 
    gamesCompleted: number; 
    perfectGames: number; 
    bestGameScore: number; 
    fastestGameTime: number;
    difficulty: GameDifficulty;
  }) => void;
}

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Map from numeric country codes to our ISO_A3 codes
const numericToISO3: Record<string, string> = {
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
  '887': 'YEM', '760': 'SYR', '368': 'IRQ', '364': 'IRN', '400': 'JOR',
  '422': 'LBN', '275': 'PSE', '376': 'ISR', '682': 'SAU', '784': 'ARE',
  '512': 'OMN', '634': 'QAT', '048': 'BHR', '414': 'KWT', '792': 'TUR',
  '356': 'IND', '050': 'BGD', '586': 'PAK', '524': 'NPL', '004': 'AFG',
  '144': 'LKA', '064': 'BTN', '462': 'MDV',
  '104': 'MMR', '608': 'PHL', '704': 'VNM', '360': 'IDN', '458': 'MYS',
  '764': 'THA', '116': 'KHM', '418': 'LAO', '702': 'SGP', '096': 'BRN',
  '626': 'TLS',
  '156': 'CHN', '392': 'JPN', '410': 'KOR', '408': 'PRK', '496': 'MNG',
  '158': 'TWN',
  '398': 'KAZ', '860': 'UZB', '795': 'TKM', '417': 'KGZ', '762': 'TJK',
  '840': 'USA', '124': 'CAN', '484': 'MEX', '076': 'BRA', '032': 'ARG',
  '604': 'PER', '170': 'COL', '862': 'VEN', '152': 'CHL', '218': 'ECU',
  '068': 'BOL', '600': 'PRY', '858': 'URY', '328': 'GUY', '740': 'SUR',
  '332': 'HTI', '214': 'DOM', '192': 'CUB', '388': 'JAM', '780': 'TTO',
  '320': 'GTM', '340': 'HND', '222': 'SLV', '558': 'NIC', '188': 'CRI',
  '591': 'PAN', '084': 'BLZ',
  '276': 'DEU', '250': 'FRA', '826': 'GBR', '380': 'ITA', '724': 'ESP',
  '620': 'PRT', '528': 'NLD', '056': 'BEL', '040': 'AUT', '756': 'CHE',
  '616': 'POL', '203': 'CZE', '703': 'SVK', '348': 'HUN', '642': 'ROU',
  '100': 'BGR', '300': 'GRC', '752': 'SWE', '578': 'NOR', '208': 'DNK',
  '246': 'FIN', '372': 'IRL', '643': 'RUS', '804': 'UKR', '112': 'BLR',
  '440': 'LTU', '428': 'LVA', '233': 'EST', '498': 'MDA', '807': 'MKD',
  '070': 'BIH', '191': 'HRV', '705': 'SVN', '499': 'MNE', '688': 'SRB',
  '008': 'ALB', '352': 'ISL',
  '036': 'AUS', '554': 'NZL', '598': 'PNG', '242': 'FJI', '090': 'SLB',
  '548': 'VUT', '882': 'WSM', '776': 'TON', '296': 'KIR', '798': 'TUV',
  '584': 'MHL', '583': 'FSM', '585': 'PLW', '520': 'NRU',
};

const defaultCountryColor = '#1e293b';
const targetCountryColor = '#ef4444';
const foundCountryColor = '#22c55e';
const wrongClickColor = '#ef4444';
const memoryHiddenColor = '#1e293b';

export function CriticalResponseGame({ onClose, onGameComplete }: CriticalResponseGameProps) {
  const {
    gameState,
    startGame,
    handleCountryClick,
    resetGame,
    getGameSummary,
    isTarget,
    isFound,
    isWrongClick,
    causeName,
  } = useCriticalResponseGame();

  const [showDifficultySelect, setShowDifficultySelect] = useState(true);
  const [flashCountry, setFlashCountry] = useState<string | null>(null);
  const [scorePopup, setScorePopup] = useState<{ id: string; score: number; x: number; y: number } | null>(null);

  // Don't auto-start - wait for difficulty selection
  useEffect(() => {
    return () => resetGame();
  }, []);

  const handleDifficultySelect = useCallback((difficulty: GameDifficulty) => {
    setShowDifficultySelect(false);
    startGame(difficulty);
  }, [startGame]);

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

  const getCountryColor = useCallback((isoCode: string | null): string => {
    if (!isoCode) return defaultCountryColor;
    
    // Always show found countries
    if (isFound(isoCode)) return foundCountryColor;
    
    // Flash wrong clicks
    if (flashCountry === isoCode && isWrongClick(isoCode)) return wrongClickColor;
    
    // Memory mode logic: hide targets after preview
    if (!gameState.config.showTargetsHint && !gameState.isPreviewPhase && gameState.isActive) {
      // In memory mode after preview, all non-found countries are hidden
      return memoryHiddenColor;
    }
    
    // Preview phase or normal mode: show target colors
    if (gameState.isPreviewPhase || gameState.config.showTargetsHint) {
      if (isTarget(isoCode)) return targetCountryColor;
    }
    
    return defaultCountryColor;
  }, [isFound, isTarget, isWrongClick, flashCountry, gameState.config.showTargetsHint, gameState.isPreviewPhase, gameState.isActive]);

  const handleClick = useCallback((geo: any, e: React.MouseEvent) => {
    if (!gameState.isActive || gameState.isComplete || gameState.isPreviewPhase) return;
    
    const isoCode = getISOCode(geo);
    if (!isoCode) return;
    
    const result = handleCountryClick(isoCode);
    const config = gameState.config;
    
    if (result === 'correct') {
      setScorePopup({ id: isoCode, score: 100, x: e.clientX, y: e.clientY });
      setTimeout(() => setScorePopup(null), 1000);
    } else if (result === 'wrong') {
      setFlashCountry(isoCode);
      setScorePopup({ id: isoCode, score: config.wrongClickPenalty, x: e.clientX, y: e.clientY });
      setTimeout(() => {
        setFlashCountry(null);
        setScorePopup(null);
      }, 500);
    } else if (result === 'already') {
      setScorePopup({ id: isoCode, score: config.duplicatePenalty, x: e.clientX, y: e.clientY });
      setTimeout(() => setScorePopup(null), 500);
    }
  }, [gameState.isActive, gameState.isComplete, gameState.isPreviewPhase, gameState.config, getISOCode, handleCountryClick]);

  const handlePlayAgain = useCallback(() => {
    setShowDifficultySelect(true);
  }, []);

  const handleExit = useCallback(() => {
    resetGame();
    onClose();
  }, [resetGame, onClose]);

  // Report game completion
  useEffect(() => {
    if (gameState.isComplete && onGameComplete) {
      const stats = getGameSummary();
      onGameComplete({
        gamesPlayed: 1,
        gamesCompleted: stats.targetsFound === stats.totalTargets ? 1 : 0,
        perfectGames: stats.isPerfect ? 1 : 0,
        bestGameScore: stats.score,
        fastestGameTime: stats.timeUsed,
        difficulty: stats.difficulty,
      });
    }
  }, [gameState.isComplete, onGameComplete, getGameSummary]);

  // Show difficulty selector
  if (showDifficultySelect) {
    return <DifficultySelector onSelect={handleDifficultySelect} onClose={handleExit} />;
  }

  return (
    <div className="fixed inset-0 z-50 bg-background">
      {/* Mission Title */}
      <div className="absolute top-0 left-0 right-0 z-40 pt-2 pb-1 text-center bg-gradient-to-b from-background to-transparent">
        <div className="flex items-center justify-center gap-2">
          <Crosshair className="h-4 w-4 text-need-critical animate-pulse" />
          <h1 className="text-xs md:text-sm font-mono uppercase tracking-widest text-need-critical">
            Operation: Critical Response
          </h1>
          <Crosshair className="h-4 w-4 text-need-critical animate-pulse" />
        </div>
      </div>

      {/* Preview Phase Overlay */}
      {gameState.isPreviewPhase && (
        <PreviewOverlay 
          timeRemaining={gameState.previewTimeRemaining}
          difficultyName={gameState.config.name}
          causeName={causeName}
        />
      )}

      {/* Game HUD */}
      {gameState.isActive && !gameState.isComplete && !gameState.isPreviewPhase && (
        <GameHUD
          timeRemaining={gameState.timeRemaining}
          score={gameState.score}
          targetsFound={gameState.foundCountries.length}
          totalTargets={gameState.targetCountries.length}
          causeName={causeName}
          difficulty={gameState.config.name}
          isMemoryMode={!gameState.config.showTargetsHint}
          onExit={handleExit}
        />
      )}

      {/* Score Popup */}
      {scorePopup && (
        <div
          className={cn(
            "fixed z-[60] font-mono font-bold text-lg pointer-events-none animate-fade-in",
            scorePopup.score > 0 ? "text-green-400" : "text-need-critical"
          )}
          style={{
            left: scorePopup.x,
            top: scorePopup.y - 30,
            transform: 'translate(-50%, -100%)',
          }}
        >
          {scorePopup.score > 0 ? '+' : ''}{scorePopup.score}
        </div>
      )}

      {/* Game Map */}
      <div className="w-full h-full pt-8">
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
            zoom={1.5}
            center={[20, 15]}
            minZoom={1}
            maxZoom={4}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isoCode = getISOCode(geo);
                  const isTargetCountry = isoCode ? isTarget(isoCode) : false;
                  const isFoundCountry = isoCode ? isFound(isoCode) : false;
                  const isWrongCountry = isoCode ? isWrongClick(isoCode) : false;
                  const isFlashing = flashCountry === isoCode;
                  const showTargetPulse = isTargetCountry && !isFoundCountry && 
                    (gameState.isPreviewPhase || gameState.config.showTargetsHint);

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getCountryColor(isoCode)}
                      stroke="#0f172a"
                      strokeWidth={0.4}
                      className={cn(
                        showTargetPulse && "critical-pulse"
                      )}
                      style={{
                        default: {
                          outline: 'none',
                          transition: 'all 150ms ease-out',
                          filter: isFoundCountry 
                            ? 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))'
                            : showTargetPulse 
                              ? 'drop-shadow(0 0 6px rgba(239, 68, 68, 0.5))'
                              : 'brightness(0.7)',
                          opacity: isFlashing ? 0.5 : 1,
                        },
                        hover: {
                          outline: 'none',
                          cursor: gameState.isPreviewPhase ? 'not-allowed' : 'crosshair',
                          filter: 'brightness(1.2)',
                        },
                        pressed: {
                          outline: 'none',
                        },
                      }}
                      onClick={(e) => handleClick(geo, e)}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Game Results */}
      {gameState.isComplete && (
        <GameResults
          stats={getGameSummary()}
          onPlayAgain={handlePlayAgain}
          onClose={handleExit}
        />
      )}
    </div>
  );
}
