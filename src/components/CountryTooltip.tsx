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
  critical: 'Critical',
  high: 'High',
  moderate: 'Moderate',
  low: 'Low',
  none: 'Unknown',
};

export function CountryTooltip({ country, cause, position }: CountryTooltipProps) {
  const causeData = country.causeData[cause];
  const causeInfo = causes[cause];

  // Early return if no cause data for this country
  if (!causeData) {
    return null;
  }

  return (
    <div
      className="fixed z-50 tactical-panel hud-bracket rounded-lg p-4 max-w-xs animate-fade-in pointer-events-none"
      style={{
        left: position.x + 16,
        top: position.y + 16,
      }}
    >
      {/* Header with status */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-mono mb-0.5">Target Region</p>
          <h3 className="font-semibold text-foreground">{country.name}</h3>
        </div>
        <span
          className={cn(
            'text-[10px] uppercase tracking-widest font-mono px-2 py-1 rounded border',
            causeData.needLevel === 'critical' && 'bg-need-critical/10 text-need-critical border-need-critical/30',
            causeData.needLevel === 'high' && 'bg-need-high/10 text-need-high border-need-high/30',
            causeData.needLevel === 'moderate' && 'bg-need-moderate/10 text-need-moderate border-need-moderate/30',
            causeData.needLevel === 'low' && 'bg-need-low/10 text-need-low border-need-low/30',
            causeData.needLevel === 'none' && 'bg-muted text-muted-foreground border-border'
          )}
        >
          {needLevelLabels[causeData.needLevel]}
        </span>
      </div>

      {/* Data readouts */}
      <div className="space-y-2 border-t border-border/50 pt-3">
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">{causeInfo.statLabels.primary}</span>
          <span className="text-sm font-medium text-primary font-mono">{causeData.stats.primary.value}</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">{causeInfo.statLabels.secondary}</span>
          <span className="text-sm font-medium text-primary font-mono">{causeData.stats.secondary.value}</span>
        </div>
      </div>

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mt-3 pt-2 border-t border-border/30">
        Click to access intel →
      </p>
    </div>
  );
}