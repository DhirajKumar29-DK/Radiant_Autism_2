import React from "react";
import type { Metadata } from "next";
import LegalPolicyLayout, { LegalSection } from "@/components/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Review Radiant Autism Center's 24-hour cancellation notice window, illness make-up options, Ontario Autism Program (OAP) funding rules for missed sessions, and refund processing timeline in Courtice, Ontario.",
  alternates: {
    canonical: "/refund-policy",
  },
};

const REFUND_SECTIONS: LegalSection[] = [
  {
    id: "cancellation-notice",
    number: "01",
    title: "24-Hour Advance Cancellation & Rescheduling Notice",
    paragraphs: [
      "At Radiant Autism Center, every 1:1 Applied Behavior Analysis (ABA), Speech-Language Pathology (SLP), Occupational Therapy (OT), and Life Skills appointment reserves dedicated clinical hours with a specialized therapist and preparation by our supervisory team.",
      "To cancel or reschedule a scheduled clinical session without penalty, families must provide at least 24 hours' advance notice prior to the session start time.",
    ],
    bullets: [
      "How to Notify Us: Contact our Courtice intake & scheduling desk directly by phone at 437-410-8237 or email akz.can@gmail.com and shhameed11@gmail.com.",
      "Consistent Therapy Momentum: Regular attendance helps children retain mastered skills and maximize clinical progress across behavioral and communication milestones.",
    ],
  },
  {
    id: "late-cancellations-oap",
    number: "02",
    title: "Late Cancellations, Missed Sessions & OAP Funding Guidelines",
    paragraphs: [
      "Appointments cancelled with less than 24 hours' notice, or sessions missed without prior notification ('no-shows'), prevent our clinical team from offering that reserved time to another waiting family and may be billed up to 100% of the scheduled session fee.",
    ],
    callout: {
      type: "warning",
      title: "Important Ontario Autism Program (OAP) Billing Rule",
      text: "Under official Ontario Autism Program (OAP) Core Clinical Services funding guidelines, late-cancellation fees and missed-session (no-show) charges are ineligible expenses and CANNOT be billed to or reimbursed through OAP funding budgets. Any applicable late-cancellation or no-show fee must be settled directly out-of-pocket by the family or private payor.",
    },
  },
  {
    id: "illness-emergency",
    number: "03",
    title: "Sudden Child Illness & Medical Emergencies",
    paragraphs: [
      "For the health and safety of all children and therapists at our center, children displaying fever, vomiting, contagious rash, or acute symptoms must remain at home.",
    ],
    bullets: [
      "Early Morning Notification: If your child wakes up sick on the morning of therapy, please call 437-410-8237 as early as possible before the session.",
      "Make-Up & Virtual Options: Subject to clinician availability and clinical discretion, we work collaboratively with families to arrange a same-week make-up session or transition the appointment into virtual parent coaching where appropriate.",
    ],
  },
  {
    id: "clinic-cancellations",
    number: "04",
    title: "Clinic-Initiated Cancellations & Ontario Weather Closures",
    paragraphs: [
      "If Radiant Autism Center must cancel or postpone an appointment due to clinician illness, scheduling adjustments, or severe Durham Region / Ontario weather closures:",
    ],
    bullets: [
      "Families will NEVER be charged for clinic-initiated cancellations.",
      "A complimentary make-up session will be offered at a mutually convenient time, or any prepaid amount for that cancelled session will be fully credited or refunded upon request.",
    ],
  },
  {
    id: "prepaid-refunds",
    number: "05",
    title: "Prepaid Therapy Packages, Assessments & Refund Timeline",
    bullets: [
      "Unused Prepaid Sessions: If a family chooses to discontinue services or reduce scheduled program hours with written notice, any unused, unscheduled prepaid private-pay balance will be refunded after deducting completed sessions and any already-completed diagnostic or assessment report fees.",
      "Completed Assessments & Written Reports: Initial comprehensive assessments (such as VB-MAPP, ABLLS-R, SLP, or OT evaluations) are non-refundable once the clinical testing and written report work has been performed.",
      "Refund Processing Time: Approved private-pay refunds (credit card or e-Transfer) are processed back to the original payment method within 7 to 14 business days.",
      "OAP & Insurance Reconciliations: Adjustments involving OAP funding allocations or third-party insurance claims follow MCCSS / AccessOAP and insurer documentation standards.",
    ],
  },
  {
    id: "program-withdrawal",
    number: "06",
    title: "Ongoing Program Discontinuation Notice",
    paragraphs: [
      "When concluding ongoing weekly therapy services or substantially modifying recurring clinical schedules, we kindly ask families to provide 14 days' written notice (or follow the notice terms specified in their signed Client Service Agreement) so our Registered Behaviour Analysts can prepare transition notes and summary recommendations.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPolicyLayout
      activeSlug="refund-policy"
      badge="Ontario Clinical Scheduling & OAP Billing"
      title="Refund & Cancellation Policy"
      subtitle="Clear, fair scheduling guidelines, 24-hour cancellation notice terms, OAP rules on missed sessions, and refund timelines for Radiant Autism Center."
      lastUpdated="December 2026"
      sections={REFUND_SECTIONS}
      topAlert={{
        type: "info",
        title: "24-Hour Notice Summary",
        text: "Please provide at least 24 hours' notice via 437-410-8237 or email to reschedule/cancel without a late fee. Under Ontario OAP rules, missed-session fees cannot be claimed under OAP funding.",
      }}
    />
  );
}
