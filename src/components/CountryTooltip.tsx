import type { CauseId } from '@/data/causes';
import type { CountryData } from '@/data/countries';
import { causes } from '@/data/causes';
import { cn } from '@/lib/utils';

interface CountryTooltipProps {
  country: CountryData;
  cause: CauseId;
  position: { x: number; y: number };
}

const needLevelLabels = {
  critical: 'Critical need',
  high: 'High need',
  moderate: 'Moderate need',
  low: 'Lower need',
  none: 'Data unavailable',
};

export function CountryTooltip({ country, cause, position }: CountryTooltipProps) {
  const causeData = country.causeData[cause];
  const causeInfo = causes[cause];

  return (
    <div
      className="fixed z-50 glass-panel rounded-lg p-4 max-w-xs animate-fade-in pointer-events-none"
      style={{
        left: position.x + 16,
        top: position.y + 16,
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-foreground">{country.name}</h3>
        <span
          className={cn(
            'text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap',
            causeData.needLevel === 'critical' && 'bg-need-critical/15 text-need-critical',
            causeData.needLevel === 'high' && 'bg-need-high/15 text-need-high',
            causeData.needLevel === 'moderate' && 'bg-need-moderate/15 text-need-moderate',
            causeData.needLevel === 'low' && 'bg-need-low/15 text-need-low',
            causeData.needLevel === 'none' && 'bg-muted text-muted-foreground'
          )}
        >
          {needLevelLabels[causeData.needLevel]}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline justify-between">
          <span className="stat-label">{causeInfo.statLabels.primary}</span>
          <span className="text-sm font-medium text-foreground">{causeData.stats.primary.value}</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="stat-label">{causeInfo.statLabels.secondary}</span>
          <span className="text-sm font-medium text-foreground">{causeData.stats.secondary.value}</span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground mt-3">Click to learn more</p>
    </div>
  );
}
