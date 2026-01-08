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

export interface CountryData {
  id: string;
  name: string;
  causeData: Record<CauseId, {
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
  }>;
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
          name: 'Chioma, 16',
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
          name: 'Abdul, 12',
          text: 'When conflict closed our school, I thought my education was over. Now I learn under a tree with other displaced children. We share one textbook between five of us.'
        },
        impactExamples: [
          { amount: 25, description: 'provide textbooks for 5 students' },
          { amount: 80, description: 'support a temporary learning space for one month' },
          { amount: 250, description: 'help establish a safe learning center for displaced children' }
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
          name: 'Priya, 13',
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
          name: 'Ravi, 10',
          text: 'There are 60 students in my class and one teacher. I sit at the back and cannot always hear. But I love mathematics—numbers make sense to me.'
        },
        impactExamples: [
          { amount: 20, description: 'provide learning materials for 4 students' },
          { amount: 50, description: 'support after-school tutoring for a month' },
          { amount: 150, description: 'help train a teaching assistant' }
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
          name: 'Esther, 15',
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
          name: 'Jean-Pierre, 11',
          text: 'I have never been to a real school. We learn reading under a tree when it is safe. My teacher says knowledge is something no one can take from me.'
        },
        impactExamples: [
          { amount: 35, description: 'provide school supplies and a uniform for a displaced child' },
          { amount: 100, description: 'support a community teacher for one month' },
          { amount: 300, description: 'help build a temporary learning shelter' }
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
          name: 'Fatima, 12',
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
          name: 'Zahra, 14',
          text: 'When they closed the schools for girls, my mother started teaching us at home in secret. I miss my friends, but I will not give up on learning.'
        },
        impactExamples: [
          { amount: 40, description: 'provide educational materials for secret home schooling' },
          { amount: 100, description: 'support an underground girls\' learning circle for a month' },
          { amount: 350, description: 'help train a community educator to teach girls safely' }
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
          name: 'Ahmed, 9',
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
          name: 'Maryam, 11',
          text: 'My school was hit by a bomb. Now we meet in different houses each week. Our teacher has not been paid in months, but she still comes to teach us.'
        },
        impactExamples: [
          { amount: 35, description: 'help pay a teacher\'s salary for one week' },
          { amount: 90, description: 'provide learning supplies for a makeshift classroom' },
          { amount: 250, description: 'support a safe learning space for one month' }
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
          name: 'Marie, 13',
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
          name: 'Jean, 10',
          text: 'We have not had school for three months because of the gangs. My parents are too scared to let me walk there. I practice writing at home so I do not forget.'
        },
        impactExamples: [
          { amount: 30, description: 'provide home learning materials for a child' },
          { amount: 80, description: 'support radio-based distance learning for a month' },
          { amount: 200, description: 'help establish a safe community learning hub' }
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
          name: 'Grace, 14',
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
          name: 'Peter, 8',
          text: 'I am learning to read! In the camp, there is a tent where teachers come. I walk there every morning. One day I will read books all by myself.'
        },
        impactExamples: [
          { amount: 25, description: 'provide school supplies for a child in a displacement camp' },
          { amount: 70, description: 'support a camp-based teacher for one week' },
          { amount: 200, description: 'help establish a learning tent for 30 children' }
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
      },
    },
  },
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
      },
    },
  },
};

export const countryList = Object.values(countries);
