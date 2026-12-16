export interface ServiceDetail {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  badgeBg: string;
  iconBg: string;
  bulletColor: string;
  iconName: "Brain" | "MessageCircle" | "Activity" | "Smile" | "Compass" | "ShieldCheck";
  image: string;
  heroImage: string;
  shortDescription: string;
  overviewBadge?: string;
  overviewHeading?: string;
  overviewHighlightsTitle?: string;
  overviewParagraphs: string[];
  ageGroup: string;
  sessionFormat: string;
  duration: string;
  clinicalLead: string;
  features: string[];
  whoNeedsThis: {
    subtitle: string;
    signs: string[];
  };
  keyBenefits: {
    title: string;
    description: string;
  }[];
  clinicalProcess: {
    stepNumber: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  "aba-therapy": {
    id: "aba-therapy",
    title: "ABA Therapy (Applied Behavior Analysis)",
    tagline: "Evidence-based Applied Behavior Analysis for autism & developmental goals.",
    badge: "OAP Covered",
    badgeBg: "bg-blue-600",
    iconBg: "bg-blue-600",
    bulletColor: "text-blue-600",
    iconName: "Brain",
    image: "/hero_child_therapy.jpg",
    heroImage: "/hero_child_therapy.jpg",
    shortDescription:
      "Client-centered Applied Behaviour Analysis (ABA) using research-based methods to target communication, self-help, play, and social goals for ages 2 years to 14 years.",
    overviewParagraphs: [
      "Applied Behaviour Analysis (ABA) is a scientific, client-centered approach to understanding behaviour and building meaningful skills. At Radiant Autism Center, our ABA programs target each client's individual goals across verbal communication, self-help, play, academics, and social skills.",
      "We utilize positive reinforcement and motivating, structured activities to support steady growth safely and ethically. All ABA programs are supervised by a Registered Behaviour Analyst (RBA, Ontario) to ensure clinical quality and individualized progress.",
      "We support clients with ASD and other developmental needs aged 2 years to 14 years through 1:1 and small group sessions, welcoming funded (OAP / private insurance) and out-of-pocket clients."
    ],
    ageGroup: "2 Years to 14 Years",
    sessionFormat: "1:1 & Small Group Individualized Sessions",
    duration: "Based on Program Selection",
    clinicalLead: "Jesenia Duran, RBA (Registered Behaviour Analyst, Ontario)",
    features: ["Ages 2 Years to 14 Years", "Registered Behaviour Analyst", "Client-Centered Goals"],
    whoNeedsThis: {
      subtitle: "Key developmental and behavioral areas supported in ABA:",
      signs: [
        "Delays in speech, verbal communication, or expressing wants/needs",
        "Difficulty with self-help skills like dressing, feeding, and toilet training",
        "Challenging behaviors at home or school needing structured reinforcement",
        "Challenges in turn-taking, interactive play, or social interaction",
        "Need for data-driven, individualized skill acquisition goals"
      ]
    },
    keyBenefits: [
      {
        title: "Verbal & Communication Growth",
        description: "Building functional language, speech, and alternative communication tools."
      },
      {
        title: "Positive Behavior Reinforcement",
        description: "Using motivation and play to build constructive, positive behavioral habits."
      },
      {
        title: "Self-Help & Academic Skills",
        description: "Empowering children with daily self-care, focus, and classroom readiness."
      },
      {
        title: "OAP Funding Covered",
        description: "100% eligible for Ontario Autism Program (OAP) funding support."
      }
    ],
    clinicalProcess: [
      {
        stepNumber: "01",
        title: "Initial Intake & Assessment",
        description: "Evaluating current skill levels, motivation factors, and communication baseline."
      },
      {
        stepNumber: "02",
        title: "Individualized Goal Setting",
        description: "Formulating targeted, socially significant goals across play, verbal, and life skills."
      },
      {
        stepNumber: "03",
        title: "Active Clinical Sessions",
        description: "Engaging 1:1 sessions utilizing natural environment teaching and play-based reinforcement."
      },
      {
        stepNumber: "04",
        title: "Progress Tracking & Parent Review",
        description: "Continuous data collection and regular RBA supervisory parent progress meetings."
      }
    ],
    faqs: [
      {
        question: "What age group is eligible for ABA/IBI therapy?",
        answer: "We support neurodivergent individuals (Autism, ADHD, ADD, ID) from 2 years old up to 20 years old."
      },
      {
        question: "Is ABA Therapy covered by OAP funding?",
        answer: "Yes, all our ABA/IBI therapy services are covered under Ontario Autism Program (OAP) funding."
      }
    ]
  },

  "speech-therapy": {
    id: "speech-therapy",
    title: "Speech and Language Service (SLP)",
    tagline: "Fun, effective speech & language therapy combining SLP expertise with ABA practices.",
    badge: "Communication Care",
    badgeBg: "bg-teal-600",
    iconBg: "bg-teal-600",
    bulletColor: "text-teal-600",
    iconName: "MessageCircle",
    image: "/hero_speech_therapy.jpg",
    heroImage: "/hero_speech_therapy.jpg",
    shortDescription:
      "Trusted standardized assessments and individualized treatment combining Speech-Language Pathology (SLP) and ABA practices to make communication fun and effective.",
    overviewParagraphs: [
      "Our Speech and Language Service (SLP) program supports clients ages 2–14 in developing stronger communication skills through individualized, client-centered care.",
      "Using evidence-based approaches coordinated with ABA practices, sessions focus on each client's unique communication needs and goals—supporting speech clarity, language development, fluency, and Alternative and Augmentative Communication (AAC).",
      "Our team works closely with families and other service providers when needed to support consistent communication across home, school, and community settings.",
      "We welcome OAP-funded families, privately insured clients (please check with your provider), and out-of-pocket clients."
    ],
    ageGroup: "2 Years to 14 Years",
    sessionFormat: "1:1 Clinical Speech & AAC Therapy",
    duration: "45 to 60 Min Sessions",
    clinicalLead: "Speech & Language Therapy Team (SLP)",
    features: ["Speech & Language Team", "Language & Articulation Skills", "Combined SLP + ABA Methods"],
    whoNeedsThis: {
      subtitle: "Supporting meaningful communication skills through individualized care:",
      signs: [
        "Building clear speech sounds, pronunciation, and expressive vocabulary",
        "Strengthening language comprehension and following spoken instructions",
        "Supporting Alternative and Augmentative Communication (AAC) strategies",
        "Addressing speech fluency and oral-motor coordination goals",
        "Developing social conversation, turn-taking, and functional communication"
      ]
    },
    keyBenefits: [
      {
        title: "Clear Articulation & Speech",
        description: "Enhancing pronunciation, sound clarity, and verbal confidence."
      },
      {
        title: "Expressive & Receptive Language",
        description: "Expanding vocabulary, sentence building, and comprehension skills."
      },
      {
        title: "Combined SLP + ABA Synergy",
        description: "Leveraging behavioral reinforcement to accelerate communication milestones."
      },
      {
        title: "OAP Funding Covered",
        description: "Covered under Ontario Autism Program (OAP) funding."
      }
    ],
    clinicalProcess: [
      {
        stepNumber: "01",
        title: "Standardized SLP Assessment",
        description: "Conducting clinical evaluation to identify specific speech, language, or articulation needs."
      },
      {
        stepNumber: "02",
        title: "Customized Therapy Plan",
        description: "Designing play-infused speech exercises tailored to your child's communication level."
      },
      {
        stepNumber: "03",
        title: "Interactive Therapy Sessions",
        description: "Engaging in 1:1 sessions using toys, games, and speech tools for natural learning."
      },
      {
        stepNumber: "04",
        title: "Home Carryover Guidance",
        description: "Providing parents with practical speech exercises to practice at home every day."
      }
    ],
    faqs: [
      {
        question: "Who leads the Speech Therapy sessions?",
        answer: "Sessions are led by our Registered Speech and Language Pathologist (SLP), April Adebayo."
      },
      {
        question: "Is Speech Therapy covered by OAP funding?",
        answer: "Yes, our Speech Therapy services are fully covered under OAP funding."
      }
    ]
  },

  "occupational-therapy": {
    id: "occupational-therapy",
    title: "Occupational Therapy (OT)",
    tagline: "Building fine and gross motor skills, sensory regulation, and daily living independence.",
    badge: "Motor & Sensory",
    badgeBg: "bg-indigo-600",
    iconBg: "bg-indigo-600",
    bulletColor: "text-indigo-600",
    iconName: "Activity",
    image: "/gallery_sensory_gym.jpg",
    heroImage: "/gallery_sensory_gym.jpg",
    shortDescription:
      "Tailored occupational therapy focusing on fine & gross motor skills, sensory regulation, core strength, handwriting, and building essential daily living independence.",
    overviewParagraphs: [
      "After a comprehensive assessment, our Registered Occupational Therapist, Saghar Baqizada, tailors services to help your child build essential life skills.",
      "We focus on developing fine motor and gross motor skills, enhancing sensory regulation, strengthening core muscles, and fostering independence in daily activities. Through play-based and evidence-based strategies, we create a supportive environment where your child can thrive.",
      "Whether it's improving handwriting, coordination, or self-care routines, we are here to support every step of their journey. Our goal is to empower children with the tools they need to navigate their world with confidence. (Covered with OAP funding)."
    ],
    ageGroup: "Children & Youth",
    sessionFormat: "1:1 Sensory Gym & OT Clinical Sessions",
    duration: "45 to 60 Min Sessions",
    clinicalLead: "Saghar Baqizada (Registered Occupational Therapist)",
    features: ["Registered OT Lead", "Sensory Regulation", "Fine & Gross Motor Skills"],
    whoNeedsThis: {
      subtitle: "Occupational Therapy is recommended if your child demonstrates:",
      signs: [
        "Sensory processing sensitivities (overwhelmed by noise, textures, lights)",
        "Difficulty with fine motor skills like holding a pencil, cutting, or buttoning",
        "Gross motor challenges with balance, jumping, catching, or core strength",
        "Trouble staying calm and self-regulating during emotional meltdowns",
        "Delays in mastering independent self-care routines (eating, dressing)"
      ]
    },
    keyBenefits: [
      {
        title: "Sensory Gym Training",
        description: "Utilizing specialized equipment to help children process sensory inputs comfortably."
      },
      {
        title: "Fine & Gross Motor Mastery",
        description: "Building hand strength, writing precision, balance, and physical coordination."
      },
      {
        title: "Independent Daily Routines",
        description: "Fostering confidence in self-dressing, hygiene, and daily task management."
      },
      {
        title: "OAP Funding Covered",
        description: "Covered under Ontario Autism Program (OAP) funding."
      }
    ],
    clinicalProcess: [
      {
        stepNumber: "01",
        title: "Comprehensive OT Assessment",
        description: "Evaluating motor coordination, sensory processing profile, and daily living skills."
      },
      {
        stepNumber: "02",
        title: "Sensory & Motor Roadmap",
        description: "Crafting an individualized plan incorporating sensory integration and motor goals."
      },
      {
        stepNumber: "03",
        title: "Sensory Gym & Play Sessions",
        description: "Executing fun, movement-filled sessions in our state-of-the-art indoor sensory gym."
      },
      {
        stepNumber: "04",
        title: "Home & School Integration",
        description: "Equipping parents and teachers with sensory strategies for home and classroom success."
      }
    ],
    faqs: [
      {
        question: "Who leads the Occupational Therapy program?",
        answer: "Our Occupational Therapy program is led by Registered Occupational Therapist Saghar Baqizada."
      },
      {
        question: "Is Occupational Therapy covered by OAP?",
        answer: "Yes, all Occupational Therapy services are covered with OAP funding."
      }
    ]
  },

  "life-skills": {
    id: "life-skills",
    title: "Life Skills & Group Programs",
    tagline: "Small social groups, community engagement, and practical daily life skills for ages 2–14.",
    badge: "Ages 2–14 & Groups",
    badgeBg: "bg-purple-600",
    iconBg: "bg-purple-600",
    bulletColor: "text-purple-600",
    iconName: "Compass",
    image: "/gallery_group_play.jpg",
    heroImage: "/gallery_group_play.jpg",
    shortDescription:
      "Level-based small groups and community engagement for ages 2–14, building everyday independence in meal preparation, cooking, laundry, locks, money skills, and public transit.",
    overviewParagraphs: [
      "Our Life Skills & Group Programs help clients aged 2 to 14 build practical everyday independence through structured, supportive instruction tailored to each participant's current skill level.",
      "Participants practice essential daily routines including meal preparation, basic cooking, doing laundry, safely opening and closing locks, understanding numbers and handling money, and taking public transit with confidence.",
      "Small group sessions and guided community engagement activities give learners real-world opportunities to practice social communication, teamwork, and everyday problem solving alongside compatible peers.",
      "All group placements are organized by developmental and functional level rather than strict age, and both funded (OAP / private insurance) and out-of-pocket clients are welcome."
    ],
    ageGroup: "Ages 2 to 14",
    sessionFormat: "Small Group & Community Engagement",
    duration: "Based on Program Selection",
    clinicalLead: "RBA & Senior Behaviour Technician Team",
    features: [
      "Ages 2–14 Small Group Focus",
      "Community Engagement",
      "Cooking, Laundry & Transit Skills"
    ],
    whoNeedsThis: {
      subtitle: "Key everyday independence and social skills covered in this program:",
      signs: [
        "Meal preparation, safe kitchen routines, and basic cooking skills",
        "Household tasks including sorting, washing, and folding laundry",
        "Using locks and keys safely along with personal organization routines",
        "Understanding numbers, making purchases, and practical money handling",
        "Public bus navigation, safety awareness, and community engagement",
        "Small group communication, turn-taking, and confidence with peers"
      ]
    },
    keyBenefits: [
      {
        title: "Practical Home Independence",
        description: "Hands-on practice with cooking, meal prep, laundry, locks, and everyday routines."
      },
      {
        title: "Community Engagement & Transit",
        description: "Building real-world confidence with public transit, errands, and community skills."
      },
      {
        title: "Money & Functional Numeracy",
        description: "Learning practical number awareness, budgeting basics, and everyday transactions."
      },
      {
        title: "OAP & Flexible Access",
        description: "Available for OAP funded, privately insured, and out-of-pocket clients."
      }
    ],
    clinicalProcess: [
      {
        stepNumber: "01",
        title: "Functional Skill Intake",
        description: "Reviewing current independence skills, comfort level, and communication goals."
      },
      {
        stepNumber: "02",
        title: "Level-Based Small Group Match",
        description: "Placing each client into a small group aligned with their abilities and goals."
      },
      {
        stepNumber: "03",
        title: "Hands-On Skills & Community Practice",
        description: "Guided instruction in cooking, laundry, money skills, locks, and transit."
      },
      {
        stepNumber: "04",
        title: "Everyday Independence Growth",
        description: "Reinforcing practical habits across home, school, and community environments."
      }
    ],
    faqs: [
      {
        question: "What practical skills are covered in Life Skills & Group Programs?",
        answer: "Sessions focus on everyday independence for ages 2 to 14, including meal preparation, basic cooking, laundry, opening and closing locks, money and number awareness, public transit skills, and small group social interaction."
      },
      {
        question: "How are small groups organized?",
        answer: "Participants are grouped by current skill level and learning goals rather than solely by age, allowing everyone to progress comfortably."
      }
    ]
  }
};
