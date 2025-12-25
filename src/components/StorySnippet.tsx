import { Quote } from 'lucide-react';
import type { StoryData } from '@/data/countries';

interface StorySnippetProps {
  story: StoryData;
}

export function StorySnippet({ story }: StorySnippetProps) {
  return (
    <div className="relative bg-gradient-to-br from-secondary/60 to-secondary/30 rounded-xl p-5 border-l-4 border-primary/40 animate-fade-in">
      <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/15" />
      <p className="font-serif italic text-foreground/90 leading-relaxed mb-3 pr-8">
        "{story.text}"
      </p>
      <p className="text-sm font-medium text-primary">
        — {story.name}
      </p>
    </div>
  );
}
