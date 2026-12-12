"use client";

import React, { useState, useEffect } from "react";
import { HeartHandshake, Award, Users, ShieldCheck, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/common/ScrollReveal";

interface PillarItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  icon?: string;
  points: string[];
}

const DEFAULT_PILLARS: PillarItem[] = [
  {
    id: "01",
    title: "Person-Centered ABA",
    badge: "Empowerment",
    desc: "Every intervention honors the child's individual personality, dignity, strengths, and natural communication pace.",
    icon: "HeartHandshake",
    points: ["Dignity-first approach", "Positive Reinforcement"],
  },
  {
    id: "02",
    title: "1:1 RBA Supervision",
    badge: "RBA Led",
    desc: "Registered Behaviour Analysts (Ontario) directly design, continuously monitor, and adjust clinical progress for every child.",
    icon: "Award",
    points: ["Certified Clinicians", "VB-MAPP & ABLLS-R"],
  },
  {
    id: "03",
    title: "Multidisciplinary Integration",
    badge: "360° Care",
    desc: "Seamlessly combining speech-language pathology, occupational sensory care, and pediatric physio for holistic development.",
    icon: "Users",
    points: ["Speech + OT + ABA", "Unified Goal Roadmap"],
  },
  {
    id: "04",
    title: "OAP Covered & CEU Programs",
    badge: "Accredited",
    desc: "Clinical center offering OAP eligible family support funding programs and professional clinical development.",
    icon: "ShieldCheck",
    points: ["OAP Covered Services", "Parent CEU Training"],
  },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  HeartHandshake,
  Award,
  Users,
  ShieldCheck,
};

export default function ClinicalPillars({ initialPillars }: { initialPillars?: PillarItem[] }) {
  const [pillars, setPillars] = useState<PillarItem[]>(() =>
    initialPillars && initialPillars.length > 0 ? initialPillars : DEFAULT_PILLARS
  );

  useEffect(() => {
    let isMounted = true;
    const fetchPillars = async () => {
      try {
        const res = await fetch("/api/about", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.about && data.about.pillarsJson && isMounted) {
            try {
              const parsed = JSON.parse(data.about.pillarsJson);
              if (Array.isArray(parsed) && parsed.length > 0) {
                const activeOnly = parsed.filter((p: any) => !p.status || p.status === "ACTIVE");
                setPillars(activeOnly.length > 0 ? activeOnly : parsed);
              }
            } catch (e) {
              console.error("Error parsing pillarsJson:", e);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load pillars:", err);
      }
    };
    fetchPillars();
    return () => {
      isMounted = false;
    };
  }, []);

  const getIcon = (item: PillarItem, idx: number) => {
    if (item.icon && ICON_MAP[item.icon]) return ICON_MAP[item.icon];
    const defaultIcons = [HeartHandshake, Award, Users, ShieldCheck];
    return defaultIcons[idx % defaultIcons.length];
  };

  return (
    <section className="py-10 md:py-14 bg-slate-50 relative border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#233F8C]/10 text-[#233F8C] border border-[#233F8C]/25 text-xs font-black tracking-wide shadow-xs">
              <span>CLINICAL EXCELLENCE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.12]">
              Our 4 Pillars of Clinical Excellence
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-[1.65] font-medium">
              We hold ourselves to the highest global healthcare standards to ensure your child receives gentle, evidence-based, and compassionate therapy.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Luxury Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = getIcon(pillar, idx);
            return (
              <ScrollReveal key={`${pillar.id || "pillar"}-${idx}`} delay={idx * 120} direction="up">
                <div className="bg-white rounded-3xl p-7 sm:p-8 border-2 border-slate-200/90 shadow-md hover:shadow-2xl hover:shadow-[#233F8C]/10 hover:border-[#233F8C] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden group">
                  {/* Subtle Corner Glow */}
                  <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-[#233F8C]/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                  <div>
                    {/* Top Row: Number Badge */}
                    <div className="flex items-center justify-start">
                      <span className="w-10 h-10 rounded-2xl bg-[#233F8C]/10 text-[#233F8C] font-black text-xs flex items-center justify-center border border-[#233F8C]/25 shadow-xs group-hover:bg-[#233F8C] group-hover:text-white transition-colors duration-300">
                        {pillar.id || `0${idx + 1}`}
                      </span>
                    </div>

                    {/* Icon Box */}
                    <div className="w-14 h-14 rounded-2xl bg-[#233F8C] text-white shadow-lg shadow-[#233F8C]/20 flex items-center justify-center my-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 stroke-[2]" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-[#233F8C] transition-colors leading-snug">
                      {pillar.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pt-2 font-medium">
                      {pillar.desc}
                    </p>
                  </div>

                  {/* Bottom Accent Bar */}
                  <div className="w-8 h-1 bg-slate-200 rounded-full mt-6 group-hover:w-16 group-hover:bg-[#233F8C] transition-all duration-300" />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
