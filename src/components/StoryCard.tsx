import { useState } from 'react';
import { Quote, ChevronDown, ChevronUp, Sparkles, MapPin } from 'lucide-react';
import type { StoryData } from '@/data/countries';

interface StoryCardProps {
  story: StoryData;
  countryName?: string;
}

export function StoryCard({ story, countryName }: StoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasExpandableContent = story.outcome || story.donationConnection;

  return (
    <div className="relative bg-gradient-to-br from-secondary/60 to-secondary/30 rounded-xl overflow-hidden border border-border/50 animate-fade-in">
      {/* Image section - if available */}
      {story.imageUrl && (
        <div className="h-32 overflow-hidden">
          <img 
            src={story.imageUrl} 
            alt={`${story.name}'s story`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-transparent to-secondary/80" />
        </div>
      )}
      
      {/* Main content */}
      <div className="p-5">
        <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/15" />
        
        {/* Location badge */}
        {story.location && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
            <MapPin className="h-3 w-3" />
            <span>{story.location}{countryName && `, ${countryName}`}</span>
          </div>
        )}
        
        {/* Quote */}
        <p className="font-serif italic text-foreground/90 leading-relaxed mb-3 pr-8">
          "{story.text}"
        </p>
        
        {/* Attribution */}
        <p className="text-sm font-medium text-primary">
          — {story.name}{story.age && `, ${story.age}`}
        </p>
        
        {/* Expandable section */}
        {hasExpandableContent && (
          <>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1.5 mt-4 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="h-3 w-3" />
                  <span>Show less</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3 w-3" />
                  <span>Read more about the impact</span>
                </>
              )}
            </button>
            
            {isExpanded && (
              <div className="mt-4 pt-4 border-t border-border/50 space-y-3 animate-fade-in">
                {story.outcome && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-accent" />
                      What happened next
                    </h4>
                    <p className="text-sm text-foreground/80">{story.outcome}</p>
                  </div>
                )}
                
                {story.donationConnection && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">
                      How donations helped
                    </h4>
                    <p className="text-sm text-foreground/80">{story.donationConnection}</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
