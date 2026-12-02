import React from "react";
import type { Metadata } from "next";
import LegalPolicyLayout, { LegalSection } from "@/components/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Website terms of use, Ontario medical and emergency disclaimers, OAP funding notice, service agreement requirements, and governing law of Ontario, Canada for Radiant Autism Center.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of Website Terms",
    paragraphs: [
      "Welcome to the website of Radiant Autism Center ('we', 'our', 'the Center'), operating in Courtice, Ontario, Canada. By browsing this website, reading clinical guides, or submitting an appointment/consultation inquiry, you agree to comply with and be bound by these Terms & Conditions, our Privacy Policy, and our Refund & Cancellation Policy.",
    ],
  },
  {
    id: "medical-emergency-disclaimer",
    number: "02",
    title: "Medical, Diagnostic & Emergency Disclaimer",
    paragraphs: [
      "All program descriptions, blog articles, therapeutic summaries, and developmental guides published on this website are provided strictly for general educational and informational purposes.",
      "Website content does NOT constitute medical advice, psychological diagnosis, psychiatric evaluation, or individualized behavioral prescriptions. Always consult qualified regulated healthcare professionals regarding your child's specific clinical needs.",
    ],
    callout: {
      type: "warning",
      title: "Not an Emergency Service — Call 911 in Crisis",
      text: "Our website contact form, email links, and scheduling desk are NOT monitored for urgent medical or behavioral emergencies. If your child or family faces an immediate safety, medical, or mental health emergency in Ontario, call 911 immediately or go to your nearest hospital emergency room.",
    },
  },
  {
    id: "inquiry-vs-agreement",
    number: "03",
    title: "Website Inquiries vs. Formal Client Service Agreements",
    paragraphs: [
      "Submitting an online booking or consultation inquiry creates an initial scheduling request only—it does NOT automatically establish a therapist-client relationship or guarantee immediate program placement.",
      "Active therapy services (ABA, Speech-Language Pathology, Occupational Therapy, or Group Programs) commence only after clinical intake review, scheduling confirmation, and execution of a written Client Service Agreement and Informed Consent Form.",
    ],
  },
  {
    id: "eligibility-guardianship",
    number: "04",
    title: "Parent, Guardian & Age of Majority Eligibility",
    paragraphs: [
      "Appointment bookings and consultation forms on this website may only be submitted by adults aged 18 years or older who are the parent, legal guardian, or legally authorized Substitute Decision-Maker for the child under Ontario law.",
      "You agree to provide accurate, truthful contact and intake information when submitting consultation forms.",
    ],
  },
  {
    id: "fees-oap-insurance",
    number: "05",
    title: "Clinical Fees, Ontario Autism Program (OAP) & Insurance",
    bullets: [
      "Fee Transparency: Specific hourly rates, supervision charges, assessment costs, and payment schedules are documented clearly in your individualized Client Service Agreement before therapy begins.",
      "OAP Core Clinical Services & Private Insurance: While Radiant Autism Center structures clinical services under Registered Behaviour Analyst (RBA, Ontario), SLP, and OT supervision compatible with OAP Core Clinical Services and extended health plans, families remain responsible for confirming their own OAP funding status, invoice deadlines, and insurance policy coverage limits.",
      "Out-of-Pocket Responsibility: Any balances or late-cancellation charges not covered by OAP or private insurers remain the responsibility of the signing parent/guardian.",
    ],
  },
  {
    id: "intellectual-property",
    number: "06",
    title: "Intellectual Property & Acceptable Use",
    bullets: [
      "Ownership: All text, curriculum descriptions, branding, logos ('RADIANT AUTISM CENTER'), educational articles, and layout elements on this website are the protected intellectual property of Radiant Autism Center or its licensors.",
      "Restrictions: You may view and print pages for personal family reference only. Automated data scraping, unauthorized commercial reproduction, impersonation, or submitting spam/abusive content through contact forms is strictly prohibited.",
    ],
  },
  {
    id: "third-party-links",
    number: "07",
    title: "Third-Party Links, Maps & Communication Tools",
    paragraphs: [
      "Our website includes convenience integrations such as Google Maps directions to Courtice, Ontario, and direct Gmail compose links. Radiant Autism Center does not control the uptime, security, or privacy practices of external third-party platforms.",
    ],
  },
  {
    id: "liability-governing-law",
    number: "08",
    title: "Limitation of Liability & Governing Law (Ontario, Canada)",
    paragraphs: [
      "To the fullest extent permitted by applicable Ontario and Canadian law, Radiant Autism Center shall not be liable for any indirect, incidental, or consequential damages resulting from temporary website downtime, transmission delays, or reliance on general educational site content.",
      "These Terms & Conditions are governed by and construed exclusively under the laws of the Province of Ontario and the federal laws of Canada applicable therein. Any dispute arising out of these website terms shall be subject to the exclusive jurisdiction of the courts of Ontario, Canada.",
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <LegalPolicyLayout
      activeSlug="terms-and-conditions"
      badge="Ontario Healthcare & Website Terms"
      title="Terms & Conditions"
      subtitle="Terms of website use, medical and emergency disclaimers, Ontario Autism Program (OAP) responsibilities, and governing law for Radiant Autism Center."
      lastUpdated="December 2026"
      sections={TERMS_SECTIONS}
      topAlert={{
        type: "warning",
        title: "Emergency Healthcare Disclaimer",
        text: "Website inquiries are for scheduled clinical consultations only. For urgent medical or safety emergencies in Ontario, always dial 911 immediately.",
      }}
    />
  );
}
