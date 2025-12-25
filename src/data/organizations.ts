import type { CauseId } from './causes';

export interface Organization {
  id: string;
  name: string;
  description: string;
  regions: string[];
  causes: CauseId[];
  donateUrl: string;
  isVerified: true;
  verificationNote: string;
}

export const organizations: Organization[] = [
  // Water organizations
  {
    id: 'charity-water',
    name: 'charity: water',
    description: 'Brings clean and safe drinking water to people in developing countries through sustainable projects.',
    regions: ['ETH', 'KEN', 'UGA', 'TZA', 'MOZ', 'MDG', 'NPL', 'BGD', 'CMR', 'SEN', 'GHA', 'MWI'],
    causes: ['water'],
    donateUrl: 'https://www.charitywater.org/donate',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public financial reporting',
  },
  {
    id: 'water-org',
    name: 'Water.org',
    description: 'Pioneers market-driven solutions to the global water crisis through microfinance and advocacy.',
    regions: ['IND', 'BGD', 'ETH', 'KEN', 'UGA', 'TZA', 'PHL', 'BRA', 'PER'],
    causes: ['water'],
    donateUrl: 'https://water.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public financial reporting',
  },
  {
    id: 'wateraid',
    name: 'WaterAid',
    description: 'Works in some of the poorest communities worldwide to transform lives with clean water and sanitation.',
    regions: ['ETH', 'MOZ', 'MDG', 'TZA', 'UGA', 'ZMB', 'MWI', 'NGA', 'GHA', 'SEN', 'NPL', 'BGD', 'PAK', 'MMR', 'CMR'],
    causes: ['water'],
    donateUrl: 'https://www.wateraid.org/donate',
    isVerified: true,
    verificationNote: 'Registered charity with public annual reports',
  },
  {
    id: 'one-drop',
    name: 'One Drop Foundation',
    description: 'Uses arts and social market-based approaches to ensure sustainable access to safe water.',
    regions: ['ETH', 'SEN', 'GHA', 'BRA', 'PER', 'IND'],
    causes: ['water'],
    donateUrl: 'https://www.onedrop.org/en/donate/',
    isVerified: true,
    verificationNote: 'Registered charity with public financial statements',
  },
  {
    id: 'wells-bring-hope',
    name: 'Wells Bring Hope',
    description: 'Drills wells and provides water, sanitation, and hygiene education in West Africa.',
    regions: ['SEN', 'NGA', 'GHA'],
    causes: ['water'],
    donateUrl: 'https://wellsbringhope.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) nonprofit',
  },
  {
    id: 'lifewater',
    name: 'Lifewater International',
    description: 'Equips communities with safe water and sanitation through a comprehensive village approach.',
    regions: ['ETH', 'UGA', 'TZA', 'CMR'],
    causes: ['water'],
    donateUrl: 'https://lifewater.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public reporting',
  },
  // Education organizations
  {
    id: 'room-to-read',
    name: 'Room to Read',
    description: 'Transforms the lives of millions of children through literacy and gender equality in education.',
    regions: ['IND', 'NPL', 'BGD', 'VNM', 'TZA', 'ZMB', 'ZWE', 'SEN'],
    causes: ['education'],
    donateUrl: 'https://www.roomtoread.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public financial reporting',
  },
  {
    id: 'pencils-of-promise',
    name: 'Pencils of Promise',
    description: 'Builds schools and creates educational programs in communities with limited access.',
    regions: ['GHA', 'SEN', 'NPL'],
    causes: ['education'],
    donateUrl: 'https://pencilsofpromise.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) nonprofit',
  },
  {
    id: 'one-acre-fund',
    name: 'One Acre Fund',
    description: 'Supplies smallholder farmers with training that enables them to afford school fees.',
    regions: ['KEN', 'UGA', 'TZA', 'ZMB', 'MWI', 'ETH'],
    causes: ['education'],
    donateUrl: 'https://oneacrefund.org/donate',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public impact data',
  },
  {
    id: 'camfed',
    name: 'CAMFED',
    description: 'Supports girls to go to school, succeed, and lead through a network of community partners.',
    regions: ['ZWE', 'ZMB', 'TZA', 'GHA', 'MWI'],
    causes: ['education'],
    donateUrl: 'https://camfed.org/donate/',
    isVerified: true,
    verificationNote: 'Registered charity with public annual reports',
  },
  {
    id: 'education-cannot-wait',
    name: 'Education Cannot Wait',
    description: 'Provides education funding for children and youth affected by crises and emergencies.',
    regions: ['AFG', 'YEM', 'SSD', 'SDN', 'SOM', 'COD', 'MMR', 'HTI', 'NGA', 'PAK', 'ETH'],
    causes: ['education'],
    donateUrl: 'https://www.educationcannotwait.org/donate',
    isVerified: true,
    verificationNote: 'UN-hosted global fund with public reporting',
  },
  {
    id: 'pratham',
    name: 'Pratham',
    description: 'Improves the quality of education for children in India through innovative programs.',
    regions: ['IND'],
    causes: ['education'],
    donateUrl: 'https://www.pratham.org/donate/',
    isVerified: true,
    verificationNote: 'Registered nonprofit with public annual reports',
  },
  {
    id: 'brac',
    name: 'BRAC',
    description: 'Runs one of the largest secular education systems, reaching children who missed formal schooling.',
    regions: ['BGD', 'AFG', 'PAK', 'UGA', 'TZA', 'SSD'],
    causes: ['education'],
    donateUrl: 'https://www.brac.net/donate',
    isVerified: true,
    verificationNote: 'Registered charity with global operations and public reporting',
  },
  {
    id: 'war-child',
    name: 'War Child',
    description: 'Provides education and protection to children living in conflict zones.',
    regions: ['AFG', 'YEM', 'SSD', 'SDN', 'COD', 'SOM'],
    causes: ['education'],
    donateUrl: 'https://www.warchild.org.uk/donate',
    isVerified: true,
    verificationNote: 'Registered charity with public financial statements',
  },
  {
    id: 'save-children-edu',
    name: 'Save the Children - Education',
    description: 'Delivers quality education to the most deprived children around the world.',
    regions: ['ETH', 'NGA', 'SSD', 'SOM', 'YEM', 'AFG', 'PAK', 'BGD', 'MMR', 'HTI', 'MOZ', 'COD', 'SDN'],
    causes: ['education'],
    donateUrl: 'https://www.savethechildren.org/donate',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public financial reporting',
  },
];

export function getOrganizationsForCountryAndCause(
  countryId: string,
  causeId: CauseId
): Organization[] {
  return organizations
    .filter(
      (org) =>
        org.regions.includes(countryId) && org.causes.includes(causeId)
    )
    .slice(0, 3);
}
