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
      desc: "Individualized therapy plans designed around each child's unique strengths, needs, and developmental goals.",
      color: "from-sky-500 to-blue-600",
      shadow: "shadow-blue-500/20",
    },
    {
      icon: Users,
      title: "Ongoing Family Support",
      desc: "Continued guidance and practical support for parents and caregivers throughout their child's developmental journey.",
      color: "from-blue-600 to-indigo-600",
      shadow: "shadow-indigo-500/20",
    },
    {
      icon: Award,
      title: "Experienced Clinical Team",
      desc: "Compassionate, individualized support delivered by qualified professionals dedicated to each child's development.",
      color: "from-indigo-600 to-purple-600",
      shadow: "shadow-purple-500/20",
    },
    {
      icon: Brain,
      title: "RBA Supervision",
      desc: "Clinical oversight by a Registered Behaviour Analyst (RBA) to support the planning and delivery of ABA programs.",
      color: "from-purple-600 to-pink-600",
      shadow: "shadow-pink-500/20",
    },
    {
      icon: ShieldCheck,
      title: "OAP & Private Insurance",
      desc: "We welcome families exploring service funding through the Ontario Autism Program (OAP), private insurance, and private-pay options.",
      color: "from-emerald-500 to-teal-600",
      shadow: "shadow-emerald-500/20",
    },
    {
      icon: Building2,
      title: "Community Outreach Support",
      desc: "A supportive environment that encourages social interaction, shared experiences, and opportunities for meaningful development.",
      color: "from-teal-600 to-sky-600",
      shadow: "shadow-teal-500/20",
    },
    {
      icon: FileCheck2,
      title: "Evidence-Based Approach",
      desc: "Therapeutic approaches informed by established research, with individual progress monitored through appropriate assessment and ongoing evaluation.",
      color: "from-sky-600 to-blue-600",
      shadow: "shadow-sky-500/20",
    },
    {
      icon: HandHeart,
      title: "Ongoing Caregiver Coaching",
      desc: "Collaborative intake consultations and ongoing communication with families, schools, and other service providers to support each child's individual needs.",
      color: "from-amber-500 to-orange-600",
      shadow: "shadow-amber-500/20",
    },
  ];

  return (
    <section className="py-10 md:py-14 bg-white text-slate-900 relative border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <ScrollReveal direction="up">
          <div className="text-center max-w-5xl mx-auto space-y-4">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#233F8C]/10 text-[#233F8C] border border-[#233F8C]/25 text-xs font-black tracking-wide shadow-2xs">
              <span>Our Care Philosophy</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-serif text-[#233F8C] font-medium tracking-tight">
              The Radiant Approach To Care
            </h3>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.3] py-1 bg-gradient-to-r from-slate-900 via-[#233F8C] to-slate-900 bg-clip-text text-transparent">
              Going Above & Beyond For Every Child
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-[1.65] max-w-2xl mx-auto font-medium">
              High-quality, individualized, multidisciplinary, and evidence-based clinical support designed to empower your child's developmental journey.
            </p>
          </div>
        </ScrollReveal>

        {/* 8 Feature Glass Cards Grid (4 Columns x 2 Rows with Staggered Scroll Reveal) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8 md:mt-10 max-w-6xl mx-auto">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={idx} delay={(idx % 4) * 120} direction="up">
                <div className="bg-[#FFF8F2] rounded-2xl p-5 border-2 border-[#F6E8DC] shadow-sm hover:shadow-xl hover:border-[#233F8C] hover:ring-1 hover:ring-[#233F8C] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full group relative overflow-hidden">

                  <div className="space-y-3 relative z-10">
                    {/* Icon Pod */}
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${pillar.color} text-white flex items-center justify-center shadow-md ${pillar.shadow} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>

                    {/* Title */}
                    <h4 className="text-slate-900 font-black text-[17px] sm:text-[18px] leading-snug group-hover:text-[#233F8C] transition-colors">
                      {pillar.title}
                    </h4>

                    {/* Description */}
                    <p className="text-slate-600 text-[14px] font-semibold leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  {/* Bottom Indicator */}
                  <div className="pt-3 mt-3 border-t border-[#F2E2D4] flex items-center gap-1.5 text-[12px] font-black text-[#233F8C] group-hover:text-[#1a3070]">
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
