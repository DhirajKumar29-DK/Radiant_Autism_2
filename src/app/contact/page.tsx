import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { isPageRouteActive, getPageSections } from "@/lib/page-visibility";
import ContactForm from "@/components/ContactForm";
import { MapPin, Clock } from "lucide-react";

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
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
              {hero.title}
            </h1>
            {hero.subtitle && (
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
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

      {/* 3. Interactive Location & Hours Card */}
      {sections.hoursCard !== false && (
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-lg">Visit Center</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Radiant Autism Center<br />
                  Courtice, Ontario<br />
                  Accessible facility with parking.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-lg">Operating Hours</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Monday - Friday: 8:00 AM - 6:00 PM<br />
                  Saturday: 9:00 AM - 4:00 PM<br />
                  Sunday: Closed (Emergency on call)
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
