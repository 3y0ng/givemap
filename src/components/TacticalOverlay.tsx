import { useState, useEffect } from 'react';

export function TacticalOverlay() {
  const [timestamp, setTimestamp] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimestamp(now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Corner HUD brackets */}
      <div className="fixed top-[73px] left-0 w-12 h-12 pointer-events-none z-20">
        <div className="absolute top-4 left-4 w-8 h-8">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/40 to-transparent" />
          <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-primary/40 to-transparent" />
        </div>
      </div>
      <div className="fixed top-[73px] right-0 w-12 h-12 pointer-events-none z-20">
        <div className="absolute top-4 right-4 w-8 h-8">
          <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-primary/40 to-transparent" />
          <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-primary/40 to-transparent" />
        </div>
      </div>
      <div className="fixed bottom-0 left-0 w-12 h-12 pointer-events-none z-20">
        <div className="absolute bottom-4 left-4 w-8 h-8">
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/40 to-transparent" />
          <div className="absolute bottom-0 left-0 w-[1px] h-full bg-gradient-to-t from-primary/40 to-transparent" />
        </div>
      </div>
      <div className="fixed bottom-0 right-0 w-12 h-12 pointer-events-none z-20">
        <div className="absolute bottom-4 right-4 w-8 h-8">
          <div className="absolute bottom-0 right-0 w-full h-[1px] bg-gradient-to-l from-primary/40 to-transparent" />
          <div className="absolute bottom-0 right-0 w-[1px] h-full bg-gradient-to-t from-primary/40 to-transparent" />
        </div>
      </div>

      {/* Slow moving scan line */}
      <div 
        className="fixed left-0 right-0 h-[1px] pointer-events-none z-10 opacity-30"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.6) 50%, transparent 100%)',
          animation: 'tacticalScan 12s linear infinite',
        }}
      />

      {/* Bottom left timestamp */}
      <div className="fixed bottom-4 left-16 text-[9px] font-mono uppercase tracking-widest text-muted-foreground/30 pointer-events-none z-20">
        {timestamp}
      </div>

      {/* Bottom right status */}
      <div className="fixed bottom-4 right-16 flex items-center gap-2 text-[9px] font-mono uppercase tracking-widest text-muted-foreground/30 pointer-events-none z-20">
        <div className="w-1.5 h-1.5 rounded-full bg-primary/50 animate-pulse" />
        <span>Mission Active</span>
      </div>

      <style>{`
        @keyframes tacticalScan {
          0% { 
            top: 73px; 
            opacity: 0;
          }
          5% {
            opacity: 0.3;
          }
          95% {
            opacity: 0.3;
          }
          100% { 
            top: 100%; 
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
