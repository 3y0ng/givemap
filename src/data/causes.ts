export type CauseId = 'water' | 'education';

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
    name: 'Education Access',
    description: 'Access to quality education',
    icon: 'book-open',
    statLabels: {
      primary: 'Out of school',
      secondary: 'Cannot read by age 10',
      tertiary: 'Gender gap in enrollment',
    },
  },
};

export const causesList = Object.values(causes);
