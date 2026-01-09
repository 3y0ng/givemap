import type { MissionProgress } from '@/hooks/useMissionProgress';
import { countries } from './countries';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'exploration' | 'awareness' | 'engagement';
  checkUnlocked: (progress: MissionProgress) => boolean;
}

// Get all country IDs for reference
const allCountryIds = Object.keys(countries);
const criticalCountries = allCountryIds.filter(id => {
  const country = countries[id];
  return country.causeData.water?.needLevel === 'critical' || 
         country.causeData.education?.needLevel === 'critical';
});

// Continent mapping for global recon achievement
const continentMap: Record<string, string> = {
  ETH: 'Africa', KEN: 'Africa', NGA: 'Africa', COD: 'Africa', TZA: 'Africa',
  UGA: 'Africa', MOZ: 'Africa', MDG: 'Africa', ZWE: 'Africa', ZMB: 'Africa',
  MWI: 'Africa', SOM: 'Africa', SDN: 'Africa', TCD: 'Africa', NER: 'Africa',
  MLI: 'Africa', BFA: 'Africa', SEN: 'Africa', GHA: 'Africa', CIV: 'Africa',
  CMR: 'Africa', AGO: 'Africa', ZAF: 'Africa',
  IND: 'Asia', BGD: 'Asia', PAK: 'Asia', AFG: 'Asia', NPL: 'Asia',
  MMR: 'Asia', LAO: 'Asia', KHM: 'Asia', IDN: 'Asia', PHL: 'Asia',
  VNM: 'Asia', YEM: 'Asia', SYR: 'Asia', IRQ: 'Asia',
  HTI: 'Americas', GTM: 'Americas', HND: 'Americas', NIC: 'Americas',
  BOL: 'Americas', PER: 'Americas', ECU: 'Americas', COL: 'Americas',
  VEN: 'Americas', BRA: 'Americas', MEX: 'Americas',
  PNG: 'Oceania', TLS: 'Oceania',
};

const getContinentsExplored = (exploredCountries: string[]): Set<string> => {
  const continents = new Set<string>();
  exploredCountries.forEach(id => {
    if (continentMap[id]) {
      continents.add(continentMap[id]);
    }
  });
  return continents;
};

export const achievements: Achievement[] = [
  {
    id: 'first_contact',
    name: 'First Contact',
    description: 'Explored your first zone',
    icon: 'MapPin',
    category: 'exploration',
    checkUnlocked: (p) => p.exploredCountries.length >= 1,
  },
  {
    id: 'recon_5',
    name: 'Field Recon',
    description: 'Explored 5 zones',
    icon: 'Radar',
    category: 'exploration',
    checkUnlocked: (p) => p.exploredCountries.length >= 5,
  },
  {
    id: 'recon_10',
    name: 'Strategic Analyst',
    description: 'Explored 10 zones',
    icon: 'Globe',
    category: 'exploration',
    checkUnlocked: (p) => p.exploredCountries.length >= 10,
  },
  {
    id: 'critical_responder',
    name: 'Critical Responder',
    description: 'Explored 3 critical zones',
    icon: 'AlertTriangle',
    category: 'exploration',
    checkUnlocked: (p) => {
      const exploredCritical = p.exploredCountries.filter(id => criticalCountries.includes(id));
      return exploredCritical.length >= 3;
    },
  },
  {
    id: 'global_recon',
    name: 'Global Reconnaissance',
    description: 'Explored zones on 3 continents',
    icon: 'Globe2',
    category: 'exploration',
    checkUnlocked: (p) => getContinentsExplored(p.exploredCountries).size >= 3,
  },
  {
    id: 'intel_specialist',
    name: 'Intel Specialist',
    description: 'Read 3 field reports',
    icon: 'FileText',
    category: 'awareness',
    checkUnlocked: (p) => p.storiesRead.length >= 3,
  },
  {
    id: 'story_collector',
    name: 'Story Collector',
    description: 'Read 7 field reports',
    icon: 'BookOpen',
    category: 'awareness',
    checkUnlocked: (p) => p.storiesRead.length >= 7,
  },
  {
    id: 'dual_ops',
    name: 'Dual Operations',
    description: 'Investigated both causes',
    icon: 'Crosshair',
    category: 'awareness',
    checkUnlocked: (p) => p.causesInvestigated.length >= 2,
  },
  {
    id: 'ally_finder',
    name: 'Ally Finder',
    description: 'Discovered 3 organizations',
    icon: 'Users',
    category: 'engagement',
    checkUnlocked: (p) => p.organizationsDiscovered.length >= 3,
  },
  {
    id: 'network_builder',
    name: 'Network Builder',
    description: 'Discovered 8 organizations',
    icon: 'Network',
    category: 'engagement',
    checkUnlocked: (p) => p.organizationsDiscovered.length >= 8,
  },
  {
    id: 'streak_3',
    name: 'Dedicated Agent',
    description: '3-day mission streak',
    icon: 'Flame',
    category: 'engagement',
    checkUnlocked: (p) => p.currentStreak >= 3,
  },
  {
    id: 'streak_7',
    name: 'Mission Veteran',
    description: '7-day mission streak',
    icon: 'Zap',
    category: 'engagement',
    checkUnlocked: (p) => p.currentStreak >= 7,
  },
  // Game achievements
  {
    id: 'secret_agent',
    name: 'Secret Agent',
    description: 'Discovered the hidden game',
    icon: 'Gamepad2',
    category: 'engagement',
    checkUnlocked: (p) => (p.gamesPlayed ?? 0) >= 1,
  },
  {
    id: 'speed_responder',
    name: 'Speed Responder',
    description: 'Completed Critical Response',
    icon: 'Timer',
    category: 'engagement',
    checkUnlocked: (p) => (p.gamesCompleted ?? 0) >= 1,
  },
  {
    id: 'perfect_response',
    name: 'Perfect Response',
    description: 'Completed with no wrong clicks',
    icon: 'Target',
    category: 'engagement',
    checkUnlocked: (p) => (p.perfectGames ?? 0) >= 1,
  },
  {
    id: 'crisis_expert',
    name: 'Crisis Expert',
    description: 'Completed with 15+ seconds left',
    icon: 'Zap',
    category: 'engagement',
    checkUnlocked: (p) => (p.fastestGameTime ?? Infinity) <= 30,
  },
  // Memory mode achievements
  {
    id: 'memory_master',
    name: 'Memory Master',
    description: 'Complete a mission on COMMANDER',
    icon: 'Brain',
    category: 'engagement',
    checkUnlocked: (p) => (p.commanderGamesCompleted ?? 0) >= 1,
  },
  {
    id: 'legendary_agent',
    name: 'Legendary Agent',
    description: 'Complete a mission on LEGEND',
    icon: 'Crown',
    category: 'engagement',
    checkUnlocked: (p) => (p.legendGamesCompleted ?? 0) >= 1,
  },
  {
    id: 'perfect_memory',
    name: 'Perfect Memory',
    description: 'Perfect score on COMMANDER or LEGEND',
    icon: 'Sparkles',
    category: 'engagement',
    checkUnlocked: (p) => (p.perfectMemoryGames ?? 0) >= 1,
  },
];

export const getUnlockedAchievements = (progress: MissionProgress): Achievement[] => {
  return achievements.filter(a => a.checkUnlocked(progress));
};

export const getLockedAchievements = (progress: MissionProgress): Achievement[] => {
  return achievements.filter(a => !a.checkUnlocked(progress));
};
