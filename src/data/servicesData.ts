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
    tagline: "Evidence-based Applied Behavior Analysis for autism and developmental goals.",
    badge: "OAP Covered",
    badgeBg: "bg-blue-600",
    iconBg: "bg-blue-600",
    bulletColor: "text-blue-600",
    iconName: "Brain",
    image: "/hero_child_therapy.jpg",
    heroImage: "/hero_child_therapy.jpg",
    shortDescription:
      "Client-centered Applied Behavior Analysis (ABA) using research-based methods to target communication, self-help, play, and social goals for ages 2 to 14.",
    overviewParagraphs: [
      "Applied Behavior Analysis (ABA) is a scientific, client-centered approach to understanding behavior and building meaningful everyday skills for children ages 2 to 14.",
      "Using positive reinforcement and motivating, structured activities, our programs target verbal communication, self-help, play, academics, and social skills, all supervised by a Registered Behaviour Analyst (RBA, Ontario).",
      "Our team also works with schools, families, and other service providers as needed to support consistent progress across settings.",
      "We welcome OAP-funded families, privately insured clients, and self-pay clients."
    ],
    ageGroup: "2 to 14 years",
    sessionFormat: "One-on-one and small group sessions",
    duration: "Depends on the program selected",
    clinicalLead: "RBA (Registered Behaviour Analyst, Ontario)",
    features: ["Ages 2 to 14", "Registered Behaviour Analyst", "Client-Centered Goals"],
    whoNeedsThis: {
      subtitle: "Supporting meaningful developmental and behavioral goals through individualized care:",
      signs: [
        "Building verbal communication, functional requests, and language skills",
        "Developing self-help skills such as dressing, feeding, and daily routines",
        "Using positive reinforcement strategies for success at home, at school, and in the community",
        "Strengthening turn-taking, interactive play, and social engagement"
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
        description: "Evaluating current skill levels, motivation, and communication baseline."
      },
      {
        stepNumber: "02",
        title: "Individualized Goal Setting",
        description: "Creating targeted, socially meaningful goals across play, verbal, and life skills."
      },
      {
        stepNumber: "03",
        title: "Active Clinical Sessions",
        description: "Engaging one-on-one sessions that use natural environment teaching and play-based reinforcement."
      },
      {
        stepNumber: "04",
        title: "Progress Tracking & Parent Review",
        description: "Ongoing data collection and regular parent progress meetings led by the supervising RBA."
      }
    ],
    faqs: [
      {
        question: "What age group is eligible for ABA/IBI therapy?",
        answer: "We support neurodivergent individuals (Autism, ADHD, ADD, ID) from 2 years old up to 14 years old."
      },
      {
        question: "Is ABA Therapy covered by OAP funding?",
        answer: "Yes, all our ABA/IBI therapy services are covered under Ontario Autism Program (OAP) funding."
      }
    ]
  },

  "speech-therapy": {
    id: "speech-therapy",
    title: "Speech and Language Services (SLP)",
    tagline: "Fun, effective speech and language therapy that combines SLP expertise with ABA practices.",
    badge: "Communication Care",
    badgeBg: "bg-teal-600",
    iconBg: "bg-teal-600",
    bulletColor: "text-teal-600",
    iconName: "MessageCircle",
    image: "/hero_speech_therapy.jpg",
    heroImage: "/hero_speech_therapy.jpg",
    shortDescription:
      "Trusted standardized assessments and individualized treatment that combine Speech-Language Pathology (SLP) and ABA practices to make communication fun and effective.",
    overviewParagraphs: [
      "Our Speech and Language Services (SLP) program helps children ages 2–14 develop stronger communication skills through individualized, client-centered care.",
      "Using evidence-based approaches coordinated with ABA practices, sessions focus on each client's unique communication needs and goals, supporting speech clarity, language development, fluency, and augmentative and alternative communication (AAC).",
      "Our team works closely with families and other service providers as needed to support consistent communication at home, at school, and in the community.",
      "We welcome OAP-funded families, privately insured clients, and self-pay clients."
    ],
    ageGroup: "2 to 14 years",
    sessionFormat: "One-on-one clinical speech and AAC therapy",
    duration: "45- to 60-minute sessions",
    clinicalLead: "Speech and Language Therapy Team (SLP)",
    features: ["Speech & Language Team", "Language & Articulation Skills", "Combined SLP + ABA Methods"],
    whoNeedsThis: {
      subtitle: "Supporting meaningful communication skills through individualized care:",
      signs: [
        "Building clear speech sounds, pronunciation, and expressive vocabulary",
        "Strengthening language comprehension and the ability to follow spoken instructions",
        "Supporting augmentative and alternative communication (AAC) strategies",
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
        description: "A clinical evaluation to identify specific speech, language, or articulation needs."
      },
      {
        stepNumber: "02",
        title: "Customized Therapy Plan",
        description: "Designing play-based speech exercises matched to your child's communication level."
      },
      {
        stepNumber: "03",
        title: "Interactive Therapy Sessions",
        description: "One-on-one sessions using toys, games, and speech tools for natural learning."
      },
      {
        stepNumber: "04",
        title: "Home Practice Guidance",
        description: "Giving parents practical speech exercises to use at home every day."
      }
    ],
    faqs: [
      {
        question: "Who leads the Speech Therapy sessions?",
        answer: "Sessions are led by our Registered Speech and Language Pathologist (SLP) team."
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
    tagline: "Building fine and gross motor skills, sensory regulation, and independence in daily living.",
    badge: "Motor & Sensory",
    badgeBg: "bg-indigo-600",
    iconBg: "bg-indigo-600",
    bulletColor: "text-indigo-600",
    iconName: "Activity",
    image: "/gallery_sensory_gym.jpg",
    heroImage: "/gallery_sensory_gym.jpg",
    shortDescription:
      "Customized occupational therapy focused on fine and gross motor skills, sensory regulation, core strength, handwriting, and essential independence in daily living.",
    overviewParagraphs: [
      "Our Occupational Therapy (OT) program helps children ages 2 to 14 build essential motor, sensory, and everyday life skills through individualized, client-centered care.",
      "Led by Registered Occupational Therapist Saghar Baqizada, sessions focus on fine and gross motor coordination, sensory regulation, core strength, handwriting, and practical self-care routines.",
      "We collaborate with families, schools, and other service providers as needed so skills carry over naturally into daily life.",
      "We welcome OAP-funded families, privately insured clients, and self-pay clients."
    ],
    ageGroup: "2 to 14 years",
    sessionFormat: "One-on-one sensory gym and OT sessions",
    duration: "45- to 60-minute sessions",
    clinicalLead: "Saghar Baqizada (Registered Occupational Therapist)",
    features: ["Registered OT", "Sensory Regulation", "Fine & Gross Motor Skills"],
    whoNeedsThis: {
      subtitle: "Supporting motor, sensory, and daily independence goals through individualized care:",
      signs: [
        "Sensory processing support for sound, textures, movement, and focus",
        "Fine motor skills, including pencil grip, cutting, and buttoning",
        "Gross motor strength, balance, and physical coordination",
        "Independent self-care routines and emotional self-regulation strategies"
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
        description: "Creating an individualized plan with sensory integration and motor goals."
      },
      {
        stepNumber: "03",
        title: "Sensory Gym & Play Sessions",
        description: "Fun, movement-filled sessions in our state-of-the-art indoor sensory gym."
      },
      {
        stepNumber: "04",
        title: "Home & School Integration",
        description: "Equipping parents and teachers with sensory strategies for success at home and in the classroom."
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
    tagline: "Small group activities, opportunities for social interaction, and practical daily living skills for children ages 2–14.",
    badge: "Ages 2–14 & Groups",
    badgeBg: "bg-purple-600",
    iconBg: "bg-purple-600",
    bulletColor: "text-purple-600",
    iconName: "Compass",
    image: "/gallery_group_play.jpg",
    heroImage: "/gallery_group_play.jpg",
    shortDescription:
      "Level-based small groups and community outings for ages 2–14 that build everyday independence in meal prep, cooking, laundry, locks, money skills, and public transit.",
    overviewParagraphs: [
      "Our Life Skills & Group Programs help children ages 2 to 14 build practical everyday independence through structured instruction matched to each participant's current skill level.",
      "Participants practice essential life skills, including meal prep, basic cooking, laundry, household safety, understanding numbers and money, using public transportation, and basic social manners such as greetings, polite communication, taking turns, and respecting others.",
      "Small group sessions are organized by skill level rather than strictly by age, along with guided community activities that build real-world confidence.",
      "We welcome OAP-funded families, privately insured clients, and self-pay clients."
    ],
    ageGroup: "2 to 14 years",
    sessionFormat: "Small group and community engagement",
    duration: "Depends on the program selected",
    clinicalLead: "RBA and Senior Behavior Technician Team",
    features: [
      "Small Group Focus for Ages 2–14",
      "Community Engagement",
      "Cooking, Laundry & Transit Skills"
    ],
    whoNeedsThis: {
      subtitle: "Supporting practical independence and social confidence for ages 2 to 14:",
      signs: [
        "Meal prep, safe kitchen habits, and basic cooking skills",
        "Laundry routines, locking and unlocking doors, and household organization",
        "Understanding numbers, making purchases, and handling money",
        "Riding public transit safely and small group community engagement"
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
        description: "Available for OAP funded, privately insured, and self-pay clients."
      }
    ],
    clinicalProcess: [
      {
        stepNumber: "01",
        title: "Independence Assessment",
        description: "Evaluating current self-help, community, and career-readiness skills."
      },
      {
        stepNumber: "02",
        title: "Personalized Life Roadmap",
        description: "Setting concrete goals for transit, meal prep, budgeting, and self-advocacy."
      },
      {
        stepNumber: "03",
        title: "Hands-On Community Practice",
        description: "Practicing real-world skills directly in community and workshop settings."
      },
      {
        stepNumber: "04",
        title: "Transition & Goal Mastery",
        description: "Reviewing independence milestones as participants transition to school, work, or daily living."
      }
    ],
    faqs: [
      {
        question: "What practical skills are covered in Life Skills & Group Programs?",
        answer: "For ages 2–14, we focus on meal prep, basic cooking, laundry, door locks, money and number awareness, public transit skills, and small group social interaction."
      },
      {
        question: "How are small groups organized?",
        answer: "Participants are grouped by current skill level and learning goals rather than solely by age."
      }
    ]
  }
};
