export type CauseId = 'water' | 'education' | 'healthcare' | 'hunger' | 'climate' | 'emergency';

export interface Cause {
  id: CauseId;
  name: string;
  description: string;
  icon: string;
  statLabels: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
}

export const causes: Record<CauseId, Cause> = {
  water: {
    id: 'water',
    name: 'Clean Water',
    description: 'Access to safe drinking water',
    icon: 'droplet',
    statLabels: {
      primary: 'Without safe water',
      secondary: 'Child deaths annually',
      tertiary: 'Hours spent collecting water',
    },
  },
  education: {
    id: 'education',
    name: 'Education',
    description: 'Access to quality education',
    icon: 'book-open',
    statLabels: {
      primary: 'Out of school',
      secondary: 'Cannot read by age 10',
      tertiary: 'Gender gap in enrollment',
    },
  },
  healthcare: {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Access to medical care',
    icon: 'heart-pulse',
    statLabels: {
      primary: 'Without healthcare access',
      secondary: 'Preventable deaths annually',
      tertiary: 'Distance to nearest clinic',
    },
  },
  hunger: {
    id: 'hunger',
    name: 'Food Security',
    description: 'Fighting hunger and malnutrition',
    icon: 'utensils',
    statLabels: {
      primary: 'Food insecure',
      secondary: 'Children malnourished',
      tertiary: 'Meals missed per week',
    },
  },
  climate: {
    id: 'climate',
    name: 'Climate',
    description: 'Environmental protection and climate action',
    icon: 'leaf',
    statLabels: {
      primary: 'Climate vulnerable',
      secondary: 'Disasters annually',
      tertiary: 'Forest loss rate',
    },
  },
  emergency: {
    id: 'emergency',
    name: 'Emergency Relief',
    description: 'Disaster and crisis response',
    icon: 'siren',
    statLabels: {
      primary: 'People in crisis',
      secondary: 'Displaced people',
      tertiary: 'Camps and shelters',
    },
  },
};

export const causesList = Object.values(causes);
