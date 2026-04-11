import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Target, Users, BookOpen, Radio } from 'lucide-react';
import { MobileSuggestionBanner } from '@/components/MobileSuggestionBanner';
import { useIsMobile } from '@/hooks/use-mobile';

interface MissionBriefingProps {
  onAccept: () => void;
}

// Typewriter hook
function useTypewriter(text: string, speed: number = 30, startDelay: number = 0, enabled: boolean = true) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setDisplayedText('');
      setIsComplete(false);
      return;
    }

    setDisplayedText('');
    setIsComplete(false);

    const startTimeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(startTimeout);
  }, [text, speed, startDelay, enabled]);

  return { displayedText, isComplete };
}

export function MissionBriefing({ onAccept }: MissionBriefingProps) {
  const [stage, setStage] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const isMobile = useIsMobile();
  const [showCursor, setShowCursor] = useState(true);
  const [signalStrength, setSignalStrength] = useState(0);

  // Typewriter texts
  const classified = useTypewriter('[CLASSIFIED]', 50, 500, stage >= 0);
  const operation = useTypewriter('OPERATION: GLOBAL IMPACT', 40, 1200, stage >= 0);
  const briefingInit = useTypewriter('BRIEFING INITIATED...', 30, 2500, stage >= 0);
  
  const agentText = useTypewriter(
    'Agent, you have been selected for a mission of critical importance.',
    25, 0, stage >= 1
  );
  const contextText = useTypewriter(
    'Millions face life-threatening challenges worldwide. Your objective: identify opportunities for strategic intervention.',
    20, 1500, stage >= 1
  );

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor(prev => !prev), 530);
    return () => clearInterval(interval);
  }, []);

  // Signal strength animation
  useEffect(() => {
    const interval = setInterval(() => {
      setSignalStrength(prev => (prev + 1) % 4);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // Stage progression
  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 4000),
      setTimeout(() => setStage(2), 8500),
      setTimeout(() => setStage(3), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleAccept = useCallback(() => {
    setIsExiting(true);
    setTimeout(onAccept, 600);
  }, [onAccept]);

  const handleSkip = useCallback(() => {
    setIsExiting(true);
    setTimeout(onAccept, 300);
  }, [onAccept]);

  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col transition-all duration-700 ${
        isExiting ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Deep background */}
      <div className="absolute inset-0 bg-[#0a0a0f]">
        {/* Animated grid */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 211, 238, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 211, 238, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'pulse 4s ease-in-out infinite',
          }}
        />
        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.08)_0%,_transparent_70%)]" />
      </div>

      {/* Moving scan line */}
      <div 
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none"
        style={{
          animation: 'scanline 3s linear infinite',
          boxShadow: '0 0 20px 5px rgba(34, 211, 238, 0.2)',
        }}
      />

      {/* CRT scan lines overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
        }}
      />

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/60 to-transparent" />
        <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-primary/60 to-transparent" />
      </div>
      <div className="absolute top-4 right-4 w-16 h-16">
        <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-l from-primary/60 to-transparent" />
        <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-primary/60 to-transparent" />
      </div>
      <div className="absolute bottom-4 left-4 w-16 h-16">
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-[2px] h-full bg-gradient-to-t from-primary/60 to-transparent" />
      </div>
      <div className="absolute bottom-4 right-4 w-16 h-16">
        <div className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-l from-primary/60 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[2px] h-full bg-gradient-to-t from-primary/60 to-transparent" />
      </div>

      {/* Mobile suggestion banner */}
      {isMobile && <MobileSuggestionBanner />}

      {/* Top HUD bar - fixed at top */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-6 pb-2">
        <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground/60">
          <span className="hidden sm:inline">{timestamp} UTC</span>
          <div className="flex items-center gap-1">
            <Radio className="h-3 w-3" />
            <div className="flex gap-0.5">
              {[0, 1, 2, 3].map(i => (
                <div
                  key={i}
                  className={`w-1 transition-all duration-300 ${
                    i <= signalStrength ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                  style={{ height: `${4 + i * 2}px` }}
                />
              ))}
            </div>
          </div>
          <span>LAT 0.00° LON 0.00°</span>
        </div>
        {/* Skip button */}
        <button
          onClick={handleSkip}
          className="text-muted-foreground/40 hover:text-muted-foreground text-[10px] font-mono uppercase tracking-widest transition-colors"
        >
          [Skip]
        </button>
      </div>

      {/* Scrollable main content */}
      <div className="relative flex-1 overflow-y-auto overflow-x-hidden">
        <div className="max-w-2xl mx-auto px-6 py-6 pb-16">
        {/* Status indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-primary animate-ping" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary/80">
            Secure Channel Established
          </span>
        </div>

        {/* Stage 0: Classification Header */}
        <div className="mb-8">
          <div className="mb-3 h-6">
            <span 
              className="inline-block px-2 py-1 bg-destructive/20 text-destructive text-xs font-mono uppercase tracking-wider border border-destructive/40"
              style={{
                textShadow: '0 0 10px rgba(239, 68, 68, 0.5)',
              }}
            >
              {classified.displayedText}
            </span>
          </div>
          <h1 
            className="text-3xl md:text-4xl font-mono uppercase tracking-wider text-foreground mb-3"
            style={{ textShadow: '0 0 30px rgba(34, 211, 238, 0.3)' }}
          >
            {operation.displayedText}
            {!operation.isComplete && showCursor && <span className="text-primary">▊</span>}
          </h1>
          <p className="text-muted-foreground font-mono text-sm h-6">
            {briefingInit.displayedText}
            {briefingInit.isComplete && <span className="text-primary/60">_</span>}
          </p>
        </div>

        {/* Stage 1: Mission Context */}
        <div className={`transition-all duration-1000 ${stage >= 1 ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
          <div className="border-l-2 border-primary/30 pl-4 mb-6">
            <p className="text-foreground/90 leading-relaxed mb-3 min-h-[1.5rem]">
              {agentText.displayedText}
              {stage === 1 && !agentText.isComplete && showCursor && <span className="text-primary">▊</span>}
            </p>
            <p className="text-muted-foreground leading-relaxed min-h-[3rem]">
              {contextText.displayedText}
            </p>
          </div>
          
          {/* Stats with loading animation */}
          <div className={`grid grid-cols-2 gap-4 mb-8 transition-all duration-700 delay-500 ${
            contextText.isComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <div className="relative overflow-hidden rounded border border-primary/20 bg-primary/5 p-4">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="text-3xl font-mono text-primary font-bold">703M</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">lack clean water</div>
            </div>
            <div className="relative overflow-hidden rounded border border-primary/20 bg-primary/5 p-4">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="text-3xl font-mono text-primary font-bold">244M</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">children out of school</div>
            </div>
          </div>
        </div>

        {/* Stage 2: Objectives */}
        <div className={`transition-all duration-1000 ${stage >= 2 ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
            <div className="w-8 h-[1px] bg-primary/50" />
            Mission Objectives
            <div className="flex-1 h-[1px] bg-primary/20" />
          </h2>
          <div className="space-y-3 mb-8">
            {[
              { icon: Target, text: 'Explore zones in crisis across the globe', delay: 0 },
              { icon: BookOpen, text: 'Review field intelligence and impact stories', delay: 150 },
              { icon: Users, text: 'Identify trusted allies ready for deployment', delay: 300 },
              { icon: Shield, text: 'Build your target list for strategic action', delay: 450 },
            ].map(({ icon: Icon, text, delay }, i) => (
              <div 
                key={i}
                className="flex items-center gap-3 text-foreground/80 transition-all duration-500"
                style={{ 
                  transitionDelay: `${delay}ms`,
                  opacity: stage >= 2 ? 1 : 0,
                  transform: stage >= 2 ? 'translateX(0)' : 'translateX(-20px)',
                }}
              >
                <div className="w-8 h-8 rounded border border-primary/30 bg-primary/10 flex items-center justify-center">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <span className="font-mono text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stage 3: Call to Action */}
        <div className={`transition-all duration-1000 ${stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-border to-transparent mb-6" />
          <p className="text-muted-foreground mb-6 font-mono text-sm">
            Your intel awaits. The mission is yours to accept.
          </p>
          <Button
            onClick={handleAccept}
            size="lg"
            className="font-mono uppercase tracking-widest gap-3 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <Shield className="h-4 w-4" />
            Accept Mission
          </Button>
        </div>
        </div>
      </div>

      {/* Bottom status bar */}
      <div className="relative z-10 flex items-center justify-center gap-2 px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground/40">
        <div className={`w-1.5 h-1.5 rounded-full ${stage >= 3 ? 'bg-green-500' : 'bg-primary'} ${stage < 3 ? 'animate-pulse' : ''}`} />
        <span>{stage < 3 ? 'Transmitting briefing data...' : 'Briefing complete — awaiting confirmation'}</span>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes scanline {
          0% { top: -2px; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes glitch {
          0%, 90%, 100% { transform: translate(0); }
          92% { transform: translate(-2px, 1px); }
          94% { transform: translate(2px, -1px); }
          96% { transform: translate(-1px, 2px); }
          98% { transform: translate(1px, -2px); }
        }
      `}</style>
    </div>
  );
}
