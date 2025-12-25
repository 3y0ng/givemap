import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import type { ImpactExample } from '@/data/countries';
import { cn } from '@/lib/utils';

interface ImpactCalculatorProps {
  impactExamples: ImpactExample[];
  causeName: string;
}

export function ImpactCalculator({ impactExamples, causeName }: ImpactCalculatorProps) {
  const [selectedIndex, setSelectedIndex] = useState(1); // Default to middle option
  const selectedImpact = impactExamples[selectedIndex];

  return (
    <div className="bg-gradient-to-br from-primary/8 to-primary/4 rounded-xl p-5 border border-primary/15">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-4 w-4 text-primary" />
        <h4 className="text-sm font-semibold text-foreground">Your Impact</h4>
      </div>

      {/* Amount buttons */}
      <div className="flex gap-2 mb-4">
        {impactExamples.map((example, index) => (
          <button
            key={example.amount}
            onClick={() => setSelectedIndex(index)}
            className={cn(
              'flex-1 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all duration-200',
              selectedIndex === index
                ? 'bg-primary text-primary-foreground shadow-md scale-105'
                : 'bg-background/80 text-foreground hover:bg-background border border-border'
            )}
          >
            ${example.amount}
          </button>
        ))}
      </div>

      {/* Impact description */}
      <div className="bg-background/60 rounded-lg p-4 min-h-[72px] flex items-center">
        <p className="text-sm text-foreground leading-relaxed">
          <span className="font-semibold text-primary">${selectedImpact.amount}</span>{' '}
          could <span className="font-medium">{selectedImpact.description}</span>
        </p>
      </div>

      {/* Subtle encouragement */}
      <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-muted-foreground">
        <Heart className="h-3 w-3 text-accent" />
        <span>Every contribution creates real change</span>
      </div>
    </div>
  );
}
