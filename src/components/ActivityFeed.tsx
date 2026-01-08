import { memo, useState, useEffect } from 'react';
import { Radio, MapPin, Heart, Eye } from 'lucide-react';
import { countries } from '@/data/countries';

interface Activity {
  id: number;
  type: 'explore' | 'donate' | 'read';
  location: string;
  country: string;
  cause: string;
}

const locations = ['Tokyo', 'London', 'Berlin', 'Sydney', 'Toronto', 'Paris', 'Amsterdam', 'Singapore', 'New York', 'Seoul'];
const countryNames = Object.values(countries).map(c => c.name);
const causes = ['Water Ops', 'Education Ops'];

const generateActivity = (id: number): Activity => {
  const types: Activity['type'][] = ['explore', 'donate', 'read'];
  return {
    id,
    type: types[Math.floor(Math.random() * types.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    country: countryNames[Math.floor(Math.random() * countryNames.length)],
    cause: causes[Math.floor(Math.random() * causes.length)],
  };
};

const getActivityIcon = (type: Activity['type']) => {
  switch (type) {
    case 'explore': return MapPin;
    case 'donate': return Heart;
    case 'read': return Eye;
  }
};

const getActivityText = (activity: Activity) => {
  switch (activity.type) {
    case 'explore':
      return `Agent in ${activity.location} explored ${activity.country}`;
    case 'donate':
      return `Support deployed to ${activity.country} - ${activity.cause}`;
    case 'read':
      return `Intel received: ${activity.country} field report`;
  }
};

export const ActivityFeed = memo(function ActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>([
    generateActivity(1),
    generateActivity(2),
  ]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setActivities(prev => {
          const newActivity = generateActivity(Date.now());
          return [newActivity, prev[0]];
        });
        setIsVisible(true);
      }, 300);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const latestActivity = activities[0];
  const Icon = getActivityIcon(latestActivity.type);

  return (
    <div className="fixed bottom-6 right-6 z-10 max-w-[280px]">
      <div className={`
        tactical-panel px-3 py-2 transition-all duration-300
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
      `}>
        <div className="flex items-center gap-2 mb-1">
          <Radio className="h-3 w-3 text-primary animate-pulse" />
          <span className="stat-label text-primary">Live Feed</span>
        </div>
        <div className="flex items-start gap-2">
          <Icon className="h-3.5 w-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-xs text-foreground/80 leading-relaxed">
            {getActivityText(latestActivity)}
          </p>
        </div>
      </div>
    </div>
  );
});
