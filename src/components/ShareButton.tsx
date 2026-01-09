import { Share2, Twitter, Facebook, Link2, Check } from 'lucide-react';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface ShareButtonProps {
  title?: string;
  text?: string;
  url?: string;
  size?: 'sm' | 'default';
  variant?: 'default' | 'ghost';
}

export function ShareButton({ 
  title = 'GiveMap - Discover Where Your Donations Matter Most',
  text = 'I\'m exploring global needs and finding trusted organizations to support. Check out GiveMap!',
  url = typeof window !== 'undefined' ? window.location.href : '',
  size = 'default',
  variant = 'default'
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch (err) {
        // User cancelled or error
      }
    }
  };

  // Use native share on mobile if available
  if (typeof navigator !== 'undefined' && navigator.share) {
    return variant === 'ghost' ? (
      <button
        onClick={handleNativeShare}
        className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-primary/10 transition-colors"
      >
        <Share2 className="h-5 w-5 text-muted-foreground" />
      </button>
    ) : (
      <Button
        variant="outline"
        size={size}
        onClick={handleNativeShare}
        className="gap-2"
      >
        <Share2 className="h-4 w-4" />
        <span className="text-xs font-mono uppercase tracking-wider">Share</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {variant === 'ghost' ? (
          <button className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-primary/10 transition-colors">
            <Share2 className="h-5 w-5 text-muted-foreground" />
          </button>
        ) : (
          <Button variant="outline" size={size} className="gap-2">
            <Share2 className="h-4 w-4" />
            <span className="text-xs font-mono uppercase tracking-wider">Share</span>
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem asChild>
          <a 
            href={shareLinks.twitter} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 cursor-pointer"
          >
            <Twitter className="h-4 w-4" />
            <span>Share on X</span>
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a 
            href={shareLinks.facebook} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 cursor-pointer"
          >
            <Facebook className="h-4 w-4" />
            <span>Share on Facebook</span>
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleCopyLink} className="flex items-center gap-2 cursor-pointer">
          {copied ? (
            <>
              <Check className="h-4 w-4 text-primary" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Link2 className="h-4 w-4" />
              <span>Copy link</span>
            </>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
