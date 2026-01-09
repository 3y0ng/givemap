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
  // ==========================================
  // AFRICA - Most affected by water, education, healthcare, hunger, emergency
  // ==========================================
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
  
  SOM: {
    id: 'SOM',
    name: 'Somalia',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '12M people', source: 'WHO 2023' },
          secondary: { value: '~15,000', source: 'UNICEF 2022' },
          tertiary: { value: '3-6 hours daily', source: 'WaterAid' },
        },
        description: 'Multi-year drought has depleted water sources. Millions face acute water shortages.',
        whyItMatters: 'Humanitarian water access saves lives during crisis.',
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
  
  SDN: {
    id: 'SDN',
    name: 'Sudan',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'WHO 2023' },
          secondary: { value: '~30,000', source: 'UNICEF 2022' },
          tertiary: { value: '2-5 hours daily', source: 'WaterAid' },
        },
        description: 'Conflict has destroyed water infrastructure. Millions lack safe water access.',
        whyItMatters: 'Water is essential for survival during crisis.',
        impactExamples: [
          { amount: 25, description: 'provide emergency water for a family' },
          { amount: 75, description: 'supply water treatment for a community' },
          { amount: 220, description: 'help repair damaged water infrastructure' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '28M people', source: 'WHO 2023' },
          secondary: { value: '~100,000', source: 'UNICEF 2022' },
          tertiary: { value: 'System collapsed', source: 'WHO' },
        },
        description: 'Healthcare system has collapsed due to conflict. Hospitals have been destroyed.',
        whyItMatters: 'Medical care is urgent in war zones.',
        impactExamples: [
          { amount: 25, description: 'provide emergency medical supplies' },
          { amount: 75, description: 'support a mobile clinic for one day' },
          { amount: 200, description: 'supply medicines for a month' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '18M people', source: 'WFP 2023' },
          secondary: { value: '5M children', source: 'UNICEF' },
          tertiary: { value: 'Famine risk', source: 'WFP' },
        },
        description: 'War has created the world\'s largest hunger crisis. Famine looms.',
        whyItMatters: 'Food assistance prevents starvation.',
        impactExamples: [
          { amount: 25, description: 'provide emergency food' },
          { amount: 70, description: 'supply nutrition for children' },
          { amount: 180, description: 'support food distribution' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '25M people', source: 'OCHA 2023' },
          secondary: { value: '9M displaced', source: 'UNHCR' },
          tertiary: { value: 'Active conflict', source: 'OCHA' },
        },
        description: 'Civil war has created a catastrophic humanitarian crisis. Millions are displaced.',
        whyItMatters: 'Emergency response saves lives in active conflict.',
        impactExamples: [
          { amount: 35, description: 'provide emergency supplies' },
          { amount: 100, description: 'supply shelter materials' },
          { amount: 280, description: 'support emergency services' }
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
        story: {
          name: 'Sarah',
          age: 11,
          location: 'Bidibidi Refugee Settlement',
          text: 'I fled South Sudan with my aunt. Here in the camp, we walk far for water but at least it is safe. I help carry water for elderly neighbors too.',
          outcome: 'A new borehole was drilled near Sarah\'s section of the camp, cutting water collection time in half.',
          donationConnection: 'Donations funded the borehole that now serves 500 families.'
        },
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
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '4M people', source: 'OCHA 2023' },
          secondary: { value: '1.5M refugees', source: 'UNHCR' },
          tertiary: { value: '10+ settlements', source: 'UNHCR' },
        },
        description: 'Uganda hosts one of the largest refugee populations in Africa.',
        whyItMatters: 'Supporting refugees and host communities builds stability.',
        impactExamples: [
          { amount: 25, description: 'provide supplies for a refugee family' },
          { amount: 70, description: 'support education for a refugee child' },
          { amount: 180, description: 'help establish a small livelihood' }
        ],
      },
    },
  },
  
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
    },
  },
  
  MWI: {
    id: 'MWI',
    name: 'Malawi',
    causeData: {
      water: {
        needLevel: 'high',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~6,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-3 hours daily', source: 'WaterAid' },
        },
        description: 'Rural water points frequently break down. Maintenance is as critical as construction.',
        whyItMatters: 'Sustainable solutions require ongoing community support.',
        impactExamples: [
          { amount: 25, description: 'provide water for a family' },
          { amount: 60, description: 'repair a community water point' },
          { amount: 165, description: 'train a water maintenance team' }
        ],
      },
      hunger: {
        needLevel: 'high',
        stats: {
          primary: { value: '4.4M people', source: 'WFP 2023' },
          secondary: { value: '1M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'Seasonal food insecurity affects millions. Climate shocks worsen the situation.',
        whyItMatters: 'Food security enables families to build futures.',
        impactExamples: [
          { amount: 20, description: 'provide food for a family' },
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
    },
  },

  // ==========================================
  // MIDDLE EAST - Affected by emergency, healthcare, water
  // ==========================================
  YEM: {
    id: 'YEM',
    name: 'Yemen',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '20M people', source: 'WHO 2023' },
          secondary: { value: '~30,000', source: 'UNICEF 2022' },
          tertiary: { value: 'System collapsed', source: 'WHO' },
        },
        description: 'War has destroyed water infrastructure. Yemen was water-scarce before; now it is in crisis.',
        whyItMatters: 'Humanitarian water access is literally lifesaving.',
        story: {
          name: 'Noor',
          age: 10,
          text: 'The bombs destroyed our well. Now we drink from containers that the trucks bring. Sometimes they don\'t come for days. My little sister cries from thirst.'
        },
        impactExamples: [
          { amount: 30, description: 'provide emergency water for a family for one month' },
          { amount: 100, description: 'supply water trucking for a community for one week' },
          { amount: 400, description: 'help repair damaged water infrastructure' }
        ],
      },
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '22M people', source: 'WHO 2023' },
          secondary: { value: '~70,000', source: 'UNICEF 2022' },
          tertiary: { value: 'Most facilities closed', source: 'WHO' },
        },
        description: 'The healthcare system has collapsed. Preventable diseases have returned with deadly force.',
        whyItMatters: 'Medical aid is essential for survival during war.',
        impactExamples: [
          { amount: 30, description: 'provide emergency medical care for a child' },
          { amount: 100, description: 'supply a clinic with essential medicines for one week' },
          { amount: 300, description: 'support a mobile health team for one day' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '17M people', source: 'WFP 2023' },
          secondary: { value: '2.2M children', source: 'UNICEF' },
          tertiary: { value: 'Famine conditions', source: 'WFP' },
        },
        description: 'The world\'s largest hunger crisis. Millions face famine conditions.',
        whyItMatters: 'Food aid is preventing starvation on a massive scale.',
        impactExamples: [
          { amount: 30, description: 'provide emergency food for a family for one week' },
          { amount: 80, description: 'supply therapeutic food for a malnourished child for 2 months' },
          { amount: 200, description: 'support food distribution for 50 families' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '21M people', source: 'OCHA 2023' },
          secondary: { value: '4.5M displaced', source: 'UNHCR' },
          tertiary: { value: '8+ years of war', source: 'OCHA' },
        },
        description: 'One of the world\'s worst humanitarian crises. Most of the population needs assistance.',
        whyItMatters: 'Humanitarian aid keeps millions alive.',
        impactExamples: [
          { amount: 40, description: 'provide emergency supplies for a family' },
          { amount: 120, description: 'supply shelter and basic needs' },
          { amount: 300, description: 'support comprehensive emergency care for a family' }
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
          secondary: { value: '4M children', source: 'UNICEF' },
          tertiary: { value: 'Near famine', source: 'WFP' },
        },
        description: 'Economic collapse and drought have created catastrophic food insecurity.',
        whyItMatters: 'Food assistance is preventing famine.',
        impactExamples: [
          { amount: 30, description: 'provide emergency food for a family for one week' },
          { amount: 80, description: 'supply nutrition for malnourished children for one month' },
          { amount: 220, description: 'support a family livelihood project' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '28M people', source: 'OCHA 2023' },
          secondary: { value: '6.3M displaced', source: 'UNHCR' },
          tertiary: { value: 'Multiple crises', source: 'OCHA' },
        },
        description: 'One of the world\'s largest humanitarian crises. Two-thirds of the population needs aid.',
        whyItMatters: 'Humanitarian support keeps millions alive.',
        impactExamples: [
          { amount: 40, description: 'provide emergency supplies for a family' },
          { amount: 100, description: 'supply winter survival kit' },
          { amount: 280, description: 'support comprehensive aid for a family' }
        ],
      },
    },
  },
  
  SYR: {
    id: 'SYR',
    name: 'Syria',
    causeData: {
      healthcare: {
        needLevel: 'critical',
        stats: {
          primary: { value: '15M people', source: 'WHO 2023' },
          secondary: { value: '~25,000', source: 'UNICEF 2022' },
          tertiary: { value: 'Most hospitals destroyed', source: 'WHO' },
        },
        description: 'Over a decade of war has destroyed most healthcare infrastructure.',
        whyItMatters: 'Medical care in conflict zones saves lives.',
        impactExamples: [
          { amount: 30, description: 'provide emergency medical supplies' },
          { amount: 90, description: 'support a mobile clinic for one day' },
          { amount: 250, description: 'supply a hospital for one week' }
        ],
      },
      hunger: {
        needLevel: 'critical',
        stats: {
          primary: { value: '12M people', source: 'WFP 2023' },
          secondary: { value: '2.9M children', source: 'UNICEF' },
          tertiary: { value: '3+ meals/week', source: 'WFP' },
        },
        description: 'Economic collapse and conflict have created widespread hunger.',
        whyItMatters: 'Food security enables survival and recovery.',
        impactExamples: [
          { amount: 25, description: 'provide food for a family for one week' },
          { amount: 70, description: 'supply nutrition for children' },
          { amount: 180, description: 'support food distribution' }
        ],
      },
      emergency: {
        needLevel: 'critical',
        stats: {
          primary: { value: '15M people', source: 'OCHA 2023' },
          secondary: { value: '7M internally displaced', source: 'UNHCR' },
          tertiary: { value: '12+ years of war', source: 'OCHA' },
        },
        description: 'A prolonged humanitarian catastrophe affecting millions.',
        whyItMatters: 'Humanitarian aid sustains hope.',
        impactExamples: [
          { amount: 35, description: 'provide emergency supplies' },
          { amount: 100, description: 'supply shelter' },
          { amount: 260, description: 'support comprehensive aid' }
        ],
      },
    },
  },

  // ==========================================
  // CARIBBEAN/AMERICAS - Emergency, climate focus
  // ==========================================
  HTI: {
    id: 'HTI',
    name: 'Haiti',
    causeData: {
      water: {
        needLevel: 'critical',
        stats: {
          primary: { value: '7M people', source: 'WHO 2023' },
          secondary: { value: '~5,500', source: 'UNICEF 2022' },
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

  // ==========================================
  // SOUTH ASIA - Water, education, healthcare, climate
  // ==========================================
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
  
  NPL: {
    id: 'NPL',
    name: 'Nepal',
    causeData: {
      water: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~7,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-2 hours daily', source: 'WaterAid' },
        },
        description: 'Mountain terrain makes water access challenging. Earthquake damage persists.',
        whyItMatters: 'Geographic solutions must match geographic challenges.',
        impactExamples: [
          { amount: 25, description: 'provide water access' },
          { amount: 65, description: 'build mountain water systems' },
          { amount: 175, description: 'rehabilitate earthquake-damaged systems' }
        ],
      },
      education: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '600K children', source: 'UNESCO 2023' },
          secondary: { value: '50%', source: 'World Bank' },
          tertiary: { value: '7% gap', source: 'UNICEF' },
        },
        description: 'Remote mountain communities have limited school access.',
        whyItMatters: 'Education reaches everywhere when we make the effort.',
        impactExamples: [
          { amount: 25, description: 'provide supplies' },
          { amount: 60, description: 'support scholarships' },
          { amount: 160, description: 'train teachers' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '6M people', source: 'OCHA 2023' },
          secondary: { value: 'Glacial melt', source: 'ICIMOD' },
          tertiary: { value: 'Landslide risk', source: 'OCHA' },
        },
        description: 'Himalayan glaciers are melting rapidly, threatening water supplies and causing disasters.',
        whyItMatters: 'Mountain climate action protects downstream billions.',
        impactExamples: [
          { amount: 25, description: 'monitor glacial lakes' },
          { amount: 65, description: 'support early warning systems' },
          { amount: 180, description: 'build community resilience' }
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
          primary: { value: '20M people', source: 'WHO 2023' },
          secondary: { value: '~25,000', source: 'UNICEF 2022' },
          tertiary: { value: '1-3 hours daily', source: 'WaterAid' },
        },
        description: 'Political crisis has disrupted water access. Conflict areas face severe shortages.',
        whyItMatters: 'Humanitarian water access saves lives during conflict.',
        impactExamples: [
          { amount: 25, description: 'provide water for a family' },
          { amount: 70, description: 'supply emergency water' },
          { amount: 190, description: 'support water access in conflict areas' }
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

  // ==========================================
  // SOUTHEAST ASIA/PACIFIC - Climate and disaster focus, with low-level development needs
  // ==========================================
  VNM: {
    id: 'VNM',
    name: 'Vietnam',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '5M people', source: 'WHO 2023' },
          secondary: { value: '~2,000', source: 'UNICEF 2022' },
          tertiary: { value: '<1 hour daily', source: 'WaterAid' },
        },
        description: 'While significant progress has been made, rural mountainous regions still lack reliable access to safe water.',
        whyItMatters: 'Reaching the last mile ensures no one is left behind.',
        impactExamples: [
          { amount: 20, description: 'provide water filters for a family' },
          { amount: 50, description: 'support rainwater harvesting' },
          { amount: 140, description: 'help build community water systems' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '20M people', source: 'OCHA 2023' },
          secondary: { value: 'Mekong Delta sinking', source: 'World Bank' },
          tertiary: { value: 'Typhoons & flooding', source: 'OCHA' },
        },
        description: 'The Mekong Delta faces existential threat from rising seas. Typhoons and flooding affect millions annually.',
        whyItMatters: 'Climate adaptation protects agricultural heartlands and coastal communities.',
        impactExamples: [
          { amount: 25, description: 'plant mangroves for coastal protection' },
          { amount: 65, description: 'support climate-resilient farming' },
          { amount: 180, description: 'help communities adapt to flooding' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'OCHA 2023' },
          secondary: { value: 'Typhoon impacts', source: 'OCHA' },
          tertiary: { value: 'Flood displacement', source: 'OCHA' },
        },
        description: 'Typhoons and flooding create recurring emergencies, especially in central regions.',
        whyItMatters: 'Disaster preparedness and response saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 65, description: 'support disaster recovery' },
          { amount: 170, description: 'help rebuild communities' }
        ],
      },
    },
  },
  
  THA: {
    id: 'THA',
    name: 'Thailand',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '3M people', source: 'WHO 2023' },
          secondary: { value: '~800', source: 'UNICEF 2022' },
          tertiary: { value: '<1 hour daily', source: 'WaterAid' },
        },
        description: 'Remote border regions and migrant communities face challenges accessing safe water.',
        whyItMatters: 'Inclusive water access leaves no community behind.',
        impactExamples: [
          { amount: 20, description: 'provide water filters' },
          { amount: 50, description: 'support water point maintenance' },
          { amount: 130, description: 'help extend water systems to remote areas' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '12M people', source: 'OCHA 2023' },
          secondary: { value: 'Severe flooding', source: 'OCHA' },
          tertiary: { value: 'Drought cycles', source: 'FAO' },
        },
        description: 'Bangkok and the central plains face flood risks. Agricultural regions experience drought.',
        whyItMatters: 'Climate adaptation protects communities and agriculture.',
        impactExamples: [
          { amount: 25, description: 'support flood prevention' },
          { amount: 60, description: 'provide drought-resistant crops' },
          { amount: 160, description: 'fund community resilience projects' }
        ],
      },
    },
  },
  
  PHL: {
    id: 'PHL',
    name: 'Philippines',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '8M people', source: 'WHO 2023' },
          secondary: { value: '~3,000', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'Island communities and urban informal settlements face water access challenges.',
        whyItMatters: 'Universal water access supports health and development.',
        impactExamples: [
          { amount: 20, description: 'provide water purification' },
          { amount: 55, description: 'support community water systems' },
          { amount: 150, description: 'help extend water infrastructure' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '1.5M children', source: 'UNESCO 2023' },
          secondary: { value: '72%', source: 'World Bank' },
          tertiary: { value: '3% gap', source: 'UNICEF' },
        },
        description: 'While enrollment is high, quality varies. Remote island communities face barriers.',
        whyItMatters: 'Quality education for all strengthens communities.',
        impactExamples: [
          { amount: 20, description: 'provide school supplies' },
          { amount: 50, description: 'support teacher training' },
          { amount: 140, description: 'help improve rural schools' }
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
          { amount: 25, description: 'plant mangroves for coastal protection' },
          { amount: 70, description: 'build typhoon-resistant shelter' },
          { amount: 200, description: 'support community disaster preparedness' }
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
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 75, description: 'supply shelter materials' },
          { amount: 200, description: 'support recovery efforts' }
        ],
      },
    },
  },
  
  IDN: {
    id: 'IDN',
    name: 'Indonesia',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '15M people', source: 'WHO 2023' },
          secondary: { value: '~8,000', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'Remote islands and eastern provinces face ongoing water access challenges.',
        whyItMatters: 'Water infrastructure supports development across the archipelago.',
        impactExamples: [
          { amount: 25, description: 'provide water access' },
          { amount: 60, description: 'support rainwater harvesting' },
          { amount: 170, description: 'help build island water systems' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '2M children', source: 'UNESCO 2023' },
          secondary: { value: '65%', source: 'World Bank' },
          tertiary: { value: '4% gap', source: 'UNICEF' },
        },
        description: 'Remote islands and disadvantaged communities face educational gaps.',
        whyItMatters: 'Education for all builds a stronger nation.',
        impactExamples: [
          { amount: 20, description: 'provide school materials' },
          { amount: 55, description: 'support teacher placement in remote areas' },
          { amount: 150, description: 'help build island schools' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '40M people', source: 'OCHA 2023' },
          secondary: { value: 'Deforestation', source: 'FAO' },
          tertiary: { value: 'Flooding & fires', source: 'OCHA' },
        },
        description: 'Massive peatland and rainforest loss contributes to global climate change.',
        whyItMatters: 'Protecting Indonesian forests benefits the entire planet.',
        impactExamples: [
          { amount: 25, description: 'protect rainforest' },
          { amount: 70, description: 'restore peatlands' },
          { amount: 200, description: 'support community forest guardians' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'OCHA 2023' },
          secondary: { value: 'Earthquakes & tsunamis', source: 'BMKG' },
          tertiary: { value: 'Volcanic activity', source: 'OCHA' },
        },
        description: 'Located on the Ring of Fire, Indonesia faces multiple disaster risks.',
        whyItMatters: 'Disaster preparedness saves lives.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 70, description: 'support disaster preparedness' },
          { amount: 190, description: 'help build resilient communities' }
        ],
      },
    },
  },

  // ==========================================
  // LATIN AMERICA - Climate focus, with development needs in marginalized areas
  // ==========================================
  MEX: {
    id: 'MEX',
    name: 'Mexico',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '10M people', source: 'WHO 2023' },
          secondary: { value: '~3,500', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'Indigenous and rural communities in southern states face persistent water access challenges.',
        whyItMatters: 'Universal water access supports equity and health.',
        impactExamples: [
          { amount: 20, description: 'provide water filters' },
          { amount: 55, description: 'support community water systems' },
          { amount: 150, description: 'help extend infrastructure to remote areas' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '1.8M children', source: 'UNESCO 2023' },
          secondary: { value: '68%', source: 'World Bank' },
          tertiary: { value: '4% gap', source: 'UNICEF' },
        },
        description: 'Indigenous communities and migrant children face educational barriers.',
        whyItMatters: 'Inclusive education builds stronger communities.',
        impactExamples: [
          { amount: 20, description: 'provide school supplies' },
          { amount: 50, description: 'support bilingual education' },
          { amount: 140, description: 'help improve rural schools' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '15M people', source: 'OCHA 2023' },
          secondary: { value: 'Drought & hurricanes', source: 'CONAGUA' },
          tertiary: { value: 'Coastal erosion', source: 'SEMARNAT' },
        },
        description: 'Northern regions face severe drought while coasts face hurricane risks.',
        whyItMatters: 'Climate adaptation protects vulnerable communities.',
        impactExamples: [
          { amount: 25, description: 'support water conservation' },
          { amount: 65, description: 'provide drought-resistant crops' },
          { amount: 180, description: 'fund coastal protection' }
        ],
      },
    },
  },
  
  BRA: {
    id: 'BRA',
    name: 'Brazil',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '12M people', source: 'WHO 2023' },
          secondary: { value: '~4,000', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'The semi-arid northeast and remote Amazon communities face water access challenges.',
        whyItMatters: 'Water access in challenging regions supports resilience.',
        impactExamples: [
          { amount: 20, description: 'provide water storage' },
          { amount: 55, description: 'support rainwater harvesting' },
          { amount: 160, description: 'help build community cisterns' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '2.5M children', source: 'UNESCO 2023' },
          secondary: { value: '70%', source: 'World Bank' },
          tertiary: { value: '5% gap', source: 'UNICEF' },
        },
        description: 'Rural and favela communities face educational quality gaps.',
        whyItMatters: 'Education equity builds opportunity for all.',
        impactExamples: [
          { amount: 20, description: 'provide learning materials' },
          { amount: 50, description: 'support after-school programs' },
          { amount: 140, description: 'help improve community schools' }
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
        whyItMatters: 'Protecting the Amazon benefits everyone on Earth.',
        impactExamples: [
          { amount: 25, description: 'protect one acre of rainforest' },
          { amount: 70, description: 'support indigenous land defenders' },
          { amount: 200, description: 'fund rainforest restoration' }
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
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 70, description: 'support shelter' },
          { amount: 180, description: 'help communities rebuild' }
        ],
      },
    },
  },
  
  COL: {
    id: 'COL',
    name: 'Colombia',
    causeData: {
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M people', source: 'OCHA 2023' },
          secondary: { value: 'Amazon deforestation', source: 'IDEAM' },
          tertiary: { value: 'Flooding & landslides', source: 'OCHA' },
        },
        description: 'Deforestation in the Colombian Amazon accelerates. Communities face climate impacts.',
        whyItMatters: 'Protecting forests safeguards communities and climate.',
        impactExamples: [
          { amount: 25, description: 'protect rainforest' },
          { amount: 65, description: 'support conservation' },
          { amount: 175, description: 'fund restoration projects' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '4M people', source: 'OCHA 2023' },
          secondary: { value: '2M Venezuelan refugees', source: 'UNHCR' },
          tertiary: { value: 'Internal displacement', source: 'OCHA' },
        },
        description: 'Colombia hosts millions of Venezuelan refugees while addressing internal challenges.',
        whyItMatters: 'Supporting refugees builds regional stability.',
        impactExamples: [
          { amount: 25, description: 'provide supplies for refugees' },
          { amount: 70, description: 'support refugee livelihoods' },
          { amount: 180, description: 'help integration programs' }
        ],
      },
    },
  },
  
  PER: {
    id: 'PER',
    name: 'Peru',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '3M people', source: 'WHO 2023' },
          secondary: { value: '~1,500', source: 'UNICEF 2022' },
          tertiary: { value: '<1 hour daily', source: 'WaterAid' },
        },
        description: 'High Andes and Amazon communities face water access challenges due to geography and climate.',
        whyItMatters: 'Reaching remote mountain and jungle communities ensures equity.',
        impactExamples: [
          { amount: 20, description: 'provide water filters' },
          { amount: 55, description: 'support community water systems' },
          { amount: 150, description: 'help build mountain water infrastructure' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '800K children', source: 'UNESCO 2023' },
          secondary: { value: '72%', source: 'World Bank' },
          tertiary: { value: '4% gap', source: 'UNICEF' },
        },
        description: 'Rural and indigenous communities in the Andes and Amazon face educational barriers.',
        whyItMatters: 'Bilingual and culturally appropriate education strengthens communities.',
        impactExamples: [
          { amount: 20, description: 'provide school supplies' },
          { amount: 50, description: 'support bilingual education' },
          { amount: 140, description: 'help improve rural schools' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '8M people', source: 'OCHA 2023' },
          secondary: { value: 'Glacial melt crisis', source: 'SENAMHI' },
          tertiary: { value: 'Amazon deforestation', source: 'MINAM' },
        },
        description: 'Andean glaciers are melting rapidly, threatening water supplies. Amazon deforestation accelerates.',
        whyItMatters: 'Protecting Peru\'s ecosystems safeguards global climate and local communities.',
        impactExamples: [
          { amount: 25, description: 'protect Amazon rainforest' },
          { amount: 70, description: 'support indigenous land rights' },
          { amount: 200, description: 'fund glacier monitoring and adaptation' }
        ],
      },
    },
  },
  
  ARG: {
    id: 'ARG',
    name: 'Argentina',
    causeData: {
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M at risk', source: 'OCHA 2023' },
          secondary: { value: 'Severe drought', source: 'INTA' },
          tertiary: { value: 'Flooding & fires', source: 'OCHA' },
        },
        description: 'Record droughts affect agriculture. Wetlands face fire threats.',
        whyItMatters: 'Climate adaptation protects vital agricultural regions.',
        impactExamples: [
          { amount: 25, description: 'support drought resilience' },
          { amount: 65, description: 'protect wetland ecosystems' },
          { amount: 175, description: 'fund sustainable agriculture' }
        ],
      },
    },
  },
  
  CHL: {
    id: 'CHL',
    name: 'Chile',
    causeData: {
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M at risk', source: 'OCHA 2023' },
          secondary: { value: 'Mega-drought', source: 'MMA' },
          tertiary: { value: 'Wildfires increasing', source: 'CONAF' },
        },
        description: 'Longest drought in recorded history affects central Chile. Wildfires threaten communities.',
        whyItMatters: 'Climate adaptation protects communities and ecosystems.',
        impactExamples: [
          { amount: 25, description: 'support water conservation' },
          { amount: 70, description: 'restore native forests' },
          { amount: 190, description: 'fund fire prevention programs' }
        ],
      },
    },
  },
  
  ECU: {
    id: 'ECU',
    name: 'Ecuador',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '2M people', source: 'WHO 2023' },
          secondary: { value: '~1,200', source: 'UNICEF 2022' },
          tertiary: { value: '<1 hour daily', source: 'WaterAid' },
        },
        description: 'Amazon and Andes communities face water access challenges.',
        whyItMatters: 'Reaching remote communities ensures no one is left behind.',
        impactExamples: [
          { amount: 20, description: 'provide water filters' },
          { amount: 50, description: 'support community water systems' },
          { amount: 140, description: 'help build rural water infrastructure' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '4M people', source: 'OCHA 2023' },
          secondary: { value: 'Amazon deforestation', source: 'MAE' },
          tertiary: { value: 'Glacial retreat', source: 'INAMHI' },
        },
        description: 'Amazon deforestation and glacial melt threaten ecosystems and communities.',
        whyItMatters: 'Protecting Ecuador\'s biodiversity benefits the planet.',
        impactExamples: [
          { amount: 25, description: 'protect rainforest' },
          { amount: 65, description: 'support indigenous conservation' },
          { amount: 170, description: 'fund restoration projects' }
        ],
      },
    },
  },
  
  BOL: {
    id: 'BOL',
    name: 'Bolivia',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '2.5M people', source: 'WHO 2023' },
          secondary: { value: '~1,800', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'Rural highland and Amazon communities face water access challenges.',
        whyItMatters: 'Water access supports development in challenging geographies.',
        impactExamples: [
          { amount: 20, description: 'provide water access' },
          { amount: 55, description: 'support community systems' },
          { amount: 150, description: 'help build rural infrastructure' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '500K children', source: 'UNESCO 2023' },
          secondary: { value: '68%', source: 'World Bank' },
          tertiary: { value: '5% gap', source: 'UNICEF' },
        },
        description: 'Rural and indigenous communities face educational gaps.',
        whyItMatters: 'Culturally appropriate education strengthens communities.',
        impactExamples: [
          { amount: 20, description: 'provide school supplies' },
          { amount: 50, description: 'support bilingual programs' },
          { amount: 140, description: 'help improve rural schools' }
        ],
      },
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '4M people', source: 'OCHA 2023' },
          secondary: { value: 'Glacial collapse', source: 'SENAMHI' },
          tertiary: { value: 'Amazon fires', source: 'OCHA' },
        },
        description: 'Glaciers are disappearing, threatening water supplies. Amazon fires affect ecosystems.',
        whyItMatters: 'Climate action protects vulnerable highland and lowland communities.',
        impactExamples: [
          { amount: 25, description: 'support climate adaptation' },
          { amount: 70, description: 'protect Amazon forest' },
          { amount: 190, description: 'fund community resilience' }
        ],
      },
    },
  },
  
  GTM: {
    id: 'GTM',
    name: 'Guatemala',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '2M people', source: 'WHO 2023' },
          secondary: { value: '~2,500', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'Indigenous highland communities face water access challenges.',
        whyItMatters: 'Water access supports health and development.',
        impactExamples: [
          { amount: 20, description: 'provide water filters' },
          { amount: 50, description: 'support community water' },
          { amount: 140, description: 'help build infrastructure' }
        ],
      },
      education: {
        needLevel: 'low',
        stats: {
          primary: { value: '800K children', source: 'UNESCO 2023' },
          secondary: { value: '65%', source: 'World Bank' },
          tertiary: { value: '6% gap', source: 'UNICEF' },
        },
        description: 'Indigenous and rural children face educational barriers.',
        whyItMatters: 'Education equity strengthens communities.',
        impactExamples: [
          { amount: 20, description: 'provide school supplies' },
          { amount: 50, description: 'support bilingual education' },
          { amount: 140, description: 'help improve schools' }
        ],
      },
      hunger: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '4M people', source: 'WFP 2023' },
          secondary: { value: '1M children', source: 'UNICEF' },
          tertiary: { value: '2+ meals/week', source: 'WFP' },
        },
        description: 'The Dry Corridor faces chronic food insecurity, worsened by climate change.',
        whyItMatters: 'Food security prevents migration and builds resilience.',
        impactExamples: [
          { amount: 25, description: 'provide food assistance' },
          { amount: 60, description: 'supply nutrition supplements' },
          { amount: 160, description: 'support sustainable farming' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M people', source: 'OCHA 2023' },
          secondary: { value: 'Dry Corridor drought', source: 'OCHA' },
          tertiary: { value: 'Storm impacts', source: 'OCHA' },
        },
        description: 'The Dry Corridor faces worsening droughts. Storms and flooding affect communities.',
        whyItMatters: 'Climate adaptation protects vulnerable communities.',
        impactExamples: [
          { amount: 25, description: 'support drought resilience' },
          { amount: 65, description: 'provide climate-smart agriculture' },
          { amount: 170, description: 'fund community adaptation' }
        ],
      },
    },
  },
  
  HND: {
    id: 'HND',
    name: 'Honduras',
    causeData: {
      water: {
        needLevel: 'low',
        stats: {
          primary: { value: '1.5M people', source: 'WHO 2023' },
          secondary: { value: '~1,800', source: 'UNICEF 2022' },
          tertiary: { value: '1 hour daily', source: 'WaterAid' },
        },
        description: 'Rural communities face water access challenges.',
        whyItMatters: 'Water access supports community development.',
        impactExamples: [
          { amount: 20, description: 'provide water access' },
          { amount: 50, description: 'support community systems' },
          { amount: 140, description: 'help build infrastructure' }
        ],
      },
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '3M people', source: 'OCHA 2023' },
          secondary: { value: 'Hurricane impacts', source: 'COPECO' },
          tertiary: { value: 'Dry Corridor drought', source: 'OCHA' },
        },
        description: 'Hurricanes cause devastating damage. The Dry Corridor faces chronic drought.',
        whyItMatters: 'Climate resilience protects vulnerable communities.',
        impactExamples: [
          { amount: 25, description: 'support hurricane preparedness' },
          { amount: 65, description: 'build resilient communities' },
          { amount: 170, description: 'fund climate adaptation' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '2M people', source: 'OCHA 2023' },
          secondary: { value: 'Hurricane recovery', source: 'OCHA' },
          tertiary: { value: 'Displacement', source: 'OCHA' },
        },
        description: 'Recovery from hurricanes Eta and Iota continues.',
        whyItMatters: 'Disaster recovery supports community resilience.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 70, description: 'support shelter' },
          { amount: 180, description: 'help rebuild communities' }
        ],
      },
    },
  },

  // ==========================================
  // DEVELOPED NATIONS - Climate focus only
  // ==========================================
  USA: {
    id: 'USA',
    name: 'United States',
    causeData: {
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '40M at risk', source: 'FEMA 2023' },
          secondary: { value: 'Record wildfires & hurricanes', source: 'NOAA' },
          tertiary: { value: 'Rising sea levels', source: 'IPCC' },
        },
        description: 'Extreme weather events are increasing. Vulnerable communities bear the brunt of climate impacts.',
        whyItMatters: 'Climate action protects communities and reduces global emissions.',
        impactExamples: [
          { amount: 30, description: 'plant trees in urban heat islands' },
          { amount: 75, description: 'support renewable energy for low-income homes' },
          { amount: 200, description: 'fund community resilience projects' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '10M affected annually', source: 'FEMA' },
          secondary: { value: 'Major disasters declared', source: 'FEMA' },
          tertiary: { value: 'Climate-driven events', source: 'NOAA' },
        },
        description: 'Hurricanes, wildfires, and extreme weather create recurring emergencies.',
        whyItMatters: 'Disaster response and resilience save lives.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies' },
          { amount: 80, description: 'support disaster relief' },
          { amount: 220, description: 'fund community rebuilding' }
        ],
      },
    },
  },
  
  AUS: {
    id: 'AUS',
    name: 'Australia',
    causeData: {
      climate: {
        needLevel: 'high',
        stats: {
          primary: { value: '15M affected', source: 'CSIRO 2023' },
          secondary: { value: 'Record bushfires & floods', source: 'BOM' },
          tertiary: { value: 'Great Barrier Reef bleaching', source: 'AIMS' },
        },
        description: 'Extreme bushfires and flooding affect millions. Iconic ecosystems are under threat.',
        whyItMatters: 'Climate action protects unique biodiversity and communities.',
        impactExamples: [
          { amount: 25, description: 'plant native trees' },
          { amount: 70, description: 'protect coral reefs' },
          { amount: 200, description: 'support bushfire recovery' }
        ],
      },
      emergency: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M affected annually', source: 'BOM' },
          secondary: { value: 'Major fire seasons', source: 'AFAC' },
          tertiary: { value: 'Flooding events', source: 'BOM' },
        },
        description: 'Bushfires and floods create recurring emergencies.',
        whyItMatters: 'Community resilience saves lives.',
        impactExamples: [
          { amount: 30, description: 'provide emergency supplies' },
          { amount: 75, description: 'support disaster recovery' },
          { amount: 200, description: 'help rebuild communities' }
        ],
      },
    },
  },
  
  DEU: {
    id: 'DEU',
    name: 'Germany',
    causeData: {
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '5M at risk', source: 'UBA 2023' },
          secondary: { value: 'Extreme flooding', source: 'DWD' },
          tertiary: { value: 'Heat waves increasing', source: 'UBA' },
        },
        description: 'Climate change brings unprecedented flooding and heat waves.',
        whyItMatters: 'Climate adaptation protects communities from extreme weather.',
        impactExamples: [
          { amount: 25, description: 'restore wetlands for flood control' },
          { amount: 65, description: 'support urban greening' },
          { amount: 180, description: 'fund climate adaptation projects' }
        ],
      },
    },
  },
  
  CAN: {
    id: 'CAN',
    name: 'Canada',
    causeData: {
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '8M at risk', source: 'NRCan 2023' },
          secondary: { value: 'Record wildfires', source: 'NRCan' },
          tertiary: { value: 'Arctic warming', source: 'ECCC' },
        },
        description: 'Canada\'s boreal forests face unprecedented fires. Arctic communities see rapid warming.',
        whyItMatters: 'Protecting boreal and Arctic regions benefits the global climate.',
        impactExamples: [
          { amount: 25, description: 'plant trees for reforestation' },
          { amount: 70, description: 'support Indigenous climate monitoring' },
          { amount: 200, description: 'fund fire prevention and recovery' }
        ],
      },
    },
  },
  
  GBR: {
    id: 'GBR',
    name: 'United Kingdom',
    causeData: {
      climate: {
        needLevel: 'moderate',
        stats: {
          primary: { value: '4M at flood risk', source: 'EA 2023' },
          secondary: { value: 'Heat records broken', source: 'Met Office' },
          tertiary: { value: 'Coastal erosion', source: 'EA' },
        },
        description: 'Flooding, heat waves, and coastal erosion affect communities.',
        whyItMatters: 'Climate adaptation protects infrastructure and lives.',
        impactExamples: [
          { amount: 25, description: 'restore peatlands' },
          { amount: 65, description: 'support natural flood management' },
          { amount: 180, description: 'fund coastal protection' }
        ],
      },
    },
  },

  // ==========================================
  // SMALL ISLAND NATIONS - Existential climate threat
  // ==========================================
  FJI: {
    id: 'FJI',
    name: 'Fiji',
    causeData: {
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '900K people', source: 'OCHA 2023' },
          secondary: { value: 'Rising sea levels', source: 'IPCC' },
          tertiary: { value: 'Intensifying cyclones', source: 'OCHA' },
        },
        description: 'Rising seas threaten entire communities. Some villages have already relocated.',
        whyItMatters: 'Climate action is existential for small island nations.',
        impactExamples: [
          { amount: 25, description: 'plant mangroves for coastal protection' },
          { amount: 70, description: 'support community relocation planning' },
          { amount: 200, description: 'build climate-resilient infrastructure' }
        ],
      },
      emergency: {
        needLevel: 'high',
        stats: {
          primary: { value: '200K affected', source: 'OCHA 2023' },
          secondary: { value: 'Cyclone impacts', source: 'OCHA' },
          tertiary: { value: 'Flooding', source: 'OCHA' },
        },
        description: 'Cyclones create recurring emergencies affecting entire island communities.',
        whyItMatters: 'Disaster response saves lives on vulnerable islands.',
        impactExamples: [
          { amount: 25, description: 'provide emergency supplies' },
          { amount: 70, description: 'rebuild after cyclones' },
          { amount: 180, description: 'support community recovery' }
        ],
      },
    },
  },
  
  MDV: {
    id: 'MDV',
    name: 'Maldives',
    causeData: {
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '550K people', source: 'OCHA 2023' },
          secondary: { value: 'Sea level rise', source: 'IPCC' },
          tertiary: { value: 'Coral bleaching', source: 'IUCN' },
        },
        description: 'The lowest-lying nation on Earth. Existential threat from rising seas.',
        whyItMatters: 'The Maldives is the frontline of the climate crisis.',
        impactExamples: [
          { amount: 30, description: 'restore coral reefs' },
          { amount: 80, description: 'support coastal protection' },
          { amount: 250, description: 'fund adaptation infrastructure' }
        ],
      },
    },
  },
  
  TUV: {
    id: 'TUV',
    name: 'Tuvalu',
    causeData: {
      climate: {
        needLevel: 'critical',
        stats: {
          primary: { value: '12K people', source: 'OCHA 2023' },
          secondary: { value: '2m above sea level', source: 'IPCC' },
          tertiary: { value: 'Land loss', source: 'IPCC' },
        },
        description: 'One of the world\'s most vulnerable nations. Faces loss of entire territory.',
        whyItMatters: 'Tuvalu represents the human face of climate change.',
        impactExamples: [
          { amount: 25, description: 'support coastal protection' },
          { amount: 70, description: 'fund freshwater preservation' },
          { amount: 200, description: 'support climate justice advocacy' }
        ],
      },
    },
  },
};

export const countryList = Object.values(countries);
