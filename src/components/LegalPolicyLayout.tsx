import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  Scale,
  RefreshCcw,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import DirectEmailLink from "@/components/common/DirectEmailLink";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: {
    type: "info" | "warning";
    title: string;
    text: string;
  };
}

interface LegalPolicyLayoutProps {
  activeSlug: "privacy-policy" | "refund-policy" | "terms-and-conditions";
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  topAlert?: {
    type: "info" | "warning";
    title: string;
    text: string;
  };
}

const POLICY_TABS = [
  {
    slug: "privacy-policy" as const,
    label: "Privacy Policy",
    href: "/privacy-policy",
    icon: ShieldCheck,
  },
  {
    slug: "refund-policy" as const,
    label: "Refund & Cancellation",
    href: "/refund-policy",
    icon: RefreshCcw,
  },
  {
    slug: "terms-and-conditions" as const,
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
    icon: Scale,
  },
];

export default function LegalPolicyLayout({
  activeSlug,
  badge,
  title,
  subtitle,
  lastUpdated,
  sections,
  topAlert,
}: LegalPolicyLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 pb-20 relative overflow-hidden">
      {/* 1. Clinical Hero Header */}
      <section className="relative py-16 md:py-22 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white overflow-hidden select-none">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 left-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-sky-300">{title}</span>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#233F8C] text-white border border-white/25 text-xs font-extrabold uppercase tracking-wider shadow-lg">
              <FileText className="w-3.5 h-3.5" />
              {badge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            {title}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            {subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              Effective / Last Updated: {lastUpdated}
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              Province of Ontario, Canada
            </span>
          </div>
        </div>
      </section>

      {/* 2. Quick Switch Navigation Tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-[132px] sm:top-[109px] z-30 shadow-2xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {POLICY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.slug === activeSlug;
            return (
              <Link
                key={tab.slug}
                href={tab.href}
                prefetch={true}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${isActive
                  ? "bg-[#233F8C] text-white shadow-md shadow-[#233F8C]/20"
                  : "bg-slate-100 text-slate-700 hover:bg-[#233F8C]/10 hover:text-[#233F8C]"
                  }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. Main Policy Body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-6 relative z-10">
        {topAlert && (
          <div
            className={`rounded-2xl p-5 border-2 flex items-start gap-3.5 shadow-sm ${topAlert.type === "warning"
              ? "bg-amber-50 border-amber-200 text-amber-950"
              : "bg-[#233F8C]/10 border-[#233F8C]/25 text-slate-900"
              }`}
          >
            {topAlert.type === "warning" ? (
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            ) : (
              <ShieldCheck className="w-5 h-5 text-[#233F8C] shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <h2 className="text-sm font-black uppercase tracking-wide">{topAlert.title}</h2>
              <p className="text-xs sm:text-sm leading-relaxed font-medium opacity-90">
                {topAlert.text}
              </p>
            </div>
          </div>
        )}

        {/* Section Cards */}
        <div className="space-y-6">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4 scroll-mt-44"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3.5">
                <span className="w-8 h-8 rounded-xl bg-[#233F8C]/10 text-[#233F8C] border border-[#233F8C]/25 flex items-center justify-center text-xs font-black shrink-0">
                  {section.number}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                  {section.title}
                </h2>
              </div>

              {section.paragraphs && section.paragraphs.length > 0 && (
                <div className="space-y-3 text-slate-600 text-sm sm:text-[15px] leading-relaxed font-normal">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-[15px] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#233F8C] shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.callout && (
                <div
                  className={`mt-3 rounded-2xl p-4 border flex items-start gap-3 ${section.callout.type === "warning"
                    ? "bg-amber-50/80 border-amber-200 text-amber-950"
                    : "bg-[#233F8C]/10 border-[#233F8C]/25 text-slate-800"
                    }`}
                >
                  {section.callout.type === "warning" ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-[#233F8C] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
                    <p className="font-extrabold text-slate-900">{section.callout.title}</p>
                    <p className="text-slate-700">{section.callout.text}</p>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* 4. Contact & Policy Questions Card */}
        <section className="rounded-3xl p-7 sm:p-9 bg-gradient-to-br from-slate-900 via-[#233F8C] to-slate-900 text-white shadow-xl border border-[#233F8C]/40">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#233F8C] text-white border border-white/25 text-[11px] font-black uppercase tracking-wider">
                Radiant Autism Center — Care & Compliance Desk
              </span>
              <h3 className="text-2xl font-black tracking-tight">
                Questions About Our Policies or Your Family&apos;s Privacy?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Reach out to our clinical administration team in Courtice, Ontario for privacy requests, OAP billing clarification, or appointment scheduling assistance.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs sm:text-sm text-slate-200">
                <a
                  href="tel:+14374108237"
                  className="inline-flex items-center gap-2 hover:text-sky-300 font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-400" />
                  <span>437-410-8237</span>
                </a>
                <span className="inline-flex items-center gap-2 text-slate-300">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Courtice, Ontario, Canada</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-sky-300 font-bold">
                <span className="inline-flex items-center gap-2">
                  <Mail className="w-4 h-4 text-sky-400" />
                  <DirectEmailLink email="akz.can@gmail.com" className="hover:underline" />
                </span>
                <span className="text-slate-600">•</span>
                <DirectEmailLink email="shhameed11@gmail.com" className="hover:underline" />
              </div>
            </div>

            <div className="md:col-span-5 flex md:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#233F8C]/30 transition-all group"
              >
                <span>Contact Our Clinic</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
