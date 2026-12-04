"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Brain,
  MessageCircle,
  Activity,
  Compass,
  Smile,
  ShieldCheck,
  Calendar,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import ScrollReveal from "@/common/ScrollReveal";
import SectionHeading from "@/common/SectionHeading";

const iconMap: Record<string, any> = {
  Brain,
  MessageCircle,
  Activity,
  Compass,
  Smile,
  ShieldCheck,
};

const DEFAULT_SERVICES = [
  {
    id: "aba-therapy",
    title: "ABA Therapy (Applied Behavior Analysis)",
    badge: "OAP Covered",
    badgeBg: "bg-[#233F8C]",
    iconBg: "bg-[#233F8C]",
    bulletColor: "text-[#233F8C]",
    icon: Brain,
    image: "/hero_child_therapy.jpg",
    imgAlt: "ABA Therapy session",
    description:
      "Evidence-based Applied Behaviour Analysis (ABA) targeting functional communication, positive behavior reinforcement, play skills, self-help, and individualized developmental milestones for ages 2 to 20.",
    features: [
      "RBA Supervised Clinical Care",
      "Ages 2 to 20 Years",
      "Target Verbal & Daily Life Skills",
    ],
  },
  {
    id: "speech-therapy",
    title: "Speech and Language Service (SLP)",
    badge: "Communication Care",
    badgeBg: "bg-teal-600",
    iconBg: "bg-teal-600",
    bulletColor: "text-teal-600",
    icon: MessageCircle,
    image: "/hero_speech_therapy.jpg",
    imgAlt: "Speech and language therapy session",
    description:
      "Comprehensive Speech-Language Pathology (SLP) assessments and individualized therapy targeting verbal articulation, early vocalizations, receptive language, and alternative communication (AAC).",
    features: [
      "Registered SLP Clinical Lead",
      "Language & Articulation Skills",
      "Combined SLP + ABA Methods",
    ],
  },
  {
    id: "occupational-therapy",
    title: "Occupational Therapy (OT)",
    badge: "Motor & Sensory",
    badgeBg: "bg-indigo-600",
    iconBg: "bg-indigo-600",
    bulletColor: "text-indigo-600",
    icon: Activity,
    image: "/gallery_sensory_gym.jpg",
    imgAlt: "Sensory gym occupational therapy",
    description:
      "Targeted occupational therapy directly addressing fine and gross motor development, sensory regulation, core coordination, handwriting, and essential daily living independence.",
    features: [
      "Fine & Gross Motor Skills",
      "Sensory Processing & Regulation",
      "Daily Living Independence",
    ],
  },
  {
    id: "life-skills",
    title: "Life Skills & Group Programs",
    badge: "Ages 9–18 & Groups",
    badgeBg: "bg-purple-600",
    iconBg: "bg-purple-600",
    bulletColor: "text-purple-600",
    icon: Compass,
    image: "/gallery_group_play.jpg",
    imgAlt: "Life skills and social peer group session",
    description:
      "Integrated peer social groups and practical life skills training for ages 9–18, plus pre-employment readiness to build lasting friendship, independence, and career exploration.",
    features: [
      "Ages 9–18 Dedicated Focus",
      "Structured Peer Social Groups",
      "Pre-Employment Skills (Prerequisite Needed)",
    ],
  },
];

