import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Target, Users, BookOpen } from 'lucide-react';

interface MissionBriefingProps {
  onAccept: () => void;
}

const STAGE_DELAYS = [0, 2500, 5500, 9000];

export function MissionBriefing({ onAccept }: MissionBriefingProps) {
  const [stage, setStage] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (stage < 3) {
      const timer = setTimeout(() => {
        setStage(s => s + 1);
      }, STAGE_DELAYS[stage + 1] - STAGE_DELAYS[stage]);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleAccept = () => {
    setIsExiting(true);
    setTimeout(onAccept, 500);
  };

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(onAccept, 300);
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 tactical-bg opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,_rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px]" />
      </div>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 text-muted-foreground hover:text-foreground text-xs font-mono uppercase tracking-wider transition-colors"
      >
        Skip →
      </button>

      {/* Main content */}
      <div className="relative max-w-2xl mx-auto px-6">
        {/* HUD brackets */}
        <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-primary/50" />
        <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-primary/50" />
        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-primary/50" />
        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-primary/50" />

        {/* Status indicator */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-wider text-primary">
            Secure Channel Active
          </span>
        </div>

        {/* Stage 0: Classification Header */}
        <div className={`transition-all duration-700 ${stage >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="mb-2">
            <span className="inline-block px-2 py-1 bg-destructive/20 text-destructive text-xs font-mono uppercase tracking-wider border border-destructive/30">
              Classified
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-mono uppercase tracking-wider text-foreground mb-2">
            Operation: Global Impact
          </h1>
          <p className="text-muted-foreground font-mono text-sm mb-8">
            Briefing initiated...
          </p>
        </div>

        {/* Stage 1: Mission Context */}
        <div className={`transition-all duration-700 delay-100 ${stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-foreground/90 leading-relaxed mb-4">
            Agent, you have been selected for <span className="text-primary font-semibold">Operation Global Impact</span>.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Millions face critical challenges worldwide. Your mission is to identify opportunities for meaningful intervention.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="glass-panel p-3 border border-border/50">
              <div className="text-2xl font-mono text-primary">703M</div>
              <div className="text-xs text-muted-foreground">lack clean water</div>
            </div>
            <div className="glass-panel p-3 border border-border/50">
              <div className="text-2xl font-mono text-primary">244M</div>
              <div className="text-xs text-muted-foreground">children out of school</div>
            </div>
          </div>
        </div>

        {/* Stage 2: Objectives */}
        <div className={`transition-all duration-700 delay-100 ${stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-sm font-mono uppercase tracking-wider text-primary mb-4">
            Your Objectives
          </h2>
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 text-foreground/80">
              <Target className="h-4 w-4 text-primary flex-shrink-0" />
              <span>Explore zones in crisis across the globe</span>
            </div>
            <div className="flex items-center gap-3 text-foreground/80">
              <BookOpen className="h-4 w-4 text-primary flex-shrink-0" />
              <span>Review field intelligence and impact stories</span>
            </div>
            <div className="flex items-center gap-3 text-foreground/80">
              <Users className="h-4 w-4 text-primary flex-shrink-0" />
              <span>Identify trusted allies ready for deployment</span>
            </div>
            <div className="flex items-center gap-3 text-foreground/80">
              <Shield className="h-4 w-4 text-primary flex-shrink-0" />
              <span>Build your target list for strategic action</span>
            </div>
          </div>
        </div>

        {/* Stage 3: Call to Action */}
        <div className={`transition-all duration-700 delay-100 ${stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-muted-foreground mb-6">
            Your intel awaits. The mission is yours to accept.
          </p>
          <Button
            onClick={handleAccept}
            size="lg"
            className="font-mono uppercase tracking-wider gap-2 animate-pulse hover:animate-none"
          >
            <Shield className="h-4 w-4" />
            Accept Mission
          </Button>
        </div>
      </div>
    </div>
  );
}
