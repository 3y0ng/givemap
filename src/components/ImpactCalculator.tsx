import { useState, useMemo } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import type { ImpactExample } from '@/data/countries';

interface ImpactCalculatorProps {
  impactExamples: ImpactExample[];
  causeName: string;
}

export function ImpactCalculator({ impactExamples, causeName }: ImpactCalculatorProps) {
  const sortedExamples = useMemo(() => 
    [...impactExamples].sort((a, b) => a.amount - b.amount), 
    [impactExamples]
  );
  
  const minAmount = sortedExamples[0]?.amount || 10;
  const maxAmount = sortedExamples[sortedExamples.length - 1]?.amount || 100;
  const middleAmount = sortedExamples[Math.floor(sortedExamples.length / 2)]?.amount || 30;
  
  const [amount, setAmount] = useState(middleAmount);

  // Find the best matching impact description for current amount
  const currentImpact = useMemo(() => {
    // Find the highest threshold that's <= current amount
    let matched = sortedExamples[0];
    for (const example of sortedExamples) {
      if (example.amount <= amount) {
        matched = example;
      } else {
        break;
      }
    }
    return matched;
  }, [amount, sortedExamples]);

  // Calculate multiplier for impact scaling
  const impactMultiplier = currentImpact ? Math.floor(amount / currentImpact.amount) : 1;
  const showMultiplier = impactMultiplier > 1;

  return (
    <div className="bg-gradient-to-br from-primary/8 to-primary/4 rounded-xl p-5 border border-primary/15">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-4 w-4 text-primary" />
        <h4 className="text-sm font-semibold text-foreground">I want to give...</h4>
      </div>

      {/* Amount display */}
      <div className="text-center mb-4">
        <span className="text-3xl font-bold text-primary">${amount}</span>
      </div>

      {/* Slider */}
      <div className="px-1 mb-5">
        <Slider
          value={[amount]}
          onValueChange={(values) => setAmount(values[0])}
          min={minAmount}
          max={maxAmount}
          step={5}
          className="cursor-pointer"
        />
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>${minAmount}</span>
          <span>${maxAmount}</span>
        </div>
      </div>

      {/* Impact description */}
      <div className="bg-background/60 rounded-lg p-4 min-h-[72px] flex items-center">
        <p className="text-sm text-foreground leading-relaxed">
          <span className="font-semibold text-primary">${amount}</span> could{' '}
          <span className="font-medium">
            {showMultiplier && `${impactMultiplier}× `}
            {currentImpact?.description}
          </span>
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
