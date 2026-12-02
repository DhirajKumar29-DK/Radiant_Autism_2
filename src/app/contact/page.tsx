import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { isPageRouteActive, getPageSections } from "@/lib/page-visibility";
import ContactForm from "@/components/ContactForm";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact Us | Radiant Autism Center",
  description:
    "Get in touch with Radiant Autism Center for ABA therapy intake, clinical assessments, facility visits, and OAP funding support.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Radiant Autism Center",
    description:
      "Get in touch with Radiant Autism Center for ABA therapy intake, clinical assessments, facility visits, and OAP funding support.",
    images: ["/hero_bg_speech.jpg"],
  },
};

export default async function ContactPage() {
  const [isPageActive, sections, hero] = await Promise.all([
    isPageRouteActive("/contact"),
    getPageSections("contact"),
    prisma.hero
      .findFirst({
        where: { pageKey: "contact", status: "ACTIVE" },
        orderBy: { displayOrder: "asc" },
      })
      .catch(() => null),
  ]);

  if (!isPageActive) {
    notFound();
  }

  const bgImage = hero?.backgroundImage?.trim() || null;

  return (
    <div className="space-y-0 pb-16">
      {/* 1. Premium Photo Hero Banner (Rendered only if configured in Admin) */}
      {sections.hero !== false && hero && (
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white overflow-hidden select-none">
          {/* Background Image with Dark Gradient Overlay (Shown only if configured by Admin) */}
          {bgImage && (
            <div className="absolute inset-0 z-0">
              <img
                src={bgImage}
                alt={hero.title}
                className="w-full h-full object-cover object-center transform animate-kenburns"
              />
              <div className="absolute inset-0 bg-slate-950/30" />
            </div>
          )}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
            {hero.badge && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#233F8C] text-white border border-white/25 text-xs font-extrabold uppercase tracking-wider shadow-lg">
                <span>{hero.badge}</span>
              </div>
            )}
            <h1 className="max-w-2xl mx-auto text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
              {hero.title}
            </h1>
            {hero.subtitle && (
              <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-medium leading-relaxed">
                {hero.subtitle}
              </p>
            )}
          </div>
        </section>
      )}

      {/* 2. 4-Field Inquiry Form Component (Includes Compact Left Map) */}
      {sections.bookingForm !== false && (
        <Suspense fallback={<div className="py-10 text-center text-slate-500">Loading form...</div>}>
          <ContactForm />
        </Suspense>
      )}

      {/* 3. Compact Location & Hours Card */}
      {sections.hoursCard !== false && (
        <section className="py-10 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-800 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
              <div className="space-y-3 pb-6 md:pb-0 md:pr-8">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-white">Visit Center</h3>
                </div>
                <div className="space-y-1 text-sm text-slate-300 leading-relaxed">
                  <p className="font-semibold text-white">Radiant Autism Center — Courtice, Ontario</p>
                  <p className="text-slate-400">Accessible clinical facility with free on-site parking.</p>
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Courtice,+Ontario"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors pt-0.5"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="space-y-3 pt-6 md:pt-0 md:pl-8">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-white">Operating Hours</h3>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between gap-4 text-slate-300">
                    <span>Mon – Fri</span>
                    <span className="font-semibold text-white">8:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-slate-300">
                    <span>Saturday</span>
                    <span className="font-semibold text-white">9:00 AM – 4:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-slate-400">
                    <span>Sunday</span>
                    <span>Closed (On-call urgent)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
