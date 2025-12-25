import type { CauseId } from './causes';

export interface OrganizationStats {
  programExpenseRatio: string; // % of funds going to programs
  peopleReached?: string; // Number of people helped
  yearsOperating: number;
  rating?: string; // Charity Navigator, GiveWell, etc.
}

export interface Organization {
  id: string;
  name: string;
  description: string;
  regions: string[];
  causes: CauseId[];
  donateUrl: string;
  isVerified: true;
  verificationNote: string;
  stats: OrganizationStats;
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
    stats: {
      programExpenseRatio: '100%',
      peopleReached: '17M+ people',
      yearsOperating: 18,
      rating: 'Four Star - Charity Navigator',
    },
  },
  {
    id: 'water-org',
    name: 'Water.org',
    description: 'Pioneers market-driven solutions to the global water crisis through microfinance and advocacy.',
    regions: ['IND', 'BGD', 'ETH', 'KEN', 'UGA', 'TZA', 'PHL', 'BRA', 'PER', 'NPL'],
    causes: ['water'],
    donateUrl: 'https://water.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public financial reporting',
    stats: {
      programExpenseRatio: '91%',
      peopleReached: '60M+ people',
      yearsOperating: 34,
      rating: 'Four Star - Charity Navigator',
    },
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
    stats: {
      programExpenseRatio: '86%',
      peopleReached: '2.5M+ annually',
      yearsOperating: 43,
      rating: 'A - Charity Watch',
    },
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
    stats: {
      programExpenseRatio: '83%',
      peopleReached: '3.2M+ people',
      yearsOperating: 17,
    },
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
    stats: {
      programExpenseRatio: '88%',
      peopleReached: '830K+ people',
      yearsOperating: 16,
      rating: 'Four Star - Charity Navigator',
    },
  },
  {
    id: 'lifewater',
    name: 'Lifewater International',
    description: 'Equips communities with safe water and sanitation through a comprehensive village approach.',
    regions: ['ETH', 'UGA', 'TZA', 'CMR', 'KEN'],
    causes: ['water'],
    donateUrl: 'https://lifewater.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public reporting',
    stats: {
      programExpenseRatio: '85%',
      peopleReached: '6M+ people',
      yearsOperating: 47,
      rating: 'Four Star - Charity Navigator',
    },
  },
  {
    id: 'the-water-project',
    name: 'The Water Project',
    description: 'Provides reliable water projects to communities in sub-Saharan Africa suffering from water scarcity.',
    regions: ['KEN', 'UGA', 'SEN', 'SSD'],
    causes: ['water'],
    donateUrl: 'https://thewaterproject.org/donate',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) nonprofit',
    stats: {
      programExpenseRatio: '84%',
      peopleReached: '500K+ people',
      yearsOperating: 18,
      rating: 'Four Star - Charity Navigator',
    },
  },
  {
    id: 'water-mission',
    name: 'Water Mission',
    description: 'Provides safe water and sanitation solutions using engineering expertise in developing nations.',
    regions: ['ETH', 'KEN', 'UGA', 'TZA', 'MWI', 'ZMB', 'HTI', 'PER'],
    causes: ['water'],
    donateUrl: 'https://watermission.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public reporting',
    stats: {
      programExpenseRatio: '87%',
      peopleReached: '8M+ people',
      yearsOperating: 23,
      rating: 'Four Star - Charity Navigator',
    },
  },
  {
    id: 'splash-international',
    name: 'Splash International',
    description: 'Delivers water, sanitation, and hygiene programs to children in urban schools.',
    regions: ['ETH', 'IND', 'NPL', 'BGD', 'VNM'],
    causes: ['water'],
    donateUrl: 'https://splash.org/donate',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) nonprofit',
    stats: {
      programExpenseRatio: '81%',
      peopleReached: '1.5M+ children',
      yearsOperating: 16,
    },
  },
  {
    id: 'evidence-action',
    name: 'Evidence Action - Dispensers for Safe Water',
    description: 'Provides chlorine dispensers at water sources, enabling communities to treat water for free.',
    regions: ['KEN', 'UGA', 'MWI', 'ZMB'],
    causes: ['water'],
    donateUrl: 'https://www.evidenceaction.org/donate/',
    isVerified: true,
    verificationNote: 'GiveWell Top Charity',
    stats: {
      programExpenseRatio: '89%',
      peopleReached: '4M+ annually',
      yearsOperating: 17,
      rating: 'GiveWell Top Charity',
    },
  },
  // Education organizations
  {
    id: 'room-to-read',
    name: 'Room to Read',
    description: 'Transforms the lives of millions of children through literacy and gender equality in education.',
    regions: ['IND', 'NPL', 'BGD', 'VNM', 'TZA', 'ZMB', 'ZWE', 'SEN', 'KEN'],
    causes: ['education'],
    donateUrl: 'https://www.roomtoread.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) with public financial reporting',
    stats: {
      programExpenseRatio: '84%',
      peopleReached: '39M+ children',
      yearsOperating: 24,
      rating: 'Four Star - Charity Navigator',
    },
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
    stats: {
      programExpenseRatio: '82%',
      peopleReached: '300K+ students',
      yearsOperating: 15,
      rating: 'Four Star - Charity Navigator',
    },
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
    stats: {
      programExpenseRatio: '86%',
      peopleReached: '4M+ farmers',
      yearsOperating: 18,
      rating: 'GiveWell Standout Charity',
    },
  },
  {
    id: 'camfed',
    name: 'CAMFED',
    description: 'Supports girls to go to school, succeed, and lead through a network of community partners.',
    regions: ['ZWE', 'ZMB', 'TZA', 'GHA', 'MWI', 'ETH'],
    causes: ['education'],
    donateUrl: 'https://camfed.org/donate/',
    isVerified: true,
    verificationNote: 'Registered charity with public annual reports',
    stats: {
      programExpenseRatio: '89%',
      peopleReached: '7M+ students',
      yearsOperating: 31,
      rating: 'GiveWell Top Charity',
    },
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
    stats: {
      programExpenseRatio: '94%',
      peopleReached: '9M+ children',
      yearsOperating: 8,
    },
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
    stats: {
      programExpenseRatio: '88%',
      peopleReached: '70M+ children',
      yearsOperating: 30,
      rating: 'GiveWell Top Charity',
    },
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
    stats: {
      programExpenseRatio: '91%',
      peopleReached: '100M+ people',
      yearsOperating: 52,
    },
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
    stats: {
      programExpenseRatio: '83%',
      peopleReached: '550K+ children',
      yearsOperating: 30,
    },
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
    stats: {
      programExpenseRatio: '87%',
      peopleReached: '150M+ children',
      yearsOperating: 105,
      rating: 'Four Star - Charity Navigator',
    },
  },
  {
    id: 'teach-for-all',
    name: 'Teach For All',
    description: 'Global network developing collective leadership to ensure all children can fulfill their potential.',
    regions: ['IND', 'PAK', 'BGD', 'NPL', 'PHL', 'NGA', 'GHA', 'KEN', 'UGA', 'BRA', 'PER'],
    causes: ['education'],
    donateUrl: 'https://teachforall.org/donate',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) nonprofit',
    stats: {
      programExpenseRatio: '79%',
      peopleReached: '10M+ students',
      yearsOperating: 17,
    },
  },
  {
    id: 'rising-academy',
    name: 'Rising Academies',
    description: 'Operates and supports schools to dramatically improve learning outcomes in West Africa.',
    regions: ['SEN', 'GHA', 'NGA'],
    causes: ['education'],
    donateUrl: 'https://www.risingacademies.com/',
    isVerified: true,
    verificationNote: 'Evidence-backed education provider',
    stats: {
      programExpenseRatio: '85%',
      peopleReached: '200K+ students',
      yearsOperating: 10,
    },
  },
  {
    id: 'girls-not-brides',
    name: 'Girls Not Brides',
    description: 'Works to end child marriage and enable girls to fulfill their potential through education.',
    regions: ['NGA', 'ETH', 'IND', 'BGD', 'PAK', 'MOZ', 'MWI', 'ZMB'],
    causes: ['education'],
    donateUrl: 'https://www.girlsnotbrides.org/',
    isVerified: true,
    verificationNote: 'Registered charity with public reporting',
    stats: {
      programExpenseRatio: '81%',
      yearsOperating: 13,
    },
  },
  {
    id: 'she-s-the-first',
    name: "She's the First",
    description: 'Fights gender inequality through education, mentorship, and grassroots activism.',
    regions: ['UGA', 'KEN', 'TZA', 'GHA', 'IND', 'NPL'],
    causes: ['education'],
    donateUrl: 'https://www.shesthefirst.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) nonprofit',
    stats: {
      programExpenseRatio: '80%',
      peopleReached: '175K+ girls',
      yearsOperating: 15,
      rating: 'Four Star - Charity Navigator',
    },
  },
  {
    id: 'world-reader',
    name: 'Worldreader',
    description: 'Provides digital books to children and families in underserved communities.',
    regions: ['KEN', 'GHA', 'UGA', 'IND', 'ETH', 'ZMB'],
    causes: ['education'],
    donateUrl: 'https://www.worldreader.org/donate/',
    isVerified: true,
    verificationNote: 'Registered 501(c)(3) nonprofit',
    stats: {
      programExpenseRatio: '78%',
      peopleReached: '21M+ readers',
      yearsOperating: 14,
    },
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
    .slice(0, 5); // Show up to 5 organizations
}
