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
export const DEFAULT_ABOUT_TITLE = "Dedicated Support to Help Every Child Reach Their Full Potential";
export const DEFAULT_ABOUT_DESCRIPTION_1 =
  "Radiant Autism Center is an in-person clinic serving our local community with evidence-based ABA therapy, Speech-Language Pathology (SLP), and Occupational Therapy (OT) for children ages 2 to 14.\n\nWe welcome both funded clients (Ontario Autism Program and private insurance) and self-pay clients. Our ABA programs are supervised by a Registered Behaviour Analyst (RBA, Ontario).";
export const DEFAULT_ABOUT_IMAGE = "/about_center_photo.jpg";

export const DEFAULT_ABOUT_HIGHLIGHTS: string[] = [
  "100% RBA-supervised clinical programs",
  "Eligible for the Ontario Autism Program (OAP) and private insurance",
  "Individualized one-on-one and small group programs",
  "Collaboration with other service providers",
];

export const DEFAULT_CLINICAL_PILLARS: DefaultPillar[] = [
  {
    id: "01",
    title: "Child-Centered ABA",
    badge: "Empowerment",
    desc: "Every intervention honors each client's personality, dignity, strengths, and natural communication pace.",
    icon: "HeartHandshake",
    points: ["Dignity-first approach", "Positive Reinforcement"],
  },
  {
    id: "02",
    title: "One-on-One RBA Supervision",
    badge: "RBA Led",
    desc: "Registered Behaviour Analysts (Ontario) directly design, continuously monitor, and adjust each client's clinical programming.",
    icon: "Award",
    points: ["Certified Clinicians", "VB-MAPP & ABLLS-R"],
  },
  {
    id: "03",
    title: "Multidisciplinary Integration",
    badge: "360° Care",
    desc: "Speech-Language Pathology (SLP), Occupational Therapy (OT), and ABA therapy work together seamlessly for whole-child development.",
    icon: "Users",
    points: ["Speech + OT + ABA", "Unified Goal Roadmap"],
  },
  {
    id: "04",
    title: "OAP-Covered Programs",
    badge: "Funding Support",
    desc: "All core programs are eligible under the Ontario Autism Program (OAP). Private insurance coverage is available for select OT and SLP services, along with self-pay options.",
    icon: "ShieldCheck",
    points: ["OAP-Covered Services", "Private Insurance & Self-Pay"],
  },
];
