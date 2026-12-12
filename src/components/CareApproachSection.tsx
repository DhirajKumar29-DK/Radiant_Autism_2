"use client";

import React from "react";
import Link from "next/link";
import {
  Heart,
  Users,
  Award,
  Brain,
  ShieldCheck,
  Building2,
  FileCheck2,
  HandHeart,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import ScrollReveal from "@/common/ScrollReveal";

export default function CareApproachSection() {
  const pillars = [
    {
      icon: Heart,
      title: "Personalized & Holistic Care",
      desc: "Individualized therapy plans tailored specifically to your child's unique strengths and needs.",
      color: "from-sky-500 to-blue-600",
      shadow: "shadow-blue-500/20",
    },
    {
      icon: Users,
      title: "Ongoing Family Support",
      desc: "Long-lasting clinical guidance and parent support that grows alongside your family.",
      color: "from-blue-600 to-indigo-600",
      shadow: "shadow-indigo-500/20",
    },
    {
      icon: Award,
      title: "Experienced Clinical Team",
      desc: "High-quality therapy delivered by certified behavioral technicians and clinical specialists.",
      color: "from-indigo-600 to-purple-600",
      shadow: "shadow-purple-500/20",
    },
    {
      icon: Brain,
      title: "RBA Supervision",
      desc: "Direct supervision by Registered Behaviour Analysts (RBA, Ontario) for every program.",
      color: "from-purple-600 to-pink-600",
      shadow: "shadow-pink-500/20",
    },
    {
      icon: ShieldCheck,
      title: "OAP Covered & Transparent",
      desc: "100% OAP funding eligible services with transparent rates and accessible care.",
      color: "from-emerald-500 to-teal-600",
      shadow: "shadow-emerald-500/20",
    },
    {
      icon: Building2,
      title: "Community Outreach Support",
      desc: "Dedicated clinical environment fostering peer collaboration and positive growth.",
      color: "from-teal-600 to-sky-600",
      shadow: "shadow-teal-500/20",
    },
    {
      icon: FileCheck2,
      title: "Evidence-Based Approach",
      desc: "Methodologies backed by international research and data-driven progress benchmarks.",
      color: "from-sky-600 to-blue-600",
      shadow: "shadow-sky-500/20",
    },
    {
      icon: HandHeart,
      title: "Ongoing Caregiver Coaching",
      desc: "Complimentary consultations, workshops, and training for parents of autistic children.",
      color: "from-amber-500 to-orange-600",
      shadow: "shadow-amber-500/20",
    },
  ];

  return (
    <section className="py-10 md:py-14 bg-white text-slate-900 relative border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#233F8C]/10 text-[#233F8C] border border-[#233F8C]/25 text-xs font-black tracking-wide shadow-2xs">
              <span>Our Care Philosophy</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-serif text-[#233F8C] font-medium tracking-tight">
              The RADIANT Approach To Care
            </h3>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.12] bg-gradient-to-r from-slate-900 via-[#233F8C] to-slate-900 bg-clip-text text-transparent">
              Going Above & Beyond For Every Child
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-[1.65] max-w-2xl mx-auto font-medium">
              High-quality, individualized, multidisciplinary, and evidence-based clinical support designed to empower your child's developmental journey.
            </p>
          </div>
        </ScrollReveal>

        {/* 8 Feature Glass Cards Grid (4 Columns x 2 Rows with Staggered Scroll Reveal) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 md:mt-10 max-w-7xl mx-auto">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={idx} delay={(idx % 4) * 120} direction="up">
                <div className="bg-[#FFF8F2] rounded-3xl p-6 border-2 border-[#F6E8DC] shadow-sm hover:shadow-xl hover:border-[#233F8C]/50 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full group cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-transparent rounded-full blur-xl pointer-events-none group-hover:bg-[#233F8C]/10 transition-colors" />

                  <div className="space-y-4 relative z-10">
                    {/* Icon Pod */}
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${pillar.color} text-white flex items-center justify-center shadow-lg ${pillar.shadow} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7 stroke-[2]" />
                    </div>

                    {/* Title */}
                    <h4 className="text-slate-900 font-black text-lg leading-snug group-hover:text-[#233F8C] transition-colors">
                      {pillar.title}
                    </h4>

                    {/* Description */}
                    <p className="text-slate-600 text-[13px] font-semibold leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  {/* Bottom Indicator */}
                  <div className="pt-4 mt-4 border-t border-[#F2E2D4] flex items-center gap-1.5 text-[11px] font-black text-[#233F8C] group-hover:text-[#1a3070]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#233F8C]" />
                    <span>Radiant Care Standard</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Action Button */}
        <ScrollReveal direction="up" delay={200}>
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-black text-xs sm:text-sm tracking-wider shadow-lg shadow-[#233F8C]/25 hover:shadow-xl hover:shadow-[#233F8C]/40 transition-all transform hover:-translate-y-0.5 group"
            >
              <span>Get Started With Radiant Today</span>
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
