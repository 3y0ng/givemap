import { useState } from 'react';
import { Monitor, X } from 'lucide-react';

export function MobileSuggestionBanner() {
  const [dismissed, setDismissed] = useState(() => {
    return sessionStorage.getItem('mobile-banner-dismissed') === 'true';
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    sessionStorage.setItem('mobile-banner-dismissed', 'true');
    setDismissed(true);
  };

  return (
    <div className="fixed top-[73px] left-0 right-0 z-20 px-3 pt-2 animate-fade-in">
      <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 border border-primary/20 backdrop-blur-sm">
        <Monitor className="h-4 w-4 text-primary shrink-0" />
        <p className="text-xs text-muted-foreground flex-1">
          For the best experience, visit on a <span className="text-foreground font-medium">desktop or tablet</span>.
        </p>
        <button
          onClick={handleDismiss}
          className="p-1 rounded hover:bg-primary/10 transition-colors"
        >
          <X className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
