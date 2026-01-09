import type { CauseId } from './causes';

export type NeedLevel = 'critical' | 'high' | 'moderate' | 'low' | 'none';

export interface CountryStat {
  value: string;
  source: string;
}

export interface StoryData {
  name: string;
  text: string;
  age?: number;
  location?: string;
  imageUrl?: string;
  outcome?: string;
  donationConnection?: string;
}

export interface ImpactExample {
  amount: number;
  description: string;
}

export interface CauseDataEntry {
  needLevel: NeedLevel;
  stats: {
    primary: CountryStat;
    secondary: CountryStat;
    tertiary: CountryStat;
  };
  description: string;
  whyItMatters: string;
  story?: StoryData;
  impactExamples?: ImpactExample[];
}

export interface CountryData {
  id: string;
  name: string;
  causeData: Partial<Record<CauseId, CauseDataEntry>>;
}

export const countries: Record<string, CountryData> = {
  ETH: {
    id: 'ETH',
    name: 'Ethiopia',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '57M people', source: 'WHO 2023' },
          secondary: { value: '~23,000', source: 'UNICEF 2022' },
          tertiary: { value: '3-6 hours daily', source: 'WaterAid' },
        },
        description: 'Rural communities travel hours to reach water sources that are often contaminated. Women and girls bear most of this burden.',
        whyItMatters: 'Clean water transforms communities—reducing disease, freeing time for education, and enabling economic growth.',
        story: {
          name: 'Amara',
          age: 14,
          location: 'Oromia Region',
          text: 'Every morning before sunrise, I walk 3 hours to collect water for my family. I dream of becoming a nurse, but water collection leaves little time for school.',
          outcome: 'After a well was built in her village, Amara now attends school full-time and is top of her class in science.',
          donationConnection: 'Donations funded the construction of a solar-powered well that now serves 300 families in her community.'
        },
        impactExamples: [
          { amount: 25, description: 'provide safe water access for one person for a year' },
          { amount: 50, description: 'provide clean water for a family of 4 for a year' },
          { amount: 150, description: 'help fund a community well serving 200+ people' }
        ],
      },
      education: {
        needLevel: 'high',
        stats: {
          primary: { value: '5.2M children', source: 'UNESCO 2023' },
          secondary: { value: '85%', source: 'World Bank' },
          tertiary: { value: '12% gap', source: 'UNICEF' },
        },
        description: 'Millions of children lack access to schools, particularly in rural areas. Teacher shortages compound the challenge.',
        whyItMatters: 'Education is the foundation for breaking cycles of poverty and building resilient communities.',
        story: {
          name: 'Desta',
          age: 11,
          location: 'Amhara Region',
          text: 'My school is a 2-hour walk away. Sometimes I miss class to help at home, but I love learning. My teacher says I could be anything if I keep studying.',
          outcome: 'A new school opened just 20 minutes from Desta\'s home. She hasn\'t missed a day since.',
          donationConnection: 'Community donations helped build the school and fund teacher training programs.'
        },
        impactExamples: [
          { amount: 30, description: 'provide school supplies for one child for a year' },
          { amount: 75, description: 'sponsor a child\'s education for 3 months' },
          { amount: 200, description: 'help train a community teacher' }
        ],
      },
      healthcare: {
        needLevel: 'high',
        stats: {
          primary: { value: '40M people', source: 'WHO 2023' },
          secondary: { value: '~180,000', source: 'UNICEF 2022' },
          tertiary: { value: '4+ hours', source: 'WHO' },
        },
        description: 'Many rural communities lack access to basic healthcare facilities. Maternal and child health remain critical concerns.',
        whyItMatters: 'Access to healthcare saves lives and enables families to thrive.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines for 5 children' },
          { amount: 50, description: 'supply essential medicines for a family for 6 months' },
          { amount: 150, description: 'train a community health worker' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '20M people', source: 'WFP 2023' },
          secondary: { value: '5M children', source: 'UNICEF 2022' },
          tertiary: { value: '3+ meals/week', source: 'WFP' },
        },
        description: 'Drought and conflict have created severe food insecurity. Millions depend on food assistance.',
        whyItMatters: 'Hunger undermines health, education, and development. Food security is foundational.',
        story: {
          name: 'Kidist',
          age: 8,
          location: 'Tigray Region',
          text: 'When the fighting came, we lost our farm. Now we wait for food trucks. I dream of eating injera with my grandmother again.',
        },
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family for one week' },
          { amount: 60, description: 'supply nutrition supplements for a malnourished child for 3 months' },
          { amount: 150, description: 'support a family with seeds and tools to grow food' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '15M people', source: 'OCHA 2023' },
          secondary: { value: '5 major droughts', source: 'OCHA' },
          tertiary: { value: '2% annually', source: 'FAO' },
        },
        description: 'Climate change intensifies droughts and floods, threatening food and water security.',
        whyItMatters: 'Climate resilience protects communities from increasingly frequent disasters.',
        impactExamples: [
          { amount: 30, description: 'plant 50 trees to restore degraded land' },
          { amount: 75, description: 'provide drought-resistant seeds for a farming family' },
          { amount: 200, description: 'support climate-smart agriculture training for a village' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '21M people', source: 'OCHA 2023' },
          secondary: { value: '4.5M displaced', source: 'UNHCR' },
          tertiary: { value: '120+ camps', source: 'OCHA' },
        },
        description: 'Ongoing conflict and natural disasters have displaced millions. Humanitarian needs are immense.',
        whyItMatters: 'Emergency response saves lives and provides hope during crisis.',
        impactExamples: [
          { amount: 35, description: 'provide emergency supplies for a displaced family' },
          { amount: 100, description: 'supply shelter materials for one family' },
          { amount: 250, description: 'support emergency healthcare for a camp clinic for one day' }
        ],
      },
    },
  },
  KEN: {
    id: 'KEN',
    name: 'Kenya',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '18M people', source: 'WHO 2023' },
          secondary: { value: '~8,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-4 hours daily', source: 'WaterAid' },
        },
        description: 'Droughts are becoming more frequent, straining already limited water infrastructure in arid regions.',
        whyItMatters: 'Reliable water access is essential for health, agriculture, and community stability.',
        impactExamples: [
          { amount: 25, description: 'provide water storage containers for a family' },
          { amount: 60, description: 'install a household water filter' },
          { amount: 180, description: 'help build a rainwater harvesting system' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '1.8M children', source: 'UNESCO 2023' },
          secondary: { value: '68%', source: 'World Bank' },
          tertiary: { value: '8% gap', source: 'UNICEF' },
        },
        description: 'While primary enrollment has improved, secondary education remains out of reach for many rural families.',
        whyItMatters: 'Completing secondary education dramatically improves lifetime earning potential.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies for 3 students' },
          { amount: 60, description: 'fund a scholarship for one term' },
          { amount: 150, description: 'support teacher training for 2 teachers' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '12M people', source: 'WHO 2023' },
          secondary: { value: '~42,000', source: 'UNICEF 2022' },
          tertiary: { value: '2 hours', source: 'WHO' },
        },
        description: 'Urban areas have better healthcare access, but rural and informal settlements face significant gaps.',
        whyItMatters: 'Universal healthcare access creates healthier, more productive communities.',
        impactExamples: [
          { amount: 20, description: 'provide malaria prevention for a family' },
          { amount: 50, description: 'supply essential medicines for a clinic for one week' },
          { amount: 120, description: 'support a community health outreach program' }
        ],
      },
      hunger: {
        needLevel: 'high',
        stats: {
          primary: { value: '4.4M people', source: 'WFP 2023' },
          secondary: { value: '900K children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Recurring droughts affect pastoral and farming communities. Food prices have risen sharply.',
        whyItMatters: 'Food security enables families to focus on education and livelihoods.',
        impactExamples: [
          { amount: 20, description: 'provide emergency food for a family for one week' },
          { amount: 50, description: 'supply school meals for 25 children for one week' },
          { amount: 130, description: 'support a farming family with irrigation equipment' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '10M people', source: 'OCHA 2023' },
          secondary: { value: '4 severe droughts', source: 'OCHA' },
          tertiary: { value: '1.5% annually', source: 'FAO' },
        },
        description: 'Climate change threatens agriculture and water resources. Pastoralist communities are especially vulnerable.',
        whyItMatters: 'Climate adaptation protects livelihoods and food security.',
        impactExamples: [
          { amount: 25, description: 'plant 40 trees to restore rangeland' },
          { amount: 65, description: 'provide drought-resistant crops for a farmer' },
          { amount: 180, description: 'support a community solar water pump' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3.5M people', source: 'OCHA 2023' },
          secondary: { value: '500K refugees', source: 'UNHCR' },
          tertiary: { value: '4 major camps', source: 'UNHCR' },
        },
        description: 'Kenya hosts one of the largest refugee populations in Africa, requiring ongoing humanitarian support.',
        whyItMatters: 'Refugee communities deserve safety, dignity, and opportunities.',
        impactExamples: [
          { amount: 30, description: 'provide essential supplies for a refugee family' },
          { amount: 80, description: 'support education for a refugee child for one term' },
          { amount: 200, description: 'help establish a small business for a refugee family' }
        ],
      },
    },
  },
  NGA: {
    id: 'NGA',
    name: 'Nigeria',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '86M people', source: 'WHO 2023' },
          secondary: { value: '~70,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-5 hours daily', source: 'WaterAid' },
        },
        description: 'The largest number of people without safe water in Africa. Urban slums and rural areas face distinct challenges.',
        whyItMatters: 'Water access is foundational—affecting health, education, and economic opportunity.',
        story: {
          name: 'Chioma',
          age: 16,
          text: 'In Lagos, I queue for hours at the community tap. When it runs dry, my mother buys water from vendors at 10 times the price. Clean water shouldn\'t be a luxury.'
        },
        impactExamples: [
          { amount: 20, description: 'provide water purification for a family for 6 months' },
          { amount: 60, description: 'install a household water filter' },
          { amount: 200, description: 'help repair a community water point' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '18.5M children', source: 'UNESCO 2023' },
          secondary: { value: '70%', source: 'World Bank' },
          tertiary: { value: '18% gap', source: 'UNICEF' },
        },
        description: 'Nigeria has the most out-of-school children globally. Conflict and poverty are key barriers.',
        whyItMatters: 'Educating children today builds the foundation for national development tomorrow.',
        story: {
          name: 'Abdul',
          age: 12,
          text: 'When conflict closed our school, I thought my education was over. Now I learn under a tree with other displaced children. We share one textbook between five of us.'
        },
        impactExamples: [
          { amount: 25, description: 'provide textbooks for 5 students' },
          { amount: 80, description: 'support a temporary learning space for one month' },
          { amount: 250, description: 'help establish a safe learning center for displaced children' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '60M people', source: 'WHO 2023' },
          secondary: { value: '~250,000', source: 'UNICEF 2022' },
          tertiary: { value: '3+ hours', source: 'WHO' },
        },
        description: 'Nigeria has one of the highest maternal and child mortality rates. Healthcare infrastructure is severely strained.',
        whyItMatters: 'Strengthening healthcare saves countless lives and builds a healthier nation.',
        impactExamples: [
          { amount: 25, description: 'provide vaccines for 10 children' },
          { amount: 70, description: 'support maternal healthcare for one birth' },
          { amount: 200, description: 'supply essential medicines for a clinic for one month' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'WFP 2023' },
          secondary: { value: '7M children', source: 'UNICEF' },
          tertiary: { value: '4+ meals/week', source: 'WFP' },
        },
        description: 'Conflict in the northeast and economic challenges have created widespread food insecurity.',
        whyItMatters: 'Food security is essential for stability and development.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family for one week' },
          { amount: 70, description: 'supply therapeutic food for a malnourished child' },
          { amount: 180, description: 'support a farming cooperative with seeds and tools' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '20M people', source: 'OCHA 2023' },
          secondary: { value: 'Annual flooding', source: 'OCHA' },
          tertiary: { value: '3.5% annually', source: 'FAO' },
        },
        description: 'Flooding in the south and desertification in the north threaten millions of livelihoods.',
        whyItMatters: 'Climate resilience protects agricultural productivity and communities.',
        impactExamples: [
          { amount: 25, description: 'plant 40 trees to combat desertification' },
          { amount: 65, description: 'provide flood-resistant seed varieties' },
          { amount: 175, description: 'support community flood early warning systems' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8.3M people', source: 'OCHA 2023' },
          secondary: { value: '3.1M displaced', source: 'UNHCR' },
          tertiary: { value: '50+ camps', source: 'OCHA' },
        },
        description: 'Conflict in the northeast has displaced millions. Flooding creates additional emergencies.',
        whyItMatters: 'Emergency response provides lifesaving assistance to the most vulnerable.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies for a displaced family' },
          { amount: 90, description: 'supply shelter materials for one family' },
          { amount: 220, description: 'support emergency health services for one day' }
        ],
      },
    },
  },
  IND: {
    id: 'IND',
    name: 'India',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '163M people', source: 'WHO 2023' },
          secondary: { value: '~115,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-3 hours daily', source: 'WaterAid' },
        },
        description: 'Despite progress, millions still lack safe water. Groundwater depletion poses long-term risks.',
        whyItMatters: 'Sustainable water solutions protect both current needs and future generations.',
        story: {
          name: 'Priya',
          age: 13,
          text: 'Our village well dried up last summer. Now I miss school twice a week to help carry water from the next village. I worry about falling behind.'
        },
        impactExamples: [
          { amount: 30, description: 'provide water storage for a family during dry season' },
          { amount: 75, description: 'install a rainwater harvesting system' },
          { amount: 200, description: 'help rehabilitate a community well' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '6.2M children', source: 'UNESCO 2023' },
          secondary: { value: '56%', source: 'World Bank' },
          tertiary: { value: '6% gap', source: 'UNICEF' },
        },
        description: 'Enrollment has improved, but learning outcomes remain a challenge, especially in rural schools.',
        whyItMatters: 'Quality education—not just enrollment—is key to unlocking potential.',
        story: {
          name: 'Ravi',
          age: 10,
          text: 'There are 60 students in my class and one teacher. I sit at the back and cannot always hear. But I love mathematics—numbers make sense to me.'
        },
        impactExamples: [
          { amount: 20, description: 'provide learning materials for 4 students' },
          { amount: 50, description: 'support after-school tutoring for a month' },
          { amount: 150, description: 'help train a teaching assistant' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '400M people', source: 'WHO 2023' },
          secondary: { value: '~800,000', source: 'UNICEF 2022' },
          tertiary: { value: '1.5 hours', source: 'WHO' },
        },
        description: 'Rural healthcare remains under-resourced. Out-of-pocket costs push millions into poverty.',
        whyItMatters: 'Affordable healthcare enables families to stay healthy and productive.',
        impactExamples: [
          { amount: 15, description: 'provide basic health screening for a family' },
          { amount: 40, description: 'supply essential medicines for 3 months' },
          { amount: 100, description: 'support a mobile health clinic visit to a village' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '190M people', source: 'WFP 2023' },
          secondary: { value: '35M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Despite agricultural abundance, malnutrition affects millions. Distribution challenges persist.',
        whyItMatters: 'Nutrition in early childhood determines lifelong health and potential.',
        impactExamples: [
          { amount: 15, description: 'provide school meals for one child for one month' },
          { amount: 40, description: 'supply nutrition supplements for a malnourished child' },
          { amount: 100, description: 'support a community nutrition program for one week' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '200M people', source: 'OCHA 2023' },
          secondary: { value: '15+ major events', source: 'OCHA' },
          tertiary: { value: '1% annually', source: 'FAO' },
        },
        description: 'Extreme heat, flooding, and drought increasingly affect agriculture and livelihoods.',
        whyItMatters: 'Climate adaptation protects the world\'s largest population of farmers.',
        impactExamples: [
          { amount: 20, description: 'plant 30 trees to restore degraded farmland' },
          { amount: 50, description: 'provide drought-resistant seeds for a farmer' },
          { amount: 130, description: 'support solar irrigation for a small farm' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: '600K displaced', source: 'UNHCR' },
          tertiary: { value: 'Seasonal response', source: 'OCHA' },
        },
        description: 'Natural disasters affect millions annually. Response capacity varies by region.',
        whyItMatters: 'Rapid emergency response minimizes suffering and speeds recovery.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies for a disaster-affected family' },
          { amount: 70, description: 'supply temporary shelter materials' },
          { amount: 180, description: 'support emergency medical care for one day' }
        ],
      },
    },
  },
  BGD: {
    id: 'BGD',
    name: 'Bangladesh',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '24M people', source: 'WHO 2023' },
          secondary: { value: '~12,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-2 hours daily', source: 'WaterAid' },
        },
        description: 'Arsenic contamination and flooding create unique water challenges requiring specialized solutions.',
        whyItMatters: 'Safe water requires addressing both access and quality—both are essential.',
        impactExamples: [
          { amount: 25, description: 'provide arsenic-free water for a family for 6 months' },
          { amount: 65, description: 'install a household arsenic filter' },
          { amount: 180, description: 'help build a community deep tube well' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3.5M children', source: 'UNESCO 2023' },
          secondary: { value: '52%', source: 'World Bank' },
          tertiary: { value: '4% gap', source: 'UNICEF' },
        },
        description: 'Bangladesh has made strong progress, but flooding and poverty still disrupt schooling for millions.',
        whyItMatters: 'Climate-resilient education systems protect the futures of children.',
        impactExamples: [
          { amount: 20, description: 'provide school supplies for 3 students' },
          { amount: 55, description: 'support a flood-resistant school repair' },
          { amount: 140, description: 'fund a scholarship for one year' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '45M people', source: 'WHO 2023' },
          secondary: { value: '~75,000', source: 'UNICEF 2022' },
          tertiary: { value: '1.5 hours', source: 'WHO' },
        },
        description: 'Healthcare has improved dramatically but gaps remain in rural areas and urban slums.',
        whyItMatters: 'Continued investment protects health gains and reaches underserved communities.',
        impactExamples: [
          { amount: 15, description: 'provide maternal health checkups for one pregnancy' },
          { amount: 40, description: 'supply essential medicines for a family for 6 months' },
          { amount: 110, description: 'train a community health worker' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '25M people', source: 'WFP 2023' },
          secondary: { value: '6M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Poverty and flooding create persistent food insecurity for millions of families.',
        whyItMatters: 'Food security enables families to build better futures.',
        impactExamples: [
          { amount: 15, description: 'provide emergency food for a family for one week' },
          { amount: 45, description: 'supply nutrition support for a malnourished child' },
          { amount: 120, description: 'support a family with fish farming equipment' }
        ],
      },
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '40M people', source: 'OCHA 2023' },
          secondary: { value: 'Annual flooding', source: 'OCHA' },
          tertiary: { value: 'Sea level rise threat', source: 'IPCC' },
        },
        description: 'One of the most climate-vulnerable countries. Rising seas threaten coastal communities.',
        whyItMatters: 'Climate adaptation is existential for millions of Bangladeshis.',
        story: {
          name: 'Fatema',
          age: 11,
          text: 'Every monsoon, the river takes more of our land. We have moved three times. My father says soon there will be nowhere left to go.',
        },
        impactExamples: [
          { amount: 25, description: 'plant 40 mangrove trees to protect coastlines' },
          { amount: 60, description: 'provide flood-resilient seeds for a farmer' },
          { amount: 160, description: 'support a family to raise their home above flood level' }
        ],
      },
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '4.5M people', source: 'OCHA 2023' },
          secondary: { value: '1M Rohingya refugees', source: 'UNHCR' },
          tertiary: { value: '30+ camps', source: 'UNHCR' },
        },
        description: 'Bangladesh hosts one of the largest refugee populations. Annual flooding creates additional emergencies.',
        whyItMatters: 'Humanitarian support protects both refugees and flood-affected communities.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies for a refugee family' },
          { amount: 70, description: 'support education for a refugee child for one term' },
          { amount: 180, description: 'help establish a small livelihood for a refugee family' }
        ],
      },
    },
  },
  COD: {
    id: 'COD',
    name: 'DR Congo',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '52M people', source: 'WHO 2023' },
          secondary: { value: '~45,000', source: 'UNICEF 2022' },
          tertiary: { value: '3-5 hours daily', source: 'WaterAid' },
        },
        description: 'Vast geography and conflict have left most of the population without reliable water access.',
        whyItMatters: 'Water infrastructure is a foundation for stability and development.',
        story: {
          name: 'Esther',
          age: 15,
          text: 'When the fighting came, we fled. In the camp, we share one water tap with 500 families. My baby brother got sick from the water, but there is nowhere else.'
        },
        impactExamples: [
          { amount: 25, description: 'provide emergency water treatment supplies for a family' },
          { amount: 70, description: 'supply clean water for a month in a displacement camp' },
          { amount: 250, description: 'help install a water point in a refugee settlement' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '7M children', source: 'UNESCO 2023' },
          secondary: { value: '78%', source: 'World Bank' },
          tertiary: { value: '15% gap', source: 'UNICEF' },
        },
        description: 'Conflict has devastated the education system. Millions of children have never attended school.',
        whyItMatters: 'Education is both a humanitarian need and a path to lasting peace.',
        story: {
          name: 'Jean-Pierre',
          age: 11,
          text: 'I have never been to a real school. We learn reading under a tree when it is safe. My teacher says knowledge is something no one can take from me.'
        },
        impactExamples: [
          { amount: 35, description: 'provide school supplies and a uniform for a displaced child' },
          { amount: 100, description: 'support a community teacher for one month' },
          { amount: 300, description: 'help build a temporary learning shelter' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '50M people', source: 'WHO 2023' },
          secondary: { value: '~300,000', source: 'UNICEF 2022' },
          tertiary: { value: '5+ hours', source: 'WHO' },
        },
        description: 'Healthcare infrastructure has collapsed in conflict areas. Disease outbreaks are common.',
        whyItMatters: 'Healthcare access is lifesaving in one of the world\'s most challenging contexts.',
        impactExamples: [
          { amount: 20, description: 'provide malaria treatment for 10 people' },
          { amount: 60, description: 'supply essential medicines for a clinic for one week' },
          { amount: 180, description: 'support an emergency vaccination campaign' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '26M people', source: 'WFP 2023' },
          secondary: { value: '6M children', source: 'UNICEF' },
          tertiary: { value: '4+ meals/week', source: 'WFP' },
        },
        description: 'The largest hunger crisis in Africa. Conflict prevents farming and disrupts food supply.',
        whyItMatters: 'Ending hunger is essential for stability and human dignity.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family for one week' },
          { amount: 70, description: 'supply therapeutic food for severely malnourished children' },
          { amount: 200, description: 'support seeds and tools for a farming family' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '15M people', source: 'OCHA 2023' },
          secondary: { value: 'Deforestation crisis', source: 'FAO' },
          tertiary: { value: '0.5% annually', source: 'FAO' },
        },
        description: 'The Congo rainforest faces deforestation pressure. Climate change affects agricultural cycles.',
        whyItMatters: 'Protecting the Congo rainforest benefits the entire planet.',
        impactExamples: [
          { amount: 25, description: 'plant 50 trees to restore forest' },
          { amount: 70, description: 'support sustainable farming practices for one family' },
          { amount: 200, description: 'protect one hectare of rainforest for one year' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'OCHA 2023' },
          secondary: { value: '6.9M displaced', source: 'UNHCR' },
          tertiary: { value: '100+ camps', source: 'OCHA' },
        },
        description: 'One of the world\'s largest and most complex humanitarian crises. Millions are displaced.',
        whyItMatters: 'Emergency response saves lives in active conflict zones.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies for a displaced family' },
          { amount: 90, description: 'supply shelter materials for one family' },
          { amount: 250, description: 'support emergency health services for one day' }
        ],
      },
    },
  },
  AFG: {
    id: 'AFG',
    name: 'Afghanistan',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'WHO 2023' },
          secondary: { value: '~19,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-4 hours daily', source: 'WaterAid' },
        },
        description: 'Drought and conflict have created a severe water crisis affecting most of the population.',
        whyItMatters: 'Humanitarian water access saves lives during crisis.',
        story: {
          name: 'Fatima',
          age: 12,
          text: 'The drought took our crops, then our livestock. Now we walk further each day for water that makes my grandmother sick. We pray for rain.'
        },
        impactExamples: [
          { amount: 30, description: 'provide emergency water for a family for one month' },
          { amount: 80, description: 'supply water purification tablets for a village' },
          { amount: 300, description: 'help drill a borehole in an underserved community' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '6.5M children', source: 'UNESCO 2023' },
          secondary: { value: '65%', source: 'World Bank' },
          tertiary: { value: '40% gap', source: 'UNICEF' },
        },
        description: 'Access to education has been severely restricted. An entire generation is at risk.',
        whyItMatters: 'Education for girls transforms families and communities.',
        story: {
          name: 'Zahra',
          age: 14,
          text: 'When they closed the schools for girls, my mother started teaching us at home in secret. I miss my friends, but I will not give up on learning.'
        },
        impactExamples: [
          { amount: 40, description: 'provide educational materials for secret home schooling' },
          { amount: 100, description: 'support an underground girls\' learning circle for a month' },
          { amount: 350, description: 'help train a community educator to teach girls safely' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '20M people', source: 'WHO 2023' },
          secondary: { value: '~110,000', source: 'UNICEF 2022' },
          tertiary: { value: '4+ hours', source: 'WHO' },
        },
        description: 'The healthcare system has collapsed. Women face severe restrictions on accessing care.',
        whyItMatters: 'Healthcare saves lives in one of the world\'s most difficult contexts.',
        impactExamples: [
          { amount: 25, description: 'provide maternal healthcare for one visit' },
          { amount: 70, description: 'supply essential medicines for a family for 3 months' },
          { amount: 200, description: 'support a community health worker for one month' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '23M people', source: 'WFP 2023' },
          secondary: { value: '8M children', source: 'UNICEF' },
          tertiary: { value: '5+ meals/week', source: 'WFP' },
        },
        description: 'One of the world\'s worst hunger crises. Economic collapse has pushed millions to the brink.',
        whyItMatters: 'Food assistance is keeping millions alive.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family for one week' },
          { amount: 70, description: 'supply therapeutic food for a malnourished child' },
          { amount: 180, description: 'support a family with livelihood assistance' }
        ],
      },
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '15M people', source: 'OCHA 2023' },
          secondary: { value: 'Severe drought', source: 'OCHA' },
          tertiary: { value: '2.5% annually', source: 'FAO' },
        },
        description: 'Severe drought has devastated agriculture. Climate change worsens existing vulnerabilities.',
        whyItMatters: 'Climate resilience is essential for long-term survival.',
        impactExamples: [
          { amount: 25, description: 'provide drought-resistant seeds for a farmer' },
          { amount: 70, description: 'support a rainwater harvesting system' },
          { amount: 180, description: 'help restore degraded farmland' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '28M people', source: 'OCHA 2023' },
          secondary: { value: '6.3M displaced', source: 'UNHCR' },
          tertiary: { value: 'Ongoing crisis', source: 'OCHA' },
        },
        description: 'One of the world\'s largest humanitarian emergencies. Nearly the entire population needs assistance.',
        whyItMatters: 'Emergency response is all that stands between survival and catastrophe for millions.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies for a family' },
          { amount: 90, description: 'supply winter heating fuel for one month' },
          { amount: 250, description: 'support emergency medical care for one day' }
        ],
      },
    },
  },
  YEM: {
    id: 'YEM',
    name: 'Yemen',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '18M people', source: 'WHO 2023' },
          secondary: { value: '~10,000', source: 'UNICEF 2022' },
          tertiary: { value: '3-6 hours daily', source: 'WaterAid' },
        },
        description: 'Conflict has destroyed water infrastructure. Cholera outbreaks remain a constant threat.',
        whyItMatters: 'Water access is a matter of survival in conflict zones.',
        story: {
          name: 'Ahmed',
          age: 9,
          text: 'The bombs destroyed our neighborhood water tank. Now father spends most of what we have buying water from trucks. Some days there is no water at all.'
        },
        impactExamples: [
          { amount: 25, description: 'provide clean water for a family for two weeks' },
          { amount: 60, description: 'supply water trucking to a community for one day' },
          { amount: 200, description: 'help repair damaged water infrastructure' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8.6M children', source: 'UNESCO 2023' },
          secondary: { value: '80%', source: 'World Bank' },
          tertiary: { value: '25% gap', source: 'UNICEF' },
        },
        description: 'Schools have been destroyed or converted to shelters. Teachers often go unpaid.',
        whyItMatters: 'Education offers hope and normalcy amid crisis.',
        story: {
          name: 'Maryam',
          age: 11,
          text: 'My school was hit by a bomb. Now we meet in different houses each week. Our teacher has not been paid in months, but she still comes to teach us.'
        },
        impactExamples: [
          { amount: 35, description: 'help pay a teacher\'s salary for one week' },
          { amount: 90, description: 'provide learning supplies for a makeshift classroom' },
          { amount: 250, description: 'support a safe learning space for one month' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '20M people', source: 'WHO 2023' },
          secondary: { value: '~65,000', source: 'UNICEF 2022' },
          tertiary: { value: '5+ hours', source: 'WHO' },
        },
        description: 'The healthcare system has been devastated. Preventable diseases claim thousands of lives.',
        whyItMatters: 'Healthcare is lifesaving in the world\'s worst humanitarian crisis.',
        impactExamples: [
          { amount: 25, description: 'provide cholera treatment for one patient' },
          { amount: 70, description: 'supply essential medicines for a clinic for one week' },
          { amount: 200, description: 'support an emergency surgical team for one day' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '21M people', source: 'WFP 2023' },
          secondary: { value: '11M children', source: 'UNICEF' },
          tertiary: { value: '5+ meals/week', source: 'WFP' },
        },
        description: 'Near-famine conditions affect much of the country. Children are dying from malnutrition.',
        whyItMatters: 'Food assistance is preventing famine and saving lives.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family for one week' },
          { amount: 70, description: 'supply therapeutic feeding for a malnourished child' },
          { amount: 180, description: 'support a community feeding program for one day' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '10M people', source: 'OCHA 2023' },
          secondary: { value: 'Severe drought', source: 'OCHA' },
          tertiary: { value: 'Critical water scarcity', source: 'FAO' },
        },
        description: 'Yemen is one of the world\'s most water-scarce countries. Climate change worsens the crisis.',
        whyItMatters: 'Climate adaptation is essential for long-term survival.',
        impactExamples: [
          { amount: 25, description: 'provide drought-resistant seeds' },
          { amount: 70, description: 'support a household rainwater system' },
          { amount: 180, description: 'help restore agricultural land' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '21.6M people', source: 'OCHA 2023' },
          secondary: { value: '4.5M displaced', source: 'UNHCR' },
          tertiary: { value: 'Ongoing conflict', source: 'OCHA' },
        },
        description: 'The world\'s worst humanitarian crisis. Most of the population needs assistance.',
        whyItMatters: 'Emergency response is preventing catastrophe for millions.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies for a family' },
          { amount: 90, description: 'supply shelter materials' },
          { amount: 250, description: 'support emergency medical care for one day' }
        ],
      },
    },
  },
  HTI: {
    id: 'HTI',
    name: 'Haiti',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '7M people', source: 'WHO 2023' },
          secondary: { value: '~4,500', source: 'UNICEF 2022' },
          tertiary: { value: '2-4 hours daily', source: 'WaterAid' },
        },
        description: 'Earthquakes and political instability have left water systems in disrepair.',
        whyItMatters: 'Rebuilding infrastructure is essential for long-term recovery.',
        story: {
          name: 'Marie',
          age: 13,
          text: 'After the earthquake, our water pump broke. The gangs control the only working tap in our area. My mother is afraid to send me, but we have no choice.'
        },
        impactExamples: [
          { amount: 25, description: 'provide safe water for a family for one month' },
          { amount: 75, description: 'supply water containers and purification for a household' },
          { amount: 250, description: 'help repair a community water pump' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '500K children', source: 'UNESCO 2023' },
          secondary: { value: '55%', source: 'World Bank' },
          tertiary: { value: '8% gap', source: 'UNICEF' },
        },
        description: 'Gang violence has forced school closures across the country.',
        whyItMatters: 'Safe schools are sanctuaries that protect the futures of children.',
        story: {
          name: 'Jean',
          age: 10,
          text: 'We have not had school for three months because of the gangs. My parents are too scared to let me walk there. I practice writing at home so I do not forget.'
        },
        impactExamples: [
          { amount: 30, description: 'provide home learning materials for a child' },
          { amount: 80, description: 'support radio-based distance learning for a month' },
          { amount: 200, description: 'help establish a safe community learning hub' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '6M people', source: 'WHO 2023' },
          secondary: { value: '~15,000', source: 'UNICEF 2022' },
          tertiary: { value: '3+ hours', source: 'WHO' },
        },
        description: 'Healthcare facilities have been targeted by gangs. Many have closed.',
        whyItMatters: 'Healthcare access is lifesaving in crisis conditions.',
        impactExamples: [
          { amount: 25, description: 'provide maternal healthcare for one visit' },
          { amount: 70, description: 'supply essential medicines for a family' },
          { amount: 180, description: 'support a mobile health clinic for one day' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '4.9M people', source: 'WFP 2023' },
          secondary: { value: '1.4M children', source: 'UNICEF' },
          tertiary: { value: '4+ meals/week', source: 'WFP' },
        },
        description: 'Gang violence has disrupted food distribution. Near-famine conditions exist in some areas.',
        whyItMatters: 'Food assistance is preventing starvation.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family for one week' },
          { amount: 70, description: 'supply therapeutic food for a malnourished child' },
          { amount: 180, description: 'support a community feeding program for one day' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: 'Annual hurricanes', source: 'OCHA' },
          tertiary: { value: 'Severe deforestation', source: 'FAO' },
        },
        description: 'Deforestation and hurricanes create recurring disasters. Climate change worsens vulnerability.',
        whyItMatters: 'Climate resilience can break the cycle of disasters.',
        impactExamples: [
          { amount: 20, description: 'plant 30 trees to prevent erosion' },
          { amount: 55, description: 'provide hurricane-resistant building materials' },
          { amount: 150, description: 'support a community reforestation project' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '5.5M people', source: 'OCHA 2023' },
          secondary: { value: '600K displaced', source: 'UNHCR' },
          tertiary: { value: 'Ongoing crisis', source: 'OCHA' },
        },
        description: 'Gang violence and natural disasters have created a severe humanitarian crisis.',
        whyItMatters: 'Emergency response provides lifelines to millions.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies for a family' },
          { amount: 90, description: 'supply shelter materials' },
          { amount: 240, description: 'support emergency medical care for one day' }
        ],
      },
    },
  },
  SSD: {
    id: 'SSD',
    name: 'South Sudan',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~8,000', source: 'UNICEF 2022' },
          tertiary: { value: '4-6 hours daily', source: 'WaterAid' },
        },
        description: 'One of the lowest rates of water access globally. Conflict has displaced millions.',
        whyItMatters: 'Water access is humanitarian priority in crisis settings.',
        story: {
          name: 'Grace',
          age: 14,
          text: 'We walked for weeks to reach this camp. The water here comes from a borehole—it is the cleanest water I have ever tasted. Back home, we drank from the river.'
        },
        impactExamples: [
          { amount: 30, description: 'provide clean water for a displaced family for a month' },
          { amount: 90, description: 'supply water treatment for a section of a refugee camp' },
          { amount: 400, description: 'help drill a borehole in a displacement settlement' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '2.8M children', source: 'UNESCO 2023' },
          secondary: { value: '85%', source: 'World Bank' },
          tertiary: { value: '20% gap', source: 'UNICEF' },
        },
        description: 'The highest proportion of out-of-school children worldwide. A generation at risk.',
        whyItMatters: 'Education is foundational to building peace and stability.',
        story: {
          name: 'Peter',
          age: 8,
          text: 'I am learning to read! In the camp, there is a tent where teachers come. I walk there every morning. One day I will read books all by myself.'
        },
        impactExamples: [
          { amount: 25, description: 'provide school supplies for a child in a displacement camp' },
          { amount: 70, description: 'support a camp-based teacher for one week' },
          { amount: 200, description: 'help establish a learning tent for 30 children' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~40,000', source: 'UNICEF 2022' },
          tertiary: { value: '5+ hours', source: 'WHO' },
        },
        description: 'Healthcare infrastructure barely exists. Preventable diseases claim thousands of lives.',
        whyItMatters: 'Basic healthcare can save countless lives.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines for 10 children' },
          { amount: 60, description: 'supply essential medicines for a clinic for one week' },
          { amount: 180, description: 'support a mobile health team for one day' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '7.8M people', source: 'WFP 2023' },
          secondary: { value: '2M children', source: 'UNICEF' },
          tertiary: { value: '5+ meals/week', source: 'WFP' },
        },
        description: 'Conflict and flooding have created catastrophic hunger. Famine-like conditions exist.',
        whyItMatters: 'Food assistance is preventing famine.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family for one week' },
          { amount: 70, description: 'supply therapeutic feeding for a malnourished child' },
          { amount: 180, description: 'support emergency food distribution' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: 'Severe flooding', source: 'OCHA' },
          tertiary: { value: 'Recurring drought', source: 'FAO' },
        },
        description: 'Climate shocks compound conflict impacts. Flooding has displaced hundreds of thousands.',
        whyItMatters: 'Climate adaptation supports stability.',
        impactExamples: [
          { amount: 25, description: 'provide flood-resistant seeds' },
          { amount: 70, description: 'support a household above flood level' },
          { amount: 180, description: 'help build flood barriers for a community' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '9.4M people', source: 'OCHA 2023' },
          secondary: { value: '2.3M displaced', source: 'UNHCR' },
          tertiary: { value: '50+ camps', source: 'OCHA' },
        },
        description: 'One of the world\'s worst humanitarian crises. Most of the population needs assistance.',
        whyItMatters: 'Emergency response saves lives daily.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies for a family' },
          { amount: 90, description: 'supply shelter materials' },
          { amount: 250, description: 'support emergency health services for one day' }
        ],
      },
    },
  },
  TZA: {
    id: 'TZA',
    name: 'Tanzania',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '28M people', source: 'WHO 2023' },
          secondary: { value: '~16,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-4 hours daily', source: 'WaterAid' },
        },
        description: 'Rural water points frequently break down without repair. Maintenance is as critical as construction.',
        whyItMatters: 'Sustainable solutions require both infrastructure and ongoing community support.',
        impactExamples: [
          { amount: 25, description: 'provide water for a family for one year' },
          { amount: 65, description: 'repair a broken community water point' },
          { amount: 180, description: 'train a water committee in maintenance' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '2.4M children', source: 'UNESCO 2023' },
          secondary: { value: '60%', source: 'World Bank' },
          tertiary: { value: '7% gap', source: 'UNICEF' },
        },
        description: 'Primary enrollment is high, but the transition to secondary school remains difficult for many.',
        whyItMatters: 'Completing secondary education opens doors to opportunity.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies for 3 students' },
          { amount: 60, description: 'fund a secondary school scholarship for one term' },
          { amount: 150, description: 'support teacher training' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '20M people', source: 'WHO 2023' },
          secondary: { value: '~55,000', source: 'UNICEF 2022' },
          tertiary: { value: '2 hours', source: 'WHO' },
        },
        description: 'Healthcare has improved but rural areas remain underserved.',
        whyItMatters: 'Expanding healthcare access saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide malaria prevention for a family' },
          { amount: 50, description: 'supply essential medicines for a clinic' },
          { amount: 130, description: 'support community health worker training' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '10M people', source: 'WFP 2023' },
          secondary: { value: '3M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Seasonal food insecurity affects millions, particularly in southern and central regions.',
        whyItMatters: 'Food security enables families to invest in their futures.',
        impactExamples: [
          { amount: 20, description: 'provide school meals for 20 children for one week' },
          { amount: 50, description: 'supply seeds for a farming family' },
          { amount: 130, description: 'support a community granary project' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '12M people', source: 'OCHA 2023' },
          secondary: { value: '3 major droughts', source: 'OCHA' },
          tertiary: { value: '0.8% annually', source: 'FAO' },
        },
        description: 'Climate change affects agriculture and wildlife. Conservation is increasingly important.',
        whyItMatters: 'Climate action protects both people and nature.',
        impactExamples: [
          { amount: 25, description: 'plant 40 trees for reforestation' },
          { amount: 60, description: 'support sustainable farming practices' },
          { amount: 160, description: 'protect one hectare of forest for one year' }
        ],
      },
      emergency: {
        needLevel: 'low',
        stats: {
          primary: { value: '1.5M people', source: 'OCHA 2023' },
          secondary: { value: '250K refugees', source: 'UNHCR' },
          tertiary: { value: '3 camps', source: 'UNHCR' },
        },
        description: 'Tanzania hosts refugees from neighboring countries and faces periodic flooding.',
        whyItMatters: 'Preparedness and refugee support save lives.',
        impactExamples: [
          { amount: 25, description: 'provide supplies for a refugee family' },
          { amount: 70, description: 'support education for a refugee child' },
          { amount: 180, description: 'help establish a small livelihood' }
        ],
      },
    },
  },
  UGA: {
    id: 'UGA',
    name: 'Uganda',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '17M people', source: 'WHO 2023' },
          secondary: { value: '~9,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-3 hours daily', source: 'WaterAid' },
        },
        description: 'Refugee populations add pressure to already strained water systems in host communities.',
        whyItMatters: 'Water access supports both refugee communities and host populations.',
        impactExamples: [
          { amount: 25, description: 'provide water for a family for one year' },
          { amount: 60, description: 'install a household water filter' },
          { amount: 170, description: 'help repair a community borehole' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '2.8M children', source: 'UNESCO 2023' },
          secondary: { value: '58%', source: 'World Bank' },
          tertiary: { value: '9% gap', source: 'UNICEF' },
        },
        description: 'Overcrowded classrooms and teacher shortages limit learning, especially in northern regions.',
        whyItMatters: 'Investing in teachers amplifies the impact of education funding.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies for 3 students' },
          { amount: 60, description: 'support a scholarship for one term' },
          { amount: 150, description: 'train a community teacher' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '15M people', source: 'WHO 2023' },
          secondary: { value: '~45,000', source: 'UNICEF 2022' },
          tertiary: { value: '2.5 hours', source: 'WHO' },
        },
        description: 'Healthcare is improving but refugee influx strains services in some regions.',
        whyItMatters: 'Healthcare access benefits both refugees and host communities.',
        impactExamples: [
          { amount: 20, description: 'provide malaria treatment for 10 people' },
          { amount: 55, description: 'supply essential medicines for a clinic' },
          { amount: 140, description: 'support a mobile health clinic visit' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '7M people', source: 'WFP 2023' },
          secondary: { value: '2M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Food insecurity affects northern regions and refugee settlements.',
        whyItMatters: 'Food security enables families to build stable futures.',
        impactExamples: [
          { amount: 20, description: 'provide school meals for 20 children' },
          { amount: 50, description: 'supply seeds and tools for a farmer' },
          { amount: 130, description: 'support a farming cooperative' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M people', source: 'OCHA 2023' },
          secondary: { value: 'Erratic rainfall', source: 'OCHA' },
          tertiary: { value: '1% annually', source: 'FAO' },
        },
        description: 'Climate change affects agriculture and increases flood risk.',
        whyItMatters: 'Climate adaptation protects farming livelihoods.',
        impactExamples: [
          { amount: 25, description: 'plant 40 trees for reforestation' },
          { amount: 60, description: 'provide climate-smart farming training' },
          { amount: 160, description: 'support a community irrigation project' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'OCHA 2023' },
          secondary: { value: '1.5M refugees', source: 'UNHCR' },
          tertiary: { value: '13 settlements', source: 'UNHCR' },
        },
        description: 'Uganda hosts one of the largest refugee populations in Africa.',
        whyItMatters: 'Refugee support benefits entire communities.',
        impactExamples: [
          { amount: 25, description: 'provide supplies for a refugee family' },
          { amount: 70, description: 'support education for a refugee child' },
          { amount: 180, description: 'help establish a livelihood for a refugee family' }
        ],
      },
    },
  },
  MOZ: {
    id: 'MOZ',
    name: 'Mozambique',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '18M people', source: 'WHO 2023' },
          secondary: { value: '~11,000', source: 'UNICEF 2022' },
          tertiary: { value: '3-4 hours daily', source: 'WaterAid' },
        },
        description: 'Cyclones have devastated water infrastructure. Climate resilience is now essential.',
        whyItMatters: 'Climate-resilient infrastructure protects communities from future disasters.',
        impactExamples: [
          { amount: 25, description: 'provide emergency water for a family' },
          { amount: 70, description: 'repair a cyclone-damaged water point' },
          { amount: 200, description: 'build a climate-resilient water system' }
        ],
      },
      education: {
        needLevel: 'high',
        stats: {
          primary: { value: '1.6M children', source: 'UNESCO 2023' },
          secondary: { value: '72%', source: 'World Bank' },
          tertiary: { value: '11% gap', source: 'UNICEF' },
        },
        description: 'Natural disasters and conflict in the north have displaced students and destroyed schools.',
        whyItMatters: 'Education provides stability and hope for displaced communities.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies for displaced children' },
          { amount: 65, description: 'support a temporary learning space' },
          { amount: 180, description: 'help rebuild a cyclone-damaged school' }
        ],
      },
      healthcare: {
        needLevel: 'high',
        stats: {
          primary: { value: '12M people', source: 'WHO 2023' },
          secondary: { value: '~35,000', source: 'UNICEF 2022' },
          tertiary: { value: '3 hours', source: 'WHO' },
        },
        description: 'Healthcare infrastructure is limited and has been damaged by cyclones and conflict.',
        whyItMatters: 'Healthcare rebuilding saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines for 10 children' },
          { amount: 55, description: 'supply medicines for a clinic for one week' },
          { amount: 150, description: 'support a mobile health team' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '3.3M people', source: 'WFP 2023' },
          secondary: { value: '900K children', source: 'UNICEF' },
          tertiary: { value: '3+ meals/week', source: 'WFP' },
        },
        description: 'Cyclones and conflict have created severe food insecurity in central and northern regions.',
        whyItMatters: 'Food assistance prevents suffering and enables recovery.',
        impactExamples: [
          { amount: 20, description: 'provide emergency food for a family' },
          { amount: 55, description: 'supply seeds for replanting after a cyclone' },
          { amount: 150, description: 'support a farming recovery program' }
        ],
      },
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8M people', source: 'OCHA 2023' },
          secondary: { value: 'Multiple cyclones', source: 'OCHA' },
          tertiary: { value: '0.6% annually', source: 'FAO' },
        },
        description: 'Among the most climate-vulnerable countries. Cyclones are increasing in intensity.',
        whyItMatters: 'Climate adaptation is essential for survival.',
        impactExamples: [
          { amount: 25, description: 'plant mangroves to protect coastlines' },
          { amount: 65, description: 'provide cyclone-resistant building materials' },
          { amount: 180, description: 'support a community early warning system' }
        ],
      },
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '3.5M people', source: 'OCHA 2023' },
          secondary: { value: '1.1M displaced', source: 'UNHCR' },
          tertiary: { value: '15+ sites', source: 'OCHA' },
        },
        description: 'Conflict in the north and cyclones have displaced over a million people.',
        whyItMatters: 'Emergency response provides hope during multiple crises.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies for a family' },
          { amount: 70, description: 'supply shelter materials' },
          { amount: 190, description: 'support emergency health services' }
        ],
      },
    },
  },
  SDN: {
    id: 'SDN',
    name: 'Sudan',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '22M people', source: 'WHO 2023' },
          secondary: { value: '~18,000', source: 'UNICEF 2022' },
          tertiary: { value: '3-5 hours daily', source: 'WaterAid' },
        },
        description: 'Current conflict has displaced millions and destroyed infrastructure.',
        whyItMatters: 'Humanitarian response addresses immediate needs.',
        impactExamples: [
          { amount: 25, description: 'provide emergency water for a family' },
          { amount: 70, description: 'supply water trucking for a day' },
          { amount: 200, description: 'repair damaged water infrastructure' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '7M children', source: 'UNESCO 2023' },
          secondary: { value: '75%', source: 'World Bank' },
          tertiary: { value: '16% gap', source: 'UNICEF' },
        },
        description: 'Schools have closed across the country. Displacement has scattered students and teachers.',
        whyItMatters: 'Education in emergencies provides protection and hope.',
        impactExamples: [
          { amount: 30, description: 'provide learning materials for displaced children' },
          { amount: 80, description: 'support a temporary learning space' },
          { amount: 220, description: 'help establish a safe learning center' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'WHO 2023' },
          secondary: { value: '~80,000', source: 'UNICEF 2022' },
          tertiary: { value: 'System collapsed', source: 'WHO' },
        },
        description: 'Healthcare has effectively collapsed. Hospitals lack supplies and staff have fled.',
        whyItMatters: 'Emergency healthcare saves lives during active conflict.',
        impactExamples: [
          { amount: 25, description: 'provide emergency medical supplies' },
          { amount: 70, description: 'supply medicines for a clinic for one week' },
          { amount: 200, description: 'support emergency surgical care' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'WFP 2023' },
          secondary: { value: '7M children', source: 'UNICEF' },
          tertiary: { value: 'Near famine', source: 'WFP' },
        },
        description: 'Conflict has created catastrophic hunger. Famine is imminent in some areas.',
        whyItMatters: 'Food assistance is preventing mass starvation.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family' },
          { amount: 70, description: 'supply therapeutic food for malnourished children' },
          { amount: 180, description: 'support emergency food distribution' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '12M people', source: 'OCHA 2023' },
          secondary: { value: 'Severe drought', source: 'OCHA' },
          tertiary: { value: 'Desertification', source: 'FAO' },
        },
        description: 'Climate change worsens conflict over resources. Drought affects millions.',
        whyItMatters: 'Climate adaptation can reduce conflict drivers.',
        impactExamples: [
          { amount: 25, description: 'provide drought-resistant seeds' },
          { amount: 65, description: 'support water harvesting' },
          { amount: 170, description: 'help restore degraded land' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '24.8M people', source: 'OCHA 2023' },
          secondary: { value: '10M displaced', source: 'UNHCR' },
          tertiary: { value: 'Ongoing war', source: 'OCHA' },
        },
        description: 'One of the world\'s fastest-growing humanitarian crises. Millions have been displaced.',
        whyItMatters: 'Emergency response is saving lives daily.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies for a family' },
          { amount: 90, description: 'supply shelter materials' },
          { amount: 250, description: 'support emergency medical care' }
        ],
      },
    },
  },
  SOM: {
    id: 'SOM',
    name: 'Somalia',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '12M people', source: 'WHO 2023' },
          secondary: { value: '~11,000', source: 'UNICEF 2022' },
          tertiary: { value: '4-6 hours daily', source: 'WaterAid' },
        },
        description: 'Drought and conflict create recurring crises. Pastoralist communities are especially vulnerable.',
        whyItMatters: 'Climate-resilient solutions address recurring droughts.',
        impactExamples: [
          { amount: 25, description: 'provide emergency water for a family' },
          { amount: 70, description: 'supply water trucking for a community' },
          { amount: 200, description: 'help build a drought-resistant water point' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '3M children', source: 'UNESCO 2023' },
          secondary: { value: '82%', source: 'World Bank' },
          tertiary: { value: '22% gap', source: 'UNICEF' },
        },
        description: 'Among the lowest enrollment rates globally. Many children have never attended school.',
        whyItMatters: 'First-generation schooling transforms entire families.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies for a child' },
          { amount: 70, description: 'support a community teacher for one month' },
          { amount: 200, description: 'help establish a learning space' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '10M people', source: 'WHO 2023' },
          secondary: { value: '~35,000', source: 'UNICEF 2022' },
          tertiary: { value: '5+ hours', source: 'WHO' },
        },
        description: 'Healthcare infrastructure barely exists. Preventable diseases claim thousands of lives.',
        whyItMatters: 'Basic healthcare saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines for 10 children' },
          { amount: 60, description: 'supply medicines for a clinic' },
          { amount: 170, description: 'support a mobile health team' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8.3M people', source: 'WFP 2023' },
          secondary: { value: '2M children', source: 'UNICEF' },
          tertiary: { value: 'Near famine', source: 'WFP' },
        },
        description: 'Recurring drought and conflict create severe food crises. Famine conditions have returned.',
        whyItMatters: 'Food assistance prevents famine.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family' },
          { amount: 70, description: 'supply therapeutic food for malnourished children' },
          { amount: 180, description: 'support emergency food distribution' }
        ],
      },
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8M people', source: 'OCHA 2023' },
          secondary: { value: '5 years of drought', source: 'OCHA' },
          tertiary: { value: 'Severe degradation', source: 'FAO' },
        },
        description: 'The worst drought in 40 years has devastated pastoralist communities.',
        whyItMatters: 'Climate adaptation is existential for nomadic peoples.',
        impactExamples: [
          { amount: 25, description: 'provide drought-resistant animal feed' },
          { amount: 70, description: 'support a household water tank' },
          { amount: 180, description: 'help restore rangeland' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '8.3M people', source: 'OCHA 2023' },
          secondary: { value: '3.8M displaced', source: 'UNHCR' },
          tertiary: { value: 'Multiple crises', source: 'OCHA' },
        },
        description: 'Decades of conflict and climate shocks have created a protracted crisis.',
        whyItMatters: 'Emergency response provides lifelines to millions.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies' },
          { amount: 85, description: 'supply shelter materials' },
          { amount: 230, description: 'support emergency health services' }
        ],
      },
    },
  },
  // Simplified entries for remaining countries (with all 6 causes but briefer data)
  MDG: {
    id: 'MDG',
    name: 'Madagascar',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '20M people', source: 'WHO 2023' },
          secondary: { value: '~12,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-5 hours daily', source: 'WaterAid' },
        },
        description: 'Most rural communities lack any improved water source. The challenge is immense.',
        whyItMatters: 'Even basic water access can transform health outcomes.',
        impactExamples: [
          { amount: 25, description: 'provide water access for a family' },
          { amount: 65, description: 'install a community water point' },
          { amount: 180, description: 'help build a sustainable water system' }
        ],
      },
      education: {
        needLevel: 'high',
        stats: {
          primary: { value: '1.4M children', source: 'UNESCO 2023' },
          secondary: { value: '75%', source: 'World Bank' },
          tertiary: { value: '10% gap', source: 'UNICEF' },
        },
        description: 'Poverty and remoteness keep many children from attending school regularly.',
        whyItMatters: 'Reaching remote communities requires innovative approaches.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies' },
          { amount: 60, description: 'support a scholarship' },
          { amount: 150, description: 'train a teacher' }
        ],
      },
      healthcare: {
        needLevel: 'high',
        stats: {
          primary: { value: '15M people', source: 'WHO 2023' },
          secondary: { value: '~35,000', source: 'UNICEF 2022' },
          tertiary: { value: '4+ hours', source: 'WHO' },
        },
        description: 'Healthcare access is limited, especially in remote southern regions.',
        whyItMatters: 'Expanding healthcare reaches the most vulnerable.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines for children' },
          { amount: 55, description: 'supply medicines for a clinic' },
          { amount: 150, description: 'support a mobile health team' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '2.3M people', source: 'WFP 2023' },
          secondary: { value: '500K children', source: 'UNICEF' },
          tertiary: { value: 'Famine conditions', source: 'WFP' },
        },
        description: 'The south faces famine-like conditions due to recurring drought.',
        whyItMatters: 'Food assistance saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food for a family' },
          { amount: 65, description: 'supply nutrition support for children' },
          { amount: 170, description: 'support a feeding program' }
        ],
      },
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: 'Severe drought', source: 'OCHA' },
          tertiary: { value: 'Cyclone risk', source: 'OCHA' },
        },
        description: 'Climate change threatens unique biodiversity and vulnerable communities.',
        whyItMatters: 'Climate action protects people and nature.',
        impactExamples: [
          { amount: 25, description: 'plant trees for reforestation' },
          { amount: 60, description: 'support sustainable farming' },
          { amount: 160, description: 'protect forest habitat' }
        ],
      },
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '2M people', source: 'OCHA 2023' },
          secondary: { value: '350K displaced', source: 'OCHA' },
          tertiary: { value: 'Cyclone impacts', source: 'OCHA' },
        },
        description: 'Cyclones and drought create recurring emergencies.',
        whyItMatters: 'Emergency preparedness saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 70, description: 'supply shelter materials' },
          { amount: 180, description: 'support emergency response' }
        ],
      },
    },
  },
  PAK: {
    id: 'PAK',
    name: 'Pakistan',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '47M people', source: 'WHO 2023' },
          secondary: { value: '~35,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-3 hours daily', source: 'WaterAid' },
        },
        description: 'Recent floods devastated water systems. Rebuilding with resilience is critical.',
        whyItMatters: 'Disaster recovery is an opportunity to build back better.',
        impactExamples: [
          { amount: 25, description: 'provide water for a flood-affected family' },
          { amount: 70, description: 'repair a damaged water point' },
          { amount: 200, description: 'build a flood-resilient water system' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '22.8M children', source: 'UNESCO 2023' },
          secondary: { value: '60%', source: 'World Bank' },
          tertiary: { value: '14% gap', source: 'UNICEF' },
        },
        description: 'Pakistan has one of the largest populations of out-of-school children worldwide.',
        whyItMatters: 'Reaching the most marginalized children requires targeted investment.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies' },
          { amount: 65, description: 'support a scholarship' },
          { amount: 170, description: 'help rebuild a flood-damaged school' }
        ],
      },
      healthcare: {
        needLevel: 'high',
        stats: {
          primary: { value: '60M people', source: 'WHO 2023' },
          secondary: { value: '~200,000', source: 'UNICEF 2022' },
          tertiary: { value: '2 hours', source: 'WHO' },
        },
        description: 'Healthcare gaps persist, especially in rural and flood-affected areas.',
        whyItMatters: 'Expanding healthcare saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines for children' },
          { amount: 55, description: 'supply medicines for a clinic' },
          { amount: 150, description: 'support a mobile health clinic' }
        ],
      },
      hunger: {
        needLevel: 'high',
        stats: {
          primary: { value: '18M people', source: 'WFP 2023' },
          secondary: { value: '5M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Floods and economic crisis have worsened food insecurity.',
        whyItMatters: 'Food security enables recovery and stability.',
        impactExamples: [
          { amount: 20, description: 'provide food for a family' },
          { amount: 55, description: 'supply nutrition support for children' },
          { amount: 150, description: 'support agricultural recovery' }
        ],
      },
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '50M people', source: 'OCHA 2023' },
          secondary: { value: 'Catastrophic flooding', source: 'OCHA' },
          tertiary: { value: 'Extreme heat', source: 'OCHA' },
        },
        description: '2022 floods affected 33 million people. Climate impacts are accelerating.',
        whyItMatters: 'Climate adaptation is urgent.',
        impactExamples: [
          { amount: 25, description: 'plant trees for flood prevention' },
          { amount: 70, description: 'provide flood-resilient seeds' },
          { amount: 190, description: 'support community flood defenses' }
        ],
      },
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '10M people', source: 'OCHA 2023' },
          secondary: { value: '1.7M displaced', source: 'OCHA' },
          tertiary: { value: 'Flood recovery', source: 'OCHA' },
        },
        description: 'Recovery from catastrophic floods continues. Millions remain affected.',
        whyItMatters: 'Supporting recovery rebuilds lives.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 75, description: 'supply shelter materials' },
          { amount: 200, description: 'support livelihood recovery' }
        ],
      },
    },
  },
  // Additional countries with simplified data...
  ZWE: {
    id: 'ZWE',
    name: 'Zimbabwe',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~4,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-3 hours daily', source: 'WaterAid' },
        },
        description: 'Economic challenges have led to deteriorating infrastructure. Urban systems are failing.',
        whyItMatters: 'Maintaining systems is as critical as building them.',
        impactExamples: [
          { amount: 25, description: 'provide water for a family' },
          { amount: 65, description: 'repair infrastructure' },
          { amount: 180, description: 'support water treatment' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '600K children', source: 'UNESCO 2023' },
          secondary: { value: '48%', source: 'World Bank' },
          tertiary: { value: '6% gap', source: 'UNICEF' },
        },
        description: 'Teacher emigration has weakened a once-strong education system.',
        whyItMatters: 'Investing in teachers rebuilds education systems.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies' },
          { amount: 60, description: 'support a scholarship' },
          { amount: 150, description: 'train a teacher' }
        ],
      },
      healthcare: {
        needLevel: 'high',
        stats: {
          primary: { value: '6M people', source: 'WHO 2023' },
          secondary: { value: '~15,000', source: 'UNICEF 2022' },
          tertiary: { value: '2.5 hours', source: 'WHO' },
        },
        description: 'Healthcare system is strained by economic challenges and staff shortages.',
        whyItMatters: 'Strengthening healthcare saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide medicines for a family' },
          { amount: 55, description: 'supply a clinic' },
          { amount: 150, description: 'train healthcare workers' }
        ],
      },
      hunger: {
        needLevel: 'high',
        stats: {
          primary: { value: '5M people', source: 'WFP 2023' },
          secondary: { value: '1.2M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Economic crisis and drought affect food security for millions.',
        whyItMatters: 'Food assistance enables families to survive.',
        impactExamples: [
          { amount: 20, description: 'provide food for a family' },
          { amount: 55, description: 'support school feeding' },
          { amount: 150, description: 'help a farming family' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '4M people', source: 'OCHA 2023' },
          secondary: { value: 'Erratic rainfall', source: 'OCHA' },
          tertiary: { value: 'Drought risk', source: 'FAO' },
        },
        description: 'Climate change affects agricultural productivity.',
        whyItMatters: 'Climate adaptation supports livelihoods.',
        impactExamples: [
          { amount: 25, description: 'plant trees' },
          { amount: 60, description: 'provide drought-resistant crops' },
          { amount: 160, description: 'support climate-smart farming' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '2M people', source: 'OCHA 2023' },
          secondary: { value: '100K displaced', source: 'OCHA' },
          tertiary: { value: 'Economic crisis', source: 'OCHA' },
        },
        description: 'Economic conditions create ongoing vulnerability.',
        whyItMatters: 'Support helps families weather crisis.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 65, description: 'support vulnerable families' },
          { amount: 170, description: 'help with livelihoods' }
        ],
      },
    },
  },
  ZMB: {
    id: 'ZMB',
    name: 'Zambia',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '10M people', source: 'WHO 2023' },
          secondary: { value: '~6,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-4 hours daily', source: 'WaterAid' },
        },
        description: 'Rural areas have very low coverage despite water abundance in some regions.',
        whyItMatters: 'Infrastructure can unlock natural resources for communities.',
        impactExamples: [
          { amount: 25, description: 'provide water for a family' },
          { amount: 65, description: 'install a water point' },
          { amount: 180, description: 'build a sustainable system' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '800K children', source: 'UNESCO 2023' },
          secondary: { value: '52%', source: 'World Bank' },
          tertiary: { value: '7% gap', source: 'UNICEF' },
        },
        description: 'Distance to schools and poverty keep rural children from completing education.',
        whyItMatters: 'Removing barriers expands access to opportunity.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies' },
          { amount: 60, description: 'support a scholarship' },
          { amount: 150, description: 'train a teacher' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '7M people', source: 'WHO 2023' },
          secondary: { value: '~20,000', source: 'UNICEF 2022' },
          tertiary: { value: '2.5 hours', source: 'WHO' },
        },
        description: 'Healthcare access is improving but rural areas remain underserved.',
        whyItMatters: 'Expanding healthcare reaches all communities.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines' },
          { amount: 55, description: 'supply medicines' },
          { amount: 150, description: 'train health workers' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3.5M people', source: 'WFP 2023' },
          secondary: { value: '800K children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Seasonal food insecurity affects many communities.',
        whyItMatters: 'Food security enables development.',
        impactExamples: [
          { amount: 20, description: 'provide food for a family' },
          { amount: 55, description: 'supply school meals' },
          { amount: 150, description: 'support farming' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: 'Drought risk', source: 'OCHA' },
          tertiary: { value: 'Erratic rainfall', source: 'FAO' },
        },
        description: 'Climate change affects agriculture and water resources.',
        whyItMatters: 'Climate adaptation protects livelihoods.',
        impactExamples: [
          { amount: 25, description: 'plant trees' },
          { amount: 60, description: 'support sustainable farming' },
          { amount: 160, description: 'build irrigation' }
        ],
      },
      emergency: {
        needLevel: 'low',
        stats: {
          primary: { value: '1M people', source: 'OCHA 2023' },
          secondary: { value: '100K refugees', source: 'UNHCR' },
          tertiary: { value: '2 settlements', source: 'UNHCR' },
        },
        description: 'Zambia hosts refugees and faces periodic flooding.',
        whyItMatters: 'Preparedness saves lives.',
        impactExamples: [
          { amount: 25, description: 'support refugees' },
          { amount: 65, description: 'provide supplies' },
          { amount: 170, description: 'help with livelihoods' }
        ],
      },
    },
  },
  NPL: {
    id: 'NPL',
    name: 'Nepal',
    causeData: {
      water: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~3,500', source: 'UNICEF 2022' },
          tertiary: { value: '1-2 hours daily', source: 'WaterAid' },
        },
        description: 'Mountain terrain makes water access challenging. Spring sources are increasingly unreliable.',
        whyItMatters: 'Climate adaptation protects water security.',
        impactExamples: [
          { amount: 25, description: 'provide water for a family' },
          { amount: 60, description: 'install water system' },
          { amount: 170, description: 'protect water sources' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '700K children', source: 'UNESCO 2023' },
          secondary: { value: '42%', source: 'World Bank' },
          tertiary: { value: '5% gap', source: 'UNICEF' },
        },
        description: 'Earthquakes and geography create unique challenges for school infrastructure.',
        whyItMatters: 'Resilient schools protect both buildings and learning.',
        impactExamples: [
          { amount: 25, description: 'provide school supplies' },
          { amount: 60, description: 'support a scholarship' },
          { amount: 160, description: 'rebuild earthquake-damaged schools' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '10M people', source: 'WHO 2023' },
          secondary: { value: '~15,000', source: 'UNICEF 2022' },
          tertiary: { value: '3 hours', source: 'WHO' },
        },
        description: 'Mountain terrain limits healthcare access in remote areas.',
        whyItMatters: 'Reaching remote communities saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide medicines' },
          { amount: 55, description: 'support a health post' },
          { amount: 150, description: 'train health workers' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'WFP 2023' },
          secondary: { value: '1.5M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Food insecurity affects remote mountain communities.',
        whyItMatters: 'Food access supports development.',
        impactExamples: [
          { amount: 20, description: 'provide food' },
          { amount: 55, description: 'supply school meals' },
          { amount: 150, description: 'support farming' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '6M people', source: 'OCHA 2023' },
          secondary: { value: 'Glacial melt', source: 'ICIMOD' },
          tertiary: { value: 'Flood risk', source: 'OCHA' },
        },
        description: 'Glacial lake outburst floods and landslides threaten communities.',
        whyItMatters: 'Climate adaptation is urgent for mountain communities.',
        impactExamples: [
          { amount: 25, description: 'plant trees to prevent erosion' },
          { amount: 65, description: 'install early warning systems' },
          { amount: 180, description: 'protect communities from floods' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '2M people', source: 'OCHA 2023' },
          secondary: { value: '200K displaced', source: 'OCHA' },
          tertiary: { value: 'Earthquake risk', source: 'OCHA' },
        },
        description: 'Earthquakes and floods create recurring emergencies.',
        whyItMatters: 'Preparedness saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 70, description: 'supply shelter' },
          { amount: 180, description: 'support reconstruction' }
        ],
      },
    },
  },
  MMR: {
    id: 'MMR',
    name: 'Myanmar',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '16M people', source: 'WHO 2023' },
          secondary: { value: '~12,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-3 hours daily', source: 'WaterAid' },
        },
        description: 'Political crisis has disrupted services. Conflict zones face the greatest challenges.',
        whyItMatters: 'Humanitarian access is essential during crisis.',
        impactExamples: [
          { amount: 25, description: 'provide emergency water' },
          { amount: 70, description: 'supply water treatment' },
          { amount: 200, description: 'install water systems' }
        ],
      },
      education: {
        needLevel: 'critical',
        stats: {
          primary: { value: '3.5M children', source: 'UNESCO 2023' },
          secondary: { value: '70%', source: 'World Bank' },
          tertiary: { value: '12% gap', source: 'UNICEF' },
        },
        description: 'The education system has collapsed since 2021. Community schools fill gaps where possible.',
        whyItMatters: 'Community-led education provides hope during crisis.',
        impactExamples: [
          { amount: 30, description: 'support community learning' },
          { amount: 80, description: 'provide learning materials' },
          { amount: 220, description: 'train community teachers' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '20M people', source: 'WHO 2023' },
          secondary: { value: '~60,000', source: 'UNICEF 2022' },
          tertiary: { value: 'System collapsed', source: 'WHO' },
        },
        description: 'Healthcare system has collapsed. Community health workers provide essential care.',
        whyItMatters: 'Community healthcare saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide medicines' },
          { amount: 70, description: 'support community health' },
          { amount: 190, description: 'train health workers' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '15.2M people', source: 'WFP 2023' },
          secondary: { value: '4M children', source: 'UNICEF' },
          tertiary: { value: '3+ meals/week', source: 'WFP' },
        },
        description: 'Political and economic crisis has created widespread food insecurity.',
        whyItMatters: 'Food assistance provides essential support.',
        impactExamples: [
          { amount: 25, description: 'provide food' },
          { amount: 70, description: 'supply nutrition' },
          { amount: 180, description: 'support food distribution' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M people', source: 'OCHA 2023' },
          secondary: { value: 'Cyclone risk', source: 'OCHA' },
          tertiary: { value: 'Flooding', source: 'OCHA' },
        },
        description: 'Climate impacts add to political crisis challenges.',
        whyItMatters: 'Climate resilience protects vulnerable communities.',
        impactExamples: [
          { amount: 25, description: 'plant trees' },
          { amount: 65, description: 'build cyclone shelters' },
          { amount: 180, description: 'support resilience' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '18.6M people', source: 'OCHA 2023' },
          secondary: { value: '2M displaced', source: 'UNHCR' },
          tertiary: { value: 'Ongoing crisis', source: 'OCHA' },
        },
        description: 'One of the world\'s worst humanitarian crises following the 2021 coup.',
        whyItMatters: 'Emergency response provides lifelines.',
        impactExamples: [
          { amount: 30, description: 'provide supplies' },
          { amount: 85, description: 'supply shelter' },
          { amount: 240, description: 'support emergency services' }
        ],
      },
    },
  },
  BRA: {
    id: 'BRA',
    name: 'Brazil',
    causeData: {
      water: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '35M people', source: 'WHO 2023' },
          secondary: { value: '~3,500', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'Inequality leaves rural and favela communities without reliable access despite national progress.',
        whyItMatters: 'Reaching marginalized communities closes the equity gap.',
        impactExamples: [
          { amount: 25, description: 'provide water access' },
          { amount: 65, description: 'install filters' },
          { amount: 170, description: 'build community systems' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '1.5M children', source: 'UNESCO 2023' },
          secondary: { value: '40%', source: 'World Bank' },
          tertiary: { value: '3% gap', source: 'UNICEF' },
        },
        description: 'High enrollment but quality and completion rates remain challenges in disadvantaged areas.',
        whyItMatters: 'Quality education for all reduces inequality.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 60, description: 'support after-school programs' },
          { amount: 160, description: 'improve school quality' }
        ],
      },
      healthcare: {
        needLevel: 'low',
        stats: {
          primary: { value: '30M people', source: 'WHO 2023' },
          secondary: { value: '~25,000', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour', source: 'WHO' },
        },
        description: 'Public healthcare exists but quality varies significantly by region.',
        whyItMatters: 'Improving access in underserved areas saves lives.',
        impactExamples: [
          { amount: 20, description: 'support community health' },
          { amount: 55, description: 'improve clinics' },
          { amount: 150, description: 'train health workers' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '33M people', source: 'WFP 2023' },
          secondary: { value: '5M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Economic challenges have increased food insecurity after years of progress.',
        whyItMatters: 'Addressing hunger supports development.',
        impactExamples: [
          { amount: 20, description: 'support food programs' },
          { amount: 55, description: 'provide school meals' },
          { amount: 150, description: 'strengthen food systems' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '30M people', source: 'OCHA 2023' },
          secondary: { value: 'Amazon deforestation', source: 'INPE' },
          tertiary: { value: 'Flooding and drought', source: 'OCHA' },
        },
        description: 'Amazon deforestation threatens global climate. Communities face extreme weather.',
        whyItMatters: 'Protecting the Amazon benefits everyone.',
        impactExamples: [
          { amount: 25, description: 'protect forest' },
          { amount: 70, description: 'support indigenous communities' },
          { amount: 200, description: 'stop deforestation' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '2M people', source: 'OCHA 2023' },
          secondary: { value: '400K affected by floods', source: 'OCHA' },
          tertiary: { value: 'Regional crises', source: 'OCHA' },
        },
        description: 'Flooding and drought create periodic emergencies.',
        whyItMatters: 'Emergency response supports recovery.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 70, description: 'support shelter' },
          { amount: 180, description: 'help rebuild' }
        ],
      },
    },
  },
  PER: {
    id: 'PER',
    name: 'Peru',
    causeData: {
      water: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'WHO 2023' },
          secondary: { value: '~1,200', source: 'UNICEF 2022' },
          tertiary: { value: '1-2 hours daily', source: 'WaterAid' },
        },
        description: 'Mountain communities face unique challenges accessing clean water sources.',
        whyItMatters: 'Geographic solutions must match geographic challenges.',
        impactExamples: [
          { amount: 25, description: 'provide water' },
          { amount: 60, description: 'install systems' },
          { amount: 160, description: 'protect water sources' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '400K children', source: 'UNESCO 2023' },
          secondary: { value: '45%', source: 'World Bank' },
          tertiary: { value: '5% gap', source: 'UNICEF' },
        },
        description: 'Indigenous and rural communities have lower access and learning outcomes.',
        whyItMatters: 'Culturally appropriate education reaches every child.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 60, description: 'support scholarships' },
          { amount: 155, description: 'train teachers' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~10,000', source: 'UNICEF 2022' },
          tertiary: { value: '2 hours', source: 'WHO' },
        },
        description: 'Rural and mountain communities have limited healthcare access.',
        whyItMatters: 'Expanding healthcare saves lives.',
        impactExamples: [
          { amount: 20, description: 'support health access' },
          { amount: 55, description: 'supply medicines' },
          { amount: 150, description: 'train health workers' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '4M people', source: 'WFP 2023' },
          secondary: { value: '600K children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Poverty and inequality create food insecurity.',
        whyItMatters: 'Food security enables development.',
        impactExamples: [
          { amount: 20, description: 'provide food' },
          { amount: 55, description: 'support nutrition' },
          { amount: 150, description: 'strengthen food systems' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '4M people', source: 'OCHA 2023' },
          secondary: { value: 'Glacial retreat', source: 'OCHA' },
          tertiary: { value: 'El Niño impacts', source: 'OCHA' },
        },
        description: 'Glacial melt threatens water supplies. El Niño causes flooding.',
        whyItMatters: 'Climate adaptation protects communities.',
        impactExamples: [
          { amount: 25, description: 'protect water sources' },
          { amount: 65, description: 'support adaptation' },
          { amount: 175, description: 'build resilience' }
        ],
      },
      emergency: {
        needLevel: 'low',
        stats: {
          primary: { value: '500K people', source: 'OCHA 2023' },
          secondary: { value: '50K displaced', source: 'OCHA' },
          tertiary: { value: 'El Niño floods', source: 'OCHA' },
        },
        description: 'El Niño flooding creates periodic emergencies.',
        whyItMatters: 'Preparedness reduces impact.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 65, description: 'support shelter' },
          { amount: 170, description: 'help rebuild' }
        ],
      },
    },
  },
  PHL: {
    id: 'PHL',
    name: 'Philippines',
    causeData: {
      water: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '12M people', source: 'WHO 2023' },
          secondary: { value: '~5,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-2 hours daily', source: 'WaterAid' },
        },
        description: 'Island geography creates unique distribution challenges. Typhoons regularly damage systems.',
        whyItMatters: 'Resilient infrastructure withstands natural disasters.',
        impactExamples: [
          { amount: 25, description: 'provide water' },
          { amount: 65, description: 'build typhoon-resistant systems' },
          { amount: 180, description: 'install community systems' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '2M children', source: 'UNESCO 2023' },
          secondary: { value: '35%', source: 'World Bank' },
          tertiary: { value: '2% gap', source: 'UNICEF' },
        },
        description: 'Good enrollment rates but learning loss from pandemic and disasters affects outcomes.',
        whyItMatters: 'Recovery from learning loss requires sustained investment.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 60, description: 'support recovery programs' },
          { amount: 160, description: 'rebuild schools' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '15M people', source: 'WHO 2023' },
          secondary: { value: '~25,000', source: 'UNICEF 2022' },
          tertiary: { value: '1.5 hours', source: 'WHO' },
        },
        description: 'Healthcare access varies widely between islands.',
        whyItMatters: 'Reaching island communities saves lives.',
        impactExamples: [
          { amount: 20, description: 'support health access' },
          { amount: 55, description: 'supply medicines' },
          { amount: 150, description: 'support mobile health' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '10M people', source: 'WFP 2023' },
          secondary: { value: '3M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Poverty and disasters create food insecurity.',
        whyItMatters: 'Food security supports development.',
        impactExamples: [
          { amount: 20, description: 'provide food' },
          { amount: 55, description: 'support school meals' },
          { amount: 150, description: 'strengthen food systems' }
        ],
      },
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'OCHA 2023' },
          secondary: { value: '20+ typhoons/year', source: 'OCHA' },
          tertiary: { value: 'Sea level rise', source: 'IPCC' },
        },
        description: 'Among the most disaster-prone countries. Climate change intensifies typhoons.',
        whyItMatters: 'Climate adaptation saves lives.',
        impactExamples: [
          { amount: 25, description: 'plant mangroves' },
          { amount: 70, description: 'build typhoon shelters' },
          { amount: 200, description: 'support community resilience' }
        ],
      },
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: '500K displaced annually', source: 'OCHA' },
          tertiary: { value: 'Recurring typhoons', source: 'OCHA' },
        },
        description: 'Typhoons create annual emergencies affecting millions.',
        whyItMatters: 'Rapid response saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 75, description: 'supply shelter' },
          { amount: 200, description: 'support recovery' }
        ],
      },
    },
  },
  VNM: {
    id: 'VNM',
    name: 'Vietnam',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '7M people', source: 'WHO 2023' },
          secondary: { value: '~2,000', source: 'UNICEF 2022' },
          tertiary: { value: '<1 hour daily', source: 'WaterAid' },
        },
        description: 'Strong progress nationally, but ethnic minorities and remote areas still lack access.',
        whyItMatters: 'The last mile is often the hardest—and most important.',
        impactExamples: [
          { amount: 25, description: 'provide water access' },
          { amount: 60, description: 'reach remote communities' },
          { amount: 160, description: 'install systems' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '500K children', source: 'UNESCO 2023' },
          secondary: { value: '25%', source: 'World Bank' },
          tertiary: { value: '1% gap', source: 'UNICEF' },
        },
        description: 'High-performing system but quality gaps remain in rural and highland regions.',
        whyItMatters: 'Equity in education means every child can succeed.',
        impactExamples: [
          { amount: 25, description: 'support remote schools' },
          { amount: 60, description: 'provide scholarships' },
          { amount: 155, description: 'train teachers' }
        ],
      },
      healthcare: {
        needLevel: 'low',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~8,000', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour', source: 'WHO' },
        },
        description: 'Good progress but ethnic minority communities have lower access.',
        whyItMatters: 'Reaching all communities ensures equity.',
        impactExamples: [
          { amount: 20, description: 'support health access' },
          { amount: 55, description: 'provide medicines' },
          { amount: 150, description: 'train health workers' }
        ],
      },
      hunger: {
        needLevel: 'low',
        stats: {
          primary: { value: '5M people', source: 'WFP 2023' },
          secondary: { value: '1M children', source: 'UNICEF' },
          tertiary: { value: '1+ meals/week', source: 'WFP' },
        },
        description: 'Dramatic progress but malnutrition persists in some areas.',
        whyItMatters: 'Addressing remaining gaps completes the journey.',
        impactExamples: [
          { amount: 20, description: 'provide nutrition' },
          { amount: 55, description: 'support school meals' },
          { amount: 150, description: 'strengthen food systems' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '20M people', source: 'OCHA 2023' },
          secondary: { value: 'Flooding and typhoons', source: 'OCHA' },
          tertiary: { value: 'Sea level rise', source: 'IPCC' },
        },
        description: 'The Mekong Delta is highly vulnerable to sea level rise.',
        whyItMatters: 'Climate adaptation protects millions.',
        impactExamples: [
          { amount: 25, description: 'plant mangroves' },
          { amount: 65, description: 'support climate-smart farming' },
          { amount: 180, description: 'build resilience' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'OCHA 2023' },
          secondary: { value: '200K affected by floods', source: 'OCHA' },
          tertiary: { value: 'Typhoon impacts', source: 'OCHA' },
        },
        description: 'Typhoons and flooding create periodic emergencies.',
        whyItMatters: 'Preparedness reduces impact.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 70, description: 'support shelter' },
          { amount: 180, description: 'help recovery' }
        ],
      },
    },
  },
  CMR: {
    id: 'CMR',
    name: 'Cameroon',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '12M people', source: 'WHO 2023' },
          secondary: { value: '~8,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-3 hours daily', source: 'WaterAid' },
        },
        description: 'Regional disparities leave the north with far less access than southern regions.',
        whyItMatters: 'Equitable investment addresses regional disparities.',
        impactExamples: [
          { amount: 25, description: 'provide water' },
          { amount: 65, description: 'install systems' },
          { amount: 175, description: 'build sustainable solutions' }
        ],
      },
      education: {
        needLevel: 'high',
        stats: {
          primary: { value: '1.8M children', source: 'UNESCO 2023' },
          secondary: { value: '58%', source: 'World Bank' },
          tertiary: { value: '10% gap', source: 'UNICEF' },
        },
        description: 'Conflict in English-speaking regions has disrupted education for hundreds of thousands.',
        whyItMatters: 'Education continuity during conflict protects futures.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 70, description: 'support displaced students' },
          { amount: 180, description: 'establish safe learning' }
        ],
      },
      healthcare: {
        needLevel: 'high',
        stats: {
          primary: { value: '10M people', source: 'WHO 2023' },
          secondary: { value: '~30,000', source: 'UNICEF 2022' },
          tertiary: { value: '2.5 hours', source: 'WHO' },
        },
        description: 'Healthcare is limited, especially in conflict-affected areas.',
        whyItMatters: 'Healthcare access saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide vaccines' },
          { amount: 55, description: 'supply medicines' },
          { amount: 150, description: 'support health workers' }
        ],
      },
      hunger: {
        needLevel: 'high',
        stats: {
          primary: { value: '4M people', source: 'WFP 2023' },
          secondary: { value: '1M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Conflict and displacement create food insecurity.',
        whyItMatters: 'Food access supports stability.',
        impactExamples: [
          { amount: 20, description: 'provide food' },
          { amount: 55, description: 'support nutrition' },
          { amount: 150, description: 'help farmers' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: 'Flooding', source: 'OCHA' },
          tertiary: { value: '0.8% annually', source: 'FAO' },
        },
        description: 'Climate change affects agriculture and increases flooding.',
        whyItMatters: 'Climate adaptation protects livelihoods.',
        impactExamples: [
          { amount: 25, description: 'plant trees' },
          { amount: 60, description: 'support sustainable farming' },
          { amount: 160, description: 'build resilience' }
        ],
      },
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '4.4M people', source: 'OCHA 2023' },
          secondary: { value: '1M displaced', source: 'UNHCR' },
          tertiary: { value: 'Multiple crises', source: 'OCHA' },
        },
        description: 'Conflict in multiple regions has displaced over a million people.',
        whyItMatters: 'Emergency response provides essential support.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 75, description: 'supply shelter' },
          { amount: 190, description: 'support services' }
        ],
      },
    },
  },
  MWI: {
    id: 'MWI',
    name: 'Malawi',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '10M people', source: 'WHO 2023' },
          secondary: { value: '~6,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-3 hours daily', source: 'WaterAid' },
        },
        description: 'High population density strains water sources. Cholera outbreaks occur regularly.',
        whyItMatters: 'Safe water prevents disease outbreaks.',
        impactExamples: [
          { amount: 25, description: 'provide water' },
          { amount: 65, description: 'install filters' },
          { amount: 175, description: 'build systems' }
        ],
      },
      education: {
        needLevel: 'high',
        stats: {
          primary: { value: '1.2M children', source: 'UNESCO 2023' },
          secondary: { value: '62%', source: 'World Bank' },
          tertiary: { value: '8% gap', source: 'UNICEF' },
        },
        description: 'High enrollment but overcrowded classrooms limit learning outcomes.',
        whyItMatters: 'Quality learning requires adequate resources.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 65, description: 'support scholarships' },
          { amount: 170, description: 'train teachers' }
        ],
      },
      healthcare: {
        needLevel: 'high',
        stats: {
          primary: { value: '9M people', source: 'WHO 2023' },
          secondary: { value: '~25,000', source: 'UNICEF 2022' },
          tertiary: { value: '2.5 hours', source: 'WHO' },
        },
        description: 'Healthcare infrastructure is limited. Maternal health remains a concern.',
        whyItMatters: 'Strengthening healthcare saves lives.',
        impactExamples: [
          { amount: 20, description: 'provide maternal care' },
          { amount: 55, description: 'supply medicines' },
          { amount: 150, description: 'train health workers' }
        ],
      },
      hunger: {
        needLevel: 'high',
        stats: {
          primary: { value: '5.4M people', source: 'WFP 2023' },
          secondary: { value: '1.5M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Seasonal food insecurity affects many families.',
        whyItMatters: 'Food security supports development.',
        impactExamples: [
          { amount: 20, description: 'provide food' },
          { amount: 55, description: 'supply school meals' },
          { amount: 150, description: 'support farmers' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '6M people', source: 'OCHA 2023' },
          secondary: { value: 'Cyclone Freddy', source: 'OCHA' },
          tertiary: { value: 'Drought and floods', source: 'FAO' },
        },
        description: 'Climate shocks including devastating cyclones affect millions.',
        whyItMatters: 'Climate resilience protects communities.',
        impactExamples: [
          { amount: 25, description: 'plant trees' },
          { amount: 65, description: 'provide resilient seeds' },
          { amount: 175, description: 'support adaptation' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'OCHA 2023' },
          secondary: { value: '600K affected by Freddy', source: 'OCHA' },
          tertiary: { value: 'Cholera risk', source: 'OCHA' },
        },
        description: 'Recovery from Cyclone Freddy continues. Cholera outbreaks recur.',
        whyItMatters: 'Emergency response saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 70, description: 'support shelter' },
          { amount: 180, description: 'help recovery' }
        ],
      },
    },
  },
  SEN: {
    id: 'SEN',
    name: 'Senegal',
    causeData: {
      water: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'WHO 2023' },
          secondary: { value: '~3,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-2 hours daily', source: 'WaterAid' },
        },
        description: 'Good urban progress but rural areas lag behind significantly.',
        whyItMatters: 'Closing rural-urban gaps creates equity.',
        impactExamples: [
          { amount: 25, description: 'provide water' },
          { amount: 60, description: 'reach rural areas' },
          { amount: 160, description: 'build systems' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '800K children', source: 'UNESCO 2023' },
          secondary: { value: '45%', source: 'World Bank' },
          tertiary: { value: '6% gap', source: 'UNICEF' },
        },
        description: 'Strong improvements but quality and completion remain challenges.',
        whyItMatters: 'Completing school is as important as starting.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 60, description: 'support scholarships' },
          { amount: 155, description: 'train teachers' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '6M people', source: 'WHO 2023' },
          secondary: { value: '~15,000', source: 'UNICEF 2022' },
          tertiary: { value: '2 hours', source: 'WHO' },
        },
        description: 'Healthcare has improved but gaps remain in rural areas.',
        whyItMatters: 'Expanding access saves lives.',
        impactExamples: [
          { amount: 20, description: 'support health' },
          { amount: 55, description: 'provide medicines' },
          { amount: 150, description: 'train workers' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '2M people', source: 'WFP 2023' },
          secondary: { value: '450K children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Seasonal food insecurity affects pastoral communities.',
        whyItMatters: 'Food security enables development.',
        impactExamples: [
          { amount: 20, description: 'provide food' },
          { amount: 55, description: 'supply school meals' },
          { amount: 150, description: 'support farmers' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'OCHA 2023' },
          secondary: { value: 'Coastal erosion', source: 'OCHA' },
          tertiary: { value: 'Desertification', source: 'FAO' },
        },
        description: 'Coastal communities face erosion. The Sahel expands southward.',
        whyItMatters: 'Climate adaptation protects livelihoods.',
        impactExamples: [
          { amount: 25, description: 'plant trees' },
          { amount: 60, description: 'combat desertification' },
          { amount: 165, description: 'protect coastlines' }
        ],
      },
      emergency: {
        needLevel: 'low',
        stats: {
          primary: { value: '500K people', source: 'OCHA 2023' },
          secondary: { value: '30K refugees', source: 'UNHCR' },
          tertiary: { value: 'Flooding', source: 'OCHA' },
        },
        description: 'Periodic flooding affects communities.',
        whyItMatters: 'Preparedness reduces impact.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 65, description: 'support affected families' },
          { amount: 170, description: 'build resilience' }
        ],
      },
    },
  },
  GHA: {
    id: 'GHA',
    name: 'Ghana',
    causeData: {
      water: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~4,500', source: 'UNICEF 2022' },
          tertiary: { value: '1-2 hours daily', source: 'WaterAid' },
        },
        description: 'Northern regions have much lower access than the south.',
        whyItMatters: 'Geographic equity requires targeted investment.',
        impactExamples: [
          { amount: 25, description: 'provide water' },
          { amount: 60, description: 'reach northern areas' },
          { amount: 165, description: 'build systems' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '700K children', source: 'UNESCO 2023' },
          secondary: { value: '38%', source: 'World Bank' },
          tertiary: { value: '4% gap', source: 'UNICEF' },
        },
        description: 'Free education policy improved access but quality concerns remain.',
        whyItMatters: 'Policy changes require implementation support.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 60, description: 'improve quality' },
          { amount: 160, description: 'train teachers' }
        ],
      },
      healthcare: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '9M people', source: 'WHO 2023' },
          secondary: { value: '~20,000', source: 'UNICEF 2022' },
          tertiary: { value: '1.5 hours', source: 'WHO' },
        },
        description: 'Healthcare is expanding but northern regions remain underserved.',
        whyItMatters: 'Reaching all regions saves lives.',
        impactExamples: [
          { amount: 20, description: 'support health' },
          { amount: 55, description: 'provide medicines' },
          { amount: 150, description: 'train workers' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'WFP 2023' },
          secondary: { value: '700K children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Northern regions face seasonal food insecurity.',
        whyItMatters: 'Food security enables development.',
        impactExamples: [
          { amount: 20, description: 'provide food' },
          { amount: 55, description: 'supply school meals' },
          { amount: 150, description: 'support farmers' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: 'Flooding', source: 'OCHA' },
          tertiary: { value: 'Coastal erosion', source: 'FAO' },
        },
        description: 'Flooding and coastal erosion affect communities.',
        whyItMatters: 'Climate adaptation protects livelihoods.',
        impactExamples: [
          { amount: 25, description: 'plant trees' },
          { amount: 60, description: 'protect coastlines' },
          { amount: 165, description: 'build resilience' }
        ],
      },
      emergency: {
        needLevel: 'low',
        stats: {
          primary: { value: '700K people', source: 'OCHA 2023' },
          secondary: { value: '15K refugees', source: 'UNHCR' },
          tertiary: { value: 'Flooding', source: 'OCHA' },
        },
        description: 'Periodic flooding creates emergencies.',
        whyItMatters: 'Preparedness saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 65, description: 'support affected families' },
          { amount: 170, description: 'build preparedness' }
        ],
      },
    },
  },
};

export const countryList = Object.values(countries);
