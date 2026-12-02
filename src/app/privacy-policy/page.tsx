import React from "react";
import type { Metadata } from "next";
import LegalPolicyLayout, { LegalSection } from "@/components/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy (PHIPA & PIPEDA)",
  description:
    "Learn how Radiant Autism Center in Courtice, Ontario protects family inquiries, child Personal Health Information (PHI) under PHIPA, PIPEDA, and Ontario Autism Program (OAP) privacy standards.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "phipa-pipeda",
    number: "01",
    title: "Our Privacy Commitment & Ontario Regulatory Framework (PHIPA & PIPEDA)",
    paragraphs: [
      "Radiant Autism Center ('we', 'our', 'the Center'), located in Courtice, Ontario, Canada, is dedicated to safeguarding the confidentiality, dignity, and security of the families and children we serve.",
      "As a pediatric developmental and behavioral therapy center operating in Ontario, our handling of clinical client records and Personal Health Information (PHI) is governed by Ontario's Personal Health Information Protection Act, 2004 (PHIPA). General website interactions, appointment inquiries, and administrative records are governed by Canada's Personal Information Protection and Electronic Documents Act (PIPEDA).",
    ],
    callout: {
      type: "info",
      title: "Health Information Custodian (HIC) Accountability",
      text: "Registered Behaviour Analysts (RBA, Ontario), Speech-Language Pathologists (SLP), Occupational Therapists (OT), and authorized clinical staff access Personal Health Information strictly on a need-to-know basis to deliver safe, individualized therapy.",
    },
  },
  {
    id: "information-collected",
    number: "02",
    title: "Information We Collect (Website Inquiries vs. Clinical Records)",
    paragraphs: [
      "We limit data collection to the minimum information reasonably necessary to respond to inquiries, schedule assessments, deliver therapy services, and comply with clinical regulations in Ontario:",
    ],
    bullets: [
      "Website Consultation & Booking Inquiries: Parent or legal guardian full name, email address, phone number, selected service interest (e.g., ABA, SLP, OT, Life Skills), preferred consultation date/time, and optional introductory notes submitted via our online booking form.",
      "Personal Health Information (PHI) Collected During Formal Clinical Intake: Autism Spectrum Disorder (ASD) or neurodevelopmental diagnostic reports, medical referrals, developmental histories, VB-MAPP / ABLLS-R baseline evaluations, clinical progress data, and Ontario Autism Program (OAP) funding documentation. Clinical records are collected separately after formal parent/guardian consent—not through public website browsing.",
      "Technical & Essential Website Data: Standard server logs and security session tokens required to operate our website safely and deliver requested page performance. Website analytics are never merged with confidential clinical health files.",
    ],
  },
  {
    id: "oap-and-disclosure",
    number: "03",
    title: "How We Use Information & Ontario Autism Program (OAP) Sharing",
    paragraphs: [
      "Information shared with Radiant Autism Center is used strictly to evaluate child support needs, schedule intake consultations, formulate RBA-supervised treatment plans, provide family progress updates, and administer billing.",
    ],
    bullets: [
      "Explicit Consent for OAP & Insurance Coordination: Treatment summaries, attendance verifications, or invoices are shared with AccessOAP, the Ministry of Children, Community and Social Services (MCCSS), extended health insurance providers, family physicians, or schools ONLY with the explicit written consent of a parent or legal guardian.",
      "No Selling or Commercial Sharing: We never sell, rent, or trade parent, guardian, or child information to third-party marketers or unrelated entities.",
      "Legal & Safety Exceptions Under PHIPA: Disclosure without prior consent occurs strictly where mandated by Ontario law (such as statutory child protection obligations or imminent risk of serious bodily harm).",
    ],
  },
  {
    id: "children-privacy",
    number: "04",
    title: "Children's Privacy & Authorized Substitute Decision-Makers",
    paragraphs: [
      "Our digital booking forms and inquiry tools are intended exclusively for parents, legal guardians, or authorized Substitute Decision-Makers aged 18 or older under Ontario law.",
      "Clinical photographs or session media are never published in our gallery or promotional materials without separate, explicit written parental consent.",
    ],
  },
  {
    id: "security-retention",
    number: "05",
    title: "Safeguards, Retention & Clinical Record Storage",
    bullets: [
      "Technical & Administrative Safeguards: Our website enforces HTTPS/TLS encryption in transit, restricted role-based access in our clinical administration portal, and strict staff confidentiality training.",
      "Retention Periods: Clinical records and assessments are retained securely in accordance with regulatory standards set by the College of Psychologists and Behaviour Analysts of Ontario (CPBAO) and applicable Ontario health colleges (typically a minimum of 10 years following the last clinical visit, or 10 years past the child's 18th birthday).",
      "CASL Compliance: In compliance with Canada's Anti-Spam Legislation (CASL), we communicate regarding appointment confirmations, clinical care updates, or resources you explicitly request, and honor opt-out requests promptly.",
    ],
  },
  {
    id: "privacy-rights-ipc",
    number: "06",
    title: "Your Privacy Rights & Escalation to the IPC Ontario",
    paragraphs: [
      "Under PHIPA and PIPEDA, parents and authorized guardians have the right to request access to their child's records, request factual corrections to clinical documentation, ask how information has been used or disclosed, or withdraw consent for future non-mandatory disclosures (subject to OAP funding and legal recordkeeping requirements).",
      "To exercise any privacy right or reach our Privacy Contact Desk, email akz.can@gmail.com or shhameed11@gmail.com, or call 437-410-8237.",
    ],
    callout: {
      type: "warning",
      title: "Information and Privacy Commissioner of Ontario (IPC)",
      text: "If you have a privacy concern that has not been resolved directly with Radiant Autism Center, you have the right to file a formal complaint with the Information and Privacy Commissioner of Ontario (2 Bloor Street East, Suite 1400, Toronto, ON M4W 1A8 • www.ipc.on.ca).",
    },
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPolicyLayout
      activeSlug="privacy-policy"
      badge="PHIPA & PIPEDA Privacy Compliance"
      title="Privacy Policy"
      subtitle="How Radiant Autism Center collects, safeguards, and respects your family's contact details and Personal Health Information (PHI) in Courtice, Ontario."
      lastUpdated="December 2026"
      sections={PRIVACY_SECTIONS}
    />
  );
}
