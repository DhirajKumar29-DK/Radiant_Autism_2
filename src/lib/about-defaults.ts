export interface DefaultPillar {
  id: string;
  title: string;
  badge: string;
  desc: string;
  icon: string;
  points: string[];
}

export const DEFAULT_ABOUT_BADGE = "ABOUT RADIANT AUTISM CENTER";
export const DEFAULT_ABOUT_IMAGE_BADGE = "OAP & Private Insurance";
export const DEFAULT_ABOUT_TITLE = "Dedicated Clinical Support for Every Client's Unique Potential";
export const DEFAULT_ABOUT_DESCRIPTION_1 =
  "Radiant Autism Center is an in-person clinical center serving our local community with evidence-based ABA therapy, Speech-Language Pathology (SLP), and Occupational Therapy (OT) for clients aged 2 years to 14 years.\n\nWe welcome both funded clients (Ontario Autism Program and private insurance) and out-of-pocket clients, with ABA programs supervised by a Registered Behaviour Analyst (RBA, Ontario).";
export const DEFAULT_ABOUT_IMAGE = "/about_center_photo.jpg";

export const DEFAULT_ABOUT_HIGHLIGHTS: string[] = [
  "100% RBA Supervised Clinical Programs",
  "Eligible for Ontario Autism Program (OAP) & Private Insurance",
  "Individualized 1:1 and small group programs",
  "Collaboration with other service providers",
];

export const DEFAULT_CLINICAL_PILLARS: DefaultPillar[] = [
  {
    id: "01",
    title: "Client-Centered ABA",
    badge: "Empowerment",
    desc: "Every intervention honors each client's individual personality, dignity, strengths, and natural communication pace.",
    icon: "HeartHandshake",
    points: ["Dignity-first approach", "Positive Reinforcement"],
  },
  {
    id: "02",
    title: "1:1 RBA Supervision",
    badge: "RBA Led",
    desc: "Registered Behaviour Analysts (Ontario) directly design, continuously monitor, and adjust clinical progress for every client.",
    icon: "Award",
    points: ["Certified Clinicians", "VB-MAPP & ABLLS-R"],
  },
  {
    id: "03",
    title: "Multidisciplinary Integration",
    badge: "360° Care",
    desc: "Seamlessly combining Speech-Language Pathology (SLP), Occupational Therapy (OT), and ABA therapy for holistic development.",
    icon: "Users",
    points: ["Speech + OT + ABA", "Unified Goal Roadmap"],
  },
  {
    id: "04",
    title: "OAP Covered Programs",
    badge: "Funding Support",
    desc: "All core programs are eligible under the Ontario Autism Program (OAP), alongside private insurance for select OT and SLP services (check with your provider) and out-of-pocket options.",
    icon: "ShieldCheck",
    points: ["OAP Covered Services", "Private Insurance & Self-Pay"],
  },
];
