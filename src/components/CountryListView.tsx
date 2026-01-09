import { useState, useMemo } from 'react';
import { Search, MapPin, AlertTriangle, ChevronRight } from 'lucide-react';
import { countries, type CountryData, type NeedLevel } from '@/data/countries';
import { causes, type CauseId } from '@/data/causes';
import { cn } from '@/lib/utils';

interface CountryListViewProps {
  selectedCause: CauseId;
  onCountrySelect: (country: CountryData) => void;
  exploredCountries: string[];
}

const needLevelOrder: Record<NeedLevel, number> = {
  critical: 0,
  high: 1,
  moderate: 2,
  low: 3,
  none: 4,
};

const needLevelLabels: Record<NeedLevel, string> = {
  critical: 'Critical',
  high: 'High',
  moderate: 'Moderate',
  low: 'Low',
  none: 'No Data',
};

const needLevelFilters: NeedLevel[] = ['critical', 'high', 'moderate', 'low'];

export function CountryListView({ selectedCause, onCountrySelect, exploredCountries }: CountryListViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNeedLevel, setSelectedNeedLevel] = useState<NeedLevel | 'all'>('all');
  const causeInfo = causes[selectedCause];

  const filteredCountries = useMemo(() => {
    const countryList = Object.values(countries);
    
    return countryList
      .filter(country => {
        const causeData = country.causeData[selectedCause];
        if (!causeData) return false;
        
        // Filter by search
        if (searchQuery && !country.name.toLowerCase().includes(searchQuery.toLowerCase())) {
          return false;
        }
        
        // Filter by need level
        if (selectedNeedLevel !== 'all' && causeData.needLevel !== selectedNeedLevel) {
          return false;
        }
        
        return true;
      })
      .sort((a, b) => {
        const aLevel = a.causeData[selectedCause]?.needLevel || 'none';
        const bLevel = b.causeData[selectedCause]?.needLevel || 'none';
        return needLevelOrder[aLevel] - needLevelOrder[bLevel];
      });
  }, [selectedCause, searchQuery, selectedNeedLevel]);

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Search and filters */}
      <div className="p-4 border-b border-border space-y-3">
        {/* Search - larger touch target */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search countries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-secondary/50 border border-border rounded-xl text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
          />
        </div>
        
        {/* Filter chips - larger for touch */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
          <button
            onClick={() => setSelectedNeedLevel('all')}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors min-h-[40px]',
              selectedNeedLevel === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground active:bg-secondary/80'
            )}
          >
            All
          </button>
          {needLevelFilters.map((level) => (
            <button
              key={level}
              onClick={() => setSelectedNeedLevel(level)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors min-h-[40px]',
                selectedNeedLevel === level
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground active:bg-secondary/80'
              )}
            >
              {needLevelLabels[level]}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="px-4 py-2 text-xs text-muted-foreground font-mono">
        {filteredCountries.length} countries • {causeInfo.name}
      </div>

      {/* Country list */}
      <div className="flex-1 overflow-y-auto">
        {filteredCountries.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
            <MapPin className="h-8 w-8 mb-2 opacity-50" />
            <p className="text-sm">No countries match your filters</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredCountries.map((country) => {
              const causeData = country.causeData[selectedCause];
              const isExplored = exploredCountries.includes(country.id);
              
              return (
                <button
                  key={country.id}
                  onClick={() => onCountrySelect(country)}
                  className="w-full px-4 py-4 flex items-center gap-4 hover:bg-secondary/50 active:bg-secondary/70 transition-colors text-left min-h-[72px]"
                >
                  {/* Need level indicator - larger touch target */}
                  <div
                    className={cn(
                      'w-4 h-4 rounded-full flex-shrink-0',
                      causeData.needLevel === 'critical' && 'bg-need-critical',
                      causeData.needLevel === 'high' && 'bg-need-high',
                      causeData.needLevel === 'moderate' && 'bg-need-moderate',
                      causeData.needLevel === 'low' && 'bg-need-low',
                      causeData.needLevel === 'none' && 'bg-muted'
                    )}
                  />
                  
                  {/* Country info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground text-base truncate">{country.name}</h3>
                      {isExplored && (
                        <span className="text-[10px] uppercase tracking-wider text-primary font-mono">Explored</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn(
                        'text-sm font-medium',
                        causeData.needLevel === 'critical' && 'text-need-critical',
                        causeData.needLevel === 'high' && 'text-need-high',
                        causeData.needLevel === 'moderate' && 'text-need-moderate',
                        causeData.needLevel === 'low' && 'text-need-low',
                        causeData.needLevel === 'none' && 'text-muted-foreground'
                      )}>
                        {needLevelLabels[causeData.needLevel]}
                      </span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground truncate">
                        {causeData.stats.primary.value}
                      </span>
                    </div>
                  </div>
                  
                  {/* Arrow - larger for touch */}
                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
