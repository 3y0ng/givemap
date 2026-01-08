import { Shield, Star, Award } from 'lucide-react';

interface TrustBadgeProps {
  type: 'charity-navigator' | 'givewell' | 'charity-watch' | 'verified';
  rating?: string | number;
  size?: 'sm' | 'md';
}

export function TrustBadge({ type, rating, size = 'sm' }: TrustBadgeProps) {
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';
  const iconSize = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';

  switch (type) {
    case 'charity-navigator':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium bg-primary/10 text-primary rounded-full ${sizeClasses}`}>
          <Star className={iconSize} />
          <span>CN: {rating}/100</span>
        </span>
      );
    
    case 'givewell':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium bg-accent/10 text-accent rounded-full ${sizeClasses}`}>
          <Award className={iconSize} />
          <span>GiveWell Top Charity</span>
        </span>
      );
    
    case 'charity-watch':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium bg-secondary text-secondary-foreground rounded-full ${sizeClasses}`}>
          <Shield className={iconSize} />
          <span>CW: {rating}</span>
        </span>
      );
    
    case 'verified':
      return (
        <span className={`inline-flex items-center gap-1.5 font-medium bg-primary/10 text-primary rounded-full ${sizeClasses}`}>
          <Shield className={iconSize} />
          <span>Verified</span>
        </span>
      );
    
    default:
      return null;
  }
}