function formatDbService(s: any) {
  let parsedFeatures: string[] = [];
  try {
    if (s.features) {
      const parsed = typeof s.features === "string" ? JSON.parse(s.features) : s.features;
      parsedFeatures = Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    parsedFeatures = [];
  }

  return {
    id: s.slug || s.id,
    title: s.title,
    badge: s.badge || "Clinical Care",
    badgeBg: s.badgeBg || "bg-[#233F8C]",
    iconBg: s.iconBg || s.badgeBg || "bg-[#233F8C]",
    bulletColor: s.bulletColor || "text-[#233F8C]",
    icon: iconMap[s.iconName || "Brain"] || Brain,
    image: s.image || "/hero_child_therapy.jpg",
    imgAlt: s.title,
    description: s.shortDescription || s.tagline || "",
    features:
      parsedFeatures.length > 0
        ? parsedFeatures
        : ["Clinical Supervision", "Individualized Goals"],
  };
}

export default function ServicesGrid({
  limit,
  isHome = false,
  initialServices,
}: {
  limit?: number;
  isHome?: boolean;
  initialServices?: any[];
}) {
  const [services, setServices] = useState<any[]>(() => {
    if (initialServices && Array.isArray(initialServices) && initialServices.length > 0) {
      const active = initialServices.filter((s: any) => s.isActive !== false).map(formatDbService);
      if (active.length > 0) return active;
    }
    return DEFAULT_SERVICES;
  });

  useEffect(() => {
    const loadServices = async () => {
      try {
        const res = await fetch("/api/admin/services");
        if (res.ok) {
          const data = await res.json();
          if (data.services && Array.isArray(data.services) && data.services.length > 0) {
            const activeOnly = data.services
              .filter((s: any) => s.isActive)
              .map(formatDbService);

            if (activeOnly.length > 0) {
              setServices(activeOnly);
            }
          }
        }
      } catch (err) {
        // Fallback to DEFAULT_SERVICES
      }
    };

    loadServices();
  }, []);

  const homeMode = isHome || Boolean(limit);
  const displayedServices = limit ? services.slice(0, limit) : services;
  const count = displayedServices.length;
  const isFourLayout = count === 4;

  // Smart column sizing:
  // - 4 services -> 4 cards in 1 single compact row on desktop (lg)
  // - 3 or 5+ services -> 3 cards per row (e.g., 5 = 3 top + 2 bottom centered, 6 = 3 + 3)
  const getItemWidthClass = () => {
    if (count === 1) return "w-full max-w-md";
    if (count === 2) return "w-full sm:w-[calc(50%-0.625rem)] max-w-md";
    if (isFourLayout) return "w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-1.15rem)]";
    return "w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-1.05rem)]";
  };
  const itemWidthClass = getItemWidthClass();
  const colsForDelay = isFourLayout ? 4 : 3;

  return (
    <section className="py-16 md:py-22 bg-[#E9F3E6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal direction="up">
          <SectionHeading
            badgeText="OUR CORE PROGRAMS"
            title="Evidence-Based Clinical Services"
            subtitle="Explore our clinical offerings designed to empower communication, motor independence, and social confidence."
            align="center"
          />
        </ScrollReveal>

        {/* Smart Responsive Cards Grid: 1x4 when 4 cards, 3-per-row centered when 3 or 5+ cards */}
        <div className="flex flex-wrap justify-center items-stretch gap-5 lg:gap-6 pt-10">
          {displayedServices.map((svc, idx) => {
            const Icon = svc.icon;
            // On homepage, clicking the card directs to /services. On /services, it directs to /services/[id]
            const cardUrl = homeMode ? "/services" : `/services/${svc.id}`;
            const detailUrl = `/services/${svc.id}`;

            return (
              <ScrollReveal
                key={svc.id}
                delay={(idx % colsForDelay) * 90}
                direction="up"
                className={`${itemWidthClass} flex`}
              >
                <div className="w-full flex-1 bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-[#233F8C]/10 hover:border-[#233F8C] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    {/* Clickable Image Frame */}
                    <Link href={cardUrl} className="block relative aspect-16/10 w-full overflow-hidden bg-slate-100 group/img">
                      <img
                        src={svc.image}
                        alt={svc.imgAlt}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                      {/* Category Badge */}
                      <span
                        className={`absolute top-3 left-3 text-white text-[10px] font-black tracking-wide px-3 py-1 rounded-full shadow-md ${svc.badgeBg}`}
                      >
                        {svc.badge}
                      </span>
                    </Link>

                    {/* Compact Content Section */}
                    <div className="p-4 sm:p-5 space-y-3">
                      {/* Icon + Title */}
                      <div className="flex items-start gap-2.5">
                        <Link href={cardUrl} className="shrink-0">
                          <div
                            className={`w-9 h-9 rounded-xl ${svc.iconBg} text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300`}
                          >
                            <Icon className="w-4.5 h-4.5 stroke-[2.25]" />
                          </div>
                        </Link>
                        <Link href={cardUrl} className="group-hover:text-[#233F8C] transition-colors min-w-0">
                          <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-[#233F8C] transition-colors leading-snug">
                            {svc.title}
                          </h3>
                        </Link>
                      </div>

                      {/* Short Description */}
                      <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-medium line-clamp-3">
                        {svc.description}
                      </p>

                      {/* Feature Bullet Points */}
                      <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                        {svc.features.map((feat: string, fIdx: number) => (
                          <li key={fIdx} className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-slate-700">
                            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${svc.bulletColor}`} />
                            <span className="truncate">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2">
                    {homeMode ? (
                      <Link
                        href="/services"
                        className="w-full py-2.5 px-4 rounded-xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-xs tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-sm shadow-[#233F8C]/20 hover:shadow-md hover:shadow-[#233F8C]/30 transform hover:-translate-y-0.5 text-center group/btn"
                      >
                        <span>Explore In Services</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    ) : (
                      <div className={`grid grid-cols-1 ${isFourLayout ? "" : "sm:grid-cols-2"} gap-2`}>
                        <Link
                          href={`/contact?service=${encodeURIComponent(svc.title)}`}
                          className="py-2.5 px-3 rounded-xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-xs tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm shadow-[#233F8C]/20 text-center"
                        >
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>Book Appointment</span>
                        </Link>

                        <Link
                          href={detailUrl}
                          className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-[#233F8C]/10 text-slate-800 hover:text-[#233F8C] border border-slate-200 hover:border-[#233F8C]/40 font-extrabold text-xs tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5 text-center group/btn"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* View All / Explore Services Button on Homepage */}
        {homeMode && (
          <div className="text-center pt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#233F8C]/25 hover:shadow-xl transition-all group"
            >
              <span>Explore All Clinical Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-sky-400" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
